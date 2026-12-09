import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Radio } from 'lucide-react';
import { STAGE_SCHEDULE } from '../../data/cafeData';
import styles from './AcousticStageSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export const AcousticStageSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const beamLeftRef = useRef<HTMLDivElement>(null);
  const beamRightRef = useRef<HTMLDivElement>(null);
  const [strumming, setStrumming] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Effect 6: Spotlight beam parallax sweep
      gsap.to(beamLeftRef.current, {
        rotation: -4,
        x: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.to(beamRightRef.current, {
        rotation: 5,
        x: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const bars = [12, 22, 16, 30, 18, 28, 14, 26, 20, 32, 15, 24];

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Unplugged Acoustic Stage">
      <div ref={beamLeftRef} className={styles.beamLeft} aria-hidden="true" />
      <div ref={beamRightRef} className={styles.beamRight} aria-hidden="true" />

      <div className="container">
        <div className={styles.grid}>
          {/* Left: Wooden Stage Platform & Emerald Green Acoustic Guitar */}
          <div className={styles.stageCard}>
            <div className={styles.stageHeader}>
              <span>03 / UNPLUGGED CORNER</span>
              <span>CLICK GUITAR TO {strumming ? 'MUTE' : 'STRUM'}</span>
            </div>

            <button
              type="button"
              className={styles.guitarBtn}
              onClick={() => setStrumming((s) => !s)}
              aria-label="Strum emerald acoustic guitar"
            >
              <svg viewBox="0 0 180 300" className={styles.guitarSvg} fill="none">
                {/* Guitar stand */}
                <path d="M52 280 L90 250 L128 280" stroke="#3C3834" strokeWidth="5" strokeLinecap="round" />
                {/* Neck & Headstock */}
                <rect x="82" y="20" width="16" height="125" fill="#4A2E1E" stroke="#111" strokeWidth="2.5" />
                <path d="M77 10 h26 l-3 26 h-20 z" fill="#181818" stroke="#F2EFE9" strokeWidth="1.5" />
                {/* Tuning pegs */}
                <circle cx="74" cy="17" r="3" fill="#E59A3C" />
                <circle cx="74" cy="25" r="3" fill="#E59A3C" />
                <circle cx="106" cy="17" r="3" fill="#E59A3C" />
                <circle cx="106" cy="25" r="3" fill="#E59A3C" />
                {/* Emerald Green Acoustic Body (matched to cafe photo) */}
                <path
                  d="M90 128 C60 128, 48 152, 58 176 C64 190, 56 198, 44 214 C28 238, 46 268, 90 268 C134 268, 152 238, 136 214 C124 198, 116 190, 122 176 C132 152, 120 128, 90 128 Z"
                  fill="#1E5641"
                  stroke="#0C241B"
                  strokeWidth="4"
                />
                {/* Gloss Highlight */}
                <path
                  d="M52 224 C46 238, 54 252, 68 256"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Soundhole & Rosette */}
                <circle cx="90" cy="184" r="20" fill="#111111" stroke="#E59A3C" strokeWidth="3" />
                {/* Bridge */}
                <rect x="70" y="226" width="40" height="9" rx="2" fill="#181818" />
                {/* Strings */}
                {[85, 87, 89, 91, 93, 95].map((x) => (
                  <line key={x} x1={x} y1="36" x2={x} y2="226" stroke="#D8D2C7" strokeWidth="0.8" />
                ))}
              </svg>

              <div className={styles.waveRow} aria-hidden="true">
                {bars.map((h, i) => (
                  <span
                    key={i}
                    className={`${styles.waveBar} ${strumming ? styles.waveBarActive : ''}`}
                    style={{
                      height: `${h}px`,
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </button>

            <div className={`walnut-surface ${styles.woodenPlatform}`}>
              <span>WOODEN STAGE PLATFORM</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Radio size={14} color="#E59A3C" /> {strumming ? 'LIVE JAM ON' : 'STAGE PAUSED'}
              </span>
            </div>
          </div>

          {/* Right: Live Music & Sports Screening Schedule */}
          <div>
            <div className={styles.kicker}>LIVE ACOUSTIC NIGHTS • JAMMING SESSIONS</div>
            <h2 className={styles.title}>
              GREEN GUITAR.
              <br />
              WARM TRACK LIGHTS.
            </h2>
            <p className={styles.subtitle}>
              Every weekend our walnut stage corner comes alive with Bhilai&apos;s acoustic bands,
              90s Indipop sing-alongs, and big-screen cricket &amp; football screenings.
            </p>

            <div className={styles.scheduleList}>
              {STAGE_SCHEDULE.map((ev) => (
                <article key={ev.id} className={styles.eventRow}>
                  <div className={styles.eventTop}>
                    <span>
                      {ev.day} • {ev.time}
                    </span>
                    <span className="stamp-pill stamp-pill--red">{ev.type}</span>
                  </div>
                  <h3 className={styles.eventTitle}>{ev.title}</h3>
                  <div className={styles.eventNote}>
                    <strong>{ev.performer}</strong> — {ev.note}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
