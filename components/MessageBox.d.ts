import type { ReactElement } from 'react';

export function MessageBox(props: {
  /** Return a promise. If it fails, the text comes back. */
  onSend?: (text: string) => Promise<unknown> | void;
  placeholder?: string;
  /** What a screen reader says. The placeholder if left out. */
  label?: string;
  failedText?: string;
}): ReactElement;
