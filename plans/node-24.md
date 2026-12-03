# Node 24

This is the plan for moving node-client's development and CI runtime from Node 20 to Node 24. Node 20 is end of life. It follows the workspaces plan, `docs/plans/node-24.md` in `fragment-dev/workspaces`.

node-client is a published SDK. Node 24 changes only the runtime that builds, tests and releases it. Consumers keep the Node 18 floor.

## Goals

- Developer machines and every GitHub Actions workflow run Node 24.22.3 with Yarn 4.10.3.
- CI proves the published package loads on Node 18, 20, 22 and 24.
- The first release built on Node 24 publishes output identical to a Node 20 build.

## Non-goals

- Raising the published `engines` floor. `package.json` keeps `"node": ">=18.0.0"`. Raising it breaks consumers and needs a major release.
- Changing the emitted target. `tsconfig.base.json` keeps extending `@tsconfig/node18`.
- `graphql-request` 7 and Vitest 5. See Follow-ups.
- Major-version updates to vendor GitHub Actions.

## Ground rules

- One stage per PR, following the stages below.
- A PR that changes build output shows a `dist` diff between Node 20 and Node 24 builds of the same commit.
- Each PR checks off its own items and updates its rows in the runtime inventory.

## Runtime inventory

Each row is one place that chooses a Node version. The `dev` column is what `dev` runs today.

| Surface                  | Set in                                                | `dev`              | Target                     | Change  |
| ------------------------ | ----------------------------------------------------- | ------------------ | -------------------------- | ------- |
| Developer machines       | `.nvmrc`                                              | none | 24.22.3                    | Stage 1 |
| Yarn                     | `packageManager` in `package.json`                    | 4.9.2              | 4.10.3                     | Stage 1 |
| Tests workflow           | `setup-node` in `.github/workflows/tests.yml`         | 20.x               | `.nvmrc`                   | Stage 1 |
| Release workflow         | `setup-node` in `.github/workflows/release.yml`       | 20.x               | `.nvmrc`                   | Stage 1 |
| Publish workflow         | `setup-node` in `.github/workflows/publish.yml`       | 20.x               | `.nvmrc`                   | Stage 1 |
| Update SDK queries       | `setup-node` in `.github/workflows/updateSDKQueries.yml` | 20.x            | `.nvmrc`                   | Stage 1 |
| Published `engines`      | `package.json`                                        | `>=18.0.0`         | `>=18.0.0`                 | None    |
| Emitted target           | `@tsconfig/node18` in `tsconfig.base.json`            | Node 18            | Node 18                    | None    |
| Consumer compatibility   | CI matrix in `.github/workflows/tests.yml`            | none               | Node 18, 20, 22, 24        | Stage 2 |

## Constraints

### Build

- Node 20.19.3 and Node 24.22.3 build byte-identical `dist` and `generated` output from the same commit (checked 2026-12-03).
- `yarn build` regenerates `generated/` from the live API schema. Its diff against `dev` comes from schema changes on both Node versions. Compare Node versions against each other on one commit.
- The gen scripts run `node --loader ts-node/esm`. Node 24 prints an `--experimental-loader` warning and DEP0180 (`fs.Stats`). Neither changes output.

### Dependencies

- Vitest 4.1.11 declares `^20.0.0 || ^22.0.0 || >=24.0.0`. It runs on Node 18.18.0 with the same 124 passes, but Node 18 is outside its support range. The Node 18 cell therefore checks package loading only.
- Vitest 5 requires Node 22. Moving to it would drop the Node 20 test cell.
- `graphql-request` 6 pulls `cross-fetch` and `node-fetch` 2. On Node 24 consumers see DEP0040 (`punycode`) and DEP0169 (`url.parse()`).
- `graphql-request` 7 is ESM only. The CJS build does not bundle it. CJS consumers on Node 18, or on Node 20 before 20.19 and Node 22 before 22.12, lack `require(esm)` and would break.

## Stages

1. Build and CI
   - [x] Add `.nvmrc` with 24.22.3.
   - [x] Set `packageManager` to Yarn 4.10.3 and refresh `yarn.lock`.
   - [x] Point `setup-node` in all 4 workflows at `node-version-file: .nvmrc`. Rename the steps from "Use Node.js 20.x".
   - [x] Show identical Node 20 and Node 24 `dist` output in the PR description.
2. Consumer compatibility
   - [ ] Add a matrix job to `tests.yml`. It installs with Node 24, builds once, then loads the CJS entry, the ESM entry and the codegen bin on Node 18, 20, 22 and 24.
   - [ ] Run unit tests on Node 20, 22 and 24. Integration tests keep running once, on `.nvmrc`.
3. Release
   - [ ] Confirm the first release PR from `release.yml` builds on Node 24 with no unexpected `dist` diff.
   - [ ] Confirm `publish.yml` publishes from Node 24, and the published tarball installs and loads on Node 18.

## Validation on 2026-12-03

Run locally on `dev` at `a5ba539`.

| Check                                  | 18.18.0 | 20.19.3 | 22.22.0 | 24.22.3 |
| -------------------------------------- | ------- | ------- | ------- | ------- |
| `require` of `dist/cjs/src/index.js`   | pass    | pass    | pass    | pass    |
| `import` of `dist/esm/src/index.mjs`   | pass    | pass    | pass    | pass    |
| Unit tests (124)                       | pass    | pass    | pass    | pass    |
| Typecheck                              |         |         |         | pass    |
| Codegen bin `--help`                   |         |         |         | pass    |

The 13 integration tests need `CLIENT_ID`, `CLIENT_SECRET`, `SCOPE`, `AUTH_URL` and `API_URL`. They ran in no local cell.

`yarn lint` fails on every Node version. ESLint 8 with `eslint.config.js` rejects `--ignore-path`. This predates the migration.

## Follow-ups

- Move to `graphql-request` 7 once the CJS build bundles it or the published floor reaches Node 20.19. Pin `@graphql-codegen/typescript-graphql-request` at 6.3.0, the newest that runs on `@graphql-codegen/cli` 5. Add the DOM library to `tsconfig` where code relied on `cross-fetch` types (workspaces #15705).
- Replace `node --loader ts-node/esm` with `tsx` in `gen-clients`, `gen-webhooks`, `gen-version` and `fragment-node-client-codegen`. This removes the loader warning.
- Update vendor actions as workspaces #15704 did: `setup-node` v6, `cache` v6, pinned by SHA. Replace the archived `tibdex/github-app-token` with `actions/create-github-app-token` v3.4.0 (inputs `app-id`, `private-key`). `tests.yml` also uses unpinned `checkout@v4`, `cache@v4` and `nick-fields/retry@v2`.
- Fix `yarn lint` for the flat config.
