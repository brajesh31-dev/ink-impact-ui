/** Optional declaration for standalone Ink Splitter. Original MIT software. */
export interface InkSplitterDetail { value: number; }
export declare class InkSplitter extends HTMLElement {
  get value(): number;
  set value(next: number | string);
  disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { "ii-ink-splitter": InkSplitter; } }
