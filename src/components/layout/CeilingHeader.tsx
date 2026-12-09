import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { CAFE_INFO } from '../../data/cafeData';
import { useCafeStore } from '../../store/useCafeStore';
import styles from './CeilingHeader.module.css';

export const CeilingHeader: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { nightMode, toggleNightMode } = useCafeStore();

  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandGroup}>
          <Link to="/" className={styles.brand} onClick={closeDrawer}>
            <span className={styles.vinylDot} aria-hidden="true" />
            <span className={styles.brandFull}>{CAFE_INFO.shortName}</span>
            <span className={styles.brandShort}>THE 90&apos;S CAFE</span>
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
            aria-label={
              nightMode ? 'Switch to Daylight Plaster Mode' : 'Switch to Late Night Track-Light Mode'
            }
            title={nightMode ? 'Plaster & Ink Daylight' : 'Late Night Track-Light Mode'}
          >
            {nightMode ? <Sun size={15} color="#E59A3C" /> : <Moon size={15} color="#E59A3C" />}
            <span className={styles.themeLabel}>
              {nightMode ? 'DAYLIGHT' : 'TRACK-LIGHT'}
            </span>
          </button>

          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? '[ CLOSE × ]' : '[ MENU + ]'}
          </button>
        </div>
      </div>

      {/* Full-Screen 100dvh Mobile Navigation Overlay */}
      <div
        className={`${styles.mobileOverlay} ${drawerOpen ? styles.mobileOverlayOpen : ''}`}
        role="dialog"
        aria-modal={drawerOpen}
        aria-label="Mobile Navigation"
      >
        <div className={styles.mobileNavList}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ''}`
            }
            onClick={closeDrawer}
          >
            <span>01 / VINYL WALL</span>
            <span>→</span>
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) =>
              `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ''}`
            }
            onClick={closeDrawer}
          >
            <span>02 / PURE VEG MENU</span>
            <span>→</span>
          </NavLink>
          <NavLink
            to="/vibe"
            className={({ isActive }) =>
              `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ''}`
            }
            onClick={closeDrawer}
          >
            <span>03 / VIBE &amp; 360° TOUR</span>
            <span>→</span>
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ''}`
            }
            onClick={closeDrawer}
          >
            <span>04 / CONTACT &amp; MAP</span>
            <span>→</span>
          </NavLink>
        </div>

        <div className={styles.mobileFooterMeta}>
          <div className={styles.mobileHours}>OPEN DAILY • 11 AM – 11 PM</div>
          <div className={styles.mobileAddress}>{CAFE_INFO.address}</div>
          <Link to="/reserve" className={styles.mobileReserveCta} onClick={closeDrawer}>
            [ RESERVE TABLE ↗ ]
          </Link>
        </div>
      </div>

      {/* Subtle warm track-light cones cast downward */}
      <div className={styles.spotlights} aria-hidden="true" />
    </header>
  );
};
