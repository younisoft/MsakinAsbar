export type IconName = 'arrow-left'|'arrow-right'|'home'|'bus'|'meal'|'shield-check'|'check'|'expand'|'close'|'locker'|'bed'|'sofa'|'linkedin'|'x'|'instagram'|'tiktok';
/** Stroke icon from the site's inline SVG set. In RTL, 'arrow-left' is the forward/CTA arrow. */
export interface IconProps {
  name: IconName;
  /** px; defaults to 24 (CSS .ma-icon) */
  size?: number;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}
