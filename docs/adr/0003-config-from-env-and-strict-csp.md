# 0003. Configuration from VITE_* variables and a strict CSP

- Status: Accepted
- Date: 2026-12-09

## Context

Cognito ids, bucket names, the API URL, a Stripe key and a Sentry DSN were committed in `src/config.js` and
`src/libs/errorLib.js`. Bootstrap, fonts and Stripe setup came from CDN links or inline code.

## Decision

- All settings come from `VITE_*` variables (`.env.example` documents them); `src/config.js` validates them and the app
  shows which are missing instead of a blank page. Sentry is optional and off without `VITE_SENTRY_DSN`.
- Only public values may be in `VITE_*`: the Stripe publishable key, never the secret key.
- Bootstrap and fonts are bundled from npm; the build emits no inline script.
- `netlify.toml` sets a CSP without `unsafe-inline` for scripts, plus `nosniff`, referrer and permissions headers.
- After login, `?redirect=` only accepts paths inside the app.

## Consequences

- Deployments must set the `VITE_*` variables in the host (Netlify) or the app shows the "not configured" page.
- A new external origin (for example another API domain) requires a CSP `connect-src` change in `netlify.toml`.
- The backend must allow this app's origin in its CORS settings.
