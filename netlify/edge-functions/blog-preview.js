// Link previews for blog articles (WhatsApp, Facebook, LinkedIn, X…) always
// show the article's CURRENT header photo, title and summary. The static
// pages bake these in at build time, so a photo changed since (our models
// replacing stock photos) or an article published since the last build
// would preview with the old Pixabay image or none. This reads the live
// article from the API and rewrites the preview tags on the way out.
const API = 'https://areaconnectapi-production.up.railway.app';
const SITE = 'https://area-connector.com';
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default async (request, context) => {
  const res = await context.next();
  const slug = new URL(request.url).pathname.replace(/^\/blog\/?/, '').replace(/\/$/, '');
  if (!slug || slug.includes('/') || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  let a;
  try {
    const r = await fetch(`${API}/api/blog/${encodeURIComponent(slug)}`, { signal: AbortSignal.timeout(3000) });
    if (!r.ok) return res;
    a = await r.json();
    a = a?.article || a?.item || a;
  } catch { return res; }
  if (!a?.title) return res;
  const image = a.cover?.url ? (/^https?:/.test(a.cover.url) ? a.cover.url : `${API}${a.cover.url}`) : `${SITE}/og-image.png`;
  const title = `${a.title} | AreaConnector`;
  const desc = a.seoDescription || a.excerpt || '';
  const url = `${SITE}/blog/${a.slug || slug}`;
  const tags = [
    ['property', 'og:title', title], ['property', 'og:description', desc], ['property', 'og:url', url],
    ['property', 'og:image', image], ['property', 'og:image:alt', title], ['property', 'og:type', 'article'],
    ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', title], ['name', 'twitter:description', desc], ['name', 'twitter:image', image],
    ['name', 'description', desc],
  ];
  let html = await res.text();
  // Drop the build-time versions, then add the live ones.
  for (const [, key] of tags) html = html.replace(new RegExp(`<meta[^>]*(?:property|name)="${key.replace(/:/g, ':')}"[^>]*>\\s*`, 'g'), '');
  html = html.replace(/<meta[^>]*property="og:image:(?:width|height)"[^>]*>\s*/g, '');
  html = html.replace(/<title[^>]*>[^<]*<\/title>/, `<title data-rh="true">${esc(title)}</title>`);
  html = html.replace('</head>', `${tags.map(([k, n, v]) => `<meta data-rh="true" ${k}="${n}" content="${esc(v)}"/>`).join('')}</head>`);
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  return new Response(html, { status: res.status, headers });
};

export const config = { path: '/blog/*' };
