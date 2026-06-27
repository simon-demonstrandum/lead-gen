import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { generateOtpCode, hashOtpCode, otpExpiresAt } from '@/lib/otp'
import { generateShortCode } from '@/lib/shortlink'
import { sendOtpEmail, sendResumeOtpEmail } from '@/lib/resend'
import { parseDomain } from '@/lib/utils'
import { APP_CONFIG } from '@/lib/config'

// ── GET — fetch a single submission by id ─────────────────────────────────────

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  const submission = await prisma.submission.findUnique({ where: { id } })
  if (!submission) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  return NextResponse.json({ submission })
}

// ── POST — step-based submission handler ──────────────────────────────────────

const stepSchemas = {
  email: z.object({
    step: z.literal('email'),
    email: z.string().email(),
    mobile: z.string().min(10).max(15),
    formVariant: z.string().optional(),
    firstLpVariant: z.string().optional(),
    lpVariants: z.array(z.string()).optional(),
    utmSource: z.string().optional(),
    utmMedium: z.string().optional(),
    utmCampaign: z.string().optional(),
    utmContent: z.string().optional(),
    utmTerm: z.string().optional(),
    variantSessionId: z.string().optional(),
  }),
  personal: z.object({
    step: z.literal('personal'),
    id: z.string(),
    title: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    dateOfBirth: z.string(),
  }),
  address: z.object({
    step: z.literal('address'),
    id: z.string(),
    postcode: z.string(),
    addressLine1: z.string(),
    addressLine2: z.string().optional(),
    town: z.string(),
    county: z.string().optional(),
    country: z.string().optional(),
  }),
  confirm: z.object({
    step: z.literal('confirm'),
    id: z.string(),
    consentGiven: z.boolean(),
  }),
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body?.step) return NextResponse.json({ error: 'Missing step' }, { status: 400 })

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? req.headers.get('x-real-ip') ?? null
  const ua = req.headers.get('user-agent') ?? null
  const referrer = parseDomain(req.headers.get('referer'))

  // ── step: email ──────────────────────────────────────────────────────────────
  if (body.step === 'email') {
    const parsed = stepSchemas.email.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Invalid data' }, { status: 422 })
    const { email, mobile, formVariant, firstLpVariant, lpVariants, utmSource, utmMedium, utmCampaign, utmContent, utmTerm, variantSessionId } = parsed.data

    // Duplicate detection — scoped to this campaign only
    const existing = await prisma.submission.findFirst({
      where: { campaign: APP_CONFIG.campaign, OR: [{ email }, { mobile }] },
      orderBy: { createdAt: 'desc' },
    })

    const code = generateOtpCode()
    const codeHash = await hashOtpCode(code)
    const expiresAt = otpExpiresAt()

    if (existing) {
      // Send resume OTP to the email already on record
      await sendResumeOtpEmail({ to: existing.email!, code })
      await prisma.submission.update({
        where: { id: existing.id },
        data: { otpCodeHash: codeHash, otpExpiresAt: expiresAt },
      })
      return NextResponse.json({ submissionId: existing.id, duplicate: true })
    }

    // New submission
    const submission = await prisma.submission.create({
      data: {
        campaign: APP_CONFIG.campaign,
        email,
        mobile,
        formVariant: formVariant ?? 'default',
        firstLpVariant: firstLpVariant ?? null,
        lpVariants: lpVariants ?? [],
        utmSource: utmSource ?? null,
        utmMedium: utmMedium ?? null,
        utmCampaign: utmCampaign ?? null,
        utmContent: utmContent ?? null,
        utmTerm: utmTerm ?? null,
        referrer,
        ipAddress: ip,
        userAgent: ua,
        otpCodeHash: codeHash,
        otpExpiresAt: expiresAt,
        currentStep: 1,
        variantSessionId: variantSessionId ?? null,
      },
    })

    await sendOtpEmail({ to: email, code })

    return NextResponse.json({ submissionId: submission.id, duplicate: false })
  }

  // ── step: personal ───────────────────────────────────────────────────────────
  if (body.step === 'personal') {
    const parsed = stepSchemas.personal.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Invalid data' }, { status: 422 })
    const { id, ...data } = parsed.data
    await prisma.submission.update({
      where: { id },
      data: {
        title: data.title,
        firstName: data.firstName,
        lastName: data.lastName,
        dateOfBirth: new Date(data.dateOfBirth),
        currentStep: 2,
      },
    })
    return NextResponse.json({ ok: true })
  }

  // ── step: address ────────────────────────────────────────────────────────────
  if (body.step === 'address') {
    const parsed = stepSchemas.address.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Invalid data' }, { status: 422 })
    const { id, ...data } = parsed.data
    await prisma.submission.update({
      where: { id },
      data: { ...data, currentStep: 3 },
    })
    return NextResponse.json({ ok: true })
  }

  // ── step: confirm ────────────────────────────────────────────────────────────
  if (body.step === 'confirm') {
    const parsed = stepSchemas.confirm.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Invalid data' }, { status: 422 })
    if (!parsed.data.consentGiven) return NextResponse.json({ error: 'Consent required' }, { status: 422 })
    const { id } = parsed.data

    // Generate unique shortlink code
    let shortlinkId: string
    do {
      shortlinkId = generateShortCode()
    } while (await prisma.submission.findUnique({ where: { shortlinkId } }))

    await prisma.submission.update({
      where: { id },
      data: {
        consentGiven: true,
        consentGivenAt: new Date(),
        completedAt: new Date(),
        status: 'submitted',
        currentStep: 4,
        shortlinkId,
      },
    })

    return NextResponse.json({ ok: true, shortlinkId })
  }

  return NextResponse.json({ error: 'Unknown step' }, { status: 400 })
}
