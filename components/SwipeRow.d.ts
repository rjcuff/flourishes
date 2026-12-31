import type { ReactElement, ReactNode } from 'react';

export function SwipeRow(props: {
  /** What gets deleted, for a screen reader. */
  name: string;
  /** Called when the row is gone. Take it out of your list there. */
  onDelete: () => void;
  children: ReactNode;
}): ReactElement;
