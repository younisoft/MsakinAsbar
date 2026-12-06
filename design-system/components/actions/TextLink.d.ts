/** Secondary inline action: label + growing hairline or arrow. */
export interface TextLinkProps {
  children?: React.ReactNode;
  href?: string;
  onClick?: (e: any) => void;
  /** 'line' = 24px rule that grows to 34px on hover */
  trailing?: 'line' | 'arrow' | 'none';
  tone?: 'ink' | 'red';
}
