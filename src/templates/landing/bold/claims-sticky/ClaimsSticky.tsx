"use client";

/**
 * Redbridge Claims — Car Finance Claims (Style 02)
 * Bold / dark · urgent · split hero with a sticky single-step eligibility form
 * and a LIVE countdown to the end-of-day deadline.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * ClaimsSticky.module.css into any React project. SEO/AEO assets (font links +
 * LegalService/FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useEffect, useState } from "react";
import styles from "./ClaimsSticky.module.css";

const FAQS = [
  {
    q: "Can I still claim for mis-sold car finance?",
    a: "Yes. If you took out PCP or HP finance before 28 January 2021 and weren't told about dealer commission, you may be owed a refund. The eligibility check takes about 30 seconds.",
  },
  {
    q: "How much could I get back?",
    a: "It depends on the size and length of your agreement. The average successful claim returns around £1,640, and some drivers recover over £4,000 across multiple vehicles.",
  },
  {
    q: "What does no win, no fee actually mean?",
    a: "You pay nothing upfront. If your claim succeeds, a capped, pre-agreed percentage is deducted from your refund. If it doesn't succeed, you pay us nothing at all.",
  },
  {
    q: "Will it affect my credit score or current finance?",
    a: "No. Checking or submitting a mis-selling claim has no impact on your credit score or any existing finance agreement.",
  },
];

const ELIGIBILITY = [
  {
    t: "You had PCP or HP finance",
    d: "Any car bought on finance through a dealer or broker before 28 Jan 2021.",
  },
  {
    t: "Commission wasn't disclosed",
    d: "You were never told the dealer earned commission for setting your rate.",
  },
  {
    t: "It applies to old deals too",
    d: "Even settled or part-exchanged agreements may still be eligible.",
  },
];

const STEPS = [
  {
    n: "1",
    t: "Check eligibility",
    d: "Answer a couple of questions. We instantly flag whether your finance deal qualifies.",
  },
  {
    n: "2",
    t: "We do the legwork",
    d: "Our specialists gather records and submit your case to the lender. You don't lift a finger.",
  },
  {
    n: "3",
    t: "You get paid",
    d: "If we win, your refund lands in your account minus our capped, pre-agreed fee. If we don't, you pay nothing.",
  },
];

const TESTIMONIALS = [
  {
    t: "Got £2,140 back on a car I sold years ago. I'd written it off as impossible — they did everything.",
    n: "David T.",
    p: "Manchester",
  },
  {
    t: "Two minutes to register, then nothing for me to do. £1,480 landed four months later.",
    n: "Sarah W.",
    p: "Cardiff",
  },
  {
    t: "Claimed on three cars between me and my wife. Genuinely no catch and no upfront cost.",
    n: "Imran K.",
    p: "Birmingham",
  },
];

const PRESS = ["The Sun", "Martin Lewis", "BBC News", "This Morning"];

const LEGAL_LD = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Redbridge Claims",
  areaServed: "GB",
  priceRange: "No win, no fee",
  telephone: "+44-800-111-2222",
  description:
    "Specialist mis-sold car finance (PCP & HP) claims management, SRA-regulated.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "6120",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I still claim for mis-sold car finance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. If you took out PCP or HP car finance before 28 January 2021 and weren't told about commission paid to the dealer, you may be owed a refund. Eligibility checks take about 30 seconds.",
      },
    },
    {
      "@type": "Question",
      name: "How much could I get back?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Refunds vary by the size and length of the agreement. The average successful claim returns around £1,640, with some over £4,000 across multiple vehicles.",
      },
    },
    {
      "@type": "Question",
      name: "What does no win, no fee mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You pay nothing upfront. If your claim succeeds we deduct a pre-agreed, capped percentage from the refund. If it doesn't succeed, you pay us nothing.",
      },
    },
    {
      "@type": "Question",
      name: "Will claiming affect my credit score?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Checking and submitting a mis-selling claim does not affect your credit score or your existing finance agreement.",
      },
    },
  ],
};

function fmt(ms: number): string {
  const t = Math.floor(ms / 1000);
  const h = String(Math.floor(t / 3600)).padStart(2, "0");
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
  const s = String(t % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function ClaimsSticky() {
  const [done, setDone] = useState(false);
  const [eligible, setEligible] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [remaining, setRemaining] = useState(0);

  // LIVE countdown to end-of-day deadline.
  useEffect(() => {
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    const endTs = end.getTime();
    const tick = () => setRemaining(Math.max(0, endTs - Date.now()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const countdown = fmt(remaining);
  const sel = eligible === "yes";
  const selNo = eligible === "no";
  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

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
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Public+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LEGAL_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* URGENCY BAR */}
      <div className={styles.urgency}>
        <span aria-hidden="true" className={styles.urgencyDot} />
        FCA review underway — drivers are checking eligibility before the deadline.
        Time left to register today:{" "}
        <strong className={styles.countdown}>{countdown}</strong>
      </div>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>R</div>
          <span className={styles.brandName}>
            Redbridge<span className={styles.brandNameMuted}> Claims</span>
          </span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.rating}>
            <span className={styles.stars}>★★★★★</span> 4.8 · 6,120 reviews
          </span>
          <a href="tel:08001112222" className={styles.headerPhone}>
            0800 111 2222
          </a>
        </div>
      </header>

      {/* HERO SPLIT */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroGlow} />
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>⚖ SRA-regulated · No win, no fee</div>
          <h1 className={styles.h1}>
            Mis-sold car finance?{" "}
            <span className={styles.h1Accent}>Claim back £1,000s.</span>
          </h1>
          <p className={styles.lede}>
            Millions of UK drivers were overcharged on hidden commission in PCP
            &amp; HP deals. Check if you&apos;re owed a refund — it takes 30
            seconds and costs nothing.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <div className={styles.heroStatNum}>£1,640</div>
              <div className={styles.heroStatLabel}>average refund</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.heroStatNum}>£92m</div>
              <div className={styles.heroStatLabel}>recovered to date</div>
            </div>
            <div className={`${styles.heroStat} ${styles.heroStatLast}`}>
              <div className={styles.heroStatNum}>30s</div>
              <div className={styles.heroStatLabel}>to check</div>
            </div>
          </div>
          <div className={styles.social}>
            <div className={styles.avatars}>
              <div className={`${styles.avatar} ${styles.avatarA}`} />
              <div className={`${styles.avatar} ${styles.avatarB}`} />
              <div className={`${styles.avatar} ${styles.avatarA}`} />
              <div className={`${styles.avatar} ${styles.avatarB}`} />
            </div>
            <span className={styles.socialText}>
              <strong>2,300+ drivers</strong> registered a claim this week
            </span>
          </div>
        </div>

        {/* STICKY FORM */}
        <div className={styles.formWrap}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div className={styles.cardHeadTitle}>Free eligibility check</div>
              <div className={styles.cardHeadSub}>
                No win, no fee · No obligation
              </div>
            </div>
            <div className={styles.cardBody}>
              {!done && (
                <div>
                  <label className={styles.fieldLabel}>
                    Did you take car finance before 2021?
                  </label>
                  <div className={styles.choiceGrid}>
                    <button
                      type="button"
                      onClick={() => setEligible("yes")}
                      className={`${styles.choice} ${sel ? styles.choiceActive : ""}`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setEligible("no")}
                      className={`${styles.choice} ${selNo ? styles.choiceActive : ""}`}
                    >
                      Not sure
                    </button>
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
                    className={styles.input}
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile number"
                    className={`${styles.input} ${styles.inputLast}`}
                  />
                  <button
                    type="button"
                    onClick={() => setDone(true)}
                    className={styles.submit}
                  >
                    Check if I can claim →
                  </button>
                  <p className={styles.disclaimer}>
                    By submitting you agree to be contacted about your claim.
                    Checking won&apos;t affect your credit score.
                  </p>
                </div>
              )}
              {done && (
                <div className={styles.doneWrap}>
                  <div className={styles.doneIcon}>✓</div>
                  <div className={styles.doneTitle}>
                    Good news, {firstName} — you likely qualify.
                  </div>
                  <p className={styles.doneText}>
                    A claims specialist will call you shortly to confirm details
                    and start your no-win-no-fee claim.
                  </p>
                  <div className={styles.refundBox}>
                    <div className={styles.refundLabel}>
                      Estimated potential refund
                    </div>
                    <div className={styles.refundNum}>
                      £1,640<span className={styles.refundAvg}> avg</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className={styles.secure}>🔒 256-bit encrypted · GDPR compliant</div>
        </div>
      </section>

      {/* ELIGIBILITY CHECKLIST */}
      <section className={styles.band}>
        <div className={styles.bandInner}>
          <h2 className={styles.h2}>You can likely claim if…</h2>
          <p className={styles.sectionSub}>
            Tick any of these and it&apos;s worth a 30-second check.
          </p>
          <div className={styles.cards3}>
            {ELIGIBILITY.map((c) => (
              <div key={c.t} className={styles.eligCard}>
                <div className={styles.eligTick}>✓</div>
                <h3 className={styles.eligTitle}>{c.t}</h3>
                <p className={styles.eligText}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.section}>
        <h2 className={`${styles.h2} ${styles.h2Steps}`}>
          Three steps. Zero upfront cost.
        </h2>
        <div className={styles.steps}>
          {STEPS.map((s) => (
            <div key={s.n}>
              <div className={styles.stepNum}>{s.n}</div>
              <h3 className={styles.stepTitle}>{s.t}</h3>
              <p className={styles.stepText}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AEO LONG-FORM */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>Straight answers</p>
          <h2 className={styles.answerH2}>
            Can I still claim for mis-sold car finance in 2026?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              Yes — if you financed a car before 28 January 2021 and weren&apos;t
              told about dealer commission, you&apos;re likely eligible.
            </strong>{" "}
            The average successful claim returns around £1,640, and you can claim
            across more than one vehicle.
          </p>
          <p className={styles.answerP}>
            For years, dealers and brokers could set the interest rate on your
            finance and earn a bigger commission the higher they pushed it —
            without telling you. Regulators have since confirmed this practice
            was unfair, opening the door to refunds for millions of drivers on
            PCP and HP agreements.
          </p>
          <p className={`${styles.answerP} ${styles.answerPLast}`}>
            You don&apos;t need paperwork to start. We trace the lender, confirm
            the agreement, and handle the claim end to end on a no-win, no-fee
            basis. The only thing that runs out is time — older records get
            harder to retrieve, so an early check protects your position.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS + REGULATED */}
      <section className={styles.section}>
        <div className={styles.cards3}>
          {TESTIMONIALS.map((q) => (
            <figure key={q.n} className={styles.quote}>
              <div className={styles.quoteStars}>★★★★★</div>
              <blockquote className={styles.quoteText}>
                &quot;{q.t}&quot;
              </blockquote>
              <figcaption className={styles.quoteFoot}>
                <strong>{q.n}</strong> · {q.p}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className={styles.pressKicker}>As seen in</p>
        <div className={styles.pressRow}>
          {PRESS.map((l) => (
            <div key={l} className={styles.pressLogo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.bandFaq}>
        <div className={styles.bandInner} style={{ maxWidth: 760 }}>
          <h2 className={`${styles.h2} ${styles.h2Steps}`}>
            Your questions, answered
          </h2>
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
        <h2 className={styles.ctaTitle}>
          Don&apos;t leave your refund
          <br />
          with the lender.
        </h2>
        <p className={styles.ctaText}>Free check · No win, no fee · 30 seconds</p>
        <button type="button" onClick={scrollTop} className={styles.ctaBtn}>
          Check if I can claim →
        </button>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerText}>
            Redbridge Claims is a trading name of Redbridge Legal Ltd,
            authorised and regulated by the Solicitors Regulation Authority (SRA
            No. 000000). No win, no fee: a success fee of up to 30% (inc. VAT)
            applies to the compensation recovered and is agreed before your claim
            proceeds. You can pursue a claim yourself for free by contacting your
            lender or the Financial Ombudsman Service. Figures quoted are
            averages from settled cases and are not a guarantee of outcome.
          </p>
          <div className={styles.footerBottom}>
            <span className={styles.footerBrand}>
              Redbridge<span className={styles.footerBrandMuted}> Claims</span>
            </span>
            <span className={styles.footerMeta}>
              © 2026 Redbridge Legal Ltd · Privacy · Terms · Complaints
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
