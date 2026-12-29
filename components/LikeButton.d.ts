import type { ReactElement } from 'react';

export function LikeButton(props: {
  /** How many other people like it. */
  others?: number;
  /** Leave it out and the button remembers it by itself. */
  isLiked?: boolean;
  onChange?: (isLiked: boolean) => void;
  label?: string;
}): ReactElement;
