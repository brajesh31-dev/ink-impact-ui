# Panel Order

[Live standalone demo](../examples/panel-order.html) · [Runtime source](../components/panel-order.js) · [Optional TypeScript declaration](../types/panel-order.d.ts) · [Catalog](../README.md#current-controls)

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

## State reference

| Surface | Contract |
|---|---|
| `value` getter | New array containing the complete current permutation of BAP, ZING, POW IDs |
| `value` setter | Array or comma/space-separated IDs; preserve first known occurrence and append omitted known IDs in initial catalog order |
| IDs | `bap`, `zing`, `pow` |
| Form contribution | JSON string, e.g. `["zing","bap","pow"]` |
| Default/disabled | Declared value attribute or fixed BAP/ZING/POW order; native disable blocks moves |

Panel Order is a reorder control, not a list selection or an unbounded sorter. Exactly three authored word strips exist; the developer may not replace them with arbitrary label strings via a public API. The real DOM order changes at the same time as the stored permutation. Motion is derived from previous and new row locations; it is a transition from actual order rather than an overlay pretending an item moved.

## Application example: a reading-order choice

```html
<form id="reading-order">
  <ii-panel-order name="panels" value="bap,zing,pow"></ii-panel-order>
  <button type="reset">Restore default order</button>
</form>
<script type="module">
  import './components/panel-order.js';
  const form = document.querySelector('#reading-order');
  const order = form.querySelector('ii-panel-order');
  order.addEventListener('change', ({ detail }) => {
    console.log('Render application items in order:', detail.value);
  });
  order.value = ['pow', 'unknown', 'pow'];
  console.log(JSON.parse(new FormData(form).get('panels')));
  // ["pow","bap","zing"]
</script>
```

A malformed or partial assignment is normalized to one of each item; it cannot remove a required strip or create duplicates. Changing a returned array does not modify internal order. Use change to act on a committed permutation and avoid inferring placement through absolute geometry or animation callbacks.

## Drag, keyboard and focus

Desktop pointer users may drag a strip onto another. A successful drop moves the source to the target's position and commits the resulting order. Dragging alone adds a temporary visual state but does not change the array until the drop. Native earlier/later buttons offer the same logical reorder in single steps. At the first and last positions the corresponding button disables and focus can move to the strip's remaining enabled button.

Reduced-motion preference skips browser animation while preserving actual DOM position and form value immediately. A disabled host suppresses drag and button operations; the visible order remains readable. Restore and reset maintain the complete normalized permutation.

## Verification and integration limits

The hosted suite moves BAP later with its button, checks the exact array and actual DOM order, then at 1280px uses a real drag to POW before moving it back by button. It checks form serialization/reset and disabled exclusion at desktop and both phone widths. Other browsers and touch drag support are not independently certified; use the keyboard/pushbutton alternative where native HTML drag behavior differs.

Supplemental tests include partially specified order, invalid/duplicate IDs, no-op moves at boundaries, focus after reorder, cancelled drag without a commit, and creating independent instances. If the app sees an unexpected order, parse the JSON form value or use the fresh array getter; do not rely on the current animated transform.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
