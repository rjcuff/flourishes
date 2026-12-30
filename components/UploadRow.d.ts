import type { ReactElement } from 'react';

export function UploadRow(props: {
  /** Return a promise, and call onProgress with 0 to 1. signal says when someone stopped it. */
  onUpload: (file: File, options: { onProgress: (share: number) => void; signal: AbortSignal }) => Promise<unknown> | void;
  /** Like the accept of an input: "image/*". */
  accept?: string;
  /** Someone put the file away again, after it was uploaded or after it failed. */
  onClear?: (file: File) => void;
  labels?: { idle?: string; busy?: string; done?: string; failed?: string; stop?: string; again?: string };
}): ReactElement;
