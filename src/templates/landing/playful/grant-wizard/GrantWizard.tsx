"use client";

/**
 * WarmGrant — Energy Grants (playful / vibrant)
 * The whole page is a five-step conversational eligibility wizard with
 * animated step transitions, plus AEO trust content and an FAQ.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * GrantWizard.module.css into any React project. SEO/AEO assets (font links +
 * GovernmentService/FAQPage JSON-LD) are rendered inline and hoisted to <head>
 * by React 19.
 */

import { useState } from "react";
import styles from "./GrantWizard.module.css";

const FAQS = [
  {
    q: "Who qualifies for a free boiler or heat pump grant?",
    a: "UK homeowners and private tenants on qualifying benefits, or in homes with a low energy rating, can access up to £7,500 toward a heat pump under schemes like ECO4 and the Boiler Upgrade Scheme. US homeowners can claim heat-pump rebates plus a 30% federal tax credit.",
  },
  {
    q: "How much does a grant cover?",
    a: "Typically between £1,500 and £7,500 of the installation cost depending on your scheme, property and current heating. Many eligible households pay nothing at all.",
  },
  {
    q: "Does checking cost anything?",
    a: "No. The eligibility check is completely free, takes about 60 seconds, and there's no obligation to go ahead.",
  },
];

const GOV_SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "GovernmentService",
  name: "Home Energy Grant Eligibility Check",
  serviceType: "Boiler and heat pump grant eligibility",
  areaServed: ["GB", "US"],
  provider: { "@type": "Organization", name: "WarmGrant" },
  audience: {
    "@type": "Audience",
    audienceType: "Homeowners and private tenants",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who qualifies for a free boiler or heat pump grant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UK homeowners and private tenants on qualifying benefits, or in homes with a low energy rating, can access grants of up to £7,500 toward a heat pump under schemes like ECO4 and the Boiler Upgrade Scheme. US homeowners can claim heat pump rebates and a 30% federal tax credit.",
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
        text: "No. The eligibility check is completely free, takes about 60 seconds, and carries no obligation to proceed.",
      },
    },
  ],
};

const HEAT_OPTIONS: { label: string; value: string }[] = [
  { label: "Gas boiler", value: "gas" },
  { label: "Electric", value: "elec" },
  { label: "Oil / LPG", value: "oil" },
  { label: "Other", value: "other" },
];

const TRUST_STATS: { num: string; label: string }[] = [
  { num: "£7,500", label: "max grant value" },
  { num: "60s", label: "to check eligibility" },
  { num: "9,400", label: "homes helped" },
];

