/** Numbered process step on a hairline with a red node. Use inside an <ol> grid. */
export interface JourneyStepProps {
  number: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  /** In-view state: rule + number turn red */
  active?: boolean;
}
