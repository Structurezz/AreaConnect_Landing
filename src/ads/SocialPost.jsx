import { CheckCircle2, ArrowRight, MessageCircle, Snowflake, Sparkles, Clock, BookOpen } from 'lucide-react';
import { Brand, Device } from './Ad';

// Social posts for Facebook / Instagram, drawn from a spec the API sends
// (ads.html?social=<base64url JSON>). The API renders these in Chrome to a
// 1080×1350 image or a Reel video; the admin Social page shows them live in
// an iframe while the design is edited. Phones are the real landing mockups.
//
// spec: {
//   kind: 'phone' | 'tip' | 'fun' | 'pricing' | 'article',
//   size: 'feed' (720×900) | 'story' (720×1280) | 'square' (720×720),
//   theme: 'light' | 'dark' | 'bold', accent: '#hex', bg?: '#hex' (custom background),
//   layout: 'split' | 'center' (phone and tip posts),
//   tag, head: [line1, line2], sub, points: [], phone: [kind, id], cta, url,
//   greeting?, festive?,
//   fun:     { funKind, label, question, options: [a, b], nudge }
//   tip:     { category }   (+ head / points / phone)
//   pricing: { plans: [{ name, monthly, members }], annualSave }
//   article: { title, excerpt, cover, category, minutes }
// }

export const SIZES = { feed: [720, 900], story: [720, 1280], square: [720, 720] };

const fade = (d) => ({ animation: `fadeInUp .8s cubic-bezier(.22,1,.36,1) ${d}s both` });
const naira = (n) => `₦${Number(n).toLocaleString('en-NG')}`;

// Light text on dark backgrounds and the reverse, for custom colours.
function isDark(hex = '#ffffff') {
  const h = hex.replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.padEnd(6, '0');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.55;
}

function palette(spec) {
  const accent = spec.accent || '#10b981';
  const on = isDark(accent) ? '#ffffff' : '#0f172a'; // text on an accent fill
  if (spec.bg) {
    const dark = isDark(spec.bg);
    return { accent, on, dark, background: `linear-gradient(160deg, ${spec.bg} 0%, ${spec.bg} 55%, ${accent}${dark ? '55' : '30'} 100%)`, hl: dark && isDark(accent) && accent.toLowerCase() === spec.bg.toLowerCase() ? '#ffffff' : accent };
  }
  if (spec.theme === 'dark') return { accent, on, dark: true, background: `linear-gradient(160deg, #020617 0%, #0f172a 55%, ${accent}40 100%)`, hl: accent };
  if (spec.theme === 'bold') return { accent, on, dark: isDark(accent), background: `linear-gradient(150deg, ${accent} 0%, ${accent}dd 45%, #020617 130%)`, hl: isDark(accent) ? '#ffffff' : '#0f172a', bold: true };
  return { accent, on, dark: false, background: `linear-gradient(160deg, #ffffff 0%, #f8fafc 45%, ${accent}24 100%)`, hl: isDark(accent) ? accent : '#0f172a' };
}

function Festive({ p }) {
  const flakes = [[60, 120, 18], [640, 80, 26], [590, 300, 14], [40, 520, 22], [680, 610, 16], [320, 40, 12]];
  return flakes.map(([x, y, s], i) => (
    <Snowflake key={i} size={s} className="absolute" style={{ left: x, top: y, color: p.dark ? '#ffffff' : p.accent, opacity: p.dark ? 0.35 : 0.3 }} />
  ));
}

