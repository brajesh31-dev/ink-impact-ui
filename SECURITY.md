# Security policy

## Supported source

Ink Impact UI is a development collection of original, dependency-free browser controls. The current verified source is the repository's existing main branch and its verified Pages deployment. Check the exact commit and relevant GitHub Actions run before reporting a defect. No public registry version or stable release is claimed in this policy; any later distribution status must be independently verified.

Security reports for older source snapshots remain useful when the issue still reproduces in current source. Include the affected commit or runtime file hash if available.

## Reporting a vulnerability responsibly

Use GitHub private vulnerability reporting **if available for this repository**. Otherwise use a maintainer's verified private contact method rather than publishing exploitable details, credentials, personal data or attack payloads in a public issue. Describe the issue with a minimal, non-destructive reproduction:

- Affected component tag and source path; commit or deployed run.
- Browser/device and actual integration context.
- Preconditions and observable security impact.
- Minimal steps, expected behavior and actual result.
- A suggested mitigation or test, when available.
- Whether it reproduces on the relevant one-module standalone example.

Do not include live secrets, real account data, unrelated vulnerabilities or private user records. Do not use third-party systems or accounts without proper authorization. A visual mockup alone is insufficient to report a state or security defect; describe the actual behavior.

Maintainers should triage severity and reproducibility privately, develop a focused fix with regression tests, and coordinate disclosure after a fix is available. This policy does not promise an unverified response-time SLA, vulnerability bounty, private reporting setting or release distribution mechanism.

## Threat model and trust boundaries

The source is static client-side JavaScript. The 14 modules do not fetch resources, include a backend, use third-party runtime packages, execute strings from form values, or send telemetry.

That architecture reduces dependency/network exposure, but it is not a guarantee of zero vulnerabilities. An open shadow root is not an access-control boundary; page scripts can access the DOM and set public component state. The host uses ElementInternals for UI form participation, not authorization or prevention of forged requests. An application must validate form inputs and authorize important operations at its own appropriate trust boundary.

- **Confirmation:** a completed stamp is a UI Boolean, not proof of identity or human authorization.
- **Structured data:** parse repeated and JSON form values carefully; validate bounds, shapes, allowed IDs and missing values.
- **Text and slot content:** the runtime renders original fixed templates and caller-owned DOM. The caller must escape/sanitize untrusted app content and prevent injection elsewhere.
- **Disabled controls:** disabled state prevents normal interaction and native form contribution. It is not a security permission or protection against scripted property writes.
- **Preview:** rating, draft page input or a partial hold must not be mistaken for a committed operation.
- **Original visuals:** inline authored geometry and CSS are integral to the control. No borrowed third-party art or audio should be added.
- **Deployment:** use trusted source and verify exact reviewed commits instead of treating a copied or externally modified file as equivalent.

## Secure maintenance

Keep original module imports self-contained. Avoid eval, arbitrary script generation, remote resource loading, hidden analytics, secret handling or application-owned sensitive state inside components. Review any new input or event path for normalization, lifecycle cleanup and actual state synchronization. Use least-privilege workflow permissions and pinned verification tooling; never expose tokens, logs or credentials in public artifacts.

If a future code-only archive is prepared, inspect its exact allowlist and integrity, exclude unrelated assets and do not publish or replace packages/releases without the user's applicable authorization. Distribution status and workflow execution are separate from the current functional Pages deployment.

## Verification

Run source and documentation checks, as described in [testing](docs/testing.md). Browser tests cover real interaction, native form state, reset and disabled exclusion; they are not a complete vulnerability audit. Report discovered limitations accurately, and add focused regression tests for actual security fixes. See [support](SUPPORT.md) for ordinary bugs and integration questions.

