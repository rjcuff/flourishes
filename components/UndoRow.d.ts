import type { ReactElement, ReactNode } from 'react';

export function UndoRow(props: {
  /** What it says when it is gone, and to a screen reader. */
  name: string;
  /** Called when it can no longer be undone. */
  onDelete: () => void;
  /** How long it can be undone, in ms. */
  time?: number;
  children: ReactNode;
}): ReactElement;
