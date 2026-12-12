import { CheckCircle2, ArrowRight } from 'lucide-react';
import FeaturePhone from '../components/mockups/FeaturePhones';
import SectorPhone from '../components/mockups/SectorPhone';
import GuardPhone from '../components/mockups/GuardPhone';
import AdminDashboard from '../components/mockups/AdminDashboard';
import ExtraPhone from './ExtraPhones';

// Instagram ads (4:5). Rendered at 720×900 CSS px, recorded at 1.5× → 1080×1350.
export const ADS = [
  { slug: '01-visitors', phone: ['feature', 'visitors'], accent: '#6366f1', tag: 'AreaMates',
    head: ['Guests at the gate', 'in seconds.'], sub: 'Send a visitor pass from your phone. Security checks them in with one tap.',
    points: ['Instant visitor passes & codes', 'One-tap check-in at the gate', 'Know the moment they arrive'], secs: 10.4 },
  { slug: '02-sos', phone: ['feature', 'safety'], accent: '#ef4444', tag: 'AreaMates',
    head: ['Help is', 'one press away.'], sub: 'SOS goes straight to security and management, with where you are.',
    points: ['Alerts security instantly', 'Managers see it too', 'Every alert logged'], secs: 10.4 },
  { slug: '03-payments', phone: ['feature', 'payments'], accent: '#10b981', tag: 'Payments',
    head: ['Dues paid.', 'No chasing.'], sub: 'Invoices, payments and receipts in one place, for members and managers.',
    points: ['Invoices in the app', 'Pay securely online', 'Instant receipts'], secs: 10.4 },
  { slug: '04-marketplace', phone: ['feature', 'marketplace'], accent: '#f59e0b', tag: 'Marketplace',
    head: ['Shop from', 'your neighbours.'], sub: 'Buy, sell and offer services to the people on your site.',
    points: ['Buy & sell on site', 'Real, verified members', 'Earn from your skills'], secs: 10.4 },
  { slug: '05-guards', phone: ['feature', 'guard'], accent: '#0ea5e9', tag: 'AreaGuards',
    head: ['Built for', 'the gate.'], sub: 'Security and front desk verify, log and respond from one simple app.',
    points: ['Verify visitor codes fast', 'Log every entry & exit', 'Respond to alerts instantly'], secs: 10.4 },
  { slug: '06-universities', phone: ['sector', 'university'], accent: '#2563eb', tag: 'Universities',
    head: ['Campus life,', 'connected.'], sub: 'Hostel visits, a campus map and student requests in one app.',
    points: ['Hostel visitor passes', 'Campus map for visitors', 'Requests to hall staff'], secs: 13.8 },
  { slug: '07-schools', phone: ['sector', 'school'], accent: '#f59e0b', tag: 'Schools',
    head: ['Fees and pickups,', 'sorted.'], sub: 'Parents pay fees, get notices and send pickup passes from their phone.',
    points: ['School fees in the app', 'Authorised pickup passes', 'Notices reach every parent'], secs: 13.8 },
  { slug: '08-hotels', phone: ['sector', 'hotel'], accent: '#8b5cf6', tag: 'Hotels',
    head: ['Guest requests,', 'answered fast.'], sub: 'Guests send requests and invite visitors. Your front desk sees it all.',
    points: ['Requests to the front desk', 'Visitor passes for guests', 'Every entry logged'], secs: 13.8 },
  { slug: '09-industries', phone: ['sector', 'industrial'], accent: '#f97316', tag: 'Industries',
    head: ['Every worker', 'accounted for.'], sub: 'Run emergency roll-calls, manage contractors and log every shift.',
    points: ['One-tap emergency roll-call', 'Contractor & delivery passes', 'Shift and gate logs'], secs: 13.8 },
  { slug: '10-hospitals', phone: ['sector', 'hospital'], accent: '#f43f5e', tag: 'Hospitals',
    head: ['Visiting hours,', 'calmly handled.'], sub: 'Families get visit passes. Security knows who is expected.',
    points: ['Patient-visit passes', 'Fair visitor limits', 'Calmer wards and gates'], secs: 13.8 },
  // ── Set 2 ── layout: split (default) | center | dark
  { slug: '11-gate-calls', phone: ['feature', 'calls'], accent: '#6366f1', tag: 'AreaMates',
    head: ['Call the gate.', 'No number needed.'], sub: 'Talk to security straight from the app, privately.',
    points: ['Free in-app calls to the gate', 'No numbers swapped', 'Private and secure'], secs: 10.4 },
  { slug: '12-lounge', phone: ['feature', 'community'], accent: '#ec4899', tag: 'Community',
    head: ['Your neighbours,', 'in one place.'], sub: 'Posts, polls and events for everyone on your site. No more lost WhatsApp messages.',
    points: ['Community lounge', 'Polls everyone can vote in', 'Events & activities'], secs: 10.4 },
  { slug: '13-manager-mobile', phone: ['feature', 'admin'], accent: '#10b981', tag: 'Manager',
    head: ['Run your site', 'from your pocket.'], sub: 'Visitors, alerts and notices, live, wherever you are.',
    points: ['Live visitors & alerts', 'Notices to everyone', 'Works on any phone'], secs: 10.4 },
  { slug: '14-every-site', phone: ['feature', 'sectors'], accent: '#14b8a6', tag: 'Every site',
    head: ['One app.', 'Every kind of site.'], sub: 'Estates, campuses, schools, hotels, industries and hospitals.',
    points: ['Visitor passes everywhere', 'Gate check-in in seconds', 'Directions for guests'], secs: 10.4 },
  { slug: '15-estate-life', phone: ['sector', 'estate'], accent: '#10b981', tag: 'Estates',
    head: ['Estate life,', 'upgraded.'], sub: 'Visitors, dues, security and neighbours in one app.',
    points: ['Visitor passes in seconds', 'Pay dues in the app', 'Marketplace & community'], secs: 13.8 },
  { slug: '16-dashboard', phone: ['feature', 'admin'], accent: '#10b981', tag: 'Manager',
    head: ['See everything.', 'One dashboard.'], sub: 'Members, visitors, payments and alerts, live.',
    points: ['Members, units & staff', 'Payments & payouts', 'Live visitors & alerts'], secs: 11.2 },
  { slug: '17-no-gate-drama', phone: ['feature', 'visitors'], accent: '#8b5cf6', tag: 'AreaMates',
    head: ['Expected guests.', 'Zero gate drama.'], sub: 'Your visitor shows a code. Security checks them in. Done.',
    points: ['Share passes on WhatsApp', 'QR code or 6-digit code', 'Cancel any time'], secs: 10.4 },
  { slug: '18-being-followed', phone: ['feature', 'safety'], accent: '#ef4444', tag: 'Personal safety',
    head: ['Feeling unsafe?', 'Tell security quietly.'], sub: 'One tap alerts security with your location. Nobody else is told.',
    points: ['One-tap alert to security', 'Share your live location', 'Block someone quietly'], secs: 10.4 },
  { slug: '19-receipts', phone: ['feature', 'payments'], accent: '#0ea5e9', tag: 'Payments',
    head: ['Every receipt,', 'in your pocket.'], sub: 'See what you owe, pay online and keep every receipt in one place.',
    points: ['Clear bills & due dates', 'Secure online payment', 'Receipts kept for you'], secs: 10.4 },
  { slug: '20-earn-on-site', phone: ['feature', 'marketplace'], accent: '#f59e0b', tag: 'Marketplace',
    head: ['Sell to your', 'neighbours.'], sub: 'Food, services and more, from people you share a site with.',
    points: ['List in minutes', 'Real, verified members', 'Food, services & more'], secs: 10.4 },
  { slug: '21-no-logbooks', phone: ['feature', 'guard'], accent: '#0ea5e9', tag: 'AreaGuards',
    head: ['Retire the', 'paper logbook.'], sub: 'Every visitor verified and every entry logged automatically.',
    points: ['Scan QR or type the code', 'Live count at the gate', 'Searchable history'], secs: 14.3 },
  { slug: '22-campus-map', phone: ['sector', 'university'], accent: '#2563eb', tag: 'Universities',
    head: ['First time on campus?', 'Never get lost.'], sub: 'Visitors find halls, faculties and gates on the campus map.',
    points: ['Campus map for visitors', 'Hostel visitor passes', 'Requests to hall staff'], secs: 13.8 },
  { slug: '23-school-fees', phone: ['sector', 'school'], accent: '#f59e0b', tag: 'Schools',
    head: ['School fees,', 'paid in a tap.'], sub: 'Parents see every bill, pay online and get instant receipts.',
    points: ['Term fees & levies', 'Pay from anywhere', 'Instant receipts'], secs: 13.8 },
  { slug: '24-room-requests', phone: ['sector', 'hotel'], accent: '#8b5cf6', tag: 'Hotels',
    head: ['Room 304', 'needs towels.'], sub: 'Guests ask from their phone. Your team sees it instantly.',
    points: ['Room service & housekeeping', 'Visitor passes for guests', 'Every request tracked'], secs: 13.8 },
  { slug: '25-roll-call', phone: ['sector', 'industrial'], accent: '#f97316', tag: 'Industries',
    head: ['Fire alarm?', 'Know who is safe.'], sub: 'Start a roll-call and see who has checked in as safe, live.',
    points: ['One-tap emergency roll-call', '“I’m safe” or “I need help”', 'Live headcount'], secs: 13.8 },
  { slug: '26-calmer-wards', phone: ['sector', 'hospital'], accent: '#f43f5e', tag: 'Hospitals',
    head: ['Calmer wards', 'start at the gate.'], sub: 'Patient-visit passes with the ward and the time.',
    points: ['Patient-visit passes', 'Ward & time on every pass', 'Security knows who to expect'], secs: 13.8 },
  { slug: '27-front-desk', phone: ['guard', 'guard'], accent: '#0ea5e9', tag: 'Front desk',
    head: ['Front desk,', 'simplified.'], sub: 'Verify guests and log every arrival in seconds.',
    points: ['Verify guests in seconds', 'Every arrival logged', 'Live count at the desk'], secs: 14.3 },
  { slug: '28-on-the-go', phone: ['feature', 'admin'], accent: '#10b981', tag: 'Manager',
    head: ['Alerts, visitors,', 'notices. Live.'], sub: 'Know what is happening on your site the moment it happens.',
    points: ['Live activity feed', 'Open alerts at a glance', 'Pinned notices'], secs: 10.4 },
  { slug: '29-free-trial', phone: ['sector', 'estate'], accent: '#10b981', tag: 'Free trial',
    head: ['Try it free', 'for 14 days.'], sub: 'Set up your site in a day. No card required.',
    points: ['Full access to every app', 'We help you set up', 'Cancel any time'], secs: 13.8 },
  { slug: '30-six-sites', phone: ['feature', 'sectors'], accent: '#6366f1', tag: 'AreaConnector',
    head: ['Every site.', 'One platform.'], sub: 'Estates, campuses, schools, hotels, factories and hospitals.',
    points: ['Estates & campuses', 'Schools & hotels', 'Factories & hospitals'], secs: 10.4 },
  // ── Set 3 ── features not covered yet
  { slug: '31-estate-court', phone: ['extra', 'court-file'], accent: '#6366f1', tag: 'Estate court',
    head: ['Neighbour dispute?', 'Take it to court.'], sub: 'File a case in the app and settle it fairly, out in the open.',
    points: ['File a case in minutes', 'Both sides tell their story', 'Track every stage live'], secs: 10.4 },
  { slug: '32-jury', phone: ['extra', 'court-jury'], accent: '#7c3aed', tag: 'Estate court',
    head: ['Your neighbours', 'are the jury.'], sub: 'Neighbours chosen at random hear both sides, then vote.',
    points: ['Random neighbour jury', 'Private, fair voting', 'Results update live'], secs: 10.4 },
  { slug: '33-verdict', phone: ['extra', 'court-verdict'], accent: '#dc2626', tag: 'Estate court',
    head: ['Judge Orizu', 'has decided.'], sub: 'A clear verdict, based on your constitution. Fines are paid in the app.',
    points: ['Verdicts based on your rules', 'Fines paid in the app', 'Right to appeal'], secs: 10.4 },
  { slug: '34-ai-lawyer', phone: ['extra', 'lawyer'], accent: '#dc2626', tag: 'Estate court',
    head: ['Your own', 'AI lawyer.'], sub: 'Private advice from AI counsel who knows your estate’s rules.',
    points: ['Private consultation', 'Knows your constitution', 'Suggests a settlement first'], secs: 10.4 },
  { slug: '35-meet-nkechi', phone: ['extra', 'nkechi-hello'], accent: '#ec4899', tag: 'Nkechi AI',
    head: ['Meet Nkechi', 'your AI neighbour.'], sub: 'She lives in your group chat and knows what is happening on site.',
    points: ['Answers questions instantly', 'Reminds you of events & polls', 'Keeps the chat friendly'], secs: 10.2 },
  { slug: '36-ask-nkechi', phone: ['extra', 'nkechi-rules'], accent: '#f97316', tag: 'Nkechi AI',
    head: ['What are the rules?', 'Ask Nkechi.'], sub: 'Nkechi explains your site’s constitution in plain words.',
    points: ['Parking, pets, noise & more', 'Straight from your constitution', 'Available any time'], secs: 10.2 },
  { slug: '37-estate-fm', phone: ['extra', 'fm'], accent: '#a855f7', tag: 'AreaConnector FM',
    head: ['Your site has', 'its own radio.'], sub: 'Live shows, mixtapes and podcasts from your own community.',
    points: ['Live DJ shows', 'Community podcasts', 'Tune in from anywhere'], secs: 10.8 },
  { slug: '38-buzz', phone: ['extra', 'buzz'], accent: '#ec4899', tag: 'Neighbours',
    head: ['Check on a neighbour', 'with one tap.'], sub: 'Send a gentle buzz to someone on your site, no call needed.',
    points: ['Check in, say hello', 'Free calls to neighbours', 'Perfect for elderly neighbours'], secs: 9.6 },
  { slug: '39-household', phone: ['extra', 'household'], accent: '#10b981', tag: 'Household',
    head: ['One account,', 'the whole family.'], sub: 'Add family members and choose what each person can use.',
    points: ['Family members never pay extra', 'Choose what each person sees', 'Kids included'], secs: 9 },
  { slug: '40-polls', phone: ['extra', 'polls'], accent: '#8b5cf6', tag: 'Polls',
    head: ['Big decision?', 'Let everyone vote.'], sub: 'Run polls for everyone on your site and see results live.',
    points: ['One member, one vote', 'Live results', 'Close on a date you choose'], secs: 9.1 },
];



