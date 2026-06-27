import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { verifyOtpCode, generateOtpCode, hashOtpCode, otpExpiresAt } from '@/lib/otp'
import { sendOtpEmail } from '@/lib/resend'

const verifySchema = z.object({
  submissionId: z.string(),
  code: z.string().length(6),
})

const resendSchema = z.object({
  submissionId: z.string(),
})

// POST — verify OTP code
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)

  // Resend request
  if (body?.resend) {
    const parsed = resendSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Invalid request' }, { status: 422 })

    const submission = await prisma.submission.findUnique({ where: { id: parsed.data.submissionId } })
    if (!submission?.email) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const code = generateOtpCode()
    const codeHash = await hashOtpCode(code)
    await prisma.submission.update({
      where: { id: submission.id },
      data: { otpCodeHash: codeHash, otpExpiresAt: otpExpiresAt() },
    })
    await sendOtpEmail({ to: submission.email, code })
    return NextResponse.json({ ok: true })
  }

  // Verify request
  const parsed = verifySchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Invalid request' }, { status: 422 })
  const { submissionId, code } = parsed.data

  const submission = await prisma.submission.findUnique({ where: { id: submissionId } })
  if (!submission) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  if (!submission.otpCodeHash || !submission.otpExpiresAt) {
    return NextResponse.json({ error: 'No OTP pending' }, { status: 400 })
  }

  if (new Date() > submission.otpExpiresAt) {
    return NextResponse.json({ error: 'Code has expired. Please request a new one.' }, { status: 400 })
  }

  const valid = await verifyOtpCode(code, submission.otpCodeHash)
  if (!valid) return NextResponse.json({ error: 'Incorrect code. Please try again.' }, { status: 400 })

  await prisma.submission.update({
    where: { id: submissionId },
    data: {
      emailVerified: true,
      otpVerifiedAt: new Date(),
      otpCodeHash: null,
      otpExpiresAt: null,
    },
  })

  return NextResponse.json({ ok: true, submissionId })
}
