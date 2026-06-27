import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { APP_CONFIG } from '@/lib/config'

export const metadata = { title: `Privacy Policy — ${APP_CONFIG.name}` }

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto prose prose-slate">
          <h1>Privacy Policy</h1>
          <p className="lead">Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>

          <h2>1. Who we are</h2>
          <p>
            {APP_CONFIG.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates as an introducer, connecting individuals with third-party providers who may be able to assist them.
            Our registered address is [COMPANY ADDRESS].
          </p>

          <h2>2. What data we collect</h2>
          <p>When you complete our application form we collect:</p>
          <ul>
            <li>Contact details: email address, mobile number</li>
            <li>Personal details: full name, date of birth, title</li>
            <li>Address details: full UK postal address</li>
            <li>Technical data: IP address, browser type, UTM parameters, referrer URL</li>
          </ul>

          <h2>3. Why we collect it and our legal basis</h2>
          <p>We process your data under the following legal bases (UK GDPR Article 6):</p>
          <ul>
            <li><strong>Consent (Art. 6(1)(a))</strong> — you have explicitly consented to your data being shared with interested third parties.</li>
            <li><strong>Legitimate interests (Art. 6(1)(f))</strong> — to prevent fraud, maintain security, and improve our service.</li>
          </ul>

          <h2>4. Who we share your data with</h2>
          <p>
            With your consent, we share your personal information with regulated third-party partners (&quot;Buyers&quot;) who may be interested in providing you with relevant products or services.
            A list of current Buyers is available on request. Each Buyer has their own privacy policy which will govern how they use your data once received.
          </p>
          <p>We may also share data with:</p>
          <ul>
            <li>Our technology service providers (hosting, email, analytics) acting as data processors</li>
            <li>Law enforcement or regulatory bodies where legally required</li>
          </ul>

          <h2>5. How long we keep your data</h2>
          <p>
            We retain your personal data for up to 24 months from the date of submission, after which it is securely deleted. You may request earlier deletion at any time.
          </p>

          <h2>6. Your rights</h2>
          <p>Under UK GDPR you have the right to:</p>
          <ul>
            <li><strong>Access</strong> the personal data we hold about you</li>
            <li><strong>Rectification</strong> of inaccurate data</li>
            <li>
              <strong>Erasure</strong> (&quot;right to be forgotten&quot;) —{' '}
              <a href="/privacy/erasure">submit a data removal request</a>.
              Where your data has been shared with third-party Buyers, we will notify them of your request
              as required by UK GDPR Article 19. We cannot guarantee deletion by those parties; you may
              also contact them directly (details available on request).
            </li>
            <li><strong>Restriction</strong> of processing</li>
            <li><strong>Data portability</strong></li>
            <li><strong>Object</strong> to processing (including for direct marketing)</li>
            <li><strong>Withdraw consent</strong> at any time (without affecting prior processing)</li>
          </ul>
          <p>To exercise any right other than erasure, contact us at: [PRIVACY EMAIL]</p>

          <h2>7. Cookies</h2>
          <p>See our <a href="/cookies">Cookie Policy</a> for full details.</p>

          <h2>8. Complaints</h2>
          <p>
            If you believe we have mishandled your data, you have the right to lodge a complaint with the Information Commissioner&apos;s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
          </p>

          <p className="text-sm text-slate-500 mt-8">
            <strong>Note:</strong> This policy is a template and must be reviewed by a qualified solicitor before publication, particularly the sections relating to third-party Buyers and data retention.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
