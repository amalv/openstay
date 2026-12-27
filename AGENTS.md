# OpenStay

- Use English and fictional data. Keep issues focused on the user outcome and acceptance criteria.
- Follow the [OpenSpec walkthrough](README.md#plan-a-ticket-with-openspec) from the OpenStay root. Work on the ticket branch. Use the linked engineering preset and commit the OpenSpec plan before implementation. Follow its apply guidance if requirements change.
- Show a failing test first. Trace issue IDs through scenarios, test tags and the PR acceptance table.
- Run `bun run check` and `bun run build`. Run `bun run test:e2e` on demand or in PR CI.
- Use Conventional Commits. Wait for explicit human approval before merging, then archive the change with OpenSpec.