export default function GrantWizard() {
  const [step, setStep] = useState(0);
  const [, setOwn] = useState("");
  const [heat, setHeat] = useState("");
  const [ben, setBen] = useState("");
  const [postcode, setPostcode] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  const pickOwn = (v: string) => () => {
    setOwn(v);
    next();
  };
  const pickHeat = (v: string) => () => {
    setHeat(v);
    next();
  };
  const pickBen = (v: string) => () => {
    setBen(v);
    next();
  };
  const submit = () => setStep(5);
  const restart = () => {
    setStep(0);
    setOwn("");
    setHeat("");
    setBen("");
    setPostcode("");
    setName("");
    setEmail("");
    setPhone("");
  };

  const firstName = (name || "").trim().split(/\s+/)[0] || "there";
  const grant = ben === "yes" ? "£7,500" : heat === "gas" ? "£5,000" : "£6,000";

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
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(GOV_SERVICE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* DECOR */}
      <div aria-hidden="true" className={styles.decor}>
        <div className={styles.decorGlowOrange} />
        <div className={styles.decorGlowPurple} />
        <div className={styles.decorShapeSquare} />
        <div className={styles.decorShapeDot} />
      </div>

      {/* TOP */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>W</div>
          <span className={styles.brandName}>WarmGrant</span>
        </div>
        <div className={styles.rating}>
          <span className={styles.ratingStars}>★★★★★</span> 4.9 · 9,400 homes
          helped
        </div>
      </header>

      {/* WIZARD HERO */}
      <section className={styles.hero}>
        <h1 className={styles.h1}>
          Get up to <span className={styles.h1Accent}>£7,500</span> toward a
          warmer home
        </h1>
        <p className={styles.lede}>
          Government-backed grants for boilers &amp; heat pumps. Answer 5 quick
          questions to see what your home qualifies for.
        </p>

        <div className={styles.card}>
          {/* progress */}
          <div className={styles.progress}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={styles.dot}
                style={{
                  background:
                    i <= Math.min(step, 4) ? "#F26B3A" : "#F1E2D2",
                }}
              />
            ))}
          </div>

          {step === 0 && (
            <div className={styles.stepWrap}>
              <div className={styles.qLabel}>QUESTION 1 OF 5</div>
              <h2 className={styles.qTitle}>Do you own your home?</h2>
              <div className={styles.optionGrid}>
                <button
                  onClick={pickOwn("yes")}
                  className={`${styles.option} ${styles.optionRow}`}
                >
                  Yes, I own it<span className={styles.optionArrow}>→</span>
                </button>
                <button
                  onClick={pickOwn("tenant")}
                  className={`${styles.option} ${styles.optionRow}`}
                >
                  I rent privately<span className={styles.optionArrow}>→</span>
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className={styles.stepWrap}>
              <div className={styles.qLabel}>QUESTION 2 OF 5</div>
              <h2 className={styles.qTitle}>How is your home heated now?</h2>
              <div className={styles.optionGrid2}>
                {HEAT_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    onClick={pickHeat(o.value)}
                    className={`${styles.option} ${styles.optionCenter}`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <button onClick={back} className={styles.back}>
                ← Back
              </button>
            </div>
          )}

          {step === 2 && (
            <div className={styles.stepWrap}>
              <div className={styles.qLabel}>QUESTION 3 OF 5</div>
              <h2 className={`${styles.qTitle} ${styles.qTitleTight}`}>
                Does anyone in your home receive benefits?
              </h2>
              <p className={styles.qSub}>
                This can unlock fully-funded grants — but you may still qualify
                without.
              </p>
              <div className={styles.optionGrid}>
                <button
                  onClick={pickBen("yes")}
                  className={`${styles.option} ${styles.optionLeft}`}
                >
                  Yes
                </button>
                <button
                  onClick={pickBen("no")}
                  className={`${styles.option} ${styles.optionLeft}`}
                >
                  No / not sure
                </button>
              </div>
              <button onClick={back} className={styles.back}>
                ← Back
              </button>
            </div>
          )}

          {step === 3 && (
            <div className={styles.stepWrap}>
              <div className={styles.qLabel}>QUESTION 4 OF 5</div>
              <h2 className={styles.qTitle}>Where&apos;s your home?</h2>
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="Postcode or ZIP"
                className={styles.input}
              />
              <button onClick={next} className={styles.btnPrimary}>
                Continue →
              </button>
              <button onClick={back} className={styles.back}>
                ← Back
              </button>
            </div>
          )}

          {step === 4 && (
            <div className={styles.stepWrap}>
              <div className={styles.qLabel}>QUESTION 5 OF 5</div>
              <h2 className={styles.qTitle}>Where do we send your result?</h2>
              <div className={styles.inputStack}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First name"
                  className={styles.inputStacked}
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className={styles.inputStacked}
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone"
                  className={styles.inputStacked}
                />
              </div>
              <button
                onClick={submit}
                className={`${styles.btnPrimary} ${styles.btnPrimaryGap}`}
              >
                See what I qualify for
              </button>
              <button onClick={back} className={styles.back}>
                ← Back
              </button>
            </div>
          )}

          {step === 5 && (
            <div className={styles.done}>
              <div className={styles.doneIcon}>🎉</div>
              <h2 className={styles.doneTitle}>Great news, {firstName}!</h2>
              <p className={styles.doneLead}>
                Based on your answers, your home could qualify for a grant worth
                up to
              </p>
              <div className={styles.doneGrant}>{grant}</div>
              <p className={styles.doneNote}>
                A grant advisor will confirm your options shortly. No
                obligation, ever.
              </p>
              <button onClick={restart} className={styles.restart}>
                Start again
              </button>
            </div>
          )}
        </div>

        <div className={styles.assurances}>
          <span>🔒 Free &amp; confidential</span>
          <span>·</span>
          <span>⏱ Takes 60 seconds</span>
          <span>·</span>
          <span>✓ No obligation</span>
        </div>
      </section>

      {/* TRUST + SEO CONTENT */}
      <section className={styles.trust}>
        <div className={styles.trustInner}>
          <p className={styles.trustKicker}>The quick answer</p>
          <h2 className={styles.trustH2}>
            Who actually qualifies for a free boiler or heat pump grant?
          </h2>
          <p className={styles.trustLead}>
            <strong>
              If you own or privately rent your home and you&apos;re on
              qualifying benefits — or your home has a low energy rating — you
              can usually access a grant of up to £7,500.
            </strong>{" "}
            Many households on schemes like ECO4 and the Boiler Upgrade Scheme
            pay nothing at all.
          </p>
          <p className={styles.trustP}>
            Eligibility depends on your property, current heating, and
            circumstances — which is exactly why a 60-second check beats
            guessing. US homeowners can stack heat-pump rebates with the 30%
            federal tax credit for similar savings. We match your answers to
            every scheme you&apos;re entitled to and only flag the ones
            you&apos;ll actually get.
          </p>
          <div className={styles.trustStats}>
            {TRUST_STATS.map((s) => (
              <div key={s.label} className={styles.trustStat}>
                <div className={styles.trustStatNum}>{s.num}</div>
                <div className={styles.trustStatLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faq}>
        <div className={styles.faqInner}>
          <h2 className={styles.faqH2}>Grant questions, answered</h2>
          {FAQS.map((f) => (
            <details key={f.q} className={styles.faqDetails}>
              <summary className={styles.faqSummary}>
                {f.q}
                <span className={styles.faqPlus}>+</span>
              </summary>
              <p className={styles.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          WarmGrant helps households identify and access government-backed energy
          grants. Grant values are maximums and depend on scheme rules, property
          and eligibility confirmed at assessment. Checking is free and carries
          no obligation. © 2026 WarmGrant.
        </p>
      </footer>
    </main>
  );
}
