import { describe, expect, it } from 'vitest';
import { CONTACT_LIMITS, validateContactForm } from '../schemas/contactSchema';

describe('validateContactForm', () => {
  it('accepts a valid contact submission', () => {
    const result = validateContactForm({
      fullName: 'Aarav Menon',
      email: 'aarav@example.com',
      subject: 'Backend engineering role',
      message: 'We would like to discuss a full-stack Python and React opportunity.',
      website: '',
    });

    expect(result.success).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.data?.fullName).toBe('Aarav Menon');
  });

  it('rejects empty and short fields with clear field-level messages', () => {
    const result = validateContactForm({
      fullName: 'A',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Too short',
      website: '',
    });

    expect(result.success).toBe(false);
    expect(result.errors.fullName).toContain(`${CONTACT_LIMITS.fullNameMin}`);
    expect(result.errors.email).toBe('Please enter a valid email address.');
    expect(result.errors.subject).toContain(`${CONTACT_LIMITS.subjectMin}`);
    expect(result.errors.message).toContain(`${CONTACT_LIMITS.messageMin}`);
  });

  it('rejects messages exceeding maximum character limit', () => {
    const result = validateContactForm({
      fullName: 'Valid Name',
      email: 'valid@example.com',
      subject: 'Valid subject',
      message: 'x'.repeat(CONTACT_LIMITS.messageMax + 1),
      website: '',
    });

    expect(result.success).toBe(false);
    expect(result.errors.message).toContain(`${CONTACT_LIMITS.messageMax}`);
  });

  it('flags honeypot spam submissions', () => {
    const result = validateContactForm({
      fullName: 'Bot User',
      email: 'bot@example.com',
      subject: 'Spam offer',
      message: 'This is a long enough spam message to pass length checks.',
      website: 'https://spam.example.com',
    });

    expect(result.success).toBe(false);
    expect(result.errors.website).toBe('Spam verification failed.');
  });
});
