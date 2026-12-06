/** Small label above every section heading, optionally numbered "01 /". */
export interface EyebrowProps {
  children?: React.ReactNode;
  /** Section index, rendered LTR in red: "01" → "01 /" */
  number?: string;
  /** pill = hero eyebrow with olive dot; red/apple/muted = colour variants */
  variant?: 'plain' | 'pill' | 'red' | 'apple' | 'muted';
}
