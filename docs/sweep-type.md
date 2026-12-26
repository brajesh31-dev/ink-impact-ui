# Sweep Type

## Import

Load exactly one dependency-free module. Copy `components/sweep-type.js` into the project and load it as a module.

```html
<script type="module" src="./sweep-type.js"></script>
<form>
  <ii-sweep-type name="control" value="center"></ii-sweep-type>
  <button type="reset">Reset</button>
</form>
```

## State and operation

The value is left, center or right; unknown assignments normalize to center. Native radio controls support their standard keyboard behavior. Selecting a lane travels the lettering to that column and commits the form value.

## Event and form behavior

User interactions update readable properties before dispatching bubbling, composed input and change events. A scripted assignment does not emit user events. Use the host's disabled property or disabled form fieldset to suppress interactions and omit the value from FormData. Form reset restores declared attributes; restored state is normalized.

## Accessibility and motion

Visible onomatopoeia is decorative to assistive technology; native range, switch, radio or pushbutton semantics communicate the control's real purpose. The custom focus indicators use high-contrast outlines. Reduced motion disables transitions while retaining the correct final visual state.

## Verification

The browser regression suite tests state, form and keyboard behavior, visual state, independent instances, source isolation and responsive layouts. See the repository test files before expanding or refactoring.
