"use client";

/**
 * Aldgate Advisory — R&D Tax Credits · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | free eligibility-check card.
 * Self-contained — copy with RdSplit.module.css.
 */

import { useState } from "react";
import styles from "./RdSplit.module.css";

const CHECKS = [
  "£58,000 average SME claim",
  "98% of claims accepted in full",
  "£0 upfront — success fee only",
];

const LOGOS = [
  { name: "ICAEW" },
  { name: "CIOT" },
  { name: "ACCA" },
  { name: "AICPA" },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does my company qualify for R&D tax relief?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you've developed or improved products, processes or software and faced technical uncertainty, you likely qualify — across software, manufacturing, engineering, food science and more. You don't need a lab or a successful outcome.",
      },
    },
    {
      "@type": "Question",
      name: "How much is the average claim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The average UK SME claim is around £58,000. Larger and repeat claimants regularly recover six- and seven-figure sums across multiple years.",
      },
    },
    {
      "@type": "Question",
      name: "What do you charge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work on a success-fee basis — there's nothing to pay upfront, and our fee is a pre-agreed percentage of the relief secured.",
      },
    },
  ],
};

export default function RdSplit() {
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [spend, setSpend] = useState("");
  const [done, setDone] = useState(false);

  const firstName = (company || "").trim().split(/\s+/)[0] || "there";

  return (
    <main className={styles.root}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600;6..72,700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.eyebrow}>
            Chartered R&amp;D specialists · UK &amp; US
          </div>
          <h1 className={styles.h1}>
            The innovation you&apos;ve already paid for could be worth{" "}
            <em>£58,000 back.</em>
          </h1>
          <p className={styles.lede}>
            Most companies that qualify never claim — or claim a fraction. We
            recover the full value, with audit-ready rigour, on a success-fee
            basis.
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
          {!done ? (
            <div>
              <div className={styles.cardTitle}>Free eligibility check</div>
              <p className={styles.cardSub}>No obligation · Confidential</p>
              <input
                value={company}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setCompany(e.target.value)
                }
                placeholder="Company name"
                className={styles.input}
              />
              <input
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                placeholder="Work email"
                className={styles.input}
              />
              <input
                value={spend}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSpend(e.target.value)
                }
                placeholder="Approx. annual R&D spend"
                className={`${styles.input} ${styles.inputLast}`}
              />
              <button onClick={() => setDone(true)} className={styles.submit}>
                Get my free assessment
              </button>
              <p className={styles.fine}>
                Chartered tax advisers · No obligation
              </p>
            </div>
          ) : (
            <div className={styles.done}>
              <div className={styles.doneTitle}>Thank you, {firstName}.</div>
              <p className={styles.doneText}>
                A chartered adviser will review your eligibility and be in touch
                with an indication of your potential claim.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className={styles.logos}>
        <div className={styles.logosInner}>
          {LOGOS.map((l) => (
            <div key={l.name} className={styles.logo}>
              {l.name}
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Aldgate Advisory provides R&amp;D tax consultancy. Figures are
          illustrative; relief depends on qualifying activity and rates
          confirmed at assessment. © 2026 Aldgate Advisory Ltd.
        </p>
      </footer>
    </main>
  );
}
