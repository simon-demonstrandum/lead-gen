import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { APP_CONFIG } from '@/lib/config'

export const metadata = { title: `Cookie Policy — ${APP_CONFIG.name}` }

export default function CookiePolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto prose prose-slate">
          <h1>Cookie Policy</h1>
          <p className="lead">Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>

          <p>
            This policy explains how {APP_CONFIG.name} uses cookies and similar technologies on our website. We use Google Tag Manager to manage cookie consent in line with GDPR requirements.
          </p>

          <h2>What are cookies?</h2>
          <p>
            Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work, or work more efficiently, and to provide information to site owners.
          </p>

          <h2>The cookies we use</h2>

          <h3>Necessary cookies (always active)</h3>
          <p>These cookies are required for the website to function and cannot be switched off. They include:</p>
          <ul>
            <li>Session management cookies</li>
            <li>Security cookies</li>
            <li>Cookie consent preference storage</li>
          </ul>

          <h3>Analytics cookies (optional)</h3>
          <p>These cookies help us understand how visitors interact with our website. Information is aggregated and anonymous. They include:</p>
          <ul>
            <li>Google Analytics (via Google Tag Manager) — measures traffic, page views, and user behaviour</li>
          </ul>

          <h3>Marketing cookies (optional)</h3>
          <p>These cookies are used to track visitors across websites and display relevant advertisements. They include:</p>
          <ul>
            <li>Google Ads conversion tracking (via Google Tag Manager)</li>
            <li>Meta Pixel (if configured)</li>
          </ul>

          <h2>Managing your preferences</h2>
          <p>
            When you first visit our site, you will be presented with a cookie banner where you can choose which categories of cookies to accept.
            You can change your preferences at any time by clearing your browser&apos;s local storage or cookies.
          </p>

          <h2>Contact</h2>
          <p>If you have questions about our use of cookies, contact us at [PRIVACY EMAIL].</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
