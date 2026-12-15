// What each kind of site pays — the one pricing table on the landing site.
// Mirrors server/utils/sectorPricing.js (the API's /plans/offers); keep the
// two in step when prices change.
//
//   estate      Starter ₦20k, Growth ₦47k, Premium ₦80k a month, Enterprise custom
//   school      Starter FREE up to 300 students (schools only), Growth ₦30k up
//               to 1,000, Premium ₦60k any size
//   university  ₦1,500 per student a year (min ₦3m a year), every feature
//   hotel       ₦1,500 per room a month (min ₦50k)
//   hospital    FREE, any number of beds, Premium features
//   industrial  the top tier: ₦500k (<200 staff), ₦1m (<1,000), ₦2m (1,000+)
//
// Paid plans have a 14-day free trial. Annual = 12 months less 20%, except
// universities, which are already priced per year.

export const ANNUAL_FACTOR = 0.8;
export const TRIAL_DAYS = 14;
export const yearOf = (monthly) => Math.round(monthly * 12 * ANNUAL_FACTOR);
export const naira = (n) => `₦${Math.round(n).toLocaleString('en-NG')}`;
export const short = (n) => (n >= 1_000_000 ? `₦${+(n / 1_000_000).toFixed(1)}m` : n >= 1000 ? `₦${Math.round(n / 1000)}k` : naira(n));

export const SECTOR_PRICING = {
  estate: {
    model: 'plans', unit: 'resident', units: 'residents',
    tiers: [
      { key: 'starter', name: 'Starter', monthly: 20_000, annual: 192_000, maxSize: 50 },
      { key: 'growth', name: 'Growth', monthly: 47_000, annual: 451_000, maxSize: 200 },
      { key: 'premium', name: 'Premium', monthly: 80_000, annual: 768_000, maxSize: 500 },
      { key: 'enterprise', name: 'Enterprise', monthly: null, custom: true },
    ],
    slider: { min: 10, max: 1000, step: 10, start: 150 },
  },
  school: {
    model: 'tiers', unit: 'student', units: 'students',
    tiers: [
      { key: 'starter', name: 'Starter', monthly: 0, maxSize: 300, note: 'Free for schools, up to 300 students' },
      { key: 'growth', name: 'Growth', monthly: 30_000, maxSize: 1000, note: 'Up to 1,000 students' },
      { key: 'premium', name: 'Premium', monthly: 60_000, note: 'Any size' },
    ],
    slider: { min: 50, max: 3000, step: 50, start: 250 },
  },
  university: {
    model: 'per_unit', unit: 'student', units: 'students', name: 'Campus', features: 'enterprise',
    perUnit: 1500, per: 'year', minimum: 3_000_000,
    slider: { min: 500, max: 40_000, step: 500, start: 5000 },
  },
  hotel: {
    model: 'per_unit', unit: 'room', units: 'rooms', name: 'Hotel', features: 'premium',
    perUnit: 1500, per: 'month', minimum: 50_000,
    slider: { min: 10, max: 600, step: 5, start: 60 },
  },
  hospital: {
    model: 'per_unit', unit: 'bed', units: 'beds', name: 'Hospital', features: 'premium', free: true,
    perUnit: 0, per: 'month', minimum: 0,
    slider: { min: 10, max: 800, step: 10, start: 100 },
  },
  industrial: {
    model: 'size_tier', unit: 'staff member', units: 'staff', features: 'enterprise',
    tiers: [
      { key: 'industrial-site', name: 'Industrial site', monthly: 500_000, maxSize: 199, note: 'Under 200 staff' },
      { key: 'industrial-large', name: 'Large industrial site', monthly: 1_000_000, maxSize: 999, note: '200–999 staff' },
      { key: 'industrial-major', name: 'Major industrial site', monthly: 2_000_000, note: '1,000+ staff' },
    ],
    slider: { min: 20, max: 3000, step: 10, start: 150 },
  },
};

// Index of the tier a site of this size fits (tiered sectors).
export function tierIndexFor(sector, size) {
  const tiers = SECTOR_PRICING[sector]?.tiers || [];
  const i = tiers.findIndex((t) => !t.maxSize || size <= t.maxSize);
  return i === -1 ? tiers.length - 1 : i;
}

// Price for a per-unit sector at this size → { monthly, annual, atMinimum }.
export function perUnitPrice(sector, size) {
  const s = SECTOR_PRICING[sector];
  if (s.free) return { monthly: 0, annual: 0, atMinimum: false };
  if (s.per === 'year') {
    const annual = Math.max(s.minimum, s.perUnit * size);
    return { monthly: Math.round(annual / 12), annual, atMinimum: annual === s.minimum };
  }
  const monthly = Math.max(s.minimum, s.perUnit * size);
  return { monthly, annual: yearOf(monthly), atMinimum: monthly === s.minimum };
}

// One-line summary per sector (Home, Features, FAQs).
export const PRICE_LINES = {
  estate: 'Starter ₦20,000, Growth ₦47,000 and Premium ₦80,000 a month; Enterprise is custom',
  school: 'Starter is free up to 300 students; Growth ₦30,000 a month up to 1,000 students; Premium ₦60,000 a month for any size',
  university: '₦1,500 per student a year (minimum ₦3,000,000 a year), every feature included',
  hotel: '₦1,500 per room a month (minimum ₦50,000)',
  hospital: 'free, any number of beds, with the full Premium feature set',
  industrial: '₦500,000 a month under 200 staff, ₦1,000,000 under 1,000 staff and ₦2,000,000 for 1,000+ staff, every feature included',
};

// Short price per sector for chips / switch buttons.
export const PRICE_CHIPS = {
  estate: 'from ₦20,000/mo',
  school: 'free up to 300 students',
  university: '₦1,500 per student/yr',
  hotel: '₦1,500 per room/mo',
  hospital: 'free',
  industrial: 'from ₦500,000/mo',
};

// Every priced offer as schema.org Offers for the Pricing page's JSON-LD.
export function schemaOffers(url = 'https://area-connector.com/pricing') {
  const offer = (name, description, price, unitCode = 'MON', unitText) => ({
    '@type': 'Offer',
    name,
    description,
    price: String(price),
    priceCurrency: 'NGN',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: String(price),
      priceCurrency: 'NGN',
      unitCode,
      ...(unitText ? { unitText } : {}),
    },
    url,
  });
  const out = [];
  for (const t of SECTOR_PRICING.estate.tiers) if (!t.custom) out.push(offer(`Estate ${t.name} plan`, `Estates up to ${t.maxSize} residents`, t.monthly));
  for (const t of SECTOR_PRICING.school.tiers) out.push(offer(`School ${t.name} plan`, t.note, t.monthly));
  for (const id of ['university', 'hotel', 'hospital']) {
    const s = SECTOR_PRICING[id];
    out.push(s.free ? offer(`${s.name} plan`, `Free for hospitals, ${PRICE_LINES[id]}`, 0) : offer(`${s.name} plan`, PRICE_LINES[id], s.perUnit, s.per === 'year' ? 'ANN' : 'MON', `per ${s.unit} per ${s.per}`));
  }
  for (const t of SECTOR_PRICING.industrial.tiers) out.push(offer(`${t.name} plan`, t.note, t.monthly));
  return out;
}
