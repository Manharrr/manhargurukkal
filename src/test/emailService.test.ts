import { beforeEach, describe, expect, it, vi } from 'vitest';
import emailjs from '@emailjs/browser';
import {
  buildFormattedEmailParams,
  ContactDeliveryError,
  isEmailConfigValid,
  sendContactEmail,
} from '../services/emailService';

vi.mock('@emailjs/browser', () => ({
  default: {
    send: vi.fn(),
  },
}));

const VALID_PAYLOAD = {
  fullName: 'Neha Nair',
  email: 'neha@example.com',
  subject: 'Architecture review',
  message: 'Interested in discussing your multi-tenant SaaS project and availability.',
  website: '',
};

const VALID_CONFIG = {
  serviceId: 'service_test123',
  templateId: 'template_test123',
  publicKey: 'public_key_test123',
};

describe('emailService', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.clearAllMocks();
  });

  it('rejects placeholder configuration values', () => {
    expect(
      isEmailConfigValid({
        serviceId: 'your_emailjs_service_id',
        templateId: 'template_x',
        publicKey: 'pk_x',
      }),
    ).toBe(false);

    expect(isEmailConfigValid(VALID_CONFIG)).toBe(true);
  });

  it('formats subject, recipient, reply-to, and timestamp accurately', () => {
    const fixedDate = new Date('2026-12-14T10:30:00.000Z');
    const params = buildFormattedEmailParams(VALID_PAYLOAD, fixedDate);

    expect(params.to_email).toBe('manhargurukkal2@gmail.com');
    expect(params.reply_to).toBe('neha@example.com');
    expect(params.subject).toBe('New Portfolio Enquiry — Architecture review');
    expect(params.email_body).toContain('Name: Neha Nair');
    expect(params.email_body).toContain('Email: neha@example.com');
    expect(params.email_body).toContain('Subject: Architecture review');
    expect(params.email_body).toContain('Submitted:');
  });

  it('fails cleanly without fake success when provider is unconfigured', async () => {
    await expect(
      sendContactEmail(VALID_PAYLOAD, { serviceId: '', templateId: '', publicKey: '' }),
    ).rejects.toMatchObject({
      code: 'NOT_CONFIGURED',
    });
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it('sends email when configured and prevents immediate duplicate/cooldown submissions', async () => {
    vi.mocked(emailjs.send).mockResolvedValue({ status: 200, text: 'OK' });

    const result = await sendContactEmail(VALID_PAYLOAD, VALID_CONFIG);
    expect(result.submittedAt).toBeTruthy();
    expect(emailjs.send).toHaveBeenCalledTimes(1);

    await expect(sendContactEmail(VALID_PAYLOAD, VALID_CONFIG)).rejects.toBeInstanceOf(
      ContactDeliveryError,
    );
  });

  it('surfaces provider errors rather than faking success', async () => {
    vi.mocked(emailjs.send).mockRejectedValue(new Error('Network failure'));

    await expect(sendContactEmail(VALID_PAYLOAD, VALID_CONFIG)).rejects.toMatchObject({
      code: 'PROVIDER_FAILED',
    });
  });
});
