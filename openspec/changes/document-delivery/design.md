## Decisions

Pin the preset and the shared read-only CI workflow to the same reviewed revision. Keep release permissions local. Seed the changelog from v1.0.0, then generate entries from Conventional Commits and commit only the changelog before tagging.

## Limits

The release bot needs permission to update main. Branch rules requiring every write through a PR would require a change to this design. A private demo deployment is separate from GitHub Releases.

## Verification

Run the guide commands in a disposable checkout, compare v1.0.0 with the published tag and exercise semantic-release against an isolated Git remote.
