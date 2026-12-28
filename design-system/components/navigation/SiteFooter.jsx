import React from 'react';
import { IsoMark } from '../brand/IsoMark.jsx';
import { IconButton } from '../actions/IconButton.jsx';
const COPY = {
  ar: { links: ['تواصل معنا', 'ملف الشركة التعريفي', 'خدماتنا', 'الأسئلة الشائعة', 'دليل اختيار السكن', 'الشروط والأحكام', 'سياسة الخصوصية', 'سياسة الإلغاء', 'English ↗'], company: 'شركة أسبار الموحدة التجارية', hq: 'المقر الرئيسي:', address: 'جدة، طريق الملك فهد الفرعي، حي البوادي، 23443', rights: '© 2026 مساكن أسبار. جميع الحقوق محفوظة.', tagline: 'راحتهم مسؤوليتنا.', alt: 'مساكن أسبار', iso: ['إدارة الجودة', 'الصحة والسلامة المهنية', 'إدارة المرافق'] },
  en: { links: ['Contact us', 'Company profile', 'Our services', 'Frequently asked questions', 'Accommodation guide', 'Terms and conditions', 'Privacy policy', 'Cancellation policy', 'العربية ↗'], company: 'Aspar Unified Trading Company', hq: 'Head office:', address: 'Jeddah, King Fahad Branch Road, Al Bawadi District, 23443', rights: '© 2026 Aspar Residences. All rights reserved.', tagline: 'Their comfort is our responsibility.', alt: 'Aspar Residences', iso: ['Quality management', 'Occupational health & safety', 'Facility management'] },
};
export function SiteFooter({ logoSrc = '/assets/logo-transparent.webp', lang = 'ar', links, onNavigate }) {
  const t = COPY[lang] || COPY.ar;
  return (
    <footer className="ma-footer" style={{ '--ma-logo-mask': 'url("' + new URL(logoSrc, document.baseURI).href + '")' }}>
      <div className="ma-footer__inner">
        <nav className="ma-footer__nav">{(links || t.links).map((l) => <a key={l} onClick={() => onNavigate && onNavigate(l)}>{l}</a>)}</nav>
        <div className="ma-footer__company">
          <img src={logoSrc} alt={t.alt} />
          <p>{t.company}</p>
          <address className="ma-footer__address"><strong>{t.hq}</strong> {t.address}</address>
          <nav className="ma-footer__social">
            <IconButton variant="social" icon="linkedin" label="LinkedIn" href="https://www.linkedin.com/in/msakin-asbar-85256b44a/" />
            <IconButton variant="social" icon="x" label="X" href="https://x.com/msakinasbar" />
            <IconButton variant="social" icon="instagram" label="Instagram" href="https://www.instagram.com/msakinasbar/" />
            <IconButton variant="social" icon="tiktok" label="TikTok" href="https://www.tiktok.com/@msakinasbar" />
          </nav>
          <div className="ma-footer__standards"><IsoMark standard="9001:2015" label={t.iso[0]} /><IsoMark standard="45001:2018" label={t.iso[1]} /><IsoMark standard="41001:2018" label={t.iso[2]} /></div>
        </div>
        <div className="ma-footer__bottom"><small>{t.rights}</small><span>{t.tagline}</span></div>
      </div>
    </footer>
  );
}
