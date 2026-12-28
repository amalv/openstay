# OpenStay

[**Try the live demo**](https://amalv.github.io/openstay/) · No sign-in required. Use fictional names only.

OpenStay is a fictional five-room hotel desk for trying the [engineering harness](https://github.com/amalv/engineering-harness).

[![OpenStay’s weekly calendar showing seven sample stays across five rooms at Casa Brisa](docs/calendar.png)](https://amalv.github.io/openstay/)

The weekly room calendar starts two days before today. Select an empty night or **New reservation** to record a stay. Select a booking or guest name to review details.

This single-tab demo stores data in the current browser on the current origin. A new browser starts with sample stays. Clearing site data removes local changes. Overlap prevention, editing, cancellation and pricing are out of scope for this version.

## Run locally

Use Node.js 26.15.1, Bun 1.5.0 and Git.

```sh
bun ci
bun run lefthook install
bun run dev
```

## Verify

```sh
bun run check
bun run build
bun run playwright install chromium --only-shell
bun run test:e2e
```

The check command runs Biome, strict TypeScript, Vitest and OpenSpec. Playwright starts a preview of the production build. Rebuild before rerunning browser tests. Automated browser tests run only on pull requests.

## Plan a ticket with OpenSpec

Run the commands below **from the OpenStay repository root** after `bun ci`. The [engineering harness](https://github.com/amalv/engineering-harness/releases/tag/v1.2.0) provides shared instructions and CI. OpenStay owns the [current requirements](openspec/specs), [ticket plans](openspec/changes), code and tests. Git access to GitHub is needed on first use. The project already has a [preset link](openspec/config.yaml).

### 1. Start on the ticket branch

Keep the issue focused on why the change matters, what users should see and the acceptance criteria. Once product moves it to In Progress, start from an up-to-date main. Replace the example issue number and change name below with your own.

```sh
git switch -c feat/42-show-arrivals
bun run openspec list --specs
bun run openspec new change show-arrivals
bun run openspec status --change show-arrivals
bun run openspec instructions proposal --change show-arrivals
```

### 2. Write the plan before code

The CLI prints guidance. You or your agent write the files under `openspec/changes/show-arrivals/`. Run the instructions for each artifact as its dependencies become ready.

| Artifact | File                         | Include                                             |
| -------- | ---------------------------- | --------------------------------------------------- |
| proposal | `proposal.md`                | Issue link, scope and affected capabilities         |
| specs    | `specs/<capability>/spec.md` | Changes to behaviour, one scenario per criterion    |
| design   | `design.md`                  | Technical decisions and trade-offs                  |
| tasks    | `tasks.md`                   | Failing test first, implementation and verification |

```sh
bun run openspec instructions specs --change show-arrivals
bun run openspec instructions design --change show-arrivals
bun run openspec instructions tasks --change show-arrivals
bun run check:specs
git add openspec/changes/show-arrivals
git commit -m "docs(spec): plan the arrivals view"
```

Use the same ID in the issue, scenario heading, Playwright tag and PR table. For example, `OPEN-42-AC01` maps to `@OPEN-42-AC01`. Use exactly one Given, When and Then. See the [first archived change](openspec/changes/archive/2026-12-27-record-stay) and its [browser tests](e2e/reservations.spec.ts). A tooling-only change with no product behaviour can declare `skip_specs: true` in its `.openspec.yaml`.

### 3. Implement, verify and archive

```sh
bun run openspec instructions apply --change show-arrivals
```

Follow the tasks on the same branch. Update technical decisions as needed. If expected behaviour changes, pause affected work and obtain product approval in the issue. Update the issue first, then the plan and tests. Run the [verification commands](#verify) and open a PR with an ID / Given / When / Then / Result table.

After human approval and merge, archive the completed change on a follow-up branch from updated main. Review the spec diff and submit it through a PR.

```sh
git switch -c docs/archive-show-arrivals
bun run openspec archive show-arrivals --yes
bun run check:specs
bun run openspec validate --archived --strict --no-interactive
git add openspec
git diff --cached -- openspec/specs
```

The [CI workflow](.github/workflows/ci.yml) and preset pin the same harness revision. When upgrading, review both references together. A preset update alone leaves CI unchanged.

## Releases

Read [CHANGELOG.md](CHANGELOG.md) or [GitHub Releases](https://github.com/amalv/openstay/releases). The Git tag records the app version. There is no version field in `package.json`.

Keep the Conventional Commit PR title as the squash subject. When checks pass on main, semantic-release analyses commits since the last tag. A `fix` or `perf` normally triggers a patch, `feat` a minor release and a breaking change a major release. Documentation-only commits normally skip publication.

The release job commits only the generated changelog to main, tags that commit and publishes the same notes on GitHub. It needs permission to push the changelog commit. No npm package is published.

## Deployment

After checks pass on a push to main, GitHub Actions builds and publishes only `dist/` to GitHub Pages. Deployment runs independently of semantic-release. Pull requests test the production build without publishing it.

To reproduce the Pages path locally, run `bun run build` and `bun run preview`, then open [the preview](http://localhost:4173/openstay/). The development server still runs at the root.
