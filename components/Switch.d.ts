import type { ButtonHTMLAttributes, ReactElement } from 'react';

export function Switch(props: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> & {
  /** What it switches. A screen reader says it. */
  label: string;
  /** Leave it out and the switch remembers it by itself. */
  isOn?: boolean;
  onChange?: (isOn: boolean) => void;
}): ReactElement;
