"use client";

/**
 * Redbridge Claims — Black Horse Finance (PCP / motor-finance commission)
 * Message-matched campaign mini-lander · dark editorial aesthetic · single-step
 * eligibility lead-capture form · regulatory / "straight answer" tone.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * ClaimsBlackhorse.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./ClaimsBlackhorse.module.css";

const FAQS = [
  {
    q: "Can I claim against Black Horse?",
    a: "If you took out car finance with Black Horse before 28 January 2021 and weren't told about dealer commission, you may be owed a refund following the motor finance commission review. The check takes about 30 seconds.",
  },
  {
    q: "How much could my claim be worth?",
    a: "It depends on the size and length of the agreement. The average successful motor finance claim returns around £1,640, with some drivers recovering more across multiple vehicles.",
  },
  {
    q: "What did the ruling change?",
    a: "Higher-court scrutiny of undisclosed motor finance commission has strengthened the basis for refunds where commission wasn't properly disclosed. Eligibility still depends on your individual agreement.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I claim against Black Horse car finance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you took out car finance with Black Horse before 28 January 2021 and weren't told about commission paid to the dealer, you may be owed a refund following the motor finance commission review. An eligibility check takes about 30 seconds.",
      },
    },
    {
      "@type": "Question",
      name: "How much could a Black Horse finance claim be worth?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Refunds depend on the size and length of the agreement. The average successful motor finance claim returns around £1,640, with some drivers recovering more across multiple vehicles.",
      },
    },
    {
      "@type": "Question",
      name: "What did the court ruling change?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Higher-court scrutiny of undisclosed motor finance commission has strengthened the basis for refunds where commission arrangements were not properly disclosed to the customer. Eligibility still depends on your individual agreement.",
      },
    },
  ],
};

export default function ClaimsBlackhorse() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Public+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* ANNOUNCEMENT BAR */}
      <div className={styles.bar}>
        <span className={styles.barDot} />
        Following the motor finance commission ruling — Black Horse drivers are
        checking eligibility now
      </div>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>R</div>
          <span className={styles.brandName}>
            Redbridge<span className={styles.brandNameMuted}> Claims</span>
          </span>
        </div>
        <a href="tel:08001112222" className={styles.headerPhone}>
          0800 111 2222
        </a>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>⚖ SRA-regulated · No win, no fee</div>
          <h1 className={styles.h1}>
            Had car finance with{" "}
            <span className={styles.h1Accent}>Black Horse?</span>
          </h1>
          <p className={styles.lede}>
            If commission was hidden in your Black Horse PCP or HP deal, you
            could be owed a refund. Following the motor finance ruling, it&apos;s
            worth a free 30-second check — even on settled agreements.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.statNum}>£1,640</div>
              <div className={styles.statLabel}>average refund</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>30s</div>
              <div className={styles.statLabel}>to check</div>
            </div>
            <div className={`${styles.stat} ${styles.statLast}`}>
              <div className={styles.statNum}>£0</div>
              <div className={styles.statLabel}>upfront</div>
            </div>
          </div>
        </div>

        {/* FORM CARD */}
        <div className={styles.formWrap}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div className={styles.cardHeadTitle}>
                Free Black Horse claim check
              </div>
              <div className={styles.cardHeadSub}>
                No win, no fee · No obligation
              </div>
            </div>
            <div className={styles.cardBody}>
              {!done && (
                <div>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className={styles.input}
                  />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className={styles.input}
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile number"
                    className={`${styles.input} ${styles.inputLast}`}
                  />
                  <button onClick={submit} className={styles.btnPrimary}>
                    Check my Black Horse claim →
                  </button>
                  <p className={styles.disclaimer}>
                    Checking won&apos;t affect your credit score.
                  </p>
                </div>
              )}
              {done && (
                <div className={styles.done}>
                  <div className={styles.doneIcon}>✓</div>
                  <div className={styles.doneTitle}>
                    Good news, {firstName} — you likely qualify.
                  </div>
                  <p className={styles.doneText}>
                    A specialist will call to confirm details and start your
                    no-win-no-fee claim.
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className={styles.secure}>🔒 Secure &amp; encrypted</div>
        </div>
      </section>

      {/* STRAIGHT ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>Straight answer</p>
          <h2 className={styles.answerH2}>
            Can I claim against Black Horse car finance?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              Yes — if you financed a car with Black Horse before 28 January 2021
              and weren&apos;t told about dealer commission, you&apos;re likely
              eligible.
            </strong>{" "}
            Black Horse was one of the largest motor finance lenders, so a great
            many of its agreements are affected.
          </p>
          <p className={styles.answerP}>
            You don&apos;t need your paperwork to start. We trace the agreement,
            confirm the commission arrangement, and handle the claim end to end
            on a no-win, no-fee basis. The recent ruling strengthens the
            position, but older records get harder to retrieve — so an early
            check protects you.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqHeading}>Black Horse claim questions</h2>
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
          Redbridge Claims is a trading name of Redbridge Legal Ltd, regulated by
          the Solicitors Regulation Authority. &quot;Black Horse&quot; is
          referenced only to identify the lender a claim may relate to; we are not
          affiliated with it. No win, no fee: a success fee of up to 30% (inc.
          VAT) applies to compensation recovered. You can claim yourself for free
          via your lender or the Financial Ombudsman Service. © 2026 Redbridge
          Legal Ltd.
        </p>
      </footer>
    </main>
  );
}
