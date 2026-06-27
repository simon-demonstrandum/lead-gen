"use client";

/**
 * Ardene — Windows & Doors (Luxury)
 * Premium full-bleed photographic aesthetic · dark + brass palette · glassy overlay
 * quote form · project gallery · refined serif typography.
 *
 * Self-contained lead-capture lander. Copy this file together with
 * WindowsLuxury.module.css into any React project. SEO/AEO assets (font links +
 * HomeAndConstructionBusiness/FAQPage JSON-LD) are rendered inline and hoisted to
 * <head> by React.
 */

import { useState } from "react";
import styles from "./WindowsLuxury.module.css";

const FAQS = [
  {
    q: "How much do new windows cost?",
    a: "A full house of A-rated double glazing typically ranges from £4,000 to £9,000 depending on style, frame material and number of windows. You get a fixed, itemised quote at your free design visit, with 0% finance available.",
  },
  {
    q: "Is there a guarantee?",
    a: "Yes — a lifetime guarantee on frames and a 10-year insurance-backed guarantee on workmanship. We're FENSA and CERTASS registered.",
  },
  {
    q: "How long does installation take?",
    a: "Most window installations are completed in one to three days by our own employed fitters — never subcontracted — with minimal disruption and a full clean-up.",
  },
];

const ACCREDITATIONS = [
  { big: "Lifetime", small: "frame guarantee" },
  { big: "0% APR", small: "finance available" },
  { big: "FENSA", small: <>&amp; CERTASS registered</> },
  { big: "Own fitters", small: "never subcontracted" },
];

const WHY_POINTS = [
  {
    t: "Designed around your home, not a catalogue",
    d: "Every frame is measured, made and finished to your property — no off-the-shelf compromises.",
  },
  {
    t: "One team, start to finish",
    d: "Our own employed fitters install everything. Nothing is subcontracted, so quality never slips.",
  },
  {
    t: "Guaranteed for life, financed at 0%",
    d: "A lifetime frame guarantee and flexible 0% finance make premium glazing genuinely attainable.",
  },
];

const BUSINESS_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Ardene Windows & Doors",
  areaServed: "GB",
  priceRange: "££££",
  telephone: "+44-800-555-0000",
  description:
    "Bespoke windows, doors and conservatories with lifetime guarantee and 0% finance, FENSA and CERTASS registered.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "1870",
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much do new windows cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A full house of A-rated double glazing typically ranges from £4,000 to £9,000 depending on style, frame material and number of windows. We provide a fixed, itemised quote at your free design visit with 0% finance available.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a guarantee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every Ardene installation carries a lifetime guarantee on frames and a 10-year insurance-backed guarantee on workmanship, and we are FENSA and CERTASS registered.",
      },
    },
    {
      "@type": "Question",
      name: "How long does installation take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most window installations are completed in one to three days by our own fitters — never subcontracted — with minimal disruption and a full clean-up.",
      },
    },
  ],
};

