import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { PERSONAL_PROFILE } from '../../data/profile';
import {
  CONTACT_LIMITS,
  validateContactForm,
  type ContactFieldErrors,
  type ContactFormValues,
} from '../../schemas/contactSchema';
import { ContactDeliveryError, sendContactEmail } from '../../services/emailService';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { ContactInfoCard } from './ContactInfoCard';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
    timestamp?: string;
  } | null>(null);

  const handleFieldChange =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
      if (statusMessage) setStatusMessage(null);
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setStatusMessage(null);
    const validation = validateContactForm(values);
    if (!validation.success || !validation.data) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const result = await sendContactEmail(validation.data);
      setValues(INITIAL_VALUES);
      setStatusMessage({
        type: 'success',
        text: 'Your message has been delivered successfully. I will get back to you shortly.',
        timestamp: result.submittedAt,
      });
    } catch (error) {
      const errorMessage =
        error instanceof ContactDeliveryError
          ? error.message
          : 'Failed to send your message. Your entered details have been preserved—please try again or email directly.';
      setStatusMessage({ type: 'error', text: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fallbackMailtoHref = `mailto:${PERSONAL_PROFILE.email}?subject=${encodeURIComponent(
    values.subject ? `Portfolio Enquiry — ${values.subject}` : 'Portfolio Enquiry',
  )}&body=${encodeURIComponent(
    values.message ? `Name: ${values.fullName}\nEmail: ${values.email}\n\n${values.message}` : '',
  )}`;

  return (
    <section id="contact" className="bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            index="07"
            label="Contact"
            title="Start a conversation."
            subtitle="Open to full-stack engineering roles, technical collaboration, and architectural discussions across Python, Django, React, Next.js, and AI systems."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <ContactInfoCard />
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-7 space-y-5"
              >
                <div className="absolute left-0 top-0 h-0 w-0 overflow-hidden opacity-0 pointer-events-none" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="h-0 w-0 border-0 p-0"
                    value={values.website}
                    onChange={handleFieldChange('website')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-fullName" className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                      Full Name <span className="text-[var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={CONTACT_LIMITS.fullNameMax}
                      autoComplete="name"
                      value={values.fullName}
                      onChange={handleFieldChange('fullName')}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'error-fullName' : undefined}
                      placeholder="Your full name"
                      className="w-full min-h-[44px] rounded-md border border-[var(--border-strong)] bg-[var(--bg-main)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-ink)] focus:outline-none"
                    />
                    {fieldErrors.fullName ? <p id="error-fullName" className="mt-1.5 text-xs text-[var(--danger)]">{fieldErrors.fullName}</p> : null}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                      Email Address <span className="text-[var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={CONTACT_LIMITS.emailMax}
                      autoComplete="email"
                      value={values.email}
                      onChange={handleFieldChange('email')}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                      placeholder="you@company.com"
                      className="w-full min-h-[44px] rounded-md border border-[var(--border-strong)] bg-[var(--bg-main)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-ink)] focus:outline-none"
                    />
                    {fieldErrors.email ? <p id="error-email" className="mt-1.5 text-xs text-[var(--danger)]">{fieldErrors.email}</p> : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                    Subject <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={CONTACT_LIMITS.subjectMax}
                    value={values.subject}
                    onChange={handleFieldChange('subject')}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? 'error-subject' : undefined}
                    placeholder="Role opportunity, project inquiry, or collaboration"
                    className="w-full min-h-[44px] rounded-md border border-[var(--border-strong)] bg-[var(--bg-main)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-ink)] focus:outline-none"
                  />
                  {fieldErrors.subject ? <p id="error-subject" className="mt-1.5 text-xs text-[var(--danger)]">{fieldErrors.subject}</p> : null}
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <label htmlFor="contact-message" className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                      Message <span className="text-[var(--accent-ink)]">*</span>
                    </label>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)] tabular-nums">
                      {values.message.trim().length}/{CONTACT_LIMITS.messageMax}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={CONTACT_LIMITS.messageMax}
                    value={values.message}
                    onChange={handleFieldChange('message')}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                    placeholder="Share details about the role, project scope, or timeline..."
                    className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-main)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-ink)] focus:outline-none resize-y"
                  />
                  {fieldErrors.message ? <p id="error-message" className="mt-1.5 text-xs text-[var(--danger)]">{fieldErrors.message}</p> : null}
                </div>

                {statusMessage ? (
                  <div
                    role="status"
                    aria-live={statusMessage.type === 'error' ? 'assertive' : 'polite'}
                    className={`rounded-md border p-3.5 text-sm flex items-start gap-2.5 ${
                      statusMessage.type === 'success'
                        ? 'border-[var(--success)] bg-[var(--success-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--text-primary)]'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" aria-hidden="true" />
                    )}
                    <div className="space-y-1">
                      <p>{statusMessage.text}</p>
                      {statusMessage.timestamp ? <p className="font-mono-tech text-xs text-[var(--text-secondary)]">Timestamp: {statusMessage.timestamp}</p> : null}
                      {statusMessage.type === 'error' ? (
                        <p className="text-xs text-[var(--text-secondary)]">
                          Alternative:{' '}
                          <a href={fallbackMailtoHref} className="underline underline-offset-4 text-[var(--text-primary)] hover:text-[var(--accent-ink)]">
                            Open pre-filled email in your mail client
                          </a>
                          .
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">Delivered to {PERSONAL_PROFILE.email}</p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 transition-opacity"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
