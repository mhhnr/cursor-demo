# Agent stack — cursor-demo

Use this repo with **Cursor Agent** + MCP. Skills and rules below automate Jira-driven website changes.

## When to use what

| User says… | Agent should… |
|------------|----------------|
| Paste Jira ticket / “implement ASTRA-724” | Read skill **`jira-website-change`** |
| “Add field X to the form” | Read skill **`add-form-field`** |
| Any site change from a ticket | Both skills + project rules in `.cursor/rules/` |

## MCP stack (connect before demo)

| MCP | Required | Purpose |
|-----|----------|---------|
| Atlassian (Jira) | Yes | Read ticket, update status, comments |
| Figma | Yes | Design context for UI changes |
| GitHub | Yes | Push, PR, check CI |
| AWS Documentation | Yes | Infra/deploy questions |
| Browser | Yes | Live form verification |

## Project rules (auto-loaded)

- `.cursor/rules/sdlc-demo.mdc` — file map, test requirements, Jira/Figma links

## Skills (invoke explicitly or when ticket pasted)

- `.cursor/skills/jira-website-change/` — full SDLC loop from ticket to deploy
- `.cursor/skills/add-form-field/` — checklist for new/changed form fields

## Fixed references

- **Jira:** ASTRA-724 — https://hyniva.atlassian.net/browse/ASTRA-724
- **Figma:** https://www.figma.com/design/wBfU8eBxzKyF6tmPe60jzS/Team-Portal---Contact-Form?node-id=1-3
- **GitHub:** https://github.com/mhhnr/cursor-demo

## Test gate (never skip)

Before PR or saying work is done:

```bash
npm run test:all
```

Both unit and E2E must pass.
