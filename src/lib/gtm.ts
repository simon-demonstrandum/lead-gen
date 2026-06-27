declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

export type GTMEvent =
  | { event: 'page_view'; page_path: string; lp_variant?: string; form_variant?: string }
  | { event: 'form_start'; form_variant: string }
  | { event: 'form_step_complete'; step: number; form_variant: string }
  | { event: 'email_otp_sent' }
  | { event: 'email_otp_verified' }
  | { event: 'form_submit'; form_variant: string; first_lp_variant?: string }
  | { event: 'consent_update'; analytics: boolean; marketing: boolean }

export function pushEvent(event: GTMEvent) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(event as Record<string, unknown>)
}
