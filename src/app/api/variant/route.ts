import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const schema = z.object({
  browserId: z.string(),
  formVariant: z.string().optional(),
  lpVariant: z.string().optional(),
})

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 422 })
  const { browserId, formVariant, lpVariant } = parsed.data

  const existing = await prisma.variantSession.findUnique({ where: { browserId } })

  if (!existing) {
    await prisma.variantSession.create({
      data: {
        browserId,
        formVariant: formVariant ?? null,
        lpVariants: lpVariant ? [lpVariant] : [],
        lpVariantTimestamps: lpVariant ? [new Date()] : [],
      },
    })
  } else {
    const updateData: Record<string, unknown> = {}
    if (formVariant && !existing.formVariant) updateData.formVariant = formVariant
    if (lpVariant && !existing.lpVariants.includes(lpVariant)) {
      updateData.lpVariants = [...existing.lpVariants, lpVariant]
      updateData.lpVariantTimestamps = [...existing.lpVariantTimestamps, new Date()]
    }
    if (Object.keys(updateData).length) {
      await prisma.variantSession.update({ where: { browserId }, data: updateData })
    }
  }

  const session = await prisma.variantSession.findUnique({ where: { browserId } })
  return NextResponse.json({ ok: true, sessionId: session?.id })
}
