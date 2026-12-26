# Security policy

Report suspected vulnerabilities using GitHub private vulnerability reporting when available. Avoid posting secrets or exploitation details in public issues. Include a reproducible example, affected control and browser, observable impact and suggested remediation.

This library is a static client-side component collection. It has no backend or telemetry. Components do not fetch resources, evaluate passed code or interpolate attribute values into executable HTML. Prefer property-based data assignment and maintain native disabled handling. Release archives should include only original reviewed code and documentation.

Supported version: the current verified main development branch. Security fixes should use focused commits, include meaningful tests, and avoid unrelated modifications.
