import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LandingHero from '@/components/landing/LandingHero'
import LandingCTA from '@/components/landing/LandingCTA'
import LandingFAQ from '@/components/landing/LandingFAQ'
import { APP_CONFIG } from '@/lib/config'

// Define content per LP variant. Add new variants to APP_CONFIG.lpVariants and here.
const LP_CONTENT: Record<string, {
  headline: string
  subheadline: string
  ctaText: string
  faqItems: { question: string; answer: string }[]
}> = {
  home: {
    headline: 'Your headline goes here',
    subheadline: 'A compelling subheadline for this landing page variant.',
    ctaText: 'Get Started',
    faqItems: [
      { question: 'How does it work?', answer: 'Fill in our short form and we\'ll match you with the best offer.' },
      { question: 'Is it free?', answer: 'Yes, completely free and no obligation.' },
    ],
  },
  // Add more variants here:
  // savings: { ... },
}

export function generateStaticParams() {
  return APP_CONFIG.lpVariants.map(lp => ({ lpVariant: lp }))
}

export default async function LandingPage({ params }: { params: Promise<{ lpVariant: string }> }) {
  const { lpVariant } = await params

  const content = LP_CONTENT[lpVariant]
  if (!content) notFound()

  return (
    <>
      <Header />
      <main className="flex-1">
        <LandingHero
          headline={content.headline}
          subheadline={content.subheadline}
          ctaText={content.ctaText}
          lpVariant={lpVariant}
        />
        <LandingFAQ items={content.faqItems} />
        <LandingCTA lpVariant={lpVariant} />
      </main>
      <Footer />
    </>
  )
}
