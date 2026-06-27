"use client";

/**
 * Holt & Vance — Personal Injury · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: brutalist value props | click-to-call +
 * callback form card. Self-contained — copy with InjurySplit.module.css.
 */

import { useState } from "react";
import styles from "./InjurySplit.module.css";

const CHECKS = [
  "Qualified solicitors, not call-centre agents",
  "One named contact for your whole case",
  "Capped success fee, agreed upfront",
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much compensation can I claim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the severity of your injury and its impact. Minor injuries may settle for a few thousand pounds; serious injuries can reach six or seven figures. A free review gives a realistic range.",
      },
    },
    {
      "@type": "Question",
      name: "How long do I have to claim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually three years from the date of the accident or from when you became aware of your injury. Different limits apply to children and some other circumstances.",
      },
    },
    {
      "@type": "Question",
      name: "What does no win, no fee mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You pay nothing upfront and nothing if your claim fails. If you win, a success fee of up to 25% of your compensation is deducted, agreed beforehand.",
      },
    },
  ],
};

export default function InjurySplit() {
  const [name, setName] = useState("");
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
        href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>No win · No fee · No nonsense</div>
          <h1 className={styles.h1}>Hurt &amp; it wasn&apos;t your fault?</h1>
          <p className={styles.lede}>
            We&apos;re the specialist injury solicitors who&apos;ve recovered{" "}
            <strong>over £240 million</strong> for people like you. Free review.
            You owe nothing unless we win.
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
          <div className={styles.cardCall}>
            <div className={styles.cardLabel}>Talk to us now</div>
            <a href="tel:08004441000" className={styles.cardPhone}>
              0800 444 1000
            </a>
          </div>
          <div className={styles.cardBody}>
            {!done ? (
              <div>
                <div className={styles.cardLabel} style={{ marginBottom: 12 }}>
                  Or get a free callback
                </div>
                <input
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setName(e.target.value)
                  }
                  placeholder="Your name"
                  className={styles.input}
                />
                <input
                  value={phone}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setPhone(e.target.value)
                  }
                  placeholder="Your number"
                  className={styles.inputLast}
                />
                <button onClick={() => setDone(true)} className={styles.submit}>
                  Call me back →
                </button>
                <p className={styles.reviews}>★★★★★ 4.9 from 5,210 reviews</p>
              </div>
            ) : (
              <div className={styles.done}>
                ✓ Got it, {firstName} — a solicitor will call you within 15
                minutes.
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Holt &amp; Vance Solicitors is regulated by the SRA. No win, no fee: a
          success fee of up to 25% applies only if your claim succeeds and is
          agreed beforehand. Figures are examples of past results, not a
          guarantee. © 2026 Holt &amp; Vance Solicitors.
        </p>
      </footer>
    </main>
  );
}
