import type { ReactElement } from 'react';

export function SaveButton(props: {
  /** Return a promise. If it fails, the button says so. */
  onSave: () => Promise<unknown> | void;
  labels?: { idle: string; busy: string; saved: string; failed: string };
}): ReactElement;
