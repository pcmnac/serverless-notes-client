# 0002. Vite and a current React stack

- Status: Accepted
- Date: 2026-12-09

## Context

The app was a Create React App 4 (`react-scripts`) project on React 17, react-router-dom 5, aws-amplify 3 and
react-stripe-elements, all unmaintained or deprecated.

## Decision

- Replace CRA with Vite 8 (`@vitejs/plugin-react`); output goes to `dist/`.
- Move to React 19, React Router 7, aws-amplify 6 (modular `aws-amplify/auth|api|storage`), react-bootstrap 2 with Bootstrap 5
  from npm, `@stripe/react-stripe-js` 8 with `stripe-js` 10 (still tokenizes with `createToken`, so the backend is unchanged),
  `@sentry/react` 11.
- Tests with Vitest and Testing Library (jsdom), Amplify mocked.

## Consequences

- Needs Node 22+; users signed in with Amplify v3 are signed out once.
- Existing attachments keep working: same `private/<identity id>/<file>` key layout.
- The production bundle is large (Amplify, Stripe, Sentry); code splitting was left as a follow-up.
