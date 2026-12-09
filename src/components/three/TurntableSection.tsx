import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Disc3 } from 'lucide-react';
import { TURNTABLE_TRACKS } from '../../data/cafeData';
import styles from './TurntableSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const TurntableCanvas = lazy(() => import('./TurntableCanvas'));

const TurntableFallback: React.FC = () => (
  <div className={styles.fallbackBox}>
    <svg viewBox="0 0 240 160" style={{ width: 220, height: 'auto', marginBottom: '0.75rem' }}>
      <rect x="20" y="20" width="200" height="120" rx="8" fill="#6E4730" stroke="#F2EFE9" strokeWidth="3" />
      <circle cx="96" cy="80" r="46" fill="#111111" stroke="#2D2B28" strokeWidth="2" />
      <circle cx="96" cy="80" r="32" fill="none" stroke="#2A2825" strokeWidth="1" />
      <circle cx="96" cy="80" r="16" fill="#D93829" />
      <circle cx="96" cy="80" r="3" fill="#F2EFE9" />
      <path d="M184 36 Q168 62 134 92" stroke="#E5E1D8" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="184" cy="36" r="10" fill="#2A2826" stroke="#F2EFE9" strokeWidth="2" />
    </svg>
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
      THE 90&apos;S CAFE — SIDE A ANALOG TURNTABLE
    </div>
  </div>
);

export const TurntableSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  const [hasEntered, setHasEntered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [plinthFinish, setPlinthFinish] = useState<'walnut' | 'black'>('walnut');
  const [rpm, setRpm] = useState<33 | 45>(33);
  const [trackIndex, setTrackIndex] = useState(0);

  const activeTrack = TURNTABLE_TRACKS[trackIndex] ?? TURNTABLE_TRACKS[0];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
      },
      { rootMargin: '250px' }
    );

    if (shellRef.current) {
      observer.observe(shellRef.current);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });
    }, sectionRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Studio 3D Analog Turntable">
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.kicker}>02 / WEBGL 3D ANALOG PRESSING</div>
            <h2 className={styles.title}>
              DROP THE TONEARM.
              <br />
              TILT THE DECK.
            </h2>
            <p className={styles.desc}>
              Scroll to swing the S-shaped brushed chrome tonearm onto the micro-grooved 12-inch
              pressing. Click the deck controls below to swap speed, plinth finish, or vinyl track.
            </p>

            {/* Compact 3-Track Selector */}
            <div className={styles.trackSelector} role="radiogroup" aria-label="Select vinyl track">
              {TURNTABLE_TRACKS.map((tr, idx) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setTrackIndex(idx)}
                  className={`${styles.trackBtn} ${
                    idx === trackIndex ? styles.trackBtnActive : ''
                  }`}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Disc3 size={14} color={idx === trackIndex ? '#E59A3C' : 'currentColor'} />
                    {tr.shortNo}: {tr.title}
                  </span>
                  <span style={{ opacity: 0.75 }}>{tr.pairing}</span>
                </button>
              ))}
            </div>

            {/* Interactive Deck Controls */}
            <div className={styles.specs}>
              <button
                type="button"
                className={`${styles.specBox} ${styles.specInteractive}`}
                onClick={() => setPlinthFinish((p) => (p === 'walnut' ? 'black' : 'walnut'))}
                title="Click to toggle plinth finish"
              >
                <div className={styles.specLabel}>
                  <span>PLINTH FINISH</span>
                  <span className={styles.toggleHint}>[SWAP]</span>
                </div>
                <div className={styles.specVal}>
                  {plinthFinish === 'walnut' ? 'WALNUT WOOD #6E4730' : 'MATTE STAGE BLACK'}
                </div>
              </button>

              <div className={styles.specBox}>
                <div className={styles.specLabel}>CENTER LABEL</div>
                <div className={styles.specVal}>THE 90&apos;S CAFE — SIDE A</div>
              </div>

              <button
                type="button"
                className={`${styles.specBox} ${styles.specInteractive}`}
                onClick={() => setRpm((r) => (r === 33 ? 45 : 33))}
                title="Click to toggle 33⅓ or 45 RPM speed"
              >
                <div className={styles.specLabel}>
                  <span>PLAYBACK SPEED</span>
                  <span className={styles.toggleHint}>[TOGGLE]</span>
                </div>
                <div className={styles.specVal}>
                  {rpm === 33 ? '33 ⅓ RPM STEREO' : '45 RPM SINGLE'}
                </div>
              </button>

              <div className={styles.specBox}>
                <div className={styles.specLabel}>ACCOMPANIMENT</div>
                <div className={styles.specVal}>{activeTrack.pairing}</div>
              </div>
            </div>
          </div>

          <div
            ref={shellRef}
            className={styles.canvasShell}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
              pointer.current = { x: 0, y: 0 };
            }}
          >
            <div className={styles.hud}>
              <span>STUDIO 3D TURNTABLE • {activeTrack.shortNo}</span>
              <span>SCROLL + MOVE POINTER</span>
            </div>

            {hasEntered ? (
              <Suspense fallback={<TurntableFallback />}>
                <TurntableCanvas
                  scrollProgress={scrollProgress}
                  pointer={pointer}
                  plinthFinish={plinthFinish}
                  rpm={rpm}
                  activeTrack={activeTrack}
                  isInView={isInView}
                />
              </Suspense>
            ) : (
              <TurntableFallback />
            )}

            <div className={styles.hudBottom}>
              <div className={styles.ledBadge}>
                <span className={styles.ledDot} />
                <span>POWER ON • {rpm === 33 ? '33⅓' : '45'} RPM</span>
              </div>
              <span style={{ opacity: 0.8 }}>{activeTrack.title}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
