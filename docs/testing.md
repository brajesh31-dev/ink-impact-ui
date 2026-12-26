# Verification and testing

[Catalog](../README.md) · [Compatibility](compatibility.md) · [Accessibility](accessibility.md)

The collection values actual operation over animation-only screenshots. The existing verification combines code/catalog/document structure, strict declarations, real native browser input and actual standalone example routes.

## Local source and docs checks

From the repository root:

```sh
node tests/static.mjs
node tests/docs.mjs
python3 -m http.server 8080 --bind 127.0.0.1
```

The first command uses Node built-ins to check the actual catalog count, uniqueness, syntax, lack of runtime imports/external resource URLs, form association, motion preferences, each optional declaration/export and standalone source path. The documentation gate checks local Markdown references and anchors, the actual component guide/standalone references and published example links against the current catalog. Neither requires a registry call.

Use the static server to open the root gallery or an individual example. The real example imports just its component module and its FormData inspector reads actual native form values rather than reproducing a local approximation.

## Hosted browser and declaration tests

The repository's Pages workflow uses pinned testing tooling. Its test-only install uses Playwright 1.56.0 and TypeScript 5.9.3; the runtime modules do not install or import these dependencies. The workflow compiles the optional declarations using strict NodeNext resolution and no emit. It runs browser interactions in real headless Chromium against the local static server.

An existing local compatible Playwright runtime can run the real browser suite:

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node tests/browser.mjs
```

The suite launches Chromium; the browser binary must be installed in the execution environment. A missing executable is an environment limitation, not a component verification pass. The hosted run provides evidence when a local browser is not available.

## Actual behavior matrix

The currently verified browser script exercises all controls:

| Control | Specific regression |
|---|---|
| Pressure | End → 100, compression/high state, decrease → 95 |
| Snap Clack | native Space switch activation and matching aria-checked |
| Sweep Type | CENTER radio ArrowRight, selected right and registered visual position |
| Beat Stack | increment to 3 and exactly three active plates |
| Stamp Confirm | early keyboard hold cancellation, full hold, real Boolean and SVG fill height |
| Imprint Pick | independent tick/tack selection, checked count and repeated native values |
| Panel Order | real keyboard reorder, actual DOM order and desktop pointer drag |
| Ink Typewriter | required empty/filled validation, actual cursor Home/End |
| Ink Window | bounds meet without crossing, real pair and registered lower geometry |
| Ink Fold | closed link hidden/inert, actual native activation, visible/non-inert content |
| Ink Pagination | next/last, disabled boundary, Enter commit and actual page ratio |
| Ink Rating | pointer preview remains uncommitted, actual half-star clipping and range commit |
| Ink Splitter | actual pane width increases, separator value, desktop pointer drag and range |
| Ink Vector Pad | keyboard movement, desktop pointer coordinates and native axis values |

The browser performs native form serialization/reset/disabled checks together, compares actual submitted state, verifies responsive document overflow at 1280, 390 and 320 CSS pixels, and exercises reduced motion at 320. The individual example pass navigates each real HTML route separately, assigns actual public state, clicks Read Form Data, checks inspector output against native FormData and rejects unexpected network requests or page errors.

## TypeScript declaration gate

The consumer fixture imports actual package subpaths. It checks global custom-element tag type inference, supported property access and negative examples such as unsupported lane values or assignment to read-only page count. The hosted compiler is test-only.

## Verified evidence and deployment discipline

[Run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131) verified the exact existing 14-control commit `36a3ed36aa450c42f0f83b1cb70dba9c812aee00`. Its verify job succeeded, including all 14 isolated examples, three viewport checks and strict declaration compile; its dependent Pages deploy job also succeeded.

Every new workflow should be interpreted against its exact source commit. A failed, queued, cancelled or superseded build is not proof of a new live result. The Pages workflow assembles artifacts only after its verify job, while the independent documentation workflow checks documentation consistency without publication privileges.

This is real Chromium verification, not certification of every browser and assistive technology. Additional manual scenarios in individual guides are useful verification instructions beyond the recorded suite. Do not report manual instructions as completed tests until exercised in an actual environment.

