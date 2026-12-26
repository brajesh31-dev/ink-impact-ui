# Ink Fold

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
