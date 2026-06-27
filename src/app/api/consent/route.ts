import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const schema = z.object({
  consentId: z.string(),
  timestamp: z.string(),
  necessary: z.boolean(),
  analytics: z.boolean(),
  marketing: z.boolean(),
})

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 422 })

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? null
  const ua = req.headers.get('user-agent') ?? null

  try {
    await prisma.consentLog.create({
      data: { ...parsed.data, ipAddress: ip, userAgent: ua },
    })
  } catch (e: unknown) {
    // Unique constraint: duplicate consent event — silently ignore
    if ((e as { code?: string }).code !== 'P2002') throw e
  }

  return NextResponse.json({ ok: true })
}
