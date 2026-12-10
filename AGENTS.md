# AGENTS.md

React client ("Scratch") of the Serverless Stack notes demo: Cognito sign-in (Amplify v6), notes with S3 attachments, Stripe billing.
Talks to the API from `serverless-notes-api` or `serverless-stack-demo-ext-api`.

## Layout

- `src/main.jsx`, `src/App.jsx`, `src/Routes.jsx`: entry, shell, routes.
- `src/containers/` (pages), `src/components/` (shared pieces), `src/libs/` (API, S3, error and redirect helpers).
- `src/config.js`, `src/amplify.js`: `VITE_*` settings validation and Amplify wiring. `.env.example` lists the variables.
- `netlify.toml`: build settings, SPA redirect, security headers and CSP. Nothing in CI deploys.
- `.github/workflows/`: `ci.yml` (check, audit, dependency review) and `codeql.yml`.
- `docs/adr/`: decision records.

## Commands

- `npm ci`: install (npm, `package-lock.json`).
- `npm run check`: lint, format check, tests, `vite build`. This is what CI runs.
- `npm run lint`, `npm run format` (writes), `npm run format:check`, `npm test`, `npm run build`.
- `npm run dev` (Vite dev server) and `npm run preview` are long-running; start them only when asked and stop them.

## Conventions

- Every dependency is an exact version. `.npmrc`: `save-exact`, `ignore-scripts`, `engine-strict`, `audit-level=high`, `min-release-age=3`.
- Node >= 22 (`engines`). Tests are Vitest + Testing Library (jsdom) with Amplify mocked.
- GitHub Actions are pinned by commit SHA with a `# vX.Y.Z` comment.
- Dependabot commits use the `⬆️` prefix; `eslint` and `@eslint/js` are grouped and their majors are ignored.
- All configuration comes from `VITE_*` variables; they end up in the public bundle.

## Do not

- Do not add `^`/`~` ranges, loosen `.npmrc`, or switch package manager.
- Do not put secrets in `VITE_*` variables or commit `.env*` files (only `.env.example`). Only the Stripe publishable key belongs here.
- Do not hard-code Cognito ids, bucket names, API URLs or keys in the source.
- Do not add inline scripts or CDN assets: the CSP in `netlify.toml` has no `unsafe-inline` for scripts. Update the CSP if a new origin is needed.
- Do not push to `main`; open a PR.
