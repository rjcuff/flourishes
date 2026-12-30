import type { ButtonHTMLAttributes, ReactElement, RefObject } from 'react';
import type { FlourishData, Player } from './vanilla.js';

export * from './vanilla.js';

export interface FlourishProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  of: FlourishData;
  /** What a screen reader says when there is no text in the button. */
  label?: string;
  size?: number | string;
  sound?: boolean;
  /** false leaves out what happens around a logo. It still moves and sounds. */
  effect?: boolean;
  /** For a flourish that toggles, like liked. */
  isOn?: boolean;
  defaultOn?: boolean;
  /** Called on every press. Return a promise and loading waits for it. */
  until?: () => Promise<unknown> | void;
  onChange?: (isOn: boolean) => void;
  /** Called for every frame, to change something at the same moment as the icon. */
  onFrame?: (time: number) => void;
}
/** One small tick for every tap on an iPhone, for a button of your own. Flourish has it already. */
export function useTapBuzz(ref: RefObject<HTMLElement | null>): void;
export function Flourish(props: FlourishProps): ReactElement;

export function useFlourish(flourish: FlourishData, options?: {
  size?: number | string; sound?: boolean; /** false leaves out what happens around a logo. */ effect?: boolean; /** Whether it starts in its own color. */ isOn?: boolean; onFrame?: (time: number) => void; onEnd?: () => void;
}): [icon: ReactElement, player: RefObject<Player>];