// Background, header (logo + tag) and footer (CTA + site) shared by every post.
function Frame({ spec, p, children, footer = true }) {
  const [w, h] = SIZES[spec.size] || SIZES.feed;
  return (
    <div id="ad" className="relative overflow-hidden font-sans" style={{ width: w, height: h, background: p.background }}>
      {!p.bold && <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full blur-3xl" style={{ background: `${p.accent}2b` }} />}
      {!p.bold && <div className="absolute -bottom-48 -left-40 w-[480px] h-[480px] rounded-full blur-3xl" style={{ background: '#10b98122' }} />}
      {p.bold && <div className="absolute -bottom-56 -right-40 w-[560px] h-[560px] rounded-full blur-3xl bg-white/10" />}
      {spec.festive && <Festive p={p} />}

      <div className="absolute top-0 inset-x-0 px-12 pt-11 flex items-center justify-between z-10" style={fade(0)}>
        <Brand dark={p.dark} mono={p.bold} />
        <span className="flex items-center gap-2">
          {spec.greeting && (
            <span className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold inline-flex items-center gap-1.5 ${p.dark ? 'bg-white/10 text-white' : 'bg-white text-slate-800 shadow-sm'}`}>
              <Sparkles size={14} style={{ color: p.bold ? '#fff' : p.accent }} />{spec.greeting}
            </span>
          )}
          {spec.tag && <span className="rounded-full px-4 py-1.5 text-[14px] font-semibold" style={p.bold ? { background: '#ffffff', color: '#0f172a' } : { background: p.accent, color: p.on }}>{spec.tag}</span>}
        </span>
      </div>

      {children}

      {footer && (
        <div className="absolute bottom-0 inset-x-0 px-12 pb-11 flex items-center justify-between z-10" style={fade(1.1)}>
          <span className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[17px] font-semibold ${p.bold ? 'bg-white' : p.dark ? 'text-white' : 'bg-slate-900 text-white'}`}
            style={p.bold ? { color: '#0f172a' } : p.dark ? { background: p.accent, color: p.on } : undefined}>
            {spec.cta || 'Start your free trial'} <ArrowRight size={18} />
          </span>
          <span className={`text-[18px] font-bold ${p.dark ? 'text-white/80' : 'text-slate-700'}`}>{spec.url || 'area-connector.com'}</span>
        </div>
      )}
    </div>
  );
}

function Headline({ spec, p, size = 44, center = false, delay = 0.15 }) {
  const [a, b] = spec.head || [];
  // Long headlines step down so they stay within three or four lines.
  const len = `${a || ''} ${b || ''}`.length;
  if (!center) size = len > 58 ? Math.min(size, 32) : len > 44 ? Math.min(size, 36) : len > 34 ? Math.min(size, 40) : size;
  return (
    <h1 className={`leading-[1.05] font-black tracking-tight ${p.dark ? 'text-white' : 'text-slate-900'} ${center ? 'text-center' : ''}`} style={{ fontSize: size, ...fade(delay) }}>
      {a}{b && <><br /><span style={{ color: p.hl }}>{b}</span></>}
    </h1>
  );
}

