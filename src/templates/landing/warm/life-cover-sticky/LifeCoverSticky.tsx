"use client";

/**
 * Rosegrove — Over-50s Life Cover (Sticky)
 * Soft warm pastel · story/testimonial-led magazine layout · quote slider ·
 * persistent sticky bottom CTA bar.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * LifeCoverSticky.module.css into any React project. SEO/AEO assets (font links +
 * InsuranceAgency/FAQPage JSON-LD) are rendered inline and hoisted to <head>
 * by React.
 */

import { useState } from "react";
import styles from "./LifeCoverSticky.module.css";

const FAQS = [
  {
    q: "Who can get over-50s life insurance?",
    a: "UK residents aged 50 to 80 are guaranteed acceptance with no medical and no health questions. Cover begins immediately, though most policies apply a 12–24 month qualifying period for death by natural causes.",
  },
  {
    q: "How much does it cost?",
    a: "Premiums start from around £7 a month and are fixed for life, so they never rise with age. The exact amount depends on your age and the cash sum you choose to leave.",
  },
  {
    q: "Will my family have to pay anything?",
    a: "No. The policy pays a tax-free cash lump sum directly to your beneficiaries, to use for a funeral, debts, or simply as a gift. There's nothing for them to pay.",
  },
];

const INSURANCE_LD = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: "Rosegrove Life",
  areaServed: "GB",
  priceRange: "From £7/month",
  telephone: "+44-800-333-4040",
  description:
    "Over-50s guaranteed acceptance life insurance with no medical, offering a cash lump sum and optional funeral benefit.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "7640",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who can get over-50s life insurance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UK residents aged 50 to 80 are guaranteed acceptance with no medical and no health questions. Cover begins immediately, though most policies apply a 12 to 24 month qualifying period for death by natural causes.",
      },
    },
    {
      "@type": "Question",
      name: "How much does over-50s life cover cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Premiums start from around £7 a month and are fixed for life, so they never rise with age. The exact amount depends on your age and the cash sum you choose to leave.",
      },
    },
    {
      "@type": "Question",
      name: "Will my family have to pay anything?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The policy pays a tax-free cash lump sum directly to your beneficiaries, which they can use for a funeral, debts, or simply as a gift. There is nothing for them to pay.",
      },
    },
  ],
};

const INCLUDED = [
  {
    icon: "💷",
    t: "A tax-free cash gift",
    d: "A lump sum paid straight to those you choose, to use however helps them most.",
  },
  {
    icon: "🕊️",
    t: "Optional funeral benefit",
    d: "Add a funeral benefit option that gives extra toward arrangements and a faster payout.",
  },
  {
    icon: "🤝",
    t: "Always there to talk",
    d: "UK-based advisers who explain things plainly and never rush or pressure you.",
  },
];

const TRUST_LOGOS = ["FCA", "Trustpilot 4.8", "Defaqto", "SOLLA"];

const fmtGBP = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

