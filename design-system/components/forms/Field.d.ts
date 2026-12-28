/** Stacked label + input, sage-white fill, 9px radius. */
export interface FieldProps {
  label: React.ReactNode;
  optional?: boolean;
  /** Default '(اختياري)'; pass '(optional)' on English pages */
  optionalLabel?: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  type?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: any) => void;
  required?: boolean;
}
