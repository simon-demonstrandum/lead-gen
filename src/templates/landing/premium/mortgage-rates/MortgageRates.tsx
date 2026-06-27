"use client";

/**
 * Keystone — Mortgages
 * Premium fintech aesthetic · serif accents · live rate-and-affordability
 * calculator with a buy/remortgage toggle that returns a live rate and
 * monthly payment as the sliders move.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * MortgageRates.module.css into any React project. SEO/AEO assets (font links +
 * FinancialService/FAQPage JSON-LD) are rendered inline and hoisted to <head>
 * by React.
 */

import { useState } from "react";
import styles from "./MortgageRates.module.css";

const FAQS = [
  {
    q: "How much can I borrow?",
    a: "Most lenders offer between 4 and 4.5 times your annual income, though some go higher for certain professions or with a larger deposit. Affordability also depends on outgoings and credit history — a broker can tell you your realistic maximum quickly.",
  },
  {
    q: "Should I remortgage now or wait?",
    a: "If your current fixed deal ends within six months, it's usually worth locking in a new rate now. Many offers can be held for up to six months, protecting you if rates rise while letting you switch if they fall.",
  },
  {
    q: "Are you really fee-free?",
    a: "Yes. Our advice costs you nothing; we're paid a standard commission by the lender that doesn't change your rate. We'll always show you the best deal for you, not the one that pays us most.",
  },
];

const LENDERS = ["Halifax", "Nationwide", "Barclays", "NatWest", "Santander"];

const STEPS = [
  {
    n: "01",
    t: "Tell us your plans",
    d: "Buying, moving or remortgaging — a two-minute picture of your situation is all we need to start.",
  },
  {
    n: "02",
    t: "We search the market",
    d: "Your adviser compares 90+ lenders, including deals you won't find on comparison sites.",
  },
  {
    n: "03",
    t: "We handle the paperwork",
    d: "From application to completion, we manage the lender so you don't have to chase anyone.",
  },
];

