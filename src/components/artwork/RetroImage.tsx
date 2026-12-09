import React, { useState } from 'react';

interface RetroImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  aspectRatio?: string;
  loading?: 'lazy' | 'eager';
}

export const RetroImage: React.FC<RetroImageProps> = ({
  src,
  fallbackSrc = '/images/affogato.jpg',
  alt,
  className,
  style,
  aspectRatio,
  loading = 'lazy',
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [erroredTwice, setErroredTwice] = useState(false);

  // Sync when prop src changes (e.g. switching dishes in PinnedMenuDeck)
  React.useEffect(() => {
    setImgSrc(src);
    setErroredTwice(false);
  }, [src]);

  if (erroredTwice) {
    return (
      <div
        className={className}
        style={{
          width: '100%',
          height: '100%',
          aspectRatio,
          background: 'linear-gradient(135deg, #1a1918 0%, #6e4730 100%)',
          color: '#f2efe9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          textAlign: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          ...style,
        }}
      >
        {alt}
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        aspectRatio,
        display: 'block',
        ...style,
      }}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        } else {
          setErroredTwice(true);
        }
      }}
    />
  );
};