function Points({ spec, p, size = 17, numbered = false }) {
  return (
    <ul className="space-y-3.5">
      {(spec.points || []).map((t, i) => (
        <li key={t + i} className={`flex items-center gap-3 font-semibold ${p.dark ? 'text-white/90' : 'text-slate-800'}`} style={{ fontSize: size, ...fade(0.55 + i * 0.15) }}>
          {numbered
            ? <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[15px] font-black" style={p.bold ? { background: '#fff', color: '#0f172a' } : { background: p.accent, color: p.on }}>{i + 1}</span>
            : <CheckCircle2 size={size + 5} style={{ color: p.bold ? '#fff' : p.accent }} className="flex-shrink-0" />}
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function PhoneSlot({ spec, scale = 1, style }) {
  if (!spec.phone) return null;
  const desktop = spec.phone[0] === 'desktop';
  return (
    <div style={{ width: desktop ? 620 : 300, transform: `scale(${scale})`, transformOrigin: 'top center', ...style }}>
      <div style={{ animation: 'fadeInUp 1s cubic-bezier(.22,1,.36,1) .1s both' }}><Device phone={spec.phone} /></div>
    </div>
  );
}

// ── Phone (and tip) posts ───────────────────────────────────────────
function PhonePost({ spec, p, numbered = false }) {
  const story = spec.size === 'story';
  const square = spec.size === 'square';
  const center = spec.layout === 'center' || story;
  const eyebrow = spec.eyebrow && (
    <div className="text-[14px] font-bold uppercase tracking-[0.18em] mb-3" style={{ color: p.bold ? '#ffffffcc' : p.accent, ...fade(0.05) }}>{spec.eyebrow}</div>
  );

  if (center) {
    const top = story ? 150 : 132;
    const phoneTop = story ? 520 : square ? 360 : 432;
    return (
      <Frame spec={spec} p={p} footer={story}>
        <div className="absolute inset-x-0 px-10 text-center" style={{ top }}>
          {eyebrow}
          <Headline spec={spec} p={p} size={story ? 52 : (spec.head?.[0]?.length || 0) > 18 ? 36 : 46} center />
          {spec.sub && <p className={`mt-4 ${story ? 'text-[21px]' : 'text-[18px]'} ${p.dark ? 'text-white/75' : 'text-slate-600'}`} style={fade(0.35)}>{spec.sub}</p>}
          {story && !!spec.points?.length && (
            <div className="mt-6 flex flex-wrap justify-center gap-2" style={fade(0.55)}>
              {spec.points.map((t) => <span key={t} className={`rounded-full px-4 py-2 text-[15px] font-semibold ${p.dark ? 'bg-white/10 text-white' : 'bg-white text-slate-800 shadow-sm'}`}>{t}</span>)}
            </div>
          )}
          {!story && (
            <div className={`mt-4 inline-flex items-center gap-2 text-[15px] font-semibold ${p.dark ? 'text-white/85' : 'text-slate-800'}`} style={fade(0.55)}>
              <span className="rounded-full px-4 py-1.5" style={p.bold ? { background: '#fff', color: '#0f172a' } : p.dark ? { background: p.accent, color: p.on } : { background: '#0f172a', color: '#fff' }}>{spec.cta || 'Start your free trial'}</span> {spec.url || 'area-connector.com'}
            </div>
          )}
        </div>
        <div className="absolute inset-x-0 flex justify-center" style={{ top: phoneTop }}>
          <PhoneSlot spec={spec} scale={story ? 1.12 : square ? 0.9 : 1} />
        </div>
      </Frame>
    );
  }

  // Split: copy on the left, phone on the right.
  return (
    <Frame spec={spec} p={p}>
      <div className="absolute left-12 w-[330px]" style={{ top: square ? 130 : 150 }}>
        {eyebrow}
        <Headline spec={spec} p={p} size={square ? 38 : 44} />
        {spec.sub && <p className={`mt-5 ${square ? 'text-[16px]' : 'text-[18px]'} leading-relaxed ${p.dark ? 'text-white/75' : 'text-slate-600'}`} style={fade(0.35)}>{spec.sub}</p>}
        <div className={square ? 'mt-5' : 'mt-7'}><Points spec={spec} p={p} size={square ? 15 : 17} numbered={numbered} /></div>
      </div>
      <div className="absolute right-10" style={{ top: square ? 110 : 118 }}>
        <PhoneSlot spec={spec} scale={square ? 0.78 : 1} />
      </div>
    </Frame>
  );
}

// ── Fun ─────────────────────────────────────────────────────────────
function FunPost({ spec, p }) {
  const f = spec.fun || {};
  const two = f.funKind === 'thisorthat' && f.options?.length === 2;
  const story = spec.size === 'story';
  const card = p.dark ? 'bg-white/[0.07] border-white/15' : 'bg-white/80 border-slate-200 shadow-xl shadow-slate-900/5';
  return (
    <Frame spec={spec} p={p} footer>
      <div className="absolute inset-x-12" style={{ top: story ? 190 : 150 }}>
        <div className="text-[15px] font-bold uppercase tracking-[0.2em] text-center" style={{ color: p.bold ? '#ffffffcc' : p.accent, ...fade(0.05) }}>{f.label || 'Question of the day'}</div>
        <div className={`relative mt-5 rounded-[36px] border backdrop-blur px-10 ${two ? 'py-10' : story ? 'py-24' : 'py-16'} ${card}`} style={fade(0.15)}>
          <span className="absolute -top-7 left-8 text-[110px] leading-none font-black" style={{ color: p.bold ? '#ffffff55' : `${p.accent}55` }}>“</span>
          <p className={`text-center font-black tracking-tight leading-[1.12] ${p.dark ? 'text-white' : 'text-slate-900'}`} style={{ fontSize: (f.question || '').length > 80 ? 34 : two ? 40 : 44 }}>{f.question}</p>
        </div>
        {two && (
          <div className="relative mt-8 grid grid-cols-2 gap-6" style={fade(0.45)}>
            {f.options.map((o, i) => (
              <div key={o} className="rounded-[30px] flex items-center justify-center text-center px-6 font-black text-[30px] leading-tight"
                style={{ height: story ? 300 : 220, background: i ? (p.dark ? '#ffffff14' : '#ffffff') : (p.bold ? '#ffffff' : p.accent), color: i ? (p.dark ? '#fff' : '#0f172a') : (p.bold ? '#0f172a' : p.on), border: i ? `2px solid ${p.dark ? '#ffffff33' : p.accent + '55'}` : 'none' }}>
                {o}
              </div>
            ))}
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full flex items-center justify-center text-[24px] font-black shadow-xl"
              style={p.bold ? { background: '#020617', color: '#fff' } : { background: '#0f172a', color: '#fff' }}>VS</span>
          </div>
        )}
        <div className={`mt-8 flex items-center justify-center gap-2.5 text-[20px] font-semibold ${p.dark ? 'text-white/85' : 'text-slate-700'}`} style={fade(0.7)}>
          <MessageCircle size={22} style={{ color: p.bold ? '#fff' : p.accent }} /> {f.nudge || 'Tell us in the comments'}
        </div>
      </div>
    </Frame>
  );
}

// ── Pricing ─────────────────────────────────────────────────────────
function PricingPost({ spec, p }) {
  const plans = spec.pricing?.plans || [];
  const card = p.dark ? 'bg-white/[0.07] border-white/15' : 'bg-white border-slate-200 shadow-lg shadow-slate-900/5';
  return (
    <Frame spec={spec} p={p}>
      <div className="absolute inset-x-12" style={{ top: 140 }}>
        <div className="text-[14px] font-bold uppercase tracking-[0.18em] mb-3" style={{ color: p.bold ? '#ffffffcc' : p.accent, ...fade(0.05) }}>{spec.eyebrow || 'Simple pricing in naira'}</div>
        <Headline spec={spec} p={p} size={42} />
        <div className="mt-8 space-y-4">
          {plans.map((pl, i) => (
            <div key={pl.name} className={`rounded-[24px] border px-7 py-5 flex items-center justify-between ${card}`} style={fade(0.35 + i * 0.15)}>
              <div>
                <div className={`text-[24px] font-extrabold ${p.dark ? 'text-white' : 'text-slate-900'}`}>{pl.name}</div>
                <div className={`text-[15px] ${p.dark ? 'text-white/65' : 'text-slate-500'}`}>{pl.members}</div>
              </div>
              <div className="text-right">
                <div className="text-[34px] font-black tracking-tight" style={{ color: p.bold ? '#fff' : p.accent }}>{naira(pl.monthly)}</div>
                <div className={`text-[13px] ${p.dark ? 'text-white/60' : 'text-slate-500'}`}>per month</div>
              </div>
            </div>
          ))}
        </div>
        <div className={`mt-6 space-y-2 text-[16px] font-semibold ${p.dark ? 'text-white/85' : 'text-slate-700'}`} style={fade(0.9)}>
          <div className="flex items-center gap-2.5"><CheckCircle2 size={20} style={{ color: p.bold ? '#fff' : p.accent }} /> Enterprise &amp; multi-site: custom pricing</div>
          {spec.pricing?.annualSave > 0 && <div className="flex items-center gap-2.5"><CheckCircle2 size={20} style={{ color: p.bold ? '#fff' : p.accent }} /> Pay annually and save {spec.pricing.annualSave}%</div>}
          <div className="flex items-center gap-2.5"><CheckCircle2 size={20} style={{ color: p.bold ? '#fff' : p.accent }} /> 14-day free trial on every plan</div>
        </div>
      </div>
    </Frame>
  );
}

// ── Blog article ────────────────────────────────────────────────────
function ArticlePost({ spec, p }) {
  const a = spec.article || {};
  const [, h] = SIZES[spec.size] || SIZES.feed;
  const coverH = Math.round(h * 0.5);
  return (
    <Frame spec={{ ...spec, cta: spec.cta || 'Read the full guide' }} p={p}>
      {a.cover && (
        <div className="absolute inset-x-0 top-0" style={{ height: coverH }}>
          <img src={a.cover} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(2,6,23,.55) 0%, rgba(2,6,23,0) 35%, ${p.dark ? '#020617' : '#ffffff'} 100%)` }} />
        </div>
      )}
      <div className="absolute inset-x-12" style={{ top: a.cover ? coverH - 40 : 170 }}>
        <div className="flex items-center gap-3 text-[14px] font-bold uppercase tracking-[0.16em]" style={{ color: p.bold ? '#ffffffcc' : p.accent, ...fade(0.1) }}>
          <BookOpen size={16} /> {a.category || 'Guide'} <span className="opacity-50">·</span> <Clock size={15} /> {a.minutes || 6} min read
        </div>
        <h1 className={`mt-4 font-black tracking-tight leading-[1.08] ${p.dark ? 'text-white' : 'text-slate-900'}`} style={{ fontSize: (a.title || '').length > 70 ? 34 : 40, ...fade(0.2) }}>{a.title}</h1>
        {a.excerpt && <p className={`mt-4 text-[18px] leading-relaxed ${p.dark ? 'text-white/70' : 'text-slate-600'}`} style={fade(0.4)}>{a.excerpt}</p>}
      </div>
    </Frame>
  );
}

export default function SocialPost({ spec }) {
  const p = palette(spec);
  if (spec.kind === 'fun') return <FunPost spec={spec} p={p} />;
  if (spec.kind === 'pricing') return <PricingPost spec={spec} p={p} />;
  if (spec.kind === 'article') return <ArticlePost spec={spec} p={p} />;
  return <PhonePost spec={spec} p={p} numbered={spec.kind === 'tip' || spec.numbered} />;
}

// ads.html?social=<base64url JSON>
export function decodeSpec(raw) {
  const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}
