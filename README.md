# Ink Impact UI

![Original Ink Impact editorial control study](docs/cover.svg)

Dependency-free manga-style controls whose **lettering is the mechanism**. Fourteen independently functioning native custom elements establish this collection's first issue. The persisted expansion target is 135 distinct controls.

[Live interactive gallery](https://brajesh31-dev.github.io/ink-impact-ui/) · [Catalog](catalog.json) · [Design notes](docs/design.md) · [Security](SECURITY.md)

## Contents

- [Current controls](#current-controls)
- [Standalone gallery routes](#standalone-gallery-routes)
- [Getting started](#getting-started)
- [APIs](#apis)
- [Inclusion and accessibility](#inclusion-and-accessibility)
- [Verify locally](#verify-locally)
- [Roadmap](#roadmap)
- [Distribution](#distribution)

## Current controls

| Control | Role | Typographic state | Module |
|---|---|---|---|
| Pressure Type | 0–100 range | GRRRM tightens between two ink jaws | [JS](components/pressure-type.js) |
| Snap Clack | Boolean switch | CLACK! itself swings into the latch | [JS](components/snap-clack.js) |
| Sweep Type | Three-way selection | SWISH! moves to the chosen column | [JS](components/sweep-type.js) |
| Beat Stack | 0–5 stepper | Each THOOM! is one counted unit | [JS](components/beat-stack.js) |
| Stamp Confirm | timed confirmation | THUD hand lettering fills as the actual hold progresses | [JS](components/stamp-confirm.js) |
| Imprint Pick | multi-select checkboxes | TIK/TAK/TOK ink impressions stamp down independently | [JS](components/imprint-pick.js) |
| Panel Order | ordered drag/keyboard list | BAP/ZING/POW glyph strips travel to actual reading positions | [JS](components/panel-order.js) |
| Ink Typewriter | bounded validated text | TAK! carriage tracks real cursor while the ink meter follows text length | [JS](components/ink-typewriter.js) |
| Ink Window | dual interval range | ZZIP glyph art stretches between constrained lower/upper bounds | [JS](components/ink-window.js) |
| Ink Fold | disclosure panel | KRRK hinge lettering unfolds actual slotted content | [JS](components/ink-fold.js) |
| Ink Pagination | page navigation and numeric jump | FWIP traverses the selected book position | [JS](components/ink-pagination.js) |
| Ink Rating | half-step committed rating with preview | KIRA moves and mask geometry fills true star fractions | [JS](components/ink-rating.js) |
| Ink Splitter | actual two-pane content sizing | SKREE is the keyboard/pointer divider that changes real layout | [JS](components/ink-splitter.js) |
| Ink Vector Pad | two-dimensional coordinate state | ZAP moves with actual X and Y values | [JS](components/ink-vector-pad.js) |

One file per control: no imported artwork, fonts, frameworks, sound, or libraries. Each also has an optional individual standalone example, usage guide and TypeScript declaration; none is required at runtime. Each is a native form-associated custom element. The original type, shapes, ink texture and choreography are CSS and HTML, not illustrations copied from any manga or anime.

## Standalone gallery routes

Each standalone route imports only its own JavaScript module and lets you inspect actual form data.

- [Pressure Type](https://brajesh31-dev.github.io/ink-impact-ui/examples/pressure-type.html) · [Types](types/pressure-type.d.ts) · [Module](components/pressure-type.js)
- [Snap Clack](https://brajesh31-dev.github.io/ink-impact-ui/examples/snap-clack.html) · [Types](types/snap-clack.d.ts) · [Module](components/snap-clack.js)
- [Sweep Type](https://brajesh31-dev.github.io/ink-impact-ui/examples/sweep-type.html) · [Types](types/sweep-type.d.ts) · [Module](components/sweep-type.js)
- [Beat Stack](https://brajesh31-dev.github.io/ink-impact-ui/examples/beat-stack.html) · [Types](types/beat-stack.d.ts) · [Module](components/beat-stack.js)
- [Stamp Confirm](https://brajesh31-dev.github.io/ink-impact-ui/examples/stamp-confirm.html) · [Types](types/stamp-confirm.d.ts) · [Module](components/stamp-confirm.js)
- [Imprint Pick](https://brajesh31-dev.github.io/ink-impact-ui/examples/imprint-pick.html) · [Types](types/imprint-pick.d.ts) · [Module](components/imprint-pick.js)
- [Panel Order](https://brajesh31-dev.github.io/ink-impact-ui/examples/panel-order.html) · [Types](types/panel-order.d.ts) · [Module](components/panel-order.js)
- [Ink Typewriter](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-typewriter.html) · [Types](types/ink-typewriter.d.ts) · [Module](components/ink-typewriter.js)
- [Ink Window](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-window.html) · [Types](types/ink-window.d.ts) · [Module](components/ink-window.js)
- [Ink Fold](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-fold.html) · [Types](types/ink-fold.d.ts) · [Module](components/ink-fold.js)
- [Ink Pagination](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-pagination.html) · [Types](types/ink-pagination.d.ts) · [Module](components/ink-pagination.js)
- [Ink Rating](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-rating.html) · [Types](types/ink-rating.d.ts) · [Module](components/ink-rating.js)

- [Ink Splitter](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-splitter.html) · [Types](types/ink-splitter.d.ts) · [Module](components/ink-splitter.js)
- [Ink Vector Pad](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-vector-pad.html) · [Types](types/ink-vector-pad.d.ts) · [Module](components/ink-vector-pad.js)

## Getting started

Copy exactly one module file into your own application, then load it once:

```html
<script type="module" src="./pressure-type.js"></script>
<form id="press">
  <ii-pressure-type name="pressure" value="50"></ii-pressure-type>
  <button type="reset">Reset</button>
</form>
```

The component works without its gallery or sibling modules. A form can read the value using `new FormData(form)`. Programmatic property assignments are silent; user changes dispatch bubbling, composed input/change events with current state.

### Local package integration (development)

From your application directory, install a locally checked-out source copy without publishing or contacting a registry:

```sh
npm install --offline /absolute/path/to/ink-impact-ui
```

A bundler can then resolve exactly the component entry you use:

```js
import '@brajesh31-dev/ink-impact-ui/pressure-type';
import '@brajesh31-dev/ink-impact-ui/snap-clack';
import '@brajesh31-dev/ink-impact-ui/sweep-type';
import '@brajesh31-dev/ink-impact-ui/beat-stack';
import '@brajesh31-dev/ink-impact-ui/stamp-confirm';
import '@brajesh31-dev/ink-impact-ui/imprint-pick';
import '@brajesh31-dev/ink-impact-ui/panel-order';
import '@brajesh31-dev/ink-impact-ui/ink-typewriter';
import '@brajesh31-dev/ink-impact-ui/ink-window';
import '@brajesh31-dev/ink-impact-ui/ink-fold';
import '@brajesh31-dev/ink-impact-ui/ink-pagination';
import '@brajesh31-dev/ink-impact-ui/ink-rating';
import '@brajesh31-dev/ink-impact-ui/ink-splitter';
import '@brajesh31-dev/ink-impact-ui/ink-vector-pad';
```

Each entry is standalone; importing all fourteen is shown only for reference. No package has been claimed as publicly published yet.

## APIs

- [Pressure Type](docs/pressure-type.md): `value`, bounded incremental buttons, native range.
- [Snap Clack](docs/snap-clack.md): `checked`, switch, serialized on/off state.
- [Sweep Type](docs/sweep-type.md): `value` of left, center or right, native radios.
- [Beat Stack](docs/beat-stack.md): bounded integer `value`, native pushbuttons.
- [Stamp Confirm](docs/stamp-confirm.md): `confirmed`, bounded hold `duration`, cancel and clear.
- [Imprint Pick](docs/imprint-pick.md): multiple independent selections, repeated FormData values.
- [Panel Order](docs/panel-order.md): permutation value, native move buttons and drag/drop.
- [Ink Typewriter](docs/ink-typewriter.md): editable validated text, actual cursor and character count.
- [Ink Window](docs/ink-window.md): true dual range, constrained bounds.
- [Ink Fold](docs/ink-fold.md): native disclosure, actual inert/open content.
- [Ink Pagination](docs/ink-pagination.md): first/previous/next/last, numeric jump, page event.
- [Ink Rating](docs/ink-rating.md): fractional rating, non-committing hover preview and native slider.
- [Ink Splitter](docs/ink-splitter.md): actual slotted pane sizing and keyboard/pointer separator.
- [Ink Vector Pad](docs/ink-vector-pad.md): exact two-axis coordinate state, pointer and keyboard.

## Inclusion and accessibility

The visible type is not the only accessible description. Every stateful operation has native form semantics and a corresponding keyboard interaction. Reduced-motion preferences disable travel transitions while preserving final state, and disabled form controls do not contribute values. Each instance owns its independent state. Capture actual pointer and keyboard behavior in the browser before committing an expansion.

## Verify locally

```sh
npm test
python3 -m http.server 8080
```

The static test uses only Node built-ins; the hosted browser and declaration suites use pinned Playwright and TypeScript as **test-only** tools, not component runtime dependencies. The type consumer fixture covers positive and negative compile cases against the package exports. The GitHub Actions workflow installs a pinned browser test toolchain and verifies desktop and mobile interaction before publishing the Pages artifact.

## Roadmap

The target 135 is intentionally distinct from the number currently published. The collection grows only when each control introduces an actual UI operation and one self-contained source module. New controls must alter the typography's geometry or choreography with actual state, not simply rename a decorative animation.

## Distribution

This repository is currently a source project with a private development manifest to prevent accidental public registry publishing. Public code-only GitHub Packages and release archives will follow after verification.

Original software is licensed under MIT; no external artwork is included. The original authored SVG cover is a documentation asset; see [Artwork provenance](docs/artwork.md). See [LICENSE](LICENSE), [CONTRIBUTING](CONTRIBUTING.md) and [SECURITY](SECURITY.md).
