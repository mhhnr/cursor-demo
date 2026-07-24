# Examples — jira-website-change

## Example 1: Implement initial ticket

**User:** `Implement ASTRA-724`

**Agent steps:**
1. `getJiraIssue` → acceptance criteria list
2. `get_design_context` → Figma Team Portal frame
3. Verify `site/` matches criteria (or build missing pieces)
4. `npm run test:all`
5. If already on main and complete → comment on Jira only

---

## Example 2: Ticket asks for new field

**User:** `ASTRA-725: Add optional Phone field to contact form`

**Agent steps:**
1. Read ticket + Figma
2. Follow `add-form-field` skill
3. PR with updated tests
4. Jira → In Review with PR link

---

## Example 3: Styling only

**User:** `Match submit button color to Figma blue`

**Agent steps:**
1. Figma MCP → read button fill color
2. Update `site/css/styles.css` only
3. Browser MCP screenshot to compare
4. No unit test change unless validation affected

---

## Example 4: Post-merge verification

**User:** `Verify deploy for ASTRA-724`

**Agent steps:**
1. GitHub MCP → check latest workflow run on main
2. Read CFN output WebsiteURL or run `aws cloudformation describe-stacks --stack-name cursor-demo`
3. Browser MCP → open URL, submit form
4. Jira MCP → comment with URL, transition to Done
