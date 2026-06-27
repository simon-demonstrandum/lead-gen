"use client";

/**
 * Untangle — Debt Help (Debt Calculator)
 * Bold gradient · supportive / judgement-free tone · the hero IS a live
 * debt-write-off calculator (slider + name/email → estimate).
 *
 * Self-contained lead-capture lander. Copy this file together with
 * DebtCalculator.module.css into any React project. SEO/AEO assets (font links +
 * FinancialService/FAQPage JSON-LD) are rendered inline and hoisted to <head> by
 * React.
 */

import { useState } from "react";
import styles from "./DebtCalculator.module.css";

const FAQS = [
  {
    q: "How much debt can be written off?",
    a: "Through a government-backed IVA, eligible people can write off up to 81% of unsecured debt, with the rest consolidated into one affordable monthly payment over a fixed term, after which qualifying debt is cleared.",
  },
  {
    q: "Will a debt solution affect my credit?",
    a: "Formal solutions are recorded on your credit file for around six years. For many people already missing payments, though, the structured path to recovery is faster than continuing to struggle.",
  },
  {
    q: "Is the advice really free?",
    a: "Yes — initial debt advice is free and confidential. Free help is also available from charities such as StepChange and National Debtline, and we'll point you there if it suits you better.",
  },
];

const FINANCIAL_LD = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Untangle Debt Solutions",
  areaServed: "GB",
  priceRange: "Free advice",
  telephone: "+44-800-222-3333",
  description:
    "FCA-regulated debt advice and government-backed debt solutions including IVAs and Debt Management Plans.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "3260",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much debt can be written off?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Through a government-backed IVA, eligible people can write off up to 81% of unsecured debt, with the remainder consolidated into one affordable monthly payment over a set term, after which qualifying debt is cleared.",
      },
    },
    {
      "@type": "Question",
      name: "Will a debt solution affect my credit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Formal solutions are recorded on your credit file and can affect it for around six years, but for many people already missing payments the long-term path to recovery is faster than continuing to struggle.",
      },
    },
    {
      "@type": "Question",
      name: "Is the advice really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Initial debt advice is free and confidential. Free help is also available from charities such as StepChange and National Debtline.",
      },
    },
  ],
};

const STEPS = [
  {
    n: "1",
    t: "Tell us your situation",
    d: "A quick, judgement-free chat about what you owe and what you can realistically afford.",
  },
  {
    n: "2",
    t: "Get matched to a solution",
    d: "We explain every option — IVA, DMP and others — in plain English, with the pros and cons.",
  },
  {
    n: "3",
    t: "Start fresh",
    d: "One affordable payment, frozen interest, and protection from creditor contact.",
  },
];

const TESTIMONIALS = [
  {
    t: "I'd been ignoring letters for months. One call and I finally felt like I could breathe again.",
    n: "Leanne",
    p: "Glasgow",
  },
  {
    t: "They never made me feel ashamed. One payment now, and the interest is frozen. Life-changing.",
    n: "Tom",
    p: "Liverpool",
  },
  {
    t: "Wrote off more than I dared hope. I wish I'd asked for help two years sooner.",
    n: "Aisha",
    p: "Leicester",
  },
];

