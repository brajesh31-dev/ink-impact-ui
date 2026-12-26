# Compatibility and environment requirements

[Testing](testing.md) · [Accessibility](accessibility.md) · [Integration](integration.md)

## What is actually verified

The existing 14-control build has hosted Chromium verification at 1280, 390 and 320 CSS pixels, with reduced motion on the narrowest viewport. All 14 actual example pages were loaded individually, using one runtime and real native FormData. TypeScript strict/no-emit declaration checks also passed. The exact prior verified Pages run is [51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131).

These results describe the tested browser environment. They do not establish universal support on every version of Safari, Firefox, mobile operating system, screen reader, embedded browser or browser extension.

## Required browser capabilities

The current implementation uses native custom elements, ES modules, Shadow DOM, per-instance scoped CSS, and ElementInternals for form-associated custom elements. Some capabilities are control-specific: pointer capture for timed hold and drag, native HTML drag/drop for ordering, native text/number/range/radio/checkbox semantics, inert for closed disclosure, inline SVG and CSS geometry, and browser media query for reduced motion.

Use a modern browser with these capabilities, serve the module with the correct JavaScript MIME type, and observe errors during actual registration. If a required capability is missing, a visual static substitute is not equivalent to the promised native form functionality.

## Integration considerations

- The component does not require a network call; the module itself must still be served by your application.
- Serving an ES module over file:// may behave differently from normal HTTP due to browser origin policies. Test with a local static server.
- An application with a strict content security policy may need to account for the inline style/geometry architecture. The component does not override policy.
- Native HTML drag/drop behavior can vary on touch devices. Panel Order supplies equivalent native move buttons; vector/splitter controls supply native range alternatives.
- Native range keyboard behavior and assistive technology announcements can vary across platforms. Report the exact environment if the accessible operation differs.
- The repository provides optional TypeScript declarations; they are not a runtime requirement. The verified consumer compile uses the pinned test tool in the Pages workflow.

## Practical verification checklist

Open a real isolated example, operate the actual control with keyboard and pointer, check the public property and native form result, reset from the outer form, disable the host and confirm exclusion. Repeat in a narrow container and reduced-motion environment. Check any caller-owned slotted content separately. If testing a non-Chromium browser, report the version and actual observation rather than assuming a matching screenshot establishes support.

Use the [standalone catalog](../README.md#standalone-gallery-routes) and [support process](../SUPPORT.md) for reproducible cross-platform feedback.

