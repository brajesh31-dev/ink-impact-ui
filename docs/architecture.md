# Runtime architecture

[Return to catalog](../README.md) · [Integration](integration.md) · [Event contracts](events.md) · [Testing](testing.md)

Ink Impact UI separates original one-file runtime controls from their developer materials. Each of the current 14 control modules embeds all runtime logic, scoped CSS and visual geometry. The project has no runtime dependency. Optional declarations, guides, example HTML documents and tests make implementation and verification easier, but are not loaded by the native custom elements.

## Registration and instance isolation

Each module exports a native HTMLElement subclass, checks whether its ii-prefixed custom-element tag is already registered, and registers it if necessary. A module and tag identify one control, not a reusable gallery card. Every instance constructs a Shadow DOM, local styles, native input/button descendants, its own private state and ElementInternals. Independent forms and multiple instances therefore have separate values.

The open shadow root enables browser inspection and testing; it is not a security boundary or secret storage. The original implementation does not request a remote image, font, CSS file, script, API endpoint or media resource. For example, the gallery may import 14 modules but the Pressure Type standalone example imports its one JavaScript file.

## State model

The architecture is intentionally state-driven:

1. User operates a native input or explicit keyboard/pointer mechanism.
2. The class normalizes the value according to the control's public contract.
3. Render logic projects the same current state into native values, accessible attributes, original geometry, status text and ElementInternals form contribution.
4. User events notify the surrounding application according to the interaction type.

There is no external animation engine and no registry of decorative animation-only controls. A change in CSS alone is not application input. Programmatic property assignment normally changes state silently; callers can synchronize their application directly.

The collection's different state families are genuinely distinct:

| Family | Authoritative state | Visual projection |
|---|---|---|
| Scalar | bounded integer/count | word width, count or divider share |
| Boolean | checked/confirmed/open | latch, actual completed stamp, drawer availability |
| Exclusive choice | fixed semantic lane | word traveling between registered lanes |
| Multiple selection | independent recognized IDs | individual depressed stamp plates |
| Ordered list | a complete permutation | actual row DOM order and measured movement |
| Text | actual input string and native validation | cursor movement and character-count registration |
| Dual bounds | ascending numeric pair | two actual endpoint gates |
| Paginated data | committed page integer | page mark/book crease position |
| Rating | committed score plus separate optional preview | five per-star vector masks |
| Layout split | actual normalized share | real slotted pane width |
| Two-axis coordinate | normalized X/Y pair | target burst and crosshair |

The real operation drives the lettering mechanism, not the reverse. Native submission is based on the actual state, including uncommitted-preview separation in rating, numeric pagination drafts, and incomplete held confirmation.

## Interaction lifecycle

Discrete operations update one committed value and emit the corresponding composed events. Native range input is continuously editable; the browser can send several input events before a committed change. Pointer capture controls retain the gesture until release; a cancelled splitter/vector gesture restores its starting value. A restore notification can be input without change. The held confirmation uses monotonic elapsed time and cancels scheduled animation when interrupted or disconnected.

Panel Order uses actual native drag/drop and accessible earlier/later buttons. Changed row DOM order is authoritative; animation interpolates old and new measured positions and is skipped for reduced-motion users. Ink Fold has a genuine controlled region and inert closed content. Its slotted children are application-owned, not an internal permission model.

A custom element can be used programmatically without the gallery. For every supported property, attribute/default, event and structured value encoding, use the individual [API guides](../README.md#current-controls).

## Native form participation

All current controls use static formAssociated and ElementInternals. The outer form can read the host's named state. The encoding intentionally differs by domain: a scalar uses a string, a pair/permutation uses JSON, and independent multi-selection contributes repeated names. Native disabling and disabled fieldsets omit host contribution.

The reset behavior is explicit: initial configuration attributes define the default. Later public property writes change the current value, not those attribute defaults. Browser form-state restoration is normalized where implemented, rather than restoring arbitrary internal CSS or DOM.

## Boundaries and extension

The original visual material is part of the runtime code (SVG paths and scoped CSS/HTML) and does not use third-party assets. The original documentation-only cover is separate. Component source and gallery tests intentionally distinguish one runtime file from documentation, optional declarations and developer examples.

A future control must introduce a real capability, a normalized state boundary and honest form/event semantics. Use accessible primitives, independent state and native control names. Do not add external fonts, remote graphics or audio. Provide an independent example and meaningful regression assertions, not only a visual screenshot. Where testing is not possible, mark the gap explicitly.

The current target is 135 independent controls and the existing verified catalog contains 14. Treat the source catalog and deployed evidence as the inventory; do not fill target numbers with decorative variants.

