import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { formatDateTime } from '@/lib/utils'
import SubmissionActions from '@/components/admin/SubmissionActions'
import { APP_CONFIG } from '@/lib/config'

function Field({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <dt className="text-xs text-[#64748B] uppercase tracking-wide mb-0.5">{label}</dt>
      <dd className="text-sm text-[#1B3654]">{value || <span className="text-[#94A3B8]">—</span>}</dd>
    </div>
  )
}

export default async function SubmissionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const submission = await prisma.submission.findUnique({ where: { id } })
  if (!submission) notFound()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin" className="text-sm text-[#64748B] hover:text-[#1B3654]">← All submissions</Link>
        <span className="text-[#CBD5E1]">·</span>
        <span className="font-mono text-xs text-[#94A3B8]">{submission.id}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
            <h2 className="font-semibold text-[#1B3654] mb-4">Personal Details</h2>
            <dl className="grid grid-cols-2 gap-4">
              <Field label="Title" value={submission.title} />
              <Field label="First Name" value={submission.firstName} />
              <Field label="Last Name" value={submission.lastName} />
              <Field label="Date of Birth" value={submission.dateOfBirth?.toLocaleDateString('en-GB') ?? null} />
              <Field
                label="Email"
                value={submission.email ? `${submission.email}${submission.emailVerified ? ' ✓' : ' (unverified)'}` : null}
              />
              <Field label="Mobile" value={submission.mobile} />
            </dl>
          </div>

          {/* Address */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
            <h2 className="font-semibold text-[#1B3654] mb-4">Address</h2>
            <dl className="grid grid-cols-2 gap-4">
              <Field label="Address Line 1" value={submission.addressLine1} />
              <Field label="Address Line 2" value={submission.addressLine2} />
              <Field label="Town" value={submission.town} />
              <Field label="County" value={submission.county} />
              <Field label="Postcode" value={submission.postcode} />
              <Field label="Country" value={submission.country} />
            </dl>
          </div>

          {/* Tracking */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
            <h2 className="font-semibold text-[#1B3654] mb-4">Tracking & Attribution</h2>
            <dl className="grid grid-cols-2 gap-4">
              <Field label="Form Variant" value={submission.formVariant} />
              <Field label="First LP Variant" value={submission.firstLpVariant} />
              <Field label="UTM Source" value={submission.utmSource} />
              <Field label="UTM Medium" value={submission.utmMedium} />
              <Field label="UTM Campaign" value={submission.utmCampaign} />
              <Field label="UTM Content" value={submission.utmContent} />
              <Field label="UTM Term" value={submission.utmTerm} />
              <Field label="Referrer" value={submission.referrer} />
              <Field label="IP Address" value={submission.ipAddress} />
              <Field label="User Agent" value={submission.userAgent} />
            </dl>
          </div>

          {/* Metadata */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
            <h2 className="font-semibold text-[#1B3654] mb-4">Submission Metadata</h2>
            <dl className="grid grid-cols-2 gap-4">
              <Field label="Created" value={formatDateTime(submission.createdAt)} />
              <Field label="Updated" value={formatDateTime(submission.updatedAt)} />
              <Field label="Completed" value={submission.completedAt ? formatDateTime(submission.completedAt) : null} />
              <Field label="Consent Given" value={submission.consentGiven ? `Yes — ${submission.consentGivenAt ? formatDateTime(submission.consentGivenAt) : ''}` : 'No'} />
              <Field label="Current Step" value={`${submission.currentStep} / ${APP_CONFIG.formVariants.find(v => v.id === submission.formVariant)?.steps ?? 4}`} />
              <Field label="Short Link" value={submission.shortlinkId ? `${APP_CONFIG.url}/r/${submission.shortlinkId}` : null} />
              {submission.exportedAt && <Field label="Exported" value={formatDateTime(submission.exportedAt)} />}
            </dl>
          </div>
        </div>

        {/* Sidebar — actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
            <h2 className="font-semibold text-[#1B3654] mb-4">Actions</h2>
            <SubmissionActions
              submissionId={submission.id}
              currentStatus={submission.status}
              currentNotes={submission.notes ?? ''}
            />
          </div>

          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
            <h2 className="font-semibold text-[#1B3654] mb-3">LP Variants Visited</h2>
            {submission.lpVariants.length > 0 ? (
              <ul className="space-y-1">
                {submission.lpVariants.map((lp, i) => (
                  <li key={i} className="text-xs text-[#64748B]">{lp}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#94A3B8]">None recorded.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
