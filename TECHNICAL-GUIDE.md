# Technical guide — Cursor SDLC demo

Simple explanation of **what happens technically** when you run this demo or change the website (e.g. add a form field).

---

## What this is

A **static website** (HTML/CSS/JS) in GitHub, tested automatically, deployed to **AWS S3** via **GitHub Actions**. Cursor Agent connects to **Jira** (requirements), **Figma** (design), **GitHub** (code/PR), and **Browser MCP** (live UI test).

**Repo:** [mhhnr/cursor-demo](https://github.com/mhhnr/cursor-demo)  
**Jira:** [ASTRA-724](https://hyniva.atlassian.net/browse/ASTRA-724)  
**Figma:** [Team Portal design](https://www.figma.com/design/wBfU8eBxzKyF6tmPe60jzS/Team-Portal---Contact-Form?node-id=1-3)

---

## Architecture (one picture)

```mermaid
flowchart LR
  Jira[Jira ticket] --> Cursor[Cursor Agent]
  Figma[Figma design] --> Cursor
  Cursor --> Code[site/ + tests/]
  Code --> GH[GitHub push/PR]
  GH --> CI[GitHub Actions]
  CI --> AWS[S3 + CloudFormation]
  Cursor --> JiraDone[Jira updated]
  AWS --> Live[Live website URL]
  Live --> Browser[Browser MCP verify]
```

**In plain English:** Jira says *what* to build. Figma shows *how it should look*. Cursor writes code and tests. GitHub runs tests and deploys to AWS. Jira gets updated with the result.

---

## Repo layout — what each folder does

| Path | Purpose |
|------|---------|
| `site/` | The actual website users see |
| `site/index.html` | Page structure + form fields |
| `site/js/validation.js` | Validation rules (pure JS, unit-tested) |
| `site/js/app.js` | Wires form submit → validation → success message |
| `site/css/styles.css` | Layout and colors (matches Figma tokens) |
| `tests/unit/` | Vitest — fast logic tests |
| `tests/e2e/` | Playwright — browser clicks the real form |
| `infra/template.yaml` | CloudFormation — creates S3 bucket + Amplify app |
| `.github/workflows/ci.yml` | Runs tests on every PR |
| `.github/workflows/deploy.yml` | Tests → deploy stack → upload `site/` to S3 |

---

## End-to-end flow (demo or any change)

### Step 1 — Requirements (Jira)

You paste a ticket (e.g. **ASTRA-724**) into Cursor.

**Technically:** Agent calls **Jira MCP** → `getJiraIssue` → reads summary, description, acceptance criteria.

**Example acceptance criteria:**
- Form has Name, Email, Message
- Submit shows success message
- Tests pass
- Site deploys to AWS

---

### Step 2 — Design (Figma)

Agent pulls design context from Figma so code matches layout.

**Technically:** **Figma MCP** → `get_design_context` with `fileKey` + `nodeId` from the Figma URL.

**Example:** Frame shows 960px card, blue submit button, three fields → Agent uses similar spacing/colors in `styles.css`.

---

### Step 3 — Implement (code)

Agent edits files under `site/` (and tests if behavior changed).

**Example — add a Phone field:**

1. **`site/index.html`** — add `<input id="phone" name="phone" type="tel">`
2. **`site/js/validation.js`** — add phone rules to `validateContactForm()`
3. **`site/js/app.js`** — usually no change (reads `form.phone.value` automatically)
4. **`tests/unit/validation.test.js`** — test valid/invalid phone
5. **`tests/e2e/contact-form.spec.js`** — Playwright fills phone and submits

**Rule:** Every behavior change needs a **unit test** + **E2E test** update.

---

### Step 4 — Test locally

```bash
npm run test        # Vitest — validation logic
npm run test:e2e    # Playwright — real browser form submit
npm run test:all    # Both (same as CI)
npm run serve       # Preview at http://localhost:8080
```

**Technically:**
- **Vitest** imports `validation.js` directly — no browser needed
- **Playwright** starts a local server, opens Chromium, fills labels, clicks Submit, checks `#success-message`

**Browser MCP (in Cursor):** Agent opens the same URL, fills fields via accessibility refs — good for live demo without writing new test code first.

---

### Step 5 — Git push + PR (GitHub)

```bash
git checkout -b feature/add-phone
git add site/ tests/
git commit -m "Add phone field to contact form"
git push -u origin feature/add-phone
```

**Technically:** **GitHub MCP** can create the PR. **CI workflow** runs `npm run test:all` on the PR.

**Jira MCP:** Comment on ticket with PR link, move status to **In Review**.

---

### Step 6 — Deploy (GitHub Actions → AWS)

When PR merges to `main`, **deploy.yml** runs:

1. `npm ci` + `npm run test:all` — block deploy if tests fail
2. `aws cloudformation deploy` — ensure S3 bucket + Amplify app exist
3. `aws s3 sync site/ s3://BUCKET --delete` — upload static files
4. Print **WebsiteURL** from stack outputs

**Technically:**
- AWS credentials come from GitHub Secrets (`AWS_ACCESS_KEY_ID`, etc.)
- CloudFormation stack name: `cursor-demo`
- S3 bucket name: `cursor-demo-{account-id}`

**Jira MCP:** Move ticket to **Done**, comment with live S3 website URL.

---

## MCP connections — what each one does

| MCP | Technical role | Example call |
|-----|----------------|--------------|
| **Jira (Atlassian)** | Read/update tickets | `getJiraIssue`, `updateJiraIssue`, `addCommentToJiraIssue` |
| **Figma** | Design → code reference | `get_design_context`, `get_screenshot` |
| **GitHub** | Repo, PR, CI status | `create_pull_request`, `get_pull_request_status` |
| **AWS Documentation** | CFN/Amplify/S3 patterns | `search_documentation` |
| **Browser** | Live UI test in IDE | `browser_navigate`, `browser_fill`, `browser_click` |

---

## Concrete example: “Add optional Phone field”

| Phase | What happens |
|-------|----------------|
| **Input** | Jira: “Add optional phone field to contact form” |
| **Read** | Agent loads ASTRA-724 + Figma frame |
| **Code** | `index.html` + `validation.js` + CSS |
| **Unit test** | `expect(validateContactForm({..., phone: '123'})).valid` |
| **E2E test** | `page.getByLabel('Phone').fill('555-0100')` |
| **Verify** | `npm run test:all` → green |
| **Ship** | PR → merge → S3 sync → live URL |
| **Close** | Jira comment: “Done — https://…” |

---

## Validation flow (how the form works today)

```
User clicks Submit
       ↓
app.js reads form values
       ↓
validateContactForm({ name, email, message })
       ↓
   valid? ──no──→ show errors under each field
       │
      yes
       ↓
show success message, reset form
```

Validation lives in **`validation.js`** so Vitest can test it without a browser.

---

## CI/CD flow (what GitHub runs)

```
Push to main
    ↓
deploy.yml
    ↓
npm run test:all  ──fail──→ stop (no deploy)
    ↓ pass
CloudFormation deploy (infra/template.yaml)
    ↓
aws s3 sync site/ → bucket
    ↓
Website live on S3 URL
```

PRs only run **ci.yml** (tests). Deploy happens on **merge to main**.

---

## How to start work in Cursor

**Option A — paste Jira ticket:**
```
Implement ASTRA-724. Use Figma design. Update tests. Open PR.
```

**Option B — invoke project skill:**
```
Use the jira-website-change skill for ASTRA-724
```

**Option C — add a field:**
```
Use add-form-field skill: add optional Phone field per Jira comment on ASTRA-724
```

See [AGENTS.md](./AGENTS.md) for the full agent stack.

---

## Key links

| Resource | URL |
|----------|-----|
| Prerequisites checklist | [PREREQUISITES.md](./PREREQUISITES.md) |
| Agent skills & rules | [AGENTS.md](./AGENTS.md) |
| Presenter slides | Open `sdlc-demo-presenter.canvas.tsx` in Cursor |
