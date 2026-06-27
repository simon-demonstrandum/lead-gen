import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { APP_CONFIG } from '@/lib/config'

export const metadata = { title: `Terms of Service — ${APP_CONFIG.name}` }

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto prose prose-slate">
          <h1>Terms of Service</h1>
          <p className="lead">Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>

          <h2>1. About us</h2>
          <p>
            {APP_CONFIG.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is an introducer service. We are not a regulated financial adviser, lender, or service provider.
            We connect individuals (&quot;you&quot;) with third-party providers who may be able to assist you.
          </p>

          <h2>2. Our service</h2>
          <p>By submitting your details through our platform, you are:</p>
          <ul>
            <li>Providing accurate and truthful information</li>
            <li>Consenting to your details being shared with relevant third-party partners</li>
            <li>Acknowledging that we act as an introducer only and are not party to any agreement between you and a third-party provider</li>
          </ul>

          <h2>3. No obligation</h2>
          <p>
            Submitting your details does not oblige you to proceed with any offer made by a third-party partner. You are free to decline any offer.
          </p>

          <h2>4. Accuracy of information</h2>
          <p>
            You confirm that all information provided is accurate, complete, and up to date. Providing false information may result in your application being cancelled.
          </p>

          <h2>5. Third-party partners</h2>
          <p>
            We share your information with regulated third-party partners (&quot;Buyers&quot;) who may contact you by email, phone, or SMS regarding relevant products or services.
            Each Buyer is responsible for complying with applicable law in their communications with you. We are not liable for the actions of any Buyer.
          </p>

          <h2>6. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, {APP_CONFIG.name} shall not be liable for any loss or damage arising from your use of this service or from any relationship
            formed between you and a third-party partner.
          </p>

          <h2>7. Governing law</h2>
          <p>These Terms are governed by the laws of England and Wales.</p>

          <h2>8. Changes</h2>
          <p>We may update these Terms from time to time. Continued use of the service following an update constitutes acceptance of the revised Terms.</p>

          <p className="text-sm text-slate-500 mt-8">
            <strong>Note:</strong> This document is a template. It must be reviewed and approved by a qualified solicitor before publication.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
