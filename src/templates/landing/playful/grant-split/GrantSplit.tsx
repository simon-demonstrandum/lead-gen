"use client";

/**
 * WarmGrant — Energy Grants · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | grant eligibility card.
 * Self-contained — copy with GrantSplit.module.css.
 */

import { useState } from "react";
import styles from "./GrantSplit.module.css";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who qualifies for a free boiler or heat pump grant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UK homeowners and private tenants on qualifying benefits, or in homes with a low energy rating, can access grants of up to £7,500 toward a heat pump under schemes like ECO4 and the Boiler Upgrade Scheme.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a grant cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Grants cover between £1,500 and £7,500 of the installation cost depending on your scheme, property and heating type. Many eligible households pay nothing at all.",
      },
    },
    {
      "@type": "Question",
      name: "Does checking cost anything?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The eligibility check is completely free, takes about 60 seconds, and carries no obligation.",
      },
    },
  ],
};

export default function GrantSplit() {
  const [own, setOwn] = useState("");
  const [postcode, setPostcode] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const ownYes = own === "yes";
  const ownNo = own === "no";

  return (
    <main className={styles.root}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <div aria-hidden="true" className={styles.decor} />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>Government-backed · UK &amp; US</div>
          <h1 className={styles.h1}>
            Get up to <span className={styles.h1Accent}>£7,500</span> toward a
            warmer home
          </h1>
          <p className={styles.lede}>
            Grants for boilers &amp; heat pumps. See what your home qualifies
            for in 60 seconds — free and with no obligation.
          </p>
          <div className={styles.checks}>
            {[
              "Up to £7,500 grant value",
              "Many homes pay nothing",
              "60-second free check",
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
              <div className={styles.cardTitle}>Check my grant</div>
              <div className={styles.ownLabel}>Do you own your home?</div>
              <div className={styles.ownGrid}>
                <button
                  onClick={() => setOwn("yes")}
                  className={styles.ownBtn}
                  style={{
                    borderColor: ownYes ? "#F26B3A" : "#F1E2D2",
                    background: ownYes ? "#FCE3D5" : "#FFFBF6",
                    color: ownYes ? "#C2491F" : "#2A1A12",
                  }}
                >
                  Yes
                </button>
                <button
                  onClick={() => setOwn("no")}
                  className={styles.ownBtn}
                  style={{
                    borderColor: ownNo ? "#F26B3A" : "#F1E2D2",
                    background: ownNo ? "#FCE3D5" : "#FFFBF6",
                    color: ownNo ? "#C2491F" : "#2A1A12",
                  }}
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
              <p className={styles.secure}>🔒 Free &amp; confidential</p>
            </div>
          ) : (
            <div className={styles.done}>
              <div className={styles.doneIcon}>🎉</div>
              <div className={styles.doneTitle}>Great news!</div>
              <p className={styles.doneText}>
                Your home looks eligible. A grant advisor will confirm your
                options shortly — no obligation, ever.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          WarmGrant helps households access government energy grants. Grant
          values are maximums and depend on scheme rules and eligibility
          confirmed at assessment. Checking is free and carries no obligation. ©
          2026 WarmGrant.
        </p>
      </footer>
    </main>
  );
}
