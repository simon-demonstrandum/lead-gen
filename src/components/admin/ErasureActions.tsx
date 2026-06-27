'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type Props = { id: string }

export default function ErasureActions({ id }: Props) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [notified, setNotified] = useState(false)
  const [notes, setNotes] = useState('')
  const [state, setState] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleProcess() {
    setState('submitting')
    setError(null)
    try {
      const res = await fetch(`/api/admin/erasure/${id}/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ thirdPartiesNotified: notified, adminNotes: notes }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed.')
      setState('done')
      setTimeout(() => { router.refresh(); setOpen(false); setState('idle') }, 1200)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed.')
      setState('error')
    }
  }

  if (state === 'done') {
    return <span className="text-xs text-green-600 font-medium">Processed</span>
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-xs font-medium text-[#0D9488] hover:underline"
      >
        Process
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-xl border border-[#E2E8F0] w-full max-w-md p-6">
            <h2 className="text-sm font-semibold text-[#1B3654] mb-1">Process erasure request</h2>
            <p className="text-xs text-[#64748B] mb-5">
              This will permanently anonymise all personal data associated with this email in this campaign.
              This action cannot be undone.
            </p>

            <label className="flex items-start gap-3 mb-4 cursor-pointer">
              <input
                type="checkbox"
                checked={notified}
                onChange={e => setNotified(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1B3654] focus:ring-[#1B3654]"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                I have notified all third-party lead buyers that received this person&apos;s data (required by UK GDPR Article 19).
              </span>
            </label>

            <div className="mb-5">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Notes <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={2}
                placeholder="e.g. notified Buyer A and Buyer B on 27 Jun 2026"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#1B3654] focus:outline-none focus:ring-1 focus:ring-[#1B3654] resize-none"
              />
            </div>

            {state === 'error' && error && (
              <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
            )}

            <div className="flex gap-2 justify-end">
              <button
                onClick={() => { setOpen(false); setState('idle'); setError(null) }}
                disabled={state === 'submitting'}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#64748B] hover:text-[#1B3654] border border-[#E2E8F0] hover:border-[#CBD5E1] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleProcess}
                disabled={state === 'submitting'}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 disabled:opacity-60 transition-colors"
              >
                {state === 'submitting' ? 'Processing…' : 'Confirm & anonymise data'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
