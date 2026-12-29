import type { ReactElement } from 'react';

export function CartButton(props: {
  /** Leave it out and the button remembers it by itself. */
  count?: number;
  /** 0 means that it was taken out of the cart. */
  onChange?: (count: number) => void;
  /** 99 if left out. */
  max?: number;
  label?: string;
}): ReactElement;
