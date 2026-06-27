import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { formatDateTime } from '@/lib/utils'
import { APP_CONFIG } from '@/lib/config'

const STATUS_LABELS: Record<string, { label: string; colour: string; description: string }> = {
  in_progress: {
    label: 'In Progress',
    colour: 'text-amber-700 bg-amber-50 border-amber-200',
    description: 'Your application is still in progress.',
  },
  submitted: {
    label: 'Submitted',
    colour: 'text-blue-700 bg-blue-50 border-blue-200',
    description: 'Your application has been received and is being reviewed.',
  },
  qualified: {
    label: 'Qualified',
    colour: 'text-[#1f8a5b] bg-[#F0FDF4] border-[#D1FAE5]',
    description: 'Your application has been qualified. A specialist will be in touch shortly.',
  },
  exported: {
    label: 'Complete',
    colour: 'text-[#1f8a5b] bg-[#F0FDF4] border-[#D1FAE5]',
    description: 'Your application has been processed.',
  },
}

export default async function StatusPage({ params }: { params: Promise<{ submissionId: string }> }) {
  const { submissionId } = await params

  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    select: {
      id: true,
      createdAt: true,
      status: true,
      firstName: true,
      lastName: true,
      email: true,
      currentStep: true,
      completedAt: true,
      shortlinkId: true,
    },
  })

  if (!submission) notFound()

  const statusInfo = STATUS_LABELS[submission.status] ?? STATUS_LABELS.submitted

  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-[#1B3654] mb-2">Application Status</h1>
          {submission.firstName && (
            <p className="text-[#64748B] mb-8">
              Hi {submission.firstName}, here&apos;s the current status of your application.
            </p>
          )}

          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-card overflow-hidden">
            <div className="p-6 border-b border-[#F1F5F9]">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-semibold ${statusInfo.colour}`}>
                {statusInfo.label}
              </div>
              <p className="text-[#64748B] mt-3 text-sm">{statusInfo.description}</p>
            </div>

            <div className="p-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Reference</span>
                <span className="font-mono text-[#1B3654] text-xs">{submission.id.slice(0, 12).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Submitted</span>
                <span className="text-[#1B3654]">{formatDateTime(submission.createdAt)}</span>
              </div>
              {submission.completedAt && (
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Completed</span>
                  <span className="text-[#1B3654]">{formatDateTime(submission.completedAt)}</span>
                </div>
              )}
            </div>

            {submission.status === 'in_progress' && (
              <div className="px-6 pb-6">
                <Link
                  href="/apply"
                  className="block w-full text-center bg-[#0D9488] hover:bg-[#0A766D] text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                >
                  Continue Application
                </Link>
              </div>
            )}
          </div>

          {submission.shortlinkId && (
            <div className="mt-6 p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] text-sm">
              <p className="text-[#64748B] mb-1">Bookmark this page to check your status later:</p>
              <p className="font-mono text-[#0D9488] text-xs break-all">
                {APP_CONFIG.url}/r/{submission.shortlinkId}
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
