import type { ReactElement } from 'react';

export function FollowButton(props: {
  /** Leave it out and the button remembers it by itself. */
  isFollowing?: boolean;
  onChange?: (isFollowing: boolean) => void;
  /** What it says before and after. */
  labels?: [string, string];
}): ReactElement;
