import { describe, expect, it } from 'vitest';
import { validateContactForm } from '../../site/js/validation.js';

describe('validateContactForm', () => {
  it('accepts valid input', () => {
    const result = validateContactForm({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Need access to onboarding docs',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('requires all fields', () => {
    const result = validateContactForm({ name: '', email: '', message: '' });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeTruthy();
    expect(result.errors.email).toBeTruthy();
    expect(result.errors.message).toBeTruthy();
  });

  it('rejects invalid email', () => {
    const result = validateContactForm({
      name: 'Jane',
      email: 'not-an-email',
      message: 'Valid message here',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.email).toMatch(/valid email/i);
  });

  it('requires message length', () => {
    const result = validateContactForm({
      name: 'Jane',
      email: 'jane@example.com',
      message: 'short',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.message).toMatch(/10 characters/i);
  });
});
