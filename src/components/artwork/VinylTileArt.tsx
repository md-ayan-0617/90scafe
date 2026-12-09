import React from 'react';
import type { WallTile } from '../../data/cafeData';

interface VinylTileArtProps {
  tile: WallTile;
  isSpinning: boolean;
}

export const VinylTileArt: React.FC<VinylTileArtProps> = ({ tile, isSpinning }) => {
  if (tile.kind === 'vinyl') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#EAE5DC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8%',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <svg
          viewBox="0 0 120 120"
          className={isSpinning ? 'vinyl-disc-spin' : ''}
          style={{
            width: '100%',
            height: '100%',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.35))',
          }}
        >
          {/* Outer vinyl disc */}
          <circle cx="60" cy="60" r="56" fill="#121212" />
          {/* Specular diagonal sheen */}
          <path
            d="M60 4 A56 56 0 0 1 116 60 L60 60 Z"
            fill="rgba(255,255,255,0.06)"
          />
          <path
            d="M60 116 A56 56 0 0 1 4 60 L60 60 Z"
            fill="rgba(255,255,255,0.04)"
          />
          {/* Concentric grooves */}
          <circle cx="60" cy="60" r="50" fill="none" stroke="#262626" strokeWidth="0.9" />
          <circle cx="60" cy="60" r="44" fill="none" stroke="#2B2B2B" strokeWidth="0.8" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="#222222" strokeWidth="1" />
          <circle cx="60" cy="60" r="32" fill="none" stroke="#2E2E2E" strokeWidth="0.8" />
          <circle cx="60" cy="60" r="26" fill="none" stroke="#242424" strokeWidth="0.9" />
          {/* Center colorful label */}
          <circle cx="60" cy="60" r="19" fill={tile.labelColor} />
          <circle
            cx="60"
            cy="60"
            r="16.5"
            fill="none"
            stroke={tile.accentColor}
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />
          <text
            x="60"
            y="53"
            textAnchor="middle"
            fill={tile.accentColor}
            fontSize="4.6"
            fontFamily="Space Mono, monospace"
            fontWeight="700"
          >
            CH.2 • 90S
          </text>
          <text
            x="60"
            y="71"
            textAnchor="middle"
            fill={tile.accentColor}
            fontSize="4.2"
            fontFamily="Space Mono, monospace"
          >
            {tile.year}
          </text>
          {/* Spindle hole */}
          <circle cx="60" cy="60" r="3.4" fill="#EAE5DC" stroke="#111" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // Retro 1990s Frame Tile (hand-inked duotone legend & nostalgia prints)
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#1C1B1A',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '10%',
        color: '#F2EFE9',
      }}
    >
      {/* Subtle warm sepia radial stage glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 35%, ${tile.labelColor}55 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.52rem',
          fontFamily: 'var(--font-mono)',
          opacity: 0.78,
          zIndex: 1,
        }}
      >
        <span>{tile.year}</span>
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: tile.labelColor,
          }}
        />
      </div>

      {/* Motif Ink Illustration */}
      <svg
        viewBox="0 0 80 64"
        style={{ width: '74%', height: 'auto', margin: '0 auto', zIndex: 1 }}
        fill="none"
        stroke="#F2EFE9"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {tile.motif === 'mic' && (
          <>
            <rect x="31" y="8" width="18" height="28" rx="9" fill={tile.labelColor} />
            <line x1="31" y1="18" x2="49" y2="18" />
            <line x1="31" y1="25" x2="49" y2="25" />
            <path d="M23 28v6a17 17 0 0 0 34 0v-6" />
            <line x1="40" y1="51" x2="40" y2="60" />
            <line x1="28" y1="60" x2="52" y2="60" />
          </>
        )}
        {tile.motif === 'cassette' && (
          <>
            <rect x="10" y="14" width="60" height="38" rx="3" fill="#2A2826" />
            <rect x="16" y="20" width="48" height="12" fill={tile.labelColor} />
            <circle cx="28" cy="36" r="5" fill="#F2EFE9" />
            <circle cx="52" cy="36" r="5" fill="#F2EFE9" />
            <path d="M22 52l4-8h28l4 8" />
          </>
        )}
        {tile.motif === 'guitar' && (
          <>
            <path
              d="M28 46c-8 0-12-6-10-12 1.5-5 7-7 10-10 3-4 2-10 8-12 7-2 12 4 10 11-1 4-5 6-5 10 0 5 5 11-2 15-4 2-8-2-11-2z"
              fill="#1E5641"
            />
            <circle cx="33" cy="37" r="4" fill="#111" />
            <line x1="43" y1="20" x2="62" y2="5" strokeWidth="3" />
          </>
        )}
        {tile.motif === 'radio' && (
          <>
            <rect x="12" y="20" width="56" height="34" rx="4" fill="#6E4730" />
            <line x1="20" y1="20" x2="54" y2="7" />
            <circle cx="28" cy="37" r="9" fill="#111" />
            <rect x="44" y="29" width="18" height="7" fill={tile.labelColor} />
            <line x1="44" y1="43" x2="62" y2="43" />
          </>
        )}
        {tile.motif === 'walkman' && (
          <>
            <rect x="22" y="12" width="36" height="44" rx="4" fill={tile.labelColor} />
            <rect x="28" y="20" width="24" height="18" fill="#111" />
            <circle cx="35" cy="29" r="3" />
            <circle cx="45" cy="29" r="3" />
            <path d="M12 36v-8a28 28 0 0 1 56 0v8" strokeWidth="2.5" />
          </>
        )}
        {tile.motif === 'tv' && (
          <>
            <rect x="12" y="18" width="56" height="36" rx="5" fill="#2A2826" />
            <rect x="18" y="24" width="34" height="24" rx="2" fill={tile.labelColor} />
            <line x1="30" y1="18" x2="22" y2="7" />
            <line x1="46" y1="18" x2="56" y2="7" />
            <circle cx="59" cy="30" r="2.5" fill="#F2EFE9" />
            <circle cx="59" cy="40" r="2.5" fill="#F2EFE9" />
          </>
        )}
        {tile.motif === 'camera' && (
          <>
            <rect x="12" y="20" width="56" height="34" rx="4" fill="#2A2826" />
            <path d="M28 20l4-7h16l4 7" fill="#6E4730" />
            <circle cx="40" cy="37" r="10" fill={tile.labelColor} />
            <circle cx="40" cy="37" r="4" fill="#111" />
            <circle cx="57" cy="27" r="2" fill="#E59A3C" />
          </>
        )}
        {tile.motif === 'station' && (
          <>
            <path d="M12 52V28l28-14 28 14v24" fill="#2A2826" />
            <circle cx="40" cy="26" r="5" fill={tile.labelColor} />
            <rect x="24" y="36" width="32" height="10" fill="#F2EFE9" />
            <text
              x="40"
              y="43"
              textAnchor="middle"
              fill="#111"
              stroke="none"
              fontSize="6"
              fontFamily="Space Mono, monospace"
              fontWeight="700"
            >
              MALGUDI
            </text>
          </>
        )}
        {tile.motif === 'harmonium' && (
          <>
            <rect x="12" y="18" width="56" height="34" rx="2" fill="#6E4730" />
            <rect x="18" y="28" width="44" height="16" fill="#F2EFE9" />
            <line x1="25" y1="28" x2="25" y2="44" stroke="#111" />
            <line x1="32" y1="28" x2="32" y2="44" stroke="#111" />
            <line x1="40" y1="28" x2="40" y2="44" stroke="#111" />
            <line x1="48" y1="28" x2="48" y2="44" stroke="#111" />
            <line x1="55" y1="28" x2="55" y2="44" stroke="#111" />
          </>
        )}
        {(tile.motif === 'stage' || tile.motif === 'tape' || tile.motif === 'kite') && (
          <>
            <polygon points="40,10 60,26 40,46 20,26" fill={tile.labelColor} />
            <path d="M40 46c-4 6 6 10 2 14" />
            <line x1="20" y1="26" x2="60" y2="26" />
            <line x1="40" y1="10" x2="40" y2="46" />
          </>
        )}
      </svg>

      <div
        style={{
          fontSize: '0.54rem',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          letterSpacing: '0.06em',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          textAlign: 'center',
          zIndex: 1,
        }}
      >
        {tile.title}
      </div>
    </div>
  );
};
