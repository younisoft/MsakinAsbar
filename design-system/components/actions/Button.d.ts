/**
 * Pill CTA. Red is the default; dark (ink) inside cards and forms.
 * @startingPoint section="Actions" subtitle="Pill CTA with RTL arrow" viewport="700x260"
 */
export interface ButtonProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'dark' | 'outline';
  /** sm = 44px header/card CTAs; hero = large red hero CTA with glow */
  size?: 'sm' | 'md' | 'hero';
  /** Append the forward arrow (points left in RTL) */
  arrow?: boolean;
  block?: boolean;
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: (e: any) => void;
  className?: string;
}
