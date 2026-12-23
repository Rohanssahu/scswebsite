import emailjs from 'emailjs-com';
import { CONTACT_EMAIL, enquiryPrefix, validatedReplyTo } from '../../supabase/functions/_shared/contact';

/** Dashboard To must be locked to CONTACT_EMAIL; bind Reply-To={{reply_to}}, Subject={{subject}}. */
export async function sendEnquiryEmail(fields: Record<string, unknown> & { email: string }, source: string) {
  const replyTo = validatedReplyTo(fields.email);
  return emailjs.send('service_fz97kyb', 'template_shbutfo', {
    ...fields,
    email: replyTo,
    to_email: CONTACT_EMAIL,
    reply_to: replyTo,
    subject: `${enquiryPrefix(source, String(fields.service ?? ''))} SCS Softwares website enquiry`,
  }, 'np--atCig3crdyD1t');
}