const fade = (d) => ({ animation: `fadeInUp .8s cubic-bezier(.22,1,.36,1) ${d}s both` });

export function Device({ phone: [kind, id] }) {
  if (kind === 'sector') return <SectorPhone id={id} />;
  if (kind === 'guard') return <GuardPhone chips={false} />;
  if (kind === 'desktop') return <AdminDashboard />;
  if (kind === 'extra') return <ExtraPhone id={id} />;
  return <FeaturePhone id={id} />;
}

export function Brand({ dark, mono = false }) {
  return (
    <span className="flex items-center gap-3">
      <span className="rounded-2xl bg-brand-500 flex items-center justify-center shadow-md shadow-brand-500/30" style={{ width: 48, height: 48 }}>
        <svg width="29" height="29" viewBox="0 0 40 40" fill="none">
          <path d="M20 4L6 12v16l14 8 14-8V12L20 4z" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" fill="none" />
          <path d="M20 9L9 15.5v13L20 35l11-6.5v-13L20 9z" fill="rgba(255,255,255,0.2)" />
          <text x="20" y="25" textAnchor="middle" fill="white" fontSize="11" fontWeight="800" fontFamily="system-ui,sans-serif">AC</text>
        </svg>
      </span>
      <span className={`text-[26px] font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Area<span className={mono ? 'text-white' : dark ? 'text-brand-400' : 'text-brand-500'}>Connector</span></span>
    </span>
  );
}

// Headline on top, device centred below and running off the bottom edge.
function CenterAd({ ad }) {
  const desktop = ad.phone[0] === 'desktop';
  return (
    <div id="ad" className="relative overflow-hidden font-sans" style={{ width: 720, height: 900, background: `linear-gradient(180deg, ${ad.accent}14 0%, #ffffff 38%, ${ad.accent}26 100%)` }}>
      <div className="absolute top-[260px] left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full blur-3xl" style={{ background: `${ad.accent}2e` }} />
      <div className="absolute top-0 inset-x-0 px-12 pt-11 flex items-center justify-between" style={fade(0)}>
        <Brand />
        <span className="rounded-full px-4 py-1.5 text-[14px] font-semibold text-white" style={{ background: ad.accent }}>{ad.tag}</span>
      </div>
      <div className="absolute inset-x-0 top-[132px] px-10 text-center">
        <h1 className={`${ad.head[0].length > 18 ? 'text-[36px]' : 'text-[46px]'} leading-[1.06] font-black tracking-tight text-slate-900`} style={fade(0.15)}>
          {ad.head[0]}<br /><span style={{ color: ad.accent }}>{ad.head[1]}</span>
        </h1>
        <p className="mt-4 text-[18px] text-slate-600" style={fade(0.35)}>{ad.sub}</p>
        <div className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-slate-800" style={fade(0.55)}>
          <span className="rounded-full bg-slate-900 text-white px-4 py-1.5">Start your free trial</span> area-connector.com
        </div>
      </div>
      <div className={`absolute inset-x-0 flex justify-center ${desktop ? 'top-[440px]' : 'top-[402px]'}`}>
        <div className={desktop ? 'w-[620px]' : 'w-[300px]'} style={{ animation: 'fadeInUp 1s cubic-bezier(.22,1,.36,1) .2s both' }}>
          <Device phone={ad.phone} />
        </div>
      </div>
    </div>
  );
}

export default function Ad({ ad }) {
  if (ad.layout === 'center') return <CenterAd ad={ad} />;
  const dark = ad.layout === 'dark';
  return (
    <div id="ad" className="relative overflow-hidden font-sans" style={{ width: 720, height: 900, background: dark ? `linear-gradient(160deg, #020617 0%, #0f172a 55%, ${ad.accent}33 100%)` : `linear-gradient(160deg, #ffffff 0%, #f8fafc 45%, ${ad.accent}1f 100%)` }}>
      <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full blur-3xl" style={{ background: `${ad.accent}26` }} />
      <div className="absolute -bottom-48 -left-40 w-[480px] h-[480px] rounded-full blur-3xl" style={{ background: '#10b98122' }} />

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 px-12 pt-11 flex items-center justify-between" style={fade(0)}>
        <Brand dark={dark} />
        <span className="rounded-full px-4 py-1.5 text-[14px] font-semibold text-white" style={{ background: ad.accent }}>{ad.tag}</span>
      </div>

      {/* Copy */}
      <div className="absolute left-12 top-[150px] w-[330px]">
        <h1 className={`text-[44px] leading-[1.05] font-black tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`} style={fade(0.15)}>
          {ad.head[0]}<br /><span style={{ color: ad.accent }}>{ad.head[1]}</span>
        </h1>
        <p className={`mt-5 text-[18px] leading-relaxed ${dark ? 'text-white/70' : 'text-slate-600'}`} style={fade(0.35)}>{ad.sub}</p>
        <ul className="mt-7 space-y-3.5">
          {ad.points.map((p, i) => (
            <li key={p} className={`flex items-center gap-3 text-[17px] font-semibold ${dark ? 'text-white/90' : 'text-slate-800'}`} style={fade(0.55 + i * 0.15)}>
              <CheckCircle2 size={22} style={{ color: ad.accent }} className="flex-shrink-0" />{p}
            </li>
          ))}
        </ul>
      </div>

      {/* Phone */}
      <div className="absolute right-10 top-[118px] w-[300px]" style={{ animation: 'fadeInUp 1s cubic-bezier(.22,1,.36,1) .1s both' }}>
        <Device phone={ad.phone} />
      </div>

      {/* CTA */}
      <div className="absolute bottom-0 inset-x-0 px-12 pb-11 flex items-center justify-between" style={fade(1.1)}>
        <span className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[17px] font-semibold ${dark ? 'bg-brand-500 text-white' : 'bg-slate-900 text-white'}`}>
          Start your free trial <ArrowRight size={18} />
        </span>
        <span className={`text-[18px] font-bold ${dark ? 'text-white/80' : 'text-slate-700'}`}>area-connector.com</span>
      </div>
    </div>
  );
}
