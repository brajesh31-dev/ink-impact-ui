# Support and troubleshooting

Ink Impact UI is a source-first development collection with a verified existing 14-control gallery and a persisted 135-control target. The current source and exact GitHub Pages workflow result define what is available. Do not assume the planned collection, an uncompleted local draft, or a registry package exists merely because it is listed as a future goal.

## Find the relevant documentation

Start with the [live gallery](https://brajesh31-dev.github.io/ink-impact-ui/) and [actual component catalog](README.md#current-controls). Each row links to an independently runnable example, runtime file, detailed API guide and optional declaration. If embedding a component, read [developer integration](docs/integration.md), [native form/events](docs/events.md) and the control's actual guide.

For keyboard or assistive-technology questions, use [accessibility](docs/accessibility.md). For browser/device questions, see [compatibility](docs/compatibility.md), which distinguishes verified Chromium behavior from untested platforms. The [testing guide](docs/testing.md) describes the actual hosted suite.

## Common problems

| Symptom | Check |
|---|---|
| The custom tag appears unstyled | Ensure its one module is loaded as an ES module, registration has completed, and the module path is correct. |
| A control does not submit a field | Verify it has a name, belongs to the intended native form and is not disabled or inside a disabled fieldset. Empty multi-selection may intentionally yield no entries. |
| Preview appearance differs from form value | Rating hover, page draft and incomplete timed hold are distinct from committed state. Read the actual host property/FormData. |
| A programmatic write does not notify listener | Public property assignment is normally silent. Synchronize the surrounding application directly. |
| Reset restores a surprising value | The declared initial attribute/configuration defines reset rather than the last property write. |
| JSON or repeated values look wrong | Parse the documented JSON pairs/permutations and use FormData.getAll for independent multi-selection. |
| Artwork does not animate | Check reduced-motion preference; meaningful native state should remain correct. |
| Drag is difficult on touch | Use the specific documented native buttons/range equivalents where available. |

Do not change internal shadow-tree classes or aria attributes to force a value; use public state and actual controls.

## Report a reproducible defect

Use the repository bug form. Include:

- Exact component tag, runtime path and the current source/deployed commit if known.
- Browser/device, version, viewport, pointer/keyboard and reduced-motion status.
- Actual standalone example route and minimal reproduction steps.
- Expected native state/FormData and observed result.
- Browser console error if relevant, with secrets and private data removed.

If a concern occurs only inside your application, check whether the isolated example reproduces it. Provide a minimal local integration using one module and no private application information.

## Sensitive reports

Do not post credentials, tokens, personal data or exploitable security details publicly. Report suspected vulnerabilities through [SECURITY.md](SECURITY.md). For conduct concerns see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

There is no claimed paid-support plan or response-time guarantee. An accurate reproduction with relevant actual behavior is the best way to help maintainers investigate the problem.

