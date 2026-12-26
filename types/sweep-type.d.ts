/** Optional TypeScript declarations for standalone sweep-type. Original MIT software. */
export type SweepSelection = "left" | "center" | "right";
export interface SweepTypeDetail { value: SweepSelection; }
export declare class SweepType extends HTMLElement {
  value: SweepSelection;
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-sweep-type": SweepType;
  }
}
