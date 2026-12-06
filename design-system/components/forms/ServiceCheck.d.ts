/** Compact bordered checkbox row; checked turns red-tinted. Used in the quote form. */
export interface ServiceCheckProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (e: any) => void;
  name?: string;
}
