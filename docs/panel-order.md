# Panel Order

Copy only `components/panel-order.js`. This source contains original angular BAP, ZING and POW SVG letter paths, scoped ink strip styling, drag/drop, keyboard-operable move buttons, ordering and animation.

```html
<script type="module" src="./panel-order.js"></script>
<form>
  <ii-panel-order name="priority"></ii-panel-order>
  <button type="reset">Reset</button>
</form>
```

## Actual operation and state

The component selects a reading-order permutation for three known original word strips. Drag a strip onto another to move it into that position. Native earlier/later buttons move an item one position and become disabled at the boundaries. Every move commits the new real order, not just a visual overlay.

The value property returns a fresh array of identifiers in current order. Accepts an array or comma/space-separated string. Unknown IDs are dropped; duplicates are normalized and omitted known IDs append in default order. The initial value attribute defines the form reset order.

The native form submits the exact JSON-serialized permutation under the host name. User changes emit bubbling composed input/change events carrying detail.value. Programmatic assignment changes silently. The disabled property/attribute and ancestor fieldset omit the value from the form and prevent both pointer and keyboard reordering.

## Motion and accessibility

The strip elements are moved in the actual DOM order, then browser-native animation interpolates from their previous measured positions. Reduced-motion preference skips the animation and retains immediate correct order. Native button labels specify the specific word and direction; keyboard focus follows a moved item and shifts to its other enabled arrow at a boundary. Drag is optional, not the only operation path.

The live ledger reports the actual reading order. All original glyph shapes are decorative to assistive technology; native buttons and ordered list semantics convey the operation.
