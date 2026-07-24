# Demo prerequisites

All items below are set up for the Cursor SDLC demo.

## Jira

| Item | Value |
|------|-------|
| **Ticket** | [ASTRA-724](https://hyniva.atlassian.net/browse/ASTRA-724) |
| **Summary** | Build Team Portal contact form (Cursor SDLC demo) |
| **Status** | Ready |

## Figma

| Item | Value |
|------|-------|
| **File** | [Team Portal - Contact Form](https://www.figma.com/design/wBfU8eBxzKyF6tmPe60jzS/Team-Portal---Contact-Form?node-id=1-3) |
| **Frame** | Team Portal (Name, Email, Message, Submit) |

## GitHub

| Item | Value |
|------|-------|
| **Repo** | [mhhnr/cursor-demo](https://github.com/mhhnr/cursor-demo) |
| **CI workflow** | `.github/workflows/ci.yml` — tests on PR + push |
| **Deploy workflow** | `.github/workflows/deploy.yml` — test → CFN → S3 sync |

## AWS

| Item | Value |
|------|-------|
| **Stack** | `cursor-demo` (CloudFormation) |
| **Resources** | S3 static website + Amplify app shell |
| **Deploy** | GitHub Actions on push to `main` |
| **Secrets required** | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION` |

## Tests

```bash
npm install
npm run test        # Vitest unit tests
npm run test:e2e    # Playwright form E2E
npm run test:all    # Both
npm run serve       # Local preview at http://localhost:8080
```

## Demo flow

1. Paste Jira ticket **ASTRA-724** into Cursor Agent
2. Agent reads Figma design + ticket acceptance criteria
3. Agent implements change, updates tests, opens PR
4. GitHub Actions runs tests → deploys to S3
5. Jira MCP updates ticket to Done with live URL

## Documentation

| Doc | Purpose |
|-----|---------|
| [TECHNICAL-GUIDE.md](./TECHNICAL-GUIDE.md) | How the demo works technically (flow, examples) |
| [AGENTS.md](./AGENTS.md) | Cursor skills + MCP agent stack |
