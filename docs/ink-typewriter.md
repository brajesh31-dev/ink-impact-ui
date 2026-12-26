# Ink Typewriter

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
