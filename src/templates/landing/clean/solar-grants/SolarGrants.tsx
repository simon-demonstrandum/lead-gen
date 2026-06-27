"use client";

/**
 * Sunhaven — Solar Panel Grants 2026 (campaign mini-lander)
 * Message-matched campaign page · funding-check hook · short single-screen flow.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * SolarGrants.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./SolarGrants.module.css";

const LOGOS = [
  { name: "MCS" },
  { name: "TrustMark" },
  { name: "RECC" },
  { name: "Which? Trusted" },
];

const FAQS = [
  {
    q: "What solar grants are available in 2026?",
    a: "0% VAT on installation and the Smart Export Guarantee for surplus energy, plus fully-funded panels via ECO4 for eligible lower-income households. US homeowners get a 30% federal tax credit.",
  },
  {
    q: "Do I qualify for free solar panels?",
    a: "Fully-funded solar is usually limited to homeowners on qualifying benefits or in lower energy-rated homes. Most others still benefit from 0% VAT and export payments, which cut the net cost significantly.",
  },
  {
    q: "Is it too late to claim in 2026?",
    a: "No. 0% VAT and the Smart Export Guarantee remain available, and ECO4 is open to eligible households. A 60-second check shows exactly what your home can access.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What solar panel grants are available in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UK homeowners benefit from 0% VAT on solar installation and the Smart Export Guarantee, which pays for surplus energy. Lower-income households may qualify for fully-funded panels under the ECO4 scheme. US homeowners can claim a 30% federal solar tax credit.",
      },
    },
    {
      "@type": "Question",
      name: "Do I qualify for a free solar panel grant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fully-funded solar is usually limited to homeowners on qualifying benefits or in lower energy-rated homes. Most other homeowners still benefit from 0% VAT and export payments, which significantly cut the net cost.",
      },
    },
    {
      "@type": "Question",
      name: "Is it too late to claim solar funding in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. 0% VAT and the Smart Export Guarantee remain available in 2026, and ECO4 funding is open to eligible households. A 60-second check shows exactly what your home can access.",
      },
    },
  ],
};

export default function SolarGrants() {
  const [postcode, setPostcode] = useState("");
  const [name, setName] = useState("");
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
        href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500;600;700;800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* TOP BAR */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>
            <span />
          </div>
          <span className={styles.brandName}>Sunhaven</span>
        </div>
        <a href="tel:08000000000" className={styles.phone}>
          0800 000 0000
        </a>
      </header>

      {/* HERO + FUNDING CHECK */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>☀ Solar funding check · 2026 schemes</div>
          <h1 className={styles.h1}>
            Solar panel grants for 2026 — see what your home can claim
          </h1>
          <p className={styles.lede}>
            0% VAT, export payments and ECO4 funding can cover a large slice of
            the cost. Check your eligibility and savings in 60 seconds — free and
            with no obligation.
          </p>
          <div className={styles.checks}>
            <div className={styles.check}>
              <span className={styles.checkTick}>✓</span> 0% VAT applied
            </div>
            <div className={styles.check}>
              <span className={styles.checkTick}>✓</span> ECO4 eligibility checked
            </div>
            <div className={styles.check}>
              <span className={styles.checkTick}>✓</span> MCS-certified
            </div>
          </div>
        </div>

        {/* CARD */}
        <div className={styles.card}>
          {!done && (
            <div>
              <div className={styles.cardTitle}>Check my solar funding</div>
              <p className={styles.cardSub}>Takes 60 seconds · No obligation</p>
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="Postcode"
                className={styles.input}
              />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className={styles.input}
              />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className={`${styles.input} ${styles.inputLast}`}
              />
              <button onClick={() => setDone(true)} className={styles.btnPrimary}>
                Check my eligibility →
              </button>
              <p className={styles.secure}>🔒 Secure &amp; encrypted.</p>
            </div>
          )}

          {done && (
            <div className={styles.done}>
              <div className={styles.doneIcon}>✓</div>
              <div className={styles.doneTitle}>
                You&apos;re all set, {firstName}!
              </div>
              <p className={styles.doneText}>
                We&apos;re checking your home against every 2026 scheme and will
                send your funding summary shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ACCREDITATION LOGOS */}
      <section className={styles.logos}>
        <div className={styles.logoRow}>
          {LOGOS.map((l) => (
            <div key={l.name} className={styles.logo}>
              {l.name}
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER BLOCK (dark) */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The 2026 answer</p>
          <h2 className={styles.answerH2}>
            What solar panel grants can you actually get in 2026?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              Most UK homeowners get 0% VAT plus the Smart Export Guarantee, and
              lower-income households can get fully-funded panels through ECO4.
            </strong>{" "}
            US homeowners claim a 30% federal tax credit. Combined, this often
            covers a substantial share of the install.
          </p>
          <p className={styles.answerP}>
            The schemes change and overlap, and eligibility depends on your
            property and circumstances — which is why a quick personalised check
            beats a generic guide. We match your home to every grant and tariff
            it qualifies for, then show the real net cost.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqH2}>Solar grant questions</h2>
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
          Sunhaven Solar Ltd is MCS-certified. Grant and savings figures are
          illustrative and confirmed at survey; eligibility depends on your
          property and circumstances. © 2026 Sunhaven Solar Ltd.
        </p>
      </footer>
    </main>
  );
}
