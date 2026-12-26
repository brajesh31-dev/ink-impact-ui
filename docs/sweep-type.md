# Sweep Type

[Live standalone demo](../examples/sweep-type.html) · [Runtime source](../components/sweep-type.js) · [Optional TypeScript declaration](../types/sweep-type.d.ts) · [Catalog](../README.md#current-controls)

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

## State contract reference

| Surface | Meaning |
|---|---|
| `value` | Exact string `left`, `center`, or `right` |
| Default | `center` when the attribute is absent or a value is unrecognized |
| `disabled` | Blocks all three native radio operations |
| `name` | One native form string for the current lane |

The three lanes are fixed identifiers rather than arbitrary data or translated display labels. The state normalizer is intentionally strict: uppercase strings and unknown lanes normalize to center. The internal radios carry the same identifiers, and each checked state synchronizes with the visual SWISH mark. Its registered scene offset is 3%, 36.5% and 70% for left, center and right respectively. These numbers describe the current artwork implementation, not a public CSS positioning API.

## Application example: mapping a real alignment preference

```html
<form id="layout-settings">
  <ii-sweep-type name="alignment" value="center"></ii-sweep-type>
  <button type="reset">Reset layout</button>
</form>
<p id="preview">This copy follows the selected alignment.</p>
<script type="module">
  import './components/sweep-type.js';
  const control = document.querySelector('ii-sweep-type');
  const preview = document.querySelector('#preview');
  control.addEventListener('change', ({ detail }) => {
    preview.style.textAlign = detail.value;
  });
  control.value = 'right';
  preview.style.textAlign = control.value;
</script>
```

The application reads the semantic string rather than extracting a visual left percentage. FormData includes one value when enabled even if that value is the default. This control is a three-way selection, not a multi-select checkbox set, tab content controller or reorder widget. For independent selections use [Imprint Pick](imprint-pick.md); for a content disclosure use [Ink Fold](ink-fold.md).

## Event behavior and keyboard support

Selecting a different lane through the actual radio group emits input and then change carrying detail.value; assigning an existing normalized selection or a property write does not emit a user event. The radio group follows native directional keyboard interactions. Visible lane labels and focus cues make the selected option meaningful independent of ink color. Reduced-motion preferences suppress travel animation without altering the selected lane, form entry or radio checked state.

## Verification and integration edge cases

The hosted browser test focuses CENTER and presses ArrowRight; it then checks the right value and 70% registered scene position. Native form reset returns center in the gallery, and disabling removes the form entry in all three viewports. To further exercise the public contract:

1. Select all three lanes independently and confirm that exactly one radio is checked at a time.
2. Assign an unknown value and verify center; assign an existing value and verify no false input/change notification.
3. Change the declared value attribute to left; after a property update, reset should return left.
4. Use two instances in different forms and confirm their choices remain independent.

If the visual position or application layout appears stale, confirm which element received your event listener and use the actual value property. The scene's CSS variables are internal implementation details; writing them directly cannot select a radio or update FormData.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
