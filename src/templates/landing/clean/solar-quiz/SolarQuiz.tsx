"use client";

/**
 * Sunhaven — Solar (Style 01)
 * Clean / eco aesthetic · hero-led layout · multi-step savings quiz · reassuring tone.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * SolarQuiz.module.css into any React project. SEO/AEO assets (font links +
 * Service/FAQPage JSON-LD) are rendered inline and hoisted to <head> by React.
 */

import { useState } from "react";
import styles from "./SolarQuiz.module.css";

const FAQS = [
  {
    q: "How much do solar panels cost in 2026?",
    a: "A typical 4kW home system costs £5,000–£8,000 installed. With 0% VAT in the UK and the 30% federal credit in the US, most homes recover that within 6–9 years.",
  },
  {
    q: "How much can I realistically save?",
    a: "An average three-to-four-bedroom home saves £900–£1,240 a year by combining self-consumption, a battery, and a smart export tariff. Your personalised estimate refines this for your roof.",
  },
  {
    q: "Do panels work in cloudy or winter weather?",
    a: "Yes — panels generate from daylight, not direct sun, so they still produce on overcast days. Output is naturally lower in winter, which our annual estimate already accounts for.",
  },
  {
    q: "What happens if something goes wrong?",
    a: "Panels carry a 25-year performance warranty and the install is covered by MCS and TrustMark workmanship guarantees, so you're protected long after switch-on.",
  },
];

const STEP_LABELS = [
  "Free solar estimate",
  "About your home",
  "Your energy use",
  "Your details",
  "Done",
];

