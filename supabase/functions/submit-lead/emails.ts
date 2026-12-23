import { CONTACT_EMAIL, enquiryPrefix, validatedReplyTo } from '../_shared/contact.ts';
import type { ValidatedLead, ValidatedRequirement, ValidatedReview } from './validation.ts';

type ResendEmail = { from: string; to: [string]; subject: string; reply_to: string; text: string };

/** Keep visitor-provided values safe for an email body and bounded in logs. */
const clean = (value: string | null | undefined): string => (value ?? '').replace(/[\r\n]+/g, ' ').trim();

function leadLabel(lead: ValidatedLead): string {
  if (lead.source === '/vendor-partnership') return 'Vendor partnership enquiry';
  if (lead.source === '/hire-developers' || lead.source === '/hire-react-native-developers') {
    return 'Developer hiring enquiry';
  }
  if (lead.source === '/software-outsourcing') return 'Software outsourcing enquiry';
  if (lead.service?.startsWith('Job application')) return 'Job application';
  return ({
    contact: 'Contact form',
    consultation: 'Schedule call',
    project_requirement: 'Project estimate',
    human_review: 'Human review request',
  } as Record<string, string>)[lead.lead_type] ?? 'Website lead';
}

/** Recipient is fixed in shared public configuration, never supplied by a visitor. */
export function buildAdminLeadEmail(
  lead: ValidatedLead,
  requirement: ValidatedRequirement | null,
  review: ValidatedReview | null,
  referenceCode: string,
  fromAddress: string,
): ResendEmail {
  const recipient = CONTACT_EMAIL;
  const attribution = lead.metadata.attribution as Record<string, string> | undefined;
  const lines = [
    `New ${leadLabel(lead)} — ${referenceCode}`,
    '',
    `Name: ${clean(lead.name)}`,
    `Email: ${clean(lead.email)}`,
    ...(lead.phone ? [`Phone / WhatsApp: ${clean(lead.phone)}`] : []),
    ...(lead.company ? [`Company: ${clean(lead.company)}`] : []),
    ...(lead.country ? [`Country: ${clean(lead.country)}`] : []),
    ...(lead.service ? [`Service: ${clean(lead.service)}`] : []),
    ...(lead.project_mode ? [`Project mode: ${clean(lead.project_mode)}`] : []),
    ...(lead.budget_range ? [`Budget: ${clean(lead.budget_range)}`] : []),
    ...(lead.timeline ? [`Timeline: ${clean(lead.timeline)}`] : []),
    ...(lead.preferred_contact_method ? [`Preferred contact: ${clean(lead.preferred_contact_method)}`] : []),
    ...(lead.source ? [`Submitted from: ${clean(lead.source)}`] : []),
    ...(attribution?.landing_path ? [`Landing page: ${clean(attribution.landing_path)}`] : []),
    ...(attribution?.referrer_host ? [`Referrer: ${clean(attribution.referrer_host)}`] : []),
    ...(attribution?.utm_source ? [`UTM source: ${clean(attribution.utm_source)}`] : []),
    ...(attribution?.utm_medium ? [`UTM medium: ${clean(attribution.utm_medium)}`] : []),
    ...(attribution?.utm_campaign ? [`UTM campaign: ${clean(attribution.utm_campaign)}`] : []),
    ...(attribution?.utm_content ? [`UTM content: ${clean(attribution.utm_content)}`] : []),
    ...(attribution?.utm_term ? [`UTM term: ${clean(attribution.utm_term)}`] : []),
    '',
    ...(lead.project_summary ? ['Message:', clean(lead.project_summary), ''] : []),
    ...(requirement?.requirement_summary ? ['Requirement summary:', clean(requirement.requirement_summary), ''] : []),
    ...(review?.visitor_message ? ['Review request:', clean(review.visitor_message), ''] : []),
    'This lead is also stored securely in the SCS admin dashboard.',
  ];
  return {
    from: fromAddress,
    to: [recipient],
    reply_to: validatedReplyTo(lead.email),
    subject: `${enquiryPrefix(lead.source ?? '', lead.service ?? '', lead.lead_type)} ${leadLabel(lead)} — ${referenceCode}`,
    text: lines.join('\n'),
  };
}
