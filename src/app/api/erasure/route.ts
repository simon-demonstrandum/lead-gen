import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendErasureConfirmationEmail } from '@/lib/resend'
import { APP_CONFIG } from '@/lib/config'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  reason: z.string().max(1000).optional(),
})

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const { email, reason } = parsed.data

  // Prevent duplicate pending requests for the same email in this campaign
  const existing = await prisma.erasureRequest.findFirst({
    where: { campaign: APP_CONFIG.campaign, email, status: 'pending' },
  })

  if (!existing) {
    await prisma.erasureRequest.create({
      data: { campaign: APP_CONFIG.campaign, email, reason },
    })
  }

  // Always send confirmation — don't reveal whether a record exists
  await sendErasureConfirmationEmail({ to: email }).catch(() => null)

  return NextResponse.json({ ok: true })
}
