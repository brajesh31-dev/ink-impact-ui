# Ink Fold

[Live standalone demo](../examples/ink-fold.html) · [Runtime source](../components/ink-fold.js) · [Optional TypeScript declaration](../types/ink-fold.d.ts) · [Catalog](../README.md#current-controls)

Copy `components/ink-fold.js` only. The hand-authored KRRK SVG vector hinge, scoped styles, native disclosure logic and form state all live in this one standalone module.

```html
<script type="module" src="./ink-fold.js"></script>
<ii-ink-fold name="details">
  <p>Your real detail content.</p>
  <a href="#more">Continue to relevant information</a>
</ii-ink-fold>
```

## Actual disclosure

Press the ink hinge or activate the actual native button with Space/Enter. KRRK unfolds in perspective as the underlying content region becomes available. Press again to close. Use standard slotted light-DOM HTML to populate the disclosure; an example paragraph appears only when no content is supplied.

The open property is Boolean. The open attribute initializes the default open state and defines form reset behavior. The read-only value is either open or closed. When associated with a named form, the host contributes that exact string. User activation dispatches composed bubbling input/change with detail.open; scripted assignment is silent.

The button exposes aria-expanded and aria-controls. Closed content is visually hidden and inert, so links and buttons inside the slot cannot be operated while closed. If programmatic closure would hide focused slotted content, focus returns to the hinge where possible. The host's disabled property/attribute or disabled fieldset disables the hinge and omits its value; it does not forcibly disable application content already exposed by the surrounding application.

Reduced-motion preference removes folding and region transitions while retaining native disclosure behavior. No external stylesheet, animation tool or image is needed.

## Disclosure contract reference

| Surface | Meaning |
|---|---|
| `open` property | Boolean disclosure state |
| `open` attribute | Boolean presence determines initial and reset state |
| `value` getter | Read-only `open` or `closed` |
| Default slot | Application-owned light-DOM HTML; fallback copy if no content is supplied |
| `name` | Optional native form field for disclosure state |
| `disabled` | Disables the hinge button and form contribution, not unrelated open slot content |

The original KRRK lettering is attached to the actual disclosure hinge. Its perspective change corresponds to real content availability. The controlled content region updates its data-open state and inert property with the same boolean. When closed it is hidden and inert, preventing interaction with its descendants. This is a disclosure control, not a modal dialog, animation overlay, menu or permission boundary. It does not trap focus or make the rest of the page inert.

## Application example: progressive detail

```html
<form id="reading-options">
  <ii-ink-fold name="reference-panel">
    <section>
      <h3>Additional reading</h3>
      <p>This real application content is revealed by the fold.</p>
      <a href="#reference">Go to reference</a>
    </section>
  </ii-ink-fold>
  <button type="reset">Close detail</button>
</form>
<script type="module">
  import './components/ink-fold.js';
  const fold = document.querySelector('ii-ink-fold');
  fold.addEventListener('change', ({ detail }) => {
    console.log('Actual disclosure state:', detail.open);
  });
  fold.open = true;
</script>
```

Programmatic open updates the native accessibility state and content availability without a user event. If the open attribute is absent, reset closes even after a programmatic or user-open operation. A named form can submit the open/closed string, but use the open property when controlling layout.

## Keyboard, accessible content and focus

The native hinge button has an operation-specific accessible label, aria-expanded and aria-controls that correspond to the controlled drawer. Space/Enter toggles actual state. On programmatic closure, focused slotted content is returned to the hinge where possible. Closed content must not be navigable with Tab. Application-provided slot content should still have appropriate semantics, readable contrast, link names and headings; the host does not validate or sanitize application HTML.

Disabled while already open does not necessarily disable the application-owned slot content. If the application must disable that content, manage its own controls explicitly. Reduced-motion removes fold transition while keeping the actual visibility/inert state.

## Verification and troubleshooting

The hosted test finds the slotted detail link hidden and the drawer inert, focuses the hinge and presses Space, then confirms open true, aria-expanded true, visible detail and inert false. Its named form returns open; form reset returns closed and disabling excludes the field. These assertions test a real content region, not just button state.

Further checks: closing while focus is inside a slotted link, initial open attribute, independent disclosures, disabled-open versus disabled-closed, missing slot content and reduced motion. If content is hidden unexpectedly, inspect the host open property and do not set internal CSS classes or inert directly. A link inside the drawer should be moved or disabled by application logic only if that application requires it.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
