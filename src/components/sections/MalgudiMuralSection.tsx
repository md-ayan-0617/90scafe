import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, PenTool } from 'lucide-react';
import { CAFE_INFO } from '../../data/cafeData';
import { ImageWithFallback } from '../artwork/ImageWithFallback';
import styles from './MalgudiMuralSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export const MalgudiMuralSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [showRealPhoto, setShowRealPhoto] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || showRealPhoto || !sectionRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      const paths = svgRef.current?.querySelectorAll<SVGGeometryElement>('.js-ink-draw');
      if (!paths) return;

      paths.forEach((el) => {
        const len = el.getTotalLength ? el.getTotalLength() : 280;
        gsap.set(el, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      // Effect 2: Real-time scrubbed SVG stroke draw-on
      gsap.to(paths, {
        strokeDashoffset: 0,
        stagger: 0.03,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'center 35%',
          scrub: 0.9,
        },
      });

      // Swami's red kite gentle breeze float
      gsap.to('.js-red-kite', {
        y: -8,
        rotation: 4,
        transformOrigin: 'center center',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [showRealPhoto]);

  return (
    <section id="malgudi-mural" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <div className={styles.kicker}>01 / HAND-INKED PLASTER MURAL</div>
            <h2 className={styles.title}>
              TA NA NA, TANA NA NA NA...
              <br />
              MALGUDI JUNCTION, BHILAI.
            </h2>
          </div>

          <button
            type="button"
            className={styles.togglePhotoBtn}
            onClick={() => setShowRealPhoto((prev) => !prev)}
          >
            {showRealPhoto ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <PenTool size={14} /> VIEW INK MURAL SVG
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Camera size={14} /> PEEK REAL CAFE PHOTO
              </span>
            )}
          </button>
        </div>

        <div className={styles.muralFrame}>
          {showRealPhoto ? (
            <div className={styles.photoOverlay}>
              <ImageWithFallback
                src={CAFE_INFO.photoSlots.malgudiMural}
                alt="The 90's Cafe hand-drawn Malgudi Days wall mural in Bhilai"
                fallbackTitle="MALGUDI STATION MURAL"
                fallbackSubtitle="Drop real cafe photo at public/images/malgudi-mural.jpg"
                className={styles.photoImg}
              />
              <div className={styles.photoCaption}>
                REAL INTERIOR SHOT — MALGUDI STATION WALL &amp; QUILTED SADDLE LEATHER BOOTHS
              </div>
            </div>
          ) : (
            <svg
              ref={svgRef}
              viewBox="0 0 1200 480"
              className={styles.muralSvg}
              fill="none"
              stroke="#181818"
              strokeLinecap="round"
              strokeLinejoin="round"
              role="img"
              aria-label="Hand-inked Malgudi Days inspired station mural with Swami flying a red kite"
            >
              {/* Paper wall subtle grid lines */}
              <rect x="0" y="0" width="1200" height="480" fill="#F2EFE9" stroke="none" />

              {/* Devanagari Signature Lyric Motif (Top Left) */}
              <text
                x="62"
                y="62"
                fill="#181818"
                stroke="none"
                fontFamily="Noto Sans Devanagari, sans-serif"
                fontSize="24"
                fontWeight="700"
              >
                ताऽऽ ना ना
              </text>
              <text
                x="76"
                y="94"
                fill="#181818"
                stroke="none"
                fontFamily="Noto Sans Devanagari, sans-serif"
                fontSize="24"
                fontWeight="700"
              >
                ताना ना ना
              </text>
              <text
                x="92"
                y="126"
                fill="#D93829"
                stroke="none"
                fontFamily="Noto Sans Devanagari, sans-serif"
                fontSize="24"
                fontWeight="700"
              >
                नाऽऽऽ...
              </text>
              <path className="js-ink-draw" d="M210 50l16-8M216 66l20-2M214 82l16 8" strokeWidth="2.5" />

              {/* Distant Telephone Wires & Hills */}
              <path className="js-ink-draw" d="M40 165 Q 320 125 600 185 T 1160 155" strokeWidth="1.8" />
              <path className="js-ink-draw" d="M40 185 Q 320 150 600 205 T 1160 175" strokeWidth="1.4" />
              <path className="js-ink-draw" d="M460 165 Q 580 95 720 155" strokeWidth="1.5" />

              {/* Big Banyan / Station Tree */}
              <path
                className="js-ink-draw"
                d="M275 180 C250 150, 240 110, 285 95 C305 70, 355 72, 372 98 C410 102, 420 142, 385 168 Z"
                strokeWidth="3"
                fill="#18181814"
              />
              <path className="js-ink-draw" d="M322 170 L322 250 M334 170 L336 250" strokeWidth="3.5" />

              {/* MALGUDI Railway Station Building (Left) */}
              <path className="js-ink-draw" d="M110 210 L215 145 L320 210" strokeWidth="3.5" />
              <rect className="js-ink-draw" x="125" y="210" width="180" height="125" strokeWidth="3" fill="#FAF8F4" />
              {/* Station Cross Clock */}
              <circle className="js-ink-draw" cx="215" cy="186" r="16" strokeWidth="2.5" fill="#FAF8F4" />
              <path className="js-ink-draw" d="M215 174v24M203 186h24" strokeWidth="2.2" />
              {/* MALGUDI Signboard */}
              <rect className="js-ink-draw" x="165" y="226" width="100" height="32" strokeWidth="2.5" fill="#FAF8F4" />
              <text
                x="215"
                y="248"
                textAnchor="middle"
                fill="#181818"
                stroke="none"
                fontFamily="Space Mono, monospace"
                fontSize="18"
                fontWeight="700"
              >
                MALGUDI
              </text>
              {/* Station Door & Windows */}
              <rect className="js-ink-draw" x="195" y="274" width="38" height="61" strokeWidth="2.5" />
              <rect className="js-ink-draw" x="142" y="274" width="32" height="34" strokeWidth="2.2" />
              <rect className="js-ink-draw" x="255" y="274" width="32" height="34" strokeWidth="2.2" />

              {/* Picket Fence & Diagonal Railway Tracks */}
              <path className="js-ink-draw" d="M28 295h88M40 275v60M60 275v60M80 275v60M100 275v60" strokeWidth="3" />
              <path className="js-ink-draw" d="M28 455 L295 335 M28 475 L340 335" strokeWidth="3.2" />
              <path className="js-ink-draw" d="M70 436l28 18M120 414l26 16M170 392l24 14M220 370l22 12M268 349l20 10" strokeWidth="3" />

              {/* Swami's Grandfather / Town Elder walking left */}
              <circle className="js-ink-draw" cx="430" cy="360" r="16" strokeWidth="2.6" fill="#FAF8F4" />
              <path className="js-ink-draw" d="M416 356c8-8 22-8 28 0M426 376l-10 68M438 376l10 68M410 395l48 20" strokeWidth="2.6" />
              <circle className="js-ink-draw" cx="395" cy="404" r="12" strokeWidth="2.2" fill="#D93829" />

              {/* Center Hero: Swami Flying the Postbox Red Kite */}
              <circle className="js-ink-draw" cx="565" cy="308" r="16" strokeWidth="2.8" fill="#FAF8F4" />
              <path className="js-ink-draw" d="M555 296c8-6 18-4 22 4" strokeWidth="3" />
              {/* Swami torso & shorts */}
              <path className="js-ink-draw" d="M565 324 L554 388 L580 388 L576 324 Z" strokeWidth="2.6" fill="#FAF8F4" />
              {/* Legs */}
              <path className="js-ink-draw" d="M558 388 L544 452 M576 388 L586 452" strokeWidth="2.8" />
              {/* Raised arm holding kite string */}
              <path className="js-ink-draw" d="M575 336 L632 268" strokeWidth="2.6" />
              <path className="js-ink-draw" d="M556 336 L530 370" strokeWidth="2.6" />
              {/* Kite string */}
              <path className="js-ink-draw" d="M632 268 Q 665 215 690 155" strokeWidth="1.6" strokeDasharray="4 3" />

              {/* Postbox Red Kite */}
              <g className="js-red-kite">
                <polygon
                  points="690,82 722,122 690,162 658,122"
                  fill="#D93829"
                  stroke="#181818"
                  strokeWidth="3"
                />
                <path d="M690 82v80M658 122h64M690 162l-8 14h16l-8-14" stroke="#181818" strokeWidth="2" />
              </g>

              {/* Vintage Malgudi Bus in Midground */}
              <rect className="js-ink-draw" x="642" y="232" width="112" height="54" rx="8" strokeWidth="2.6" fill="#FAF8F4" />
              <rect className="js-ink-draw" x="654" y="244" width="22" height="18" strokeWidth="2" />
              <rect className="js-ink-draw" x="684" y="244" width="22" height="18" strokeWidth="2" />
              <rect className="js-ink-draw" x="714" y="244" width="28" height="18" strokeWidth="2" />
              <circle className="js-ink-draw" cx="668" cy="288" r="11" strokeWidth="2.6" fill="#181818" />
              <circle className="js-ink-draw" cx="728" cy="288" r="11" strokeWidth="2.6" fill="#181818" />

              {/* Town Statue on Plinth (Right-Center) */}
              <rect className="js-ink-draw" x="802" y="218" width="128" height="145" strokeWidth="3" fill="#FAF8F4" />
              <rect className="js-ink-draw" x="772" y="363" width="188" height="22" strokeWidth="2.6" fill="#FAF8F4" />
              <rect className="js-ink-draw" x="752" y="385" width="228" height="26" strokeWidth="2.6" fill="#FAF8F4" />
              {/* Statue figure */}
              <circle className="js-ink-draw" cx="866" cy="96" r="18" strokeWidth="2.8" fill="#FAF8F4" />
              <path className="js-ink-draw" d="M844 118h44l8 58h-60z" strokeWidth="2.8" fill="#FAF8F4" />
              <path className="js-ink-draw" d="M852 176l-10 42M880 176l12 42" strokeWidth="3" />
              {/* Plaque script lines */}
              <path className="js-ink-draw" d="M824 252h84M824 270h72M824 288h80M824 306h60" strokeWidth="1.8" />

              {/* Iconic Red Postbox (Right) */}
              <rect className="js-ink-draw" x="1028" y="246" width="32" height="58" rx="4" strokeWidth="2.8" fill="#D93829" />
              <path className="js-ink-draw" d="M1024 246h40M1035 262h18" strokeWidth="2.6" />

              {/* Bicycle & Street Chai Stall (Far Right) */}
              <circle className="js-ink-draw" cx="1018" cy="402" r="22" strokeWidth="2.6" />
              <circle className="js-ink-draw" cx="1088" cy="402" r="22" strokeWidth="2.6" />
              <path className="js-ink-draw" d="M1018 402 L1052 372 L1088 402 M1052 372 L1042 355 M1072 356 L1088 402" strokeWidth="2.5" />
            </svg>
          )}
        </div>
      </div>

      {/* Our Story & Kitchen Philosophy */}
      <div
        className="container"
        style={{
          paddingBlock: 'clamp(1.75rem, 3.5vw, 2.75rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <div className="ink-box" style={{ padding: '1.25rem' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 700,
              color: 'var(--accent-red)',
              marginBottom: '0.35rem',
            }}
          >
            OUR STORY • BHILAI
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: 900,
              marginBottom: '0.45rem',
            }}
          >
            WHERE 1990S NOSTALGIA MEETS PURE VEG COMFORT.
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Built around hand-drawn Malgudi Days station stories, Doordarshan evenings, and analog
            vinyl pressings, The 90&apos;s Cafe is Bhilai&apos;s cozy pure-vegetarian living room.
          </p>
        </div>

        <div className="ink-box" style={{ padding: '1.25rem' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 700,
              color: 'var(--accent-green)',
              marginBottom: '0.35rem',
            }}
          >
            KITCHEN PHILOSOPHY
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: 900,
              marginBottom: '0.45rem',
            }}
          >
            FRESHLY BAKED BREADS. ZERO PRESERVATIVES.
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Every sourdough garlic loaf is blistered to order, sauces are slow-simmered in-house,
            and our espresso is pulled fresh from single-origin Chikmagalur dark-roast beans.
          </p>
        </div>
      </div>

      {/* Physical Cafe Seating Bar: Black Backrests + Quilted Saddle Leather */}
      <div className={styles.benchRow}>
        <div className={`container ${styles.backrests}`} aria-hidden="true">
          <div className={styles.backrest} />
          <div className={styles.backrest} />
          <div className={styles.backrest} />
        </div>
        <div className={`leather-quilted ${styles.leatherSeat}`}>
          <div className={`container ${styles.seatMeta}`}>
            <span>QUILTED SADDLE LEATHER BOOTHS • HAND-DRAWN BY LOCAL ARTISTS</span>
            <span>POSTBOX RED KITE EDITION • THE 90&apos;S CAFE BHILAI</span>
          </div>
        </div>
      </div>
    </section>
  );
};
