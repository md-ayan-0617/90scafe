import React from 'react';
import type { MenuItem } from '../../data/cafeData';
import { RetroImage } from './RetroImage';

interface DishVisualProps {
  item: MenuItem;
  aspectRatio?: string;
}

export const DishVisual: React.FC<DishVisualProps> = ({ item, aspectRatio = '4 / 3' }) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        aspectRatio,
        background: '#141414',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RetroImage
        src={item.image}
        fallbackSrc={item.fallbackImage}
        alt={item.name}
        aspectRatio={aspectRatio}
      />

      {/* Subtle top & bottom gradient scrims for crisp overlay legibility */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(14,14,14,0.68) 0%, transparent 32%, transparent 64%, rgba(14,14,14,0.82) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Overlays: Track No & Pure Veg / Vegan Stamp */}
      <div
        style={{
          position: 'absolute',
          top: '0.75rem',
          left: '0.85rem',
          right: '0.85rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          letterSpacing: '0.08em',
          color: '#F2EFE9',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <span style={{ fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
          {item.trackNo}
        </span>
        <span
          style={{
            background: item.isVegan ? '#1E5641' : '#D93829',
            color: '#FFFFFF',
            padding: '0.18rem 0.55rem',
            fontWeight: 700,
            border: '1px solid rgba(255,255,255,0.25)',
          }}
        >
          {item.isVegan ? '100% VEGAN' : 'PURE VEG'}
        </span>
      </div>

      {/* Bottom Overlays: Prep Time & Price */}
      <div
        style={{
          position: 'absolute',
          bottom: '0.7rem',
          left: '0.85rem',
          right: '0.85rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          borderTop: '1px solid rgba(255,255,255,0.28)',
          paddingTop: '0.45rem',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: '#F2EFE9',
          }}
        >
          {item.prepTime}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.08rem',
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
