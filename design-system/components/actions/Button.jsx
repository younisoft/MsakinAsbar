import React from 'react';
import { Icon } from '../brand/Icon.jsx';
export function Button({ children, variant = 'primary', size = 'md', arrow = false, block = false, href, type = 'button', disabled, onClick, className = '' }) {
  const cls = ['ma-button', variant !== 'primary' && 'ma-button--' + variant, size === 'sm' && 'ma-button--sm', size === 'hero' && 'ma-button--hero', block && 'ma-button--block', className].filter(Boolean).join(' ');
  const inner = <>{children}{arrow && <Icon name="arrow-left" />}</>;
  if (href) return <a className={cls} href={href} onClick={onClick} aria-disabled={disabled}>{inner}</a>;
  return <button className={cls} type={type} disabled={disabled} onClick={onClick}>{inner}</button>;
}
