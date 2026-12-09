import React from 'react';
import type { WallTile } from '../../data/cafeData';
import { RetroImage } from './RetroImage';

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
          <circle cx="60" cy="60" r="56" fill="#121212" />
          <path d="M60 4 A56 56 0 0 1 116 60 L60 60 Z" fill="rgba(255,255,255,0.06)" />
          <path d="M60 116 A56 56 0 0 1 4 60 L60 60 Z" fill="rgba(255,255,255,0.04)" />
          <circle cx="60" cy="60" r="50" fill="none" stroke="#262626" strokeWidth="0.9" />
          <circle cx="60" cy="60" r="44" fill="none" stroke="#2B2B2B" strokeWidth="0.8" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="#222222" strokeWidth="1" />
          <circle cx="60" cy="60" r="32" fill="none" stroke="#2E2E2E" strokeWidth="0.8" />
          <circle cx="60" cy="60" r="26" fill="none" stroke="#242424" strokeWidth="0.9" />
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
            90S • BHILAI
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
          <circle cx="60" cy="60" r="3.4" fill="#EAE5DC" stroke="#111" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // Real food & cafe interior photography frame tile
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#1C1B1A',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RetroImage
        src={tile.photoSrc ?? '/images/affogato.jpg'}
        fallbackSrc="/images/vinyl-wall.jpg"
        alt={tile.title}
        aspectRatio="1 / 1"
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(17,17,17,0.18) 0%, rgba(17,17,17,0.68) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 6,
          right: 6,
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: tile.labelColor,
          border: '1px solid #F2EFE9',
          zIndex: 2,
        }}
      />
    </div>
  );
};