export default function LifeCoverSticky() {
  const [cover, setCover] = useState(5000);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const coverLabel = fmtGBP(cover);
  const monthly = fmtGBP(Math.max(7, (cover / 1000) * 4.2));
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
        href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&family=Mulish:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(INSURANCE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>R</div>
          <span className={styles.brandName}>Rosegrove</span>
        </div>
        <a href="tel:08003334040" className={styles.headerPhone}>
          📞 0800 333 4040
        </a>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            Guaranteed acceptance · Ages 50–80
          </div>
          <h1 className={styles.h1}>
            A small monthly gift, a lasting peace of mind.
          </h1>
          <p className={styles.lede}>
            Leave the people you love a tax-free cash sum from just £7 a month.
            No medical, no health questions, and your price is fixed for life.
          </p>
          <div className={styles.heroFeatures}>
            <div className={styles.heroFeature}>
              <div className={styles.heroTick}>✓</div>
              <span className={styles.heroFeatureText}>No medical needed</span>
            </div>
            <div className={styles.heroFeature}>
              <div className={styles.heroTick}>✓</div>
              <span className={styles.heroFeatureText}>Fixed price for life</span>
            </div>
          </div>
        </div>

        {/* QUOTE CARD */}
        <div className={styles.card}>
          {!done ? (
            <div>
              <div className={styles.cardTitle}>Your free quote</div>
              <p className={styles.cardSub}>Takes 2 minutes · No obligation</p>

              <label className={styles.rangeLabel}>
                Cash sum to leave
                <span className={styles.rangeValue}>{coverLabel}</span>
              </label>
              <input
                type="range"
                min={1000}
                max={15000}
                step={500}
                value={cover}
                onChange={(e) => setCover(Number(e.target.value))}
                className={styles.range}
              />

              <div className={styles.quoteBox}>
                <div className={styles.quoteBoxLabel}>Estimated from</div>
                <div className={styles.quoteBoxNum}>
                  {monthly}
                  <span className={styles.quoteBoxUnit}>/mo</span>
                </div>
                <div className={styles.quoteBoxNote}>
                  fixed for life · ages 50–80
                </div>
              </div>

              <div className={styles.nameRow}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First name"
                  className={styles.input}
                />
                <input
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Your age"
                  className={styles.input}
                />
              </div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className={`${styles.input} ${styles.inputEmail}`}
              />
              <button onClick={() => setDone(true)} className={styles.btnPrimary}>
                Get my quote
              </button>
              <p className={styles.secure}>🔒 Secure &amp; encrypted.</p>
            </div>
          ) : (
            <div className={styles.done}>
              <div className={styles.doneIcon}>♡</div>
              <div className={styles.doneTitle}>Thank you, {firstName}.</div>
              <p className={styles.doneText}>
                Your personalised quote for a {coverLabel} cash gift is on its
                way. A friendly adviser will call if you&apos;d like to talk it
                through — never any pressure.
              </p>
              <div className={styles.doneBox}>
                <div className={styles.doneBoxLabel}>Your estimated premium</div>
                <div className={styles.doneBoxNum}>{monthly}/mo</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* TRUST LOGOS */}
      <section className={styles.trust}>
        <p className={styles.kicker}>Trusted &amp; regulated</p>
        <div className={styles.logoRow}>
          {TRUST_LOGOS.map((l) => (
            <div key={l} className={styles.logo}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* STORY / TESTIMONIAL LED */}
      <section className={styles.story}>
        <div className={styles.storyInner}>
          <h2 className={styles.h2}>The reason people choose Rosegrove</h2>
          <p className={styles.sectionSub}>
            It isn&apos;t really about insurance. It&apos;s about not leaving
            worry behind.
          </p>
          <div className={styles.storyGrid}>
            <figure className={styles.bigQuote}>
              <div className={styles.bigStars}>★★★★★</div>
              <blockquote className={styles.bigQuoteText}>
                &quot;When my Geoff passed, the cash gift covered everything
                within days. I didn&apos;t have to ask the children for a penny.
                That was exactly what he&apos;d wanted.&quot;
              </blockquote>
              <figcaption className={styles.bigQuoteFoot}>
                <div className={styles.avatar} />
                <div>
                  <div className={styles.bigQuoteName}>Margaret, 71</div>
                  <div className={styles.bigQuotePlace}>
                    Policyholder since 2019 · Devon
                  </div>
                </div>
              </figcaption>
            </figure>
            <div className={styles.smallQuotes}>
              <figure className={styles.smallQuote}>
                <div className={styles.smallStars}>★★★★★</div>
                <blockquote className={styles.smallQuoteText}>
                  &quot;Two minutes on the phone and it was sorted. No prying
                  questions about my health.&quot;
                </blockquote>
                <figcaption className={styles.smallQuoteFoot}>
                  <strong>Brian, 64</strong> · Leeds
                </figcaption>
              </figure>
              <figure className={styles.smallQuote}>
                <div className={styles.smallStars}>★★★★★</div>
                <blockquote className={styles.smallQuoteText}>
                  &quot;The price hasn&apos;t changed in five years. Genuinely
                  fixed, just like they promised.&quot;
                </blockquote>
                <figcaption className={styles.smallQuoteFoot}>
                  <strong>Pauline, 68</strong> · Cardiff
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className={styles.included}>
        <div className={styles.includedGrid}>
          {INCLUDED.map((c) => (
            <div key={c.t} className={styles.includedCard}>
              <div className={styles.includedIcon}>{c.icon}</div>
              <h3 className={styles.includedTitle}>{c.t}</h3>
              <p className={styles.includedText}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>In plain terms</p>
          <h2 className={styles.answerH2}>
            Who can get over-50s life insurance, and is it worth it?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              If you&apos;re a UK resident aged 50 to 80, you&apos;re guaranteed
              acceptance — no medical, no health questions.
            </strong>{" "}
            Cover starts straight away, with most policies applying a 12–24 month
            qualifying period for death by natural causes.
          </p>
          <p className={styles.answerP}>
            It&apos;s most worthwhile if you want certainty that a funeral or a
            final gift won&apos;t fall to your family. Because premiums are fixed
            for life and modest, the value lies in the reassurance rather than
            investment returns. We&apos;ll always be honest about whether it
            suits your circumstances — and point you elsewhere if it doesn&apos;t.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2 className={styles.faqHeading}>Your questions, answered gently</h2>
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
          Rosegrove Life is a trading name of Rosegrove Insurance Ltd,
          authorised and regulated by the Financial Conduct Authority. This is a
          guaranteed acceptance over-50s life insurance plan; depending on when
          you pass away, the total premiums paid may be more than the cash sum,
          and there is no cash-in value. Premiums are payable for life. Terms, a
          qualifying period and exclusions apply. © 2026 Rosegrove Insurance Ltd.
        </p>
      </footer>

      {/* STICKY BOTTOM CTA BAR (signature of this style) */}
      <div className={styles.stickyBar}>
        <div className={styles.stickyInner}>
          <div className={styles.stickyLeft}>
            <div className={styles.stickyHeadline}>
              Cover from <span className={styles.stickyHighlight}>£7/mo</span> ·
              fixed for life
            </div>
            <span className={styles.stickyRating}>
              ★★★★★ <span>4.8 · 7,640 reviews</span>
            </span>
          </div>
          <div className={styles.stickyActions}>
            <a href="tel:08003334040" className={styles.stickyCall}>
              📞 Call us
            </a>
            <button onClick={scrollTop} className={styles.stickyBtn}>
              Get my quote
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
