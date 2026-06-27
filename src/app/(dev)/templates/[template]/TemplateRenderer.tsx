'use client'

import dynamic from 'next/dynamic'
import type { ComponentType } from 'react'

const COMPONENTS: Record<string, ComponentType> = {
  // bold
  'claims-blackhorse': dynamic(() => import('@/templates/landing/bold/claims-blackhorse/ClaimsBlackhorse')),
  'claims-split':      dynamic(() => import('@/templates/landing/bold/claims-split/ClaimsSplit')),
  'claims-sticky':     dynamic(() => import('@/templates/landing/bold/claims-sticky/ClaimsSticky')),
  // bright
  'cover-no-excess': dynamic(() => import('@/templates/landing/bright/cover-no-excess/CoverNoExcess')),
  'cover-plans':     dynamic(() => import('@/templates/landing/bright/cover-plans/CoverPlans')),
  'cover-split':     dynamic(() => import('@/templates/landing/bright/cover-split/CoverSplit')),
  // brutalist
  'injury-brutalist':  dynamic(() => import('@/templates/landing/brutalist/injury-brutalist/InjuryBrutalist')),
  'injury-motorcycle': dynamic(() => import('@/templates/landing/brutalist/injury-motorcycle/InjuryMotorcycle')),
  'injury-split':      dynamic(() => import('@/templates/landing/brutalist/injury-split/InjurySplit')),
  // clean
  'solar-grants': dynamic(() => import('@/templates/landing/clean/solar-grants/SolarGrants')),
  'solar-quiz':   dynamic(() => import('@/templates/landing/clean/solar-quiz/SolarQuiz')),
  'solar-split':  dynamic(() => import('@/templates/landing/clean/solar-split/SolarSplit')),
  // data
  'business-grants':   dynamic(() => import('@/templates/landing/data/business-grants/BusinessGrants')),
  'funding-split':     dynamic(() => import('@/templates/landing/data/funding-split/FundingSplit')),
  'grants-innovate-uk': dynamic(() => import('@/templates/landing/data/grants-innovate-uk/GrantsInnovateUk')),
  // editorial
  'rd-credits':    dynamic(() => import('@/templates/landing/editorial/rd-credits/RdCredits')),
  'rd-split':      dynamic(() => import('@/templates/landing/editorial/rd-split/RdSplit')),
  'rdcredits-2026': dynamic(() => import('@/templates/landing/editorial/rdcredits-2026/RdCredits2026')),
  // gradient
  'debt-calculator': dynamic(() => import('@/templates/landing/gradient/debt-calculator/DebtCalculator')),
  'debt-iva':        dynamic(() => import('@/templates/landing/gradient/debt-iva/DebtIva')),
  'debt-split':      dynamic(() => import('@/templates/landing/gradient/debt-split/DebtSplit')),
  // industrial
  'business-energy': dynamic(() => import('@/templates/landing/industrial/business-energy/BusinessEnergy')),
  'energy-renewal':  dynamic(() => import('@/templates/landing/industrial/energy-renewal/EnergyRenewal')),
  'energy-split':    dynamic(() => import('@/templates/landing/industrial/energy-split/EnergySplit')),
  // luxury
  'windows-bifold':  dynamic(() => import('@/templates/landing/luxury/windows-bifold/WindowsBifold')),
  'windows-luxury':  dynamic(() => import('@/templates/landing/luxury/windows-luxury/WindowsLuxury')),
  'windows-split':   dynamic(() => import('@/templates/landing/luxury/windows-split/WindowsSplit')),
  // playful
  'grant-boiler-upgrade': dynamic(() => import('@/templates/landing/playful/grant-boiler-upgrade/GrantBoilerUpgrade')),
  'grant-split':          dynamic(() => import('@/templates/landing/playful/grant-split/GrantSplit')),
  'grant-wizard':         dynamic(() => import('@/templates/landing/playful/grant-wizard/GrantWizard')),
  // premium
  'mortgage-rates':      dynamic(() => import('@/templates/landing/premium/mortgage-rates/MortgageRates')),
  'mortgage-remortgage': dynamic(() => import('@/templates/landing/premium/mortgage-remortgage/MortgageRemortgage')),
  'mortgage-split':      dynamic(() => import('@/templates/landing/premium/mortgage-split/MortgageSplit')),
  // warm
  'life-cover-sticky': dynamic(() => import('@/templates/landing/warm/life-cover-sticky/LifeCoverSticky')),
  'life-free-gift':    dynamic(() => import('@/templates/landing/warm/life-free-gift/LifeFreeGift')),
  'life-split':        dynamic(() => import('@/templates/landing/warm/life-split/LifeSplit')),
}

export const TEMPLATE_SLUGS = Object.keys(COMPONENTS)

export default function TemplateRenderer({ template }: { template: string }) {
  const Comp = COMPONENTS[template]
  if (!Comp) return null
  return <Comp />
}
