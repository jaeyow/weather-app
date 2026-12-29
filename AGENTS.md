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
