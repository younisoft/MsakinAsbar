/** Numbered tour stop in the "life at Asbar" route list. Active = red number disc + sub-line. */
export interface LifeStopProps {
  number: string;
  label: string;
  sub?: string;
  active?: boolean;
  onClick?: () => void;
  /** '↖' in RTL (default), '↗' in LTR */
  arrow?: string;
}
