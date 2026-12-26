# Ink Typewriter

[Live standalone demo](../examples/ink-typewriter.html) · [Runtime source](../components/ink-typewriter.js) · [Optional TypeScript declaration](../types/ink-typewriter.d.ts) · [Catalog](../README.md#current-controls)

Copy only `components/ink-typewriter.js`. The entire original SVG TAK! letter carriage, ruled ink track, scoped styles, native text box and validation/form logic are contained inline.

```html
<script type="module" src="./ink-typewriter.js"></script>
<form>
  <ii-ink-typewriter name="note" value="ink" maxlength="24" required></ii-ink-typewriter>
  <button type="reset">Reset</button>
</form>
```

## Actual operation

A bounded editable one-line text field. The typographic carriage moves along the ruled strip according to the actual native insertion cursor; pressing Home and End, changing selection or typing moves the carriage. An independent ink-fill tally is proportional to the actual text length, and the count shows characters used against the configured maximum.

The value property reads/writes a normalized string. Newlines are removed and text is bounded to the maximum native UTF-16 length; an incomplete trailing high surrogate is removed. Set the maxlength attribute to 4–48 (default 24). The placeholder attribute changes the native input hint. The initial value attribute defines the form reset value.

## Validation and form behavior

The required property/attribute makes an empty note invalid. ElementInternals reports valueMissing and anchors the message to the actual text box. The host exposes validity, validationMessage, willValidate, checkValidity() and reportValidity(). Programmatic assignments respect the same normalization. The disabled property or disabled ancestor fieldset suppresses editing and omits the value from form submission.

Native FormData submits the real note string under the host name. User edits emit bubbling composed input events; committed editing emits change, and Clear explicitly commits an empty value. Programmatic assignments are silent.

## Accessibility and motion

The real editable input has a visible native label, browser keyboard/cursor semantics and clear button. The decorative typewriter mechanism is reserved for visual users and does not create a second keyboard stop. Reduced-motion skips the carriage travel while preserving actual cursor mapping and ink count. Validation is functional, not merely a red decoration.

## State and validation reference

| Surface | Contract |
|---|---|
| `value` | Actual string, with CR/LF removed and bounded to configured maximum |
| `maxlength` attribute | Integer 4–48; absent/non-finite fallback 24; getter is read-only |
| `required` | Boolean-presence validation; empty enabled note becomes valueMissing |
| `placeholder` | Native input hint, not default text |
| `validity`, `validationMessage`, `willValidate` | Read-only native ElementInternals validation state |
| `checkValidity()`, `reportValidity()` | Standard-style host methods delegated to ElementInternals |
| `disabled` | Disables actual text field and Clear; omits form entry |

String length uses JavaScript and native maxlength UTF-16 code units, not grapheme count. A cutoff removes an incomplete trailing high surrogate. Complex joined emoji can therefore use more than one counted unit; this is a one-line bounded input, not a grapheme-aware word processor. The native insertion cursor is tracked independently from text length: moving Home and End changes TAK's carriage position, but the actual text and form contribution do not change.

## Application example: small required text field

```html
<form id="proof">
  <ii-ink-typewriter name="note" value="ink" maxlength="16" required></ii-ink-typewriter>
  <button type="submit">Read note</button>
  <button type="reset">Reset to initial copy</button>
</form>
<script type="module">
  import './components/ink-typewriter.js';
  const form = document.querySelector('#proof');
  const writer = form.querySelector('ii-ink-typewriter');
  writer.addEventListener('input', ({ detail }) => console.log('Working text:', detail.value));
  writer.addEventListener('change', ({ detail }) => console.log('Committed text:', detail.value));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (writer.reportValidity()) console.log(new FormData(form).get('note'));
  });
</script>
```

The native editable field is inside Shadow DOM, but validation is attached to the host and anchored to the field. An empty non-required note contributes an empty string. Changing maxlength normalizes the existing note; changing placeholder does not insert content. Programmatic value assignment is silent, and changing the declared value attribute defines subsequent native reset behavior.

## Interaction and visual registration

Native typing and editing use ordinary browser text semantics. The ink meter maps the actual text length over maxlength; the vector carriage uses the real insertion cursor fraction. Cursor-only updates do not fake input/change operations on the surrounding application. Clear is a real button that changes the note and focuses the editable field. The typed value is not interpreted as HTML or executed; the application remains responsible for context-appropriate escaping when using it elsewhere.

## Verification and troubleshooting

The hosted browser empties the required field and checks checkValidity false, fills proof and checks true, then uses Home and End to assert cursor fractions 0 and 5/16. The form returns proof, reset returns ink, and disabled hides the field contribution at all verified viewports.

Additional manual tests: placeholder versus actual value, over-limit paste, mixed Unicode and newlines, changing maxlength, required and disabled combinations, and independent instances. If a note fails validation, inspect the host's validity and reportValidity rather than the visual ink fill. If an event listener does not see cursor movement, that is intentional: cursor position is presentation state, not a text edit.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
