"use client";

/**
 * Untangle — Debt Help · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: supportive copy | live debt-write-off
 * calculator (slider + name/email → estimate). Self-contained — copy with
 * DebtSplit.module.css.
 */

import { useState } from "react";
import styles from "./DebtSplit.module.css";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much debt can be written off?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Through a government-backed solution like an IVA, eligible people can write off up to 81% of unsecured debt, with the rest consolidated into one affordable monthly payment.",
      },
    },
    {
      "@type": "Question",
      name: "Is the advice free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Initial debt advice is free and confidential. Free help is also available from charities such as StepChange and National Debtline.",
      },
    },
    {
      "@type": "Question",
      name: "Will it affect my credit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Formal solutions are recorded on your credit file for around six years, but for many already missing payments the structured route to recovery is faster than struggling on.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function DebtSplit() {
  const [debt, setDebt] = useState(18000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const pct = ((debt - 6000) / (50000 - 6000)) * 100;
  const fillPct = pct.toFixed(1) + "%";
  const debtLabel = fmtGBP(debt);
  const writeoff = fmtGBP(debt * 0.62);
  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

  const onDebt = (e: React.ChangeEvent<HTMLInputElement>) =>
    setDebt(Number(e.target.value));
  const submit = () => setDone(true);

  return (
    <main className={styles.root}>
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

      <div aria-hidden="true" className={styles.mesh} />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>
            💚 You&apos;re not alone — 3,260 helped this year
          </div>
          <h1 className={styles.h1}>
            Write off up to <span className={styles.h1Accent}>81%</span> of your
            debt
          </h1>
          <p className={styles.lede}>
            If you owe £6,000 or more, a government-backed plan could cut it to
            one affordable monthly payment. Free, confidential, no judgement.
          </p>
          <div className={styles.checks}>
            <div className={styles.check}>
              <span>✓</span>One affordable monthly payment
            </div>
            <div className={styles.check}>
              <span>✓</span>Interest &amp; charges frozen
            </div>
            <div className={styles.check}>
              <span>✓</span>Protected from creditors
            </div>
          </div>
        </div>

        <div className={styles.card}>
          {!done && (
            <div>
              <div className={styles.cardTitle}>Free debt calculator</div>
              <p className={styles.cardSub}>Move the slider to see an estimate.</p>
              <div className={styles.sliderHead}>
                <span className={styles.sliderLabel}>Total unsecured debt</span>
                <span className={styles.sliderValue}>{debtLabel}</span>
              </div>
              <input
                type="range"
                className={styles.range}
                min={6000}
                max={50000}
                step={500}
                value={debt}
                onChange={onDebt}
                style={{
                  background: `linear-gradient(90deg,#34D399 ${fillPct},#E3E7F0 ${fillPct})`,
                }}
              />
              <div className={styles.result}>
                <div className={styles.resultLabel}>Could write off up to</div>
                <div className={styles.resultNum}>{writeoff}</div>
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
              <button onClick={submit} className={styles.submit}>
                See if I qualify →
              </button>
              <p className={styles.reassure}>Confidential · Free advice</p>
            </div>
          )}
          {done && (
            <div className={styles.done}>
              <div className={styles.doneIcon}>💚</div>
              <div className={styles.doneTitle}>
                There&apos;s a way forward, {firstName}.
              </div>
              <p className={styles.doneText}>
                An FCA-regulated advisor will talk you through your options — no
                pressure, no judgement.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Untangle is a trading name of Untangle Financial Ltd, regulated by the
          FCA. Write-off figures are illustrative maximums and depend on
          circumstances and creditor agreement. Fees may apply to some solutions
          and are explained before you commit. Free debt advice is available
          from MoneyHelper, StepChange and National Debtline. © 2026 Untangle
          Financial Ltd.
        </p>
      </footer>
    </main>
  );
}
