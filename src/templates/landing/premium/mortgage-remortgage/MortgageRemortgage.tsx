"use client";

/**
 * Keystone — Remortgage (campaign mini-lander)
 * Message-matched campaign page · hook: "Fixed Rate Ending? Remortgage".
 *
 * Self-contained lead-capture lander. Copy this file together with
 * MortgageRemortgage.module.css into any React project. SEO/AEO assets (font
 * links + FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./MortgageRemortgage.module.css";

const FAQS = [
  {
    q: "When should I remortgage?",
    a: "You can usually lock in a new rate up to six months before your current deal ends. This protects you if rates rise, and most lenders let you switch to a lower rate if they fall before completion — so acting early carries little downside.",
  },
  {
    q: "What if I don't remortgage in time?",
    a: "When a fixed deal ends you move onto your lender's standard variable rate (SVR), which is usually much higher. Remortgaging beforehand avoids paying the SVR even for a short period.",
  },
  {
    q: "Are you really fee-free?",
    a: "Yes. Our advice costs you nothing; we're paid a standard commission by the lender that doesn't change your rate. We compare the whole market to find your best deal.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "When should I remortgage if my fixed deal is ending?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can usually lock in a new rate up to six months before your current deal ends. This protects you if rates rise, and most lenders let you switch to a lower rate if they fall before completion, so acting early carries little downside.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if I don't remortgage in time?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "When a fixed deal ends you move onto your lender's standard variable rate (SVR), which is usually much higher. Remortgaging before that happens avoids paying the SVR even for a short period.",
      },
    },
    {
      "@type": "Question",
      name: "Are remortgage brokers really fee-free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our advice costs you nothing; we're paid a standard commission by the lender, which doesn't change your rate. We compare the whole market to find your best deal.",
      },
    },
  ],
};

const fmtGBP = (n: number): string =>
  "£" + Math.round(n).toLocaleString("en-GB");

const RATE_NUM = 4.39;

export default function MortgageRemortgage() {
  const [balance, setBalance] = useState(220000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const r = RATE_NUM / 100 / 12;
  const n = 25 * 12;
  const monthly = (balance * r) / (1 - Math.pow(1 + r, -n));

  const balanceLabel = fmtGBP(balance);
  const monthlyLabel = fmtGBP(monthly);
  const rateLabel = RATE_NUM + "%";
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
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* ANNOUNCEMENT BAR */}
      <div className={styles.announce}>
        Lock in a new rate up to 6 months before your deal ends — switch later if
        rates fall
      </div>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>K</div>
          <span className={styles.brandName}>Keystone</span>
        </div>
        <span className={styles.rating}>★★★★★ 4.9 · fee-free</span>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.badge}>Remortgage · Fee-free · 90+ lenders</div>
          <h1 className={styles.h1}>
            Fixed deal ending?{" "}
            <span className={styles.h1Em}>Don&apos;t roll onto the SVR.</span>
          </h1>
          <p className={styles.lede}>
            Lock in a new rate now and we&apos;ll switch you to a cheaper one if
            rates drop before completion. Fee-free, whole-of-market advice — see
            your new payment in two minutes.
          </p>
          <div className={styles.ticks}>
            <span>✓ £0 broker fees</span>
            <span>✓ Rate held 6 months</span>
            <span>✓ No credit impact</span>
          </div>
        </div>

        {/* CALCULATOR CARD */}
        <div className={styles.card}>
          {!done && (
            <div>
              <div className={styles.cardTitle}>See my new rate</div>
              <p className={styles.cardSub}>2 minutes · No credit-score impact</p>
              <label className={styles.sliderLabel}>
                Outstanding balance
                <span className={styles.sliderValue}>{balanceLabel}</span>
              </label>
              <input
                type="range"
                min={50000}
                max={800000}
                step={10000}
                value={balance}
                onChange={(e) => setBalance(Number(e.target.value))}
                className={styles.range}
              />
              <div className={styles.statGrid}>
                <div className={styles.statBox}>
                  <div className={styles.statBoxLabel}>Rates from</div>
                  <div className={`${styles.statBoxNum} ${styles.statBoxNumBlue}`}>
                    {rateLabel}
                  </div>
                </div>
                <div className={styles.statBox}>
                  <div className={styles.statBoxLabel}>Est. monthly</div>
                  <div className={styles.statBoxNum}>{monthlyLabel}</div>
                </div>
              </div>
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
                className={`${styles.input} ${styles.inputLast}`}
              />
              <button onClick={() => setDone(true)} className={styles.btnPrimary}>
                See my remortgage deals
              </button>
            </div>
          )}

          {done && (
            <div className={styles.done}>
              <div className={styles.doneIcon}>✓</div>
              <div className={styles.doneTitle}>
                Let&apos;s lock it in, {firstName}.
              </div>
              <p className={styles.doneText}>
                A fee-free adviser will call to search all 90+ lenders and secure
                your new rate before your deal ends.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* AEO ANSWER BLOCK */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The honest answer</p>
          <h2 className={styles.answerH2}>
            When should you remortgage if your fixed deal is ending?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              You can usually lock in a new rate up to six months early.
            </strong>{" "}
            That protects you if rates rise, and most lenders let you move to a
            lower rate if they fall before completion — so acting early has very
            little downside.
          </p>
          <p className={styles.answerP}>
            The trap is doing nothing: when a fix ends you drop onto the standard
            variable rate, which is usually far higher, even a single month of
            which can cost hundreds. Lining up the next deal in advance avoids
            that gap entirely.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqH2}>Remortgage questions</h2>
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
          Keystone Mortgages is a trading name of Keystone Financial Ltd,
          regulated by the Financial Conduct Authority. Your home may be
          repossessed if you do not keep up repayments. Rates and figures are
          illustrative and depend on your circumstances and lender criteria. ©
          2026 Keystone Financial Ltd.
        </p>
      </footer>
    </main>
  );
}
