"use client";

/**
 * Sunhaven — Solar · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | lead-capture card.
 * Self-contained — copy with SolarSplit.module.css.
 */

import { useState } from "react";
import styles from "./SolarSplit.module.css";

const LOGOS = ["MCS", "TrustMark", "RECC", "Which? Trusted"];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can I save with solar panels?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An average home saves £900–£1,240 a year by combining self-consumption, a battery and a smart export tariff. Your personalised quote refines this for your roof.",
      },
    },
    {
      "@type": "Question",
      name: "Is the solar quote really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The quote is completely free, takes about 60 seconds, and carries no obligation to proceed.",
      },
    },
    {
      "@type": "Question",
      name: "Are the installers certified?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every installation is carried out by MCS-certified installers and covered by a 25-year product guarantee.",
      },
    },
  ],
};

export default function SolarSplit() {
  const [postcode, setPostcode] = useState("");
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
        href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500;600;700;800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>
            <span />
            Trusted by 18,000+ homeowners
          </div>
          <h1 className={styles.h1}>
            Cut your energy bills by up to <em>70%</em>
          </h1>
          <p className={styles.lede}>
            See exactly how much your home could save with solar — in 60 seconds,
            with no phone calls and no pressure.
          </p>
          <div className={styles.checks}>
            {[
              "Save up to £1,240 a year",
              "25-year product guarantee",
              "MCS-certified installers",
            ].map((c) => (
              <div key={c} className={styles.check}>
                <span>✓</span>
                {c}
              </div>
            ))}
          </div>
          <div className={styles.rating}>
            <span className={styles.stars}>★★★★★</span>
            <span className={styles.ratingText}>
              4.9 / 5 from 2,841 reviews
            </span>
          </div>
        </div>

        <div className={styles.card}>
          {!done ? (
            <div>
              <h2 className={styles.cardTitle}>Get your free quote</h2>
              <p className={styles.cardSub}>60 seconds · No obligation</p>
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="Postcode"
                className={styles.input}
              />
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
                placeholder="Phone (optional)"
                className={styles.input}
              />
              <button onClick={() => setDone(true)} className={styles.submit}>
                Check my savings →
              </button>
              <p className={styles.secure}>🔒 Secure &amp; encrypted</p>
            </div>
          ) : (
            <div className={styles.done}>
              <div className={styles.doneIcon}>✓</div>
              <h2 className={styles.doneTitle}>You&apos;re all set, {firstName}!</h2>
              <p className={styles.doneText}>
                We&apos;re calculating your home&apos;s solar savings and will send a
                full breakdown to your inbox shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className={styles.logos}>
        <div className={styles.logosInner}>
          {LOGOS.map((l) => (
            <div key={l} className={styles.logo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Sunhaven Solar Ltd is MCS-certified. Savings figures are illustrative
          estimates confirmed at survey. Quotes are free and carry no obligation.
          © 2026 Sunhaven Solar Ltd.
        </p>
      </footer>
    </main>
  );
}
