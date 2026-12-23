/**
 * First-touch campaign context for a lead. Values are deliberately coarse and
 * bounded: keep a landing path, referring hostname and allowlisted UTM tokens,
 * never a full referrer URL, query string or contact detail.
 */

export interface LeadAttribution {
  landingPath: string;
  referrerHost?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
}

const STORAGE_KEY = 'scs-lead-attribution-v1';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

function safeUtm(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 120 || trimmed.includes('@')) return undefined;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length >= 7) return undefined;
  const normalized = trimmed.replace(/\s+/g, '-');
  return /^[a-z\d._-]+$/i.test(normalized) ? normalized : undefined;
}

function safeLandingPath(pathname: string): string {
  const path = pathname.split(/[?#]/, 1)[0] || '/';
  return path.length <= 180 && /^\/[a-z\d/_-]*$/i.test(path) ? path : '/';
}

function referrerHostname(referrer: string): string | undefined {
  try {
    const url = new URL(referrer);
    if (url.origin === window.location.origin || url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
    return url.hostname.slice(0, 253).toLowerCase();
  } catch {
    return undefined;
  }
}

function currentAttribution(pathname: string): LeadAttribution {
  const params = new URLSearchParams(window.location.search);
  const values = UTM_KEYS.map((key) => safeUtm(params.get(key)));
  const [utmSource, utmMedium, utmCampaign, utmContent, utmTerm] = values;
  const host = referrerHostname(document.referrer);
  return {
    landingPath: safeLandingPath(pathname),
    ...(host ? { referrerHost: host } : {}),
    ...(utmSource ? { utmSource } : {}),
    ...(utmMedium ? { utmMedium } : {}),
    ...(utmCampaign ? { utmCampaign } : {}),
    ...(utmContent ? { utmContent } : {}),
    ...(utmTerm ? { utmTerm } : {}),
  };
}

/** Save the first public landing context once per tab session. */
export function captureLeadAttribution(pathname: string): LeadAttribution | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as LeadAttribution;
    const attribution = currentAttribution(pathname);
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
    return attribution;
  } catch {
    return currentAttribution(pathname);
  }
}
