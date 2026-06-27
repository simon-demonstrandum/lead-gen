"use client";

/**
 * Hearth — Boiler & Home Cover · SPLIT single-screen lander.
 *
 * Full-screen, no navbar/header (deliberately removed for a distraction-free,
 * mobile-first capture). Split hero: value props | tiered checkout card with
 * tier selection state and a two-state (form → confirmation) lead capture.
 * Self-contained — copy with CoverSplit.module.css.
 */

import { useState } from "react";
import styles from "./CoverSplit.module.css";

type TierDef = { name: string; price: string };

const TIER_DEFS: TierDef[] = [
  { name: "Boiler Essential", price: "£6" },
  { name: "Heating Complete", price: "£14" },
  { name: "Total Home", price: "£21" },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does boiler cover include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cover includes repairs to your boiler and controls, an annual service, and 24/7 access to Gas Safe registered engineers. Higher tiers add full central heating, plumbing, drains and home electrics.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly will an engineer come out?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Emergencies are prioritised with engineers available 24/7, 365 days a year. Most callouts are attended the same or next day.",
      },
    },
    {
      "@type": "Question",
      name: "Is there an excess?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can choose a plan with no excess, or lower your monthly price with a small fixed callout excess. Both options are shown before you buy.",
      },
    },
  ],
};

export default function CoverSplit() {
  const [selected, setSelected] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const firstName = (name || "").trim().split(/\s+/)[0] || "there";
  const selectedName = TIER_DEFS[selected].name;
  const selectedPrice = TIER_DEFS[selected].price;

  return (
    <main className={styles.root}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Figtree:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className={styles.split}>
        <div className={styles.copy}>
          <div className={styles.badge}>🛠 24/7 Gas Safe engineers</div>
          <h1 className={styles.h1}>
            When the heating fails, we&apos;re already on the way.
          </h1>
          <p className={styles.lede}>
            Boiler &amp; home emergency cover from just £6 a month. Unlimited
            callouts, no nasty surprises, cancel anytime.
          </p>
          <div className={styles.checks}>
            {[
              "Unlimited 24/7 callouts",
              "Annual boiler service included",
              "No-excess option · cancel anytime",
            ].map((c) => (
              <div key={c} className={styles.check}>
                <span>✓</span>
                {c}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <div className={styles.cardTitle}>Get covered in 3 minutes</div>
            <div className={styles.cardSub}>From £6/mo · cancel anytime</div>
          </div>
          <div className={styles.cardBody}>
            {!done ? (
              <div>
                <div className={styles.chooseLabel}>Choose your cover</div>
                <div className={styles.tiers}>
                  {TIER_DEFS.map((t, i) => (
                    <button
                      key={t.name}
                      onClick={() => setSelected(i)}
                      className={`${styles.tier} ${
                        selected === i ? styles.tierActive : ""
                      }`}
                    >
                      <span className={styles.tierName}>{t.name}</span>
                      <span className={styles.tierPrice}>{t.price}/mo</span>
                    </button>
                  ))}
                </div>
                <input
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setName(e.target.value)
                  }
                  placeholder="Full name"
                  className={styles.input}
                />
                <input
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Email address"
                  className={`${styles.input} ${styles.inputLast}`}
                />
                <button onClick={() => setDone(true)} className={styles.submit}>
                  Start my cover — {selectedPrice}/mo
                </button>
                <p className={styles.secure}>No upfront fee · Secure checkout</p>
              </div>
            ) : (
              <div className={styles.done}>
                <div className={styles.doneIcon}>✓</div>
                <div className={styles.doneTitle}>
                  Welcome aboard, {firstName}!
                </div>
                <p className={styles.doneText}>
                  Your {selectedName} cover is ready to activate — check your
                  inbox to confirm and you&apos;re protected from today.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Hearth Home Cover is a trading name of Hearth Services Ltd. Prices are
          illustrative; the exact premium depends on your property, boiler and
          chosen excess, confirmed before purchase. Cover is subject to terms,
          exclusions and a 14-day cooling-off period. © 2026 Hearth Services Ltd.
        </p>
      </footer>
    </main>
  );
}
