/** Rounded feature chip (service bullet points, hero service list). */
export interface TagProps {
  children?: React.ReactNode;
  /** soft = sage fill (service panels); outline = hero service pills */
  variant?: 'soft' | 'outline';
}
/** LTR counter pill e.g. "01 / 02" in form headers. */
export interface StepPillProps {
  children?: React.ReactNode;
}
