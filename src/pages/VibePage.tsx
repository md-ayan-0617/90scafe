import React from 'react';
import { CAFE_INFO } from '../data/cafeData';
import { ImageWithFallback } from '../components/artwork/ImageWithFallback';
import { Cafe360Tour } from '../components/Cafe360Tour';
import { ScrapbookBoard } from '../components/sections/ScrapbookBoard';
import { AcousticStageSection } from '../components/sections/AcousticStageSection';
import styles from './VibePage.module.css';

export const VibePage: React.FC = () => {
  return (
    <div className={styles.page}>
      <section className={styles.heroBand}>
        <div className="container">
          <div className={styles.kicker}>INSIDE CHAPTER 2 • REAL BHILAI INTERIORS</div>
          <h1 className={styles.title}>THE 90S VIBE ARCHIVE.</h1>
          <p className={styles.lead}>
            From our 24-frame vinyl checkerboard wall and emerald-green acoustic stage to the
            hand-inked Malgudi railway station mural above quilted cognac leather booths — every
            corner of {CAFE_INFO.name} is built for unhurried conversation.
          </p>

          <div className={styles.galleryGrid}>
            <article className={styles.galleryCard}>
              <ImageWithFallback
                src={CAFE_INFO.photoSlots.vinylWall}
                alt="Vinyl wall and green acoustic guitar stage at The 90's Cafe Chapter 2"
                fallbackTitle="VINYL WALL & GREEN GUITAR STAGE"
                fallbackSubtitle="public/images/vinyl-wall.jpg"
                className={styles.galleryImg}
              />
              <div className={styles.galleryBody}>
                <div className="stamp-pill" style={{ marginBottom: '0.6rem' }}>
                  ZONE 01 • MAIN WALL &amp; STAGE
                </div>
                <h2 className={styles.galleryTitle}>VINYL WALL &amp; WALNUT STAGE</h2>
                <p className={styles.galleryText}>
                  Matte-black track-lit ceiling shining over 3 rows of framed vinyl records and 90s
                  Indian music legends, anchored by our wooden bench tables and live guitar corner.
                </p>
              </div>
            </article>

            <article className={styles.galleryCard}>
              <ImageWithFallback
                src={CAFE_INFO.photoSlots.malgudiMural}
                alt="Malgudi Days hand-drawn wall mural and leather booths at The 90's Cafe Chapter 2"
                fallbackTitle="MALGUDI STATION MURAL"
                fallbackSubtitle="public/images/malgudi-mural.jpg"
                className={styles.galleryImg}
              />
              <div className={styles.galleryBody}>
                <div className="stamp-pill stamp-pill--red" style={{ marginBottom: '0.6rem' }}>
                  ZONE 02 • MALGUDI BOOTHS
                </div>
                <h2 className={styles.galleryTitle}>MALGUDI INK MURAL &amp; BOOTHS</h2>
                <p className={styles.galleryText}>
                  Swami&apos;s red kite, Malgudi station clock, and &ldquo;ता ना ना ताना ना ना...&rdquo;
                  drawn directly in crisp black ink above quilted cognac saddle-leather seating.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.amenitiesBand}>
        <div className="container">
          <div className={styles.amenitiesGrid}>
            <div className={styles.amenityBox}>
              <div className={styles.amenityTag}>SEATING</div>
              <h3 className={styles.amenityTitle}>INDOOR &amp; GROUP BOOTHS</h3>
              <p className={styles.amenityDesc}>
                Walnut bench tables for quick espresso dates plus quilted leather booths for
                birthdays.
              </p>
            </div>
            <div className={styles.amenityBox}>
              <div className={styles.amenityTag}>MATCH NIGHTS</div>
              <h3 className={styles.amenityTitle}>SPORTS SCREENING</h3>
              <p className={styles.amenityDesc}>
                Big-screen cricket and football screenings paired with pure-veg platters.
              </p>
            </div>
            <div className={styles.amenityBox}>
              <div className={styles.amenityTag}>CONVENIENCE</div>
              <h3 className={styles.amenityTitle}>FREE PARKING</h3>
              <p className={styles.amenityDesc}>
                Hassle-free parking right at Shivaji Chowk, Nehru Nagar East.
              </p>
            </div>
            <div className={styles.amenityBox}>
              <div className={styles.amenityTag}>ACCESSIBILITY</div>
              <h3 className={styles.amenityTitle}>WHEELCHAIR ACCESSIBLE</h3>
              <p className={styles.amenityDesc}>
                Step-friendly layout and wide aisle clearance for every guest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Cafe360Tour enablePin={false} />
      <ScrapbookBoard />
      <AcousticStageSection />
    </div>
  );
};
