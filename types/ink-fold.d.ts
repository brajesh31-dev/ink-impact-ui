/** Optional TypeScript declarations for standalone ink-fold. Original MIT software. */
export interface InkFoldDetail { open: boolean; }
export declare class InkFold extends HTMLElement {
  open: boolean;
  readonly value: "open" | "closed";
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-ink-fold": InkFold;
  }
}
