"use client";

/**
 * Rosegrove — Over-50s Life Insurance + Free £100 Gift (Campaign lander)
 * Warm / reassuring aesthetic · message-matched social campaign (Over-50s + free £100 gift).
 *
 * Self-contained lead-capture lander. Copy this file together with
 * LifeFreeGift.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./LifeFreeGift.module.css";

const FAQS = [
  {
    q: "How do I get the free £100 gift card?",
    a: "When you take out an eligible over-50s policy with Rosegrove and your cover starts, we send a £100 gift card after your policy has been active for the qualifying period set out in the terms.",
  },
  {
    q: "Who can get over-50s life insurance?",
    a: "UK residents aged 50 to 80 are guaranteed acceptance with no medical and no health questions. Cover starts immediately, with most policies applying a 12–24 month qualifying period for death by natural causes.",
  },
  {
    q: "How much does it cost?",
    a: "Premiums start from around £7 a month and are fixed for life, so they never rise with age. The exact amount depends on your age and the cash sum you choose to leave.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I get the free £100 gift card with life cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "When you take out an eligible over-50s life insurance policy with Rosegrove and your cover starts, we send a £100 gift card after your policy has been active for the qualifying period set out in the terms.",
      },
    },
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
      name: "How much does over-50s life cover cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Premiums start from around £7 a month and are fixed for life, so they never rise with age. The exact amount depends on your age and the cash sum you choose to leave.",
      },
    },
  ],
};

const fmtGBP = (n: number): string =>
  "£" + Math.round(n).toLocaleString("en-GB");

export default function LifeFreeGift() {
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
      {/* SEO/AEO assets — hoisted to <head> by React 19 */}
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

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>R</div>
          <span className={styles.brandName}>Rosegrove</span>
        </div>
        <a href="tel:08003334040" className={styles.headerPhone}>
          📞 0800 333 4040
        </a>
      </header>

      {/* HERO + QUOTE CARD */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            🎁 Free £100 gift card with your policy
          </div>
          <h1 className={styles.h1}>
            Protect your loved ones — and get a £100 gift card.
          </h1>
          <p className={styles.lede}>
            Over-50s life cover from £7 a month. Guaranteed acceptance, no
            medical, fixed price for life — plus a free £100 gift card when your
            policy starts.
          </p>
          <div className={styles.ticks}>
            <span>✓ Ages 50–80</span>
            <span>✓ No medical</span>
            <span>✓ Fixed for life</span>
          </div>
        </div>

        <div className={styles.card}>
          {!done && (
            <div>
              <div className={styles.cardTitle}>Your free quote</div>
              <p className={styles.cardSub}>
                2 minutes · No obligation · £100 gift card included
              </p>
              <label className={styles.coverLabel}>
                Cash sum to leave{" "}
                <span className={styles.coverValue}>{coverLabel}</span>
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
              <div className={styles.priceBox}>
                <div className={styles.priceFrom}>Estimated from</div>
                <div className={styles.priceNum}>
                  {monthly}
                  <span className={styles.priceUnit}>/mo</span>
                </div>
              </div>
              <div className={styles.fieldRow}>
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
              <button onClick={() => setDone(true)} className={styles.btnPrimary}>
                Get my quote + £100 gift
              </button>
            </div>
          )}
          {done && (
            <div className={styles.done}>
              <div className={styles.doneIcon}>🎁</div>
              <div className={styles.doneTitle}>Thank you, {firstName}.</div>
              <p className={styles.doneText}>
                Your quote is on its way. A friendly adviser will confirm your
                cover and your £100 gift card — never any pressure.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* PLAIN TERMS (dark) */}
      <section className={styles.plain}>
        <div className={styles.plainInner}>
          <p className={styles.plainKicker}>In plain terms</p>
          <h2 className={styles.plainH2}>How the free £100 gift card works</h2>
          <p className={styles.plainLead}>
            <strong>
              Take out an eligible over-50s policy and we send a £100 gift card
              once your cover has been active for the qualifying period.
            </strong>{" "}
            It&apos;s our way of saying thank you for protecting your family — on
            top of cover that&apos;s guaranteed for ages 50–80 with no medical.
          </p>
          <p className={styles.plainP}>
            The cover itself pays a tax-free cash sum to those you choose, with a
            price fixed for life. We&apos;ll always be honest about whether it
            suits your circumstances.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2 className={styles.faqH2}>Your questions, answered gently</h2>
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
          Rosegrove Life is a trading name of Rosegrove Insurance Ltd, regulated
          by the Financial Conduct Authority. Gift card subject to a qualifying
          period and terms. This is a guaranteed acceptance over-50s plan;
          depending on when you pass away, total premiums may exceed the cash
          sum, and there&apos;s no cash-in value. Premiums payable for life; a
          qualifying period and exclusions apply. © 2026 Rosegrove Insurance Ltd.
        </p>
      </footer>
    </main>
  );
}
