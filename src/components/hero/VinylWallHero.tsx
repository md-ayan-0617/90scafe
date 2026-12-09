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
        scale: 0.9,
        opacity: 0,
        y: 14,
        duration: 0.55,
        stagger: { amount: 0.45, from: 'center' },
        ease: 'power3.out',
      });

      // Desktop-only (1024px+): horizontal parallax rows, pointer tilt & variable font scrub
      mm.add('(min-width: 1024px)', () => {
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

        gsap.to(row1Ref.current, {
          x: -65,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to(row2Ref.current, {
          x: 65,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to(row3Ref.current, {
          x: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        if (headlineRef.current) {
          gsap.to(headlineRef.current, {
            fontVariationSettings: "'wdth' 125, 'wght' 900",
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: '20% top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      });
    }, heroRef);

    // Interactive cursor tilt only on fine-pointer desktop (>= 1024px)
    const wallEl = wallRef.current;
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches;
    if (!wallEl || !isDesktopPointer) {
      return () => {
        mm.revert();
        ctx.revert();
      };
    }

    const xTo = gsap.quickTo(wallEl, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(wallEl, 'y', { duration: 0.5, ease: 'power3.out' });

    const handlePointerMove = (e: PointerEvent) => {
      const rect = wallEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * -16);
      yTo(ny * -10);
    };

    const handlePointerLeave = () => {
      xTo(0);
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
    <section ref={heroRef} className={styles.hero} aria-label="Vinyl & Legend Checkerboard Wall">
      {/* Left exposed terracotta brick edge matching interior photo */}
      <div className={`brick-edge ${styles.brickStrip}`} aria-hidden="true" />

      <div className={`container ${styles.topMeta}`}>
        <div className={styles.motifText}>
          <span>ता ना ना ताना ना ना ना...</span>
          <span className={styles.motifSub}>• SIDE A / VINYL WALL</span>
        </div>
        <div className={styles.motifSub}>
          OPEN TODAY: 11:00 AM – 11:00 PM • SHIVAJI CHOWK, BHILAI
        </div>
      </div>

      {/* Centerpiece 3-Row Checkerboard Wall */}
      <div className={styles.wallStage}>
        <div ref={wallRef} className={styles.rowsWrap}>
          {renderRow(row1, row1Ref)}
          {renderRow(row2, row2Ref)}
          {renderRow(row3, row3Ref)}
        </div>
      </div>

      {/* Oversized Overlapping Typography */}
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
              Click any vinyl record on our wall to spin a 90s classic. Step into hand-inked
              Malgudi nostalgia, hot espresso affogato &amp; weekend acoustic sessions.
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

      {/* Bottom Walnut Acoustic Stage Strip */}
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
            <span>SCROLL TO PAN 360° TOUR</span>
            <ArrowDown size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};
