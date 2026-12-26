# Ink Vector Pad

Copy `components/ink-vector-pad.js` only. All original ZAP letter geometry, crosshair, input and two-axis coordinate logic are contained in the same dependency-free ES module.

```html
<script type="module" src="./ink-vector-pad.js"></script>
<form>
  <ii-ink-vector-pad name="vector" value="50,50"></ii-ink-vector-pad>
</form>
```

## Two-dimensional operation

Select an actual point in a 0–100 X and Y coordinate space. Move the original ZAP burst by pressing, clicking or dragging within the coordinate plane. The crosshair and the lettering are registered to the same true coordinates. Values clamp at plane boundaries; a separate labeled native X and Y range offers accessible precise adjustment.

The value getter returns a fresh two-number tuple. Assign an array or comma/space-separated pair. Each coordinate normalizes to the nearest bounded integer. The initial value attribute defines form reset. FormData submits the exact JSON-serialized tuple.

## Keyboard, pointer and events

Focus the pad and use Arrow Left/Right/Up/Down to move one unit; hold Shift for ten-unit movement. Home and End move to the coordinate corners. Pointer capture keeps the selected point updated during drag. Cancelling restores the starting tuple; while the control is connected and enabled this restoration can emit input but never a committed change. Accepted drag release emits change once when the state changed.

User actions emit composed bubbling input/change with detail.value containing a fresh tuple; programmatic values synchronize all visuals and controls silently. Disabled property or disabled ancestor fieldset cancels unfinished interaction and omits the form value. The output exposes actual coordinate state while decorative lettering is hidden from assistive technology. No transition is required for the functional coordinate mapping.
