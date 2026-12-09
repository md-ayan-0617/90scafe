import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export const NotFoundPage: React.FC = () => {
  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <svg viewBox="0 0 120 120" className={styles.disc} aria-hidden="true">
          <circle cx="60" cy="60" r="56" fill="#141414" />
          <circle cx="60" cy="60" r="46" fill="none" stroke="#2D2B28" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="35" fill="none" stroke="#2D2B28" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="20" fill="#D93829" />
          <text
            x="60"
            y="63"
            textAnchor="middle"
            fill="#F2EFE9"
            fontSize="10"
            fontFamily="Space Mono, monospace"
            fontWeight="700"
          >
            404
          </text>
          <path d="M84 22 L66 52" stroke="#F2EFE9" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        <div className={styles.code}>ERROR 404 • STATIC ON CHANNEL</div>
        <h1 className={styles.title}>NO SIGNAL / FLIP TO SIDE B</h1>
        <p className={styles.text}>
          Looks like this groove doesn&apos;t exist on our vinyl pressing. Drop back onto the main
          Vinyl Wall or browse our 100% Pure Veg Menu.
        </p>

        <Link to="/" className={styles.homeBtn}>
          RETURN TO SIDE A (HOME) →
        </Link>
      </div>
    </section>
  );
};
