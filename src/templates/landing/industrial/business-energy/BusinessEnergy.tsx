"use client";

/**
 * Voltline — Business Energy
 * Bold industrial charcoal + electric orange · hero-led layout · spend-slider
 * savings estimator · success state revealing a ranked supplier comparison.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * BusinessEnergy.module.css into any React project. SEO/AEO assets (font links +
 * Service/FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./BusinessEnergy.module.css";

const FUELS = [
  { key: "elec", label: "Electricity" },
  { key: "gas", label: "Gas" },
  { key: "both", label: "Both" },
];

const FAQS = [
  {
    q: "How much can my business save?",
    a: "Savings depend on your current rates and usage, but SMEs that haven't switched recently typically cut bills by 20–45%. The average small business we switch saves around £1,900 a year.",
  },
  {
    q: "Is the service free?",
    a: "Yes. Our comparison and switching service is free to your business — suppliers pay us a standard commission that doesn't affect your rates.",
  },
  {
    q: "How long does switching take?",
    a: "Getting quotes takes about 60 seconds. Once you choose a deal, the switch typically completes within 4–6 weeks with no interruption to supply — we handle the paperwork with both suppliers.",
  },
];

const SUPPLIER_LOGOS = ["British Gas", "EDF", "E.ON Next", "Octopus", "SSE"];

const HOW_STEPS = [
  {
    n: "01",
    t: "Share your usage",
    d: "A recent bill or a quick estimate is enough for us to benchmark your rates.",
  },
  {
    n: "02",
    t: "We hunt the best deal",
    d: "We compare 25+ suppliers and negotiate rates you won't get going direct.",
  },
  {
    n: "03",
    t: "We manage the switch",
    d: "No supply interruption, no forms for you — and a reminder before your next renewal.",
  },
];

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Business energy comparison and switching",
  provider: {
    "@type": "Organization",
    name: "Voltline",
    telephone: "+44-800-888-1212",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "3910",
    },
  },
  areaServed: "GB",
  offers: {
    "@type": "Offer",
    description: "Free whole-of-market business energy comparison and switching",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can my business save on energy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Savings depend on your current rates and usage, but SMEs that haven't switched recently typically cut bills by 20–45%. The average small business we switch saves around £1,900 a year.",
      },
    },
    {
      "@type": "Question",
      name: "Is the comparison service free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our comparison and switching service is free to your business — suppliers pay us a standard commission that doesn't affect your rates.",
      },
    },
    {
      "@type": "Question",
      name: "How long does switching business energy take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Getting quotes takes about 60 seconds. Once you choose a deal, the switch typically completes within 4–6 weeks with no interruption to your supply — we handle the paperwork with both suppliers.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function BusinessEnergy() {
  const [fuel, setFuel] = useState("both");
  const [spend, setSpend] = useState(1500);
  const [company, setCompany] = useState("");
  const [, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const annual = spend * 12;
  const savingVal = annual * 0.28;
  const companyName = company || "your business";

  const quotes = [
    {
      name: "Octopus for Business",
      swatch: "#FF5C1A",
      price: fmtGBP(annual - savingVal) + "/yr",
      save: fmtGBP(savingVal),
    },
    {
      name: "E.ON Next Fixed",
      swatch: "#C2491F",
      price: fmtGBP(annual - savingVal * 0.86) + "/yr",
      save: fmtGBP(savingVal * 0.86),
    },
    {
      name: "British Gas Lite",
      swatch: "#82828E",
      price: fmtGBP(annual - savingVal * 0.72) + "/yr",
      save: fmtGBP(savingVal * 0.72),
    },
  ];

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>V</div>
          <span className={styles.brandName}>Voltline</span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.headerRating}>★★★★★ 4.8 · 3,910 reviews</span>
          <a href="tel:08008881212" className={styles.headerPhone}>
            0800 888 1212
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroGlow} />
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>⚡ Whole-of-market · 25+ suppliers</div>
          <h1 className={styles.h1}>Stop overpaying for business energy.</h1>
          <p className={styles.lede}>
            Compare gas &amp; electricity across the whole market and cut your
            bills by up to 45%. We handle the switch end to end — you just pick
            the saving.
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
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNum}>60 sec</div>
              <div className={styles.statLabel}>to compare</div>
            </div>
          </div>
        </div>

        {/* COMPARE PANEL */}
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <div className={styles.panelTitle}>Compare &amp; save in 60 seconds</div>
            <div className={styles.panelSub}>
              Free · No obligation · Whole of market
            </div>
          </div>
          <div className={styles.panelBody}>
            {!done && (
              <div>
                <label className={styles.fieldLabel}>
                  What do you need to compare?
                </label>
                <div className={styles.fuelGrid}>
                  {FUELS.map((f) => {
                    const active = fuel === f.key;
                    return (
                      <button
                        key={f.key}
                        onClick={() => setFuel(f.key)}
                        className={`${styles.fuelBtn} ${
                          active ? styles.fuelBtnActive : ""
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                <label className={styles.sliderLabel}>
                  Current monthly spend
                  <span className={styles.sliderValue}>{fmtGBP(spend)}</span>
                </label>
                <input
                  type="range"
                  min={200}
                  max={8000}
                  step={100}
                  value={spend}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setSpend(Number(e.target.value))
                  }
                  className={styles.slider}
                />

                <div className={styles.savingBox}>
                  <div className={styles.savingLabel}>Estimated yearly saving</div>
                  <div className={styles.savingNum}>{fmtGBP(savingVal)}</div>
                </div>

                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Business name"
                  className={styles.input}
                />
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button onClick={() => setDone(true)} className={styles.submit}>
                  Show my quotes →
                </button>
                <p className={styles.disclaimer}>
                  We never cold-call relentlessly — one helpful follow-up, then
                  it&apos;s your call.
                </p>
              </div>
            )}

            {done && (
              <div className={styles.result}>
                <div className={styles.resultHead}>
                  <div className={styles.resultIcon}>✓</div>
                  <div className={styles.resultTitle}>
                    Quotes ready for {companyName}
                  </div>
                  <div className={styles.resultSub}>
                    Top matches for your usage — sent to your inbox
                  </div>
                </div>
                <div className={styles.quoteList}>
                  {quotes.map((q) => (
                    <div key={q.name} className={styles.quoteRow}>
                      <div className={styles.quoteLeft}>
                        <div
                          className={styles.quoteSwatch}
                          style={{ background: q.swatch }}
                        />
                        <span className={styles.quoteName}>{q.name}</span>
                      </div>
                      <div className={styles.quoteRight}>
                        <div className={styles.quotePrice}>{q.price}</div>
                        <div className={styles.quoteSave}>save {q.save}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* LOGOS */}
      <section className={styles.logos}>
        <p className={styles.logosKicker}>Comparing suppliers including</p>
        <div className={styles.logoRow}>
          {SUPPLIER_LOGOS.map((l) => (
            <div key={l} className={styles.logo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.how}>
        <h2 className={styles.h2}>Switching, without the admin headache</h2>
        <p className={styles.sectionSub}>
          We do the comparing, negotiating and paperwork. You keep the savings.
        </p>
        <div className={styles.steps}>
          {HOW_STEPS.map((s) => (
            <div key={s.n} className={styles.stepCard}>
              <div className={styles.stepNum}>{s.n}</div>
              <h3 className={styles.stepCardTitle}>{s.t}</h3>
              <p className={styles.stepCardText}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The straight answer</p>
          <h2 className={styles.answerH2}>
            How much can a business actually save by switching energy?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              Businesses that haven&apos;t switched in a few years typically cut
              bills by 20–45%
            </strong>
            , and the average SME we move saves around £1,900 a year. The longer
            you&apos;ve rolled over with the same supplier, the bigger the gap
            tends to be.
          </p>
          <p className={styles.answerP}>
            That&apos;s because business energy doesn&apos;t work like a home
            tariff — rates are quoted per business, contracts auto-renew onto
            expensive &quot;out-of-contract&quot; prices, and the best deals are
            brokered, not advertised. Comparing the whole market at renewal is
            the single highest-return hour most finance teams never get round to.
            We make it sixty seconds instead.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2 className={styles.faqH2}>Business energy questions</h2>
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
          <h2 className={styles.ctaTitle}>See your saving in 60 seconds.</h2>
          <p className={styles.ctaText}>
            Free, whole-of-market, and we handle the switch from start to finish.
          </p>
          <button onClick={scrollTop} className={styles.ctaBtn}>
            ⚡ Compare business energy
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Voltline is a business energy consultancy and is paid a commission by
          suppliers, included in your unit rate. Savings shown are illustrative
          estimates based on typical SME usage and current out-of-contract rates;
          actual savings depend on your consumption and contract. © 2026 Voltline
          Ltd.
        </p>
      </footer>
    </main>
  );
}
