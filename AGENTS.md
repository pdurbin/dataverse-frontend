# Agent guide: dataverse-frontend

This file is for AI coding agents (Claude Code, Codex, GitHub Copilot, Cursor and others) working in this repository. Humans: start with [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md).

This is the modern Dataverse user interface, a React single page application built with Vite. It talks to the [Dataverse](https://github.com/IQSS/dataverse) API only through [dataverse-client-javascript](https://github.com/IQSS/dataverse-client-javascript) (`@iqss/dataverse-client-javascript`), never with direct HTTP calls.

## Full-stack work

A new feature often needs a new backend endpoint and a new client use case first. Follow the [Full-Stack Development](https://guides.dataverse.org/en/latest/developers/full-stack.html) page of the Dataverse Developer Guide. It covers running the backend and this app together and using an unreleased client here. In short: `npm pack` the client, then `npm install --no-save` the tarball here and restart `npm start -- --host`. Don't use `npm link`: Vite won't bundle the symlinked package. `npm ci` restores the published client.

## Running and testing

- Node.js 22 and npm 10. Copy `.npmrc.example` to `.npmrc` and add a GitHub token (see [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)). Then `npm ci` and build the design system once: `cd packages/design-system && npm run build`.
- With the backend running from the dataverse repo, start this app with `npm start -- --host` and open http://localhost:8000/modern.
- Component tests (Cypress): `npm run test:unit`, or one file with `npx cypress run --component --spec <path>`.
- `npm run lint` runs the typecheck, ESLint, Stylelint and Prettier.

## Code layout

Each domain in `src/` (for example `src/info`) has `domain/` (models, a repository interface, use case functions) and `infrastructure/` (a repository that calls the client). UI lives in `src/sections`. When you add a method to a repository interface, also add it to the mock repositories in `src/stories/shared-mock-repositories`, and to test stubs such as the "Mother" classes in `tests/component`.

## Git and pull requests

- The pre-commit hook runs `git add .`, which stages every change in the working tree. Set aside unrelated edits before committing.
- Branch from `develop` and open the pull request against `develop`. Link the backend and client pull requests the change depends on. Say if you used an AI agent.
