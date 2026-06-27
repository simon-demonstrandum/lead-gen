"use client";

/**
 * Granthold — Business Funding · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | "funding-scan.exe" lead card.
 * Self-contained — copy with FundingSplit.module.css.
 */

import { useState } from "react";
import styles from "./FundingSplit.module.css";

const SECTOR_OPTIONS = [
  "Software & technology",
  "Manufacturing & engineering",
  "Life sciences & healthtech",
  "Clean energy & climate",
  "Food & agritech",
  "Other",
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is non-dilutive funding?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Money your business receives without giving up equity — government grants, R&D tax credits, innovation loans and match-funded schemes. Unlike investment, you keep full control of your company.",
      },
    },
    {
      "@type": "Question",
      name: "How do you find grants I qualify for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our engine scans 6,000+ live schemes across the UK, US and EU against your sector, size, location and activities, then shortlists the ones you're genuinely eligible for. The scan is free.",
      },
    },
    {
      "@type": "Question",
      name: "What does Granthold charge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The funding scan and shortlist are free. Our managed application service is success-fee only — you pay a pre-agreed percentage of funding actually secured.",
      },
    },
  ],
};

export default function FundingSplit() {
  const [sector, setSector] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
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
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>NON-DILUTIVE · NO EQUITY</div>
          <h1 className={styles.h1}>
            Funding for your business —{" "}
            <span>without giving up a share of it.</span>
          </h1>
          <p className={styles.lede}>
            Grants, R&amp;D credits and innovation funding sit unclaimed because
            they&apos;re a maze. Our engine shows you exactly what you qualify
            for — in 90 seconds, free.
          </p>
          <div className={styles.checks}>
            {[
              "£124,000 average match value",
              "6,000+ live schemes scanned",
              "0% equity · success-fee only",
            ].map((c) => (
              <div key={c} className={styles.check}>
                <span>✓</span>
                {c}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardBar}>
            <span />
            funding-scan.exe
          </div>
          <div className={styles.cardBody}>
            {!done ? (
              <div>
                <div className={styles.cardTitle}>Run your free funding scan</div>
                <p className={styles.cardSub}>3 inputs · instant shortlist</p>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className={styles.select}
                >
                  <option value="">Select your sector…</option>
                  {SECTOR_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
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
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button onClick={() => setDone(true)} className={styles.submit}>
                  ⚡ Scan for my funding →
                </button>
              </div>
            ) : (
              <div className={styles.done}>
                <div className={styles.doneIcon}>✓</div>
                <div className={styles.doneTitle}>
                  Scan complete, {firstName}.
                </div>
                <p className={styles.doneText}>
                  We&apos;ll email your matched-scheme shortlist and a specialist
                  will help you apply — success-fee only.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Granthold provides funding discovery and application support. Match
          values are illustrative estimates and do not guarantee an award;
          eligibility and amounts are confirmed by each funding body. Success
          fees apply only to our managed application service and are agreed in
          advance. © 2026 Granthold Ltd.
        </p>
      </footer>
    </main>
  );
}
