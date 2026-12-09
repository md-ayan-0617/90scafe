import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE_PILLARS } from '../../data/cafeData';
import styles from './ManifestoSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
  { text: 'GOOD', tone: 'ink' },
  { text: 'FOOD.', tone: 'ink' },
  { text: 'ZERO', tone: 'red' },
  { text: 'MEAT.', tone: 'red' },
  { text: 'PURE', tone: 'walnut' },
  { text: '90S', tone: 'red' },
  { text: 'NOSTALGIA.', tone: 'walnut' },
];

export const ManifestoSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Effect 7: Scroll-Scrubbed Manifesto Fill
      gsap.to('.js-manifesto-fill', {
        clipPath: 'inset(0 0% 0 0)',
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.js-manifesto-trigger',
          start: 'top 80%',
          end: 'center 35%',
          scrub: 0.7,
        },
      });

      // Effect 9: Scroll-Velocity Skew Marquee
      if (marqueeRef.current) {
        const skewTo = gsap.quickTo(marqueeRef.current, 'skewX', {
          duration: 0.35,
          ease: 'power3.out',
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const velocity = self.getVelocity();
            const clamped = gsap.utils.clamp(-5, 5, velocity / 300);
            skewTo(clamped);
          },
          onLeave: () => skewTo(0),
          onLeaveBack: () => skewTo(0),
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const marqueeText =
    '100% PURE VEG • LIVE ACOUSTIC MUSIC • SPORTS SCREENING • MALGUDI VIBES • SHIVAJI CHOWK BHILAI • ';

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Cafe Manifesto">
      {/* Effect 9: Scroll-Velocity Skew Marquee */}
      <div ref={marqueeRef} className={styles.marqueeBand}>
        <div className={styles.marqueeTrack}>
          <span>{marqueeText}</span>
          <span className={styles.marqueeAccent}>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span className={styles.marqueeAccent}>{marqueeText}</span>
        </div>
      </div>

      {/* Effect 7: Scroll-Scrubbed Manifesto Fill */}
      <div className={`container ${styles.manifestoWrap} js-manifesto-trigger`}>
        <div className={styles.kicker}>04 / THE 90&apos;S CAFE MANIFESTO</div>
        <h2 className={styles.statement}>
          {WORDS.map((w, idx) => (
            <span key={idx} className={styles.wordOutline}>
              {w.text}
              <span
                aria-hidden="true"
                className={`js-manifesto-fill ${styles.wordFill} ${
                  w.tone === 'red'
                    ? styles.wordFillRed
                    : w.tone === 'walnut'
                      ? styles.wordFillWalnut
                      : ''
                }`}
              >
                {w.text}
              </span>
            </span>
          ))}
        </h2>

        <div className={styles.subGrid}>
          {EXPERIENCE_PILLARS.map((pillar) => (
            <div key={pillar.number} className={styles.pillarCard}>
              <div className={styles.pillarNum}>
                {pillar.number} / {pillar.badge}
              </div>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--accent-green)',
                  marginBottom: '0.45rem',
                  fontWeight: 700,
                }}
              >
                {pillar.subtitle}
              </div>
              <p className={styles.pillarText}>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
