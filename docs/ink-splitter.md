# Ink Splitter

[Live standalone demo](../examples/ink-splitter.html) · [Runtime source](../components/ink-splitter.js) · [Optional TypeScript declaration](../types/ink-splitter.d.ts) · [Catalog](../README.md#current-controls)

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

## Layout and state reference

| Surface | Contract |
|---|---|
| `value` | Integer left share 20–80; numeric conversion and rounding |
| Default | 50 when absent or non-finite conversion |
| `before`, `after` slots | Actual caller-owned content panes |
| Keyboard separator | ArrowLeft/Right change five units; Home/End choose bounds |
| Native range | Equivalent integer 20–80 adjustment |
| Form value | Selected left share string; omits when disabled |

The grid reserves 25 CSS pixels for the separator, then assigns the remaining width proportionally to left and right pane fractions. Thus value 60 means approximately 60% of the available pane space, not 60% of every outer pixel including the divider and borders. The SKREE glyph occupies the actual separator. Moving that separator alters both content widths, not simply a decorative mockup percentage.

## Application example: a local two-pane editor

```html
<form id="split-preference">
  <ii-ink-splitter name="left-share" value="50">
    <section slot="before"><h3>Outline</h3><p>Actual first pane content.</p></section>
    <section slot="after"><h3>Preview</h3><p>Actual second pane content.</p></section>
  </ii-ink-splitter>
  <button type="reset">Restore split</button>
</form>
<script type="module">
  import './components/ink-splitter.js';
  const split = document.querySelector('ii-ink-splitter');
  split.addEventListener('input', ({ detail }) => console.log('Current share:', detail.value));
  split.addEventListener('change', ({ detail }) => console.log('Committed share:', detail.value));
  split.value = 65;
</script>
```

Slotted content is application-owned. It may reflow or scroll as pane widths change; give your content responsive layout and appropriate overflow behavior. Do not use the component as an arbitrary split-pane tree editor: it supports one horizontal two-pane split. Disabled separator state does not disable unrelated controls inside the slots.

## Drag lifecycle and keyboard operation

The separator captures the active pointer and tracks location against the actual split geometry. While moving, input communicates updated normalized value. Releasing a changed drag emits change. Cancellation restores the saved initial share; if connected, enabled and changed, a restoration input may notify observers without committing a change. The alternative native range can be used for precise increments or in environments where pointer capture behavior is unsuitable.

The focusable separator declares vertical orientation, references the actual controlled panes, and exposes its current numeric value and value text. Arrow keys and Home/End use the same bounded state. A native fieldset disabling the host blocks separator/range operation and omits form submission. The geometry remains meaningful without animation.

## Verification and edge cases

The exact hosted browser suite measures actual left pane width before and after ArrowRight, confirms value 55 and aria-valuenow 55, then at desktop drags the divider near 75% and checks the real value in range 73–77. The labeled native range reaches 21; FormData and reset prove correct state. The same keyboard/range checks run at 390/320, and the actual standalone example passes.

Additional manual tests: drag cancellation, programmatic assignment during drag, resizing container while using the slider, slotted content with long text, boundaries, disable during pointer capture and different independent instances. If the visible division differs slightly from an overall percentage, remember the fixed divider and pane/border geometry. Use the host value to save preference rather than reading a visual pixel width.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
