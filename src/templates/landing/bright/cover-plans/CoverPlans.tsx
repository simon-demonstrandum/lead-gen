"use client";

/**
 * Hearth — Boiler & Home Cover
 * Bright / friendly aesthetic · three pricing tiers · monthly/annual toggle
 * that updates prices · tier selection state · short checkout-style capture.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * CoverPlans.module.css into any React project. SEO/AEO assets (font links +
 * Service/FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./CoverPlans.module.css";

type PlanDef = {
  name: string;
  tagline: string;
  popular: boolean;
  features: string[];
};

const PLAN_DEFS: PlanDef[] = [
  {
    name: "Boiler Essential",
    tagline: "Peace of mind for your boiler and its controls.",
    popular: false,
    features: [
      "Boiler & controls repairs",
      "Annual boiler service",
      "24/7 Gas Safe engineers",
      "Unlimited callouts",
    ],
  },
  {
    name: "Heating Complete",
    tagline: "Your whole heating system and plumbing, covered.",
    popular: true,
    features: [
      "Everything in Essential",
      "Full central heating & radiators",
      "Plumbing & internal drains",
      "Priority emergency response",
    ],
  },
  {
    name: "Total Home",
    tagline: "Boiler, heating, plumbing and home electrics in one.",
    popular: false,
    features: [
      "Everything in Complete",
      "Home electrics & wiring",
      "Pest & security emergencies",
      "No-excess option included",
    ],
  },
];

const BASE = [6, 14, 21];

const FAQS = [
  {
    q: "What does boiler cover include?",
    a: "At minimum, repairs to your boiler and controls, an annual service, and 24/7 access to Gas Safe registered engineers. Higher tiers add full central heating, plumbing, drains and home electrics.",
  },
  {
    q: "How quickly will an engineer come out?",
    a: "Emergencies are prioritised with engineers available 24/7, 365 days a year. Most callouts are attended the same or next day depending on urgency and location.",
  },
  {
    q: "Is there an excess to pay?",
    a: "You can choose a plan with no excess, or lower your monthly price with a small fixed callout excess. Both options are shown clearly before you buy.",
  },
];

const TRUST = [
  { n: "24/7", l: "engineer callouts" },
  { n: "120k", l: "homes covered" },
  { n: "4.7★", l: "14,300 reviews" },
  { n: "Gas Safe", l: "registered engineers" },
];

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Boiler and home emergency cover",
  provider: {
    "@type": "Organization",
    name: "Hearth Home Cover",
    telephone: "+44-800-777-9000",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "14300",
    },
  },
  areaServed: "GB",
  offers: [
    {
      "@type": "Offer",
      name: "Boiler Essential",
      price: "6.00",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      name: "Heating Complete",
      price: "14.00",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      name: "Total Home",
      price: "21.00",
      priceCurrency: "GBP",
    },
  ],
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does boiler cover include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Boiler cover typically includes repairs to your boiler and controls, an annual service, and access to 24/7 Gas Safe registered engineers. Higher tiers add full central heating, plumbing, drains and home electrics.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly will an engineer come out?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Emergencies are prioritised with engineers available 24/7, 365 days a year. Most callouts are attended the same or next day depending on urgency and location.",
      },
    },
    {
      "@type": "Question",
      name: "Is there an excess to pay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can choose a plan with no excess, or reduce your monthly price by opting for a small fixed callout excess. Both options are shown before you buy.",
      },
    },
  ],
};

export default function CoverPlans() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [selected, setSelected] = useState(1);
  const [name, setName] = useState("");
  const [postcode, setPostcode] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const annual = billing === "annual";
  const unit = annual ? "yr" : "mo";
  const price = (m: number) =>
    annual ? "£" + Math.round(m * 12 * 0.85) : "£" + m;

  const firstName = (name || "").trim().split(/\s+/)[0] || "there";
  const selectedName = PLAN_DEFS[selected].name;
  const selectedPrice = price(BASE[selected]);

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
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Figtree:wght@400;500;600;700;800&display=swap"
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
          <div className={styles.brandMark}>H</div>
          <span className={styles.brandName}>Hearth</span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.trustpilot}>Trustpilot 4.7</span>
          <a href="#plans" className={styles.headerCta}>
            See plans
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          🛠 24/7 Gas Safe engineers · 120,000 homes covered
        </div>
        <h1 className={styles.h1}>
          When the heating fails,
          <br />
          we&apos;re already on the way.
        </h1>
        <p className={styles.lede}>
          Boiler &amp; home emergency cover from just £6 a month. Unlimited
          callouts, no nasty surprises, cancel anytime.
        </p>
      </section>

      {/* PLAN TOGGLE + CARDS */}
      <section id="plans" className={styles.plans}>
        <div className={styles.toggleWrap}>
          <div className={styles.toggle}>
            <button
              onClick={() => setBilling("monthly")}
              className={`${styles.toggleBtn} ${
                !annual ? styles.toggleBtnActive : ""
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("annual")}
              className={`${styles.toggleBtn} ${
                annual ? styles.toggleBtnActive : ""
              }`}
            >
              Annual · save 15%
            </button>
          </div>
        </div>

        <div className={styles.planGrid}>
          {PLAN_DEFS.map((p, i) => (
            <div
              key={p.name}
              className={`${styles.planCard} ${
                p.popular ? styles.planCardPopular : ""
              }`}
            >
              {p.popular && <div className={styles.popularBadge}>Most popular</div>}
              <div className={styles.planName}>{p.name}</div>
              <p className={styles.planTagline}>{p.tagline}</p>
              <div className={styles.priceRow}>
                <span className={styles.price}>{price(BASE[i])}</span>
                <span className={styles.priceUnit}>/{unit}</span>
              </div>
              <div className={styles.subprice}>
                {annual ? "billed yearly" : "billed monthly · cancel anytime"}
              </div>
              <button
                onClick={() => setSelected(i)}
                className={`${styles.planBtn} ${
                  p.popular ? styles.planBtnPopular : ""
                }`}
              >
                {selected === i ? "✓ Selected" : "Choose plan"}
              </button>
              <div className={styles.features}>
                {p.features.map((ft) => (
                  <div key={ft} className={styles.feature}>
                    <span className={styles.featureTick}>✓</span>
                    <span>{ft}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className={styles.plansNote}>
          No excess options available · 14-day cooling-off period · Cancel anytime
          after 12 months
        </p>
      </section>

      {/* SELECTED PLAN FORM */}
      <section className={styles.formSection}>
        <div className={styles.formCard}>
          {!done ? (
            <div>
              <div className={styles.formTitle}>Get covered in 3 minutes</div>
              <p className={styles.formSub}>
                Selected plan: <strong>{selectedName}</strong> — change above
                anytime.
              </p>
              <div className={styles.formRow}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className={styles.formInput}
                />
                <input
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="Postcode"
                  className={styles.formInput}
                />
              </div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className={`${styles.formInput} ${styles.formInputFull}`}
              />
              <button onClick={() => setDone(true)} className={styles.submitBtn}>
                Start my cover — {selectedPrice}/{unit}
              </button>
              <p className={styles.formNote}>
                No upfront fee · Secure checkout · Cancel anytime
              </p>
            </div>
          ) : (
            <div className={styles.doneWrap}>
              <div className={styles.doneIcon}>✓</div>
              <div className={styles.formTitle}>
                Welcome aboard, {firstName}!
              </div>
              <p className={styles.doneText}>
                Your <strong>{selectedName}</strong> cover is ready to activate.
                Check your inbox to confirm and you&apos;re protected from today.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className={styles.trustSection}>
        <div className={styles.trustGrid}>
          {TRUST.map((t) => (
            <div key={t.l} className={styles.trustCard}>
              <div className={styles.trustNum}>{t.n}</div>
              <div className={styles.trustLabel}>{t.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>In short</p>
          <h2 className={styles.answerH2}>
            What does boiler cover actually include?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              At minimum, boiler cover pays for repairs to your boiler and
              controls, an annual service, and 24/7 access to Gas Safe registered
              engineers.
            </strong>{" "}
            Mid and top tiers extend that to your full central heating, plumbing,
            drains, and home electrics.
          </p>
          <p className={styles.answerP}>
            The right level depends on your boiler&apos;s age and your appetite
            for risk. A newer boiler may only need essential cover; an older
            system, or a home where a breakdown would be a real disruption, is
            better served by a complete plan. Every Hearth plan includes
            unlimited callouts, so a bad winter never means a bad bill.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2 className={styles.faqH2}>Common questions</h2>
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
          Hearth Home Cover is a trading name of Hearth Services Ltd. Prices shown
          are illustrative monthly amounts; the exact premium depends on your
          property, boiler and chosen excess, confirmed before purchase. Cover is
          subject to terms, exclusions and a 14-day cooling-off period. © 2026
          Hearth Services Ltd.
        </p>
      </footer>
    </main>
  );
}
