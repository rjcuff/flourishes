import type { ReactElement } from 'react';

export interface Workspace {
  id: string;
  name: string;
  /** A second line, like how many people are in it. */
  note?: string;
  /** Of the tile with its first letter. */
  color?: string;
}

export function WorkspaceSwitcher(props: {
  workspaces: Workspace[];
  /** The id of the one you are in. Leave it out and it remembers it by itself. */
  value?: string;
  onChange?: (id: string) => void;
  /** What a screen reader calls it. "Workspace" if left out. */
  label?: string;
}): ReactElement;
