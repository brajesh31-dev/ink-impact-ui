/** Optional TypeScript declarations for standalone ink-window. Original MIT software. */
export type InkInterval = [number, number];
export interface InkWindowDetail { value: InkInterval; }
export declare class InkWindow extends HTMLElement {
  get value(): InkInterval;
  set value(next: readonly [number,number] | string);
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-ink-window": InkWindow;
  }
}
