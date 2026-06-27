import { redirect, notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'

export default async function ShortlinkPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params

  const submission = await prisma.submission.findUnique({
    where: { shortlinkId: code },
    select: { id: true },
  })

  if (!submission) notFound()

  redirect(`/status/${submission.id}`)
}
