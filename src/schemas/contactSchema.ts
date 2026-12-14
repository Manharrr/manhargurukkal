import { z } from 'zod';

export const CONTACT_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 80,
  emailMax: 120,
  subjectMin: 4,
  subjectMax: 120,
  messageMin: 20,
  messageMax: 2000,
} as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.fullNameMin, `Full name must be at least ${CONTACT_LIMITS.fullNameMin} characters.`)
    .max(CONTACT_LIMITS.fullNameMax, `Full name must not exceed ${CONTACT_LIMITS.fullNameMax} characters.`),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(CONTACT_LIMITS.emailMax, `Email address must not exceed ${CONTACT_LIMITS.emailMax} characters.`)
    .email('Please enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subjectMin, `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`)
    .max(CONTACT_LIMITS.subjectMax, `Subject must not exceed ${CONTACT_LIMITS.subjectMax} characters.`),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`)
    .max(CONTACT_LIMITS.messageMax, `Message must not exceed ${CONTACT_LIMITS.messageMax} characters.`),
  website: z.string().max(0, 'Spam verification failed.').optional().default(''),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(input: ContactFormValues): {
  success: boolean;
  data?: ContactFormValues;
  errors: ContactFieldErrors;
} {
  const result = contactFormSchema.safeParse(input);
  if (result.success) {
    return { success: true, data: result.data, errors: {} };
  }

  const errors: ContactFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ContactFormValues | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return { success: false, errors };
}
