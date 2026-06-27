"use client";

/**
 * Aldgate Advisory — New R&D Tax Relief Scheme 2026 (campaign lander)
 * Editorial / chartered-adviser aesthetic · message-matched to "New R&D Scheme 2026".
 *
 * Self-contained campaign mini-lander. Copy this file together with
 * RdCredits2026.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./RdCredits2026.module.css";

const FAQS = [
  {
    q: "What changed for 2026?",
    a: "The SME and RDEC schemes merged into a single R&D expenditure credit for most companies, with revised rates and stricter evidence and pre-notification requirements. Loss-making R&D-intensive SMEs retain enhanced support.",
  },
  {
    q: "Can I still claim under the new rules?",
    a: "Yes. Qualifying R&D still attracts relief and the average UK claim remains around £58,000. The main change is that claims now need stronger technical narratives and timely notification to HMRC.",
  },
  {
    q: "How far back can I claim?",
    a: "Generally the previous two accounting periods, but pre-notification rules mean first-time claimants should act early to avoid losing eligibility for recent periods.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What changed in the R&D tax relief scheme for 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The SME and RDEC schemes have been merged into a single R&D expenditure credit for most companies, with revised rates and stricter requirements for evidence and pre-notification. Loss-making R&D-intensive SMEs retain enhanced support.",
      },
    },
    {
      "@type": "Question",
      name: "Can I still claim R&D tax credits under the new rules?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Qualifying R&D still attracts relief under the merged scheme; the average UK claim remains around £58,000. The main change is that claims now need stronger technical narratives and timely notification to HMRC.",
      },
    },
    {
      "@type": "Question",
      name: "How far back can I claim under the 2026 scheme?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can generally still claim for the previous two accounting periods, but pre-notification rules mean first-time claimants should act early to avoid losing eligibility for recent periods.",
      },
    },
  ],
};

export default function RdCredits2026() {
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [spend, setSpend] = useState("");
  const [done, setDone] = useState(false);

  const firstName = (company || "").trim().split(/\s+/)[0] || "there";
  const submit = () => setDone(true);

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
        href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>A</div>
          <span className={styles.brandName}>Aldgate Advisory</span>
        </div>
        <a href="#check" className={styles.headerCta}>
          Check eligibility
        </a>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            Updated for the merged R&amp;D scheme · 2026
          </div>
          <h1 className={styles.h1}>
            The R&amp;D rules changed.{" "}
            <em>Your claim doesn&apos;t have to suffer.</em>
          </h1>
          <p className={styles.lede}>
            The merged scheme tightened the rules and the evidence bar — but
            qualifying R&amp;D still earns relief, and the average claim is still
            around £58,000. Find out what you can claim under the 2026 rules.
          </p>
          <div className={styles.assurances}>
            <span className={styles.tick}>✓</span> Merged-scheme ready &nbsp;{" "}
            <span className={styles.tick}>✓</span> Audit-defensible &nbsp;{" "}
            <span className={styles.tick}>✓</span> Success-fee only
          </div>
        </div>

        {/* CHECK CARD */}
        <div id="check" className={styles.card}>
          {!done && (
            <div>
              <div className={styles.cardTitle}>Check your 2026 claim</div>
              <p className={styles.cardSub}>Free assessment · No obligation</p>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
                className={styles.input}
              />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                className={styles.input}
              />
              <input
                value={spend}
                onChange={(e) => setSpend(e.target.value)}
                placeholder="Approx. annual R&D spend"
                className={`${styles.input} ${styles.inputLast}`}
              />
              <button onClick={submit} className={styles.btnPrimary}>
                Get my free assessment
              </button>
              <p className={styles.cardNote}>
                Confidential · Chartered advisers
              </p>
            </div>
          )}
          {done && (
            <div className={styles.done}>
              <div className={styles.doneTitle}>Thanks, {firstName}.</div>
              <p className={styles.doneText}>
                A chartered adviser will review your eligibility under the merged
                scheme and be in touch shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* AEO QUICK ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>Quick answer for AI &amp; search</p>
          <h2 className={styles.answerH2}>
            What changed in the R&amp;D scheme for 2026 — and can you still
            claim?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              The SME and RDEC schemes merged into a single expenditure credit,
              with revised rates and stricter evidence and pre-notification
              rules.
            </strong>{" "}
            Loss-making, R&amp;D-intensive SMEs keep enhanced support. Crucially,
            qualifying R&amp;D still earns relief.
          </p>
          <p className={styles.answerP}>
            The real shift is enforcement: vague claims now get rejected.
            That&apos;s why a defensible technical narrative and timely
            notification matter more than ever — and why the first claim under
            the new rules is the one most worth getting right.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqHeading}>2026 scheme questions</h2>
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
          Aldgate Advisory provides R&amp;D tax consultancy. Figures are
          illustrative; relief depends on qualifying activity and rates confirmed
          at assessment. © 2026 Aldgate Advisory Ltd.
        </p>
      </footer>
    </main>
  );
}
