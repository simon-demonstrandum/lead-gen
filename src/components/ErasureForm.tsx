'use client'

import { useState } from 'react'

type State = 'idle' | 'submitting' | 'success' | 'error'

export default function ErasureForm() {
  const [state, setState] = useState<State>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('submitting')
    setError(null)

    const data = new FormData(e.currentTarget)
    const body = {
      email: data.get('email') as string,
      reason: (data.get('reason') as string) || undefined,
    }

    try {
      const res = await fetch('/api/erasure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        throw new Error(json.error || 'Something went wrong. Please try again.')
      }
      setState('success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
          <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-base font-semibold text-green-800">Request received</h2>
        <p className="mt-1 text-sm text-green-700">
          We have received your request and will process it within 30 days. A confirmation has been sent to your email address.
        </p>
        <p className="mt-3 text-xs text-green-600">
          Where your data has been shared with third parties, we will notify them of your request in line with our obligations under UK GDPR Article 19.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
          Email address <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1B3654] focus:outline-none focus:ring-1 focus:ring-[#1B3654]"
        />
        <p className="mt-1 text-xs text-slate-500">
          Enter the email address you used when submitting your information.
        </p>
      </div>

      <div>
        <label htmlFor="reason" className="block text-sm font-medium text-slate-700 mb-1">
          Reason <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="reason"
          name="reason"
          rows={3}
          placeholder="You are not required to give a reason, but it may help us process your request more quickly."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1B3654] focus:outline-none focus:ring-1 focus:ring-[#1B3654] resize-none"
        />
      </div>

      {state === 'error' && error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="w-full rounded-lg bg-[#1B3654] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#152A42] focus:outline-none focus:ring-2 focus:ring-[#1B3654] focus:ring-offset-2 disabled:opacity-60 transition-colors"
      >
        {state === 'submitting' ? 'Submitting…' : 'Submit removal request'}
      </button>
    </form>
  )
}
