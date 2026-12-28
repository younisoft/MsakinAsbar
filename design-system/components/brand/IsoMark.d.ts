/** Line-drawn ISO certification badge from the site footer. */
export interface IsoMarkProps {
  /** e.g. "9001:2015" */
  standard: string;
  /** Arabic description for aria-label, e.g. "إدارة الجودة" */
  label?: string;
}
