import React from 'react';
import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import styles from './ContactPage.module.css';

export const ContactPage: React.FC = () => {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${CAFE_INFO.name} ${CAFE_INFO.address}`
  )}`;

  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.kicker}>STATION COORDINATES • BHILAI</div>
        <h1 className={styles.title}>FIND SHIVAJI CHOWK.</h1>

        <div className={styles.grid}>
          <div className={styles.detailsCard}>
            <div>
              <div className={styles.block}>
                <div className={styles.blockLabel}>
                  <MapPin size={14} /> ADDRESS
                </div>
                <div className={styles.blockValue}>{CAFE_INFO.address}</div>
              </div>

              <div className={styles.block} style={{ marginTop: '1rem' }}>
                <div className={styles.blockLabel}>
                  <Clock size={14} /> OPENING HOURS
                </div>
                <div className={styles.blockValue}>{CAFE_INFO.timings}</div>
              </div>

              <div className={styles.block} style={{ marginTop: '1rem' }}>
                <div className={styles.blockLabel}>
                  <Phone size={14} /> PHONE &amp; WHATSAPP
                </div>
                <div className={styles.blockValue}>{CAFE_INFO.phone}</div>
              </div>

              <div style={{ marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                AMENITIES: 100% Pure Vegetarian • Vegan Options • Free Parking • Wheelchair
                Accessible • Live Music &amp; Sports Screening
              </div>
            </div>

            <div className={styles.actions}>
              <a href={`tel:${CAFE_INFO.phone.replace(/\s+/g, '')}`} className={styles.callBtn}>
                <Phone size={15} /> CALL CAFE
              </a>
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappRaw}`}
                target="_blank"
                rel="noreferrer"
                className={styles.waBtn}
              >
                <MessageCircle size={15} /> WHATSAPP US
              </a>
            </div>
          </div>

          <div className={styles.mapCard}>
            <div className={styles.mapGridBg}>
              <div className={styles.pinPulse}>
                <MapPin size={26} color="#FFFFFF" />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#E59A3C' }}>
                {CAFE_INFO.coordinates}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  marginTop: '0.35rem',
                }}
              >
                {CAFE_INFO.name.toUpperCase()}
              </div>
              <div style={{ fontSize: '0.88rem', color: '#CFC9BD', marginTop: '0.3rem' }}>
                Shivaji Chowk, Nehru Nagar East • Bhilai
              </div>

              <a href={mapsUrl} target="_blank" rel="noreferrer" className={styles.mapLink}>
                <Navigation size={14} /> OPEN IN GOOGLE MAPS ↗
              </a>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: '#CFC9BD',
              }}
            >
              <span>FREE PARKING AT GATE</span>
              <span>WHEELCHAIR FRIENDLY ENTRY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
