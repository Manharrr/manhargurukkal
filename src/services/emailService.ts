import emailjs from '@emailjs/browser';
import { PERSONAL_PROFILE } from '../data/profile';
import type { ContactFormValues } from '../schemas/contactSchema';

const COOLDOWN_MS = 45_000;
const LAST_SENT_KEY = 'portfolio_contact_last_sent_ts';
const LAST_HASH_KEY = 'portfolio_contact_last_payload_hash';

export interface EmailConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export class ContactDeliveryError extends Error {
  public readonly code: 'NOT_CONFIGURED' | 'RATE_LIMITED' | 'DUPLICATE' | 'SPAM_BLOCKED' | 'PROVIDER_FAILED';

  constructor(
    message: string,
    code: 'NOT_CONFIGURED' | 'RATE_LIMITED' | 'DUPLICATE' | 'SPAM_BLOCKED' | 'PROVIDER_FAILED',
  ) {
    super(message);
    this.name = 'ContactDeliveryError';
    this.code = code;
  }
}

export function getEmailConfig(): EmailConfig {
  return {
    serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '').trim(),
    templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '').trim(),
    publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '').trim(),
  };
}

export function isEmailConfigValid(config: EmailConfig): boolean {
  const placeholders = new Set([
    '',
    'your_emailjs_service_id',
    'your_emailjs_template_id',
    'your_emailjs_public_key',
  ]);
  return (
    !placeholders.has(config.serviceId) &&
    !placeholders.has(config.templateId) &&
    !placeholders.has(config.publicKey)
  );
}

function buildPayloadHash(values: ContactFormValues): string {
  return `${values.email.toLowerCase()}::${values.subject.toLowerCase()}::${values.message}`;
}

export function buildFormattedEmailParams(values: ContactFormValues, timestamp = new Date()) {
  const submittedAt = timestamp.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }) + ' IST';

  const formattedSubject = `New Portfolio Enquiry — ${values.subject}`;
  const emailBody = [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Subject: ${values.subject}`,
    `Message:\n${values.message}`,
    `\nSubmitted: ${submittedAt} (${timestamp.toISOString()})`,
  ].join('\n');

  return {
    to_email: PERSONAL_PROFILE.email,
    from_name: values.fullName,
    from_email: values.email,
    reply_to: values.email,
    name: values.fullName,
    email: values.email,
    subject: formattedSubject,
    raw_subject: values.subject,
    message: values.message,
    submitted_at: submittedAt,
    email_body: emailBody,
  };
}

export async function sendContactEmail(
  values: ContactFormValues,
  configOverride?: EmailConfig,
): Promise<{ submittedAt: string }> {
  if (values.website && values.website.trim().length > 0) {
    throw new ContactDeliveryError('Submission rejected by spam protection.', 'SPAM_BLOCKED');
  }

  const now = Date.now();
  const lastSentRaw = window.sessionStorage.getItem(LAST_SENT_KEY);
  if (lastSentRaw) {
    const elapsed = now - Number(lastSentRaw);
    if (!Number.isNaN(elapsed) && elapsed < COOLDOWN_MS) {
      const waitSeconds = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      throw new ContactDeliveryError(
        `Please wait ${waitSeconds} seconds before sending another message.`,
        'RATE_LIMITED',
      );
    }
  }

  const payloadHash = buildPayloadHash(values);
  if (window.sessionStorage.getItem(LAST_HASH_KEY) === payloadHash) {
    throw new ContactDeliveryError(
      'This exact message was already sent during this session.',
      'DUPLICATE',
    );
  }

  const config = configOverride ?? getEmailConfig();
  if (!isEmailConfigValid(config)) {
    throw new ContactDeliveryError(
      'Contact delivery is not configured yet. Please use the direct email link below while EmailJS credentials are being configured.',
      'NOT_CONFIGURED',
    );
  }

  const params = buildFormattedEmailParams(values);
  try {
    const response = await emailjs.send(config.serviceId, config.templateId, params, {
      publicKey: config.publicKey,
    });

    if (response.status !== 200) {
      throw new ContactDeliveryError(
        'Email provider did not confirm delivery. Please try again or email directly.',
        'PROVIDER_FAILED',
      );
    }

    window.sessionStorage.setItem(LAST_SENT_KEY, String(now));
    window.sessionStorage.setItem(LAST_HASH_KEY, payloadHash);
    return { submittedAt: params.submitted_at };
  } catch (err) {
    if (err instanceof ContactDeliveryError) {
      throw err;
    }
    throw new ContactDeliveryError(
      'Unable to deliver your message right now. Your input has been preserved — please retry or use the direct email link.',
      'PROVIDER_FAILED',
    );
  }
}
