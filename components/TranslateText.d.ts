import type { ReactElement } from 'react';

export function TranslateText(props: {
  text: string;
  /** The language of the text, like "nl", so a screen reader says it right. */
  from?: string;
  /** The language of the translation. */
  to?: string;
  /** Asked for once, and then kept. */
  onTranslate: (text: string) => Promise<string> | string;
  labels?: { translate?: string; busy?: string; original?: string; failed?: string };
}): ReactElement;