const FINANCIAL_SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Keystone Mortgages",
  areaServed: "GB",
  priceRange: "Fee-free advice",
  telephone: "+44-800-666-7000",
  description:
    "Fee-free, whole-of-market mortgage and remortgage brokers comparing deals from over 90 lenders.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "4480",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can I borrow for a mortgage?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most lenders offer between 4 and 4.5 times your annual income, though some go higher for certain professions or with a larger deposit. Affordability also depends on your outgoings and credit history. A broker can tell you your realistic maximum quickly.",
      },
    },
    {
      "@type": "Question",
      name: "Should I remortgage now or wait?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If your current fixed deal ends within six months, it's usually worth locking in a new rate now — many offers can be held for up to six months, protecting you if rates rise while letting you switch if they fall.",
      },
    },
    {
      "@type": "Question",
      name: "Are your mortgage brokers really fee-free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our advice costs you nothing; we're paid a standard commission by the lender, which doesn't change your rate. We'll always show you the best deal for you, not the one that pays us most.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function MortgageRates() {
  const [mode, setMode] = useState<"buy" | "remo">("buy");
  const [propValue, setPropValue] = useState(300000);
  const [depositPct, setDepositPct] = useState(15);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const isBuy = mode === "buy";

  // Live calculator math (preserved exactly from the source).
  const ltv = 100 - depositPct;
  const rateNum = (4.95 - (depositPct - 5) * 0.022).toFixed(2);
  const loan = propValue * (ltv / 100);
  const r = Number(rateNum) / 100 / 12;
  const n = 25 * 12;
  const m = (loan * r) / (1 - Math.pow(1 + r, -n));
  const deposit = propValue * (depositPct / 100);
  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

  const rate = rateNum + "%";
  const monthly = fmtGBP(m);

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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FINANCIAL_SERVICE_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>K</div>
          <span className={styles.brandName}>Keystone</span>
        </div>
        <div className={styles.nav}>
          <a href="#how" className={styles.navLink}>
            How it works
          </a>
          <a href="#faq" className={styles.navLink}>
            FAQ
          </a>
          <span className={styles.navRating}>★★★★★ 4.9</span>
          <a href="#quote" className={styles.navCta}>
            Get started
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            Fee-free · Whole of market · 90+ lenders
          </div>
          <h1 className={styles.h1}>
            The right mortgage, <em>found for you.</em>
          </h1>
          <p className={styles.lede}>
            Compare deals from over 90 lenders with advisers who work for you,
            not the bank. See your rate and monthly payment in two minutes —
            completely fee-free.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.statNum}>£0</div>
              <div className={styles.statLabel}>broker fees</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNum}>90+</div>
              <div className={styles.statLabel}>lenders compared</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNum}>4.9★</div>
              <div className={styles.statLabel}>4,480 reviews</div>
            </div>
          </div>
        </div>

        {/* RATE CALCULATOR */}
        <div id="quote" className={styles.card}>
          {!done && (
            <div>
              <div className={styles.toggle}>
                <button
                  onClick={() => setMode("buy")}
                  className={`${styles.toggleBtn} ${
                    isBuy ? styles.toggleBtnActive : ""
                  }`}
                >
                  Buying
                </button>
                <button
                  onClick={() => setMode("remo")}
                  className={`${styles.toggleBtn} ${
                    !isBuy ? styles.toggleBtnActive : ""
                  }`}
                >
                  Remortgaging
                </button>
              </div>

              <label className={styles.sliderLabel}>
                Property value <span>{fmtGBP(propValue)}</span>
              </label>
              <input
                type="range"
                min={100000}
                max={1000000}
                step={10000}
                value={propValue}
                onChange={(e) => setPropValue(Number(e.target.value))}
                className={styles.range}
              />

              <label className={styles.sliderLabel}>
                {isBuy ? "Deposit" : "Equity in home"}{" "}
                <span>
                  {fmtGBP(deposit)} · {depositPct}%
                </span>
              </label>
              <input
                type="range"
                min={5}
                max={60}
                step={1}
                value={depositPct}
                onChange={(e) => setDepositPct(Number(e.target.value))}
                className={`${styles.range} ${styles.rangeLast}`}
              />

              <div className={styles.resultGrid}>
                <div className={styles.resultCard}>
                  <div className={styles.resultLabel}>Rates from</div>
                  <div className={styles.resultRate}>{rate}</div>
                </div>
                <div className={styles.resultCard}>
                  <div className={styles.resultLabel}>Est. monthly</div>
                  <div className={styles.resultMonthly}>{monthly}</div>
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
              <button
                onClick={() => setDone(true)}
                className={styles.submit}
              >
                See my best deals
              </button>
              <p className={styles.fineprint}>
                Free · No credit-score impact to check · No obligation
              </p>
            </div>
          )}

          {done && (
            <div className={styles.doneBox}>
              <div className={styles.doneIcon}>✓</div>
              <div className={styles.doneTitle}>
                Great, {firstName} — let&apos;s find your deal.
              </div>
              <p className={styles.doneText}>
                A fee-free adviser will call to confirm a few details and search
                all 90+ lenders for your best rate.
              </p>
              <div className={styles.doneResult}>
                <div className={styles.doneResultLabel}>
                  Indicative rate &amp; payment
                </div>
                <div className={styles.doneResultValue}>
                  {rate} · {monthly}/mo
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* LOGOS */}
      <section className={styles.logos}>
        <p className={styles.logosKicker}>Comparing deals from</p>
        <div className={styles.logoRow}>
          {LENDERS.map((l) => (
            <div key={l} className={styles.logo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className={styles.how}>
        <div className={styles.howInner}>
          <h2 className={styles.h2}>Expert advice, none of the legwork</h2>
          <p className={styles.sectionSub}>
            One adviser, one conversation, the whole market searched on your
            behalf.
          </p>
          <div className={styles.stepGrid}>
            {STEPS.map((s) => (
              <div key={s.n} className={styles.stepCard}>
                <div className={styles.stepNum}>{s.n}</div>
                <h3 className={styles.stepTitle}>{s.t}</h3>
                <p className={styles.stepText}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AEO ANSWER */}
      <section className={styles.answer}>
        <p className={styles.answerKicker}>The honest answer</p>
        <h2 className={styles.answerH2}>
          How much can I actually borrow for a mortgage?
        </h2>
        <p className={styles.answerLead}>
          <strong>
            Most lenders offer between 4 and 4.5 times your annual income
          </strong>
          , and some stretch further for certain professions or with a larger
          deposit. Your real figure also depends on outgoings, credit history
          and the term you choose.
        </p>
        <p className={styles.answerP}>
          The number a high-street bank quotes is rarely the best one available
          — each lender scores affordability differently, so the same household
          can be offered tens of thousands more by one than another. That spread
          is exactly why whole-of-market advice pays off: we find the lender
          whose criteria fit you, rather than squeezing you into one bank&apos;s
          box.
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faq}>
        <h2 className={styles.faqH2}>Mortgage questions, answered</h2>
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

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.ctaBox}>
          <h2 className={styles.ctaTitle}>Your best rate is waiting.</h2>
          <p className={styles.ctaText}>
            Fee-free, whole-of-market, and no impact on your credit score to
            check.
          </p>
          <a href="#quote" className={styles.ctaBtn}>
            Compare my mortgage deals →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Keystone Mortgages is a trading name of Keystone Financial Ltd,
          authorised and regulated by the Financial Conduct Authority. Your home
          may be repossessed if you do not keep up repayments on your mortgage.
          Rates and monthly figures shown are illustrative and depend on your
          circumstances and lender criteria. © 2026 Keystone Financial Ltd.
        </p>
      </footer>
    </main>
  );
}
