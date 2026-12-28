import type { IconName } from '../brand/Icon';
/** Circular icon-only button: gallery arrows, dialog close, social links. */
export interface IconButtonProps {
  icon: IconName;
  label: string;
  /** outline = gallery nav (fills life-green on hover); white = dialog close; social = footer */
  variant?: 'outline' | 'white' | 'social';
  onClick?: (e: any) => void;
  href?: string;
}
