/** Optional TypeScript declarations for standalone ink-rating. Original MIT software. */
export interface InkRatingDetail { value: number; }
export declare class InkRating extends HTMLElement {
  get value(): number;
  set value(next: number | string);
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-ink-rating": InkRating;
  }
}
