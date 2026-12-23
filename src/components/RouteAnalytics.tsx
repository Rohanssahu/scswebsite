import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { initializeAnalytics, logPageView } from '@/utils/analytics';
import { trackAcquisition } from '@/utils/acquisitionAnalytics';
import { captureLeadAttribution } from '@/utils/leadAttribution';

/**
 * One GA4 page view per real route navigation, and never more than one.
 *
 * The consented tag is configured with `send_page_view: false`, so this
 * component is the single source of page views. Initialize before reporting:
 * on a returning consented visit the route effect can run before the consent
 * component's effect, and otherwise the first page view would be dropped.
 *
 * Duplication is prevented on the two axes it actually happens:
 *
 *   - a re-render or a StrictMode double-effect repeats the same path, so the
 *     last reported path is held in a ref and an identical one is ignored;
 *   - a hash or query change is not a navigation, so the effect keys on
 *     `pathname` alone and an in-page anchor reports nothing.
 *
 * Since the AI-visibility work it also asks `trackAcquisition` to report where
 * the session came from. That is one extra *event*, not a second page view, and
 * it fires at most once per session — see `utils/acquisitionAnalytics.ts` for
 * why that distinction matters and what the numbers can and cannot show.
 *
 * One owner action backs this up: GA4 Admin → Data Streams → Enhanced
 * measurement → Page views → "Page changes based on browser history events"
 * must be OFF, or the tag will add a second page view of its own on each
 * client-side navigation. See docs/PRODUCTION-LAUNCH.md.
 */
const RouteAnalytics = () => {
  const { pathname } = useLocation();
  const lastReported = useRef<string | null>(null);

  useEffect(() => {
    if (lastReported.current === pathname) return;
    const first = lastReported.current === null;
    lastReported.current = pathname;
    initializeAnalytics();
    logPageView(pathname);
    captureLeadAttribution(pathname);
    // After the page view, so the session's first hit is still the page view.
    if (first) trackAcquisition(pathname);
  }, [pathname]);

  return null;
};

export default RouteAnalytics;
