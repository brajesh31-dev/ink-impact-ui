# Ink Window

[Live standalone demo](../examples/ink-window.html) · [Runtime source](../components/ink-window.js) · [Optional TypeScript declaration](../types/ink-window.d.ts) · [Catalog](../README.md#current-controls)

Copy `components/ink-window.js` only. The original ZZIP polygon lettering, two optical ink gates, responsive layout, range input semantics and form logic are contained in one module with no imported resources.

```html
<script type="module" src="./ink-window.js"></script>
<form>
  <ii-ink-window name="selection" value="25,75"></ii-ink-window>
  <button type="reset">Reset</button>
</form>
```

## Actual interval selection

This is a pair of independently editable lower and upper interval bounds, each within 0–100. The lower bound's maximum is the current upper bound; the upper bound's minimum is the current lower bound. Both can meet at a collapsed interval. The ZZIP lettering physically stretches to the selected window and the two ink gates remain registered to its actual endpoints.

The value getter returns a fresh two-number array. Assign an array of numeric entries or a pair string, normalized to integer bounds, or initialize through the value attribute. Reversed values normalize to ascending order. Form reset restores the declared initial interval.

## Native API

The host submits the precise JSON-serialized integer pair under its name. User range movement emits composed bubbling input, and change fires on committed native input interaction. Scripted values synchronize both inputs and the stage silently. Disabled attribute/property and disabled ancestor fieldsets prevent user actions and omit the form entry.

Two real native sliders are independently labeled Lower bound and Upper bound, with their dynamic minimum/maximum exposed. Native keyboard behavior, focus and pointer input work without another library. The hand-drawn stroke art is decorative to assistive technology. Reduced motion removes transitions but does not affect actual constraints.

## Interval contract reference

| Surface | Meaning |
|---|---|
| `value` getter | Fresh two-number tuple `[lower, upper]` |
| Setter | Two-entry array or comma/space-separated string; finite entries rounded/clamped 0–100 and sorted |
| Default | `[25,75]` when absent or pair is invalid/incomplete |
| Equality | Collapsed interval is valid; lower and upper may meet but cannot cross |
| Form value | JSON string such as `[10,90]` |
| Disabled | Both labeled ranges disabled; field omitted from FormData |

The two native ranges are not independent arbitrary sliders. Lower's maximum is always the current upper value; upper's minimum is always the current lower value. Scripted reversed values sort into ascending order, while native user movement is bounded by the currently opposite endpoint. The word ZZIP and its two gates reflect the actual selected interval. A zero-width interval is possible and may visually compress to a narrow mark; the tuple remains exact.

## Application example: filter a local set of data

```html
<form id="window-filter">
  <ii-ink-window name="interval" value="20,80"></ii-ink-window>
  <button type="reset">Reset interval</button>
</form>
<script type="module">
  import './components/ink-window.js';
  const form = document.querySelector('#window-filter');
  const windowControl = form.querySelector('ii-ink-window');
  const values = [10, 25, 50, 75, 90];
  windowControl.addEventListener('input', ({ detail }) => {
    const [lo, hi] = detail.value;
    console.log(values.filter(n => n >= lo && n <= hi));
  });
  windowControl.value = [90, 10];
  console.log(JSON.parse(new FormData(form).get('interval'))); // [10,90]
</script>
```

The form data is JSON, not two separately named fields. If an external submission format expects two values, unpack the tuple explicitly. The getter and event data return copies. Current implementation has fixed 0–100 units and step 1; convert to time, prices or other units in the surrounding application rather than writing unsupported min/max properties.

## Native operation and event boundaries

Each endpoint exposes a separate range label and native keyboard controls. Moving a handle emits input while the interval changes and native change at commitment. Programmatic pair assignments are silent. Because current bounds synchronize immediately, trying to move across the other endpoint does not create an invalid intermediate tuple. When reduced motion is active, gate and glyph registration jump to the committed/current endpoints without affecting operation.

## Verification and edge cases

The hosted browser drives lower to its existing 75 upper endpoint, attempts one additional right movement and confirms [75,75]; it then expands upper, moves both endpoints, and verifies [1,99], native form serialization and the real CSS lower registration 0.01. Reset restores [25,75] and disabling removes the entry at all tested widths.

Manually exercise reversed/out-of-range inputs, a malformed pair, [0,0], [100,100] and distinct independent instances. Check both keyboard labels and the two current native bounds. If the lower handle stops unexpectedly, inspect the actual current upper bound; it is a designed interval constraint. Do not directly write the stage's CSS variables, because that would not update the tuple or form value.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
