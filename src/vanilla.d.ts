/** The sounds there are. */
export type Cue =
  | 'press' | 'release' | 'tick' | 'notch' | 'on' | 'off'
  | 'stop' | 'wind' | 'lock' | 'key' | 'error' | 'success'
  | 'tap' | 'pop' | 'like' | 'pick' | 'drop' | 'snap'
  | 'unlock' | 'open' | 'close' | 'send' | 'receive' | 'notify'
  | 'warning' | 'trash' | 'undo' | 'shutter'
  | (string & {}); // one of your own, see addSounds

/**
 * [time in ms, name of the sound, how hard it hits from 0 to 1, how a phone buzzes with it].
 * The buzz is a number of ms, a list like [10, 60, 20], which is buzz, pause, buzz, or 0 for none.
 */
export type Sound = [time: number, cue: Cue, force?: number, buzz?: number | number[]];
/**
 * Draws one moment as svg in currentColor, on a 64 by 64 grid. id keeps its masks apart from other icons.
 * fill goes from 0 to 1 when it gets its color.
 */
export type Draw = (time: number, id: string, fill: number) => string;

export interface OwnSound {
  /** One Float32Array for every channel, or a function that returns them the first time it is needed. */
  samples: Float32Array[] | (() => Float32Array[]);
  /** Of the samples, in Hz. The one of the device if left out. */
  sampleRate?: number;
  /** From 0 to 1. 0.3 if left out. */
  loudness?: number;
  /** How a phone buzzes with it: a number of ms, or a list like [10, 60, 20], which is buzz, pause, buzz. */
  buzz?: number | number[];
  /** How much higher or lower it can be every time. 0.03 if left out. */
  vary?: number;
}
/** Adds sounds of your own. One with the name of a sound that is already there takes its place, everywhere. */
export function addSounds(sounds: Record<string, OwnSound>): void;

export interface FlourishData {
  name: string;
  /** What it turns into at the hit. Before that it has the color of the text. */
  color: string;
  /** ms */
  length: number;
  /** The moment of the hit, in ms. Here it gets its color. */
  impact: number;
  sounds: Sound[];
  draw: Draw;
  /** It is a company logo: always in its own colors, and only moved as a whole. */
  isLogo?: boolean;
  /** A logo without what happens around it. effect: false shows this one. */
  plain?: FlourishData;
  /** It stays in color when it is over. */
  keeps?: boolean;
  /** It can be switched on and off, like a heart. */
  toggles?: boolean;
  /** The piece that repeats while a promise is pending. */
  loop?: [start: number, end: number];
  /** What it does instead when that promise fails. */
  failed?: { color: string; sounds: Sound[]; draw: Draw };
}

export const saved: FlourishData;
export const liked: FlourishData;
export const sent: FlourishData;
export const copied: FlourishData;
export const deleted: FlourishData;
export const added: FlourishData;
export const uploaded: FlourishData;
export const locked: FlourishData;
export const loading: FlourishData;
export const done: FlourishData;
export const failed: FlourishData;
export const notified: FlourishData;
export const starred: FlourishData;
export const followed: FlourishData;
export const pinned: FlourishData;
export const hidden: FlourishData;
export const opened: FlourishData;
export const played: FlourishData;
export const dimmed: FlourishData;
export const muted: FlourishData;
export const expanded: FlourishData;
export const checked: FlourishData;
export const shared: FlourishData;
export const downloaded: FlourishData;
export const edited: FlourishData;
export const archived: FlourishData;
export const undone: FlourishData;
export const refreshed: FlourishData;
export const scheduled: FlourishData;
export const paid: FlourishData;
export const commented: FlourishData;
export const reacted: FlourishData;
export const voted: FlourishData;
export const searched: FlourishData;
export const recorded: FlourishData;
export const connected: FlourishData;
export const reminded: FlourishData;
export const filtered: FlourishData;
export const lit: FlourishData;
export const won: FlourishData;
export const published: FlourishData;
export const mailed: FlourishData;
export const translated: FlourishData;
export const generated: FlourishData;
export const joined: FlourishData;
export const called: FlourishData;
export const captured: FlourishData;
export const granted: FlourishData;
export const switched: FlourishData;
export const launched: FlourishData;
export const located: FlourishData;
export const gifted: FlourishData;
export const adjusted: FlourishData;
export const approved: FlourishData;
export const silenced: FlourishData;
export const warned: FlourishData;
export const celebrated: FlourishData;
export const home: FlourishData;
export const welcomed: FlourishData;
export const entered: FlourishData;
export const inspired: FlourishData;
export const shipped: FlourishData;
export const brewed: FlourishData;
export const charged: FlourishData;
export const guarded: FlourishData;
export const linked: FlourishData;
export const tagged: FlourishData;
export const explored: FlourishData;
export const waited: FlourishData;
export const read: FlourishData;
export const grown: FlourishData;
export const flagged: FlourishData;
export const tuned: FlourishData;
export const filed: FlourishData;
export const online: FlourishData;
export const shredded: FlourishData;
export const erased: FlourishData;
export const cleared: FlourishData;
export const exited: FlourishData;
export const asked: FlourishData;
export const blocked: FlourishData;
export const printed: FlourishData;
export const scanned: FlourishData;
export const coded: FlourishData;
export const painted: FlourishData;

