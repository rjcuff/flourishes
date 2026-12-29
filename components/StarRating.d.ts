import type { ReactElement } from 'react';

export function StarRating(props: {
  /** From 0 to 5. Leave it out and it remembers it by itself. */
  value?: number;
  onChange?: (stars: number) => void;
  /** What a screen reader says it is for. */
  label?: string;
}): ReactElement;
