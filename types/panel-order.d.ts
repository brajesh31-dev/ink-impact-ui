/** Optional TypeScript declarations for standalone panel-order. Original MIT software. */
export type PanelId = "bap" | "zing" | "pow";
export interface PanelOrderDetail { value: PanelId[]; }
export declare class PanelOrder extends HTMLElement {
  get value(): PanelId[];
  set value(next: readonly PanelId[] | string);
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-panel-order": PanelOrder;
  }
}
