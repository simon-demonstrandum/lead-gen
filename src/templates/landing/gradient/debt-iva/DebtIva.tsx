"use client";

/**
 * Untangle — IVA Debt Help (campaign mini-lander)
 * Dark hero · eligibility-slider calculator · honest-answer block · kind FAQ.
 *
 * Self-contained, message-matched campaign lander
 * (hook: "An IVA could write off up to 81%").
 * Copy this file together with DebtIva.module.css. SEO/AEO assets
 * (font links + FAQPage JSON-LD) are rendered inline and hoisted to <head>.
 */

import { useState } from "react";
import styles from "./DebtIva.module.css";

const MIN_DEBT = 6000;
const MAX_DEBT = 50000;

const FAQS = [
  {
    q: "What is an IVA?",
    a: "An Individual Voluntary Arrangement is a formal, legally-binding agreement to repay what you can afford over a set period — usually five years — after which qualifying unsecured debt is written off, often up to 81%. Interest is frozen and creditors can't chase you.",
  },
  {
    q: "How much can it write off?",
    a: "Depending on your circumstances, up to 81% of unsecured debt. The remainder is consolidated into one affordable monthly payment for the term of the arrangement.",
  },
  {
    q: "Will it affect my credit score?",
    a: "Yes — an IVA is recorded on your credit file for six years. For many people already missing payments, though, it offers a faster, more structured route to recovery than struggling on.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an IVA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An IVA (Individual Voluntary Arrangement) is a formal, legally-binding agreement to repay what you can afford over a set period — usually five years — after which qualifying unsecured debt is written off, often up to 81%. Interest and charges are frozen and creditors can't chase you.",
      },
    },
    {
      "@type": "Question",
      name: "How much debt can an IVA write off?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depending on your circumstances, an IVA can write off up to 81% of unsecured debt. The remainder is consolidated into one affordable monthly payment for the term of the arrangement.",
      },
    },
    {
      "@type": "Question",
      name: "Will an IVA affect my credit score?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, an IVA is recorded on your credit file and stays for six years. For many people already missing payments, though, it offers a faster, more structured route to recovery than continuing to struggle.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function DebtIva() {
  const [debt, setDebt] = useState(18000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const pct = ((debt - MIN_DEBT) / (MAX_DEBT - MIN_DEBT)) * 100;
  const fillPct = pct.toFixed(1) + "%";
  const debtLabel = fmtGBP(debt);
  const writeoff = fmtGBP(debt * 0.81);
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
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HERO */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroBg} />
        <header className={styles.header}>
          <div className={styles.brand}>
            <div className={styles.brandMark} />
            <span className={styles.brandName}>Untangle</span>
          </div>
          <span className={styles.headerNote}>
            FCA-regulated · 100% confidential
          </span>
        </header>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>💚 Could an IVA work for you?</div>
            <h1 className={styles.h1}>
              An IVA could write off up to <span className={styles.h1Grad}>81%</span>{" "}
              of your debt
            </h1>
            <p className={styles.lede}>
              One affordable monthly payment, frozen interest, and protection from
              creditors. See if you qualify — free, confidential, no judgement.
            </p>
          </div>

          {/* CALCULATOR CARD */}
          <div className={styles.card}>
            {!done && (
              <div>
                <div className={styles.cardTitle}>Free IVA eligibility check</div>
                <p className={styles.cardSub}>Move the slider to see an estimate.</p>
                <div className={styles.debtRow}>
                  <span className={styles.debtRowLabel}>Total unsecured debt</span>
                  <span className={styles.debtRowValue}>{debtLabel}</span>
                </div>
                <input
                  type="range"
                  className={styles.range}
                  min={MIN_DEBT}
                  max={MAX_DEBT}
                  step={500}
                  value={debt}
                  onChange={(e) => setDebt(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(90deg,#34D399 ${fillPct},#E3E7F0 ${fillPct})`,
                  }}
                />
                <div className={styles.estimate}>
                  <div className={styles.estimateLabel}>Could write off up to</div>
                  <div className={styles.estimateNum}>{writeoff}</div>
                </div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First name"
                  className={styles.input}
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button onClick={() => setDone(true)} className={styles.btnPrimary}>
                  See if I qualify →
                </button>
                <p className={styles.secure}>Confidential · Free advice</p>
              </div>
            )}

            {done && (
              <div className={styles.done}>
                <div className={styles.doneIcon}>💚</div>
                <div className={styles.doneTitle}>
                  There&apos;s a way forward, {firstName}.
                </div>
                <p className={styles.doneText}>
                  An FCA-regulated advisor will talk you through whether an IVA is
                  right for you — no pressure, no judgement.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* HONEST ANSWER (dark) */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The honest answer</p>
          <h2 className={styles.answerH2}>
            What is an IVA, and how much can it write off?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              An IVA is a formal agreement to pay what you can afford over about
              five years, after which qualifying unsecured debt — up to 81% — is
              written off.
            </strong>{" "}
            Interest is frozen and creditors can&apos;t chase you.
          </p>
          <p className={styles.answerP}>
            It isn&apos;t right for everyone: it affects your credit file for six
            years and not all debts qualify. But if you&apos;re already missing
            payments, it often reaches recovery faster than struggling on.
          </p>
          <p className={`${styles.answerP} ${styles.answerPLast}`}>
            Free, impartial advice is also available from StepChange and National
            Debtline — we&apos;ll tell you honestly if a free route suits you
            better.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faqSection}>
        <div className={styles.faqInner}>
          <h2 className={styles.faqH2}>IVA questions, answered kindly</h2>
          {FAQS.map((f) => (
            <details key={f.q} className={styles.faqDetails}>
              <summary className={styles.faqSummary}>
                {f.q}
                <span>+</span>
              </summary>
              <p className={styles.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Untangle is a trading name of Untangle Financial Ltd, regulated by the
          Financial Conduct Authority. Write-off figures are illustrative maximums
          and depend on circumstances and creditor agreement. Fees apply to an IVA
          and are explained before you commit. Free debt advice is available from
          MoneyHelper, StepChange and National Debtline. © 2026 Untangle Financial
          Ltd.
        </p>
      </footer>
    </main>
  );
}
