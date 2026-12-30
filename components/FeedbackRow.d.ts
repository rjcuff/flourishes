import type { ReactElement } from 'react';

export type Answer = 'up' | 'down' | null;

export function FeedbackRow(props: {
  /** Leave it out and the row remembers it by itself. */
  value?: Answer;
  /** null means that the answer was taken back. */
  onChange?: (answer: Answer) => void;
  labels?: { ask?: string; thanks?: string; up?: string; down?: string };
}): ReactElement;
