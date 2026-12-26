/** Optional TypeScript declarations for standalone beat-stack. Original MIT software. */
export interface BeatStackDetail { value: number; }
export declare class BeatStack extends HTMLElement {
  get value(): number;
  set value(next: number | string);
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-beat-stack": BeatStack;
  }
}
