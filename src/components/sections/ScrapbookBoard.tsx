import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { RotateCcw } from 'lucide-react';
import { SCRAPBOOK_ITEMS } from '../../data/cafeData';
import { ImageWithFallback } from '../artwork/ImageWithFallback';
import styles from './ScrapbookBoard.module.css';

gsap.registerPlugin(Draggable);

export const ScrapbookBoard: React.FC = () => {
  const boardRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const draggablesRef = useRef<Draggable[]>([]);

  const applyInitialPositions = (animate = false) => {
    const isNarrow = window.innerWidth < 760;
    SCRAPBOOK_ITEMS.forEach((item, idx) => {
      const el = itemRefs.current[idx];
      if (!el) return;
      const x = isNarrow ? (idx % 2) * 145 + 14 : item.initialX;
      const y = isNarrow ? Math.floor(idx / 2) * 195 + 16 : item.initialY;

      if (animate) {
        gsap.to(el, {
          x,
          y,
          rotation: item.rotate,
          duration: 0.55,
          ease: 'back.out(1.4)',
        });
      } else {
        gsap.set(el, {
          x,
          y,
          rotation: item.rotate,
        });
      }
    });
  };

  useEffect(() => {
    if (!boardRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        applyInitialPositions(false);
        draggablesRef.current = Draggable.create('.js-scrap-item', {
          bounds: boardRef.current,
          inertia: false,
          edgeResistance: 0.72,
          zIndexBoost: true,
          onPress() {
            gsap.to(this.target, { scale: 1.04, duration: 0.15 });
          },
          onRelease() {
            gsap.to(this.target, { scale: 1, duration: 0.2 });
          },
        });

        return () => {
          draggablesRef.current.forEach((d) => d.kill());
          draggablesRef.current = [];
        };
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.set('.js-scrap-item', { clearProps: 'transform,x,y,rotation,zIndex' });
      });
    }, boardRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className={styles.section} aria-label="Interactive 90s Scrapbook Board">
      <div className="container">
        <div className={styles.topBar}>
          <div>
            <div className={styles.kicker}>05 / INTERACTIVE 90S SCRAPBOOK</div>
            <h2 className={styles.title}>
              DRAG, TOSS &amp; STACK
              <br />
              CHAPTER 2 MEMORIES.
            </h2>
          </div>

          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => applyInitialPositions(true)}
          >
            <RotateCcw size={14} /> RESET BOARD
          </button>
        </div>

        <div ref={boardRef} className={styles.boardSurface}>
          <div className={styles.boardHint}>DRAG ANY POLAROID, CASSETTE OR TICKET ✥</div>

          {SCRAPBOOK_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`js-scrap-item ${styles.scrapItem}`}
            >
              {item.type === 'polaroid' && (
                <div className={styles.polaroid}>
                  <ImageWithFallback
                    src={item.image ?? ''}
                    alt={item.title}
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.tag}
                    className={styles.polaroidPhoto}
                  />
                  <div className={styles.scrapTag}>{item.tag}</div>
                  <div className={styles.scrapTitle}>{item.title}</div>
                  <div className={styles.scrapCaption}>{item.caption}</div>
                </div>
              )}

              {item.type === 'cassette' && (
                <div className={styles.cassette}>
                  <div className={styles.cassetteTapeStrip}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.62rem',
                        fontWeight: 700,
                      }}
                    >
                      {item.tag}
                    </div>
                    <div className={styles.scrapTitle}>{item.title}</div>
                    <div className={styles.cassetteSpools}>
                      <div className={styles.spool} />
                      <div className={styles.spool} />
                    </div>
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#cfc9bd' }}>{item.caption}</div>
                </div>
              )}

              {item.type === 'ticket' && (
                <div className={styles.ticket}>
                  <div className={styles.scrapTag}>{item.tag}</div>
                  <div className={styles.scrapTitle}>{item.title}</div>
                  <div className={styles.scrapCaption}>{item.caption}</div>
                </div>
              )}

              {item.type === 'stamp' && (
                <div className={styles.stamp}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.08em',
                      color: '#E59A3C',
                    }}
                  >
                    {item.tag}
                  </div>
                  <div className={styles.scrapTitle} style={{ fontSize: '0.92rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.68rem', opacity: 0.9 }}>{item.caption}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
