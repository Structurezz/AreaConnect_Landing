// Landing-site visitor beacon → API /api/hit (admin "Visitor insights").
// Sends a pageview on every route change, a heartbeat while the tab is
// visible (time on page, scroll depth, settled title) and visitor events
// (CTA clicks, get-started, demo bookings, contact form, …).
// Every failure is swallowed — the beacon must never affect the visitor.
//
// SSR-safe: the prerender imports this module in Node, so every window /
// document / navigator / storage access is guarded.
//
// Opting out: visiting any page with ?ac_internal=1 marks this browser as
// internal (team / admin) and stops all tracking from it; ?ac_internal=0
// turns tracking back on. Local dev builds never send anything.

/* eslint-disable no-undef */
const API_URL = typeof __ANALYTICS_API_URL__ !== 'undefined'
  ? __ANALYTICS_API_URL__
  : (import.meta.env.VITE_API_URL || '');
const GA_ID = typeof __GA_MEASUREMENT_ID__ !== 'undefined' ? __GA_MEASUREMENT_ID__ : '';
/* eslint-enable no-undef */
const API_BASE = API_URL ? `${API_URL.replace(/\/$/, '')}/hit` : '';

const VISITOR_KEY = 'ac_vid';
const SESSION_KEY = 'ac_sid';
const SESSION_LAST_KEY = 'ac_slast';
const SESSION_SEQ_KEY = 'ac_sseq';
const OPTOUT_KEY = 'ac_analytics_optout';
const SESSION_TTL_MS = 30 * 60 * 1000;

const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';

