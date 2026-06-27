"use client";

/**
 * Granthold — Innovate UK Smart Grants (campaign mini-lander)
 * Dark/terminal accent aesthetic · message-matched hook · inline eligibility check.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * GrantsInnovateUk.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./GrantsInnovateUk.module.css";

const FAQS = [
  {
    q: "What are Innovate UK Smart Grants?",
    a: "A funding programme for disruptive, game-changing R&D from any sector. Awards typically range from £25,000 to over £500,000 and are non-dilutive, so you keep full ownership of your company.",
  },
  {
    q: "Is my business eligible?",
    a: "UK-registered businesses of any size doing innovative R&D with commercial potential can apply, usually leading a project or collaborating with partners. A quick check matches your profile to open competitions.",
  },
  {
    q: "How competitive are they?",
    a: "Smart Grants are competitive, with success depending heavily on application quality. Specialist support significantly strengthens a bid and improves the odds of an award.",
  },
];

const SECTORS = [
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
      name: "What are Innovate UK Smart Grants?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Smart Grants are an Innovate UK funding programme for disruptive, game-changing R&D from any sector. Awards typically range from £25,000 to over £500,000 and are non-dilutive, meaning you keep full ownership of your company.",
      },
    },
    {
      "@type": "Question",
      name: "Is my business eligible for Innovate UK funding?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UK-registered businesses of any size carrying out innovative R&D with commercial potential can apply, usually leading a project or collaborating with partners. A quick eligibility check matches your profile to open competitions.",
      },
    },
    {
      "@type": "Question",
      name: "How competitive are Innovate UK grants?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Smart Grants are competitive, with success depending heavily on the quality of the application. Specialist support significantly improves the strength of a bid and the odds of an award.",
      },
    },
  ],
};

export default function GrantsInnovateUk() {
  const [sector, setSector] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const firstName = (company || "").trim().split(/\s+/)[0] || "there";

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
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>
            <div className={styles.brandMarkDot} />
          </div>
          <span className={styles.brandName}>Granthold</span>
        </div>
        <a href="#scan" className={styles.headerCta}>
          Check eligibility
        </a>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            SMART GRANTS · LIVE COMPETITIONS
          </div>
          <h1 className={styles.h1}>
            Innovate UK grants for your R&amp;D —{" "}
            <span className={styles.h1Accent}>without giving up equity.</span>
          </h1>
          <p className={styles.lede}>
            Smart Grants fund game-changing innovation from £25k to £500k+. Check
            your eligibility and see open competitions in 90 seconds — then let
            specialists strengthen your bid.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.statNum}>£25k–£500k+</div>
              <div className={styles.statLabel}>typical award range</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNum}>0%</div>
              <div className={styles.statLabel}>equity given up</div>
            </div>
          </div>
        </div>

        {/* ELIGIBILITY CARD */}
        <div id="scan" className={styles.card}>
          <div className={styles.cardHead}>
            <span className={styles.cardHeadDot} />
            eligibility-check.exe
          </div>
          <div className={styles.cardBody}>
            {!done && (
              <div>
                <div className={styles.cardTitle}>
                  Check Innovate UK eligibility
                </div>
                <p className={styles.cardSub}>2 inputs · instant match</p>
                <label className={styles.fieldLabel}>SECTOR</label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className={styles.select}
                >
                  <option value="">Select sector…</option>
                  {SECTORS.map((s) => (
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
                <button onClick={() => setDone(true)} className={styles.btnPrimary}>
                  ⚡ Check my eligibility →
                </button>
              </div>
            )}
            {done && (
              <div className={styles.done}>
                <div className={styles.doneIcon}>✓</div>
                <div className={styles.cardTitle}>
                  You&apos;re a potential fit, {firstName}.
                </div>
                <p className={styles.doneText}>
                  We&apos;ll send the open Smart Grant competitions you match and a
                  specialist will help you build the bid.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AEO ANSWER BLOCK */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The straight answer</p>
          <h2 className={styles.answerH2}>
            What are Innovate UK Smart Grants, and can you get one?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              Smart Grants fund disruptive R&amp;D from any sector, typically £25k
              to £500k+, and they&apos;re non-dilutive — you keep full ownership.
            </strong>{" "}
            Any UK-registered business doing innovative work with commercial
            potential can apply.
          </p>
          <p className={styles.answerP}>
            They&apos;re competitive, and the application quality makes or breaks
            the bid. That&apos;s where specialist support pays off: we match you to
            the right open competition and build a bid that stands up to
            assessment.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faqSection}>
        <h2 className={styles.faqHeading}>Innovate UK questions</h2>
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
          Granthold provides funding discovery and application support. &quot;Innovate
          UK&quot; is referenced to describe the funding body; we are an independent
          consultancy. Award ranges are indicative; eligibility and amounts are
          determined by the funder. Success fees apply only to our managed
          application service and are agreed in advance. © 2026 Granthold Ltd.
        </p>
      </footer>
    </main>
  );
}
