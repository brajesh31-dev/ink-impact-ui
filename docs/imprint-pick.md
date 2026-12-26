# Imprint Pick

[Live standalone demo](../examples/imprint-pick.html) · [Runtime source](../components/imprint-pick.js) · [Optional TypeScript declaration](../types/imprint-pick.d.ts) · [Catalog](../README.md#current-controls)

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

## State and serialization reference

| Surface | Meaning |
|---|---|
| `value` getter | Fresh array of recognized selected IDs in fixed catalog order |
| `value` setter | Known-ID array or comma/space-separated string; duplicates and unknowns removed |
| Accepted IDs | `tick`, `tack`, `tock` |
| Default | Empty selection when no value attribute is present |
| `name` | Each selected value is appended as a repeated native FormData entry |
| `disabled` | Blocks individual checkboxes and Clear; omits all entries |

The visual impression plates have independent pressed states and do not depend on another plate being selected. Normalization uses the fixed item catalog order tick, tack, tock rather than the order in which the user clicked. That makes FormData stable even when the same selections were reached in a different sequence.

## Application example: applying several independent styles

```html
<form id="impression-preferences">
  <ii-imprint-pick name="impressions" value="tick"></ii-imprint-pick>
  <button type="reset">Restore first impression</button>
</form>
<script type="module">
  import './components/imprint-pick.js';
  const form = document.querySelector('#impression-preferences');
  const pick = form.querySelector('ii-imprint-pick');
  pick.addEventListener('change', ({ detail }) => {
    console.log('Selected independent impressions:', detail.value);
  });
  pick.value = ['tock', 'tick', 'tick'];
  console.log(new FormData(form).getAll('impressions')); // ["tick", "tock"]
</script>
```

Use getAll, not get, when reading repeated values. An empty enabled selection is represented by no repeated entries, unlike a Boolean field that explicitly submits an off string. If a server requires at least one selection, implement domain validation around the actual array; this host does not expose a required attribute. The returned array and event detail are fresh copies, so changing an array in application memory does not mutate the control until reassigned.

## Interaction and accessibility

Each plate overlays a genuine native checkbox with an explicit accessible name TIK, TAK or TOK. The plate visually depresses and shows selected texture/geometry while the actual checked state is authoritative. Tab and Space operate each independent choice; Clear is a native button and is disabled when no plates are selected. The count readout is live. Reduced motion retains selected styling without travel.

Changing the host's name updates its repeated FormData mapping. Form reset reconstructs the declared initial selection and state restoration handles the serialized array. User toggles or Clear emit input and change once per changed array; repeated assignments and programmatic changes do not generate user events.

## Verification and troubleshooting

The current hosted test begins with tick, checks TAK, confirms the two-value array and two actual checked inputs, and sees two separate impressions entries in FormData. Reset restores tick; disabled excludes both. Additional edge cases include unknown IDs, duplicates, clearing completely, changing name, independent instances, and unusual click order.

If a selected plate is absent in application data, inspect getAll and the host's name. If the order surprises you, remember the component intentionally returns fixed catalog order rather than click history. For an ordered selection use [Panel Order](panel-order.md), which represents a different state contract.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
