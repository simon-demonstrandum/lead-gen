import Link from 'next/link'

interface LandingCTAProps {
  headline?: string
  ctaText?: string
  ctaHref?: string
  lpVariant?: string
}

export default function LandingCTA({
  headline = 'Ready to get started?',
  ctaText = 'Apply Now — It Only Takes 2 Minutes',
  ctaHref = '/apply',
  lpVariant,
}: LandingCTAProps) {
  const href = lpVariant ? `${ctaHref}?lp_variant=${lpVariant}` : ctaHref

  return (
    <section className="bg-[#F0FDF4] border-t border-[#D1FAE5] py-16 px-4">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1B3654] mb-6">{headline}</h2>
        <Link
          href={href}
          className="inline-block bg-[#0D9488] hover:bg-[#0A766D] text-white font-bold px-8 py-4 rounded-2xl text-lg transition-colors shadow-md"
        >
          {ctaText}
        </Link>
      </div>
    </section>
  )
}
