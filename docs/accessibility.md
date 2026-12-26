# Accessibility and reduced motion

[Catalog](../README.md#current-controls) · [Compatibility](compatibility.md) · [Browser evidence](testing.md)

Original kinetic typography is a mechanism for sighted interaction, not an alternative to native semantics. The collection implements a different control operation for each of its fourteen existing modules.

## Operation paths

| Control type | Native / keyboard operation |
|---|---|
| Pressure | labeled range and two named step buttons; native arrow/Home/End input |
| Snap Clack | native button switch with aria-checked; Space/Enter |
| Sweep Type | native radio group, directional keyboard navigation |
| Beat Stack | named add/remove buttons; disabled at bounds |
| Stamp Confirm | actual hold button, held Space/Enter, Escape cancel, Clear |
| Imprint Pick | actual checkboxes, Tab and Space, Clear |
| Panel Order | native earlier/later buttons as equivalent to drag; boundary focus handling |
| Ink Typewriter | real text, cursor, required validation and native focus |
| Ink Window | two separately named native ranges with current bounds |
| Ink Fold | native button, aria-expanded/controls, real inert closed content |
| Ink Pagination | named navigation buttons and labeled spinbutton/Go |
| Ink Rating | native half-step radios plus a larger equivalent labeled range |
| Ink Splitter | named keyboard separator with orientation/value plus native range |
| Ink Vector Pad | focused arrow-driven pad, Shift for coarse movement, labeled X/Y ranges |

The visible lettering is decorative to assistive technology where it is not itself the necessary accessible label. Actual values and state are conveyed through semantic native controls, status/readouts or host value. A pointer preview is distinct from a committed rating. A user does not need to rely on letter shape, animation timing or ink color to know the current selection. Closed disclosure content is inert, not just visually hidden.

## Focus, disabled state and slots

Native inputs and buttons expose visible focus indicators. Ordering restores usable focus after a moved strip; disclosure closure returns focus to the hinge where possible. Timed hold cancellation on blur/escape avoids trapping an incomplete action. Disabled attributes or disabled ancestor fieldsets suppress host interaction and native form submission.

Application-owned content inside a disclosure or split layout remains the caller's responsibility. Disabling the host does not automatically disable unrelated slot content. Ensure the inserted content has semantic structure, visible focus, responsive width, readable labels and appropriate application-level disabled behavior.

## Motion and useful state

The prefers-reduced-motion query removes decorative transitions or travel. Committed state remains immediately meaningful even in a partially rendered animation. A timed confirmation retains its actual required duration because elapsed hold is the operation, not a decorative effect. It must not emit a completed action before its real threshold.

At 320 CSS pixels the hosted browser suite runs reduced motion and checks actual values, native actions and form data. Pointer users, keyboard users and application code should see corresponding state through the same public contract.

## Responsive layout and contrast

The original ink/cream/vermillion palette uses outlines, position, shape, labels and readouts. Chosen states use more than color alone. Focus indicators should remain visible against nearby geometry, and controls should remain usable in narrow containers. Native ranges serve as equivalent alternatives where a small visual target may be difficult to operate.

Test the control inside the real caller layout. Zoom, user font overrides and reduced-motion settings can change the visual result. Do not use a fixed screenshot as proof of accessible behavior.

## Verified scope and remaining manual testing

Hosted checks establish actual Chromium keyboard, native form interaction, responsive overflow and reduced-motion behavior at 1280, 390 and 320 CSS pixels. They are not a comprehensive WCAG conformance certification or proof of behavior with all screen readers and input devices. Independent platform and assistive-technology validation is welcomed.

Manual accessibility reports should identify control tag, browser/device, assistive technology if relevant, focused element, action, expected/observed state and a standalone reproduction. Use the [support guide](../SUPPORT.md), and avoid sharing private or sensitive content.

