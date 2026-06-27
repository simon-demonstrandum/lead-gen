import Link from 'next/link'

interface LandingHeroProps {
  headline: string
  subheadline: string
  ctaText?: string
  ctaHref?: string
  lpVariant?: string
}

export default function LandingHero({
  headline,
  subheadline,
  ctaText = 'Get Started',
  ctaHref = '/apply',
  lpVariant,
}: LandingHeroProps) {
  const href = lpVariant ? `${ctaHref}?lp_variant=${lpVariant}` : ctaHref

  return (
    <section className="bg-[#1B3654] text-white py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">{headline}</h1>
        <p className="text-lg text-blue-100 mb-10 max-w-xl mx-auto">{subheadline}</p>
        <Link
          href={href}
          className="inline-block bg-[#0D9488] hover:bg-[#0A766D] text-white font-bold px-8 py-4 rounded-2xl text-lg transition-colors shadow-lg"
        >
          {ctaText}
        </Link>
      </div>
    </section>
  )
}
