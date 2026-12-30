import type { ReactElement } from 'react';

export function CallBar(props: {
  /** Leave it out and the bar remembers it by itself. */
  isIn?: boolean;
  onChange?: (isIn: boolean) => void;
  /** Leave it out and the bar remembers it by itself. */
  isMuted?: boolean;
  onMute?: (isMuted: boolean) => void;
  labels?: { join?: string; mute?: string; leave?: string };
}): ReactElement;
