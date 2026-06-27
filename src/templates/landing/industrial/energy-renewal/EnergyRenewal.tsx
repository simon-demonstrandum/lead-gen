"use client";

/**
 * Voltline — Business Energy Renewal (campaign mini-lander)
 * Dark / high-contrast aesthetic · message-matched renewal hook · split hero
 * with a live spend → saving slider quote widget · short long-form answer + FAQ.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * EnergyRenewal.module.css into any React project. SEO/AEO assets (font links +
 * FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./EnergyRenewal.module.css";

const FAQS = [
  {
    q: "What happens if my contract auto-renews?",
    a: "If you don't act before your renewal window, many suppliers roll you onto out-of-contract or deemed rates, which are among the most expensive available. Comparing the market beforehand avoids this and locks in a competitive fixed rate.",
  },
  {
    q: "When should I switch?",
    a: "You can usually agree a new contract up to several months before your current one ends, securing today's rates for a future start date. Acting in your renewal window gives the most choice and best prices.",
  },
  {
    q: "How much can switching save?",
    a: "SMEs that haven't switched recently typically cut bills by 20–45%, and the average small business we move saves around £1,900 a year.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What happens if my business energy contract auto-renews?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you don't act before your renewal window, many suppliers roll you onto out-of-contract or deemed rates, which are among the most expensive available. Comparing the market before renewal avoids this and locks in a competitive fixed rate.",
      },
    },
    {
      "@type": "Question",
      name: "When should I switch business energy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can usually agree a new contract up to several months before your current one ends, securing today's rates for a future start date. Acting in your renewal window gives the most choice and the best prices.",
      },
    },
    {
      "@type": "Question",
      name: "How much can switching save my business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SMEs that haven't switched recently typically cut bills by 20–45%, and the average small business we move saves around £1,900 a year.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function EnergyRenewal() {
  const [spend, setSpend] = useState(1500);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const spendLabel = fmtGBP(spend);
  const saving = fmtGBP(spend * 12 * 0.28);
  const companyName = company || "your business";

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
        href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter+Tight:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* PROMO BAR */}
      <div className={styles.promo}>
        ⚡ Renewal coming up? Don&apos;t auto-renew onto out-of-contract rates
      </div>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>V</div>
          <span className={styles.brandName}>Voltline</span>
        </div>
        <a href="tel:08008881212" className={styles.headerPhone}>
          0800 888 1212
        </a>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroGlow} />
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>⚡ Renewal · Whole of market</div>
          <h1 className={styles.h1}>Energy renewal due? Beat the auto-rollover.</h1>
          <p className={styles.lede}>
            Out-of-contract rates are among the most expensive there are. Compare
            25+ suppliers before you renew and lock in a better fixed rate — we
            handle the switch.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={`${styles.statNum} ${styles.statNumOrange}`}>
                £1,900
              </div>
              <div className={styles.statLabel}>avg SME yearly saving</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNum}>up to 45%</div>
              <div className={styles.statLabel}>off current bills</div>
            </div>
          </div>
        </div>

        {/* QUOTE CARD */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <div className={styles.cardHeadTitle}>Compare before you renew</div>
            <div className={styles.cardHeadSub}>
              Free · No obligation · 60 seconds
            </div>
          </div>
          <div className={styles.cardBody}>
            {!done && (
              <div>
                <label className={styles.sliderLabel}>
                  Current monthly spend
                  <span className={styles.sliderValue}>{spendLabel}</span>
                </label>
                <input
                  type="range"
                  min={200}
                  max={8000}
                  step={100}
                  value={spend}
                  onChange={(e) => setSpend(Number(e.target.value))}
                  className={styles.slider}
                />
                <div className={styles.savingBox}>
                  <div className={styles.savingKicker}>
                    Estimated yearly saving
                  </div>
                  <div className={styles.savingValue}>{saving}</div>
                </div>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Business name"
                  className={styles.input}
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button
                  onClick={() => setDone(true)}
                  className={styles.btnPrimary}
                >
                  Show my quotes →
                </button>
              </div>
            )}
            {done && (
              <div className={styles.done}>
                <div className={styles.doneIcon}>✓</div>
                <div className={styles.doneTitle}>
                  Quotes ready for {companyName}
                </div>
                <p className={styles.doneText}>
                  We&apos;ve matched your usage to the best renewal deals and a
                  consultant will walk you through them.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AEO LONG-FORM ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The straight answer</p>
          <h2 className={styles.answerH2}>
            What happens if your business energy contract auto-renews?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              If you miss your renewal window, many suppliers roll you onto
              out-of-contract or deemed rates — among the most expensive there
              are.
            </strong>{" "}
            Comparing the market beforehand avoids that and locks in a
            competitive fixed rate.
          </p>
          <p className={styles.answerP}>
            You can usually agree a new contract several months ahead, securing
            today&apos;s prices for a future start date. The single highest-return
            hour most finance teams never get to is the renewal comparison — we
            make it sixty seconds.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqH2}>Renewal questions</h2>
        {FAQS.map((f) => (
          <details key={f.q} className={styles.faqDetails}>
            <summary className={styles.faqSummary}>
              {f.q}
              <span className={styles.faqPlus}>+</span>
            </summary>
            <p className={styles.faqAnswer}>{f.a}</p>
          </details>
        ))}
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Voltline is a business energy consultancy paid a commission by
          suppliers, included in your unit rate. Savings are illustrative
          estimates based on typical SME usage and current out-of-contract rates;
          actual savings depend on your consumption and contract. © 2026 Voltline
          Ltd.
        </p>
      </footer>
    </main>
  );
}
