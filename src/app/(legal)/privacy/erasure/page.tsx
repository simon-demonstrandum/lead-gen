import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ErasureForm from '@/components/ErasureForm'
import { APP_CONFIG } from '@/lib/config'

export const metadata = { title: `Data Removal Request — ${APP_CONFIG.name}` }

export default function ErasurePage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-xl mx-auto">
          {/* Page header */}
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-widest text-[#0D9488] mb-2">Your rights</p>
            <h1 className="text-2xl font-bold text-[#1B3654] mb-3">Request removal of your personal data</h1>
            <p className="text-slate-600 text-sm leading-relaxed">
              Under the UK General Data Protection Regulation (UK GDPR), you have the right to request that we
              erase the personal data we hold about you. Complete the form below and we will process your request
              within <strong>30 days</strong>.
            </p>
          </div>

          {/* What happens */}
          <div className="mb-8 rounded-xl border border-slate-200 bg-slate-50 divide-y divide-slate-200">
            {[
              {
                step: '1',
                title: 'We remove your data from our records',
                body: 'Your personal information (name, contact details, address) will be permanently anonymised in our database.',
              },
              {
                step: '2',
                title: 'We notify any third parties',
                body: 'Where your data has been shared with third-party partners, we will notify them of your request as required by UK GDPR Article 19. We cannot guarantee deletion by those parties — you may also wish to contact them directly.',
              },
              {
                step: '3',
                title: 'We confirm by email',
                body: 'You will receive a confirmation email once your request has been processed.',
              },
            ].map(item => (
              <div key={item.step} className="flex gap-4 p-4">
                <span className="flex-none mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#1B3654] text-white text-xs font-bold">
                  {item.step}
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-800">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <ErasureForm />
          </div>

          {/* Footer note */}
          <p className="mt-6 text-xs text-slate-400 text-center">
            For other rights requests (access, rectification, portability) or to make a complaint, contact us at{' '}
            <a href={`mailto:privacy@${new URL(APP_CONFIG.url).hostname}`} className="underline hover:text-slate-600">
              {`privacy@${new URL(APP_CONFIG.url).hostname}`}
            </a>
            . You also have the right to complain to the{' '}
            <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">
              ICO
            </a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
