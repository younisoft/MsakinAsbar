import type { IconName } from '../brand/Icon';
/** Square checkbox tile with icon — service picker in the plan card. Checked = olive tint. */
export interface PlanChoiceProps {
  icon: IconName;
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (e: any) => void;
  name?: string;
  value?: string;
}
