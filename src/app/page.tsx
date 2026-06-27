import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LandingHero from '@/components/landing/LandingHero'
import LandingCTA from '@/components/landing/LandingCTA'
import LandingFAQ from '@/components/landing/LandingFAQ'

const FAQ_ITEMS = [
  {
    question: 'How does it work?',
    answer: 'Fill in our short form — it only takes a couple of minutes. We&apos;ll match you with the best offer and a specialist will be in touch.',
  },
  {
    question: 'Is this free?',
    answer: 'Yes, submitting your details is completely free. You are under no obligation.',
  },
  {
    question: 'Who will contact me?',
    answer: 'Your details may be passed to regulated third-party partners who can provide you with relevant products or services. See our Privacy Policy for full details.',
  },
  {
    question: 'How long does it take?',
    answer: 'Most applications take under 3 minutes to complete.',
  },
]

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <LandingHero
          headline="Your headline goes here"
          subheadline="A clear, compelling subheadline that explains the value proposition in one or two sentences."
          ctaText="Get Started Free"
          lpVariant="home"
        />

        {/* Value props */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { icon: '⚡', title: 'Fast', body: 'Complete your application in under 3 minutes.' },
              { icon: '🔒', title: 'Secure', body: 'Your data is encrypted and handled under UK GDPR.' },
              { icon: '✅', title: 'No obligation', body: 'Free to apply. No commitment required.' },
            ].map(v => (
              <div key={v.title} className="p-6 rounded-2xl border border-[#E2E8F0]">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-[#1B3654] mb-2">{v.title}</h3>
                <p className="text-sm text-[#64748B]">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        <LandingFAQ items={FAQ_ITEMS} />
        <LandingCTA lpVariant="home" />
      </main>
      <Footer />
    </>
  )
}
