# Ink Rating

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
