/**
 * Floating rounded site header: logo, nav, language switch, red pill CTA.
 * @startingPoint section="Navigation" subtitle="Floating rounded site header" viewport="1200x140"
 */
export interface SiteHeaderProps {
  logoSrc?: string;
  links?: string[];
  current?: string;
  onNavigate?: (link: string | null) => void;
  ctaLabel?: string;
  onCta?: () => void;
  langLabel?: string;
}
