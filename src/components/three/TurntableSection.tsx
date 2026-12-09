import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
      <line x1="184" y1="36" x2="132" y2="92" stroke="#E5E1D8" strokeWidth="4" strokeLinecap="round" />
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
  const [shouldRender3D, setShouldRender3D] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 640);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender3D(true);
          observer.disconnect();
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
    <section ref={sectionRef} className={styles.section} aria-label="3D Turntable Deck">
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
              Move your cursor over the walnut plinth or scroll past to lower the stylus onto our
              custom Malgudi Red 12-inch pressing and lift the record layers in 3D space.
            </p>
            <div className={styles.specs}>
              <div className={styles.specBox}>
                <div className={styles.specLabel}>PLINTH FINISH</div>
                <div className={styles.specVal}>WALNUT WOOD #6E4730</div>
              </div>
              <div className={styles.specBox}>
                <div className={styles.specLabel}>CENTER LABEL</div>
                <div className={styles.specVal}>THE 90&apos;S CAFE — SIDE A</div>
              </div>
              <div className={styles.specBox}>
                <div className={styles.specLabel}>PLAYBACK SPEED</div>
                <div className={styles.specVal}>33 ⅓ RPM STEREO</div>
              </div>
              <div className={styles.specBox}>
                <div className={styles.specLabel}>ACCOMPANIMENT</div>
                <div className={styles.specVal}>ESPRESSO AFFOGATO</div>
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
              <span>3D TURNTABLE • SIDE A</span>
              <span>SCROLL + MOVE POINTER</span>
            </div>

            {shouldRender3D && !isMobile ? (
              <Suspense fallback={<TurntableFallback />}>
                <TurntableCanvas scrollProgress={scrollProgress} pointer={pointer} />
              </Suspense>
            ) : (
              <TurntableFallback />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
