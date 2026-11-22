# Jenkins Tutorial App

A minimal React + TypeScript + Vite application (`jenkins-tutorial-app`) used for the Jenkins tutorial, complete with unit tests (Vitest + React Testing Library) and end-to-end tests (Playwright). This repo is inspired by Valentin Despa, and is a modernized version of his repo https://github.com/vdespa/learn-jenkins-app.

## Prerequisites

- [Node.js](https://nodejs.org/) and `npm`

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Commands

| Command | Script | Description |
| --- | --- | --- |
| `npm run dev` | `vite` | Start the local Vite development server with HMR. |
| `npm run build` | `tsc -b && vite build` | Run TypeScript project build checks and bundle the app for production into `dist/`. |
| `npm run preview` | `vite preview` | Locally preview the production build from `dist/`. |
| `npm run lint` | `eslint .` | Run ESLint across the project. |
| `npm run typecheck` | `tsc -b --noEmit` | Run TypeScript type checking without emitting build files. |
| `npm test` | `vitest run` | Run unit tests once with Vitest. |
| `npm run test:watch` | `vitest` | Run Vitest unit tests in watch mode. |
| `npm run test:e2e` | `playwright test` | Run Playwright end-to-end tests (Chromium). |

## Testing

### Unit Tests

Unit tests are located under `src/` (`src/**/*.{test,spec}.{ts,tsx}`) and use Vitest with `jsdom` and `@testing-library/react` (configured in `vite.config.ts` and `src/setupTests.ts`).

- Run once: `npm test`
- Watch mode: `npm run test:watch`
- Reports: Writes a JUnit report to `test-results/junit.xml`.

### End-to-End Tests

End-to-end tests are located in `e2e/` and configured in `playwright.config.ts` (running against Chromium).

- By default, `npm run test:e2e` starts the local dev server at `http://127.0.0.1:5173`.
- Optional environment variables:
  - `CI_ENVIRONMENT_URL`: Target an already-running or deployed URL instead of starting the local dev server.
  - `VITE_APP_VERSION` / `APP_VERSION`: Override the expected application version asserted by `e2e/app.spec.ts` (defaults to `1`).
- Reports: Outputs an HTML report (`playwright-report/`) and a JUnit report (`test-results/e2e-junit.xml`).

## Project Structure

- `src/` — Application source code (`App.tsx`, `main.tsx`) and unit tests (`App.test.tsx`).
- `e2e/` — Playwright end-to-end tests (`app.spec.ts`).
- `public/` — Static assets.
- `vite.config.ts` — Vite and Vitest configuration.
- `playwright.config.ts` — Playwright E2E configuration.
- `eslint.config.js` — ESLint configuration.
