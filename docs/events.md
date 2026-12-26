# Form and event contracts

[Catalog](../README.md#current-controls) · [Integration](integration.md) · [Architecture](architecture.md)

This guide describes the existing 14 native custom elements. It is a state/API reference, not a substitute for each control's detailed guide.

## Event matrix

User-generated notifications are bubbling, composed CustomEvents with a domain-specific detail. Programmatic property assignments usually render silently. Do not rely on shadow-root visual changes, CSS classes or animation callbacks to infer application values.

| Element tag | Detail emitted by user operation | Commit behavior |
|---|---|---|
| `ii-pressure-type` | `{value: number}` | Native range input/change; discrete ±5 button emits both |
| `ii-snap-clack` | `{checked: boolean}` | Native button toggles and emits input/change |
| `ii-sweep-type` | `{value: "left"|"center"|"right"}` | Changed native radio selection commits |
| `ii-beat-stack` | `{value: number}` | Each changed unit commits |
| `ii-stamp-confirm` | `{confirmed: boolean}` | Completed hold or Clear only |
| `ii-imprint-pick` | `{value: string[]}` | Changed independent selection/Clear commits |
| `ii-panel-order` | `{value: string[]}` | Completed keyboard/drop reorder commits |
| `ii-ink-typewriter` | `{value: string}` | Native text input, change on native commit; Clear commits |
| `ii-ink-window` | `{value: [number,number]}` | Either native bounded range input/change |
| `ii-ink-fold` | `{open: boolean}` | Native disclosure button toggles |
| `ii-ink-pagination` | `{page: number,pages: number}` | input/change/pagechange after changed page |
| `ii-ink-rating` | `{value: number}` | Radio/Clear commits; range input/change |
| `ii-ink-splitter` | `{value: number}` | Drag input, released changed drag change; native range or keyboard |
| `ii-ink-vector-pad` | `{value: [number,number]}` | Pointer input, released changed drag change; native axes or keys |

Continuous input may occur multiple times during movement. Use change for a persisted preference and input for local responsive feedback, rather than performing the same side effect on both. Code should compare values if a surrounding operation is expensive. Some native change events can report the current value even when it was already normalized to a boundary.

Array-valued event details and getters return fresh normalized arrays. Mutating a returned array does not change the component until explicitly assigned.

## Preview and draft boundaries

- **Pressure/interval/axis:** input follows actual editable state; change is commit.
- **Confirmation:** incomplete hold may show progress, but the form remains pending and no completed input/change operation fires. Clear or a completed hold changes the Boolean.
- **Rating:** a pointer hover changes visible PREVIEW score only. It must not change host value or native FormData. Commit via radio, slider or Clear.
- **Pagination:** editing the numeric draft is not page navigation. Go or Enter commits a normalized page and then emits events if it changed.
- **Text:** actual text is the value; caret-only movement changes visual carriage, not the underlying note.
- **Splitter/vector:** pointer cancellation restores an initial value, can emit restoration input when connected and enabled, and does not emit a committed change.

Read public state after registration. A script assigning a property while the element is disabled may still set a value; disabled state blocks user interaction and outer form contribution, not legitimate application configuration.

## Native FormData shape

Each named host contributes through ElementInternals. Examples from current controls:

```js
const data = new FormData(form);
const pressure = Number(data.get('pressure'));
const open = data.get('disclosure') === 'open';
const selected = data.getAll('impressions');
const orderText = data.get('panel-order');
const order = typeof orderText === 'string' ? JSON.parse(orderText) : null;
```

Use getAll for Imprint Pick. Empty enabled independent selection yields no repeated entries. JSON structured controls (Panel Order/Ink Window/Ink Vector Pad) provide one JSON string. An enabled zero count or off switch still produces a string. Disabled controls are excluded. For keys that may be absent, check null before decoding.

FormData is browser-side input and can be modified by application code. Validate important data on the appropriate trusted application boundary.

## Reset, defaults and script assignment

The configured value attribute or corresponding Boolean presence attribute determines native reset state. Setting a property normally changes current state, not the declared reset default. Example:

```js
control.setAttribute('value', '30');
control.value = 60;
form.reset(); // returns to 30 if its control supports the value attribute
```

For checked, confirmed and open, presence determines the reset default; an attribute text "false" still means present. Individual guides describe exact defaults, supported bounds and normalized fallback values.

## Testing event integrations

The actual standalone example includes its own FormData inspector. Perform a user interaction, compare the host value and form output, reset through the outer form, then disable the host and verify exclusion. If an application listener depends on user versus scripted action, test both paths separately. Avoid listener duplication by responding to one appropriate committed event. Hosted evidence for each existing component is documented in [testing](testing.md).

