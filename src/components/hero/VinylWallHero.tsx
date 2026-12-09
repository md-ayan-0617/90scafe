import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Disc3, Guitar, ArrowDown } from 'lucide-react';
import { CAFE_INFO, VINYL_WALL_TILES } from '../../data/cafeData';
import { useCafeStore } from '../../store/useCafeStore';
import { VinylTileArt } from '../artwork/VinylTileArt';
import styles from './VinylWallHero.module.css';

gsap.registerPlugin(ScrollTrigger);

export const VinylWallHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackReadoutRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const { activeVinylId, setActiveVinylId } = useCafeStore();
  const activeTile =
    VINYL_WALL_TILES.find((t) => t.id === activeVinylId) ?? VINYL_WALL_TILES[1];

  const row1 = VINYL_WALL_TILES.filter((t) => t.row === 1);
  const row2 = VINYL_WALL_TILES.filter((t) => t.row === 2);
  const row3 = VINYL_WALL_TILES.filter((t) => t.row === 3);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Stagger entrance of the checkerboard wall tiles
      gsap.from('.js-wall-tile', {
        scale: 0.92,
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: { amount: 0.4, from: 'center' },
        ease: 'power3.out',
      });

      // Desktop & Tablet (min-width: 768px): GSAP Pinned Horizontal Scroll Wall
      mm.add('(min-width: 768px)', () => {
        const getDistance = (rowEl: HTMLDivElement | null) => {
          if (!rowEl) return -600;
          const delta = rowEl.scrollWidth - window.innerWidth + 120;
          return -Math.max(320, delta);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top 64px',
            end: '+=2200',
            pin: true,
            anticipatePin: 1,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const step = Math.min(8, Math.max(1, Math.floor(self.progress * 8) + 1));
              if (trackReadoutRef.current) {
                trackReadoutRef.current.textContent = `TRACK ${String(step).padStart(2, '0')} / 08`;
              }
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, {
                  scaleX: Math.max(0.06, self.progress),
                });
              }
            },
          },
        });

        // Multi-layer row-by-row horizontal parallax speeds (1.0x, 0.85x, 1.15x)
        tl.to(
          row1Ref.current,
          { x: () => getDistance(row1Ref.current) * 1.0, ease: 'none' },
          0
        )
          .to(
            row2Ref.current,
            { x: () => getDistance(row2Ref.current) * 0.85, ease: 'none' },
            0
          )
          .to(
            row3Ref.current,
            { x: () => getDistance(row3Ref.current) * 1.15, ease: 'none' },
            0
          )
          .to('.js-vinyl-spin-scroll', { rotation: 720, ease: 'none' }, 0);

        // Giant Headline Variable Font Stretch + Kinetic Counter-Drift
        if (headlineRef.current) {
          tl.fromTo(
            headlineRef.current,
            { fontVariationSettings: "'wdth' 85, 'wght' 900", x: 0 },
            { fontVariationSettings: "'wdth' 125, 'wght' 900", x: 24, ease: 'none' },
            0
          );
        }
      });

      // Mobile (< 768px): No pinning; gentle non-blocking scroll parallax
      mm.add('(max-width: 767px)', () => {
        gsap.to('.js-vinyl-spin-scroll', {
          rotation: 360,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    }, heroRef);

    // Subtle pointer tilt on fine-pointer desktop (>= 1024px)
    const wallEl = wallRef.current;
    const isDesktopPointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 1024px)'
    ).matches;

    if (!wallEl || !isDesktopPointer) {
      return () => {
        mm.revert();
        ctx.revert();
      };
    }

    const yTo = gsap.quickTo(wallEl, 'y', { duration: 0.5, ease: 'power3.out' });

    const handlePointerMove = (e: PointerEvent) => {
      const rect = wallEl.getBoundingClientRect();
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      yTo(ny * -8);
    };

    const handlePointerLeave = () => {
      yTo(0);
    };

    const heroEl = heroRef.current;
    heroEl.addEventListener('pointermove', handlePointerMove);
    heroEl.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const renderRow = (tiles: typeof row1, ref: React.RefObject<HTMLDivElement | null>) => (
    <div ref={ref} className={styles.tileRow}>
      {tiles.map((tile) => {
        const isSpinning = tile.kind === 'vinyl' && activeVinylId === tile.id;
        return (
          <button
            key={tile.id}
            type="button"
            onClick={() => setActiveVinylId(tile.id)}
            className={`js-wall-tile ${styles.tileFrame} ${
              tile.kind === 'frame' ? styles.frameTile : ''
            } ${activeVinylId === tile.id ? styles.tileActive : ''}`}
            aria-label={`${tile.title} — ${tile.subtitle}`}
          >
            <div
              className={tile.kind === 'vinyl' ? 'js-vinyl-spin-scroll' : ''}
              style={{ width: '100%', height: '100%' }}
            >
              <VinylTileArt tile={tile} isSpinning={isSpinning} />
            </div>

            {isSpinning && (
              <div className={styles.eqBars} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            )}

            <div className={styles.tileOverlay}>
              <strong>{tile.title}</strong>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Vinyl & Food Checkerboard Wall">
      <div className={`brick-edge ${styles.brickStrip}`} aria-hidden="true" />

      <div className={`container ${styles.topMeta}`}>
        <div className={styles.motifText}>
          <span>ता ना ना ताना ना ना ना...</span>
          <span className={styles.motifSub}>• SIDE A / VINYL WALL</span>
          <span ref={trackReadoutRef} className={styles.trackReadout}>
            TRACK 01 / 08
          </span>
        </div>
        <div className={styles.motifSub}>
          OPEN TODAY: 11:00 AM – 11:00 PM • SHIVAJI CHOWK, BHILAI
        </div>
      </div>

      {/* Centerpiece 12-Col x 3-Row Horizontal Checkerboard Wall */}
      <div className={styles.wallStage}>
        <div ref={wallRef} className={styles.rowsWrap}>
          {renderRow(row1, row1Ref)}
          {renderRow(row2, row2Ref)}
          {renderRow(row3, row3Ref)}
        </div>
      </div>

      {/* Oversized Overlapping Kinetic Typography */}
      <div className={`container ${styles.headlineArea}`}>
        <div className={styles.headlineRow}>
          <h1 ref={headlineRef} className={styles.heroTitle}>
            WE SERVE <span className={styles.redWord}>90S</span>
            <br />
            MEMORIES.
          </h1>

          <div className={styles.heroRightCol}>
            <span className={styles.subBadge}>{CAFE_INFO.dietary.toUpperCase()} • BHILAI</span>
            <p className={styles.heroCaption}>
              Scroll to glide through our 36-frame Vinyl &amp; Pure-Veg Gallery Wall. Click any
              record to spin a 90s classic while sipping hot espresso affogato.
            </p>
            <div className={styles.heroCtas}>
              <Link to="/menu" className={styles.primaryCta}>
                EXPLORE PURE VEG MENU →
              </Link>
              <Link to="/reserve" className={styles.secondaryCta}>
                BOOK YOUR TABLE
              </Link>
              <a href="#cafe-360-tour" className={styles.secondaryCta}>
                360° WALKTHROUGH ↓
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Walnut Acoustic Stage Strip + Horizontal Scrub Progress Bar */}
      <div className={`walnut-surface ${styles.walnutBar}`}>
        <div className={`container ${styles.walnutInner}`}>
          <div className={styles.nowSpinning}>
            <Disc3 size={15} color="#E59A3C" />
            <span>
              NOW SPINNING: <strong>{activeTile.title}</strong> ({activeTile.year})
            </span>
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Guitar size={15} color="#A8E6CF" />
            <span>GREEN GUITAR STAGE • LIVE ACOUSTIC &amp; MATCH NIGHTS</span>
          </div>

          <a href="#cafe-360-tour" className={styles.scrollPrompt}>
            <span>SCROLL TO PAN VINYL WALL</span>
            <ArrowDown size={15} />
          </a>
        </div>

        <div className={styles.progressTrack} aria-hidden="true">
          <div ref={progressBarRef} className={styles.progressFill} />
        </div>
      </div>
    </section>
  );
};
