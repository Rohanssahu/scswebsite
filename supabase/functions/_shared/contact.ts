/** Public configuration shared by the website and deployed Edge Functions. No secrets. */
export const CONTACT_EMAIL = 'ScsSoftwaressales@gmail.com';

export function enquiryPrefix(source = '', service = '', action = 'contact'): string {
  const context = `${source} ${service}`.toLowerCase();
  if (/application|career|job application/.test(context)) return '[Careers]';
  if (/vendor/.test(context)) return '[Vendor Partnership]';
  if (/investor|financial-overview/.test(context)) return '[Investor Enquiry]';
  if (/support|maintenance/.test(context)) return '[Support]';
  if (/hire|hiring|staff-augmentation|dedicated-development-team/.test(context)) return '[Developer Hiring]';
  if (/outsourcing|white-label/.test(context)) return '[Software Outsourcing]';
  if (/collaboration/.test(context)) return '[Business Collaboration]';
  if (/quote|quotation/.test(context)) return '[Quotation Request]';
  if (action === 'consultation' || /schedule|consultation/.test(context)) return '[Consultation]';
  return '[Project Lead]';
}

/** Reject header injection and invalid addresses, including in legacy form paths. */
export function validatedReplyTo(email: string): string {
  const value = email.trim();
  if (/[\r\n]/.test(email) || value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    throw new Error('Please enter a valid email address.');
  }
  return value;
}
