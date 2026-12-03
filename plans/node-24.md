# Node 24

This is the plan for moving node-client's development and CI runtime from Node 20 to Node 24. Node 20 is end of life. It follows the workspaces plan, `docs/plans/node-24.md` in `fragment-dev/workspaces`.

node-client is a published SDK. Node 24 changes only the runtime that builds, tests and releases it. Consumers keep the Node 18 floor.

## Goals

- Developer machines and every GitHub Actions workflow run Node 24.22.3 with Yarn 4.10.3.
- CI proves the published package loads on Node 18, 20, 22 and 24.
- The first release built on Node 24 publishes output identical to a Node 20 build.
- Every vendor GitHub Action runs on GitHub's Node 24 action runtime, pinned by SHA.
- The gen scripts run without Node's `--experimental-loader` warning.

## Non-goals

- Raising the published `engines` floor. `package.json` keeps `"node": ">=18.0.0"`. Raising it breaks consumers and needs a major release.
- Changing the emitted target. `tsconfig.base.json` keeps extending `@tsconfig/node18`.
- `graphql-request` 7 and Vitest 5. See Follow-ups.

## Ground rules

- One stage per PR, following the stages below.
- A PR that changes build output shows a `dist` diff between Node 20 and Node 24 builds of the same commit.
- Each PR checks off its own items and updates its rows in the runtime inventory.

## Runtime inventory

Each row is one place that chooses a Node version. The `dev` column is what `dev` runs today.

| Surface                | Set in                                                   | `dev`                  | Target              | Change |
| ---------------------- | -------------------------------------------------------- | ---------------------- | ------------------- | ------ |
| Developer machines     | `.nvmrc`                                                 | none                   | 24.22.3             | #117   |
| Yarn                   | `packageManager` in `package.json`                       | 4.9.2                  | 4.10.3              | #117   |
| Tests workflow         | `setup-node` in `.github/workflows/tests.yml`            | 20.x                   | `.nvmrc`            | #117   |
| Release workflow       | `setup-node` in `.github/workflows/release.yml`          | 20.x                   | `.nvmrc`            | #117   |
| Publish workflow       | `setup-node` in `.github/workflows/publish.yml`          | 20.x                   | `.nvmrc`            | #117   |
| Update SDK queries     | `setup-node` in `.github/workflows/updateSDKQueries.yml` | 20.x                   | `.nvmrc`            | #117   |
| Published `engines`    | `package.json`                                           | `>=18.0.0`             | `>=18.0.0`          | None   |
| Emitted target         | `@tsconfig/node18` in `tsconfig.base.json`               | Node 18                | Node 18             | None   |
| Consumer compatibility | CI matrix in `.github/workflows/tests.yml`               | none                   | Node 18, 20, 22, 24 | #118   |
| Vendor actions         | `uses:` in all 4 workflows                               | node20                 | node24              | #119   |
| Gen scripts            | `scripts` in `package.json`                              | `--loader ts-node/esm` | `tsx`               | #120   |

## Constraints

### Build

- Node 20.19.3 and Node 24.22.3 build byte-identical `dist` and `generated` output from the same commit (checked 2026-12-03).
- `yarn build` regenerates `generated/` from the live API schema. Its diff against `dev` comes from schema changes on both Node versions. Compare Node versions against each other on one commit.
- The gen scripts run `node --loader ts-node/esm`. Node 24 prints an `--experimental-loader` warning and DEP0180 (`fs.Stats`). Neither changes output.

### Dependencies

- Vitest 4.1.11 declares `^20.0.0 || ^22.0.0 || >=24.0.0`. It runs on Node 18.18.0 with the same 124 passes, but Node 18 is outside its support range. The Node 18 cell therefore checks package loading only.
- Vitest 5 requires Node 22. Moving to it would drop the Node 20 test cell.
- `graphql-request` 6 pulls `cross-fetch` and `node-fetch` 2. In workspaces they printed DEP0040 (`punycode`) and DEP0169 (`url.parse()`) on Node 24. In this repo, loading the client and sending a request on Node 24.22.3 printed neither. A consumer's install tree may still print them.
- `graphql-request` 7 is ESM only. The CJS build does not bundle it. CJS consumers on Node 18, or on Node 20 before 20.19 and Node 22 before 22.12, lack `require(esm)` and would break.

## Stages

