import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from '../data/cafeData';
import { useCafeStore, type MenuCategory } from '../store/useCafeStore';
import { DishVisual } from '../components/artwork/DishVisual';
import styles from './MenuPage.module.css';

gsap.registerPlugin(Flip);

export const MenuPage: React.FC = () => {
  const { activeCategory, setActiveCategory } = useCafeStore();
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const [hoveredDish, setHoveredDish] = useState<MenuItem | null>(null);
  const [expandedDishId, setExpandedDishId] = useState<string | null>(null);

  const visibleItems =
    activeCategory === 'ALL TRACKS'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleSelectCategory = (cat: MenuCategory) => {
    if (cat === activeCategory) return;
    if (listRef.current) {
      flipStateRef.current = Flip.getState(listRef.current.querySelectorAll('.js-flip-row'));
    }
    setActiveCategory(cat);
  };

  // Effect 4: Menu Category Filtering with GSAP FLIP
  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!flipStateRef.current || prefersReduced || !listRef.current) {
      flipStateRef.current = null;
      return;
    }

    const state = flipStateRef.current;
    flipStateRef.current = null;

    const ctx = gsap.context(() => {
      Flip.from(state, {
        targets: '.js-flip-row',
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.025,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, y: 16, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.02 }
          ),
        onLeave: (elements) =>
          gsap.to(elements, { opacity: 0, scale: 0.96, duration: 0.2 }),
      });
    }, listRef);

    return () => ctx.revert();
  }, [activeCategory]);

  // Effect 5: Floating Polaroid Preview tracking pointer
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!previewRef.current) return;
    gsap.to(previewRef.current, {
      x: e.clientX + 24,
      y: e.clientY - 115,
      duration: 0.28,
      ease: 'power3.out',
    });
  };

  return (
    <section className={styles.page} onMouseMove={handleMouseMove}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <div className={styles.kicker}>SIDE A &amp; SIDE B • PURE VEGETARIAN KITCHEN</div>
            <h1 className={styles.title}>THE 90&apos;S TRACKLIST MENU.</h1>
            <p className={styles.subtitle}>
              Filter tracks by mood. Hover any row to pull its flash Polaroid from the sleeve.
              Every single dish is 100% Pure Vegetarian with dedicated Vegan options.
            </p>
          </div>

          <div className={styles.stampBox}>
            <span className="stamp-pill stamp-pill--red">100% PURE VEG.</span>
            <span className="stamp-pill stamp-pill--green">VEGAN FRIENDLY.</span>
            <span className="stamp-pill">11AM – 11PM</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className={styles.tabs} role="tablist" aria-label="Menu categories">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => handleSelectCategory(cat)}
              className={`${styles.tabBtn} ${
                activeCategory === cat ? styles.tabBtnActive : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GSAP FLIP Menu List */}
        <div ref={listRef} className={styles.listWrap}>
          {visibleItems.map((item) => {
            const isExpanded = expandedDishId === item.id;
            return (
              <article
                key={item.id}
                data-flip-id={item.id}
                className={`js-flip-row ${styles.menuRow} ${isExpanded ? styles.menuRowExpanded : ''}`}
                onMouseEnter={() => setHoveredDish(item)}
                onMouseLeave={() => setHoveredDish(null)}
                onClick={() =>
                  setExpandedDishId((prev) => (prev === item.id ? null : item.id))
                }
              >
                <div className={styles.trackCol}>{item.trackNo}</div>

                <div className={styles.dishTitleCol}>
                  <h2 className={styles.dishName}>{item.name}</h2>
                  <div className={styles.tagLine}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`${styles.miniTag} ${
                          tag.includes('VEGAN') ? styles.veganTag : ''
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className={styles.descCol}>{item.description}</p>

                <div className={styles.priceCol}>
                  ₹{item.price}
                  <span className={styles.prepSub}>PREP: {item.prepTime}</span>
                  <span className={styles.tapHint}>
                    {isExpanded ? 'HIDE PHOTO ▲' : 'TAP PHOTO ▼'}
                  </span>
                </div>

                {isExpanded && (
                  <div className={styles.inlineExpanded}>
                    <div className={styles.inlinePolaroid}>
                      <DishVisual item={item} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Floating Polaroid Preview (Desktop Fine Pointer Only) */}
      <div
        ref={previewRef}
        className={`desktop-only-cursor ${styles.floatingPreview} ${
          hoveredDish ? styles.floatingPreviewVisible : ''
        }`}
        aria-hidden="true"
      >
        {hoveredDish && <DishVisual item={hoveredDish} />}
      </div>
    </section>
  );
};
