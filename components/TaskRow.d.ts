import type { ReactElement, ReactNode } from 'react';

export function TaskRow(props: {
  /** Leave it out and the row remembers it by itself. */
  isDone?: boolean;
  onChange?: (isDone: boolean) => void;
  children: ReactNode;
}): ReactElement;
