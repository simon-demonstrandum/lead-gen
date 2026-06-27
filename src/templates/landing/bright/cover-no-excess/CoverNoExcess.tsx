"use client";

/**
 * Hearth — No-Excess Boiler Cover (campaign mini-lander)
 * Message-matched hook: "Boiler Cover, No Excess" · warm/trustworthy aesthetic ·
 * short single-screen lead-capture form · concise AEO answer block + FAQ.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * CoverNoExcess.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./CoverNoExcess.module.css";

const FAQS = [
  {
    q: "What is no-excess boiler cover?",
    a: "It means you pay nothing per callout when an engineer visits — the repair is fully covered by your monthly plan. It costs slightly more than excess plans but removes any surprise charge when something breaks.",
  },
  {
    q: "How much is it?",
    a: "No-excess cover starts from around £8 a month, including unlimited 24/7 Gas Safe callouts and an annual service. The exact price depends on your boiler and level of cover.",
  },
  {
    q: "Is there a claim limit?",
    a: "No — our cover includes unlimited callouts, so a bad winter never means a bad bill. Parts and labour for covered repairs are included with no per-visit excess.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is no-excess boiler cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No-excess boiler cover means you pay nothing per callout when an engineer visits — the repair is fully covered by your monthly plan. It costs slightly more than excess plans but removes any surprise charges when something breaks.",
      },
    },
    {
      "@type": "Question",
      name: "How much is no-excess boiler cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No-excess cover starts from around £8 a month, including unlimited 24/7 Gas Safe callouts and an annual service. The exact price depends on your boiler and level of cover.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a claim limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our cover includes unlimited callouts, so a bad winter never means a bad bill. Parts and labour for covered repairs are included with no per-visit excess.",
      },
    },
  ],
};

export default function CoverNoExcess() {
  const [name, setName] = useState("");
  const [postcode, setPostcode] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

  return (
    <main className={styles.root}>
      {/* SEO/AEO assets — hoisted to <head> by React 19 */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Figtree:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>H</div>
          <span className={styles.brandName}>Hearth</span>
        </div>
        <span className={styles.rating}>★★★★★ 4.7 · 14,300 reviews</span>
      </header>

      {/* HERO + FORM */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            No excess · 24/7 Gas Safe engineers
          </div>
          <h1 className={styles.h1}>
            Boiler cover with <span>£0 excess</span> — ever.
          </h1>
          <p className={styles.lede}>
            When the heating fails, an engineer comes out and you pay nothing
            extra. Unlimited callouts and an annual service, from just £8 a
            month.
          </p>
          <div className={styles.ticks}>
            <span className={styles.tickIcon}>✓</span> No callout excess
            &nbsp;{" "}
            <span className={styles.tickIcon}>✓</span> Unlimited visits &nbsp;{" "}
            <span className={styles.tickIcon}>✓</span> Cancel anytime
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <div className={styles.cardHeadTitle}>Get covered in 3 minutes</div>
            <div className={styles.cardHeadSub}>No-excess plan · from £8/mo</div>
          </div>
          <div className={styles.cardBody}>
            {!done && (
              <div>
                <div className={styles.fieldRow}>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className={styles.input}
                  />
                  <input
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="Postcode"
                    className={styles.input}
                  />
                </div>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className={`${styles.input} ${styles.inputFull}`}
                />
                <button
                  onClick={() => setDone(true)}
                  className={styles.btnPrimary}
                >
                  Start my no-excess cover
                </button>
                <p className={styles.secure}>No upfront fee · Secure checkout</p>
              </div>
            )}
            {done && (
              <div className={styles.done}>
                <div className={styles.doneIcon}>✓</div>
                <div className={styles.doneTitle}>
                  Welcome aboard, {firstName}!
                </div>
                <p className={styles.doneText}>
                  Your no-excess cover is ready to activate — check your inbox to
                  confirm and you&apos;re protected from today.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AEO ANSWER BLOCK */}
      <section className={styles.band}>
        <div className={styles.bandInner}>
          <p className={styles.kicker}>In short</p>
          <h2 className={styles.answerH2}>
            What is no-excess boiler cover, and is it worth it?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              No-excess cover means you pay nothing per callout — covered repairs
              are fully included in your monthly plan.
            </strong>{" "}
            It costs a little more than excess plans but removes any surprise
            charge at the worst possible moment.
          </p>
          <p className={styles.answerP}>
            It&apos;s the best fit if you&apos;d rather have total certainty, or
            your boiler is a few years old. Every Hearth plan includes unlimited
            callouts and 24/7 Gas Safe engineers, so a cold snap never turns into
            a big bill.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqH2}>No-excess cover questions</h2>
        {FAQS.map((f) => (
          <details key={f.q} className={styles.faqDetails}>
            <summary className={styles.faqSummary}>
              {f.q}
              <span>+</span>
            </summary>
            <p className={styles.faqAnswer}>{f.a}</p>
          </details>
        ))}
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Hearth Home Cover is a trading name of Hearth Services Ltd. Prices are
          illustrative; the exact premium depends on your property and boiler,
          confirmed before purchase. Cover is subject to terms, exclusions and a
          14-day cooling-off period. © 2026 Hearth Services Ltd.
        </p>
      </footer>
    </main>
  );
}
