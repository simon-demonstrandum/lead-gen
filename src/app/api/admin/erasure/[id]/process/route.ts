import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { headers } from 'next/headers'
import { APP_CONFIG } from '@/lib/config'
import { z } from 'zod'

const schema = z.object({
  thirdPartiesNotified: z.boolean(),
  adminNotes: z.string().max(2000).optional(),
})

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const request = await prisma.erasureRequest.findUnique({ where: { id } })
  if (!request || request.campaign !== APP_CONFIG.campaign) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  }
  if (request.status === 'completed') {
    return NextResponse.json({ error: 'Already processed.' }, { status: 409 })
  }

  // Anonymise all matching submissions for this campaign
  const submissions = await prisma.submission.findMany({
    where: { campaign: APP_CONFIG.campaign, email: request.email },
    select: { id: true },
  })

  if (submissions.length > 0) {
    await prisma.submission.updateMany({
      where: { id: { in: submissions.map(s => s.id) } },
      data: {
        email: '[redacted@erasure.request]',
        mobile: '[REDACTED]',
        title: null,
        firstName: '[REDACTED]',
        lastName: '[REDACTED]',
        dateOfBirth: null,
        postcode: '[REDACTED]',
        addressLine1: '[REDACTED]',
        addressLine2: null,
        town: '[REDACTED]',
        county: null,
        ipAddress: '[REDACTED]',
        userAgent: '[REDACTED]',
        additionalData: null,
        otpCodeHash: null,
        otpExpiresAt: null,
        otpVerifiedAt: null,
        shortlinkId: null,
      },
    })
  }

  // Determine status — not_found if no matching submissions existed
  const status = submissions.length > 0 ? 'completed' : 'not_found'

  await prisma.erasureRequest.update({
    where: { id },
    data: {
      status,
      processedAt: new Date(),
      submissionsAnonymised: submissions.length,
      thirdPartiesNotified: parsed.data.thirdPartiesNotified,
      adminNotes: parsed.data.adminNotes || null,
    },
  })

  return NextResponse.json({ ok: true, anonymised: submissions.length, status })
}
