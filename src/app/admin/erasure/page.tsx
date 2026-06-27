import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { formatDateTime } from '@/lib/utils'
import { APP_CONFIG } from '@/lib/config'
import ErasureActions from '@/components/admin/ErasureActions'

const STATUS_BADGE: Record<string, string> = {
  pending:   'bg-amber-50 text-amber-700 border-amber-200',
  completed: 'bg-green-50 text-green-700 border-green-200',
  not_found: 'bg-slate-50 text-slate-600 border-slate-200',
}

const STATUS_LABEL: Record<string, string> = {
  pending:   'Pending',
  completed: 'Completed',
  not_found: 'Not found',
}

export default async function AdminErasurePage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) {
  const { filter = 'pending' } = await searchParams
  const campaign = APP_CONFIG.campaign

  const [pending, completed, notFound, requests] = await Promise.all([
    prisma.erasureRequest.count({ where: { campaign, status: 'pending' } }),
    prisma.erasureRequest.count({ where: { campaign, status: 'completed' } }),
    prisma.erasureRequest.count({ where: { campaign, status: 'not_found' } }),
    prisma.erasureRequest.findMany({
      where: {
        campaign,
        ...(filter !== 'all' ? { status: filter } : {}),
      },
      orderBy: { createdAt: 'desc' },
    }),
  ])

  const FILTER_TABS = [
    { value: 'pending',   label: `Pending (${pending})` },
    { value: 'completed', label: `Completed (${completed})` },
    { value: 'not_found', label: `Not found (${notFound})` },
    { value: 'all',       label: 'All' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-bold text-[#1B3654]">Erasure Requests</h1>
        <p className="text-sm text-[#64748B] mt-0.5">
          UK GDPR right-to-erasure requests. Process each request by anonymising the submission data and notifying any third-party lead buyers.
        </p>
      </div>

      {pending > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <svg className="flex-none mt-0.5 h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
          <p className="text-xs text-amber-800">
            <strong>{pending} pending</strong> request{pending !== 1 ? 's' : ''} — under UK GDPR you must process erasure requests within <strong>30 days</strong> of receipt.
          </p>
        </div>
      )}

      {/* Filter tabs */}
      <div className="flex gap-1 bg-white border border-[#E2E8F0] rounded-xl p-1 w-fit">
        {FILTER_TABS.map(tab => (
          <Link
            key={tab.value}
            href={`/admin/erasure?filter=${tab.value}`}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === tab.value
                ? 'bg-[#1B3654] text-white'
                : 'text-[#64748B] hover:text-[#1B3654]'
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC]">
                <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Received</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Email</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Reason</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Anonymised</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">3rd parties</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Processed</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {requests.map(r => (
                <tr key={r.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-3 text-[#64748B] text-xs whitespace-nowrap">{formatDateTime(r.createdAt)}</td>
                  <td className="px-4 py-3 text-[#1B3654] text-xs font-medium">{r.email}</td>
                  <td className="px-4 py-3 text-[#64748B] text-xs max-w-xs truncate">
                    {r.reason || <span className="text-[#94A3B8]">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full border text-xs font-medium ${STATUS_BADGE[r.status] ?? 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                      {STATUS_LABEL[r.status] ?? r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#64748B] text-center">
                    {r.status !== 'pending' ? r.submissionsAnonymised : <span className="text-[#94A3B8]">—</span>}
                  </td>
                  <td className="px-4 py-3 text-xs text-center">
                    {r.status === 'pending'
                      ? <span className="text-[#94A3B8]">—</span>
                      : r.thirdPartiesNotified
                        ? <span className="text-green-600 font-medium">Yes</span>
                        : <span className="text-amber-600 font-medium">No</span>}
                  </td>
                  <td className="px-4 py-3 text-[#64748B] text-xs whitespace-nowrap">
                    {r.processedAt ? formatDateTime(r.processedAt) : <span className="text-[#94A3B8]">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    {r.status === 'pending' ? (
                      <ErasureActions id={r.id} />
                    ) : (
                      <span className="text-xs text-[#94A3B8]">
                        {r.adminNotes || '—'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-[#94A3B8] text-sm">
                    No erasure requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
