import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { headers } from 'next/headers'
import { APP_CONFIG } from '@/lib/config'

function toCSV(rows: Record<string, unknown>[]): string {
  if (!rows.length) return ''
  const cols = Object.keys(rows[0])
  const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
  return [cols.join(','), ...rows.map(r => cols.map(c => escape(r[c])).join(','))].join('\n')
}

export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const submissions = await prisma.submission.findMany({
    where: { campaign: APP_CONFIG.campaign },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      createdAt: true,
      status: true,
      formVariant: true,
      firstLpVariant: true,
      email: true,
      mobile: true,
      title: true,
      firstName: true,
      lastName: true,
      dateOfBirth: true,
      postcode: true,
      addressLine1: true,
      addressLine2: true,
      town: true,
      county: true,
      country: true,
      consentGiven: true,
      consentGivenAt: true,
      utmSource: true,
      utmMedium: true,
      utmCampaign: true,
      utmContent: true,
      utmTerm: true,
      referrer: true,
      completedAt: true,
    },
  })

  const rows = submissions.map(s => ({
    ...s,
    createdAt: s.createdAt.toISOString(),
    completedAt: s.completedAt?.toISOString() ?? '',
    consentGivenAt: s.consentGivenAt?.toISOString() ?? '',
    dateOfBirth: s.dateOfBirth?.toISOString().split('T')[0] ?? '',
  }))

  // Mark as exported
  await prisma.submission.updateMany({
    where: { id: { in: submissions.filter(s => s.status === 'submitted').map(s => s.id) } },
    data: { status: 'exported', exportedAt: new Date() },
  })

  return new NextResponse(toCSV(rows), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="submissions-${new Date().toISOString().split('T')[0]}.csv"`,
    },
  })
}
