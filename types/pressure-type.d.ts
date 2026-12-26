/** Optional TypeScript declarations for standalone pressure-type. Original MIT software. */
export interface PressureInputDetail { value: number; }
export declare class PressureType extends HTMLElement {
  get value(): number;
  set value(next: number | string);
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-pressure-type": PressureType;
  }
}
