"use client";

/**
 * Holt & Vance — Motorcycle Accident Claims (campaign mini-lander)
 * Brutalist / bold aesthetic · message-matched · click-to-call + callback form.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * InjuryMotorcycle.module.css into any React project. SEO/AEO assets (font links
 * + FAQPage JSON-LD) are rendered inline and hoisted to <head> by React 19.
 */

import { useState } from "react";
import styles from "./InjuryMotorcycle.module.css";

const FAQS = [
  {
    q: "Can I claim if it wasn't my fault?",
    a: "Yes. If you were injured in a motorcycle accident caused by another road user, you can usually claim for your injuries, lost earnings, and damage to your bike and gear. Most claims must start within three years.",
  },
  {
    q: "How much is a bike claim worth?",
    a: "It depends on the severity of your injuries and financial losses. Minor injuries may settle for a few thousand pounds; serious injuries can reach six or seven figures. A free review gives a realistic range.",
  },
  {
    q: "What does no win, no fee mean?",
    a: "You pay nothing upfront and nothing if your claim fails. If you win, a success fee of up to 25% of your compensation is deducted, agreed before the claim begins.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I claim for a motorcycle accident that wasn't my fault?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. If you were injured in a motorcycle accident caused by another road user, you can usually claim compensation for your injuries, lost earnings, and damage to your bike and gear. Most claims must start within three years.",
      },
    },
    {
      "@type": "Question",
      name: "How much is a motorcycle accident claim worth?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the severity of your injuries and your financial losses. Minor injuries may settle for a few thousand pounds, while serious injuries can reach six or seven figures. A free review gives a realistic range.",
      },
    },
    {
      "@type": "Question",
      name: "What does no win, no fee mean for a bike claim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You pay nothing upfront and nothing if your claim fails. If you win, a success fee of up to 25% of your compensation is deducted, agreed before the claim begins.",
      },
    },
  ],
};

export default function InjuryMotorcycle() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* TOP BAR */}
      <div className={styles.topbar}>
        <span>Speak to a specialist biker-injury solicitor now</span>
        <a href="tel:08004441000" className={styles.topbarPhone}>
          📞 0800 444 1000
        </a>
      </div>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>Holt&amp;Vance</div>
          <a href="tel:08004441000" className={styles.callBtn}>
            Call free →
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.badge}>Motorcycle claims · No win, no fee</div>
          <h1 className={styles.h1}>
            Down on
            <br />
            your bike?
          </h1>
          <div className={styles.heroGrid}>
            <p className={styles.lede}>
              If a careless driver put you on the tarmac, we get bikers what
              they&apos;re owed — for injuries, lost earnings, your bike and your
              kit. <strong>Over £240m recovered.</strong> You pay nothing unless
              we win.
            </p>
            <div className={styles.contactCard}>
              <div className={styles.contactHead}>
                <div className={styles.contactLabel}>Talk to us now</div>
                <a href="tel:08004441000" className={styles.contactPhone}>
                  0800 444 1000
                </a>
              </div>
              <div className={styles.contactBody}>
                {!done && (
                  <div>
                    <div className={styles.callbackLabel}>Or get a callback</div>
                    <div className={styles.callbackRow}>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your number"
                        className={styles.input}
                      />
                      <button onClick={submit} className={styles.callMe}>
                        Call me
                      </button>
                    </div>
                  </div>
                )}
                {done && (
                  <div className={styles.success}>
                    ✓ Got it — a specialist will call you within 15 minutes.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRAIGHT ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <div className={styles.answerBadge}>Straight answer</div>
          <h2 className={styles.answerH2}>
            Can I claim for a motorcycle accident?
          </h2>
          <p className={styles.answerLead}>
            Yes — if another road user caused your crash, you can claim for your
            injuries, lost income, and the cost of your bike and protective gear.
            Bikers are vulnerable on the road, and the law recognises that.
          </p>
          <p className={styles.answerP}>
            We&apos;re specialists in bike claims, so we understand filtering,
            SMIDSY pull-outs and how insurers try to pin blame on the rider. A
            free review gives you an honest valuation and the strategy to reach
            it. Most claims must start within three years — don&apos;t leave it.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <div className={styles.faqInner}>
          <h2 className={styles.faqH2}>Biker claim questions</h2>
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
          Three years.
          <br />
          That&apos;s <span className={styles.ctaAccent}>it.</span>
        </h2>
        <a href="tel:08004441000" className={styles.ctaBtn}>
          📞 0800 444 1000
        </a>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Holt &amp; Vance Solicitors is regulated by the Solicitors Regulation
          Authority. No win, no fee: a success fee of up to 25% applies only if
          your claim succeeds and is agreed beforehand. Figures are examples of
          past results, not a guarantee. © 2026 Holt &amp; Vance Solicitors.
        </p>
      </footer>
    </main>
  );
}