const LOGOS = ["FCA", "Trustpilot", "DEMSA", "Money Helper"];

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function DebtCalculator() {
  const [debt, setDebt] = useState(18000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const writeoffVal = debt * 0.62;
  const remaining = debt - writeoffVal;
  const monthlyVal = Math.max(80, remaining / 60);
  const pct = ((debt - 6000) / (50000 - 6000)) * 100;
  const fillPct = pct.toFixed(1) + "%";

  const debtLabel = fmtGBP(debt);
  const writeoff = fmtGBP(writeoffVal);
  const monthly = fmtGBP(monthlyVal);
  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

  const onDebt = (e: React.ChangeEvent<HTMLInputElement>) =>
    setDebt(Number(e.target.value));
  const submit = () => setDone(true);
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
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FINANCIAL_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HERO with gradient mesh + calculator */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroMesh} />

        <header className={styles.header}>
          <div className={styles.brand}>
            <div className={styles.brandMark} />
            <span className={styles.brandName}>Untangle</span>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.headerTag}>
              FCA-regulated · 100% confidential
            </span>
            <a href="tel:08002223333" className={styles.headerPhone}>
              0800 222 3333
            </a>
          </div>
        </header>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              💚 You&apos;re not alone — 3,260 people helped this year
            </div>
            <h1 className={styles.h1}>
              Write off up to <span className={styles.h1Accent}>81%</span> of
              your debt
            </h1>
            <p className={styles.lede}>
              If you owe £6,000 or more, a government-backed plan could cut it to
              one affordable monthly payment. See your estimate — free,
              confidential, no judgement.
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statNum}>1 payment</div>
                <div className={styles.statLabel}>instead of many</div>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <div className={styles.statNum}>Frozen</div>
                <div className={styles.statLabel}>interest &amp; charges</div>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <div className={styles.statNum}>Protected</div>
                <div className={styles.statLabel}>from creditors</div>
              </div>
            </div>
          </div>

          {/* CALCULATOR CARD */}
          <div className={styles.card}>
            {!done && (
              <div>
                <div className={styles.cardTitle}>Free debt calculator</div>
                <p className={styles.cardSub}>
                  Move the slider to see an illustrative estimate.
                </p>

                <div className={styles.sliderHead}>
                  <span className={styles.sliderLabel}>
                    Total unsecured debt
                  </span>
                  <span className={styles.sliderValue}>{debtLabel}</span>
                </div>
                <input
                  type="range"
                  className={styles.range}
                  min={6000}
                  max={50000}
                  step={500}
                  value={debt}
                  onChange={onDebt}
                  style={{
                    background: `linear-gradient(90deg,#34D399 ${fillPct},#E3E7F0 ${fillPct})`,
                  }}
                />

                <div className={styles.resultGrid}>
                  <div className={`${styles.result} ${styles.resultGreen}`}>
                    <div className={styles.resultLabelGreen}>Could write off</div>
                    <div className={styles.resultNumGreen}>{writeoff}</div>
                  </div>
                  <div className={`${styles.result} ${styles.resultGrey}`}>
                    <div className={styles.resultLabelGrey}>From</div>
                    <div className={styles.resultNumBlue}>
                      {monthly}
                      <span className={styles.resultUnit}>/mo</span>
                    </div>
                  </div>
                </div>

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First name"
                  className={styles.input}
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button onClick={submit} className={styles.btnPrimary}>
                  See if I qualify →
                </button>
                <p className={styles.reassure}>
                  Confidential · No impact to check · Free advice
                </p>
              </div>
            )}
            {done && (
              <div className={styles.doneWrap}>
                <div className={styles.doneIcon}>💚</div>
                <div className={styles.doneTitle}>
                  There&apos;s a way forward, {firstName}.
                </div>
                <p className={styles.doneText}>
                  A friendly, FCA-regulated advisor will talk you through your
                  options — no pressure, no judgement.
                </p>
                <div className={styles.doneEstimate}>
                  <div className={styles.doneEstimateLabel}>
                    Estimated potential write-off
                  </div>
                  <div className={styles.doneEstimateNum}>{writeoff}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* LOGOS */}
      <section className={styles.logosSection}>
        <p className={styles.logosKicker}>Regulated &amp; recommended</p>
        <div className={styles.logoRow}>
          {LOGOS.map((l) => (
            <div key={l} className={styles.logo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.how}>
        <h2 className={styles.h2}>A calmer path, in three steps</h2>
        <p className={styles.sectionSub}>
          No forms to wrestle with alone. We do the heavy lifting and keep it
          confidential throughout.
        </p>
        <div className={styles.steps}>
          {STEPS.map((s) => (
            <div key={s.n} className={styles.stepCard}>
              <div className={styles.stepNum}>{s.n}</div>
              <h3 className={styles.stepTitle}>{s.t}</h3>
              <p className={styles.stepText}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER BLOCK */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The honest answer</p>
          <h2 className={styles.answerH2}>
            How much debt can you really write off?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              Through a government-backed IVA, eligible people can write off up to
              81% of unsecured debt.
            </strong>{" "}
            The rest is consolidated into one affordable monthly payment over a
            fixed term — usually five years — after which qualifying debt is
            legally cleared.
          </p>
          <p className={styles.answerP}>
            It isn&apos;t right for everyone. A formal solution affects your
            credit file for around six years, and not all debts qualify. But if
            you&apos;re already missing payments, the structured path often gets
            you to recovery faster than struggling on — and it stops the calls,
            letters and mounting interest in the meantime.
          </p>
          <p className={styles.answerPLast}>
            Free, impartial advice is also available from charities like
            StepChange and National Debtline. We&apos;ll always tell you honestly
            if a free route suits you better.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={styles.testimonials}>
        <h2 className={styles.h2}>Real relief, real people</h2>
        <div className={styles.quoteGrid}>
          {TESTIMONIALS.map((q) => (
            <figure key={q.n} className={styles.quote}>
              <div className={styles.quoteStars}>★★★★★</div>
              <blockquote className={styles.quoteText}>
                &quot;{q.t}&quot;
              </blockquote>
              <figcaption className={styles.quoteFoot}>
                <strong className={styles.quoteName}>{q.n}</strong> · {q.p}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <div className={styles.faqInner}>
          <h2 className={styles.h2}>Your questions, answered kindly</h2>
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

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaBox}>
          <h2 className={styles.ctaTitle}>Take the first step today.</h2>
          <p className={styles.ctaText}>
            Free, confidential, and entirely without judgement.
          </p>
          <button onClick={scrollTop} className={styles.ctaBtn}>
            Check what I could write off →
          </button>
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Untangle is a trading name of Untangle Financial Ltd, authorised and
          regulated by the Financial Conduct Authority. Write-off figures are
          illustrative maximums and depend on individual circumstances and
          creditor agreement. Fees may apply to some solutions and will be
          explained before you commit. Free debt advice is available from
          MoneyHelper, StepChange and National Debtline. © 2026 Untangle
          Financial Ltd.
        </p>
      </footer>
    </main>
  );
}
