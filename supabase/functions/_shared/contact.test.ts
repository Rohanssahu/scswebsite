import { describe, expect, it, vi } from 'vitest';
import { CONTACT_EMAIL, enquiryPrefix, validatedReplyTo } from './contact';
import { deliverNotification, notificationPayload } from './notify';
import { buildAdminLeadEmail } from '../submit-lead/emails';
import { validateSubmission } from '../submit-lead/validation';

describe('central enquiry routing', () => {
  it.each([
    ['/contact', '', '[Project Lead]'],
    ['/vendor-partnership', '', '[Vendor Partnership]'],
    ['/hire-react-native-developers', '', '[Developer Hiring]'],
    ['/software-outsourcing', '', '[Software Outsourcing]'],
    ['/ApplicationForm', '', '[Careers]'],
    ['/contact', 'Job application — Developer', '[Careers]'],
    ['/investor-relations', '', '[Investor Enquiry]'],
    ['/support', '', '[Support]'],
    ['/schedule-call', '', '[Consultation]'],
    ['/contact?intent=quote', '', '[Quotation Request]'],
    ['/contact', 'Business collaboration', '[Business Collaboration]'],
  ])('routes %s / %s to one inbox with %s', (source, service, prefix) => {
    expect(enquiryPrefix(source, service)).toBe(prefix);
    const parsed = validateSubmission({
      action: 'contact', turnstileToken: 'tok-1234567890', scs_hp_check: '', consent: true,
      lead: { name: 'Jane Doe', email: 'Jane@Example.com', service: service || 'Web development', company: 'Example Ltd', country: 'India', budget_range: '$1000–5000', project_summary: 'A website enquiry with enough detail.' },
      context: { route: source, language: 'en', engagementType: 'Fixed-price project development' },
    });
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) throw new Error('Invalid fixture');
    const email = buildAdminLeadEmail(parsed.data.lead, null, null, 'SCS-ABC23456', 'verified@example.com');
    expect(email.to).toEqual([CONTACT_EMAIL]);
    expect(email.reply_to).toBe('jane@example.com');
    expect(email.subject.startsWith(prefix)).toBe(true);
  });

  it.each(['bad', 'a@b', 'a@example.com\r\nBcc: b@example.com'])('rejects unsafe Reply-To: %s', value => {
    expect(() => validatedReplyTo(value)).toThrow();
  });

  it('ignores caller recipient fields and strips subject line breaks', () => {
    const payload = notificationPayload({ replyTo: ' jane@example.com ', subject: '[Support]\r\nHelp', text: 'Details', to: ['other@example.com'] } as never, 'sender@example.com');
    expect(payload.to).toEqual([CONTACT_EMAIL]);
    expect(payload.reply_to).toBe('jane@example.com');
    expect(payload.subject).toBe('[Support] Help');
  });

  it('reports missing credentials, provider rejection, network failure and success', async () => {
    const input = { replyTo: 'jane@example.com', subject: '[Support]', text: 'Details' };
    const transport = vi.fn();
    expect(await deliverNotification(input, { from: 'sender@example.com' }, transport)).toMatchObject({ status: 'failed', last_error: 'resend_not_configured' });
    expect(transport).not.toHaveBeenCalled();
    transport.mockResolvedValueOnce(new Response('', { status: 503 }));
    expect(await deliverNotification(input, { from: 'sender@example.com', apiKey: 'test-only' }, transport)).toMatchObject({ status: 'failed', last_error: 'resend_http_503' });
    transport.mockRejectedValueOnce(new Error('offline'));
    expect(await deliverNotification(input, { from: 'sender@example.com', apiKey: 'test-only' }, transport)).toMatchObject({ status: 'failed' });
    transport.mockResolvedValueOnce(new Response('{}', { status: 200 }));
    expect(await deliverNotification(input, { from: 'sender@example.com', apiKey: 'test-only' }, transport)).toEqual({ status: 'sent', last_error: null });
  });
});
