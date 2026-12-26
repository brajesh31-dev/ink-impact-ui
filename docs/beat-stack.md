# Beat Stack

[Live standalone demo](../examples/beat-stack.html) · [Runtime source](../components/beat-stack.js) · [Optional TypeScript declaration](../types/beat-stack.d.ts) · [Catalog](../README.md#current-controls)

## Import

Load exactly one dependency-free module. Copy `components/beat-stack.js` into the project and load it as a module.

```html
<script type="module" src="./beat-stack.js"></script>
<form>
  <ii-beat-stack name="control" value="2"></ii-beat-stack>
  <button type="reset">Reset</button>
</form>
```

## State and operation

The value is an integer from zero to five. Increment and decrement pushbuttons are disabled at the corresponding bounds. Every visible THOOM plate represents one current integer unit; removing a beat hides that plate.

## Event and form behavior

User interactions update readable properties before dispatching bubbling, composed input and change events. A scripted assignment does not emit user events. Use the host's disabled property or disabled form fieldset to suppress interactions and omit the value from FormData. Form reset restores declared attributes; restored state is normalized.

## Accessibility and motion

Visible onomatopoeia is decorative to assistive technology; native range, switch, radio or pushbutton semantics communicate the control's real purpose. The custom focus indicators use high-contrast outlines. Reduced motion disables transitions while retaining the correct final visual state.

## Verification

The browser regression suite tests state, form and keyboard behavior, visual state, independent instances, source isolation and responsive layouts. See the repository test files before expanding or refactoring.

## State contract reference

| Surface | Value |
|---|---|
| `value` property/attribute | Bounded whole count 0–5; numeric conversion rounded then clamped |
| Default | 2 if absent; non-finite conversion fallback 2 |
| `disabled` | Blocks both user buttons; the native form excludes this element |
| `name` | One integer string in native FormData |

This control represents a small real quantity. Each active THOOM plate corresponds to a current unit, and the count readout comes from that same integer. The Add and Remove buttons are disabled at 5 and 0 respectively. A plate has no independent value or click listener; it is the visual registration of the count. There are no custom min/max attributes or configurable increment sizes.

## Application example: allocating a bounded set of slots

```html
<form id="impact-order">
  <ii-beat-stack name="beat-count" value="2"></ii-beat-stack>
  <button type="reset">Reset quantity</button>
</form>
<p id="quantity"></p>
<script type="module">
  import './components/beat-stack.js';
  const stack = document.querySelector('ii-beat-stack');
  const display = document.querySelector('#quantity');
  const paint = () => display.textContent = stack.value + ' slots selected';
  stack.addEventListener('change', paint);
  stack.value = 4;
  paint();
</script>
```

A user operation changes exactly one unit and dispatches input followed by change with detail.value. There is no staged draft count or delayed animation commit. The outer application may map the 0–5 value to its own independent calculation. If your domain requires fractions or larger quantities, this fixed small-count control does not expose that configuration.

## Interaction and accessibility contract

The action row has two genuine buttons with explicit add/remove accessible names. Tab reaches enabled buttons, and native Space/Enter activates them. When a boundary disables one button, keyboard users can move to the other. The central live count communicates state; decorative THOOM plates supplement the readout rather than serving as the only way to infer quantity. With reduced motion the active plates update immediately.

## Verification and common edge cases

The hosted test starts from 2, clicks Add and confirms count 3 and exactly three active plates before checking native form submission; the same run resets and disables the control. Manual supplemental checks:

- Move from 0 to 5 and back; verify the appropriate boundary button is disabled.
- Set value to 2.7, -8, 88 and non-finite input; expect 3, 0, 5 and 2.
- Verify that zero contributes the string "0" for a named enabled field rather than disappearing.
- Change value programmatically; the count and stack update without a user input/change event.
- Reset to a declared initial value, not the last property assignment.

If the number of visible plates seems inconsistent, query the host's value getter and the actual active state, not animation completion. The plates can be transitioning while the true quantity has already committed. Use the host value or native FormData for any action beyond simple presentation.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
