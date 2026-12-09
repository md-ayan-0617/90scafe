import React from 'react';
import { MapPin, Phone, Clock, Navigation, MessageCircle, Compass } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import styles from './ContactPage.module.css';

export const ContactPage: React.FC = () => {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${CAFE_INFO.name} ${CAFE_INFO.address}`
  )}`;
  const embedMapUrl =
    'https://maps.google.com/maps?q=21.2096714,81.3260478+(The+90%27s+Cafe,+Shivaji+Chowk,+Bhilai)&t=&z=17&output=embed';

  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.kicker}>STATION COORDINATES • BHILAI</div>
        <h1 className={styles.title}>FIND US AT SHIVAJI CHOWK.</h1>

        <div className={styles.grid}>
          <div className={styles.detailsCard}>
            <div>
              <div className={styles.block}>
                <div className={styles.blockLabel}>
                  <MapPin size={14} /> ADDRESS
                </div>
                <div className={styles.blockValue}>{CAFE_INFO.address}</div>
                <p className={styles.noteText}>
                  <strong>Landmark Directions:</strong> Just off Nehru Nagar Square along the main
                  Civic Centre – Nehru Nagar East route at Shivaji Chowk. Look for our matte-black
                  facade and warm tungsten track lights.
                </p>
              </div>

              <div className={styles.block} style={{ marginTop: '1rem' }}>
                <div className={styles.blockLabel}>
                  <Clock size={14} /> OPENING HOURS
                </div>
                <div className={styles.blockValue}>{CAFE_INFO.timings}</div>
                <p className={styles.noteText}>
                  Daily Sunset Chai &amp; Garlic Bread Happy Hours: 4:00 PM – 7:00 PM. Friday
                  Acoustic Jam: 8:00 PM onwards.
                </p>
              </div>

              <div className={styles.block} style={{ marginTop: '1rem' }}>
                <div className={styles.blockLabel}>
                  <Phone size={14} /> PHONE &amp; WHATSAPP
                </div>
                <div className={styles.blockValue}>{CAFE_INFO.phone}</div>
              </div>

              <div style={{ marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                <div className={styles.blockLabel}>
                  <Compass size={14} /> PARKING &amp; ACCESSIBILITY
                </div>
                <div>
                  Free dedicated 2-wheeler &amp; car parking right outside the gate • Wheelchair
                  accessible ground entry • High-speed Wi-Fi • UPI, Cards &amp; NFC accepted.
                </div>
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
            <iframe
              src={embedMapUrl}
              title="The 90's Cafe Shivaji Chowk Bhilai Google Map"
              className={styles.mapFrame}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className={styles.mapFooter}>
              <span>{CAFE_INFO.coordinates}</span>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className={styles.mapLink}>
                <Navigation size={14} /> OPEN IN GOOGLE MAPS ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
