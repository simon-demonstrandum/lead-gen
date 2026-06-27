// Per-fork configuration — update these values for each deployment.

export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'Lead Gen',
  // Unique slug for this fork — used to scope all DB queries to this campaign.
  // Must be set per fork. Use lowercase-kebab-case e.g. 'solar-panels', 'car-finance'.
  campaign: process.env.CAMPAIGN_SLUG || 'default',
  description: 'Get your free quote today.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',

  // Form variants with auto-assignment weights (must sum to 1.0).
  // Add variants here; create matching components in src/components/form/.
  // URL param ?form_variant=<id> always overrides auto-assignment.
  formVariants: [
    { id: 'default', weight: 1.0, steps: 4 },
    // { id: 'short',   weight: 0.3, steps: 2 },
  ] as { id: string; weight: number; steps: number }[],

  // Landing page variant IDs — used for tracking only.
  // Add a route for each under src/app/(landing)/.
  lpVariants: ['home'] as string[],

  otp: {
    expiryMinutes: 10,
    codeLength: 6,
  },

  // Consent localStorage key — change per fork to avoid cross-project bleed.
  consentStorageKey: 'lg_consent',

  // Variant session localStorage keys.
  variantStorageKeys: {
    browserId: 'lg_browser_id',
    formVariant: 'lg_form_variant',
    submissionId: 'lg_submission_id',
  },
} as const
