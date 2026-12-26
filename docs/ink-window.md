# Ink Window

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
