import type { ReactElement, ReactNode } from 'react';

export function ClearList<Item extends { id: string | number; name?: string }>(props: {
  title: string;
  items: Item[];
  /** Called when the last row is gone. Empty your list there. */
  onClear: () => void;
  /** What is in a row. Left out, it is the name of the item. */
  renderItem?: (item: Item) => ReactNode;
  label?: string;
  /** What it says when there is nothing left. */
  empty?: string;
}): ReactElement;
