---
name: jira-website-change
description: >-
  Implements Jira ticket changes for the Team Portal static site in mhhnr/cursor-demo.
  Runs the full loop: read Jira + Figma, edit site/ and tests/, run npm test:all,
  git push/PR via GitHub MCP, update Jira, verify deploy. Use when the user pastes
  a Jira ticket, mentions ASTRA-724, or asks to implement/update the demo website
  from a ticket.
---

# Jira-driven website change

## Quick start

When user provides a Jira key (e.g. `ASTRA-724`) or ticket URL:

1. **Read ticket** — Jira MCP `getJiraIssue` (cloudId: hyniva.atlassian.net)
2. **Read design** — Figma MCP `get_design_context` (fileKey: `wBfU8eBxzKyF6tmPe60jzS`, nodeId: `1:3`)
3. **Plan files** — list files to change from acceptance criteria
4. **Implement** — edit `site/`, `tests/` only unless infra ticket
5. **Test** — `npm run test:all` (must pass)
6. **Ship** — branch → commit → push → GitHub MCP PR
7. **Jira** — comment + transition (In Review on PR, Done after deploy URL)

## File map

```
site/index.html          UI structure
site/js/validation.js    Form rules (unit tested)
site/js/app.js           Submit handler
site/css/styles.css      Styles
tests/unit/              Vitest
tests/e2e/               Playwright
```

## Branch naming

`feature/<ticket-key>-<short-description>` — e.g. `feature/ASTRA-724-add-phone`

## PR body template

```markdown
## Summary
[Jira key]: [one line]

## Changes
- ...

## Test plan
- [ ] npm run test:all passes
- [ ] Manual/Browser MCP form check

## Jira
https://hyniva.atlassian.net/browse/[KEY]
```

## Jira comment templates

**PR opened:**
```
PR ready: [PR URL]
Tests: all passing locally
```

**Deploy done:**
```
Deployed to S3.
URL: [WebsiteURL from CFN outputs]
All acceptance criteria verified.
```

## If change is a form field

Also follow [add-form-field](../add-form-field/SKILL.md).

## Examples

See [examples.md](examples.md).
