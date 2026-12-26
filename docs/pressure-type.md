# Pressure Type

## Import

Load exactly one dependency-free module. Copy `components/pressure-type.js` into the project and load it as a module.

```html
<script type="module" src="./pressure-type.js"></script>
<form>
  <ii-pressure-type name="control" value="50"></ii-pressure-type>
  <button type="reset">Reset</button>
</form>
```

## State and operation

An integer between 0 and 100. The native range supports the browser keyboard contract; minus and plus buttons adjust by five. Input fires while moving and change when committed. Compression decreases the letter group width and spread, and drives the jaws inward.

## Event and form behavior

User interactions update readable properties before dispatching bubbling, composed input and change events. A scripted assignment does not emit user events. Use the host's disabled property or disabled form fieldset to suppress interactions and omit the value from FormData. Form reset restores declared attributes; restored state is normalized.

## Accessibility and motion

Visible onomatopoeia is decorative to assistive technology; native range, switch, radio or pushbutton semantics communicate the control's real purpose. The custom focus indicators use high-contrast outlines. Reduced motion disables transitions while retaining the correct final visual state.

## Verification

The browser regression suite tests state, form and keyboard behavior, visual state, independent instances, source isolation and responsive layouts. See the repository test files before expanding or refactoring.
