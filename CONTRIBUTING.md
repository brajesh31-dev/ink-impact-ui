# Contributing to Ink Impact UI

Thank you for contributing original, functional controls and careful developer feedback. This collection welcomes real improvements, not cosmetic count inflation, empty commits, unverified copies or duplicate animations. The target is 135 distinct mechanisms; the current repository catalog is the source-of-truth inventory.

## Before proposing a change

Read [architecture](docs/architecture.md), [design direction](docs/design.md), [native events](docs/events.md) and the relevant existing API guide. Open the exact standalone example and check whether the existing control already meets your use case. A new proposal should identify the underlying application operation, the native semantics, real value/form contract, accessibility path and how the original lettering physically expresses state.

For defects, use the support/issue form and describe the actual failed behavior. Report suspected vulnerabilities privately via [SECURITY.md](SECURITY.md), not an ordinary public defect form.

## Technical and visual standards

- Each actual control is one self-contained JavaScript runtime module; no framework, remote script, stylesheet, media, external font, dependency or audio.
- Register a distinct ii-prefixed native custom element with isolated per-instance state, scoped styles and public normalized properties.
- Use real, keyboard-operable native controls or a documented equivalent operation. Provide native form association, honest reset/disabled semantics and relevant event detail.
- Original letter geometry, CSS/SVG artwork and choreography must be authored for the actual control state. Do not copy protected characters, manga panels, proprietary artworks or third-party assets.
- Do not treat a visual preview or decorative animation as a committed edit. A paused/cancelled user operation must not fabricate a completed state.
- Preserve current functionality, accessibility and user-facing routes. Do not change distribution workflows, package visibility or publication state as an incidental result of documentation or UI work.

## Required developer materials

Each meaningful control needs:

1. The one independent runtime with a readable exported class.
2. A real standalone example that loads that one module and exposes actual form data.
3. A detailed guide covering properties, attributes/defaults, bounds, normalization, actual event/detail contract, form encoding, integration code, accessibility, edge cases, and verification scope.
4. An optional accurate TypeScript declaration and typed subpath reference where applicable.
5. A catalog entry, gallery registration, sitemap/demo path and README links that agree with actual implemented inventory.
6. Browser assertions exercising real operation, actual state and form behavior; test reduced motion and narrow viewports.
7. Original asset provenance when applicable. Code-native geometry is embedded in the runtime; a documentation-only illustration may be separate.

Do not count documentation, preview-only art, local prototypes or cosmetic variants as additional live components.

## Verification commands

From the repository root:

```sh
node tests/static.mjs
node tests/docs.mjs
```

If your development environment already has the pinned compatible Playwright test runtime and Chromium binary:

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node tests/browser.mjs
```

The hosted Actions workflow runs the declaration compile and real browser tests at desktop and narrow viewports before deployment. Read [testing](docs/testing.md) for full coverage and limitations. Do not claim tests passed after only checking file syntax or after a local missing-browser failure. Use the exact successful run evidence or report what is still unverified.

## Review and commit discipline

Keep each change focused on a genuine functional, developer-documentation or project-management need. Avoid unrelated reformatting. For the maintained main source, the project uses one meaningful path change per commit and verifies the actual changed path and content. External contributions may use the repository's available pull request process; do not bypass review, repository protections or tests.

A review should ask whether the operation is genuinely useful, whether the visible state is authoritative, whether forms and keyboard paths work, whether developer documentation matches source, whether runtime remains one-file, and whether original artwork provenance is clear. Resolve real reported problems before treating a feature as ready.

A pending workflow or deployment is not an implemented live result. Do not claim production/package publication if only source or local archive work exists. Follow any applicable repository/user approval constraints before a release, registry change or external publication.

## Community

Participate respectfully and transparently. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [SUPPORT.md](SUPPORT.md) and [SECURITY.md](SECURITY.md). Accurate fixes and transparent test evidence matter more than rapidly increasing counts.

