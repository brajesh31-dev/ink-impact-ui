/** Optional TypeScript declarations for standalone ink-typewriter. Original MIT software. */
export interface InkTypewriterDetail { value: string; }
export declare class InkTypewriter extends HTMLElement {
  value: string;
  readonly maxLength: number;
  required: boolean;
  readonly validity: ValidityState;
  readonly validationMessage: string;
  readonly willValidate: boolean;
  checkValidity(): boolean;
  reportValidity(): boolean;
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-ink-typewriter": InkTypewriter;
  }
}
