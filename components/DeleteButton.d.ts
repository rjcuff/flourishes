import type { ReactElement } from 'react';

export function DeleteButton(props: {
  /** Called after the second press, when the bin is shut. */
  onDelete: () => void;
  /** What gets deleted, for a screen reader. */
  name?: string;
  labels?: { delete: string; keep: string; deleted: string };
}): ReactElement;
