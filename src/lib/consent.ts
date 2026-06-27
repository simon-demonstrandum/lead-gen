import { APP_CONFIG } from './config'

export type ConsentState = {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

export type ConsentRecord = ConsentState & {
  consentId: string
  timestamp: string
}

export async function buildConsentRecord(consent: ConsentState): Promise<ConsentRecord> {
  const timestamp = new Date().toISOString()
  const encoder = new TextEncoder()
  const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(navigator.userAgent))
  const uaHash = Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 16)
  const flags = `n${consent.necessary ? '1' : '0'}a${consent.analytics ? '1' : '0'}m${consent.marketing ? '1' : '0'}`
  return { ...consent, consentId: `${uaHash}-${timestamp}-${flags}`, timestamp }
}

export async function saveConsentRecord(consent: ConsentState): Promise<ConsentRecord> {
  const record = await buildConsentRecord(consent)
  localStorage.setItem(APP_CONFIG.consentStorageKey, JSON.stringify(record))
  window.dispatchEvent(new CustomEvent('consentUpdate', { detail: record }))
  fetch('/api/consent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  }).catch(() => {/* non-critical */})
  return record
}

export function getStoredConsent(): ConsentRecord | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(APP_CONFIG.consentStorageKey)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
