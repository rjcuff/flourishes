import type { ReactElement } from 'react';

export function UploadRow(props: {
  /** Return a promise, and call onProgress with 0 to 1. signal says when someone stopped it. */
  onUpload: (file: File, options: { onProgress: (share: number) => void; signal: AbortSignal }) => Promise<unknown> | void;
  /** Like the accept of an input: "image/*". */
  accept?: string;
  labels?: { idle: string; busy: string; done: string; failed: string };
}): ReactElement;
