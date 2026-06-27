"use client";

/**
 * Ardene — Windows & Doors · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | lead-capture card.
 * Dark + brass palette. Self-contained — copy with WindowsSplit.module.css.
 */

import { useState } from "react";
import styles from "./WindowsSplit.module.css";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much do new windows cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A full house of A-rated double glazing typically ranges from £4,000 to £9,000 supplied and fitted. We provide a fixed, itemised quote at your free design visit, with 0% finance available.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a guarantee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — a lifetime guarantee on frames and a 10-year insurance-backed guarantee on workmanship. We are FENSA and CERTASS registered.",
      },
    },
    {
      "@type": "Question",
      name: "Is the design visit really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The design visit, advice and quote are free with no obligation to proceed.",
      },
    },
  ],
};

export default function WindowsSplit() {
  const [name, setName] = useState("");
  const [postcode, setPostcode] = useState("");
  const [project, setProject] = useState("");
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
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <div aria-hidden="true" className={styles.bgPattern} />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.eyebrow}>BESPOKE GLAZING · MADE IN BRITAIN</div>
          <h1 className={styles.h1}>Light, reimagined for your home.</h1>
          <p className={styles.lede}>
            Windows, doors and bifolds handcrafted to your home, fitted by our
            own master installers and guaranteed for life.
          </p>
          <div className={styles.checks}>
            {[
              "Lifetime frame guarantee",
              "0% APR finance available",
              "Our own fitters — never subcontracted",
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
              <div className={styles.cardTitle}>Book a free design visit</div>
              <p className={styles.cardSub}>
                Fixed quote · No pressure, no obligation
              </p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className={styles.input}
              />
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="Postcode"
                className={styles.input}
              />
              <select
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className={styles.input}
              >
                <option value="">What are you considering?</option>
                <option>Windows</option>
                <option>Doors &amp; bifolds</option>
                <option>Conservatory</option>
                <option>Full home</option>
              </select>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                className={styles.input}
              />
              <button onClick={() => setDone(true)} className={styles.submit}>
                Request my visit
              </button>
              <p className={styles.rating}>★★★★★ 4.9 from 1,870 homeowners</p>
            </div>
          ) : (
            <div className={styles.done}>
              <div className={styles.doneTitle}>Thank you, {firstName}.</div>
              <p className={styles.doneText}>
                A senior design consultant will call to arrange your visit at a
                time that suits you.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Ardene Windows &amp; Doors Ltd is FENSA and CERTASS registered.
          Finance subject to status; 0% APR representative. Prices indicative
          and confirmed at survey. © 2026 Ardene Windows &amp; Doors Ltd.
        </p>
      </footer>
    </main>
  );
}
