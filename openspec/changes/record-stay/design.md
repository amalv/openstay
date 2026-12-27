## Decisions

Use React and Vite with a static build. Maintain one collection of stays for both views. Store calendar dates as ISO date strings and do date arithmetic in UTC to avoid daylight saving shifts. Use local time to identify today.

Use a versioned localStorage key. Seed fictional stays only for a new browser and report persistence errors. This demo assumes a single active tab. Each stay must remain visible even if two bookings share a room and date.

Consume the released engineering preset by commit. Restrict application E2E to pull requests and local runs on demand. Publish release notes from main after checks pass.

## Limitations

This browser has no shared inventory, access control or reservation conflict checks.