const memory = {};
const store = {
  get(k) { try { return window.localStorage.getItem(k); } catch { return memory[k] ?? null; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch { memory[k] = v; } },
  del(k) { try { window.localStorage.removeItem(k); } catch { delete memory[k]; } },
};

// The landing URL's query string at load (utm tags, click ids, opt-out flag).
const landingParams = (() => {
  try { return new URLSearchParams(isBrowser ? window.location.search : ''); } catch { return new URLSearchParams(); }
})();

if (isBrowser) {
  const flag = landingParams.get('ac_internal');
  if (flag === '1') store.set(OPTOUT_KEY, '1');
  else if (flag === '0') store.del(OPTOUT_KEY);
}

const enabled = (() => {
  if (!isBrowser || !API_BASE || import.meta.env.DEV) return false;
  try {
    if (/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(window.location.hostname)) return false;
    if (navigator.webdriver) return false; // headless browsers / automation
  } catch { return false; }
  return true;
})();

const allowed = () => enabled && store.get(OPTOUT_KEY) !== '1';

function uuid() {
  try { return crypto.randomUUID(); } catch { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`; }
}

let isNewVisitor = false;
function getVisitorId() {
  let vid = store.get(VISITOR_KEY);
  if (!vid) { vid = uuid(); store.set(VISITOR_KEY, vid); isNewVisitor = true; }
  return vid;
}

// A session ends after 30 minutes without a pageview, heartbeat or event.
function getSession() {
  const now = Date.now();
  const last = Number(store.get(SESSION_LAST_KEY) || 0);
  let sid = store.get(SESSION_KEY);
  let fresh = false;
  if (!sid || !last || now - last > SESSION_TTL_MS) {
    sid = uuid();
    store.set(SESSION_KEY, sid);
    store.set(SESSION_SEQ_KEY, '0');
    fresh = true;
  }
  store.set(SESSION_LAST_KEY, String(now));
  return { sessionId: sid, fresh };
}

function post(endpoint, body) {
  if (!allowed()) return;
  const url = `${API_BASE}${endpoint}`;
  const payload = JSON.stringify(body);
  // sendBeacon survives page unload. The blob must be text/plain so the
  // request stays CORS-simple (no preflight).
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([payload], { type: 'text/plain;charset=UTF-8' }))) return;
  } catch { /* fall through */ }
  try {
    fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: payload, keepalive: true, credentials: 'omit',
    }).catch(() => {});
  } catch { /* ignore */ }
}

// The source of this page load. Ad networks and some apps strip
// document.referrer, so fall back to click ids in the URL.
function inferReferrer() {
  const real = (isBrowser && document.referrer) || '';
  if (real) return real;
  const p = landingParams;
  if (p.has('gclid') || p.has('gbraid') || p.has('wbraid')) return 'google.com (ads)';
  if (p.has('msclkid')) return 'bing.com (ads)';
  if (p.has('fbclid')) return 'https://facebook.com/';
  if (p.has('ttclid')) return 'https://tiktok.com/';
  if (p.has('li_fat_id')) return 'https://linkedin.com/';
  return '';
}
const pageLoadReferrer = isBrowser ? inferReferrer() : '';

function utmTags() {
  const p = landingParams;
  const utm = {
    source: p.get('utm_source') || '',
    medium: p.get('utm_medium') || '',
    campaign: p.get('utm_campaign') || '',
    term: p.get('utm_term') || '',
    content: p.get('utm_content') || '',
  };
  return Object.values(utm).some(Boolean) ? utm : undefined;
}

// Load timing of the real page load (only meaningful for the first page).
function loadTiming() {
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    if (!nav) return {};
    const end = nav.loadEventEnd || nav.domContentLoadedEventEnd;
    return {
      loadMs: end > 0 ? Math.round(end) : undefined,
      ttfbMs: nav.responseStart > 0 ? Math.round(nav.responseStart) : undefined,
    };
  } catch { return {}; }
}

const timezone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } };

let currentPageviewId = '';
let firstPageOfLoad = true;

export function trackPageview(path) {
  if (!allowed()) return;
  try {
    const { sessionId, fresh } = getSession();
    const visitorId = getVisitorId();
    const seq = Number(store.get(SESSION_SEQ_KEY) || 0) + 1;
    store.set(SESSION_SEQ_KEY, String(seq));
    currentPageviewId = uuid();

    // Only the first page of a load (or of a new session) carries the
    // external referrer; later SPA navigations are internal.
    const first = firstPageOfLoad;
    const attribute = first || fresh;
    firstPageOfLoad = false;
    const conn = navigator.connection;

    const body = {
      visitorId,
      sessionId,
      pageviewId: currentPageviewId,
      seq,
      isNewVisitor: isNewVisitor && seq === 1,
      path,
      title: document.title || '',
      referrer: attribute ? pageLoadReferrer : '',
      utm: attribute ? utmTags() : undefined,
      screenW: window.screen?.width,
      screenH: window.screen?.height,
      viewportW: window.innerWidth,
      viewportH: window.innerHeight,
      dpr: window.devicePixelRatio,
      lang: navigator.language || '',
      tz: timezone(),
      net: conn?.effectiveType || '',
    };

    // The first page's load timing isn't final until the load event; don't
    // wait more than a few seconds for it though.
    if (first && document.readyState !== 'complete') {
      let sent = false;
      const send = () => {
        if (sent) return;
        sent = true;
        post('/view', { ...body, title: document.title || body.title, ...loadTiming() });
      };
      window.addEventListener('load', () => setTimeout(send, 0), { once: true });
      window.setTimeout(send, 4000);
      return;
    }
    post('/view', first ? { ...body, ...loadTiming() } : body);
  } catch { /* ignore */ }
}

function scrollPct() {
  try {
    const el = document.documentElement;
    const max = el.scrollHeight - window.innerHeight;
    if (max <= 0) return 100;
    return Math.round(Math.min(1, (window.scrollY || el.scrollTop) / max) * 100);
  } catch { return 0; }
}

let deepestScroll = 0;
export function noteScroll() { deepestScroll = Math.max(deepestScroll, scrollPct()); }
export function resetScroll() { deepestScroll = 0; }

export function trackHeartbeat(dwellMs) {
  if (!currentPageviewId || !allowed()) return;
  try {
    getSession(); // keeps the session alive while someone is reading
    noteScroll();
    post('/ping', {
      pageviewId: currentPageviewId,
      dwellMs: Math.round(dwellMs),
      scrollPct: deepestScroll,
      title: document.title || '',
    });
  } catch { /* ignore */ }
}

/**
 * Records a visitor action. Names the API accepts:
 *   cta_click, get_started_start, get_started_submit, demo_booked,
 *   contact_submit, pricing_plan_click, blog_read, app_store_click,
 *   whatsapp_click, email_click, phone_click, outbound_click,
 *   newsletter_subscribe, search
 * props: { label, target, value, ref }
 */
export function track(name, props = {}) {
  if (!allowed()) return;
  try {
    const { sessionId } = getSession();
    post('/event', {
      visitorId: getVisitorId(),
      sessionId,
      name,
      path: window.location.pathname + window.location.search,
      tz: timezone(),
      label: props.label != null ? String(props.label).slice(0, 200) : undefined,
      target: props.target != null ? String(props.target).slice(0, 300) : undefined,
      value: props.value,
      ref: props.ref != null ? String(props.ref).slice(0, 64) : undefined,
    });
  } catch { /* ignore */ }
}

// ── Click tracking ──────────────────────────────────────────────────────
// One delegated listener classifies link clicks, so CTAs anywhere on the
// site are counted without wiring each button:
//   [data-track="event"] (+ data-track-label)  → that event, exactly
//   App Store / Google Play links              → app_store_click
//   wa.me / WhatsApp links                     → whatsapp_click
//   mailto: / tel:                             → email_click / phone_click
//   /get-started, /contact#book-demo, our apps
//   (manager.area-connector.com …)             → cta_click (label = button text)
//   any other external site                    → outbound_click
const OWN_HOST_RE = /(^|\.)(area-connector\.com|areaconnect\.pro)$/;
const GET_STARTED_RE = /^\/get-started\/?$/;

const textOf = (el) => (el.getAttribute('aria-label') || el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);

function classifyClick(e) {
  try {
    const el = e.target?.closest?.('a[href], button, [data-track]');
    if (!el) return;
    const explicit = el.closest('[data-track]');
    if (explicit) {
      track(explicit.getAttribute('data-track'), {
        label: explicit.getAttribute('data-track-label') || textOf(explicit),
        target: explicit.getAttribute('href') || undefined,
      });
      return;
    }
    if (el.tagName !== 'A') return;
    const href = el.getAttribute('href') || '';
    if (/^mailto:/i.test(href)) return track('email_click', { label: href.slice(7).split('?')[0], target: href });
    if (/^tel:/i.test(href)) return track('phone_click', { label: href.slice(4), target: href });
    let url;
    try { url = new URL(href, window.location.href); } catch { return; }
    const host = url.hostname.replace(/^www\./, '');
    if (/(^|\.)apps\.apple\.com$|(^|\.)testflight\.apple\.com$/.test(host)) return track('app_store_click', { label: `App Store · ${textOf(el)}`, target: url.href });
    if (/(^|\.)play\.google\.com$/.test(host)) return track('app_store_click', { label: `Google Play · ${textOf(el)}`, target: url.href });
    if (/(^|\.)(wa\.me|whatsapp\.com)$/.test(host)) return track('whatsapp_click', { label: textOf(el) || host, target: url.href });
    const sameSite = url.host === window.location.host;
    if (sameSite) {
      // Get-started links and "Book a demo" (/contact#book-demo); the plain
      // Contact nav link is navigation, not a CTA.
      const isDemo = /^\/contact\/?$/.test(url.pathname) && url.hash === '#book-demo';
      if (isDemo || GET_STARTED_RE.test(url.pathname)) track('cta_click', { label: textOf(el) || (isDemo ? 'Book a demo' : 'Get started'), target: url.pathname + url.search + url.hash });
      return;
    }
    if (OWN_HOST_RE.test(host)) return track('cta_click', { label: textOf(el) || host, target: url.href });
    if (/^https?:$/.test(url.protocol)) track('outbound_click', { label: host, target: url.href });
  } catch { /* ignore */ }
}

let clicksInstalled = false;
export function installClickTracking() {
  if (!isBrowser || clicksInstalled) return;
  clicksInstalled = true;
  document.addEventListener('click', classifyClick, { capture: true, passive: true });
}

// GA4 page_view (the gtag snippet is injected by vite.config.js when
// VITE_GA_MEASUREMENT_ID is set).
export function gaPageview(path) {
  if (!GA_ID || !isBrowser || import.meta.env.DEV) return;
  const g = window.gtag;
  if (typeof g === 'function') g('config', GA_ID, { page_path: path, anonymize_ip: true });
}
