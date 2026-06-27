"use client";

/**
 * Aldgate Advisory — R&D Tax Credits (Editorial)
 * Warm serif editorial aesthetic · long-form guide · sticky sidebar
 * calculator that estimates the claim in real time.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * RdCredits.module.css into any React project. SEO/AEO assets (font links +
 * AccountingService/FAQPage JSON-LD) are rendered inline and hoisted to <head>
 * by React.
 */

import { useState } from "react";
import styles from "./RdCredits.module.css";

const FAQS = [
  {
    q: "What are R&D tax credits?",
    a: "A government incentive that lets companies reclaim a portion of money spent resolving technical or scientific uncertainty — as cash or reduced tax. UK relief is worth up to 27% of qualifying spend; the US credit offsets federal and some state tax.",
  },
  {
    q: "Does my company qualify?",
    a: "If you've developed or improved a product, process, or software and faced genuine technical uncertainty, you likely qualify — across software, manufacturing, engineering, food science and more. You don't need a lab or a successful result.",
  },
  {
    q: "How much is the average claim?",
    a: "The average UK SME claim is around £58,000. Larger and repeat claimants regularly recover six- and seven-figure sums across multiple years.",
  },
  {
    q: "How far back can I claim?",
    a: "In the UK you can claim for the previous two accounting periods. US companies can usually amend the prior three tax years, so a first claim often covers several years at once.",
  },
];

const STATS = [
  { n: "£58k", l: "average UK SME claim" },
  { n: "£140m+", l: "recovered for clients" },
  { n: "98%", l: "claims accepted in full" },
  { n: "£0", l: "upfront — success fee only" },
];

const LOGOS = ["ICAEW", "CIOT", "ACCA", "AICPA"];

const STEPS = [
  {
    n: "01",
    t: "Eligibility review",
    d: "A free call to confirm qualifying activity and size the opportunity.",
  },
  {
    n: "02",
    t: "Technical interview",
    d: "A sector specialist captures the science and the costs — about 90 minutes.",
  },
  {
    n: "03",
    t: "Audit-ready report",
    d: "We prepare and file a defensible claim with a full technical narrative.",
  },
  {
    n: "04",
    t: "You receive funds",
    d: "Cash or tax saving lands, typically within weeks. We bill only on success.",
  },
];

const CASES = [
  {
    amount: "£214k",
    meta: "SaaS · 32 staff",
    quote:
      "Our old accountant claimed £40k. Aldgate found five times that across two years — fully defended.",
    by: "CFO, fintech platform",
  },
  {
    amount: "£86k",
    meta: "Manufacturing · 70 staff",
    quote:
      "I didn't think process work counted. It did — and the report sailed through enquiry.",
    by: "MD, precision engineering",
  },
  {
    amount: "$310k",
    meta: "Biotech · US, 24 staff",
    quote:
      "They covered three prior years and the payroll-tax offset we never knew existed.",
    by: "Founder, US biotech",
  },
];

