import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import { CAFE_INFO, GUEST_REVIEWS } from '../../data/cafeData';
import { ImageWithFallback } from '../artwork/ImageWithFallback';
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
        stagger: 0.12,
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
    <section ref={sectionRef} className={styles.section} aria-label="Bhilai Guest Reviews">
      <div className="container">
        <div className="ink-divider" style={{ marginBottom: '2.25rem' }} aria-hidden="true" />
        <div className={styles.headerRow}>
          <div>
            <div className={styles.kicker}>06 / BHILAI LINER NOTES</div>
            <h2 className={styles.title}>
              STORIES FROM
              <br />
              SHIVAJI CHOWK.
            </h2>
          </div>
          <Link to="/reserve" className="stamp-pill stamp-pill--red">
            BOOK A BOOTH OR BIRTHDAY JAM ↗
          </Link>
        </div>

        <div className={styles.layoutGrid}>
          <div className={`${styles.photoCard} frame-4px`}>
            <ImageWithFallback
              src={CAFE_INFO.photoSlots.vinylWall}
              alt="Real interior of The 90's Cafe Chapter 2 showing the vinyl wall and green acoustic guitar stage"
              fallbackTitle="VINYL WALL & GREEN GUITAR STAGE"
              fallbackSubtitle="public/images/vinyl-wall.jpg"
              className={styles.wallPhoto}
            />
            <div className={styles.photoFooter}>
              <span>REAL INTERIOR • VINYL WALL &amp; STAGE</span>
              <span style={{ color: '#E59A3C' }}>BHILAI, CG</span>
            </div>
          </div>

          <div className={styles.reviewsStack}>
            {GUEST_REVIEWS.map((rev) => (
              <article key={rev.id} className={`js-review-card ${styles.reviewCard}`}>
                <div className={styles.reviewMeta}>
                  <span>{rev.date}</span>
                  <span className={styles.stars} aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} size={13} fill="#E59A3C" color="#E59A3C" />
                    ))}
                  </span>
                </div>
                <p className={styles.quote}>&ldquo;{rev.quote}&rdquo;</p>
                <div className={styles.guestRow}>
                  <span>
                    <strong>{rev.guest}</strong> • {rev.handle}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>ORDERED: {rev.ordered}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
