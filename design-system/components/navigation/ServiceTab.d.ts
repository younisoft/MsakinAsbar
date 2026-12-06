import type { IconName } from '../brand/Icon';
/** Bordered tab for the services switcher; active = ink fill with apple icon + index. */
export interface ServiceTabProps {
  icon: IconName;
  label: string;
  index?: string;
  active?: boolean;
  onClick?: () => void;
}
