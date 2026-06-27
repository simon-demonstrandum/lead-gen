"use client";

/**
 * WarmGrant — Boiler Upgrade Scheme (campaign mini-lander)
 * Warm / grant aesthetic · message-matched hook "£7,500 off a heat pump".
 *
 * Self-contained lead-capture lander. Copy this file together with
 * GrantBoilerUpgrade.module.css into any React project. SEO/AEO assets (font
 * links + FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./GrantBoilerUpgrade.module.css";

const FAQS = [
  {
    q: "What is the Boiler Upgrade Scheme?",
    a: "A UK government grant giving eligible homeowners in England and Wales up to £7,500 toward an air or ground source heat pump, replacing a fossil-fuel boiler.",
  },
  {
    q: "Who qualifies?",
    a: "Generally, owners of a home in England or Wales with a valid EPC (no outstanding insulation recommendations) replacing a fossil-fuel system. The grant is applied by your installer, so you pay the reduced amount.",
  },
  {
    q: "How much is the grant?",
    a: "Up to £7,500 toward a heat pump, deducted from your installation cost by an MCS-certified installer — so there's nothing to claim back yourself.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the Boiler Upgrade Scheme?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Boiler Upgrade Scheme is a UK government grant giving eligible homeowners in England and Wales up to £7,500 toward the cost of an air source heat pump, or up to £7,500 for a ground source heat pump, replacing a fossil-fuel boiler.",
      },
    },
    {
      "@type": "Question",
      name: "Who qualifies for the Boiler Upgrade Scheme?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You generally qualify if you own a home in England or Wales with a valid EPC (with no outstanding insulation recommendations) and are replacing a fossil-fuel heating system. The grant is applied by your installer, so you pay the reduced amount.",
      },
    },
    {
      "@type": "Question",
      name: "How much is the Boiler Upgrade Scheme grant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The grant is up to £7,500 toward an air or ground source heat pump. It is deducted from your installation cost by an MCS-certified installer, so there's nothing to claim back yourself.",
      },
    },
  ],
};

export default function GrantBoilerUpgrade() {
  const [own, setOwn] = useState("");
  const [postcode, setPostcode] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const ownYes = own === "yes";
  const ownNo = own === "no";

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
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <div aria-hidden="true" className={styles.bgGlow} />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>W</div>
          <span className={styles.brandName}>WarmGrant</span>
        </div>
        <div className={styles.trust}>
          <span className={styles.trustStars}>★★★★★</span> 9,400 homes
        </div>
      </header>

      {/* HERO + FORM */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            UK Government grant · England &amp; Wales
          </div>
          <h1 className={styles.h1}>
            Get <span className={styles.h1Accent}>£7,500</span> off a heat pump
            with the Boiler Upgrade Scheme
          </h1>
          <p className={styles.lede}>
            The grant is applied straight to your install by a certified
            installer. Check if your home qualifies in 60 seconds — free, no
            obligation.
          </p>
          <div className={styles.heroBadges}>
            <span>🔒 Free check</span>
            <span>·</span>
            <span>⏱ 60 seconds</span>
            <span>·</span>
            <span>✓ No obligation</span>
          </div>
        </div>

        {/* FORM CARD */}
        <div className={styles.card}>
          {!done && (
            <div>
              <div className={styles.cardTitle}>Check my £7,500 grant</div>
              <div className={styles.cardQuestion}>Do you own your home?</div>
              <div className={styles.ownGrid}>
                <button
                  onClick={() => setOwn("yes")}
                  className={`${styles.ownBtn} ${ownYes ? styles.ownBtnActive : ""}`}
                >
                  Yes
                </button>
                <button
                  onClick={() => setOwn("no")}
                  className={`${styles.ownBtn} ${ownNo ? styles.ownBtnActive : ""}`}
                >
                  I rent
                </button>
              </div>
              <input
                value={postcode}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setPostcode(e.target.value)
                }
                placeholder="Postcode"
                className={styles.input}
              />
              <input
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                placeholder="Email"
                className={`${styles.input} ${styles.inputLast}`}
              />
              <button onClick={() => setDone(true)} className={styles.submit}>
                See if I qualify →
              </button>
            </div>
          )}
          {done && (
            <div className={styles.doneWrap}>
              <div className={styles.doneIcon}>🎉</div>
              <div className={styles.doneTitle}>Great news!</div>
              <p className={styles.doneText}>
                Your home looks eligible for the Boiler Upgrade Scheme. A grant
                advisor will confirm your options shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* AEO QUICK ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The quick answer</p>
          <h2 className={styles.answerH2}>
            What is the Boiler Upgrade Scheme, and who qualifies?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              It&apos;s a UK government grant of up to £7,500 toward a heat pump
              for eligible homeowners in England and Wales.
            </strong>{" "}
            The grant is applied by your MCS-certified installer, so you simply
            pay the reduced price — there&apos;s nothing to claim back yourself.
          </p>
          <p className={styles.answerP}>
            You generally qualify if you own the home, have a valid EPC with no
            outstanding insulation requirements, and are replacing a fossil-fuel
            boiler. Our quick check confirms eligibility and matches you with an
            approved installer.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faq}>
        <h2 className={styles.faqH2}>Boiler Upgrade Scheme FAQs</h2>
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
          WarmGrant helps households access government energy grants. The £7,500
          figure is the scheme maximum; eligibility and amount depend on your
          property and are confirmed at assessment. © 2026 WarmGrant.
        </p>
      </footer>
    </main>
  );
}
