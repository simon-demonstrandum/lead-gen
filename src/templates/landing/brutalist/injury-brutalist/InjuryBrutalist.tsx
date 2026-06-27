"use client";

/**
 * Holt & Vance — Personal Injury (Brutalist)
 * High-contrast editorial · oversized Anton type · proof marquee · us-vs-them
 * comparison · click-to-call primary action + callback form.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * InjuryBrutalist.module.css into any React project. SEO/AEO assets (font links +
 * Attorney/FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./InjuryBrutalist.module.css";

const MARQUEE = [
  { text: "£240m+ recovered ★" },
  { text: "No win no fee ★" },
  { text: "5,210 five-star reviews ★" },
  { text: "SRA-regulated ★" },
  { text: "Real solicitors ★" },
  { text: "Free case review ★" },
];

const CLAIM_TYPES = [
  {
    amount: "£68,000",
    type: "Road traffic accidents",
    note: "Car, motorbike, cyclist & pedestrian claims.",
  },
  {
    amount: "£112,000",
    type: "Accidents at work",
    note: "Unsafe equipment, lifting, falls & exposure.",
  },
  {
    amount: "£24,500",
    type: "Slips, trips & falls",
    note: "Public places, shops, pavements & premises.",
  },
  {
    amount: "£340,000",
    type: "Serious & life-changing",
    note: "Brain, spinal and catastrophic injuries.",
  },
  {
    amount: "£19,000",
    type: "Medical negligence",
    note: "Misdiagnosis, surgical and dental errors.",
  },
  {
    amount: "£41,000",
    type: "Public liability",
    note: "Injuries caused by others' negligence.",
  },
];

const FAQS = [
  {
    q: "How much compensation can I claim?",
    a: "It depends on the severity of your injury and its impact on your life and finances. Minor injuries may settle for a few thousand pounds; serious injuries can reach six or seven figures. A free review gives you a realistic range.",
  },
  {
    q: "How long do I have to make a claim?",
    a: "Usually three years from the date of the accident or from when you became aware of your injury. Different limits apply to children and certain other circumstances.",
  },
  {
    q: "What does no win, no fee actually mean?",
    a: "You pay nothing upfront and nothing at all if your claim is unsuccessful. If you win, a success fee of up to 25% of your compensation is deducted, and it's agreed with you before the claim begins.",
  },
];

const US_POINTS = [
  "Qualified solicitors, not call-centre agents",
  "One named contact for your whole case",
  "Maximising your compensation, not minimising effort",
  "Capped success fee, agreed upfront",
];

const THEM_POINTS = [
  "Passed between strangers every call",
  "Box-ticking, not real legal advice",
  "Endless texts and cold calls",
  "Hidden fees buried in the small print",
];

const ATTORNEY_LD = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: "Holt & Vance Solicitors",
  areaServed: "GB",
  priceRange: "No win, no fee",
  telephone: "+44-800-444-1000",
  description:
    "Specialist personal injury and accident claim solicitors operating on a no win, no fee basis, SRA-regulated.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "5210",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much compensation can I claim for a personal injury?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Compensation depends on the severity of your injury and its impact on your life and finances. Minor injuries may settle for a few thousand pounds, while serious injuries can reach six or seven figures. A free case review gives you a realistic range.",
      },
    },
    {
      "@type": "Question",
      name: "How long do I have to make a claim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In most cases you have three years from the date of the accident, or from when you became aware of your injury, to start a claim. Different limits apply to children and some other circumstances.",
      },
    },
    {
      "@type": "Question",
      name: "What does no win, no fee mean for injury claims?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You pay nothing upfront and nothing at all if your claim is unsuccessful. If you win, a success fee of up to 25% of your compensation is deducted, agreed with you before the claim begins.",
      },
    },
  ],
};

export default function InjuryBrutalist() {
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const submit = () => setDone(true);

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
        href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ATTORNEY_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* CALL BANNER */}
      <div className={styles.callBanner}>
        <span>Lines open · Speak to a solicitor now</span>
        <a href="tel:08004441000" className={styles.callBannerLink}>
          📞 0800 444 1000
        </a>
      </div>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>Holt&amp;Vance</div>
          <a href="tel:08004441000" className={styles.headerCta}>
            Call free →
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.badge}>No win · No fee · No nonsense</div>
          <h1 className={styles.h1}>
            Hurt &amp; it
            <br />
            wasn&apos;t your
            <br />
            fault?
          </h1>
          <div className={styles.heroGrid}>
            <p className={styles.heroLede}>
              We&apos;re the specialist injury solicitors who&apos;ve recovered{" "}
              <strong>over £240 million</strong> for people exactly like you.
              Free review. You owe nothing unless we win.
            </p>
            <div className={styles.heroCard}>
              <div className={styles.heroCardCall}>
                <div className={styles.heroCardLabel}>Talk to us now</div>
                <a href="tel:08004441000" className={styles.heroCardPhone}>
                  0800 444 1000
                </a>
              </div>
              <div className={styles.heroCardForm}>
                <div className={styles.heroCardLabelForm}>Or get a callback</div>
                {!done && (
                  <div className={styles.callbackRow}>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your number"
                      className={styles.callbackInput}
                    />
                    <button onClick={submit} className={styles.callbackBtn}>
                      Call me
                    </button>
                  </div>
                )}
                {done && (
                  <div className={styles.callbackDone}>
                    ✓ Got it — a solicitor will call you within 15 minutes.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STATS */}
      <section className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          {MARQUEE.map((m, i) => (
            <span key={`a-${i}`} className={styles.marqueeItem}>
              {m.text}
            </span>
          ))}
          {MARQUEE.map((m, i) => (
            <span key={`b-${i}`} className={styles.marqueeItem}>
              {m.text}
            </span>
          ))}
        </div>
      </section>

      {/* CLAIM TYPES */}
      <section className={styles.claims}>
        <div className={styles.claimsInner}>
          <h2 className={styles.h2}>What we win for people</h2>
          <div className={styles.claimsGrid}>
            {CLAIM_TYPES.map((c) => (
              <div key={c.type} className={styles.claimCard}>
                <div className={styles.claimAmount}>{c.amount}</div>
                <div className={styles.claimType}>{c.type}</div>
                <div className={styles.claimNote}>{c.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* US VS THEM */}
      <section className={styles.versus}>
        <div className={styles.versusInner}>
          <h2 className={styles.h2}>Us vs. the claims factories</h2>
          <div className={styles.versusGrid}>
            <div className={styles.versusUs}>
              <div className={styles.versusColTitle}>Holt &amp; Vance</div>
              <div className={styles.versusList}>
                {US_POINTS.map((p) => (
                  <div key={p} className={styles.versusRowUs}>
                    <span>✓</span> {p}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.versusThem}>
              <div className={styles.versusColTitleThem}>The rest</div>
              <div className={styles.versusListThem}>
                {THEM_POINTS.map((p) => (
                  <div key={p} className={styles.versusRowThem}>
                    ✕ {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AEO ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <div className={styles.answerBadge}>Straight answer</div>
          <h2 className={styles.answerH2}>How much is my injury claim worth?</h2>
          <p className={styles.answerLead}>
            It depends on how serious your injury is and how much it has cost you
            — in earnings, care, and quality of life. Minor injuries often settle
            for a few thousand pounds; serious or life-changing injuries can reach
            six or seven figures.
          </p>
          <p className={styles.answerP}>
            A genuine valuation needs a conversation, not a calculator. In a free
            review we look at your medical position, your losses, and the evidence
            — then give you an honest range and the strategy to reach it.
            There&apos;s never any pressure to proceed.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faq}>
        <div className={styles.faqInner}>
          <h2 className={styles.h2}>Questions</h2>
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
        <h2 className={styles.finalTitle}>
          Don&apos;t wait.
          <br />
          The clock is
          <br />
          <span className={styles.finalAccent}>ticking.</span>
        </h2>
        <p className={styles.finalText}>
          Most claims must start within three years. A two-minute call could be
          worth thousands.
        </p>
        <a href="tel:08004441000" className={styles.finalBtn}>
          📞 0800 444 1000
        </a>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Holt &amp; Vance Solicitors is authorised and regulated by the
          Solicitors Regulation Authority. No win, no fee: a success fee of up to
          25% of your compensation applies only if your claim succeeds and is
          agreed before your claim begins. Figures quoted are examples of past
          results and are not a guarantee of outcome. © 2026 Holt &amp; Vance
          Solicitors.
        </p>
      </footer>
    </main>
  );
}
