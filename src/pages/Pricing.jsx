import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight, Plus, Zap, Building2, Shield, Star, Users, Factory, LayoutDashboard, Smartphone, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { Eyebrow, HeroBackdrop, Pill, PrimaryButton, SpotlightCard, GlowCTA } from '../components/ui/Modern';
import Seo from '../components/Seo';
import { SECTOR_LINKS, SECTOR_TERMS } from '../lib/sectors';
import { SECTOR_PRICING, PRICE_CHIPS, ANNUAL_FACTOR, naira, yearOf, tierIndexFor, perUnitPrice, schemaOffers } from '../lib/pricing';

/* ─── Plan definitions ────────────────────────────────────────────────── */
// Prices come from src/lib/pricing.js (the one pricing table on the site).
const EST = SECTOR_PRICING.estate.tiers;
const estPrice = (i) => ({
  price: { monthly: naira(EST[i].monthly), annual: naira(EST[i].annual) },
  perMonth: { monthly: naira(EST[i].monthly), annual: naira(EST[i].monthly * ANNUAL_FACTOR) },
});
const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Get your estate online fast.',
    ...estPrice(0),
    annualNote: 'Save ₦48,000 — 2 months free',
    period: '/month',
    residents: 'Up to 50',
    gates: '1 gate',
    support: 'Email support',
    featured: false,
    accent: '#64748B',
    icon: Zap,
    cta: 'Get started',
    ctaTo: '/get-started?plan=starter',
    features: [
      { label: 'Up to 50 residents',                yes: true  },
      { label: 'Visitor management & QR passes',    yes: true  },
      { label: 'Announcements & estate notices',    yes: true  },
      { label: 'Security alerts',                   yes: true  },
      { label: 'Guard mobile app (1 gate)',         yes: true  },
      { label: 'Basic analytics dashboard',         yes: true  },
      { label: 'Email support',                     yes: true  },
      { label: 'Payment collection',                yes: false },
      { label: 'Community chat',                    yes: false },
      { label: 'Resident marketplace',              yes: false },
      { label: 'Polls & voting',                    yes: false },
      { label: 'Events board',                      yes: false },
      { label: 'Resident lounge',                   yes: false },
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'The full platform, most estates need this.',
    ...estPrice(1),
    annualNote: 'Save ₦113,000 — over 2 months free',
    period: '/month',
    residents: 'Up to 200',
    gates: 'Unlimited gates',
    support: 'Email & chat support',
    featured: true,
    accent: '#10B981',
    icon: Building2,
    cta: 'Get started',
    ctaTo: '/get-started?plan=growth',
    features: [
      { label: 'Up to 200 residents',               yes: true  },
      { label: 'Visitor management & QR passes',    yes: true  },
      { label: 'Announcements & estate notices',    yes: true  },
      { label: 'Security alerts',                   yes: true  },
      { label: 'Guard mobile app (unlimited gates)',yes: true  },
      { label: 'Full analytics dashboard',          yes: true  },
      { label: 'Payment collection via Paystack',   yes: true  },
      { label: 'Community chat',                    yes: true  },
      { label: 'Resident marketplace',              yes: true  },
      { label: 'Polls & voting',                    yes: true  },
      { label: 'Events board',                      yes: true  },
      { label: 'Bulk CSV resident import',          yes: true  },
      { label: 'Email & chat support',              yes: true  },
      { label: 'Resident lounge',                   yes: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Larger estates with more community features.',
    ...estPrice(2),
    annualNote: 'Save ₦192,000 — 2.5 months free',
    period: '/month',
    residents: 'Up to 500',
    gates: 'Unlimited gates',
    support: 'Priority email & phone',
    featured: false,
    accent: '#6366F1',
    icon: Star,
    cta: 'Get started',
    ctaTo: '/get-started?plan=premium',
    features: [
      { label: 'Up to 500 residents',               yes: true  },
      { label: 'Visitor management & QR passes',    yes: true  },
      { label: 'Announcements & estate notices',    yes: true  },
      { label: 'Security alerts',                   yes: true  },
      { label: 'Guard mobile app (unlimited gates)',yes: true  },
      { label: 'Full analytics dashboard',          yes: true  },
      { label: 'Payment collection via Paystack',   yes: true  },
      { label: 'Community chat',                    yes: true  },
      { label: 'Resident marketplace',              yes: true  },
      { label: 'Polls & voting',                    yes: true  },
      { label: 'Events board',                      yes: true  },
      { label: 'Resident lounge',                   yes: true  },
      { label: 'Bulk CSV resident import',          yes: true  },
      { label: 'Data export (CSV / PDF)',           yes: true  },
      { label: 'Custom estate profile page',        yes: true  },
      { label: 'Priority email & phone support',    yes: true  },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For gated cities, groups & property firms.',
    price: { monthly: 'Custom', annual: 'Custom' },
    perMonth: { monthly: 'Custom', annual: 'Custom' },
    annualNote: null,
    period: '',
    residents: 'Unlimited',
    gates: 'Unlimited gates',
    support: 'Dedicated account manager',
    featured: false,
    accent: '#0F172A',
    icon: Shield,
    cta: 'Contact sales',
    ctaTo: '/contact#book-demo',
    features: [
      { label: 'Unlimited residents',               yes: true  },
      { label: 'Visitor management & QR passes',    yes: true  },
      { label: 'Announcements & estate notices',    yes: true  },
      { label: 'Security alerts',                   yes: true  },
      { label: 'Guard mobile app (unlimited gates)',yes: true  },
      { label: 'Full analytics dashboard',          yes: true  },
      { label: 'Payment collection via Paystack',   yes: true  },
      { label: 'Community chat',                    yes: true  },
      { label: 'Resident marketplace',              yes: true  },
      { label: 'Polls & voting',                    yes: true  },
      { label: 'Events board',                      yes: true  },
      { label: 'Resident lounge',                   yes: true  },
      { label: 'Multiple estates under one account',yes: true  },
      { label: 'Custom branding & white-labelling', yes: true  },
      { label: 'API access',                        yes: true  },
      { label: 'SLA guarantee',                     yes: true  },
      { label: 'Dedicated account manager',         yes: true  },
      { label: 'Onboarding & data migration',       yes: true  },
    ],
  },
];

// School plans: the estate feature sets at school prices (Starter is free).
const SCHOOL_TAGLINES = [
  'Free for schools — gate, visitors and notices.',
  'Fees, chat and the full community layer.',
  'Everything, for schools of any size.',
];
const SCHOOL_PLANS = SECTOR_PRICING.school.tiers.map((t, i) => ({
  ...PLANS[i],
  tagline: SCHOOL_TAGLINES[i],
  free: t.monthly === 0,
  price: t.monthly ? { monthly: naira(t.monthly), annual: naira(yearOf(t.monthly)) } : { monthly: 'Free', annual: 'Free' },
  perMonth: t.monthly ? { monthly: naira(t.monthly), annual: naira(t.monthly * ANNUAL_FACTOR) } : { monthly: 'Free', annual: 'Free' },
  annualNote: t.monthly ? `Save ${naira(t.monthly * 12 - yearOf(t.monthly))} a year` : null,
  sizeLabel: t.maxSize ? `Up to ${t.maxSize.toLocaleString('en-NG')} students` : 'Any number of students',
  cta: t.monthly ? 'Start free trial' : 'Start free',
}));

// Industrial sites & offices: the top tier, every feature, priced by headcount.
const INDUSTRIAL_TAGLINES = [
  'Plants, depots and offices with under 200 staff.',
  'Larger sites with 200 to 999 staff.',
  'Major sites and HQs with 1,000+ staff.',
];
const INDUSTRIAL_PLANS = SECTOR_PRICING.industrial.tiers.map((t, i) => ({
  ...PLANS[3],
  id: t.key,
  name: t.name,
  tagline: INDUSTRIAL_TAGLINES[i],
  price: { monthly: naira(t.monthly), annual: naira(yearOf(t.monthly)) },
  perMonth: { monthly: naira(t.monthly), annual: naira(t.monthly * ANNUAL_FACTOR) },
  annualNote: `Save ${naira(t.monthly * 12 - yearOf(t.monthly))} a year`,
  sizeLabel: t.note,
  dark: true,
  badge: 'Every feature',
  icon: [Factory, Building2, Shield][i],
  cta: 'Start free trial',
  ctaTo: '/get-started?type=industrial',
}));

const FEATURE_SETS = { premium: PLANS[2].features, enterprise: PLANS[3].features };

// Every sector's offers as schema.org Offers so Google can show pricing in
// rich results. Built from src/lib/pricing.js so the markup never drifts.
const PRICING_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://area-connector.com/#software',
  name: 'AreaConnector',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android, iOS',
  url: 'https://area-connector.com/pricing',
  offers: schemaOffers(),
};

/* ─── Comparison rows ─────────────────────────────────────────────────── */
const COMPARE_ROWS = [
  { label: 'Residents',                   vals: ['50', '200', '500', 'Unlimited'] },
  { label: 'Gates / Guard app',           vals: ['1', '∞', '∞', '∞'] },
  { label: 'Visitor management',          vals: [true, true, true, true] },
  { label: 'Announcements',               vals: [true, true, true, true] },
  { label: 'Security alerts',             vals: [true, true, true, true] },
  { label: 'Guard mobile app',            vals: [true, true, true, true] },
  { label: 'Analytics dashboard',         vals: ['Basic', 'Full', 'Full', 'Full'] },
  { label: 'Payment collection',          vals: [false, true, true, true] },
  { label: 'Community chat',              vals: [false, true, true, true] },
  { label: 'Resident marketplace',        vals: [false, true, true, true] },
  { label: 'Polls & voting',              vals: [false, true, true, true] },
  { label: 'Events board',               vals: [false, true, true, true] },
  { label: 'Resident lounge',             vals: [false, false, true, true] },
  { label: 'Bulk CSV import',             vals: [false, true, true, true] },
  { label: 'Data export',                 vals: [false, false, true, true] },
  { label: 'Multiple estates',            vals: [false, false, false, true] },
  { label: 'Custom branding',             vals: [false, false, false, true] },
  { label: 'API access',                  vals: [false, false, false, true] },
  { label: 'Dedicated account manager',   vals: [false, false, false, true] },
  { label: 'SLA guarantee',               vals: [false, false, false, true] },
  { label: 'Support',                     vals: ['Email', 'Email & chat', 'Priority', 'Dedicated'] },
];

/* ─── FAQs ────────────────────────────────────────────────────────────── */
const FAQS = [
  {
    q: 'What is included in every plan?',
    a: 'Every plan includes the AreaConnector Admin web portal, the AreaMates app for everyone on site, and the Guard mobile app. Visitor management, QR passes, announcements, and security alerts are available on all tiers — including Starter.',
  },
  {
    q: 'How is pricing different for each kind of site?',
    a: 'Estates choose Starter (₦20,000), Growth (₦47,000) or Premium (₦80,000) a month, or a custom Enterprise plan. Hospitals are free, whatever their size, with the full Premium feature set. Primary and secondary schools get Starter free up to 300 students, Growth at ₦30,000 a month up to 1,000 students and Premium at ₦60,000 a month for any size. Universities and polytechnics pay ₦1,500 per student a year (minimum ₦3,000,000 a year) and hotels ₦1,500 per room a month (minimum ₦50,000). Industrial sites and offices are our top tier: ₦500,000 a month under 200 staff, ₦1,000,000 under 1,000 and ₦2,000,000 for 1,000+ staff.',
  },
  {
    q: 'Is AreaConnector really free for schools?',
    a: 'Yes. Primary and secondary schools with up to 300 students get the Starter plan free — gate and visitor management, QR passes, announcements and security alerts, with no card needed. The free plan is for schools only. Bigger schools, or schools that want fee collection and the community features, move to Growth (₦30,000/month, up to 1,000 students) or Premium (₦60,000/month, any size).',
  },
  {
    q: 'What does the Starter plan (₦20,000/month) include for estates?',
    a: 'The Starter plan covers estates with up to 50 residents and one entry gate. Visitors can be pre-registered and verified by QR code or access code. Managers can post announcements and broadcast security alerts. Payment collection, community chat, marketplace, and the lounge are not included — those come in from Growth onwards.',
  },
  {
    q: 'What does the Growth plan (₦47,000/month) add?',
    a: 'Growth unlocks the full community layer — payment collection via Paystack, community chat, resident marketplace, polls, and an events board. It also adds unlimited gate support (so a single estate with multiple access points is covered) and bulk CSV import for onboarding your existing resident list. Most active residential estates in Nigeria choose Growth.',
  },
  {
    q: 'What is the difference between Growth and Premium (₦80,000/month)?',
    a: 'Premium is designed for larger estates (up to 500 residents) that need the full social and engagement layer. It adds the Resident Lounge (community playlist, polls, events social feed), data export in CSV and PDF formats, a custom estate profile page, and priority phone support. If your estate runs active community events or needs richer analytics exports, Premium is the right fit.',
  },
  {
    q: 'How are universities, hotels and hospitals priced?',
    a: 'By size. Universities and polytechnics pay ₦1,500 per student a year, with a minimum of ₦3,000,000 a year, and get every feature. Hotels pay ₦1,500 per room a month (minimum ₦50,000) with the full Premium feature set. Hospitals are free, with the full Premium feature set, however many beds they have. Pick your sector above and slide to your size to see your price.',
  },
  {
    q: 'How are industrial sites and offices priced?',
    a: 'Industrial sites, plants and offices are our top tier, with every feature included: ₦500,000 a month per site under 200 staff, ₦1,000,000 a month for 200–999 staff and ₦2,000,000 a month for 1,000+ staff. That covers staff shifts and gate logs, contractor and delivery passes, unlimited gates, API access, an SLA and a dedicated account manager.',
  },
  {
    q: 'Who is Enterprise for?',
    a: 'Enterprise is built for property management companies, gated cities, or estate developers running multiple estates under one umbrella. You get a single login to manage all your estates, custom branding / white-labelling so residents see your brand instead of AreaConnector, full API access for custom integrations, a dedicated account manager, and an SLA guarantee with a defined uptime commitment.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes — every paid plan starts with a 14-day free trial, so you can set up your site, invite people and run the gate before you pay anything. The school Starter plan is simply free.',
  },
  {
    q: 'How does annual billing work?',
    a: 'You pay once upfront for 12 months and receive a 20% discount on every paid plan. For estates, Starter drops from ₦240k to ₦192k a year, Growth from ₦564k to ₦451k and Premium from ₦960k to ₦768k. School Growth drops from ₦360k to ₦288k a year and Premium from ₦720k to ₦576k. Universities are already priced per year, so there is no further annual discount.',
  },
  {
    q: 'Can I upgrade or downgrade at any time?',
    a: 'Yes. Upgrades take effect immediately — you are billed a prorated amount for the remainder of your billing cycle. Downgrades take effect at the end of your current period. Moving from monthly to annual billing can be done at any time.',
  },
  {
    q: 'What if my site grows beyond its plan?',
    a: 'We will never cut off your service because you grew. You will receive a notification when you approach your limit, and we will move you to the right tier or size with a prorated adjustment. Estates growing beyond 500 residents on Premium can talk to us about Enterprise.',
  },
  {
    q: 'Are there setup or onboarding fees?',
    a: 'No. There are no setup fees on any plan. For Enterprise, optional white-glove onboarding and data migration from existing systems can be provided — pricing is agreed separately.',
  },
];

const APPS = [
  { name: 'AreaConnector Admin', icon: LayoutDashboard, color: 'text-brand-500',  glow: 'rgba(16,185,129,.12)', desc: 'The web dashboard for estates, campuses, hotels, industrial sites and hospitals — members, units, payments, visitors and analytics.', bullets: ['Member & unit management', 'Visitor log & blacklist', 'Payment reconciliation', 'Analytics & reporting'] },
  { name: 'AreaMates',         icon: Smartphone,      color: 'text-indigo-500', glow: 'rgba(99,102,241,.12)', desc: 'For residents, students, guests and staff — invite visitors, pay bills and fees, read announcements and chat.', bullets: ['Visitor pre-registration & QR', 'Pay bills & fees with Paystack', 'Community chat & marketplace', 'Emergency panic button'] },
  { name: 'AreaConnector Guard', icon: ShieldCheck,     color: 'text-blue-500',   glow: 'rgba(59,130,246,.12)', desc: 'For security and front desks — verify visitors by 6-digit code, log entries and raise incidents, even offline.', bullets: ['6-digit code verification', 'Check-in / check-out logging', 'Offline mode with sync', 'Incident escalation'] },
];

// Sector switcher: same plans and prices, with the limit wording each kind of
// site uses (residents → students & staff / guests / employees / patients &
// staff, units → classes / rooms / departments / wards). Estates is the
// default, so the prerendered page keeps the original estate wording.
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
function relabel(text, sector) {
  if (sector === 'estate' || typeof text !== 'string') return text;
  const t = SECTOR_TERMS[sector];
  return text
    .replace(/Bulk CSV resident import/g, `Bulk CSV ${t.member} import`)
    .replace(/Resident (marketplace|lounge)/g, 'Community $1')
    .replace(/\bresidents\b/g, t.members)
    .replace(/\bResidents\b/g, cap(t.members))
    .replace(/\bresident\b/g, t.member)
    .replace(/\bunits\b/g, t.units)
    .replace(/\bUnits\b/g, cap(t.units))
    .replace(/\bestates\b/g, t.sites)
    .replace(/\bestate\b/g, t.site);
}

function SectorSwitcher({ sector, setSector }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Pricing for</span>
      <div className="max-w-full overflow-x-auto">
        <div role="tablist" aria-label="Choose your sector" className="inline-flex rounded-full bg-slate-100 border border-slate-200 p-1 text-[13px] font-semibold">
          {SECTOR_LINKS.map(sc => {
            const on = sc.id === sector;
            return (
              <button key={sc.id} type="button" role="tab" aria-selected={on} onClick={() => setSector(sc.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-2 whitespace-nowrap transition-all duration-300 ${on ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>
                <sc.icon size={14} style={{ color: on ? sc.accent : undefined }} />
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Pieces ──────────────────────────────────────────────────────────── */

function BillingToggle({ annual, setAnnual }) {
  return (
    <div className="relative inline-grid grid-cols-2 rounded-full bg-slate-100 border border-slate-200 p-1 text-sm font-semibold">
      <span className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-300 ease-out ${annual ? 'translate-x-full' : ''}`} />
      <button type="button" onClick={() => setAnnual(false)} className={`relative z-10 px-5 py-2 transition-colors ${annual ? 'text-slate-500' : 'text-slate-900'}`}>
        Monthly
      </button>
      <button type="button" onClick={() => setAnnual(true)} className={`relative z-10 px-5 py-2 transition-colors flex items-center gap-1.5 ${annual ? 'text-slate-900' : 'text-slate-500'}`}>
        Annual <span className="text-[10px] font-bold text-brand-600 bg-brand-50 rounded-full px-1.5 py-0.5">−20%</span>
      </button>
    </div>
  );
}

// Plans for the tiered sectors (the per-unit sectors get one sized card).
const PLANS_FOR = { estate: PLANS, school: SCHOOL_PLANS, industrial: INDUSTRIAL_PLANS };

const SIZE_LABEL = {
  estate: 'Residents in your estate',
  school: 'Students in your school',
  university: 'Students on your campus',
  hotel: 'Rooms in your hotel',
  hospital: 'Beds in your hospital',
  industrial: 'Staff on your site',
};

function SizeSlider({ size, setSize, sector, annual }) {
  const sp = SECTOR_PRICING[sector];
  const { min, max, step } = sp.slider;
  const pct = ((size - min) / (max - min)) * 100;
  let result;
  if (sp.model === 'per_unit') {
    const pr = perUnitPrice(sector, size);
    const label = sp.free ? 'Free' : sp.per === 'year' ? `${naira(pr.annual)}/yr` : annual ? `${naira(pr.annual)}/yr` : `${naira(pr.monthly)}/mo`;
    result = <>Your price: <span key={label} className="about-word-in inline-block font-semibold text-slate-900">{label}</span>{pr.atMinimum ? ' (the minimum)' : ''}</>;
  } else {
    const plan = PLANS_FOR[sector][tierIndexFor(sector, size)];
    result = <>We'd recommend <span key={plan.id} className="about-word-in inline-block font-semibold text-slate-900">{plan.name}</span>{plan.free ? ' — free' : ''}</>;
  }
  return (
    <div className="w-full max-w-md mx-auto lg:mx-0 rounded-2xl bg-white/80 backdrop-blur border border-slate-200 shadow-sm p-4 sm:p-5">
      <div className="flex items-center justify-between text-sm mb-3">
        <span className="flex items-center gap-2 text-slate-500"><Users size={15} className="text-brand-500" /> {SIZE_LABEL[sector]}</span>
        <span className="font-semibold text-slate-900 tabular-nums">{size >= max ? `${max.toLocaleString('en-NG')}+` : size.toLocaleString('en-NG')}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={size}
        onChange={e => setSize(Number(e.target.value))}
        aria-label={SIZE_LABEL[sector]}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-brand-500"
        style={{ background: `linear-gradient(to right, #10b981 ${pct}%, #e2e8f0 ${pct}%)` }} />
      <div className="mt-3 text-xs text-slate-500">{result}</div>
    </div>
  );
}

// Universities, hotels and hospitals: one card priced per student / room / bed.
function UnitPlanCard({ sector, size, setSize, annual }) {
  const sp = SECTOR_PRICING[sector];
  const { min, max, step } = sp.slider;
  const pct = ((size - min) / (max - min)) * 100;
  const pr = perUnitPrice(sector, size);
  const yearly = sp.per === 'year';
  const price = sp.free ? 'Free' : yearly ? naira(pr.annual) : annual ? naira(pr.annual) : naira(pr.monthly);
  const period = sp.free ? '' : yearly || annual ? '/yr' : '/mo';
  const features = FEATURE_SETS[sp.features].filter(f => f.yes).slice(1);
  const accent = SECTOR_LINKS.find(x => x.id === sector)?.accent;
  return (
    <Reveal className="max-w-5xl mx-auto">
      <div className="relative rounded-[1.75rem] p-px overflow-hidden shadow-2xl shadow-brand-500/10">
        <div className="about-glow-border absolute inset-[-50%]" />
        <div className="relative rounded-[calc(1.75rem-1px)] bg-slate-950 text-white p-6 sm:p-8 grid md:grid-cols-[1.05fr_1fr] gap-8">
          <div className="absolute -top-20 -right-16 w-56 h-56 bg-brand-500/25 rounded-full blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="flex items-center gap-2.5">
              <span className="text-[15px] font-semibold">{sp.name} plan</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-300 bg-brand-500/15 border border-brand-500/25 rounded-full px-2 py-0.5">
                {sp.features === 'enterprise' ? 'Every feature' : 'Premium features'}
              </span>
            </div>
            <div className="mt-5 text-sm text-slate-300">
              {sp.free ? (<>
                <span className="text-2xl font-bold text-white">Free</span> for hospitals
                <span className="block mt-1 text-xs text-slate-400">Any number of {sp.units} · no card, no trial, no catch</span>
              </>) : (<>
                <span className="text-2xl font-bold text-white">{naira(sp.perUnit)}</span> per {sp.unit} a {sp.per}
                <span className="block mt-1 text-xs text-slate-400">Minimum {naira(sp.minimum)} a {sp.per}{yearly ? ' · billed yearly' : ' · annual billing saves 20%'}</span>
              </>)}
            </div>
            <div className="mt-7 rounded-2xl bg-white/5 border border-white/10 p-4">
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-slate-400">{cap(sp.units)}</span>
                <span className="font-semibold tabular-nums">{size >= max ? `${max.toLocaleString('en-NG')}+` : size.toLocaleString('en-NG')}</span>
              </div>
              <input type="range" min={min} max={max} step={step} value={size}
                onChange={e => setSize(Number(e.target.value))} aria-label={`Number of ${sp.units}`}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-brand-500"
                style={{ background: `linear-gradient(to right, ${accent || '#10b981'} ${pct}%, rgba(255,255,255,.15) ${pct}%)` }} />
              <div className="mt-4 flex items-baseline gap-1 h-9 overflow-hidden">
                <span key={price} className="about-word-in inline-block text-[2rem] font-bold tracking-tight leading-none">{price}</span>
                <span className="text-sm text-slate-400">{period}</span>
              </div>
              <div className="mt-1.5 text-xs text-brand-300 min-h-[16px]">
                {sp.free ? `Free at ${size >= max ? `${max.toLocaleString('en-NG')}+` : size.toLocaleString('en-NG')} ${sp.units}, and at any size`
                  : pr.atMinimum ? `Minimum applies below ${Math.ceil(sp.minimum / sp.perUnit).toLocaleString('en-NG')} ${sp.units}`
                  : yearly ? `About ${naira(pr.monthly)} a month`
                  : annual ? `${naira(pr.annual / 12)}/mo billed yearly — save 20%` : `or ${naira(pr.annual)}/yr — save 20%`}
              </div>
            </div>
            <Link to={`/get-started?type=${sector}`}
              data-track="pricing_plan_click" data-track-label={`${sp.name}${annual ? ' (annual)' : ''}`}
              className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-brand-500 hover:bg-brand-400 text-white text-sm font-semibold px-6 py-2.5 transition-all">
              {sp.free ? 'Get started free' : 'Start 14-day free trial'} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="relative md:pl-8 md:border-l border-white/10">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] mb-3 text-slate-500">What's included</div>
            <ul className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-2">
              {features.map(f => (
                <li key={f.label} className="flex items-start gap-2 text-[13px] leading-snug text-slate-300">
                  <span className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 bg-brand-500/20 text-brand-300">
                    <Check size={10} strokeWidth={3} />
                  </span>
                  {relabel(f.label, sector)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// Every sector's price at a glance; a click switches the plans above.
function SectorPrices({ sector, setSector }) {
  return (
    <div className="mt-6 relative rounded-3xl bg-slate-900 overflow-hidden p-6 sm:p-8">
      <div className="about-aurora absolute -top-20 -left-10 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl" />
      <div className="relative">
        <div className="text-white text-[15px] font-semibold mb-1.5">Priced for every kind of site</div>
        <p className="text-slate-400 text-[13px] sm:text-sm leading-relaxed">
          Free for hospitals, and for schools up to 300 students. Hotels and campuses are priced by size, and industrial sites get every feature. Paid plans start with a 14-day free trial.
        </p>
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-3 gap-2">
          {SECTOR_LINKS.map(sc => {
            const on = sc.id === sector;
            return (
              <a key={sc.id} href="#plans" onClick={() => setSector(sc.id)}
                className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 transition-colors ${on ? 'bg-white/10 border-white/25' : 'bg-white/[0.03] border-white/10 hover:bg-white/10'}`}>
                <sc.icon size={16} style={{ color: sc.accent }} className="flex-shrink-0" />
                <span className="min-w-0 leading-tight">
                  <span className="block text-[13px] font-semibold text-white">{sc.label}</span>
                  <span className="block text-[11px] text-slate-400 truncate">{PRICE_CHIPS[sc.id]}</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PlanCard({ plan, annual, recommended, i, sector }) {
  const isCustom = plan.price.monthly === 'Custom';
  const dark = plan.dark ?? plan.featured;
  const badge = plan.badge || (plan.featured ? 'Popular' : null);
  const included = plan.features.filter(f => f.yes);
  const Icon = plan.icon;
  const price = annual ? plan.perMonth.annual : plan.perMonth.monthly;

  const body = (
    <div className={`relative h-full flex flex-col rounded-[calc(1.75rem-1px)] p-6 ${dark ? 'bg-slate-950 text-white' : 'bg-white'}`}>
      {dark && <div className="absolute -top-20 -right-16 w-56 h-56 bg-brand-500/25 rounded-full blur-3xl pointer-events-none" />}
      <div className="relative flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${dark ? 'bg-white/10' : 'bg-slate-50 border border-slate-100'}`}>
            <Icon size={16} style={{ color: dark ? '#34d399' : plan.accent }} />
          </div>
          <span className={`text-[15px] font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>{plan.name}</span>
        </div>
        {badge && (
          <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-300 bg-brand-500/15 border border-brand-500/25 rounded-full px-2 py-0.5">{badge}</span>
        )}
      </div>

      <div className="relative">
        {isCustom ? (
          <div className={`text-[2rem] font-bold tracking-tight leading-none ${dark ? 'text-white' : 'text-slate-900'}`}>Custom</div>
        ) : (
          <div className="flex items-baseline gap-1 h-9 overflow-hidden">
            <span key={price} className={`about-word-in inline-block text-[2rem] font-bold tracking-tight leading-none ${dark ? 'text-white' : 'text-slate-900'}`}>{price}</span>
            {!plan.free && <span className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-400'}`}>/mo</span>}
          </div>
        )}
        <div className={`mt-2 text-xs min-h-[16px] ${dark ? 'text-brand-300' : annual ? 'text-brand-600' : 'text-slate-400'}`}>
          {isCustom ? 'Tailored to your portfolio' : plan.free ? 'Free for schools · no card needed' : annual ? `${plan.price.annual}/yr · ${plan.annualNote}` : `or ${plan.price.annual}/yr — save 20%`}
        </div>
        <p className={`mt-4 text-[13px] leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{relabel(plan.tagline, sector)}</p>
      </div>

      <Link to={plan.ctaTo.startsWith('/get-started') && sector && !plan.ctaTo.includes('type=') ? `${plan.ctaTo}&type=${sector}` : plan.ctaTo}
        data-track="pricing_plan_click" data-track-label={`${plan.name}${annual ? ' (annual)' : ''}`}
        className={`relative mt-5 inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-semibold py-2.5 transition-all ${
          dark ? 'bg-brand-500 hover:bg-brand-400 text-white'
               : 'border border-slate-200 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-slate-800'
        }`}>
        {plan.cta} <ArrowRight size={14} />
      </Link>

      <div className={`relative mt-6 pt-5 border-t flex-1 ${dark ? 'border-white/10' : 'border-slate-100'}`}>
        <div className={`text-[11px] font-semibold uppercase tracking-[0.14em] mb-3 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
          {plan.sizeLabel || relabel(`${plan.residents} residents`, sector)} · {plan.gates}
        </div>
        <ul className="space-y-2">
          {included.slice(1).map(f => (
            <li key={f.label} className={`flex items-start gap-2 text-[13px] leading-snug ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
              <span className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${dark ? 'bg-brand-500/20 text-brand-300' : 'bg-brand-50 text-brand-600'}`}>
                <Check size={10} strokeWidth={3} />
              </span>
              {relabel(f.label, sector)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <Reveal delay={i * 80} className="h-full">
      <div className={`relative h-full rounded-[1.75rem] p-px transition-all duration-500 ${
        recommended ? 'lg:-translate-y-2 shadow-2xl shadow-brand-500/15' : 'hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5'
      } ${dark ? 'overflow-hidden' : recommended ? 'bg-gradient-to-b from-brand-400 to-brand-200' : 'bg-slate-200/80'}`}>
        {dark && <div className="about-glow-border absolute inset-[-50%]" />}
        {recommended && (
          <div className="absolute -top-px left-1/2 -translate-x-1/2 z-20 about-feed-in rounded-b-xl bg-brand-500 text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1">
            Best fit for you
          </div>
        )}
        {body}
      </div>
    </Reveal>
  );
}

function Cell({ val }) {
  if (val === true)  return <span className="inline-flex w-5 h-5 rounded-full bg-brand-50 text-brand-600 items-center justify-center"><Check size={12} strokeWidth={3} /></span>;
  if (val === false) return <span className="inline-block w-3 h-px bg-slate-200 align-middle" />;
  return <span className="text-slate-700">{val}</span>;
}

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className={`rounded-2xl border transition-all duration-300 ${open ? 'bg-white border-slate-200 shadow-lg shadow-slate-900/5' : 'bg-white/60 border-slate-200/70 hover:bg-white'}`}>
      <button type="button" onClick={onToggle} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left">
        <span className="text-sm sm:text-[15px] font-semibold text-slate-900">{q}</span>
        <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open ? 'bg-brand-500 text-white rotate-45' : 'bg-slate-100 text-slate-500'}`}>
          <Plus size={14} />
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm text-slate-500 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────── */
const HERO_LINES = {
  estate: 'From ₦20,000/month for small estates to custom pricing for property firms. No setup fees, Paystack-native.',
  school: 'Free for schools up to 300 students. Bigger schools from ₦30,000/month. No setup fees, Paystack-native.',
  university: '₦1,500 per student a year with every feature included (minimum ₦3,000,000 a year).',
  hotel: '₦1,500 per room a month with the full Premium feature set (minimum ₦50,000).',
  hospital: 'Free for hospitals — the full Premium feature set, any number of beds. No card, no trial.',
  industrial: 'Our top tier — every feature, priced by headcount, from ₦500,000/month per site.',
};

const START_SIZES = Object.fromEntries(Object.entries(SECTOR_PRICING).map(([k, v]) => [k, v.slider.start]));

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [sizes, setSizes] = useState(START_SIZES);
  const [openFaq, setOpenFaq] = useState(0);
  const [sector, setSector] = useState('estate');
  const size = sizes[sector];
  const setSize = (n) => setSizes(s => ({ ...s, [sector]: n }));
  const sp = SECTOR_PRICING[sector];
  const plans = PLANS_FOR[sector];
  const recommended = plans ? tierIndexFor(sector, size) : -1;
  // Side-by-side table for the sectors with feature tiers.
  const compare = sector === 'estate' || sector === 'school';
  const cols = sector === 'school' ? 3 : 4;
  const rows = sector === 'school'
    ? [{ label: 'Students', vals: ['Up to 300', 'Up to 1,000', 'Any size'] }, ...COMPARE_ROWS.slice(1)]
    : COMPARE_ROWS;

  return (
    <div className="overflow-x-hidden">
      <Seo
        title="Pricing — Free for schools · Estates from ₦20,000/month"
        description="Pricing for Nigerian estates, schools, universities, hotels, hospitals and industrial sites. Free for hospitals and for schools up to 300 students, estates from ₦20,000/month, hotels ₦1,500 per room. All three AreaConnector apps included — no setup fees, Paystack-native."
        path="/pricing"
        keywords="AreaConnector pricing, estate management pricing Nigeria, free school visitor management, school management app price, university hostel management software price, hotel guest app pricing, free hospital visitor management, industrial site access control price"
        jsonLd={PRICING_SCHEMA}
      />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative bg-white pt-24 pb-12 sm:pt-32 sm:pb-16">
        <HeroBackdrop />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-end">
          <div className="text-center lg:text-left">
            <Reveal><Pill badge="3 apps">Included on every plan</Pill></Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-[2.1rem] sm:text-[2.75rem] lg:text-[3.2rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-slate-900">
                Simple pricing that{' '}
                <span className="bg-gradient-to-r from-brand-500 via-emerald-400 to-teal-400 bg-clip-text text-transparent">grows with your {SECTOR_TERMS[sector].site}.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-[15px] sm:text-base text-slate-500 leading-relaxed max-w-md mx-auto lg:mx-0">
                {HERO_LINES[sector]}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8">
                {sp.per === 'year' ? (
                  <span className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">Billed yearly per student</span>
                ) : <BillingToggle annual={annual} setAnnual={setAnnual} />}
              </div>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <SizeSlider size={size} setSize={setSize} sector={sector} annual={annual} />
          </Reveal>
        </div>
      </section>

      {/* ── PLANS ────────────────────────────────────────────────────── */}
      <section id="plans" className="relative bg-white pb-16 sm:pb-24 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="mb-8"><SectorSwitcher sector={sector} setSector={setSector} /></div>
          </Reveal>
          {plans ? (
            <div className={`grid sm:grid-cols-2 gap-4 pt-4 items-stretch ${plans.length === 3 ? 'lg:grid-cols-3 max-w-5xl mx-auto' : 'lg:grid-cols-4'}`}>
              {plans.map((plan, i) => (
                <PlanCard key={`${sector}-${plan.id}`} plan={plan} annual={annual} recommended={i === recommended} i={i} sector={sector} />
              ))}
            </div>
          ) : (
            <div className="pt-4"><UnitPlanCard key={sector} sector={sector} size={size} setSize={setSize} annual={annual} /></div>
          )}
          {sector === 'industrial' && (
            <p className="text-center text-xs sm:text-sm text-slate-500 mt-6">Our top tier: every feature on every industrial plan, priced per site by headcount.</p>
          )}
          <Reveal delay={120}>
            <p className="text-center text-xs sm:text-sm text-slate-400 mt-8">
              Prices exclude VAT. Paid plans start with a 14-day free trial. Need a tailored quote?{' '}
              <Link to="/contact#book-demo" className="text-brand-600 hover:underline font-medium">Book a call with the team.</Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── APPS ─────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-xl mb-10">
            <Reveal><Eyebrow>Every plan includes</Eyebrow></Reveal>
            <Reveal delay={60}>
              <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-slate-900">The full three-app suite, always.</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-3 text-[15px] text-slate-500">You never pay extra to give residents or guards access.</p>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {APPS.map((app, i) => (
              <Reveal key={app.name} delay={i * 80} className="h-full">
                <SpotlightCard glow={app.glow} className="h-full rounded-3xl bg-white border border-slate-200/80 p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <app.icon size={18} className={app.color} />
                  </div>
                  <h3 className="text-[15px] font-semibold text-slate-900">{app.name}</h3>
                  <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">{app.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {app.bullets.map(b => (
                      <li key={b} className="flex items-center gap-2 text-[13px] text-slate-600">
                        <Check size={13} className={app.color} strokeWidth={3} /> {b}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARISON ───────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <Reveal><Eyebrow>{compare ? 'Full comparison' : 'Every sector'}</Eyebrow></Reveal>
            <Reveal delay={60}>
              <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-slate-900">
                {compare ? 'Compare plans side by side.' : 'Pricing for every kind of site.'}
              </h2>
            </Reveal>
          </div>
          {compare && (
            <Reveal delay={100}>
              <div className="rounded-3xl border border-slate-200/80 overflow-x-auto bg-white">
                <table className="w-full text-[13px] sm:text-sm min-w-[640px]">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left px-5 sm:px-6 py-4 font-medium text-slate-400 w-2/5">Feature</th>
                      {plans.slice(0, cols).map((p, i) => (
                        <th key={p.id} className={`px-3 py-4 text-center transition-colors duration-300 ${i === recommended ? 'bg-brand-50/70' : ''}`}>
                          <div className={`text-sm font-semibold ${i === recommended ? 'text-brand-700' : 'text-slate-900'}`}>{p.name}</div>
                          <div className="text-[11px] font-medium text-slate-400 mt-0.5">
                            {p.id === 'enterprise' ? 'Custom' : p.free ? 'Free' : `${annual ? p.perMonth.annual : p.perMonth.monthly}/mo`}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(row => (
                      <tr key={row.label} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
                        <td className="px-5 sm:px-6 py-3 text-slate-600">{relabel(row.label, sector)}</td>
                        {row.vals.slice(0, cols).map((v, ci) => (
                          <td key={ci} className={`px-3 py-3 text-center font-medium transition-colors duration-300 ${ci === recommended ? 'bg-brand-50/40' : ''}`}>
                            <Cell val={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          )}

          <Reveal delay={80}>
            <SectorPrices sector={sector} setSector={setSector} />
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-28">
              <Reveal><Eyebrow>FAQ</Eyebrow></Reveal>
              <Reveal delay={60}>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-slate-900">Pricing questions, answered.</h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-[15px] text-slate-500">
                  Still unsure? <Link to="/contact#book-demo" className="text-brand-600 font-medium hover:underline">Book a 30-minute call</Link> and we'll walk you through it.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="space-y-2.5">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 30}>
                <FaqItem q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(o => (o === i ? -1 : i))} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="h-16 sm:h-24 bg-white" />
      <GlowCTA title="Ready to get started?" subtitle="Free for schools. Estates from ₦20,000/month. No setup fees. All three apps included.">
        <PrimaryButton to="/get-started" dark={false}>Get started</PrimaryButton>
        <Link to="/contact#book-demo" className="inline-flex items-center justify-center rounded-full border border-white/15 hover:border-white/30 hover:bg-white/5 text-white text-sm font-semibold px-5 py-2.5 transition-all">
          Book a demo
        </Link>
      </GlowCTA>
    </div>
  );
}