export default function WindowsLuxury() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [postcode, setPostcode] = useState("");
  const [project, setProject] = useState("");
  const [phone, setPhone] = useState("");

  const firstName = (name || "").trim().split(/\s+/)[0] || "there";

  const submit = () => setDone(true);
  const scrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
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
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandName}>ARDENE</span>
          <span className={styles.brandEst}>EST. 1994</span>
        </div>
        <nav className={styles.nav}>
          <a href="#gallery" className={styles.navLink}>
            Our work
          </a>
          <a href="#why" className={styles.navLink}>
            Why Ardene
          </a>
          <a href="tel:08005550000" className={styles.navPhone}>
            0800 555 0000
          </a>
        </nav>
      </header>

      {/* FULL-BLEED HERO */}
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.heroPattern} />
        <div aria-hidden="true" className={styles.heroPlaceholder}>
          [ full-bleed lifestyle photo — light-filled living room, new bifold
          doors ]
        </div>
        <div aria-hidden="true" className={styles.heroScrim} />

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              BESPOKE GLAZING · DESIGNED &amp; MADE IN BRITAIN
            </div>
            <h1 className={styles.h1}>
              Light, reimagined
              <br />
              for your home.
            </h1>
            <p className={styles.lede}>
              Windows, doors and conservatories handcrafted to your home — fitted
              by our own master installers, guaranteed for life.
            </p>
          </div>

          {/* OVERLAY QUOTE FORM */}
          <div className={styles.formCard}>
            {!done && (
              <div>
                <div className={styles.formTitle}>Book a free design visit</div>
                <p className={styles.formSub}>
                  No pressure, no obligation — just expert advice and a fixed
                  quote.
                </p>
                <div className={styles.formFields}>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className={styles.field}
                  />
                  <input
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="Postcode"
                    className={styles.field}
                  />
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className={styles.field}
                  >
                    <option value="">What are you considering?</option>
                    <option value="windows">Windows</option>
                    <option value="doors">Doors &amp; bifolds</option>
                    <option value="conservatory">
                      Conservatory / extension
                    </option>
                    <option value="full">Full home</option>
                  </select>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone"
                    className={styles.field}
                  />
                </div>
                <button onClick={submit} className={styles.formBtn}>
                  Request my visit
                </button>
                <p className={styles.formRating}>
                  ★★★★★ Rated 4.9 from 1,870 homeowners
                </p>
              </div>
            )}
            {done && (
              <div className={styles.formDone}>
                <div className={styles.doneTitle}>Thank you, {firstName}.</div>
                <p className={styles.doneText}>
                  A senior design consultant will call to arrange your visit at a
                  time that suits you.
                </p>
                <p className={styles.doneSub}>
                  Typical response: within 2 working hours.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ACCREDITATION STRIP */}
      <section className={styles.accredStrip}>
        <div className={styles.accredGrid}>
          {ACCREDITATIONS.map((a) => (
            <div key={a.big} className={styles.accredCell}>
              <div className={styles.accredBig}>{a.big}</div>
              <div className={styles.accredSmall}>{a.small}</div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className={styles.gallery}>
        <div className={styles.galleryHead}>
          <div className={styles.eyebrowCenter}>SELECTED WORK</div>
          <h2 className={styles.galleryTitle}>Craftsmanship you can see</h2>
        </div>
        <div className={styles.galleryTop}>
          <div className={`${styles.tile} ${styles.tileWide}`}>
            [ aluminium bifold doors — kitchen extension ]
          </div>
          <div className={`${styles.tile} ${styles.tileTall}`}>
            [ heritage sash windows ]
          </div>
        </div>
        <div className={styles.galleryBottom}>
          <div className={`${styles.tile} ${styles.tileSm}`}>
            [ oak front door ]
          </div>
          <div className={`${styles.tile} ${styles.tileSm}`}>
            [ lantern conservatory ]
          </div>
          <div className={`${styles.tile} ${styles.tileSm}`}>
            [ slim-frame casements ]
          </div>
        </div>
      </section>

      {/* WHY / SPLIT */}
      <section id="why" className={styles.split}>
        <div>
          <h2 className={styles.splitTitle}>Why homeowners choose Ardene</h2>
          <div className={styles.whyList}>
            {WHY_POINTS.map((p) => (
              <div key={p.t} className={styles.whyItem}>
                <h3 className={styles.whyItemTitle}>{p.t}</h3>
                <p className={styles.whyItemText}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.splitPhoto}>[ portrait — installer at work ]</div>
      </section>

      {/* AEO ANSWER BLOCK */}
      <section className={styles.answer}>
        <div className={styles.answerInner}>
          <div className={styles.eyebrow}>THE STRAIGHT ANSWER</div>
          <h2 className={styles.answerH2}>
            How much should new windows actually cost in 2026?
          </h2>
          <p className={styles.answerLead}>
            <strong>
              A full house of A-rated double glazing typically costs
              £4,000–£9,000
            </strong>
            , driven by frame material, style and the number of openings.
            Aluminium and heritage timber sit at the top; uPVC is the most
            economical. We give a fixed, itemised price at your design visit,
            with 0% finance to spread it.
          </p>
          <p className={styles.answerP}>
            Beware quotes that swing wildly between visits or rely on
            &quot;today only&quot; discounts — that&apos;s a sales tactic, not a
            price. A reputable installer measures properly, explains every line,
            and stands behind the figure. Our quotes hold for 90 days, and the
            warranty is insurance-backed so it survives even if circumstances
            change.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2 className={styles.faqTitle}>Frequently asked</h2>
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
        <div aria-hidden="true" className={styles.ctaPattern} />
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>See your home in a new light.</h2>
          <p className={styles.ctaText}>
            Book a free design visit — expert advice, a fixed quote, and
            absolutely no pressure.
          </p>
          <a href="#" onClick={scrollTop} className={styles.ctaBtn}>
            Book my free design visit
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerBrand}>ARDENE</span>
          <p className={styles.footerText}>
            Ardene Windows &amp; Doors Ltd is FENSA and CERTASS registered.
            Finance subject to status; 0% APR representative. Prices indicative
            and confirmed at survey. © 2026 Ardene Windows &amp; Doors Ltd.
          </p>
        </div>
      </footer>
    </main>
  );
}
