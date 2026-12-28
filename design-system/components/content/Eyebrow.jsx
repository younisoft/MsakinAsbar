import React from 'react';
export function Eyebrow({ children, number, variant = 'plain' }) {
  if (variant === 'pill') return <span className="ma-eyebrow ma-eyebrow--pill"><span className="ma-dot"></span>{children}</span>;
  const cls = 'ma-eyebrow' + (variant !== 'plain' ? ' ma-eyebrow--' + variant : '');
  return <span className={cls}>{number && <b dir="ltr">{number} /</b>}{children}</span>;
}
