import React from 'react';
export function Logo({ src = '/assets/logo-transparent.webp', width = 86, height = 68, alt = 'مساكن أسبار', invert = false, style }) {
  return <img src={src} width={width} height={height} alt={alt} style={{ objectFit: 'contain', filter: invert ? 'brightness(0) invert(1)' : 'none', ...style }} />;
}
