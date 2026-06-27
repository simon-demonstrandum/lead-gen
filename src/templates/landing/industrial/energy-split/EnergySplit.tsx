"use client";

/**
 * Voltline — Business Energy · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | spend-slider quote card with
 * live yearly-saving estimate and a notDone/isDone two-state form.
 * Self-contained — copy with EnergySplit.module.css.
 */

import { useState } from "react";
import styles from "./EnergySplit.module.css";

const CHECKS = [
  "£1,900 average SME yearly saving",
  "Up to 45% off current bills",
  "Free — we handle the switch",
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can my business save on energy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SMEs that haven't switched recently typically cut bills by 20–45%. The average small business we switch saves around £1,900 a year.",
      },
    },
    {
      "@type": "Question",
      name: "Is the comparison free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our comparison and switching service is free to your business — suppliers pay us a standard commission that doesn't affect your rates.",
      },
    },
    {
      "@type": "Question",
      name: "How long does switching take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Getting quotes takes about 60 seconds. The switch typically completes within 4–6 weeks with no interruption to supply — we handle the paperwork.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function EnergySplit() {
  const [spend, setSpend] = useState(1500);
  const [company, setCompany] = useState("");
  const [, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const spendLabel = fmtGBP(spend);
  const saving = fmtGBP(spend * 12 * 0.28);
  const companyName = company || "your business";

  return (
    <main className={styles.root}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter+Tight:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div aria-hidden="true" className={styles.glow} />

        <div className={styles.copy}>
          <div className={styles.badge}>⚡ Whole of market · 25+ suppliers</div>
          <h1 className={styles.h1}>Stop overpaying for business energy.</h1>
          <p className={styles.lede}>
            Compare gas &amp; electricity across the whole market and cut your
            bills by up to 45%. We handle the switch — you just pick the saving.
          </p>
          <div className={styles.checks}>
            {CHECKS.map((c) => (
              <div key={c} className={styles.check}>
                <span>✓</span>
                {c}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <div className={styles.cardTitle}>Compare &amp; save in 60 seconds</div>
            <div className={styles.cardSub}>
              Free · No obligation · Whole of market
            </div>
          </div>
          <div className={styles.cardBody}>
            {!done ? (
              <div>
                <label className={styles.sliderLabel}>
                  Current monthly spend
                  <span className={styles.sliderValue}>{spendLabel}</span>
                </label>
                <input
                  type="range"
                  min={200}
                  max={8000}
                  step={100}
                  value={spend}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setSpend(Number(e.target.value))
                  }
                  className={styles.slider}
                />

                <div className={styles.savingBox}>
                  <div className={styles.savingLabel}>Estimated yearly saving</div>
                  <div className={styles.savingNum}>{saving}</div>
                </div>

                <input
                  value={company}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setCompany(e.target.value)
                  }
                  placeholder="Business name"
                  className={styles.input}
                />
                <input
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Work email"
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button onClick={() => setDone(true)} className={styles.submit}>
                  Show my quotes →
                </button>
              </div>
            ) : (
              <div className={styles.done}>
                <div className={styles.doneIcon}>✓</div>
                <div className={styles.doneTitle}>
                  Quotes ready for {companyName}
                </div>
                <p className={styles.doneText}>
                  We&apos;ve matched your usage to the best deals and a consultant
                  will walk you through them.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Voltline is a business energy consultancy paid a commission by
          suppliers, included in your unit rate. Savings are illustrative
          estimates based on typical SME usage and current out-of-contract rates;
          actual savings depend on your consumption and contract. © 2026 Voltline
          Ltd.
        </p>
      </footer>
    </main>
  );
}
