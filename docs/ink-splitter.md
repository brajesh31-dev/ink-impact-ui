# Ink Splitter

Copy only `components/ink-splitter.js`. The original angular SKREE vector glyph, real split panel layout, drag logic, keyboard separator, native range and form association are entirely inline.

```html
<script type="module" src="./ink-splitter.js"></script>
<ii-ink-splitter name="split" value="50">
  <section slot="before">Your actual first pane</section>
  <section slot="after">Your actual second pane</section>
</ii-ink-splitter>
```

## Application operation

Resize two actual pane contents rather than displaying an unrelated percentage. The original SKREE glyph is the separator you drag. Its registered location and both grid fractions respond to the same 20–80 integer percentage. Slot before and slot after accept application-owned markup; panes reflow and may scroll as needed.

The value getter returns the left pane percentage. Programmatic assignments normalize to the bounded integer value; the value attribute defines the reset state. Native FormData serializes the left share under the supplied name.

Pointer capture keeps the active drag coherent even beyond the divider. The initial share is preserved for cancellation, and a cancelled pointer gesture restores it without committing. Live successful movement emits input; released changed drag emits change. Keyboard or native range actions use the same state and event contract. If cancelled pointer movement is restored while connected and enabled, a final input notifies observers without a change event.

The focused separator exposes orientation, controlled pane references and actual min/max/current value. Arrow Left/Right adjust by 5, Home and End reach boundaries. The labeled full-width native range is an alternate input for finer increments and users with touch accessibility needs.

Disabled property or ancestor fieldset suppresses all separator/range interactions, cancels active drag, and excludes this host value; application content remains independently accessible. Reduced motion does not remove the functional geometry.