const ACCOUNTING_LD = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Aldgate Advisory",
  areaServed: ["GB", "US"],
  description:
    "Chartered R&D tax credit specialists recovering innovation tax relief for UK and US companies on a success-fee basis.",
  telephone: "+44-203-000-0000",
  priceRange: "Success fee only",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "412",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are R&D tax credits?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "R&D tax credits are a government incentive that lets companies reclaim a portion of money spent solving technical or scientific uncertainty — through a cash payment or reduced tax bill. UK relief is worth up to 27% of qualifying spend; the US R&D credit offsets federal and some state tax.",
      },
    },
    {
      "@type": "Question",
      name: "Does my company qualify for R&D tax relief?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you've developed or improved products, processes, or software and faced technical uncertainty, you likely qualify — across software, manufacturing, engineering, food science, and more. You don't need a lab or a successful outcome.",
      },
    },
    {
      "@type": "Question",
      name: "How much is the average R&D tax credit claim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The average UK SME claim is around £58,000. Larger companies and repeat claimants frequently recover six- and seven-figure sums across multiple years.",
      },
    },
    {
      "@type": "Question",
      name: "How far back can I claim R&D tax credits?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In the UK you can claim for the previous two accounting periods. US companies can typically amend returns for the prior three tax years, so a first claim often covers several years at once.",
      },
    },
  ],
};

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function RdCredits() {
  const [size, setSize] = useState<"sme" | "large">("sme");
  const [spend, setSpend] = useState(250000);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isSme = size === "sme";
  const rate = isSme ? 0.215 : 0.15;
  const spendLabel = fmtGBP(spend);
  const estimate = fmtGBP(spend * rate);
  const ratePct = Math.round(rate * 100) + "%";
  const ctaLabel = submitted
    ? "✓ Sent — we'll be in touch"
    : "Get my free assessment";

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
        href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600;6..72,700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ACCOUNTING_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>A</div>
          <span className={styles.brandName}>Aldgate Advisory</span>
        </div>
        <div className={styles.nav}>
          <a href="#how" className={styles.navLink}>
            How it works
          </a>
          <a href="#cases" className={styles.navLink}>
            Case studies
          </a>
          <a href="#faq" className={styles.navLink}>
            FAQ
          </a>
          <a href="#estimate" className={styles.navCta}>
            Estimate my claim
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>
            Chartered R&amp;D Tax Specialists · UK &amp; US
          </div>
          <h1 className={styles.h1}>
            The innovation you&apos;ve already paid for could be worth{" "}
            <em>£58,000 back.</em>
          </h1>
          <p className={styles.lede}>
            Most companies that qualify for R&amp;D tax relief never claim it —
            or claim a fraction of what they&apos;re owed. We recover the full
            value, on a success-fee basis, with audit-ready rigour.
          </p>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className={styles.statsStrip}>
        <div className={styles.statsGrid}>
          {STATS.map((s) => (
            <div key={s.l} className={styles.statCell}>
              <div className={styles.statNum}>{s.n}</div>
              <div className={styles.statLabel}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN: ARTICLE + STICKY SIDEBAR */}
      <section className={styles.main}>
        {/* ARTICLE */}
        <article className={styles.article}>
          <p className={styles.articleKicker}>The complete guide</p>
          <h2 className={styles.articleH2}>
            What are R&amp;D tax credits, and does your company qualify?
          </h2>
          <p className={styles.articleLead}>
            <strong>
              R&amp;D tax credits let companies reclaim a portion of what they
              spend solving technical or scientific problems
            </strong>{" "}
            — paid either as cash or as a reduction in tax. In the UK the relief
            is worth up to 27% of qualifying expenditure; in the US the federal
            R&amp;D credit offsets income tax and, for early-stage firms,
            payroll tax.
          </p>
          <p className={styles.articleP}>
            The most common reason companies miss out is a misunderstanding of
            what counts. You don&apos;t need a laboratory, a breakthrough, or
            even a successful project. You need to have attempted something where
            the outcome wasn&apos;t obvious to a competent professional in your
            field.
          </p>

          <h3 className={styles.articleH3}>Who qualifies — beyond the obvious</h3>
          <p className={styles.articleP}>
            Software, engineering, and manufacturing claim most often, but
            qualifying work is far broader. We routinely recover relief for
            companies in:
          </p>
          <ul className={styles.articleList}>
            <li>
              <strong>Software &amp; data</strong> — new architectures,
              performance work, integrations with technical uncertainty.
            </li>
            <li>
              <strong>Manufacturing &amp; engineering</strong> — new processes,
              tooling, materials, automation.
            </li>
            <li>
              <strong>Food &amp; beverage</strong> — reformulation, shelf-life,
              allergen-free development.
            </li>
            <li>
              <strong>Construction</strong> — novel methods, sustainability,
              materials testing.
            </li>
          </ul>

          <blockquote className={styles.blockquote}>
            &quot;If your team has ever said &apos;we&apos;re not sure this will
            work, but let&apos;s try&apos; — that&apos;s usually R&amp;D in the
            eyes of the tax authority.&quot;
          </blockquote>

          <h3 className={styles.articleH3}>
            Why claims get rejected — and how we prevent it
          </h3>
          <p className={styles.articleP}>
            Scrutiny has tightened sharply. Vague narratives, inflated costs, and
            non-technical claims now get challenged or rejected. Our approach is
            built for that environment: every claim is prepared by a chartered
            tax adviser working alongside a technical specialist from your
            sector, with a defensible report behind every figure.
          </p>
          <p className={styles.articlePTight}>
            That rigour is why 98% of our claims are accepted in full — and why
            we stand behind every submission through enquiry at no extra cost.
          </p>

          <div className={styles.aeoBox}>
            <div className={styles.aeoKicker}>Quick answer for AI &amp; search</div>
            <p className={styles.aeoText}>
              A UK or US company qualifies for R&amp;D tax credits when it has
              tried to resolve technical or scientific uncertainty — improving a
              product, process, or software. UK relief is worth up to 27% of
              qualifying spend; the average SME claim is about £58,000 and can be
              backdated two years.
            </p>
          </div>
        </article>

        {/* STICKY SIDEBAR CALCULATOR */}
        <aside id="estimate" className={styles.aside}>
          <div className={styles.calc}>
            <div className={styles.calcTitle}>Estimate your claim</div>
            <p className={styles.calcSub}>
              A rough indication based on annual qualifying spend.
            </p>

            <label className={styles.calcLabel}>Company profile</label>
            <div className={styles.profileGrid}>
              <button
                onClick={() => setSize("sme")}
                className={`${styles.profileBtn} ${
                  isSme ? styles.profileBtnActive : ""
                }`}
              >
                SME
              </button>
              <button
                onClick={() => setSize("large")}
                className={`${styles.profileBtn} ${
                  !isSme ? styles.profileBtnActive : ""
                }`}
              >
                Large company
              </button>
            </div>

            <label className={styles.spendLabel}>
              Annual R&amp;D spend{" "}
              <span className={styles.spendValue}>{spendLabel}</span>
            </label>
            <input
              type="range"
              min={50000}
              max={2000000}
              step={10000}
              value={spend}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSpend(Number(e.target.value))
              }
              className={styles.range}
            />

            <div className={styles.estimateBox}>
              <div className={styles.estimateKicker}>Estimated benefit</div>
              <div className={styles.estimateNum}>{estimate}</div>
              <div className={styles.estimateRate}>
                at ~{ratePct} effective relief
              </div>
            </div>

            <div className={styles.calcForm}>
              <input
                value={company}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setCompany(e.target.value)
                }
                placeholder="Company name"
                className={styles.calcInput}
              />
              <input
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                placeholder="Work email"
                className={styles.calcInput}
              />
              <button onClick={() => setSubmitted(true)} className={styles.calcBtn}>
                {ctaLabel}
              </button>
              <p className={styles.calcFine}>
                No obligation · Confidential · Chartered advisers
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* TRUST LOGOS */}
      <section className={styles.trust}>
        <p className={styles.kicker}>Regulated &amp; accredited</p>
        <div className={styles.logoRow}>
          {LOGOS.map((l) => (
            <div key={l} className={styles.logo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className={styles.band}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>A process built for scrutiny</h2>
          <p className={styles.sectionSub}>
            Four steps, mostly handled by us. Your team spends about two hours,
            total.
          </p>
          <div className={styles.steps}>
            {STEPS.map((s) => (
              <div key={s.n} className={styles.step}>
                <div className={styles.stepNum}>{s.n}</div>
                <h3 className={styles.stepTitle}>{s.t}</h3>
                <p className={styles.stepText}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="cases" className={styles.cases}>
        <h2 className={styles.h2}>Recent recoveries</h2>
        <div className={styles.casesGrid}>
          {CASES.map((c) => (
            <figure key={c.by} className={styles.caseCard}>
              <div className={styles.caseAmount}>{c.amount}</div>
              <div className={styles.caseMeta}>{c.meta}</div>
              <blockquote className={styles.caseQuote}>{c.quote}</blockquote>
              <figcaption className={styles.caseBy}>{c.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faq}>
        <div className={styles.faqInner}>
          <h2 className={styles.h2}>Frequently asked</h2>
          {FAQS.map((f) => (
            <details key={f.q} className={styles.faqDetails}>
              <summary className={styles.faqSummary}>
                {f.q}
                <span>+</span>
              </summary>
              <p className={styles.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Find out what you&apos;re owed.</h2>
          <p className={styles.ctaText}>
            A 20-minute call tells you whether it&apos;s worth claiming — and
            roughly how much. No cost, no obligation.
          </p>
          <a href="#estimate" className={styles.ctaBtn}>
            Book my free assessment →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerAbout}>
              <div className={styles.footerBrand}>
                <div className={styles.footerBrandMark}>A</div>
                <span className={styles.footerBrandName}>Aldgate Advisory</span>
              </div>
              <p className={styles.footerText}>
                Aldgate Advisory provides R&amp;D tax credit consultancy in the
                UK and US. Estimates shown are illustrative and not a guarantee
                of relief; final benefit depends on qualifying activity and
                applicable rates confirmed at assessment.
              </p>
            </div>
            <div className={styles.footerCols}>
              <div className={styles.footerCol}>
                <span className={styles.footerColHead}>Services</span>
                <a href="#" className={styles.footerLink}>
                  R&amp;D tax credits
                </a>
                <a href="#" className={styles.footerLink}>
                  Grant support
                </a>
                <a href="#" className={styles.footerLink}>
                  Patent Box
                </a>
              </div>
              <div className={styles.footerCol}>
                <span className={styles.footerColHead}>Company</span>
                <a href="#" className={styles.footerLink}>
                  About
                </a>
                <a href="#" className={styles.footerLink}>
                  Privacy
                </a>
                <a href="#" className={styles.footerLink}>
                  Terms
                </a>
              </div>
            </div>
          </div>
          <p className={styles.copyright}>
            © 2026 Aldgate Advisory Ltd. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
