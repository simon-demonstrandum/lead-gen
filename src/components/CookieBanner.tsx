'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { type ConsentState, saveConsentRecord, getStoredConsent } from '@/lib/consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [analyticsConsent, setAnalyticsConsent] = useState(false)
  const [marketingConsent, setMarketingConsent] = useState(false)

  useEffect(() => {
    const stored = getStoredConsent()
    if (!stored) {
      setVisible(true)
    } else {
      setAnalyticsConsent(stored.analytics)
      setMarketingConsent(stored.marketing)
    }
  }, [])

  const saveConsent = async (consent: ConsentState) => {
    await saveConsentRecord(consent)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6" role="dialog" aria-label="Cookie preferences">
      <div className="max-w-4xl mx-auto bg-white rounded-t-2xl md:rounded-2xl shadow-modal border border-[#E2E8F0] overflow-hidden">
        <div className="p-5 md:p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="flex-shrink-0 w-8 h-8 bg-[#0D9488]/10 rounded-full flex items-center justify-center mt-0.5">
              <svg className="w-4 h-4 text-[#0D9488]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-[#1B3654] text-base mb-1">We value your privacy</h3>
              <p className="text-sm text-[#64748B]">
                We use cookies to improve your experience and analyse site traffic. You can choose which cookies to allow below.{' '}
                <a href="/cookies" className="underline hover:text-[#1B3654]">Learn more</a>
              </p>
            </div>
          </div>

          {showPreferences && (
            <div className="bg-[#F8FAFC] rounded-xl p-4 mb-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#1E293B]">Necessary Cookies</p>
                  <p className="text-xs text-[#64748B]">Required for the website to function. Cannot be disabled.</p>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <div className="w-10 h-6 bg-[#0D9488] rounded-full flex items-center justify-end px-1">
                    <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                  </div>
                  <span className="text-xs text-[#64748B]">Always on</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="text-sm font-semibold text-[#1E293B]">Analytics Cookies</p>
                  <p className="text-xs text-[#64748B]">Help us understand how visitors use our site.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnalyticsConsent(v => !v)}
                  className={cn(
                    'relative flex-shrink-0 w-10 h-6 rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]',
                    analyticsConsent ? 'bg-[#0D9488]' : 'bg-[#CBD5E1]'
                  )}
                  aria-checked={analyticsConsent}
                  role="switch"
                >
                  <span className={cn(
                    'absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200',
                    analyticsConsent ? 'translate-x-5' : 'translate-x-1'
                  )} />
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="text-sm font-semibold text-[#1E293B]">Marketing Cookies</p>
                  <p className="text-xs text-[#64748B]">Used to show relevant advertisements and track conversions.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMarketingConsent(v => !v)}
                  className={cn(
                    'relative flex-shrink-0 w-10 h-6 rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]',
                    marketingConsent ? 'bg-[#0D9488]' : 'bg-[#CBD5E1]'
                  )}
                  aria-checked={marketingConsent}
                  role="switch"
                >
                  <span className={cn(
                    'absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200',
                    marketingConsent ? 'translate-x-5' : 'translate-x-1'
                  )} />
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <button
              onClick={() => saveConsent({ necessary: true, analytics: true, marketing: true })}
              className="w-full sm:w-auto bg-[#0D9488] hover:bg-[#0A766D] text-white font-semibold py-2.5 px-5 rounded-xl text-sm transition-colors"
            >
              Accept All
            </button>
            <button
              onClick={() => saveConsent({ necessary: true, analytics: false, marketing: false })}
              className="w-full sm:w-auto bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1B3654] font-semibold py-2.5 px-5 rounded-xl text-sm transition-colors"
            >
              Reject Non-Essential
            </button>
            {showPreferences ? (
              <button
                onClick={() => saveConsent({ necessary: true, analytics: analyticsConsent, marketing: marketingConsent })}
                className="w-full sm:w-auto border-2 border-[#1B3654] text-[#1B3654] hover:bg-[#1B3654] hover:text-white font-semibold py-2.5 px-5 rounded-xl text-sm transition-colors"
              >
                Save Preferences
              </button>
            ) : (
              <button
                onClick={() => setShowPreferences(true)}
                className="w-full sm:w-auto text-[#64748B] hover:text-[#1B3654] font-medium py-2.5 px-5 rounded-xl text-sm transition-colors underline"
              >
                Manage Preferences
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
