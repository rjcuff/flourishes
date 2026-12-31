export { fromData } from './vanilla.js';
export type Ease = 'linear' | 'in' | 'out' | 'inOut';
export function spring(ms: number, bounces?: number, grip?: number): number;
export function hit(ms: number, bounces?: number, grip?: number): number;
export function clamp(value: number, low?: number, high?: number): number;
export function mix(from: number, to: number, share: number): number;
export function during(time: number, start: number, end: number, ease?: Ease): number;
export function hop(time: number, start: number, top: number, end: number): number;

export const TONE: number;
export function move(options: { x?: number; y?: number; turn?: number; wide?: number; high?: number; from?: [number, number] }): string;
export function solid(path: string, options?: { corner?: number; color?: string }): string;
export function line(path: string, options?: { width?: number; draw?: number; color?: string }): string;
export function cut(id: string, shape: string, holes: string): string;
export interface Pose { wide: number; high: number; turn?: number; from: [number, number] }
export function squash(amount: number, from?: [number, number]): Pose;
export function weigh(time: number, options?: { hit?: number; size?: number; turn?: number; from?: [number, number] }): Pose;
export function circle(x: number, y: number, radius: number): string;
export function box(x: number, y: number, width: number, height: number, corner: number): string;
