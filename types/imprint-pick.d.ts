/** Optional TypeScript declarations for standalone imprint-pick. Original MIT software. */
export type ImprintId = "tick" | "tack" | "tock";
export interface ImprintPickDetail { value: ImprintId[]; }
export declare class ImprintPick extends HTMLElement {
  get value(): ImprintId[];
  set value(next: readonly ImprintId[] | string);
  disabled: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    "ii-imprint-pick": ImprintPick;
  }
}
