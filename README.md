# OpenStay

A fictional five-room hotel desk for trying the [engineering harness](https://github.com/amalv/engineering-harness). The weekly room calendar opens two days before today. Select an empty night or **New reservation** to record a stay. Select a booking or guest name to review details.

Use fictional names only. This single-tab demo stores data in the current browser on the current origin. A new browser starts with sample stays. Clearing site data removes local changes. Overlap prevention, editing, cancellation and pricing are out of scope for this version.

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

## Contribute

OpenSpec links to the [v1.1.0 preset](https://github.com/amalv/engineering-harness/releases/tag/v1.1.0) by commit. Git access to GitHub is needed on first use. Follow [AGENTS.md](AGENTS.md) for the ticket workflow.

Use a Conventional Commit PR title and keep it as the squash subject. After checks on main, semantic-release publishes version tags and a [changelog](https://github.com/amalv/openstay/releases) for releasable commits.
