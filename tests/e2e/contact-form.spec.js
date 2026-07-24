import { test, expect } from '@playwright/test';

test('contact form submits successfully', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Name').fill('Demo User');
  await page.getByLabel('Email').fill('demo@example.com');
  await page.getByLabel('Phone').fill('555-0100');
  await page.getByLabel('Message').fill('Testing the onboarding contact form.');
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByRole('status')).toBeVisible();
  await expect(page.getByRole('status')).toContainText('submitted successfully');
});

test('shows validation errors for empty submit', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.locator('#name-error')).not.toBeEmpty();
  await expect(page.locator('#email-error')).not.toBeEmpty();
  await expect(page.locator('#message-error')).not.toBeEmpty();
});
