'use client'

import { useState } from 'react'
import { APP_CONFIG } from '@/lib/config'

interface Step4ConfirmProps {
  submissionId: string
  shortlinkCode?: string
  onBack: () => void
  onSubmit: (consentGiven: boolean) => Promise<void>
  saving?: boolean
}

export default function Step4Confirm({ onBack, onSubmit, saving, shortlinkCode }: Step4ConfirmProps) {
  const [consentGiven, setConsentGiven] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!consentGiven) { setError('You must agree to proceed.'); return }
    setError('')
    await onSubmit(consentGiven)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-[#F8FAFC] rounded-xl p-5 border border-[#E2E8F0] text-sm text-[#475569] space-y-3">
        <p className="font-semibold text-[#1B3654]">Before you submit</p>
        <p>
          By submitting this form you agree to our{' '}
          <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#1B3654]">Terms of Service</a>
          {' '}and{' '}
          <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#1B3654]">Privacy Policy</a>.
        </p>
        <p>
          Your information may be passed to third-party partners interested in providing you with relevant products or services.
          {APP_CONFIG.name} acts as an introducer only.
        </p>
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={consentGiven}
          onChange={e => setConsentGiven(e.target.checked)}
          className="mt-0.5 w-5 h-5 rounded border-[#CBD5E1] text-[#0D9488] focus:ring-[#0D9488]"
        />
        <span className="text-sm text-[#1B3654]">
          I agree to the Terms of Service and Privacy Policy, and consent to my information being shared with interested third parties.
        </span>
      </label>

      {error && <p className="text-[#DC2626] text-sm">{error}</p>}

      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="flex-1 border-2 border-[#CBD5E1] text-[#64748B] font-semibold py-3 rounded-xl hover:border-[#1B3654] hover:text-[#1B3654] transition-colors">
          Back
        </button>
        <button type="submit" disabled={saving || !consentGiven} className="flex-1 bg-[#0D9488] hover:bg-[#0A766D] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors">
          {saving ? 'Submitting…' : 'Submit Application'}
        </button>
      </div>
    </form>
  )
}
