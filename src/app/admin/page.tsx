import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { formatDateTime, parseDomain } from '@/lib/utils'
import { APP_CONFIG } from '@/lib/config'

const PAGE_SIZE = 20

type Filter = 'all' | 'in_progress' | 'submitted' | 'qualified' | 'exported'

const STATUS_BADGE: Record<string, string> = {
  in_progress: 'bg-amber-50 text-amber-700 border-amber-200',
  submitted:   'bg-blue-50 text-blue-700 border-blue-200',
  qualified:   'bg-green-50 text-green-700 border-green-200',
  exported:    'bg-slate-50 text-slate-600 border-slate-200',
}

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; page?: string }>
}) {
  const { filter = 'all', page = '1' } = await searchParams
  const pageNum = Math.max(1, parseInt(page))
  const campaign = APP_CONFIG.campaign
  const where = {
    campaign,
    ...(filter !== 'all' ? { status: filter } : {}),
  }

  const [total, submitted, inProgress, todayCount, submissions, utmBreakdown, referrerBreakdown, funnelData] =
    await Promise.all([
      prisma.submission.count({ where: { campaign } }),
      prisma.submission.count({ where: { campaign, status: 'submitted' } }),
      prisma.submission.count({ where: { campaign, status: 'in_progress' } }),
      prisma.submission.count({
        where: { campaign, createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } },
      }),
      prisma.submission.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (pageNum - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
        select: {
          id: true, createdAt: true, status: true, formVariant: true,
          firstLpVariant: true, email: true, firstName: true, lastName: true,
          mobile: true, currentStep: true, emailVerified: true,
          utmSource: true, utmMedium: true, utmCampaign: true,
        },
      }),
      // UTM source breakdown
      prisma.submission.groupBy({
        by: ['utmSource'],
        where: { campaign },
        _count: { _all: true },
        orderBy: { _count: { utmSource: 'desc' } },
        take: 10,
      }),
      // Referrer breakdown
      prisma.submission.groupBy({
        by: ['referrer'],
        where: { campaign },
        _count: { _all: true },
        orderBy: { _count: { referrer: 'desc' } },
        take: 10,
      }),
      // Step funnel — count submissions at each step
      prisma.submission.groupBy({
        by: ['currentStep'],
        where: { campaign },
        _count: { _all: true },
        orderBy: { currentStep: 'asc' },
      }),
    ])

  const totalPages = Math.ceil(
    (await prisma.submission.count({ where })) / PAGE_SIZE
  )

  const FILTER_TABS: { value: Filter; label: string }[] = [
    { value: 'all', label: `All (${total})` },
    { value: 'in_progress', label: `In Progress (${inProgress})` },
    { value: 'submitted', label: `Submitted (${submitted})` },
    { value: 'qualified', label: 'Qualified' },
    { value: 'exported', label: 'Exported' },
  ]

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: total },
          { label: 'Submitted', value: submitted },
          { label: 'In Progress', value: inProgress },
          { label: 'Today', value: todayCount },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-[#E2E8F0] p-5">
            <p className="text-xs text-[#64748B] uppercase tracking-wide mb-1">{s.label}</p>
            <p className="text-3xl font-bold text-[#1B3654]">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main table */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filter tabs + export */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex gap-1 bg-white border border-[#E2E8F0] rounded-xl p-1">
              {FILTER_TABS.map(tab => (
                <Link
                  key={tab.value}
                  href={`/admin?filter=${tab.value}`}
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
            <a
              href="/api/admin/export"
              className="bg-[#0D9488] hover:bg-[#0A766D] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Export CSV
            </a>
          </div>

          <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC]">
                    <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Date</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Name</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Email</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Variant</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Source</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[#64748B] uppercase tracking-wide">Step</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {submissions.map(s => (
                    <tr key={s.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="px-4 py-3 text-[#64748B] text-xs whitespace-nowrap">
                        {formatDateTime(s.createdAt)}
                      </td>
                      <td className="px-4 py-3 text-[#1B3654] font-medium whitespace-nowrap">
                        {s.firstName || s.lastName
                          ? `${s.firstName ?? ''} ${s.lastName ?? ''}`.trim()
                          : <span className="text-[#94A3B8]">—</span>}
                      </td>
                      <td className="px-4 py-3 text-[#64748B] text-xs">
                        <span className="flex items-center gap-1">
                          {s.email ?? '—'}
                          {s.emailVerified && <span title="Verified" className="text-green-500">✓</span>}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-full border text-xs font-medium ${STATUS_BADGE[s.status] ?? 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                          {s.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#64748B]">
                        {s.formVariant ?? '—'}
                        {s.firstLpVariant && <span className="text-[#94A3B8] ml-1">/ {s.firstLpVariant}</span>}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#64748B]">{s.utmSource ?? 'direct'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#0D9488] rounded-full"
                              style={{ width: `${(s.currentStep / 4) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-[#94A3B8]">{s.currentStep}/4</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/admin/submissions/${s.id}`}
                          className="text-xs text-[#0D9488] hover:underline font-medium"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {submissions.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-4 py-12 text-center text-[#94A3B8] text-sm">
                        No submissions found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-[#F1F5F9] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">Page {pageNum} of {totalPages}</span>
                <div className="flex gap-2">
                  {pageNum > 1 && (
                    <Link href={`/admin?filter=${filter}&page=${pageNum - 1}`} className="text-xs text-[#0D9488] hover:underline">← Prev</Link>
                  )}
                  {pageNum < totalPages && (
                    <Link href={`/admin?filter=${filter}&page=${pageNum + 1}`} className="text-xs text-[#0D9488] hover:underline">Next →</Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar analytics */}
        <div className="space-y-6">
          {/* Step funnel */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
            <h3 className="text-sm font-semibold text-[#1B3654] mb-4">Funnel Drop-off</h3>
            <div className="space-y-2">
              {[1, 2, 3, 4].map(step => {
                const count = funnelData.find(f => f.currentStep === step)?._count._all ?? 0
                const pct = total > 0 ? Math.round((count / total) * 100) : 0
                return (
                  <div key={step}>
                    <div className="flex justify-between text-xs text-[#64748B] mb-1">
                      <span>Step {step}</span>
                      <span>{count} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                      <div className="h-full bg-[#0D9488] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* UTM Source breakdown */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
            <h3 className="text-sm font-semibold text-[#1B3654] mb-4">Traffic Sources (UTM)</h3>
            <div className="space-y-2">
              {utmBreakdown.map(row => (
                <div key={row.utmSource ?? 'direct'} className="flex justify-between text-xs">
                  <span className="text-[#64748B]">{row.utmSource ?? 'direct'}</span>
                  <span className="font-medium text-[#1B3654]">{row._count._all}</span>
                </div>
              ))}
              {utmBreakdown.length === 0 && <p className="text-xs text-[#94A3B8]">No data yet.</p>}
            </div>
          </div>

          {/* Referrer breakdown */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
            <h3 className="text-sm font-semibold text-[#1B3654] mb-4">Referrers</h3>
            <div className="space-y-2">
              {referrerBreakdown.map(row => (
                <div key={row.referrer ?? 'direct'} className="flex justify-between text-xs">
                  <span className="text-[#64748B]">{parseDomain(row.referrer)}</span>
                  <span className="font-medium text-[#1B3654]">{row._count._all}</span>
                </div>
              ))}
              {referrerBreakdown.length === 0 && <p className="text-xs text-[#94A3B8]">No data yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
