# Snap Clack

## Import

Load exactly one dependency-free module. Copy `components/snap-clack.js` into the project and load it as a module.

```html
<script type="module" src="./snap-clack.js"></script>
<form>
  <ii-snap-clack name="control" checked></ii-snap-clack>
  <button type="reset">Reset</button>
</form>
```

## State and operation

The checked property controls a Boolean native switch; the value getter serializes on or off. Press Enter or Space on the switch to latch and release. Input and change contain detail.checked. The typography rotates and settles into the latch when checked.

## Event and form behavior

User interactions update readable properties before dispatching bubbling, composed input and change events. A scripted assignment does not emit user events. Use the host's disabled property or disabled form fieldset to suppress interactions and omit the value from FormData. Form reset restores declared attributes; restored state is normalized.

## Accessibility and motion

Visible onomatopoeia is decorative to assistive technology; native range, switch, radio or pushbutton semantics communicate the control's real purpose. The custom focus indicators use high-contrast outlines. Reduced motion disables transitions while retaining the correct final visual state.

## Verification

The browser regression suite tests state, form and keyboard behavior, visual state, independent instances, source isolation and responsive layouts. See the repository test files before expanding or refactoring.
