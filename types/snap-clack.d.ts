/** Optional TypeScript declarations for standalone snap-clack. Original MIT software. */
export interface SnapClackDetail { checked: boolean; }
export declare class SnapClack extends HTMLElement {
  checked: boolean;
  readonly value: "on" | "off";
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-snap-clack": SnapClack;
  }
}
