import React from 'react';
import type { MenuItem } from '../../data/cafeData';

interface DishVisualProps {
  item: MenuItem;
}

export const DishVisual: React.FC<DishVisualProps> = ({ item }) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#141414',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '0.85rem',
        color: '#F2EFE9',
        overflow: 'hidden',
      }}
    >
      {/* Flash photography radial highlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, ${item.accentColor}88 0%, #141414 78%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          letterSpacing: '0.08em',
          zIndex: 1,
        }}
      >
        <span>{item.trackNo}</span>
        <span
          style={{
            background: item.isVegan ? '#1E5641' : '#D93829',
            padding: '0.1rem 0.45rem',
            fontWeight: 700,
          }}
        >
          {item.isVegan ? 'VEGAN' : 'PURE VEG'}
        </span>
      </div>

      {/* High-contrast flash dish SVG */}
      <svg
        viewBox="0 0 180 140"
        style={{ width: '82%', height: 'auto', margin: '0 auto', zIndex: 1 }}
        fill="none"
        stroke="#F2EFE9"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Plate shadow */}
        <ellipse cx="90" cy="116" rx="56" ry="12" fill="rgba(0,0,0,0.45)" stroke="none" />

        {item.illustration === 'affogato' && (
          <>
            <path d="M56 54h68l-8 54a10 10 0 0 1-10 8H74a10 10 0 0 1-10-8L56 54z" fill="#EFECE4" stroke="#111" />
            <circle cx="90" cy="52" r="20" fill="#F9F4E8" stroke="#111" />
            <path d="M72 48c8 12 28 8 36 0" stroke="#6E4730" strokeWidth="6" />
            <path d="M90 22c-3 8-4 14 0 22" stroke="#4A2E1E" strokeWidth="5" />
            <ellipse cx="90" cy="20" rx="18" ry="6" fill="#D93829" />
          </>
        )}

        {item.illustration === 'garlic-bread' && (
          <>
            <rect x="28" y="64" width="54" height="36" rx="8" transform="rotate(-12 55 82)" fill="#E59A3C" stroke="#111" />
            <rect x="66" y="54" width="56" height="36" rx="8" transform="rotate(6 94 72)" fill="#F3C677" stroke="#111" />
            <rect x="98" y="62" width="54" height="36" rx="8" transform="rotate(14 125 80)" fill="#E59A3C" stroke="#111" />
            <circle cx="76" cy="68" r="3" fill="#1E5641" stroke="none" />
            <circle cx="102" cy="74" r="3" fill="#D93829" stroke="none" />
            <circle cx="90" cy="63" r="2.5" fill="#1E5641" stroke="none" />
          </>
        )}

        {item.illustration === 'chai' && (
          <>
            <path d="M58 58h52l-6 48a8 8 0 0 1-8 7H72a8 8 0 0 1-8-7l-6-48z" fill="#8B5233" stroke="#111" />
            <ellipse cx="84" cy="58" rx="26" ry="6" fill="#D7995B" stroke="#111" />
            <path d="M72 30c-4 6 6 12 0 18M90 26c-4 6 6 12 0 18M106 32c-4 6 6 12 0 18" stroke="#EFECE4" strokeWidth="2.5" />
            <rect x="116" y="88" width="28" height="18" rx="3" fill="#E59A3C" stroke="#111" />
          </>
        )}

        {item.illustration === 'sliders' && (
          <>
            <g transform="translate(-26, 8)">
              <path d="M44 68c0-14 36-14 36 0H44z" fill="#E59A3C" stroke="#111" />
              <rect x="42" y="70" width="40" height="8" rx="3" fill="#1E5641" stroke="#111" />
              <rect x="44" y="80" width="36" height="10" rx="4" fill="#6E4730" stroke="#111" />
            </g>
            <g transform="translate(26, 8)">
              <path d="M44 68c0-14 36-14 36 0H44z" fill="#E59A3C" stroke="#111" />
              <rect x="42" y="70" width="40" height="8" rx="3" fill="#D93829" stroke="#111" />
              <rect x="44" y="80" width="36" height="10" rx="4" fill="#6E4730" stroke="#111" />
            </g>
            <g transform="translate(0, 22)">
              <path d="M68 68c0-16 44-16 44 0H68z" fill="#F3C677" stroke="#111" />
              <rect x="65" y="70" width="50" height="9" rx="3" fill="#1E5641" stroke="#111" />
              <rect x="68" y="81" width="44" height="12" rx="4" fill="#8B5233" stroke="#111" />
            </g>
          </>
        )}

        {(item.illustration === 'cold-coffee' || item.illustration === 'shake') && (
          <>
            <path d="M66 40h48l-6 70H72L66 40z" fill="#6E4730" stroke="#111" />
            <path d="M66 40c8-18 40-18 48 0z" fill="#EFECE4" stroke="#111" />
            <line x1="98" y1="14" x2="90" y2="75" stroke="#D93829" strokeWidth="4" />
            <circle cx="84" cy="64" r="6" fill="#4A2E1E" stroke="none" />
          </>
        )}

        {item.illustration === 'pizza' && (
          <>
            <circle cx="90" cy="78" r="44" fill="#E59A3C" stroke="#111" />
            <circle cx="90" cy="78" r="36" fill="#D93829" stroke="#111" />
            <circle cx="78" cy="68" r="6" fill="#EFECE4" stroke="none" />
            <circle cx="104" cy="72" r="6" fill="#EFECE4" stroke="none" />
            <circle cx="88" cy="92" r="6" fill="#EFECE4" stroke="none" />
            <circle cx="72" cy="84" r="3.5" fill="#1E5641" stroke="none" />
            <circle cx="104" cy="90" r="3.5" fill="#1E5641" stroke="none" />
          </>
        )}

        {item.illustration === 'pasta' && (
          <>
            <path d="M40 72h100c-6 26-26 38-50 38s-44-12-50-38z" fill="#EFECE4" stroke="#111" />
            <path d="M52 72c12-16 64-16 76 0" fill="#D93829" stroke="#111" />
            <circle cx="76" cy="66" r="5" fill="#181818" stroke="none" />
            <circle cx="102" cy="66" r="5" fill="#181818" stroke="none" />
            <circle cx="90" cy="58" r="4" fill="#1E5641" stroke="none" />
          </>
        )}

        {(item.illustration === 'brownie' || item.illustration === 'vegan-bowl') && (
          <>
            <ellipse cx="90" cy="92" rx="52" ry="18" fill="#181818" stroke="#EFECE4" />
            <rect x="64" y="64" width="52" height="28" rx="4" fill="#4A2E1E" stroke="#111" />
            <circle cx="90" cy="56" r="16" fill="#F9F4E8" stroke="#111" />
            <path d="M78 52c8 10 16 10 24 0" stroke="#6E4730" strokeWidth="4" />
          </>
        )}
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          zIndex: 1,
          borderTop: '1px solid rgba(255,255,255,0.2)',
          paddingTop: '0.5rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 700,
          }}
        >
          {item.prepTime}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.05rem',
            fontWeight: 700,
            color: '#E59A3C',
          }}
        >
          ₹{item.price}
        </span>
      </div>
    </div>
  );
};
