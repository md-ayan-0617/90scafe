import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_ITEMS } from '../../data/cafeData';
import { DishVisual } from '../artwork/DishVisual';
import styles from './PinnedMenuDeck.module.css';

gsap.registerPlugin(ScrollTrigger);

const SIGNATURE_TRACKS = MENU_ITEMS.filter((item) => item.isSignature).slice(0, 6);

export const PinnedMenuDeck: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<SVGSVGElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDish = SIGNATURE_TRACKS[activeIndex] ?? SIGNATURE_TRACKS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !pinRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: pinRef.current,
          start: 'top top',
          end: '+=2400',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const idx = Math.min(
              SIGNATURE_TRACKS.length - 1,
              Math.floor(self.progress * SIGNATURE_TRACKS.length)
            );
            setActiveIndex(idx);
            if (discRef.current) {
              gsap.set(discRef.current, { rotation: self.progress * 720 });
            }
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Signature Dishes Showcase">
      <div ref={pinRef} className={styles.pinWrapper}>
        <div className="container">
          <div className={styles.splitGrid}>
            <div className={styles.leftDeck}>
              <div>
                <div className={styles.kicker}>03 / SIDE A — 6 SIGNATURE BESTSELLERS</div>
                <h2 className={styles.heading}>
                  SPIN THE MENU.
                  <br />
                  PURE VEG CLASSICS.
                </h2>
              </div>

              <div className={styles.vinylStage}>
                <svg
                  ref={discRef}
                  viewBox="0 0 240 240"
                  className={styles.giantDisc}
                  aria-hidden="true"
                >
                  <circle cx="120" cy="120" r="116" fill="#121212" stroke="#181818" strokeWidth="3" />
                  <path
                    d="M120 4 A116 116 0 0 1 236 120 L120 120 Z"
                    fill="rgba(255,255,255,0.06)"
                  />
                  <path
                    d="M120 236 A116 116 0 0 1 4 120 L120 120 Z"
                    fill="rgba(255,255,255,0.04)"
                  />
                  {[104, 92, 80, 68, 56].map((r) => (
                    <circle
                      key={r}
                      cx="120"
                      cy="120"
                      r={r}
                      fill="none"
                      stroke="#292724"
                      strokeWidth="1.2"
                    />
                  ))}
                  <circle cx="120" cy="120" r="42" fill={activeDish.accentColor} />
                  <circle
                    cx="120"
                    cy="120"
                    r="36"
                    fill="none"
                    stroke="#F2EFE9"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="120"
                    y="104"
                    textAnchor="middle"
                    fill="#F2EFE9"
                    fontSize="8.5"
                    fontFamily="Space Mono, monospace"
                    fontWeight="700"
                  >
                    {activeDish.trackNo}
                  </text>
                  <text
                    x="120"
                    y="142"
                    textAnchor="middle"
                    fill="#F2EFE9"
                    fontSize="8"
                    fontFamily="Space Mono, monospace"
                  >
                    ₹{activeDish.price} • VEG
                  </text>
                  <circle cx="120" cy="120" r="7" fill="#F2EFE9" stroke="#111" strokeWidth="2" />
                </svg>
              </div>

              <div className={styles.trackButtons}>
                {SIGNATURE_TRACKS.map((track, idx) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`${styles.trackBtn} ${
                      idx === activeIndex ? styles.trackBtnActive : ''
                    }`}
                  >
                    <div className={styles.trackNo}>
                      {track.trackNo} • {track.profileTag}
                    </div>
                    <div className={styles.trackName}>{track.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right High-Contrast Food Photo Dish Card */}
            <div className={styles.rightCard}>
              <div className={styles.dishFrame}>
                <DishVisual item={activeDish} />
              </div>

              <div className={styles.dishMeta}>
                <h3 className={styles.dishTitle}>{activeDish.name}</h3>
                <span className={styles.dishPrice}>₹{activeDish.price}</span>
              </div>

              <p className={styles.dishDesc}>{activeDish.description}</p>

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--accent-green)',
                  marginBottom: '1rem',
                }}
              >
                TASTING NOTES: {activeDish.tastingNotes}
              </p>

              <div className={styles.tagRow}>
                <div className={styles.tags}>
                  {activeDish.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`stamp-pill ${tag.includes('BEST') ? 'stamp-pill--red' : ''}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link to="/menu" className={styles.allMenuLink}>
                  FULL MENU ({MENU_ITEMS.length} TRACKS) ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
