# Imprint Pick

## Install

Copy only `components/imprint-pick.js`. The original angular T, I, A, O and K vector letterforms, three independent stamp panels, scoped style and checkbox logic are all authored inline.

```html
<script type="module" src="./imprint-pick.js"></script>
<form id="pick">
  <ii-imprint-pick name="impressions" value="tick"></ii-imprint-pick>
  <button type="reset">Reset</button>
</form>
```

## Actual operation and API

Independently select any subset of three impression tags: tick, tack and tock. Each native checkbox physically depresses and stamps its corresponding original glyph, with a highlighted ink burst. Deselecting an option releases that plate. This is multi-selection, not an exclusive radio group.

The `value` property returns a new array in catalog order. Set it to an array of recognized identifiers; invalid names and duplicates are dropped. The value attribute can contain comma- or whitespace-separated identifiers and defines the reset default. The returned array can be safely modified without changing internal state until explicitly assigned.

The `disabled` property or disabled ancestor fieldset suppresses changes and native submission. A user toggle or Clear dispatches bubbling composed input/change with detail.value as an independent array.

## Native form submission

ElementInternals stores actual FormData. Every selected option contributes its value under the host's name; an empty selection contributes no entries. For example, selecting TIK and TOK with the name impressions produces:

```js
const data = new FormData(document.querySelector('#pick'));
console.log(data.getAll('impressions')); // ["tick", "tock"]
```

Renaming the form field updates the submission mapping. Native form reset restores the configured selection. Browser state restore uses the serialized array, not guessed visual classes.

## Accessibility and motion

Each plate is associated with a real native checkbox and accessible name. Pointer users select by clicking the plate. Keyboard users Tab to each checkbox and press Space. Visual selected states use geometry, texture, contrast and a checkbox state rather than color alone. Reduced motion disables travel but retains the pressed plate and accurate selection.
