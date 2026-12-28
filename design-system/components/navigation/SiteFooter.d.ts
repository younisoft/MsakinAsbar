/**
 * Shared site footer with logo watermark, link grid, social, ISO badges.
 * @startingPoint section="Navigation" subtitle="Site footer with ISO badges" viewport="1200x420"
 */
export interface SiteFooterProps {
  logoSrc?: string;
  /** 'ar' (default, RTL page) or 'en' (LTR page) — switches all built-in copy */
  lang?: 'ar' | 'en';
  links?: string[];
  onNavigate?: (link: string) => void;
}
