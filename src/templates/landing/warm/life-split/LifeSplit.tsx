"use client";

/**
 * Rosegrove — Over-50s Life Cover · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | quote card with a live
 * cover-amount slider and computed monthly premium.
 * Self-contained — copy with LifeSplit.module.css.
 */

import { useState } from "react";
import styles from "./LifeSplit.module.css";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who can get over-50s life insurance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UK residents aged 50 to 80 are guaranteed acceptance with no medical and no health questions. Cover starts immediately, with most policies applying a 12 to 24 month qualifying period for death by natural causes.",
      },
    },
    {
      "@type": "Question",
      name: "How much does it cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Premiums start from around £7 a month and are fixed for life, so they never rise with age. The amount depends on your age and the cash sum you choose.",
      },
    },
    {
      "@type": "Question",
      name: "Will my family have to pay anything?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The policy pays a tax-free cash lump sum directly to your beneficiaries. There is nothing for them to pay.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function LifeSplit() {
  const [cover, setCover] = useState(5000);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const coverLabel = fmtGBP(cover);
  const monthly = fmtGBP(Math.max(7, (cover / 1000) * 4.2));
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
        href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&family=Mulish:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>
            Guaranteed acceptance · Ages 50–80
          </div>
          <h1 className={styles.h1}>
            A small monthly gift, a lasting peace of mind.
          </h1>
          <p className={styles.lede}>
            Leave the people you love a tax-free cash sum from just £7 a month.
            No medical, no health questions, and your price is fixed for life.
          </p>
          <div className={styles.checks}>
            {[
              "No medical, no health questions",
              "Price fixed for life",
              "Tax-free cash gift for your family",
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
              <div className={styles.cardTitle}>Your free quote</div>
              <p className={styles.cardSub}>2 minutes · No obligation</p>
              <label className={styles.rangeLabel}>
                Cash sum to leave
                <span className={styles.rangeValue}>{coverLabel}</span>
              </label>
              <input
                type="range"
                min={1000}
                max={15000}
                step={500}
                value={cover}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setCover(Number(e.target.value))
                }
                className={styles.range}
              />
              <div className={styles.quoteBox}>
                <div className={styles.quoteBoxLabel}>Estimated from</div>
                <div className={styles.quoteBoxNum}>
                  {monthly}
                  <span className={styles.quoteBoxUnit}>/mo</span>
                </div>
              </div>
              <div className={styles.nameRow}>
                <input
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setName(e.target.value)
                  }
                  placeholder="First name"
                  className={styles.input}
                />
                <input
                  value={age}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setAge(e.target.value)
                  }
                  placeholder="Your age"
                  className={styles.input}
                />
              </div>
              <input
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                placeholder="Email address"
                className={`${styles.input} ${styles.inputEmail}`}
              />
              <button
                onClick={() => setDone(true)}
                className={styles.submit}
              >
                Get my quote
              </button>
              <p className={styles.secure}>🔒 Secure &amp; encrypted</p>
            </div>
          ) : (
            <div className={styles.done}>
              <div className={styles.doneIcon}>♡</div>
              <div className={styles.doneTitle}>Thank you, {firstName}.</div>
              <p className={styles.doneText}>
                Your personalised quote is on its way. A friendly adviser will
                call if you&apos;d like to talk it through — never any pressure.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Rosegrove Life is a trading name of Rosegrove Insurance Ltd, regulated
          by the FCA. This is a guaranteed acceptance over-50s plan; depending
          on when you pass away, total premiums may exceed the cash sum, and
          there&apos;s no cash-in value. Premiums payable for life; a qualifying
          period and exclusions apply. © 2026 Rosegrove Insurance Ltd.
        </p>
      </footer>
    </main>
  );
}
