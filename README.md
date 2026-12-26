# Ink Impact UI

![Original Ink Impact editorial control study](docs/cover.svg)

**The lettering is the mechanism.** Ink Impact UI is an original collection of manga-inspired kinetic typography controls for real application state: the word compresses, latches, travels, stamps, reorders, clips, folds or resizes because the user's value actually changed. The visible action, keyboard operation, public property and native form value share one state contract.

[**Explore the live interactive collection**](https://brajesh31-dev.github.io/ink-impact-ui/) · [Component catalog](catalog.json) · [Developer integration](docs/integration.md) · [Accessibility](docs/accessibility.md) · [Hosted verification](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131)

| Current verified inventory | Contract |
|---|---|
| **14 working controls** | The existing live gallery and standalone routes; not the full planned target |
| **135 planned distinct controls** | Persisted collection target, not a claim of completed work |
| **One JavaScript runtime file per control** | Zero runtime dependencies, network resources, external fonts or media |
| **14 standalone examples + 14 optional TypeScript declarations** | Independent developer/test materials; not required to use a runtime |
| **Native forms and keyboard operation** | Shadow DOM and real input behavior, not static images of controls |
| **Original SVG/CSS visual design** | Hand-authored vector geometry and authored code-native ink textures; no franchise assets or audio |

This repository is designed and maintained for actual UI work. The original cover is a documentation asset; it is not loaded by the controls. The collection does not reproduce copyrighted manga panels or character artwork, and it does not generate or play sound.

## Contents

- [Design principles](#design-principles)
- [Current controls](#current-controls)
- [Standalone gallery routes](#standalone-gallery-routes)
- [Getting started](#getting-started)
- [Native state and form contracts](#native-state-and-form-contracts)
- [API guides and optional TypeScript](#api-guides-and-optional-typescript)
- [Integration patterns](#integration-patterns)
- [Inclusion and accessibility](#inclusion-and-accessibility)
- [Verification and compatibility](#verification-and-compatibility)
- [Repository organization](#repository-organization)
- [Maintenance and roadmap](#maintenance-and-roadmap)
- [Distribution and license](#distribution-and-license)
- [Contributions and support](#contributions-and-support)

## Design principles

Ink Impact is an illustrated control laboratory rather than a screen-template kit. For example, a pressure value changes actual letter width; a confirmation fills a real vector clip rectangle over elapsed hold time; a rating's partial star mask is derived from the displayed score; and a split-pane divider resizes two actual slotted panes.

The visual system uses warm paper, black ink, vermilion, angled linework, rough hatching, original geometric effects and custom vector letter paths. Different interaction families have distinct compositions. The original gallery cover explains the direction in editorial form; [artwork provenance](docs/artwork.md) describes its origin and runtime boundaries.

The underlying architecture is intentionally small:

```text
Native keyboard/pointer operation
              ↓
     Normalized application state
          ↙             ↘
   Original glyph       Native control state,
   geometry/motion      accessibility, FormData
                         ↓
                    User change
```

The typography is a projection of actual state; an animation finishing does not decide whether a user operation occurred. Visual previews, where explicitly supported, do not secretly commit their draft value. The caller may use actual public properties, native form submission and composed events without reading private Shadow DOM implementation details.

See [runtime architecture](docs/architecture.md), [design direction](docs/design.md) and [event contracts](docs/events.md).

## Current controls

The current catalog is **14 genuinely different application operations**. Each row has an independent runtime, individual guide and optional declaration. The live standalone links open real native controls with actual form inspectors, not still screenshot cards.

| ID / control | Actual control and choreography | Runtime | API guide | Optional types | Live demo |
|---|---|---|---|---|---|
| 01 · Pressure Type | 0–100 range; GRRRM compresses between ink jaws | [JS](components/pressure-type.js) | [Guide](docs/pressure-type.md) | [Types](types/pressure-type.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/pressure-type.html) |
| 02 · Snap Clack | Boolean switch; CLACK! swings into the real latch | [JS](components/snap-clack.js) | [Guide](docs/snap-clack.md) | [Types](types/snap-clack.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/snap-clack.html) |
| 03 · Sweep Type | Three-way selection; SWISH! moves to the selected lane | [JS](components/sweep-type.js) | [Guide](docs/sweep-type.md) | [Types](types/sweep-type.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/sweep-type.html) |
| 04 · Beat Stack | Bounded 0–5 quantity; THOOM plates represent actual units | [JS](components/beat-stack.js) | [Guide](docs/beat-stack.md) | [Types](types/beat-stack.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/beat-stack.html) |
| 05 · Stamp Confirm | Real timed confirmation; THUD clip fills only during the actual hold | [JS](components/stamp-confirm.js) | [Guide](docs/stamp-confirm.md) | [Types](types/stamp-confirm.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/stamp-confirm.html) |
| 06 · Imprint Pick | Independent multi-select; TIK/TAK/TOK plates press separately | [JS](components/imprint-pick.js) | [Guide](docs/imprint-pick.md) | [Types](types/imprint-pick.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/imprint-pick.html) |
| 07 · Panel Order | Real reading-order permutation; glyph strips change actual DOM order | [JS](components/panel-order.js) | [Guide](docs/panel-order.md) | [Types](types/panel-order.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/panel-order.html) |
| 08 · Ink Typewriter | Validated note input; TAK! carriage tracks the real cursor and ink count | [JS](components/ink-typewriter.js) | [Guide](docs/ink-typewriter.md) | [Types](types/ink-typewriter.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-typewriter.html) |
| 09 · Ink Window | Constrained lower/upper interval; ZZIP stretches between true gates | [JS](components/ink-window.js) | [Guide](docs/ink-window.md) | [Types](types/ink-window.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-window.html) |
| 10 · Ink Fold | Real slotted disclosure; KRRK unfolds an actual controlled region | [JS](components/ink-fold.js) | [Guide](docs/ink-fold.md) | [Types](types/ink-fold.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-fold.html) |
| 11 · Ink Pagination | First/prev/next/last and jump; FWIP traverses selected page position | [JS](components/ink-pagination.js) | [Guide](docs/ink-pagination.md) | [Types](types/ink-pagination.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-pagination.html) |
| 12 · Ink Rating | Actual half-step rating; KIRA and five vector masks represent score/preview | [JS](components/ink-rating.js) | [Guide](docs/ink-rating.md) | [Types](types/ink-rating.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-rating.html) |
| 13 · Ink Splitter | Two-pane sizing; SKREE divider resizes populated panes | [JS](components/ink-splitter.js) | [Guide](docs/ink-splitter.md) | [Types](types/ink-splitter.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-splitter.html) |
| 14 · Ink Vector Pad | Two-dimensional position; ZAP moves with actual X/Y coordinates | [JS](components/ink-vector-pad.js) | [Guide](docs/ink-vector-pad.md) | [Types](types/ink-vector-pad.d.ts) | [Try](https://brajesh31-dev.github.io/ink-impact-ui/examples/ink-vector-pad.html) |

The planned target is deliberately separate from these verified entries. No decorative variant or local unintegrated prototype is counted.

## Standalone gallery routes

Open [the complete live gallery](https://brajesh31-dev.github.io/ink-impact-ui/) to search the collection and operate its controls together. Choose Full interactive demo on a card to open only that control. Every example is a separately runnable HTML document that loads exactly one custom-element module and exposes actual native FormData through its Read Form Data button.

Examples work on a local static server too:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Then visit http://127.0.0.1:8080/ for the gallery or http://127.0.0.1:8080/examples/pressure-type.html for one control. Relative module paths are resolved from the example directory. The example documents contain inline page scaffolding and form inspectors; their scaffolding is not a runtime dependency.

## Getting started

### Use one file without a package manager

Copy the required component JavaScript file, serve it as an ES module and use its actual element tag.

```html
<form id="press">
  <ii-pressure-type name="pressure" value="40"></ii-pressure-type>
  <button type="reset">Reset pressure</button>
</form>
<script type="module">
  import './components/pressure-type.js';
  const form = document.querySelector('#press');
  const control = form.querySelector('ii-pressure-type');
  control.addEventListener('input', ({detail}) => console.log('Preview', detail.value));
  control.addEventListener('change', ({detail}) => console.log('Commit', detail.value));
  control.value = 72;
  console.log(new FormData(form).get('pressure')); // "72"
</script>
```

The file defines the guarded native custom element, inline styles and original visual geometry. No remote image, stylesheet, font, audio, service or framework is loaded. A normal static HTTP server works; arbitrary browser file:// module behavior depends on browser security rules.

Load the module before accessing host properties. A textual tag may exist before module registration; await customElements.whenDefined with its exact tag if application code runs early.

### Optional local package integration

The repository's development manifest describes typed package subpaths for the existing 14 runtimes. For an application using a checked-out source copy, local/offline installation is possible without registry publication:

```sh
npm install --offline /absolute/path/to/ink-impact-ui
```

For a bundler consuming that local package, import only the element needed:

```js
import '@brajesh31-dev/ink-impact-ui/pressure-type';
import '@brajesh31-dev/ink-impact-ui/ink-vector-pad';
```

These are source-development instructions, not a claim that the package exists on a public registry. Every component has an independently importable subpath; its guide names the corresponding standalone module. The optional declarations are used by TypeScript development tooling only.

## Native state and form contracts

Every current control is a native form-associated custom element. The host's actual name and value participate in the outer form through ElementInternals. Native inputs inside Shadow DOM support the appropriate accessible operation without duplicate outer form fields.

| Control | Public state | Native FormData encoding |
|---|---|---|
| Pressure Type | bounded integer | one decimal string, e.g. "95" |
| Snap Clack | checked Boolean | explicit "on" or "off" string |
| Sweep Type | left/center/right | selected lane string |
| Beat Stack | bounded count | one integer string, including zero |
| Stamp Confirm | confirmed Boolean | "confirmed" or "pending" |
| Imprint Pick | known ID array | repeated entries under the same host name |
| Panel Order | full ordered ID permutation | JSON array string |
| Ink Typewriter | actual note string | text, including empty if allowed |
| Ink Window | ascending integer pair | JSON pair string |
| Ink Fold | open Boolean | "open" or "closed" |
| Ink Pagination | current page integer | committed page string |
| Ink Rating | 0–5 half-step score | committed numeric string, never hover preview |
| Ink Splitter | integer left pane share | selected share string |
| Ink Vector Pad | coordinate pair | JSON pair string |

Boolean presence attributes (checked, confirmed, open, disabled, required where implemented) behave by presence, not the textual value "false". Public property writes are generally silent and do not redefine configured attribute defaults. The declared default attributes and current configuration define native form reset. Disabled form controls are omitted from the outer native form, including when disabled through a fieldset.

Array-valued state is returned as a fresh copy. Read and explicitly reassign a changed array instead of expecting a mutated copy to update the element.

For a complete matrix and specific event detail, see [events and forms](docs/events.md).

## API guides and optional TypeScript

Every module exports its own original class and registers an ii-prefixed element. Developer guides cover exact supported properties, attributes/defaults, normalization, form encoding, native operation, real application examples, edge cases, verification evidence and troubleshooting. Optional declaration files describe these class/property surfaces and global tag mappings.

Example using the locally installed source package:

```ts
import '@brajesh31-dev/ink-impact-ui/ink-vector-pad';

const pad = document.createElement('ii-ink-vector-pad');
pad.value = [23, 77];
document.body.append(pad);

const [x, y] = pad.value;
console.log(x, y);
```

The declaration does not add runtime behavior or a dependency. It provides checked import and element types. The hosted strict declaration fixture verifies all 14 package subpaths, global element tagging, property writes/reads and selected negative cases. A developer using ordinary JavaScript can ignore the declarations entirely.

## Integration patterns

### Preview and committed operation

Subscribe to input for ongoing range/drag previews and change for accepted user state. For discrete controls the two events may be emitted back-to-back, so avoid registering the same expensive side effect on both. Domain-specific events such as pagechange report actual pagination. Programmatic writes usually produce no synthetic user event; when assigning from external data, synchronize your application explicitly.

A rating hover previews a visual fractional score without altering the committed numeric value. A pagination numeric draft remains uncommitted until Go/Enter. An incomplete confirmation stays pending. Do not infer actual saved values from CSS classes, animation progress, temporary output text or SVG clip widths.

### Parse structured values correctly

```js
const data = new FormData(document.querySelector('form'));
const impressions = data.getAll('impressions');
const orderText = data.get('panel-order');
const vectorText = data.get('vector');
const order = orderText === null ? null : JSON.parse(orderText);
const vector = vectorText === null ? null : JSON.parse(vectorText);
```

A missing value may indicate an unnamed or disabled control; an enabled empty multi-selection contributes no repeated entries. A zero quantity or off switch still submits its exact string. Treat structured input as untrusted application data when processing it outside this component.

### Application-owned slots

Ink Fold and Ink Splitter accept genuine caller-owned content. Fold presents one default slot and applies actual hidden/inert state when closed. Splitter offers before/after named slots and changes real pane widths with the selected ratio.

```html
<ii-ink-splitter name="layout" value="55">
  <section slot="before"><h3>Outline</h3><p>Actual outline content.</p></section>
  <section slot="after"><h3>Preview</h3><p>Actual preview content.</p></section>
</ii-ink-splitter>
```

Slotted content is the caller's responsibility: use accessible headings, labels and responsive dimensions. Disabling the splitter or an open disclosure does not enforce a security or application permission boundary on unrelated slotted content.

For more real examples see [developer integration](docs/integration.md) and each individual guide.

## Inclusion and accessibility

The visual word geometry is never the only available interaction mechanism. Ranges use native range inputs, selection uses native radios/checkboxes, buttons expose actual roles and labels, and structured operations have deliberate keyboard paths. The focused separator exposes orientation and value, the actual text field reports browser validity, and the disclosure controls actual visibility/inertness.

Reduced-motion preferences suppress decorative motion while keeping actual state available. Timed confirmation remains timed because duration is the operation itself, not decorative motion. Native form reset and disabled exclusion are verified across controls. Focus indicators, native labels, textual status and structural visual feedback complement the artwork.

The project does not claim universal assistive-technology conformance. [Accessibility guidance](docs/accessibility.md) documents operation paths, reduced-motion behavior, caller responsibilities and known verification limits. [Compatibility](docs/compatibility.md) distinguishes verified Chromium results from intended modern-browser support.

## Verification and compatibility

### Verified existing build

The exact verified 14-control source was deployed by [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), from commit `36a3ed36aa450c42f0f83b1cb70dba9c812aee00`.

- Confirmed existing 14 unique self-contained sources, actual catalog, examples, declarations and gallery.
- Pinned TypeScript strict/no-emit consumer declaration compilation passed.
- Real browser interaction passed at 1280, 390 and 320 CSS pixels; reduced motion at 320.
- All 14 actual standalone examples passed single-module request isolation and native FormData checks.
- The Pages artifact was published by its dependent deployment job.

The browser suite includes genuine key and pointer operations, timed hold cancellation/completion, independent multi-select, actual order/drag, native text validation and real cursor changes, constrained interval, disclosure inertness, pagination, rating preview versus commit and mask geometry, actual split width changes and vector pointer movement. It also checks reset, disabled exclusion, responsive overflow, search and source independence.

### Development checks

Run the structural and documentation gates from the repository root:

```sh
node tests/static.mjs
node tests/docs.mjs
```

The static test uses Node built-ins. The docs gate inspects relative links, catalog references and API guide/standalone documentation paths. The hosted Pages workflow installs pinned Playwright and TypeScript as test-only tools, not runtime dependencies.

If your development environment already provides those test tools and a compatible Chromium browser, use its Playwright module path:

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node tests/browser.mjs
```

See [testing instructions](docs/testing.md) for exact suite structure, browser tool requirements, known limitations and evidence. A pending or cancelled deploy is not counted as live.

## Repository organization

```text
components/      one standalone JS runtime per actual control
examples/        independently runnable HTML form examples
types/           optional declaration for each module
docs/            substantial individual API guides and architecture/reference docs
tests/           source/catalog, docs, actual browser and typed consumer checks
.github/         issue/PR templates and verified workflow definitions
index.html       interactive search/gallery
catalog.json     actual inventory and persisted target
```

The public gallery and documentation are examples around the controls, not dependencies. No separate source assets are required by a runtime. The [original cover](docs/cover.svg) and optional documentation illustration are excluded from the runtime contract. The [artwork provenance guide](docs/artwork.md) explains the code-native visual material.

## Maintenance and roadmap

The 135-control target is fixed for this repository and must not be represented as complete by duplicating variants. A new component should provide a genuinely different UI capability, normalized real value, independent one-file source, meaningful original icon/letterform geometry, usable native input, form/keyboard/accessibility contract, independent example, declaration, written API and actual regression coverage.

Quality gates include local syntax/links, browser interactions on the actual example route, narrow-screen/reduced-motion checks, native state and form assertions, and successful GitHub Pages deployment before calling a component live. Source files, catalog counts, docs, tests and sitemap must agree.

The [changelog](CHANGELOG.md) records verified existing milestones. No local draft or pending run is counted as a live component.

## Distribution and license

The existing source is available through repository and standalone module links. Its private development manifest prevents accidental registry publication. **Thirty npm archives (15 per scope) and 15 GitHub-compatible archives** passed independent offline verification for the 14 existing controls and umbrella. Actual npm submission is deferred until explicitly requested. All 15 original-code GitHub Packages and named v0.1.0 prereleases (one umbrella, fourteen individuals) are verified public. See [GitHub releases](https://github.com/brajesh31-dev/ink-impact-ui/releases) for exact archive and checksum attachments. No public npm version is claimed. See the [distribution guide](docs/DISTRIBUTION.md) and [durable staging inventory](docs/STAGING-INVENTORY.md) for exact source commit, archive digests, preparation commands and current publication status.

The original software is licensed under [MIT](LICENSE). The original SVG cover and documentation artwork are separately identified as original project material in [artwork provenance](docs/artwork.md); they are not imported runtime assets. No third-party manga/anime art, remote images, external fonts or audio are included. The current gallery, source and examples remain available to developers through the existing links.

## Contributions and support

- [Contributing guide](CONTRIBUTING.md) for distinct control proposals, real tests and source review.
- [Security policy](SECURITY.md) for responsibly reporting vulnerabilities and understanding application trust boundaries.
- [Support guide](SUPPORT.md) for examples, browser reproduction and issue reports.
- [Community conduct](CODE_OF_CONDUCT.md) for respectful collaboration.

Provide the actual component tag, browser, exact interaction, expected/observed state and reproducible standalone example when reporting a defect. The most valuable issue shows a behavior failure or integration question that can be proved, tested and fixed.

