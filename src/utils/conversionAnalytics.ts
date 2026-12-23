// =============================================================================
// Site-wide conversion events — privacy-safe ONLY.
//
// Same discipline as `consultationAnalytics.ts`, applied to conversions outside
// a consultation: contact, quote, vendor and developer enquiries, plus the
// requirement / estimate flows. Consultation booking and completion use the
// separate consultation allowlist.
//
// The signature is the whole safety argument: a caller can pass an event name
// from a closed list and, at most, one enum-valued property. There is no
// parameter that a name, an email address, a phone number, a reference code, a
// requirement description or a document could be passed through, by accident or
// otherwise.
// =============================================================================

import { logEvent } from '@/utils/analytics';

export const CONVERSION_EVENTS = [
  'contact_submitted',
  'quote_cta_clicked',
  'whatsapp_click',
  'requirement_submitted',
  'human_review_requested',
  'project_analysis_completed',
  'generate_lead',
  'quote_request',
  'vendor_enquiry',
  'hire_developer_enquiry',
  'contact_form_submit',
] as const;

export type ConversionEvent = (typeof CONVERSION_EVENTS)[number];

/** The only property values that may accompany a conversion. */
export const CONVERSION_KINDS = ['ai', 'demo', 'idea', 'document', 'requirement', 'review'] as const;

export type ConversionKind = (typeof CONVERSION_KINDS)[number];

/** Report one conversion. Unknown names and unknown kinds are dropped. */
export function trackConversion(event: ConversionEvent, kind?: ConversionKind): void {
  if (!(CONVERSION_EVENTS as readonly string[]).includes(event)) return;
  const safeKind = kind && (CONVERSION_KINDS as readonly string[]).includes(kind) ? kind : undefined;
  try {
    logEvent({ category: 'Conversion', action: event, ...(safeKind ? { label: safeKind } : {}) });
  } catch {
    // A conversion is already recorded in the database; analytics may not break it.
  }
}
