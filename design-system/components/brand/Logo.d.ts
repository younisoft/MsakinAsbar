/** The Asbar Residences lockup (A-mark + ASBAR RESIDENCES + مساكن أسبار). Raster only — never redraw. */
export interface LogoProps {
  /** Path to logo-transparent.webp relative to the consuming page */
  src?: string;
  width?: number;
  height?: number;
  alt?: string;
  /** White version for dark/red grounds */
  invert?: boolean;
  style?: React.CSSProperties;
}
