"use client";

/**
 * Keystone — Mortgages · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | lead-capture card with a
 * buy/remortgage toggle and a live property-value slider that drives a rate
 * and estimated monthly payment. Self-contained — copy with
 * MortgageSplit.module.css.
 */

import { useState } from "react";
import styles from "./MortgageSplit.module.css";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can I borrow for a mortgage?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most lenders offer between 4 and 4.5 times your annual income, though some go higher with a larger deposit. Affordability also depends on outgoings and credit history.",
      },
    },
    {
      "@type": "Question",
      name: "Are your brokers really fee-free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our advice costs you nothing; we're paid a standard commission by the lender, which doesn't change your rate.",
      },
    },
    {
      "@type": "Question",
      name: "Does checking affect my credit score?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Getting an indicative rate and comparing deals does not affect your credit score.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function MortgageSplit() {
  const [mode, setMode] = useState<"buy" | "remo">("buy");
  const [propValue, setPropValue] = useState(300000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const isBuy = mode === "buy";

  // Live calculator math (preserved exactly from the source).
  const rateNum = 4.39;
  const loan = propValue * 0.85;
  const r = rateNum / 100 / 12;
  const n = 25 * 12;
  const m = (loan * r) / (1 - Math.pow(1 + r, -n));
  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

  const rate = rateNum + "%";
  const monthly = fmtGBP(m);

  return (
    <main className={styles.root}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>
            Fee-free · Whole of market · 90+ lenders
          </div>
          <h1 className={styles.h1}>
            The right mortgage, <em>found for you.</em>
          </h1>
          <p className={styles.lede}>
            Compare deals from over 90 lenders with advisers who work for you,
            not the bank. See your rate and payment in two minutes — completely
            fee-free.
          </p>
          <div className={styles.checks}>
            {[
              "£0 broker fees",
              "90+ lenders compared",
              "No impact on your credit score",
            ].map((c) => (
              <div key={c} className={styles.check}>
                <span>✓</span>
                {c}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          {!done ? (
            <div>
              <div className={styles.toggle}>
                <button
                  onClick={() => setMode("buy")}
                  className={`${styles.toggleBtn} ${
                    isBuy ? styles.toggleBtnActive : ""
                  }`}
                >
                  Buying
                </button>
                <button
                  onClick={() => setMode("remo")}
                  className={`${styles.toggleBtn} ${
                    !isBuy ? styles.toggleBtnActive : ""
                  }`}
                >
                  Remortgaging
                </button>
              </div>

              <label className={styles.sliderLabel}>
                Property value <span>{fmtGBP(propValue)}</span>
              </label>
              <input
                type="range"
                min={100000}
                max={1000000}
                step={10000}
                value={propValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setPropValue(Number(e.target.value))
                }
                className={styles.range}
              />

              <div className={styles.resultGrid}>
                <div className={styles.resultCard}>
                  <div className={styles.resultLabel}>Rates from</div>
                  <div className={styles.resultRate}>{rate}</div>
                </div>
                <div className={styles.resultCard}>
                  <div className={styles.resultLabel}>Est. monthly</div>
                  <div className={styles.resultMonthly}>{monthly}</div>
                </div>
              </div>

              <input
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setName(e.target.value)
                }
                placeholder="Full name"
                className={styles.input}
              />
              <input
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                placeholder="Email address"
                className={`${styles.input} ${styles.inputLast}`}
              />
              <button onClick={() => setDone(true)} className={styles.submit}>
                See my best deals
              </button>
              <p className={styles.fineprint}>
                Free · No credit-score impact · No obligation
              </p>
            </div>
          ) : (
            <div className={styles.doneBox}>
              <div className={styles.doneIcon}>✓</div>
              <div className={styles.doneTitle}>
                Great, {firstName} — let&apos;s find your deal.
              </div>
              <p className={styles.doneText}>
                A fee-free adviser will call to confirm a few details and search
                all 90+ lenders for your best rate.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Keystone Mortgages is a trading name of Keystone Financial Ltd,
          regulated by the FCA. Your home may be repossessed if you do not keep
          up repayments. Rates and figures are illustrative and depend on your
          circumstances and lender criteria. © 2026 Keystone Financial Ltd.
        </p>
      </footer>
    </main>
  );
}
