import React from 'react';
import { Icon } from '../brand/Icon.jsx';
export function IconButton({ icon, label, variant = 'outline', onClick, href }) {
  const cls = 'ma-icon-button' + (variant !== 'outline' ? ' ma-icon-button--' + variant : '');
  if (href) return <a className={cls} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer"><Icon name={icon} size={variant === 'social' ? 21 : undefined} /></a>;
  return <button type="button" className={cls} aria-label={label} onClick={onClick}><Icon name={icon} /></button>;
}
