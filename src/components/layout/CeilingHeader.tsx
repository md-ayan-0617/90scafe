import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { CAFE_INFO } from '../../data/cafeData';
import { useCafeStore } from '../../store/useCafeStore';
import styles from './CeilingHeader.module.css';

export const CeilingHeader: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { nightMode, toggleNightMode } = useCafeStore();

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandGroup}>
          <Link to="/" className={styles.brand} onClick={closeDrawer}>
            <span className={styles.vinylDot} aria-hidden="true" />
            <span>{CAFE_INFO.shortName}</span>
          </Link>
          <span className={styles.openBadge} title={CAFE_INFO.timings}>
            <span className={styles.pulseDot} aria-hidden="true" />
            OPEN 11AM–11PM
          </span>
        </div>

        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink
            to="/menu"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            MENU
          </NavLink>
          <NavLink
            to="/vibe"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            VIBE
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            CONTACT
          </NavLink>
          <Link to="/reserve" className={styles.reserveBtn}>
            RESERVE TABLE ↗
          </Link>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.themeBtn}
            onClick={toggleNightMode}
            aria-label={nightMode ? 'Switch to Daylight Plaster Mode' : 'Switch to Late Night Track-Light Mode'}
            title={nightMode ? 'Plaster & Ink Daylight' : 'Late Night Track-Light Mode'}
          >
            {nightMode ? <Sun size={14} color="#E59A3C" /> : <Moon size={14} color="#E59A3C" />}
            <span className={styles.themeLabel}>
              {nightMode ? 'DAYLIGHT' : 'TRACK-LIGHT'}
            </span>
          </button>

          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div className={`${styles.mobileDrawer} ${drawerOpen ? styles.mobileDrawerOpen : ''}`}>
        <NavLink to="/" className={styles.navLink} onClick={closeDrawer}>
          HOME — VINYL WALL
        </NavLink>
        <NavLink to="/menu" className={styles.navLink} onClick={closeDrawer}>
          MENU — PURE VEG & VEGAN
        </NavLink>
        <NavLink to="/vibe" className={styles.navLink} onClick={closeDrawer}>
          VIBE — SCRAPBOOK & STAGE
        </NavLink>
        <NavLink to="/contact" className={styles.navLink} onClick={closeDrawer}>
          CONTACT — SHIVAJI CHOWK
        </NavLink>
        <Link to="/reserve" className={styles.reserveBtn} onClick={closeDrawer}>
          RESERVE TABLE ↗
        </Link>
      </div>

      {/* Subtle warm track-light cones cast downward */}
      <div className={styles.spotlights} aria-hidden="true" />
    </header>
  );
};
