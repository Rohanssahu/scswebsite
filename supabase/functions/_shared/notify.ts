import { CONTACT_EMAIL, validatedReplyTo } from './contact.ts';

export interface EnquiryNotification {
  replyTo: string;
  subject: string;
  text: string;
}

export function notificationPayload(input: EnquiryNotification, from: string) {
  return {
    from,
    to: [CONTACT_EMAIL],
    reply_to: validatedReplyTo(input.replyTo),
    subject: input.subject.replace(/[\r\n]+/g, ' ').slice(0, 200),
    text: input.text,
  };
}

/** Call only after storing the enquiry. Safe errors can be persisted for follow-up. */
export async function deliverNotification(
  input: EnquiryNotification,
  config: { apiKey?: string; from: string },
  transport: typeof fetch = fetch,
): Promise<{ status: 'sent' | 'failed'; last_error: string | null }> {
  if (!config.apiKey) return { status: 'failed', last_error: 'resend_not_configured' };
  try {
    const response = await transport('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(notificationPayload(input, config.from)),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok
      ? { status: 'sent', last_error: null }
      : { status: 'failed', last_error: `resend_http_${response.status}` };
  } catch {
    return { status: 'failed', last_error: 'resend_delivery_failed' };
  }
}
