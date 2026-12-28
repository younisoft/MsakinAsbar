import React from 'react';
import { Button } from '../actions/Button.jsx';
const DEFAULT_LINKS = ['عن أسبار', 'خدماتنا', 'الحياة في أسبار', 'كيف نبدأ؟'];
export function SiteHeader({ logoSrc = '/assets/logo-transparent.webp', links = DEFAULT_LINKS, current, onNavigate, ctaLabel = 'اطلب عرضك', onCta, langLabel = 'English' }) {
  return (
    <header className="ma-header">
      <a className="ma-header__brand" onClick={() => onNavigate && onNavigate(null)} style={{ cursor: 'pointer' }}><img src={logoSrc} alt="شعار أسبار" /></a>
      <nav>{links.map((l) => <a key={l} className={current === l ? 'is-current' : ''} onClick={() => onNavigate && onNavigate(l)}>{l}</a>)}</nav>
      <div className="ma-header__actions"><a style={{ cursor: "pointer" }}>{langLabel}</a><Button size="sm" arrow onClick={onCta}>{ctaLabel}</Button></div>
    </header>
  );
}