const BILL_SAVING: Record<string, string> = {
  low: "£640",
  mid: "£910",
  high: "£1,180",
  max: "£1,420",
};

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Residential solar panel installation",
  provider: {
    "@type": "LocalBusiness",
    name: "Sunhaven Solar",
    telephone: "+44-800-000-0000",
    priceRange: "££",
    areaServed: ["GB", "US"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "2841",
    },
  },
  areaServed: ["United Kingdom", "United States"],
  offers: {
    "@type": "Offer",
    description: "Free no-obligation solar panel quotation",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function SolarQuiz() {
  const [step, setStep] = useState(0);
  const [postcode, setPostcode] = useState("");
  const [, setOwn] = useState("");
  const [bill, setBill] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));
  const pickOwn = (v: string) => () => {
    setOwn(v);
    next();
  };
  const pickBill = (v: string) => () => {
    setBill(v);
    next();
  };
  const restart = () => {
    setStep(0);
    setPostcode("");
    setOwn("");
    setBill("");
    setName("");
    setEmail("");
    setPhone("");
  };
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const firstName = (name || "").trim().split(/\s+/)[0] || "there";
  const estimate = BILL_SAVING[bill] || "£910";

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
        href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500;600;700;800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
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

      {/* TOP BAR */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <div className={styles.brandMark}>
              <span />
            </div>
            <span className={styles.brandName}>Sunhaven</span>
          </div>
          <nav className={styles.nav}>
            <a href="#how" className={styles.navLink}>
              How it works
            </a>
            <a href="#savings" className={styles.navLink}>
              Savings
            </a>
            <a href="#faq" className={styles.navLink}>
              FAQ
            </a>
            <a href="tel:08000000000" className={styles.navPhone}>
              0800 000 0000
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroGlow} />
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <span />
            Trusted by 18,000+ UK &amp; US homeowners
          </div>
          <h1 className={styles.h1}>
            Cut your energy bills by up to <em>70%</em> with solar
          </h1>
          <p className={styles.lede}>
            See exactly how much you could save in 60 seconds. No phone calls, no
            pressure — just a clear, personalised estimate for your home.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>£1,240</span>
              <span className={styles.statLabel}>
                average
                <br />
                yearly saving
              </span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>25yr</span>
              <span className={styles.statLabel}>
                product
                <br />
                guarantee
              </span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={`${styles.statNum} ${styles.statNumGold}`}>
                4.9★
              </span>
              <span className={styles.statLabel}>
                2,841
                <br />
                reviews
              </span>
            </div>
          </div>
        </div>

        {/* QUIZ CARD */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <span className={styles.cardHeadLabel}>
              {STEP_LABELS[step] || STEP_LABELS[0]}
            </span>
            <span className={styles.cardHeadCounter}>
              {step < 4 ? `Step ${step + 1} of 4` : "Complete"}
            </span>
          </div>
          <div className={styles.progress}>
            <div
              className={styles.progressBar}
              style={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
            />
          </div>

          {step === 0 && (
            <div>
              <h2 className={styles.stepTitle}>Where is your home?</h2>
              <p className={styles.stepSub}>
                We use this to estimate sunlight hours and local install costs.
              </p>
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="Enter your postcode or ZIP"
                className={styles.input}
              />
              <button onClick={next} className={styles.btnPrimary}>
                Check my savings →
              </button>
              <p className={styles.secure}>🔒 Secure &amp; encrypted.</p>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className={styles.stepTitle}>Do you own your home?</h2>
              <div className={styles.optionGrid}>
                <button onClick={pickOwn("yes")} className={styles.option}>
                  Yes, I own it
                </button>
                <button onClick={pickOwn("no")} className={styles.option}>
                  No, I rent
                </button>
              </div>
              <button onClick={back} className={styles.back}>
                ← Back
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className={styles.stepTitle}>
                What&apos;s your average monthly electric bill?
              </h2>
              <div className={styles.optionGrid2}>
                <button
                  onClick={pickBill("low")}
                  className={`${styles.option} ${styles.optionCenter}`}
                >
                  Under £60
                </button>
                <button
                  onClick={pickBill("mid")}
                  className={`${styles.option} ${styles.optionCenter}`}
                >
                  £60–£100
                </button>
                <button
                  onClick={pickBill("high")}
                  className={`${styles.option} ${styles.optionCenter}`}
                >
                  £100–£150
                </button>
                <button
                  onClick={pickBill("max")}
                  className={`${styles.option} ${styles.optionCenter}`}
                >
                  £150+
                </button>
              </div>
              <button onClick={back} className={styles.back}>
                ← Back
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className={styles.stepTitle}>
                Where should we send your estimate?
              </h2>
              <p className={styles.stepSub}>
                We&apos;ll email it instantly — and only call if you ask us to.
              </p>
              <div className={styles.inputStack}>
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
                  placeholder="Phone (optional)"
                  className={styles.input}
                />
              </div>
              <button
                onClick={() => setStep(4)}
                className={styles.btnPrimary}
                style={{ marginTop: 14 }}
              >
                Get my free estimate
              </button>
              <button onClick={back} className={styles.back}>
                ← Back
              </button>
            </div>
          )}

          {step === 4 && (
            <div className={styles.done}>
              <div className={styles.doneIcon}>✓</div>
              <h2 className={styles.doneTitle}>You&apos;re all set, {firstName}!</h2>
              <p className={styles.stepSub} style={{ margin: "0 0 18px" }}>
                Based on your answers, your home could save up to
              </p>
              <div className={styles.doneEstimate}>{estimate}</div>
              <p className={styles.stepSub} style={{ margin: "8px 0 18px" }}>
                per year. A full breakdown is on its way to your inbox.
              </p>
              <button onClick={restart} className={styles.restart}>
                Start over
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ACCREDITATIONS */}
      <section className={styles.accred}>
        <p className={styles.kicker}>Certified &amp; accredited by</p>
        <div className={styles.logoRow}>
          {["MCS logo", "TrustMark", "RECC", "Which? Trusted", "NAPIT"].map(
            (l) => (
              <div key={l} className={styles.logo}>
                {l}
              </div>
            )
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className={styles.band}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>From quote to switched-on in 3 steps</h2>
          <p className={styles.sectionSub}>
            No jargon, no surprise costs. A dedicated advisor guides you the whole
            way.
          </p>
          <div className={styles.steps}>
            {[
              {
                n: "01",
                t: "Get your estimate",
                d: "Answer four quick questions and we'll model your roof's solar potential and savings instantly.",
              },
              {
                n: "02",
                t: "Free home survey",
                d: "An MCS-certified surveyor confirms the design and gives you a fixed, all-in price — no obligation.",
              },
              {
                n: "03",
                t: "Installed in a day",
                d: "Most installs finish in 6–8 hours. You start generating clean, cheaper power the same afternoon.",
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

      {/* SPLIT: WHY SOLAR */}
      <section className={styles.split}>
        <div className={styles.photo}>[ solar install hero photo ]</div>
        <div>
          <h2 className={styles.h2Left}>Own your energy. Stop renting it.</h2>
          <div className={styles.benefits}>
            {[
              {
                t: "Protection from price hikes",
                d: "Generate your own power and insulate your household from volatile grid tariffs.",
              },
              {
                t: "Earn from what you export",
                d: "Get paid for surplus energy you send back to the grid via smart export tariffs.",
              },
              {
                t: "Add value to your home",
                d: "Solar-equipped homes sell faster and command a measurable price premium.",
              },
            ].map((b) => (
              <div key={b.t} className={styles.benefit}>
                <div className={styles.benefitTick}>✓</div>
                <div>
                  <strong>{b.t}</strong>
                  <p>{b.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AEO LONG-FORM ANSWER BLOCK */}
      <section id="savings" className={styles.answer}>
        <div className={styles.answerInner}>
          <p className={styles.answerKicker}>The honest answer</p>
          <h2 className={styles.answerH2}>
            Are solar panels actually worth it in 2026?
          </h2>
          <p className={styles.answerLead}>
            <strong>Short answer: yes, for most homes that own their roof.</strong>{" "}
            With 0% VAT in the UK, a 30% federal credit in the US, and smart export
            tariffs paying for surplus, a typical four-bedroom home now breaks even
            in 6–9 years and saves £900–£1,240 a year after that.
          </p>
          <p className={styles.answerP}>
            The economics shifted decisively over the last three years. Panel
            prices have fallen while energy costs have risen, and battery storage
            means you can use far more of what you generate instead of exporting it
            cheaply. Where solar used to be an environmental statement, it&apos;s now
            primarily a financial one — a fixed-cost hedge against an unpredictable
            grid.
          </p>
          <p className={`${styles.answerP} ${styles.answerPLast}`}>
            It isn&apos;t right for everyone. North-facing roofs, heavily shaded
            properties, and homes you plan to leave within two years see weaker
            returns. That&apos;s exactly why our estimate is personalised — we&apos;d
            rather tell you it doesn&apos;t add up than sell you a system you
            don&apos;t need.
          </p>
          <div className={styles.answerStats}>
            {[
              { n: "6–9yr", l: "typical payback period" },
              { n: "70%", l: "cut in grid electricity use" },
              { n: "25yr", l: "panel performance warranty" },
            ].map((s) => (
              <div key={s.l} className={styles.answerStat}>
                <div className={styles.answerStatNum}>{s.n}</div>
                <div className={styles.answerStatLabel}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={styles.section}>
        <h2 className={styles.h2}>18,000 homes, switched on</h2>
        <div className={styles.cards3}>
          {[
            {
              t: "The estimate was spot on. We're saving about £105 a month and the install team were done before lunch.",
              n: "Hannah R.",
              p: "Bristol, UK",
            },
            {
              t: "No pushy sales call, which is exactly why I trusted them. The breakdown showed every number clearly.",
              n: "Marcus D.",
              p: "Austin, US",
            },
            {
              t: "Added a battery on their advice and now we barely touch the grid. Wish we'd done it years ago.",
              n: "Priya & Sam",
              p: "Leeds, UK",
            },
          ].map((q) => (
            <figure key={q.n} className={styles.quote}>
              <div className={styles.quoteStars}>★★★★★</div>
              <blockquote className={styles.quoteText}>&quot;{q.t}&quot;</blockquote>
              <figcaption className={styles.quoteFoot}>
                <div className={styles.avatar} />
                <div>
                  <div className={styles.quoteName}>{q.n}</div>
                  <div className={styles.quotePlace}>{q.p}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className={styles.kicker} style={{ margin: "44px 0 18px" }}>
          As featured in
        </p>
        <div className={styles.pressRow}>
          {["The Guardian", "BBC", "Forbes", "Which?"].map((l) => (
            <div key={l} className={`${styles.logo} ${styles.logoSm}`}>
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.band}>
        <div className={styles.inner} style={{ maxWidth: 760 }}>
          <h2 className={styles.h2}>Solar questions, answered straight</h2>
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
        <div className={styles.ctaBox}>
          <div aria-hidden="true" className={styles.ctaGlow} />
          <h2 className={styles.ctaTitle}>See your savings in 60 seconds</h2>
          <p className={styles.ctaText}>
            Free, personalised, and no obligation. Join 18,000 homeowners who
            already made the switch.
          </p>
          <button onClick={scrollTop} className={styles.ctaBtn}>
            Start my free estimate →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerAbout}>
            <div className={styles.footerBrand}>
              <div className={styles.footerBrandMark}>
                <span />
              </div>
              <span className={styles.footerBrandName}>Sunhaven</span>
            </div>
            <p className={styles.footerText}>
              Sunhaven Solar Ltd is an MCS-certified installer. Savings figures are
              illustrative estimates based on average household consumption and are
              confirmed at survey. Quotes are free and carry no obligation.
            </p>
          </div>
          <div className={styles.footerCols}>
            <div className={styles.footerCol}>
              <span className={styles.footerColHead}>Company</span>
              <a href="#" className={styles.footerLink}>
                About
              </a>
              <a href="#" className={styles.footerLink}>
                Reviews
              </a>
              <a href="#" className={styles.footerLink}>
                Careers
              </a>
            </div>
            <div className={styles.footerCol}>
              <span className={styles.footerColHead}>Legal</span>
              <a href="#" className={styles.footerLink}>
                Privacy
              </a>
              <a href="#" className={styles.footerLink}>
                Terms
              </a>
              <a href="#" className={styles.footerLink}>
                Complaints
              </a>
            </div>
          </div>
        </div>
        <p className={styles.copyright}>
          © 2026 Sunhaven Solar Ltd. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
