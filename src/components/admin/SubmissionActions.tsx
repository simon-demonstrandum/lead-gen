'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const STATUSES = ['in_progress', 'submitted', 'qualified', 'exported'] as const
type Status = typeof STATUSES[number]

interface SubmissionActionsProps {
  submissionId: string
  currentStatus: string
  currentNotes: string
}

export default function SubmissionActions({ submissionId, currentStatus, currentNotes }: SubmissionActionsProps) {
  const router = useRouter()
  const [status, setStatus] = useState<Status>(currentStatus as Status)
  const [notes, setNotes] = useState(currentNotes)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSave() {
    setSaving(true)
    try {
      await fetch(`/api/admin/submissions/${submissionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, notes }),
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      router.refresh()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[#64748B] mb-1.5 uppercase tracking-wide">Status</label>
        <select
          value={status}
          onChange={e => setStatus(e.target.value as Status)}
          className="w-full border border-[#CBD5E1] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
        >
          {STATUSES.map(s => (
            <option key={s} value={s}>{s.replace('_', ' ')}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-[#64748B] mb-1.5 uppercase tracking-wide">Notes</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={4}
          className="w-full border border-[#CBD5E1] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488] resize-none"
        />
      </div>
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full bg-[#1B3654] hover:bg-[#0f1f33] disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
      >
        {saved ? 'Saved!' : saving ? 'Saving…' : 'Save Changes'}
      </button>
    </div>
  )
}
