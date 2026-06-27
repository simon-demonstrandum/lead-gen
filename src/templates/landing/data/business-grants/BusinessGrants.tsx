"use client";

/**
 * Granthold — Business Funding
 * Confident data/intelligence aesthetic · animated "funding scan" that reveals a
 * matched-scheme shortlist + value before capturing the lead · live funding feed.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * BusinessGrants.module.css into any React project. SEO/AEO assets (font links +
 * FinancialService/FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useEffect, useRef, useState } from "react";
import styles from "./BusinessGrants.module.css";

type Phase = "form" | "scanning" | "results" | "done";

const SIZES = ["1–10", "11–50", "51–250", "250+"] as const;

const SECTOR_BOOST: Record<string, number> = {
  "Life sciences & healthtech": 1.6,
  "Clean energy & climate": 1.5,
  "Software & technology": 1.3,
  "Manufacturing & engineering": 1.2,
};

const SECTOR_OPTIONS = [
  "Software & technology",
  "Manufacturing & engineering",
  "Life sciences & healthtech",
  "Clean energy & climate",
  "Food & agritech",
  "Creative & media",
  "Other",
];

const REGION_OPTIONS = ["United Kingdom", "United States", "European Union"];

const FEED = [
  {
    name: "Smart Grants — innovation R&D",
    sector: "Cross-sector",
    amount: "Up to £500k",
    closes: "CLOSES 14D",
  },
  {
    name: "Clean Growth Accelerator",
    sector: "Climate",
    amount: "£50k–£2m",
    closes: "CLOSES 21D",
  },
  {
    name: "Federal SBIR Phase I",
    sector: "Deep tech",
    amount: "$50k–$314k",
    closes: "ROLLING",
  },
  {
    name: "Made Smarter — adoption",
    sector: "Manufacturing",
    amount: "Up to £20k",
    closes: "CLOSES 9D",
  },
  {
    name: "Horizon Europe — EIC",
    sector: "Scale-up",
    amount: "€0.5m–€17.5m",
    closes: "CLOSES 33D",
  },
];

const FAQS = [
  {
    q: "What is non-dilutive funding?",
    a: "Money your business receives without giving up equity or ownership — government grants, R&D tax credits, innovation loans and match-funded schemes. Unlike investment, you keep full control of your company.",
  },
  {
    q: "How do you find grants I qualify for?",
    a: "Our engine scans 6,000+ live schemes across the UK, US and EU against your sector, size, location and activities, then shortlists the ones you're genuinely eligible for. The scan is free and takes about 90 seconds.",
  },
  {
    q: "How much funding can a business get?",
    a: "It varies by scheme and sector, but the average shortlist we surface is worth around £124,000 in combined grants and credits. Innovation-led companies frequently access six- and seven-figure totals across multiple programmes.",
  },
  {
    q: "What does Granthold charge?",
    a: "The funding scan and shortlist are free. If you choose our managed application service, we work on a success-fee basis — you only pay a pre-agreed percentage of funding actually secured.",
  },
];

const FINANCIAL_SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Granthold",
  areaServed: ["GB", "US", "EU"],
  priceRange: "Success fee only",
  telephone: "+44-203-555-0100",
  description:
    "Non-dilutive business funding intelligence — matching companies to government grants, R&D tax credits and innovation funding without equity.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "680",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is non-dilutive funding?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Non-dilutive funding is money your business receives without giving up equity or ownership — including government grants, R&D tax credits, innovation loans and match-funded schemes. Unlike investment, you keep full control of your company.",
      },
    },
    {
      "@type": "Question",
      name: "How do I find grants my business qualifies for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our matching engine scans over 6,000 live grant and funding schemes across the UK, US and EU against your sector, size, location and activities, then shortlists the ones you're genuinely eligible for. The scan is free and takes about 90 seconds.",
      },
    },
    {
      "@type": "Question",
      name: "How much funding can a business get?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It varies widely by scheme and sector, but the average shortlist we surface is worth around £124,000 in combined grants and credits. Innovation-led companies frequently access six- and seven-figure totals across multiple programmes.",
      },
    },
    {
      "@type": "Question",
      name: "What does Granthold charge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The funding scan and shortlist are free. If you choose our managed application service, we work on a success-fee basis — you only pay a pre-agreed percentage of funding actually secured.",
      },
    },
  ],
};

export default function BusinessGrants() {
  const [phase, setPhase] = useState<Phase>("form");
  const [sector, setSector] = useState("");
  const [size, setSize] = useState("");
  const [region, setRegion] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  // deterministic-ish match figures from inputs
  const base = 90000 * (SECTOR_BOOST[sector] || 1);
  const matchCount =
    7 + (sector ? 5 : 0) + (size === "51–250" || size === "250+" ? 4 : 2);
  const matchValue = "£" + Math.round(base / 1000) + "k";

  const runScan = () => {
    setPhase("scanning");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setPhase("results"), 1900);
  };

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
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap"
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
          <div className={styles.brandMark}>
            <span />
          </div>
          <span className={styles.brandName}>Granthold</span>
        </div>
        <nav className={styles.nav}>
          <a href="#how" className={styles.navLink}>
            How it works
          </a>
          <a href="#feed" className={styles.navLink}>
            Live funding
          </a>
          <a href="#faq" className={styles.navLink}>
            FAQ
          </a>
          <a href="#scan" className={styles.navCta}>
            Run free scan
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <span />
            6,142 LIVE SCHEMES TRACKED
          </div>
          <h1 className={styles.h1}>
            Funding for your business.
            <br />
            <span>Without giving up a share of it.</span>
          </h1>
          <p className={styles.lede}>
            Grants, R&amp;D credits and innovation funding are sitting unclaimed
            because they&apos;re a maze to find. Our engine scans thousands of
            live schemes and shows you exactly what you qualify for — in 90
            seconds, free.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.statNum}>£124k</div>
              <div className={styles.statLabel}>average match value</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNum}>90 sec</div>
              <div className={styles.statLabel}>to your shortlist</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNum}>0%</div>
              <div className={styles.statLabel}>equity given up</div>
            </div>
          </div>
        </div>

        {/* SCAN PANEL */}
        <div id="scan" className={styles.scan}>
          <div className={styles.scanBar}>
            <span className={styles.scanDot} />
            funding-scan.exe
          </div>
          <div className={styles.scanBody}>
            {phase === "form" && (
              <div>
                <div className={styles.scanTitle}>Run your free funding scan</div>
                <p className={styles.scanSub}>
                  3 inputs · no signup · instant shortlist
                </p>

                <label className={styles.label}>SECTOR</label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className={styles.select}
                >
                  <option value="">Select your sector…</option>
                  {SECTOR_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>

                <label className={styles.label}>TEAM SIZE</label>
                <div className={styles.sizeGrid}>
                  {SIZES.map((label) => (
                    <button
                      key={label}
                      onClick={() => setSize(label)}
                      className={`${styles.sizeBtn} ${
                        size === label ? styles.sizeBtnActive : ""
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <label className={styles.label}>REGION</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className={`${styles.select} ${styles.selectLast}`}
                >
                  <option value="">Select region…</option>
                  {REGION_OPTIONS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>

                <button onClick={runScan} className={styles.scanCta}>
                  ⚡ Scan for my funding →
                </button>
              </div>
            )}

            {phase === "scanning" && (
              <div className={styles.scanning}>
                <div className={styles.terminal}>
                  <div className={styles.scanLine} />
                  <div className={styles.terminalText}>
                    <div>&gt; matching sector profile…</div>
                    <div>&gt; querying 6,142 live schemes…</div>
                    <div>&gt; filtering by eligibility…</div>
                    <div className={styles.terminalActive}>
                      &gt; compiling shortlist ▮
                    </div>
                  </div>
                </div>
                <div className={styles.scanningLabel}>Scanning…</div>
              </div>
            )}

            {phase === "results" && (
              <div className={styles.results}>
                <div className={styles.resultsHead}>
                  <div className={styles.resultsKicker}>SCAN COMPLETE</div>
                  <div className={styles.resultsTitle}>
                    We found{" "}
                    <span className={styles.resultsCount}>
                      {matchCount} schemes
                    </span>{" "}
                    you may qualify for
                  </div>
                  <div className={styles.resultsWorth}>worth an estimated</div>
                  <div className={styles.resultsValue}>{matchValue}</div>
                </div>
                <div className={styles.unlock}>
                  <p className={styles.unlockLabel}>
                    Unlock the full shortlist + eligibility notes:
                  </p>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email"
                    className={styles.scanInput}
                  />
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name"
                    className={`${styles.scanInput} ${styles.scanInputLast}`}
                  />
                  <button
                    onClick={() => setPhase("done")}
                    className={styles.scanCta}
                  >
                    Email me the full shortlist →
                  </button>
                </div>
              </div>
            )}

            {phase === "done" && (
              <div className={styles.done}>
                <div className={styles.doneIcon}>✓</div>
                <div className={styles.doneTitle}>
                  Your shortlist is on the way.
                </div>
                <p className={styles.doneText}>
                  Check your inbox for {matchCount} matched schemes. A funding
                  specialist will follow up to help you apply — success-fee only.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* LOGO STRIP */}
      <section className={styles.logoStrip}>
        <p className={styles.kicker}>Funding secured across</p>
        <div className={styles.logoRow}>
          {[
            "Innovate UK",
            "Horizon Europe",
            "SBIR / STTR",
            "British Business Bank",
            "DOE / NSF",
          ].map((l) => (
            <div key={l} className={styles.logo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className={styles.band}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>Funding intelligence, not guesswork</h2>
          <p className={styles.sectionSub}>
            The hard part isn&apos;t applying — it&apos;s knowing what exists and
            whether you qualify. We solve that first.
          </p>
          <div className={styles.steps}>
            {[
              {
                n: "01 / SCAN",
                t: "We map your eligibility",
                d: "Our engine matches your profile against 6,000+ live grants, credits and innovation schemes in seconds.",
              },
              {
                n: "02 / SHORTLIST",
                t: "You see what fits",
                d: "A ranked shortlist with deadlines, award sizes and a plain-English eligibility note for each.",
              },
              {
                n: "03 / SECURE",
                t: "We help you win it",
                d: "Optional managed applications written by specialists — on a success-fee basis, so we only win when you do.",
              },
            ].map((s) => (
              <div key={s.n} className={styles.stepCard}>
                <div className={styles.stepNum}>{s.n}</div>
                <h3 className={styles.stepCardTitle}>{s.t}</h3>
                <p className={styles.stepCardText}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE FUNDING FEED */}
      <section id="feed" className={styles.feedSection}>
        <div className={styles.feedHead}>
          <div>
            <div className={styles.feedLive}>
              <span />
              LIVE NOW
            </div>
            <h2 className={styles.feedTitle}>A sample of open funding</h2>
          </div>
          <a href="#scan" className={styles.feedLink}>
            See what you match →
          </a>
        </div>
        <div className={styles.feedTable}>
          {FEED.map((row) => (
            <div key={row.name} className={styles.feedRow}>
              <div className={styles.feedName}>{row.name}</div>
              <div className={styles.feedSector}>{row.sector}</div>
              <div className={styles.feedAmount}>{row.amount}</div>
              <div className={styles.feedCloses}>{row.closes}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The straight answer</p>
          <h2 className={styles.answerH2}>
            What is non-dilutive funding, and how do you find it?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              Non-dilutive funding is money you receive without giving up equity
            </strong>{" "}
            — grants, R&amp;D tax credits, innovation loans and match-funded
            schemes. Unlike raising investment, you keep full ownership and
            control of your company.
          </p>
          <p className={styles.answerP}>
            The reason most of it goes unclaimed isn&apos;t ineligibility —
            it&apos;s discovery. Schemes are scattered across hundreds of
            agencies, open and close on their own timelines, and bury their
            criteria in dense guidance. A business that doesn&apos;t have someone
            watching full-time simply never sees the match.
          </p>
          <p className={`${styles.answerP} ${styles.answerPLast}`}>
            That&apos;s the gap we close. We continuously track live schemes
            across the UK, US and EU, match them to your profile, and surface
            only what you can realistically win — so the first time you spend
            effort, it&apos;s on an application worth making.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faqSection}>
        <h2 className={styles.faqH2}>Questions, answered</h2>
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
          <h2 className={styles.ctaTitle}>
            See your funding shortlist in 90 seconds.
          </h2>
          <p className={styles.ctaText}>
            Free scan. No signup. No equity. Just the money your business is
            entitled to.
          </p>
          <a href="#scan" className={styles.ctaBtn}>
            ⚡ Run my free funding scan
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <div className={styles.footerBrandMark}>
              <span />
            </div>
            <span className={styles.footerBrandName}>Granthold</span>
          </div>
          <p className={styles.footerText}>
            Granthold provides funding discovery and application support for
            businesses. Match values are illustrative estimates based on
            aggregated scheme data and do not guarantee an award; eligibility and
            amounts are confirmed by each funding body. Success fees apply only to
            our optional managed application service and are agreed in advance. ©
            2026 Granthold Ltd.
          </p>
        </div>
      </footer>
    </main>
  );
}
