"use client";

/**
 * Ardene — Aluminium Bifold Doors (campaign mini-lander)
 * Premium / heritage aesthetic · full-bleed hero · message-matched lead-capture.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * WindowsBifold.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React 19.
 */

import { useState } from "react";
import styles from "./WindowsBifold.module.css";

const FAQS = [
  {
    q: "How much do aluminium bifolds cost?",
    a: "A typical 3-panel aluminium bifold ranges from around £3,000 to £6,000 supplied and fitted, depending on size, finish and glazing. You get a fixed, itemised quote at your free design visit, with 0% finance available.",
  },
  {
    q: "Aluminium or uPVC?",
    a: "Aluminium allows much slimmer sightlines and wider spans than uPVC, with greater strength and a contemporary finish. It costs more but lasts longer, with strong thermal performance via modern thermal breaks.",
  },
  {
    q: "How long does installation take?",
    a: "Most bifold installations are completed in one to two days by our own fitters, with minimal disruption and a full clean-up afterwards.",
  },
];

const TRUST = [
  { n: "Lifetime", l: "frame guarantee" },
  { n: "0% APR", l: "finance available" },
  { n: "FENSA", l: "registered" },
  { n: "Own fitters", l: "never subcontracted" },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much do aluminium bifold doors cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A typical 3-panel aluminium bifold door ranges from around £3,000 to £6,000 supplied and fitted, depending on size, finish and glazing. We provide a fixed, itemised quote at your free design visit, with 0% finance available.",
      },
    },
    {
      "@type": "Question",
      name: "Are aluminium bifolds better than uPVC?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Aluminium allows much slimmer sightlines and wider spans than uPVC, with greater strength and a more contemporary finish. It carries a higher price but a longer lifespan and better thermal performance with modern thermal breaks.",
      },
    },
    {
      "@type": "Question",
      name: "How long do bifold doors take to install?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most bifold door installations are completed in one to two days by our own fitters, with minimal disruption and a full clean-up afterwards.",
      },
    },
  ],
};

export default function WindowsBifold() {
  const [name, setName] = useState("");
  const [postcode, setPostcode] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const submit = () => setDone(true);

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
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandName}>ARDENE</span>
          <span className={styles.brandEst}>EST. 1994</span>
        </div>
        <a href="tel:08005550000" className={styles.headerPhone}>
          0800 555 0000
        </a>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroTexture} />
        <div aria-hidden="true" className={styles.heroPlaceholder}>
          [ full-bleed photo — open-plan kitchen with aluminium bifolds to
          garden ]
        </div>
        <div aria-hidden="true" className={styles.heroScrim} />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              SLIM-FRAME ALUMINIUM BIFOLDS · MADE IN BRITAIN
            </div>
            <h1 className={styles.h1}>
              Open your home
              <br />
              to the garden.
            </h1>
            <p className={styles.lede}>
              Handcrafted aluminium bifold doors with the slimmest sightlines,
              fitted by our own master installers and guaranteed for life.
            </p>
          </div>

          {/* FORM CARD */}
          <div className={styles.card}>
            {!done && (
              <div>
                <div className={styles.cardTitle}>Free design visit</div>
                <p className={styles.cardSub}>
                  Fixed quote · No pressure, no obligation
                </p>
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
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone"
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button onClick={submit} className={styles.submit}>
                  Request my visit
                </button>
                <p className={styles.rating}>
                  ★★★★★ 4.9 from 1,870 homeowners
                </p>
              </div>
            )}
            {done && (
              <div className={styles.thanks}>
                <div className={styles.thanksTitle}>Thank you, {firstName}.</div>
                <p className={styles.thanksText}>
                  A senior design consultant will call to arrange your bifold
                  design visit at a time that suits you.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className={styles.trust}>
        <div className={styles.trustInner}>
          {TRUST.map((t) => (
            <div key={t.l} className={styles.trustItem}>
              <div className={styles.trustNum}>{t.n}</div>
              <div className={styles.trustLabel}>{t.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER BLOCK */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <div className={styles.answerKicker}>THE STRAIGHT ANSWER</div>
          <h2 className={styles.answerH2}>
            How much do aluminium bifold doors cost?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              A typical 3-panel aluminium bifold runs from about £3,000 to £6,000
              supplied and fitted
            </strong>
            , driven by size, finish and glazing. Aluminium costs more than uPVC
            but gives far slimmer sightlines, wider spans and a longer life.
          </p>
          <p className={styles.answerP}>
            Be wary of quotes that swing wildly or rely on &quot;today
            only&quot; discounts. We measure properly, explain every line, hold
            our price for 90 days, and back the work with an insurance-backed
            guarantee.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2 className={styles.faqH2}>Bifold door questions</h2>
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
          Ardene Windows &amp; Doors Ltd is FENSA registered. Finance subject to
          status; 0% APR representative. Prices indicative and confirmed at
          survey. © 2026 Ardene Windows &amp; Doors Ltd.
        </p>
      </footer>
    </main>
  );
}
