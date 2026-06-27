'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cn } from '@/lib/utils'
import { pushEvent } from '@/lib/gtm'

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  mobile: z.string().min(10, 'Please enter a valid UK mobile number').max(15),
})

const otpSchema = z.object({
  code: z.string().length(6, 'Enter the 6-digit code from your email'),
})

type EmailValues = z.infer<typeof emailSchema>
type OtpValues = z.infer<typeof otpSchema>

interface Step1EmailProps {
  submissionId: string | null
  onComplete: (data: { email: string; mobile: string; submissionId: string }) => void
}

export default function Step1Email({ submissionId: existingId, onComplete }: Step1EmailProps) {
  const [phase, setPhase] = useState<'email' | 'otp'>('email')
  const [isDuplicate, setIsDuplicate] = useState(false)
  const [pendingEmail, setPendingEmail] = useState('')
  const [pendingMobile, setPendingMobile] = useState('')
  const [pendingSubmissionId, setPendingSubmissionId] = useState<string | null>(existingId)
  const [serverError, setServerError] = useState('')
  const [sending, setSending] = useState(false)

  const emailForm = useForm<EmailValues>({ resolver: zodResolver(emailSchema) })
  const otpForm = useForm<OtpValues>({ resolver: zodResolver(otpSchema) })

  async function onEmailSubmit(values: EmailValues) {
    setSending(true)
    setServerError('')
    try {
      const res = await fetch('/api/submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step: 'email', email: values.email, mobile: values.mobile }),
      })
      const json = await res.json()
      if (!res.ok) { setServerError(json.error || 'Something went wrong'); return }

      setPendingEmail(values.email)
      setPendingMobile(values.mobile)
      setPendingSubmissionId(json.submissionId)
      setIsDuplicate(json.duplicate ?? false)
      pushEvent({ event: 'email_otp_sent' })
      setPhase('otp')
    } catch {
      setServerError('Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  async function onOtpSubmit(values: OtpValues) {
    setSending(true)
    setServerError('')
    try {
      const res = await fetch('/api/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ submissionId: pendingSubmissionId, code: values.code }),
      })
      const json = await res.json()
      if (!res.ok) { setServerError(json.error || 'Invalid code. Please try again.'); return }

      pushEvent({ event: 'email_otp_verified' })
      onComplete({ email: pendingEmail, mobile: pendingMobile, submissionId: json.submissionId })
    } catch {
      setServerError('Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  if (phase === 'otp') {
    return (
      <div>
        {isDuplicate ? (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
            The information you provided has already been registered. Enter the password we sent to the associated email below to resume your submission.
          </div>
        ) : (
          <p className="text-[#64748B] mb-6 text-sm">
            We&apos;ve sent a 6-digit code to <strong className="text-[#1B3654]">{pendingEmail}</strong>. Enter it below to continue.
          </p>
        )}

        <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Verification Code</label>
            <input
              {...otpForm.register('code')}
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              className="w-full border border-[#CBD5E1] rounded-xl px-4 py-3 text-center text-2xl font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent"
            />
            {otpForm.formState.errors.code && (
              <p className="text-[#DC2626] text-xs mt-1">{otpForm.formState.errors.code.message}</p>
            )}
          </div>

          {serverError && <p className="text-[#DC2626] text-sm">{serverError}</p>}

          <button
            type="submit"
            disabled={sending}
            className="w-full bg-[#0D9488] hover:bg-[#0A766D] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            {sending ? 'Verifying…' : 'Verify & Continue'}
          </button>

          <button
            type="button"
            onClick={() => setPhase('email')}
            className="w-full text-[#64748B] text-sm hover:text-[#1B3654] transition-colors"
          >
            Use a different email
          </button>
        </form>
      </div>
    )
  }

  return (
    <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Email Address</label>
        <input
          {...emailForm.register('email')}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={cn(
            'w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-colors',
            emailForm.formState.errors.email ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
          )}
        />
        {emailForm.formState.errors.email && (
          <p className="text-[#DC2626] text-xs mt-1">{emailForm.formState.errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Mobile Number</label>
        <input
          {...emailForm.register('mobile')}
          type="tel"
          autoComplete="tel"
          placeholder="07700 900000"
          className={cn(
            'w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-colors',
            emailForm.formState.errors.mobile ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
          )}
        />
        {emailForm.formState.errors.mobile && (
          <p className="text-[#DC2626] text-xs mt-1">{emailForm.formState.errors.mobile.message}</p>
        )}
      </div>

      {serverError && <p className="text-[#DC2626] text-sm">{serverError}</p>}

      <button
        type="submit"
        disabled={sending}
        className="w-full bg-[#0D9488] hover:bg-[#0A766D] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors"
      >
        {sending ? 'Sending code…' : 'Continue'}
      </button>
    </form>
  )
}
