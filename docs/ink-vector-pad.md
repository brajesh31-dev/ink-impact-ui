# Ink Vector Pad

[Live standalone demo](../examples/ink-vector-pad.html) · [Runtime source](../components/ink-vector-pad.js) · [Optional TypeScript declaration](../types/ink-vector-pad.d.ts) · [Catalog](../README.md#current-controls)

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

## Coordinate and state reference

| Surface | Meaning |
|---|---|
| `value` getter | Fresh ordered coordinate tuple `[x,y]` |
| Setter | Pair array or whitespace/comma-separated text; each finite value rounded/clamped 0–100 |
| Default | `[50,50]`; invalid individual coordinate falls back to 50 |
| Coordinate orientation | x increases left→right; y increases top→bottom |
| Native form | JSON string tuple, e.g. `[23,77]` |
| Disabled | Stops pointer/keyboard/range interactions, excludes field |

The crosshair and ZAP burst share the same coordinates. The pad uses an inset coordinate plane; 0 and 100 are the plane edges rather than every outer pixel of the component boundary. Pointer position is measured against the plane before normalization. Keyboard and native axis changes use the identical pair. A caller can use these normalized coordinates to position its own object, but the control does not contact an external drawing canvas or apply an application transform automatically.

## Application example: a real position preference

```html
<form id="position-editor">
  <ii-ink-vector-pad name="point" value="50,50"></ii-ink-vector-pad>
  <button type="reset">Return to center</button>
</form>
<script type="module">
  import './components/ink-vector-pad.js';
  const form = document.querySelector('#position-editor');
  const pad = form.querySelector('ii-ink-vector-pad');
  pad.addEventListener('input', ({ detail }) => {
    const [x, y] = detail.value;
    console.log('Preview position:', x, y);
  });
  pad.addEventListener('change', ({ detail }) => {
    console.log('Committed pair:', detail.value);
  });
  pad.value = [23, 77];
  console.log(JSON.parse(new FormData(form).get('point'))); // [23,77]
</script>
```

The getter returns a new array; modify and reassign the pair rather than mutating a retrieved copy. If the application uses a Cartesian coordinate system with y increasing upward, map y to 100 − y in application code. The component itself deliberately uses visual screen coordinates.

## Input, lifecycle and accessibility

Focus the pad and use Arrow Left/Right/Up/Down for one-unit movement, Shift plus an arrow for ten, or Home/End for corners. Equivalent labeled native X and Y sliders allow precise independent keyboard or pointer input. The pad's description/status exposes actual coordinate values. The animated glyph is decorative to assistive technology.

Pointer press and movement use pointer capture; each new pair emits input. Releasing final changed state emits change once. A cancelled gesture restores the initial pair; while connected/enabled, changed restoration can emit one input without a change. Disconnection or native disabling prevents ongoing pointer interaction. Programmatic property assignment normally changes state silently; if it interrupts active user drag, the rollback operation is separate from the scripted assignment.

## Verification and troubleshooting

The hosted browser uses ArrowRight and Shift+ArrowDown from center to check [51,60]. At desktop it performs actual pointer drag from roughly [25,75] toward [30,70], allowing one-unit coordinate rounding. Native axes reach [1,99]; CSS x registration, actual JSON FormData, reset and disabled behavior are verified at all three viewport widths.

Supplemental checks: Home/End, coordinate orientation, invalid or incomplete pair, pointer cancellation and two independently named controls in a form. If visual placement differs from expected outer component pixels, use the inset plane geometry or the normalized state; do not interpret the burst's shadow as a coordinate. Use the actual pair rather than reading a transform.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
