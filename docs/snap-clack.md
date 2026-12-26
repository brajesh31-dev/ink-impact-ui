# Snap Clack

[Live standalone demo](../examples/snap-clack.html) · [Runtime source](../components/snap-clack.js) · [Optional TypeScript declaration](../types/snap-clack.d.ts) · [Catalog](../README.md#current-controls)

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

## State contract reference

| Surface | Meaning |
|---|---|
| `checked` property | Boolean latch state; a property assignment renders silently |
| `checked` attribute | Boolean-presence reset/default state; even `checked="false"` is present |
| `value` getter | Read-only string `on` or `off` for the actual latch |
| `disabled` property/attribute | Blocks user operation; form-disabled state also applies |
| `name` | Optional native form field name; the off state is explicitly submitted as `off` |

The internal operation is a single native button carrying switch semantics. Its aria-checked value, visible RELEASED/LATCHED status and submitted string are all derived from the same checked flag. The CLACK lettering acts as the moving latch plate: it rotates and travels into the receiving geometry when selected. The pressed feedback is not an additional value. There is no separate text setting, tri-state, or implicit linkage to another switch.

## Application example: an explicit preference

```html
<form id="ink-preferences">
  <ii-snap-clack name="preview-layer" checked></ii-snap-clack>
  <button type="reset">Restore initial preference</button>
</form>
<script type="module">
  import './components/snap-clack.js';
  const relay = document.querySelector('ii-snap-clack');
  relay.addEventListener('change', ({ detail }) => {
    document.body.classList.toggle('preview-enabled', detail.checked);
  });
  relay.checked = false; // programmatic state; no user event
  console.log(relay.value); // "off"
</script>
```

If the latched state represents something in your application, connect the actual checked value to that feature in your handler. Programmatic writes do not automatically run your handler, so update the surrounding application explicitly when setting state from external data. The initialized checked attribute above defines a reset to true; removing the attribute resets the declared default.

## Accessibility and operational boundary

The switch has a stable accessible operation label and announces checked state through aria-checked. Space or Enter activates the real button using its native keyboard interaction. The lettering and decorative rivet geometry do not form independently interactive descendants. Disabled host state turns off the nested button; submitting an enabled off switch still yields the off string, unlike an unchecked native checkbox that may be absent.

A reduced-motion user sees immediate geometry and state. Do not add a required wait for visual latching before updating your application. There is no physical device operation, backend, safety interlock or permission grant associated with this UI state by itself.

## Verification and troubleshooting

Test unlatching as well as latching, explicit off submission, independent instances, form reset, and the difference between removing checked and setting checked="false". The hosted suite specifically focuses the switch, presses Space, and checks the actual checked property and aria-checked against native form results. It verifies form reset and disabled exclusion at 1280, 390 and 320 CSS pixels.

If an enabled off state is missing from an application's data, verify the host name and native form association; if the state is wrong after reset, check for the presence of checked. Assign checked rather than writing the read-only value. Do not manipulate the inner button's aria-checked or visual classes: the component reprojects those from its true flag.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
