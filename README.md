# serverless-notes-client

"Scratch", the React client of the [Serverless Stack](https://sst.dev) (SST) notes tutorial: users sign up and log in with Amazon Cognito, create, edit and delete notes (with an optional file attachment stored in S3) and buy storage with Stripe.

How the four repos fit together:

1. [`serverless-stack-demo-ext-resources`](https://github.com/pcmnac/serverless-stack-demo-ext-resources) (or the `infrastructure/` of [`serverless-notes-api`](https://github.com/pcmnac/serverless-notes-api)) creates the Cognito pools, the uploads bucket and the DynamoDB table.
2. [`serverless-stack-demo-ext-api`](https://github.com/pcmnac/serverless-stack-demo-ext-api) (or `serverless-notes-api`) deploys the notes and billing API.
3. **This repo** is the browser app: it signs in with Cognito (Amplify v6 Auth), calls the API signed with the user's identity-pool credentials (`aws_iam` authorization), uploads attachments to `private/<identity id>/` in the bucket, and tokenizes cards with Stripe Elements (the secret key lives only in the backend).

## Requirements

- Node.js 22 or newer and npm 11.
- A deployed backend (see above) to actually sign in and save notes. `npm run check` needs none.

## Install

```bash
npm ci
```

## Configuration

Everything comes from `VITE_*` environment variables, listed in [`.env.example`](./.env.example): region, Cognito user pool / app client / identity pool ids, the uploads bucket, the API URL (with stage), the Stripe **publishable** key, and optionally a Sentry DSN. They are public values (they end up in the bundle): never put a secret in them. The app refuses to start, showing which variables are missing, when one is absent.

```bash
cp .env.example .env.local   # then fill in the values from your stack outputs
npm run dev                  # Vite dev server on http://localhost:5173
```

The backend allows browser calls only from the origin you configured there (`CORS_ORIGIN` in the API repo, `ALLOWED_ORIGINS` in the infrastructure repo): `http://localhost:5173` by default.

## Scripts

| Script            | What it does                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------- |
| `npm run dev`     | Vite dev server (a long-running process; stop it yourself).                                               |
| `npm run build`   | Production build into `dist/`.                                                                            |
| `npm run preview` | Serves `dist/` locally.                                                                                   |
| `npm test`        | Vitest + Testing Library (jsdom): config, helpers, routing, login and the notes list with mocked Amplify. |
| `npm run lint`    | ESLint (flat config, React and hooks rules).                                                              |
| `npm run format`  | Prettier, writing changes (`format:check` only checks).                                                   |
| `npm run check`   | Lint, format check, tests and build (what CI runs).                                                       |

## Project layout

- `src/main.jsx`, `src/App.jsx`, `src/Routes.jsx`: entry point, shell with the navbar and auth state, routes.
- `src/containers/`: the pages (Home, Login, SignUp, NewNote, Notes, Settings, NotFound). `src/components/`: shared pieces (route guards, billing form, loader button, error boundary).
- `src/libs/`: `api.js` (notes API through Amplify REST), `awsLib.js` (S3 attachments), `errorLib.js` (Sentry, user-facing errors), `redirect.js` (only same-app paths after login).
- `src/config.js`, `src/amplify.js`: environment settings and Amplify wiring.
- Key choices: Vite 8 and React 19; React Router 7; Bootstrap 5 and fonts bundled from npm (no CDN, so the CSP stays tight); Stripe through `@stripe/react-stripe-js`; `netlify.toml` ships security headers including a CSP with no `unsafe-inline` for scripts.

## Deploying

`netlify.toml` builds with `npm run build` and publishes `dist/`; set the `VITE_*` variables per context in the Netlify UI. Nothing in CI deploys.

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every dependency entry is exact and `package-lock.json` is committed. CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins npm.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (notes for coding agents), [docs/adr](./docs/adr/README.md) (decision records) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
