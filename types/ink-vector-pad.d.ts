/** Optional declaration for standalone Ink Vector Pad. Original MIT software. */
export type InkVector = [number, number];
export interface InkVectorDetail { value: InkVector; }
export declare class InkVectorPad extends HTMLElement {
  get value(): InkVector;
  set value(next: readonly [number,number] | string);
  disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { "ii-ink-vector-pad": InkVectorPad; } }
