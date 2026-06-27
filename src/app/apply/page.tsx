'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProgressBar from '@/components/form/ProgressBar'
import Step1Email from '@/components/form/Step1Email'
import Step2Personal, { type Step2Values } from '@/components/form/Step2Personal'
import Step3Address, { type Step3Values } from '@/components/form/Step3Address'
import Step4Confirm from '@/components/form/Step4Confirm'
import {
  assignFormVariant,
  getBrowserId,
  getFormVariantStepCount,
  getStoredSubmissionId,
  setStoredSubmissionId,
  clearStoredSubmissionId,
} from '@/lib/variant'
import { pushEvent } from '@/lib/gtm'

const TOTAL_STEPS = 4

type FormState = {
  submissionId: string | null
  email: string
  mobile: string
}

export default function ApplyPage() {
  const [step, setStep] = useState(1)
  const [formVariant, setFormVariant] = useState('default')
  const [formState, setFormState] = useState<FormState>({ submissionId: null, email: '', mobile: '' })
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [shortlinkId, setShortlinkId] = useState<string | null>(null)

  useEffect(() => {
    const variant = assignFormVariant()
    setFormVariant(variant)

    const browserId = getBrowserId()
    const lpVariant = new URLSearchParams(window.location.search).get('lp_variant') ?? undefined
    const utmSource = new URLSearchParams(window.location.search).get('utm_source') ?? undefined
    const utmMedium = new URLSearchParams(window.location.search).get('utm_medium') ?? undefined
    const utmCampaign = new URLSearchParams(window.location.search).get('utm_campaign') ?? undefined
    const utmContent = new URLSearchParams(window.location.search).get('utm_content') ?? undefined
    const utmTerm = new URLSearchParams(window.location.search).get('utm_term') ?? undefined

    // Track the variant session
    fetch('/api/variant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ browserId, formVariant: variant, lpVariant }),
    }).catch(() => {})

    pushEvent({ event: 'page_view', page_path: '/apply', lp_variant: lpVariant, form_variant: variant })
    pushEvent({ event: 'form_start', form_variant: variant })
  }, [])

  function handleStep1Complete(data: { email: string; mobile: string; submissionId: string }) {
    setFormState({ submissionId: data.submissionId, email: data.email, mobile: data.mobile })
    setStoredSubmissionId(data.submissionId)
    pushEvent({ event: 'form_step_complete', step: 1, form_variant: formVariant })
    setStep(2)
  }

  async function handleStep2Next(data: Step2Values) {
    if (!formState.submissionId) return
    setSaving(true)
    await fetch('/api/submission', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: 'personal', id: formState.submissionId, ...data }),
    })
    setSaving(false)
    pushEvent({ event: 'form_step_complete', step: 2, form_variant: formVariant })
    setStep(3)
  }

  async function handleStep3Next(data: Step3Values) {
    if (!formState.submissionId) return
    setSaving(true)
    await fetch('/api/submission', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: 'address', id: formState.submissionId, ...data }),
    })
    setSaving(false)
    pushEvent({ event: 'form_step_complete', step: 3, form_variant: formVariant })
    setStep(4)
  }

  async function handleConfirmSubmit(consentGiven: boolean) {
    if (!formState.submissionId) return
    setSaving(true)
    const res = await fetch('/api/submission', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: 'confirm', id: formState.submissionId, consentGiven }),
    })
    const json = await res.json()
    setSaving(false)
    if (res.ok) {
      clearStoredSubmissionId()
      setShortlinkId(json.shortlinkId)
      pushEvent({ event: 'form_submit', form_variant: formVariant })
      setDone(true)
    }
  }

  const stepTitle: Record<number, string> = {
    1: 'Your contact details',
    2: 'About you',
    3: 'Your address',
    4: 'Review & submit',
  }

  if (done) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 bg-[#F0FDF4] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#1f8a5b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-[#1B3654] mb-3">Application submitted!</h1>
            <p className="text-[#64748B] mb-8">
              Thank you. We&apos;ve received your details and a specialist will be in touch shortly.
            </p>
            {shortlinkId && (
              <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0] text-sm">
                <p className="text-[#64748B] mb-2">Save this link to track your application:</p>
                <a
                  href={`/r/${shortlinkId}`}
                  className="font-mono text-[#0D9488] font-semibold break-all"
                >
                  {typeof window !== 'undefined' ? window.location.origin : ''}/r/{shortlinkId}
                </a>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="flex-1 py-10 px-4">
        <div className="max-w-lg mx-auto">
          <ProgressBar currentStep={step} totalSteps={TOTAL_STEPS} />

          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-card p-6 sm:p-8">
            <h1 className="text-xl font-bold text-[#1B3654] mb-6">{stepTitle[step]}</h1>

            {step === 1 && (
              <Step1Email
                submissionId={getStoredSubmissionId()}
                onComplete={handleStep1Complete}
              />
            )}
            {step === 2 && (
              <Step2Personal
                onNext={handleStep2Next}
                onBack={() => setStep(1)}
                saving={saving}
              />
            )}
            {step === 3 && (
              <Step3Address
                onNext={handleStep3Next}
                onBack={() => setStep(2)}
                saving={saving}
              />
            )}
            {step === 4 && formState.submissionId && (
              <Step4Confirm
                submissionId={formState.submissionId}
                shortlinkCode={shortlinkId ?? undefined}
                onBack={() => setStep(3)}
                onSubmit={handleConfirmSubmit}
                saving={saving}
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
