import { APP_CONFIG } from './config'

const { variantStorageKeys, formVariants } = APP_CONFIG

function randomId(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(12)))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

export function getBrowserId(): string {
  const stored = localStorage.getItem(variantStorageKeys.browserId)
  if (stored) return stored
  const id = randomId()
  localStorage.setItem(variantStorageKeys.browserId, id)
  return id
}

export function assignFormVariant(): string {
  // URL param wins — allows sales/marketing to force a variant via link
  const params = new URLSearchParams(window.location.search)
  const fromUrl = params.get('form_variant')
  if (fromUrl && formVariants.some(v => v.id === fromUrl)) {
    localStorage.setItem(variantStorageKeys.formVariant, fromUrl)
    return fromUrl
  }

  // Respect a previously assigned variant (sticky per browser)
  const stored = localStorage.getItem(variantStorageKeys.formVariant)
  if (stored && formVariants.some(v => v.id === stored)) return stored

  // Auto-assign by weight
  const rand = Math.random()
  let cumulative = 0
  for (const variant of formVariants) {
    cumulative += variant.weight
    if (rand < cumulative) {
      localStorage.setItem(variantStorageKeys.formVariant, variant.id)
      return variant.id
    }
  }

  const fallback = formVariants[0].id
  localStorage.setItem(variantStorageKeys.formVariant, fallback)
  return fallback
}

export function getStoredFormVariant(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(variantStorageKeys.formVariant)
}

export function getFormVariantStepCount(variantId: string): number {
  return formVariants.find(v => v.id === variantId)?.steps ?? 4
}

export function getStoredSubmissionId(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(variantStorageKeys.submissionId)
}

export function setStoredSubmissionId(id: string) {
  localStorage.setItem(variantStorageKeys.submissionId, id)
}

export function clearStoredSubmissionId() {
  localStorage.removeItem(variantStorageKeys.submissionId)
}
