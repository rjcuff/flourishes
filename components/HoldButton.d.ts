import type { ReactElement, ReactNode } from 'react';

export function HoldButton(props: {
  /** Called when it was held long enough. */
  onDelete: () => void;
  /** How long to hold it, in ms. */
  time?: number;
  /** What it says when it is done. */
  done?: string;
  children?: ReactNode;
}): ReactElement;
