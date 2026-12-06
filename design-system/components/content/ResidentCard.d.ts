import type { IconName } from '../brand/Icon';
/**
 * Tinted amenity card ("what each worker gets"). Four fixed tone pairs.
 * @startingPoint section="Content" subtitle="Amenity cards in four tones" viewport="700x320"
 */
export interface ResidentCardProps {
  tone?: 'locker' | 'bed' | 'shared' | 'care';
  icon?: IconName;
  /** "01".."04" */
  index?: string;
  /** May include <br/> — titles are two short sentences */
  title: React.ReactNode;
  children?: React.ReactNode;
}
