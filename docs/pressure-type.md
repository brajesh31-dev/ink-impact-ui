# Pressure Type

[Live standalone demo](../examples/pressure-type.html) · [Runtime source](../components/pressure-type.js) · [Optional TypeScript declaration](../types/pressure-type.d.ts) · [Catalog](../README.md#current-controls)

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

## State contract reference

| Surface | Supported value | Behavior |
|---|---|---|
| `value` property | Number; numeric string accepted by the setter | Round to whole unit; clamp 0–100; non-finite conversion falls back to 50 |
| `value` attribute | Numeric text | Default 50 when absent; later attribute change also updates the value |
| `disabled` | Boolean presence or property | Disables range and both increment buttons; native form excludes the custom element |
| `name` | Form field name | Native submission under this name; no extra hidden input is needed |

The visual compression is not a separate animation setting. At value 0 the word is broad with separated letters; increasing pressure moves the opposing ink jaws together, contracts the word and adjusts the individual letter offsets. At 80 or more the scene enters its high-pressure appearance. The actual readout and FormData remain the integer, independent from the CSS transition duration. No configurable min/max or precision attribute is implemented: use the fixed 0–100 scale, and convert in application code if needed.

## Application example: preview versus commit

A pressure field can control a local visual effect without saving every intermediate movement. Use input for immediate preview and change for the accepted setting.

```html
<form id="pressure-settings">
  <ii-pressure-type name="ink-pressure" value="40"></ii-pressure-type>
  <button type="reset">Restore preset</button>
</form>
<script type="module">
  import './components/pressure-type.js';
  const press = document.querySelector('ii-pressure-type');
  press.addEventListener('input', ({ detail }) => {
    document.documentElement.style.setProperty('--ink-pressure', detail.value / 100);
  });
  press.addEventListener('change', ({ detail }) => {
    console.log('Committed pressure:', detail.value);
  });
  press.value = 72; // silent programmatic update
  console.log(new FormData(document.querySelector('#pressure-settings')).get('ink-pressure'));
</script>
```

The final string is "72". A form reset returns the declared 40, not the last property write. The two step buttons perform a five-unit operation and commit immediately. The native range can emit multiple input notifications as it moves, followed by change. Reaching a boundary does not create a new value; application code should compare committed settings before performing expensive work.

## Interaction, accessibility and validation checklist

- Tab to the range and use its native arrow keys; Home and End reach the supported endpoints. The two labeled buttons are a second native operation path.
- View the scene at 0, 50, 80 and 100; verify actual letter spacing, normalized compression, readout and class agree rather than relying only on motion.
- Assign -5, 135 and a non-finite numeric string in application code; expect 0, 100 and 50 respectively. Assign the same normalized value and verify no synthetic user operation.
- Set the host disabled or place it inside a disabled fieldset. The nested range and step buttons must be disabled, and FormData must omit the field.
- With reduced motion, the word registers the final pressure without transition; the range remains keyboard operable.

The hosted regression specifically exercises End to reach 100, checks real compression and high-pressure state, then clicks decrease to obtain 95; it also verifies native form serialization, reset and disabling at all tested widths. Script normalization checks above describe the source contract and can be reproduced manually in the standalone example.

## Troubleshooting

If the word moves but application state does not, listen to the custom element rather than a CSS animation event. If no field appears in FormData, check the host's name, form association and disabled state. If a custom percentage appears reset unexpectedly, inspect the declared value attribute; property writes deliberately do not redefine that reset preset.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