1. Build and CI
   - [x] Add `.nvmrc` with 24.22.3.
   - [x] Set `packageManager` to Yarn 4.10.3 and refresh `yarn.lock`.
   - [x] Point `setup-node` in all 4 workflows at `node-version-file: .nvmrc`. Rename the steps from "Use Node.js 20.x".
   - [x] Show identical Node 20 and Node 24 `dist` output in the PR description.
2. Consumer compatibility
   - [x] Add a matrix job to `tests.yml`. On Node 18, 20, 22 and 24 it installs, then loads the committed CJS entry, ESM entry and codegen bin. The integration job already fails when committed `dist` differs from a fresh build.
   - [x] Run unit tests on Node 20, 22 and 24. Integration tests keep running once, on `.nvmrc`.
3. Release
   - [ ] Confirm the first release PR from `release.yml` builds on Node 24 with no unexpected `dist` diff.
   - [ ] Confirm `publish.yml` publishes from Node 24, and the published tarball installs and loads on Node 18.
4. Vendor actions
   - [x] Replace the archived `tibdex/github-app-token` v1 with `actions/create-github-app-token` v3.4.0 in `publish.yml`, `release.yml` and `updateSDKQueries.yml`. Its inputs are `app-id` and `private-key`. `updateSDKQueries.yml` lists `node-client` and `graphql-queries` in `repositories`, because the new action scopes the token to the current repository by default.
   - [x] Move `setup-node` to v6.5.0, `cache` to v6.1.0 and `checkout` to v7.0.1. All three run on node24. The first two match workspaces #15704.
   - [x] Move `nick-fields/retry` to v4.0.0 and `peter-evans/create-pull-request` to v8.1.3, the releases workspaces pins. Both run on node24. Fix the `# vr` comment on `create-pull-request` in `updateSDKQueries.yml`.
   - [x] Pin every action by SHA with a version comment. `tests.yml` uses unpinned `checkout@v4`, `cache@v4`, `setup-node@v4` and `nick-fields/retry@v2`.
   - [x] Run `updateSDKQueries.yml` and `release.yml` by `workflow_dispatch` on the branch before merge, since pull requests do not trigger them. `release.yml` passed and opened #123, now closed. `updateSDKQueries.yml` passed and opened #124, which replaces the bot's #115.
5. Gen scripts
   - [x] Replace `node --loader ts-node/esm` with `tsx` in `gen-clients`, `gen-webhooks`, `gen-version` and `fragment-node-client-codegen`.
   - [x] Remove `ts-node`. Nothing else used it. Add `tsx` ^4.23.15, the version workspaces resolves.
   - [x] Show that `generated/` and `dist` match the `ts-node` output from the same commit.
   - [ ] Delete `plans/node-24.md`. Stages 1 to 4 must be checked off first, including Stage 3's release checks. If Stage 3 is still open, delete the plan in a separate PR after it closes.

## Validation on 2026-12-03

Run locally on `dev` at `a5ba539`.

| Check                                | 18.18.0 | 20.19.3 | 22.22.0 | 24.22.3 |
| ------------------------------------ | ------- | ------- | ------- | ------- |
| `require` of `dist/cjs/src/index.js` | pass    | pass    | pass    | pass    |
| `import` of `dist/esm/src/index.mjs` | pass    | pass    | pass    | pass    |
| Unit tests (124)                     | pass    | pass    | pass    | pass    |
| Typecheck                            |         |         |         | pass    |
| Codegen bin `--help`                 |         |         |         | pass    |

The 13 integration tests need `CLIENT_ID`, `CLIENT_SECRET`, `SCOPE`, `AUTH_URL` and `API_URL`. They ran in no local cell.

`yarn lint` fails on every Node version. ESLint 8 with `eslint.config.js` rejects `--ignore-path`. This predates the migration.

## Follow-ups

- Optionally move to `graphql-request` 7, which Node 24 does not require. It removes `cross-fetch` and `node-fetch` 2 from consumers' installs. Do it once the CJS build bundles it or the published floor reaches Node 20.19. Pin `@graphql-codegen/typescript-graphql-request` at 6.3.0, the newest that runs on `@graphql-codegen/cli` 5. Add the DOM library to `tsconfig` where code relied on `cross-fetch` types (workspaces #15705).
- Fix `yarn lint` for the flat config.
