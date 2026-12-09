import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Star } from 'lucide-react';
import { CAFE_INFO, GUEST_REVIEWS } from '../../data/cafeData';
import styles from './ReviewsSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export const ReviewsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.js-review-card', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Bhilai Diner Reviews">
      <div className="container">
        <div className="ink-divider" style={{ marginBottom: '2.25rem' }} aria-hidden="true" />
        <div className={styles.headerRow}>
          <div>
            <div className={styles.kicker}>06 / DINER REVIEWS WALL • BHILAI</div>
            <h2 className={styles.title}>
              STORIES FROM
              <br />
              SHIVAJI CHOWK.
            </h2>
            <div className={styles.ratingBadge}>
              RATED {CAFE_INFO.rating} ACROSS {CAFE_INFO.reviewCount.toUpperCase()} IN BHILAI
            </div>
          </div>
          <Link to="/reserve" className="stamp-pill stamp-pill--red">
            BOOK A BOOTH OR BIRTHDAY JAM ↗
          </Link>
        </div>

        <div className={styles.reviewsGrid}>
          {GUEST_REVIEWS.map((rev) => (
            <article key={rev.id} className={`js-review-card ${styles.reviewCard}`}>
              <div>
                <div className={styles.reviewMeta}>
                  <span>{rev.date}</span>
                  <span className={styles.stars} aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} size={13} fill="#E59A3C" color="#E59A3C" />
                    ))}
                  </span>
                </div>
                <p className={styles.quote}>&ldquo;{rev.quote}&rdquo;</p>
              </div>
              <div className={styles.guestRow}>
                <span>
                  <strong>{rev.guest}</strong> • {rev.handle}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>ORDERED: {rev.ordered}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Practical Info & Amenities Strip */}
        <div className={styles.amenitiesBar}>
          <div className={styles.amenitiesTitle}>
            PRACTICAL INFO &amp; AMENITIES • {CAFE_INFO.timings.toUpperCase()}
          </div>
          <div className={styles.amenitiesGrid}>
            {CAFE_INFO.features.map((feat) => (
              <div key={feat} className={styles.amenityChip}>
                <Check size={14} color="#2FB37C" />
                <span>{feat.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
