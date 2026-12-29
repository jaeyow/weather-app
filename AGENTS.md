# weather-app

A Next.js weather application deployable to Vercel, built with the Matt Pocock engineering skills workflow.

## Agent skills

### Issue tracker

Issues and specs live as local markdown files under `.scratch/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.

## Testing websites (user workflow requirement)

When testing a website we're building, always make it available on the tailnet via Tailscale Serve so it can be tested immediately from any device.

General approach:
- Serve the app's local port in the background with `tailscale serve --bg --set-path=/ <port>`; check with `tailscale serve status`; tear down with `tailscale serve reset` (or `serve --https=443 off`).
- Verify the public HTTPS URL returns 200 and renders expected content before reporting done.
- If a stale serve config exists (e.g. proxying a different port), `serve reset` first, then re-serve the app port.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
