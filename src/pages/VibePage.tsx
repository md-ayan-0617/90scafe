import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Check } from 'lucide-react';
import { CAFE_INFO, CELEBRATION_PACKAGES, FAQ_ITEMS } from '../data/cafeData';
import { Cafe360Tour } from '../components/Cafe360Tour';
import { LookbookSection } from '../components/sections/LookbookSection';
import { AcousticStageSection } from '../components/sections/AcousticStageSection';
import { ScrapbookBoard } from '../components/sections/ScrapbookBoard';
import styles from './VibePage.module.css';

export const VibePage: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className={styles.page}>
      <section className={styles.heroBand}>
        <div className="container">
          <div className={styles.kicker}>INSIDE THE 90&apos;S CAFE • BHILAI</div>
          <h1 className={styles.title}>THE 90S VIBE, LOOKBOOK &amp; HAPPENINGS.</h1>
          <p className={styles.lead}>
            From our 24-frame vinyl checkerboard wall and emerald-green acoustic stage to the
            hand-inked Malgudi railway station mural, quilted AC leather booths, and fairy-lit
            evening patio — explore every corner of {CAFE_INFO.name}.
          </p>
        </div>
      </section>

      {/* Multi-Photo Editorial Lookbook (All 10 Photos) */}
      <LookbookSection
        kicker="EDITORIAL LOOKBOOK • 10 REAL SPACES & PLATES"
        title="AC LOUNGE, PATIO & KITCHEN POUR."
      />

      {/* 360° Cafe Tour */}
      <Cafe360Tour enablePin={false} />

      {/* Weekly Happenings Schedule */}
      <AcousticStageSection />

      {/* Celebrations & Private Dining Packages */}
      <section className={styles.packagesBand} aria-label="Celebrations and Private Dining">
        <div className="container">
          <div className={styles.kicker}>HOST YOUR CREW • PRIVATE DINING &amp; BIRTHDAYS</div>
          <h2 className={styles.sectionTitle}>CELEBRATIONS &amp; PRIVATE DINING PACKAGES.</h2>

          <div className={styles.packagesGrid}>
            {CELEBRATION_PACKAGES.map((pkg) => (
              <article key={pkg.id} className={styles.packageCard}>
                <div>
                  <div className={styles.pkgMeta}>
                    <span>{pkg.tag}</span>
                    <span className="stamp-pill stamp-pill--green">{pkg.capacity}</span>
                  </div>
                  <h3 className={styles.pkgTitle}>{pkg.title}</h3>
                  <ul className={styles.pkgList}>
                    {pkg.highlights.map((h) => (
                      <li key={h} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                        <Check size={16} color="#1E5641" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/reserve" className={styles.pkgCta}>
                  INQUIRE FOR PRIVATE BOOKING ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Draggable 90s Scrapbook / Polaroid Grid */}
      <ScrapbookBoard />

      {/* Comprehensive FAQ Accordion */}
      <section className={styles.faqBand} aria-label="Frequently Asked Questions">
        <div className="container">
          <div className={styles.kicker}>GOOD TO KNOW • KITCHEN &amp; BOOKING POLICY</div>
          <h2 className={styles.sectionTitle}>FREQUENTLY ASKED QUESTIONS.</h2>

          <div className={styles.faqList}>
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={styles.faqItem}>
                  <button
                    type="button"
                    className={styles.faqBtn}
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className={styles.faqAnswer}>{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
