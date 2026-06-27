'use client'

import { useEffect } from 'react'
import { type ConsentRecord } from '@/lib/consent'

export default function ConsentUpdater() {
  useEffect(() => {
    function handleConsentUpdate(e: Event) {
      const detail = (e as CustomEvent<ConsentRecord>).detail
      if (typeof window === 'undefined' || !window.dataLayer) return
      window.dataLayer.push({
        event: 'consent_update',
        analytics: detail.analytics,
        marketing: detail.marketing,
      })
      // Also call gtag consent update for GTM Consent Mode v2
      // @ts-expect-error gtag is injected by GTM
      if (typeof gtag === 'function') {
        // @ts-expect-error
        gtag('consent', 'update', {
          analytics_storage: detail.analytics ? 'granted' : 'denied',
          ad_storage: detail.marketing ? 'granted' : 'denied',
          ad_user_data: detail.marketing ? 'granted' : 'denied',
          ad_personalization: detail.marketing ? 'granted' : 'denied',
        })
      }
    }

    window.addEventListener('consentUpdate', handleConsentUpdate)
    return () => window.removeEventListener('consentUpdate', handleConsentUpdate)
  }, [])

  return null
}
