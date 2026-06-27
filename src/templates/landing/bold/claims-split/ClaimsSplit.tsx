"use client";

/**
 * Redbridge Claims — Car Finance Claims · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | lead-capture card.
 * Self-contained — copy with ClaimsSplit.module.css.
 */

import { useState } from "react";
import styles from "./ClaimsSplit.module.css";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I claim for mis-sold car finance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you took out PCP or HP car finance before 28 January 2021 and weren't told about commission paid to the dealer, you may be owed a refund. The eligibility check takes about 30 seconds.",
      },
    },
    {
      "@type": "Question",
      name: "How much could I get back?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The average successful claim returns around £1,640, with some drivers recovering more across multiple vehicles.",
      },
    },
    {
      "@type": "Question",
      name: "Will it affect my credit score?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Checking or submitting a mis-selling claim does not affect your credit score or your existing finance agreement.",
      },
    },
  ],
};

const CHECKS = [
  "£1,640 average refund",
  "No win, no fee — £0 upfront",
  "Won't affect your credit score",
];

export default function ClaimsSplit() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

  return (
    <main className={styles.root}>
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

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>SRA-regulated · No win, no fee</div>
          <h1 className={styles.h1}>
            Mis-sold car finance?{" "}
            <span className={styles.h1Accent}>Claim back £1,000s.</span>
          </h1>
          <p className={styles.lede}>
            Millions were overcharged on hidden commission in PCP &amp; HP
            deals. Check if you&apos;re owed — it takes 30 seconds and costs
            nothing.
          </p>
          <div className={styles.checks}>
            {CHECKS.map((c) => (
              <div key={c} className={styles.check}>
                <span>✓</span>
                {c}
              </div>
            ))}
          </div>
          <div className={styles.rating}>
            <span className={styles.stars}>★★★★★</span>
            <span className={styles.ratingText}>4.8 from 6,120 reviews</span>
          </div>
        </div>

        <div className={styles.formCol}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div className={styles.cardHeadTitle}>Free eligibility check</div>
              <div className={styles.cardHeadSub}>
                No win, no fee · No obligation
              </div>
            </div>
            <div className={styles.cardBody}>
              {!done ? (
                <div>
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
                    className={styles.input}
                  />
                  <input
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setPhone(e.target.value)
                    }
                    placeholder="Mobile number"
                    className={`${styles.input} ${styles.inputLast}`}
                  />
                  <button
                    type="button"
                    onClick={() => setDone(true)}
                    className={styles.submit}
                  >
                    Check if I can claim →
                  </button>
                  <p className={styles.disclaimer}>
                    Checking won&apos;t affect your credit score.
                  </p>
                </div>
              ) : (
                <div className={styles.done}>
                  <div className={styles.doneIcon}>✓</div>
                  <div className={styles.doneTitle}>
                    Good news, {firstName} — you likely qualify.
                  </div>
                  <p className={styles.doneText}>
                    A specialist will call shortly to confirm details and start
                    your no-win-no-fee claim.
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className={styles.secure}>🔒 256-bit encrypted · GDPR compliant</div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Redbridge Claims is a trading name of Redbridge Legal Ltd, regulated
          by the SRA. No win, no fee: a success fee of up to 30% (inc. VAT)
          applies to compensation recovered. You can claim yourself for free via
          your lender or the Financial Ombudsman Service. © 2026 Redbridge Legal
          Ltd.
        </p>
      </footer>
    </main>
  );
}
