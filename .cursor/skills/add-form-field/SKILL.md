---
name: add-form-field
description: >-
  Adds or updates a contact form field on the Team Portal static site. Updates
  HTML, validation.js, Vitest unit tests, and Playwright E2E tests. Use when the
  user asks to add, remove, or change a form field (phone, company, subject, etc.)
  or when a Jira ticket mentions a new input on the contact form.
---

# Add or update a form field

## Checklist

Copy and track:

```
- [ ] Read Jira acceptance criteria for the field
- [ ] Check Figma frame for label/placeholder/layout
- [ ] Update site/index.html
- [ ] Update site/js/validation.js
- [ ] Update tests/unit/validation.test.js
- [ ] Update tests/e2e/contact-form.spec.js
- [ ] npm run test:all
- [ ] Browser MCP: fill new field and submit
```

## 1. HTML (`site/index.html`)

Add inside `#contact-form`, matching existing `.field` pattern:

```html
<div class="field">
  <label for="phone">Phone</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="555-0100" />
  <p class="error" id="phone-error" role="alert"></p>
</div>
```

- Required field → add `required` attribute
- Optional field → omit `required`, skip required check in validation

## 2. Validation (`site/js/validation.js`)

Add parameter to `validateContactForm({ name, email, message, phone })`.

**Required field example:**
```javascript
if (!phone || !phone.trim()) {
  errors.phone = 'Phone is required';
}
```

**Optional field with format check:**
```javascript
if (phone && phone.trim() && !/^\+?[\d\s\-()]{7,}$/.test(phone.trim())) {
  errors.phone = 'Enter a valid phone number';
}
```

Return shape unchanged: `{ valid, errors }`.

## 3. App.js (`site/js/app.js`)

Update `showErrors` field list if new field added:

```javascript
['name', 'email', 'message', 'phone'].forEach((field) => {
```

Update `validateContactForm` call to pass new value from `form.phone.value`.

## 4. Unit tests (`tests/unit/validation.test.js`)

Add cases for:
- Valid submission with new field
- Missing required new field
- Invalid format (if applicable)
- Optional field empty (should still pass)

## 5. E2E tests (`tests/e2e/contact-form.spec.js`)

In success test:
```javascript
await page.getByLabel('Phone').fill('555-0100');
```

Add dedicated test if validation rules are complex.

## 6. Verify

```bash
npm run test:all
npm run serve   # optional manual check
```

Browser MCP: navigate to localhost:8080, fill all fields including new one, submit, assert success.

## Remove a field

Reverse the steps: delete HTML block, remove from validation + app.js field list, delete/update tests.

## Figma

If Figma lacks the new field, **Jira ticket wins** — implement from ticket text, note gap in Jira comment.
