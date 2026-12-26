# 📦 Ink Impact UI — distribution and staged publishing

The repository contains exactly **14 functioning controls** in the current 0.1.0 preview. The 135-control plan is a roadmap, not a shipped product. Every runtime is a single standalone ES module with original inline vector construction, scoped CSS and native interaction state. The root package manifest is marked private to prevent accidentally publishing the entire checkout; its GitHub repository and gallery are public.

## Contents

- [What each archive contains](#what-each-archive-contains)
- [Distribution matrix](#distribution-matrix)
- [Build and verify reproducibly](#build-and-verify-reproducibly)
- [GitHub Packages and releases](#github-packages-and-releases)
- [Prepared npm submissions, deferred](#prepared-npm-submissions-deferred)
- [Source CDN](#source-cdn)
- [Integrity and rollback guidance](#integrity-and-rollback-guidance)

## What each archive contains

An individual archive contains its exact original runtime file, adjacent declaration, source-specific component guide, MIT license, generated package manifest, and archive-specific README; the umbrella contains all fourteen of those runtime/declaration/guide sets. There are no runtime dependencies, external sprites, separate media assets, browser binaries, test fixtures, working directories, secrets, or development package files. The original source module and type declarations remain unmodified.

```mermaid
flowchart TD
  A[Exact Git commit] --> B[Actual 14-control registry]
  B --> C[Allowlisted source and declared types]
  C --> D[Build 15 archives per scope]
  D --> E[Verify archive paths and SHA digests]
  E --> F[Offline install and match entry and type bytes]
  F --> G[GitHub-only publication after hosted checks]
  F --> H[Two npm scopes prepared and saved]
  H --> I[Owner requests staging and capacity is checked]
  I --> J[Official npm staged submission]
  J --> K[Owner reviews and separately approves]
```

The first six nodes are ordinary offline validation and do not publish anything. The dedicated GitHub workflow is manual and GitHub-only. No npm credential is needed in GitHub Actions for archive preparation.

## Distribution matrix

All entries below use version `0.1.0`; the personal npm scope is `@brajesh31`, the existing organizational npm and GitHub Packages scope is `@brajesh31-dev`. Actual npm submission is deferred. GitHub availability must be checked on the real package and release pages, never inferred from a prepared archive.

| Control | Standalone package suffix | Umbrella subpath | Release tag |
|---|---|---|---|
| All 14 | ink-impact-ui | per control | v0.1.0 |
| Pressure Type | ink-impact-pressure-type | ./pressure-type | pressure-type-v0.1.0 |
| Snap Clack | ink-impact-snap-clack | ./snap-clack | snap-clack-v0.1.0 |
| Sweep Type | ink-impact-sweep-type | ./sweep-type | sweep-type-v0.1.0 |
| Beat Stack | ink-impact-beat-stack | ./beat-stack | beat-stack-v0.1.0 |
| Stamp Confirm | ink-impact-stamp-confirm | ./stamp-confirm | stamp-confirm-v0.1.0 |
| Imprint Pick | ink-impact-imprint-pick | ./imprint-pick | imprint-pick-v0.1.0 |
| Panel Order | ink-impact-panel-order | ./panel-order | panel-order-v0.1.0 |
| Ink Typewriter | ink-impact-ink-typewriter | ./ink-typewriter | ink-typewriter-v0.1.0 |
| Ink Window | ink-impact-ink-window | ./ink-window | ink-window-v0.1.0 |
| Ink Fold | ink-impact-ink-fold | ./ink-fold | ink-fold-v0.1.0 |
| Ink Pagination | ink-impact-ink-pagination | ./ink-pagination | ink-pagination-v0.1.0 |
| Ink Rating | ink-impact-ink-rating | ./ink-rating | ink-rating-v0.1.0 |
| Ink Splitter | ink-impact-ink-splitter | ./ink-splitter | ink-splitter-v0.1.0 |
| Ink Vector Pad | ink-impact-ink-vector-pad | ./ink-vector-pad | ink-vector-pad-v0.1.0 |

Each individual module is independently importable. For example, once verified as available on the requested registry:

```sh
npm install @brajesh31-dev/ink-impact-pressure-type@0.1.0
# OR install the umbrella:
npm install @brajesh31-dev/ink-impact-ui@0.1.0
```

```js
// Individual package
import '@brajesh31-dev/ink-impact-pressure-type';
// OR select the same original module from the umbrella
import '@brajesh31-dev/ink-impact-ui/pressure-type';
```

Use one of the two import paths, not both. The same custom-element tag is registered in each. No global stylesheet, dependency or framework is needed.

## Build and verify reproducibly

Use a clean checkout of the exact intended source commit, with Node.js and npm installed. The preparation command requires the explicit 40-character SHA and a nonexistent output directory, so a prior artifact cannot accidentally be overwritten. The workflow checks the Git checkout SHA. For local work, verify it before building:

```sh
SHA="$(git rev-parse HEAD)"
node tests/static.mjs
node tools/prepare-preview.mjs . /tmp/ink-personal-preview brajesh31 npm "$SHA"
node tools/prepare-preview.mjs . /tmp/ink-org-preview brajesh31-dev npm "$SHA"
node tools/prepare-preview.mjs . /tmp/ink-github-preview brajesh31-dev github "$SHA"
```

For each variant, the script creates 15 named archives, checks the exact archive file allowlist, compares every source byte, records SHA-256, npm shasum and integrity, then installs all fifteen packages into an isolated offline consumer. Each control's individual export and umbrella subpath has both source and declaration checked. A single-package build accepts the final argument `umbrella` or a listed component ID.

The [staging-ready workflow](../.github/workflows/npm-staging-ready.yml) runs without registry writes on pushes, pull requests and manual dispatch. It saves 15 archives for each of the three scopes/registry variants, with per-archive `evidence.json`, `pack.json`, and `sha256.txt`; download the workflow artifacts, or reconstruct them when the artifact retention period expires. The GitHub archive differs from the equivalent npm archive only through necessary registry metadata and scope-specific explanatory content. The runtime and declaration are byte-identical across all variants.

## GitHub Packages and releases

GitHub publication is separate from npm staging. The updated [release workflow](../.github/workflows/preview-release.yml) verifies the exact main commit against successful Pages and archive checks, then publishes one umbrella and fourteen individually named original-code packages and prereleases. All 15 v0.1.0 GitHub Packages and prereleases have been verified at source `02ea90035e077fc1807ead1eb786ca28f2adda85`. Each named release has the exact archive, evidence and checksum attached. No public npm submission was performed.

Consumers using GitHub Packages can configure their own local scope:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

Follow the registry's normal authentication process if required; never put a token in repository source, a README, a template, or an issue. Confirm actual public visibility and the exact version on [GitHub Packages](https://github.com/brajesh31-dev?tab=packages) and [releases](https://github.com/brajesh31-dev/ink-impact-ui/releases) before promising an install works.

## Prepared npm submissions, deferred

The maintainer has asked to prepare both npm scopes in the repository while actual submissions are deferred. **30 npm archives (15 per scope) passed independent offline verification and are prepared. None were submitted.** Prepared does not mean staged, released or publicly installable. See [the permanent staging inventory](STAGING-INVENTORY.md) for the exact source SHA, toolchain and archive checksums. Do not automatically submit packages on a push, via a CI token or a release job.

When the owner expressly asks to resume staging, check the account's actual reservations and existing version/stage records. Use the official npm staged workflow:

1. Sign in using npm's normal account authorization. Confirm the intended personal and existing organizational scopes.
2. Check the current official stage inventory with `npm stage list --json`. Avoid displaying credentials or putting a token in this repository.
3. Check that the exact package/version has no existing staged or publicly available reservation. Compare any existing evidence; never re-submit the same version blindly.
4. Select and verify the intended **npm** archive (not the GitHub variant) with `sha256sum -c sha256.txt` inside its artifact folder. Check scope, package name, version and source SHA in `evidence.json`.
5. If the owner has requested staging and the registry has capacity, submit the selected archive with `npm stage publish ./<exact-npm-archive>.tgz --access public --tag preview --registry=https://registry.npmjs.org`. Record actual stage ID and match server shasum. Stop on any unexpected error or reservation limit. Do not use ordinary `npm publish` to avoid the staged process.
6. The owner reviews and approves the resulting staged packages in [npm Staged Packages](https://www.npmjs.com/settings/brajesh31/staged-packages), using the official account confirmation/2FA flow. An owner approval batch and the total reservation limit are separate concerns. Do not claim publication until the public registry confirms the version and matching archive hash.

See [official npm staged publishing documentation](https://docs.npmjs.com/staged-publishing/) for the currently supported approval limits and steps.

## Source CDN

A registry is optional: use a locally copied single runtime or exact source from an immutable GitHub commit. Example pinned to the verified release source:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/ink-impact-ui@02ea90035e077fc1807ead1eb786ca28f2adda85/components/pressure-type.js"></script>
<ii-pressure-type name="pressure"></ii-pressure-type>
```

Pin the SHA rather than main. npm-backed jsDelivr is only available after public npm approval and independent verification. Never treat a staged reservation as a public CDN endpoint.

## Integrity and rollback guidance

Check release evidence before installing or upgrading: the source SHA, component name, registry scope, tarball hash and the declared export must match. If a published immutable version has a problem, keep past versions untouched, document the issue, prepare a corrected version and repeat verification. Do not force-replace a released tag or delete a stage to make space. If a consumer requires a prior known-good control, pin its actual artifact version or source SHA.

See [security reporting](../SECURITY.md), [contribution process](../CONTRIBUTING.md) and [component catalog](../catalog.json).
