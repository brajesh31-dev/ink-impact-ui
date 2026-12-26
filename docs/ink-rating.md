# Ink Rating

[Live standalone demo](../examples/ink-rating.html) · [Runtime source](../components/ink-rating.js) · [Optional TypeScript declaration](../types/ink-rating.d.ts) · [Catalog](../README.md#current-controls)

Copy `components/ink-rating.js` only. It contains original KIRA glyph path art, five star shapes and exact inline SVG clipping, visually hidden but operable native rating radio inputs, a large native slider alternative, scoped styling and form logic.

```html
<script type="module" src="./ink-rating.js"></script>
<form>
  <ii-ink-rating name="score" value="2.5"></ii-ink-rating>
</form>
```

## Actual rating and preview

Choose a half-step score from 0 to 5. Pointer hover over a half-step plate previews the corresponding KIRA position and exact star-fill fractions but does not modify the committed value or form data. Moving out restores the real value. Activating a choice commits it. The large slider is an equivalent real input, including zero; Clear explicitly resets.

The value property accepts a numeric value normalized to the closest 0.5 step within 0–5. The initial value attribute is restored by form reset. Each SVG star's clip rectangle width is derived from the fractional part of the current committed or preview score; for example the fifth star is clipped to half its full width at 4.5.

## Form and events

The host's native form contribution is the committed numeric string. Preview never emits user-change events or modifies FormData. Actual radio selection or Clear dispatches bubbling composed input/change with detail.value. The native slider emits input during movement and change on commit. Scripted assignment is silent. Disabled attribute/property and disabled ancestor fieldset prevent interaction, cancel preview, and omit the form entry.

## Accessibility

Ten native radio half-step choices have explicit accessible names. Keyboard operation follows native radio semantics. The alternative large range is labeled and uses 0.5 increments, offering reliable interaction at narrow widths and for touch users. The visual star artwork is decorative and the textual score distinguishes preview from committed state. Reduced motion removes transient movement but retains actual score and mask geometry.

## Rating, preview and clip contract

| Surface | Meaning |
|---|---|
| `value` | Committed numeric score, normalized in 0.5 steps from 0–5 |
| `value` attribute | Configured reset score, default 0 |
| Hover preview | Temporary visual score only; does not change value or FormData |
| Native radio group | Ten selectable half steps 0.5–5 |
| Native slider | Same committed rating with min 0, max 5, step .5 |
| `name` | Actual committed numeric string, including zero |
| `disabled` | Blocks radio/slider/clear, cancels preview and omits form field |

The five star masks represent true fractional geometry. For star index i counted from zero, its fraction is the visible score minus i, clamped between zero and one. A score of 4.5 gives four fully filled stars and a fifth clip rectangle width 32.5 of its 65-unit viewBox. The original KIRA burst moves to the normalized score position. The temporary hover score can change this appearance without changing the committed property; the textual status differentiates PREVIEW and COMMITTED.

## Application example: saving an actual rating

```html
<form id="rating-feedback">
  <ii-ink-rating name="score" value="2.5"></ii-ink-rating>
  <button type="submit">Read score</button>
</form>
<script type="module">
  import './components/ink-rating.js';
  const form = document.querySelector('#rating-feedback');
  const rating = form.querySelector('ii-ink-rating');
  rating.addEventListener('change', ({ detail }) => {
    console.log('Committed rating:', detail.value);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    console.log(Number(new FormData(form).get('score')));
  });
</script>
```

Do not persist the visible hover score, output text during preview or SVG mask width. Read rating.value or the native form value. The native slider emits input while edited and change on commitment; choosing a native radio or Clear commits immediately. Property assignment normalizes silently. The control does not define a required rating; applications that require a positive quantity should enforce that separately.

## Input and accessibility

The ten native radio controls expose explicit half-step accessible names. At narrow touch widths the full-width range is the more convenient equivalent input. The slider also provides a keyboard path to zero without using Clear. Color, star fraction, position and text status cooperate; no one visual color serves as the only indication. Motion reduction preserves real fractional clipping and input operation.

Hover previews are not required for touch operation. Moving away restores the committed score; disabled state also clears any preview. Application code should not treat pointer preview as a vote.

## Verification and troubleshooting

The hosted browser hovers 4.5 while committed value remains 2.5, verifies PREVIEW and half fifth clip width, checks the native radio to commit 4.5, and uses slider ArrowLeft/ArrowRight to move to 4 and back. Native FormData, reset/disabled and isolated module checks then verify committed behavior at the tested widths.

Additional checks: zero via Clear and slider, fractional rounding, out-of-range values, hover leaving, equivalent radio/slider state and independent instances. If clicking a radio seems to display a different value while moving the pointer, look at PREVIEW vs COMMITTED status and inspect rating.value. Do not persist visual-only feedback.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
