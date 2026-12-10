# 0001. Exact pins and npm supply-chain settings

- Status: Accepted
- Date: 2026-12-09

## Context

Create React App 4 and a tree of ranged dependencies were in use. Malicious npm releases are usually yanked within hours,
and dependency lifecycle scripts run arbitrary code on install.

## Decision

- Every dependency is an exact version; `package-lock.json` is committed and CI uses `npm ci`.
- `.npmrc`: `save-exact=true`, `ignore-scripts=true`, `engine-strict=true`, `audit-level=high`, `min-release-age=3`.
- npm stays the package manager (owner decision). `engines.node` is `>=22.0.0`; `packageManager` pins npm.
- Dependabot moves pins weekly with a 3-day cooldown; `eslint` and `@eslint/js` are grouped and their majors are ignored.

## Consequences

- Every version change is a reviewable diff.
- esbuild and rolldown ship prebuilt platform binaries, so no install script is needed. A package that needs one must be rebuilt explicitly and documented.
- ESLint majors need a deliberate PR.
