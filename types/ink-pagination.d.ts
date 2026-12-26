/** Optional TypeScript declarations for standalone ink-pagination. Original MIT software. */
export interface InkPaginationDetail { page: number; pages: number; }
export declare class InkPagination extends HTMLElement {
  get value(): number;
  set value(next: number | string);
  readonly pages: number;
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-ink-pagination": InkPagination;
  }
}
