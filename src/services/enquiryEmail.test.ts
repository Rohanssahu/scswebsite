import { beforeEach, expect, it, vi } from 'vitest';
import emailjs from 'emailjs-com';
import { sendEnquiryEmail } from './enquiryEmail';
import { CONTACT_EMAIL } from '../../supabase/functions/_shared/contact';
vi.mock('emailjs-com', () => ({ default: { send: vi.fn().mockResolvedValue({ status: 200 }) } }));
beforeEach(() => vi.clearAllMocks());
it('fixes recipient, Reply-To and careers subject after caller fields', async () => {
  await sendEnquiryEmail({ email: ' jane@example.com ', to_email: 'wrong@example.com', reply_to: 'wrong@example.com' }, '/ApplicationForm');
  expect(emailjs.send).toHaveBeenCalledWith(expect.any(String), expect.any(String), expect.objectContaining({ to_email: CONTACT_EMAIL, reply_to: 'jane@example.com', subject: '[Careers] SCS Softwares website enquiry' }), expect.any(String));
});
it('does not send with an invalid submitter email', async () => {
  await expect(sendEnquiryEmail({ email: 'invalid' }, '/contact')).rejects.toThrow();
  expect(emailjs.send).not.toHaveBeenCalled();
});
it('propagates delivery failures so forms retain inputs and show failure', async () => {
  vi.mocked(emailjs.send).mockRejectedValueOnce(new Error('offline'));
  await expect(sendEnquiryEmail({ email: 'jane@example.com' }, '/contact')).rejects.toThrow('offline');
});