export interface PlayOptions { until?: Promise<unknown>; isQuiet?: boolean }

export interface ConnectOptions {
  id?: string;
  /** For a flourish that toggles: whether it starts filled. */
  isOn?: boolean;
  hasSound?: boolean;
  /** false leaves out what happens around a logo. It still moves and sounds. */
  effect?: boolean;
  /** Called on every press. Return a promise and loading waits for it. */
  until?: () => Promise<unknown> | void;
  onChange?: (isOn: boolean) => void;
  onFrame?: (time: number) => void;
}
export interface FlourishControls {
  play(options?: PlayOptions): void;
  /** Turns it on or off without a press. */
  set(isOn: boolean, options?: { isQuiet?: boolean }): void;
  /** Shows one exact time, without sound. */
  seek(time: number): void;
  /** 1 is normal, 0.1 is ten times slower. */
  setSpeed(speed: number): void;
  isPlaying(): boolean;
  remove(): void;
}
/** Puts the icon in a button and plays it on every press. */
export function addFlourish(button: HTMLElement, flourish: FlourishData, options?: ConnectOptions & { size?: number | string }): FlourishControls;
export function connectFlourish(button: HTMLElement, svg: SVGElement, flourish: FlourishData, options?: ConnectOptions): FlourishControls;

export interface Player {
  play(options?: PlayOptions): void;
  turnOff(options?: { isQuiet?: boolean }): void;
  press(): void;
  release(): void;
  seek(time: number): void;
  stop(): void;
  setSpeed(speed: number): void;
  getTime(): number;
  isPlaying(): boolean;
}
export function createPlayer(svg: SVGElement, flourish: FlourishData, options: {
  id: string; isOn?: boolean; hasSound?: boolean; onFrame?: (time: number) => void; onEnd?: () => void;
}): Player;
/** One moment of a flourish as svg. fill goes from 0, in the color of the text, to 1, in its own. */
export function drawFlourish(flourish: FlourishData, time: number, id: string, fill?: number): string;

/** Turns a shared flourish, which is only data, into one that plays. Check it first with npx flourishes check. */
export function fromData(data: object): FlourishData;

/** One small tick for every tap on an iPhone, for a button of your own. Returns a function that takes it out again. */
export function addTapBuzz(button: HTMLElement): () => void;

/** Plays one of the sounds, and buzzes with it on Android. force goes from 0 to 1. buzz is like the one of a Sound. */
export function playSound(name: Cue, options?: { force?: number; buzz?: number | number[] }): void;

/** Turns all sound off. Haptics stay. */
export function setMuted(isMuted: boolean): void;
export function getMuted(): boolean;
export function onMutedChange(listener: (isMuted: boolean) => void): () => void;
