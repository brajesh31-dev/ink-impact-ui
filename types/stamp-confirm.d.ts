/** Optional TypeScript declarations for standalone stamp-confirm. Original MIT software. */
export interface StampConfirmationDetail { confirmed: boolean; }
export declare class StampConfirm extends HTMLElement {
  confirmed: boolean;
  readonly value: "confirmed" | "pending";
  readonly duration: number;
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-stamp-confirm": StampConfirm;
  }
}
