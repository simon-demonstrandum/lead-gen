import Script from 'next/script'
import { APP_CONFIG } from '@/lib/config'

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID
const CONSENT_KEY = APP_CONFIG.consentStorageKey

export default function GoogleTagManager() {
  if (!GTM_ID) return null

  return (
    <>
      <Script
        id="gtm-consent-defaults"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}

            gtag('consent', 'default', {
              'analytics_storage':     'denied',
              'ad_storage':            'denied',
              'ad_user_data':          'denied',
              'ad_personalization':    'denied',
              'functionality_storage': 'granted',
              'security_storage':      'granted',
              'wait_for_update':        2000
            });

            try {
              var _c = JSON.parse(localStorage.getItem('${CONSENT_KEY}') || 'null');
              if (_c) {
                gtag('consent', 'update', {
                  'analytics_storage':  _c.analytics ? 'granted' : 'denied',
                  'ad_storage':         _c.marketing ? 'granted' : 'denied',
                  'ad_user_data':       _c.marketing ? 'granted' : 'denied',
                  'ad_personalization': _c.marketing ? 'granted' : 'denied'
                });
              }
            } catch(e) {}
          `,
        }}
      />
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
        }}
      />
    </>
  )
}

export function GTMNoScript() {
  if (!GTM_ID) return null
  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  )
}
