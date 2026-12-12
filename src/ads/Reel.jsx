import { useEffect, useState } from 'react';
import { Building2, GraduationCap, School, Hotel, Factory, Hospital, CheckCircle2 } from 'lucide-react';
import FeaturePhone from '../components/mockups/FeaturePhones';
import SectorPhone from '../components/mockups/SectorPhone';
import GuardPhone from '../components/mockups/GuardPhone';
import AdminDashboard from '../components/mockups/AdminDashboard';

// Landing intro reel, 16:9. Rendered at 1280×720 CSS px, recorded at 1.5× → 1920×1080.
// The site overlays its own logo (top-left), a headline (bottom-left, first 5s)
// and a skip button + progress bar (bottom), so scenes keep those areas clear.
export const REEL_SECS = 39;
const SCENES = [[0, 5.5], [5.5, 13], [13, 20.5], [20.5, 28], [28, 34], [34, 39]];

const Mark = ({ size = 72 }) => (
  <span className="rounded-[22%] bg-brand-500 flex items-center justify-center shadow-xl shadow-brand-500/40" style={{ width: size, height: size }}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 40 40" fill="none">
      <path d="M20 4L6 12v16l14 8 14-8V12L20 4z" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" fill="none" />
      <path d="M20 9L9 15.5v13L20 35l11-6.5v-13L20 9z" fill="rgba(255,255,255,0.2)" />
      <text x="20" y="25" textAnchor="middle" fill="white" fontSize="11" fontWeight="800" fontFamily="system-ui,sans-serif">AC</text>
    </svg>
  </span>
);

const inn = (d = 0, dur = 0.9) => ({ animation: `fadeInUp ${dur}s cubic-bezier(.22,1,.36,1) ${d}s both` });

function Copy({ eyebrow, color, head, accent, points }) {
  return (
    <div className="w-[470px]">
      <div className="text-[15px] font-semibold uppercase tracking-[0.2em]" style={{ color, ...inn(0.1) }}>{eyebrow}</div>
      <div className="mt-4 text-white font-extrabold tracking-[-0.03em] leading-[1.04] text-[56px]" style={inn(0.3)}>
        {head}<br /><span style={{ color }}>{accent}</span>
      </div>
      <ul className="mt-8 space-y-4">
        {points.map((p, i) => (
          <li key={p} className="flex items-center gap-3 text-[21px] font-medium text-white/85" style={inn(0.7 + i * 0.25)}>
            <CheckCircle2 size={24} style={{ color }} className="flex-shrink-0" />{p}
          </li>
        ))}
      </ul>
    </div>
  );
}

const SITES = [
  [Building2, 'Estates', '#10b981', 'Gates, dues & neighbours'],
  [GraduationCap, 'Universities', '#3b82f6', 'Hostels, halls & campus maps'],
  [School, 'Schools', '#f59e0b', 'Fees, notices & safe pickups'],
  [Hotel, 'Hotels', '#8b5cf6', 'Stays, guests & requests'],
  [Factory, 'Industries', '#f97316', 'Shifts, contractors & roll-calls'],
  [Hospital, 'Hospitals', '#f43f5e', 'Patient visits & wards'],
];

function Scene({ i }) {
  if (i === 0) return (
    <div className="absolute inset-0">
      <div className="absolute right-[330px] top-[70px] scale-[1.02]" style={{ animation: 'fadeInUp 1.4s cubic-bezier(.22,1,.36,1) .2s both' }}><SectorPhone id="estate" /></div>
      <div className="absolute right-[40px] top-[150px] rotate-[4deg] opacity-95" style={{ animation: 'fadeInUp 1.4s cubic-bezier(.22,1,.36,1) .7s both' }}><GuardPhone chips={false} /></div>
    </div>
  );
  if (i === 1) return (
    <div className="absolute inset-0 flex items-center justify-between pl-[110px] pr-[150px]">
      <Copy eyebrow="AreaMates · for everyone on site" color="#818cf8" head="Guests in." accent="No calls to the gate."
        points={['Visitor passes in seconds', 'Pay dues & get receipts', 'SOS, chat and community']} />
      <div style={inn(0.2, 1.2)}><FeaturePhone id="visitors" /></div>
    </div>
  );
  if (i === 2) return (
    <div className="absolute inset-0 flex items-center justify-between pl-[110px] pr-[150px]">
      <Copy eyebrow="AreaGuards · for security & front desk" color="#38bdf8" head="Verify. Log." accent="Respond."
        points={['Check codes in one tap', 'Every entry & exit logged', 'Alerts the moment they matter']} />
      <div style={inn(0.2, 1.2)}><GuardPhone chips={false} /></div>
    </div>
  );
  if (i === 3) return (
    <div className="absolute inset-0 flex items-center justify-between pl-[110px] pr-[90px]">
      <Copy eyebrow="Manager · for managers & administrators" color="#34d399" head="Your whole site," accent="one dashboard."
        points={['Members, units & staff', 'Payments & payouts', 'Live visitors & alerts']} />
      <div className="w-[600px]" style={inn(0.2, 1.2)}><AdminDashboard /></div>
    </div>
  );
  if (i === 4) return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pb-6">
      <div className="text-[15px] font-semibold uppercase tracking-[0.2em] text-brand-300" style={inn(0.1)}>One platform</div>
      <div className="mt-3 text-white font-extrabold tracking-[-0.03em] text-[54px]" style={inn(0.25)}>Built for every kind of site.</div>
      <div className="mt-10 grid grid-cols-3 gap-5 w-[960px]">
        {SITES.map(([I, name, c, line], k) => (
          <div key={name} className="flex items-center gap-4 rounded-2xl bg-white/[0.06] border border-white/10 px-5 py-5" style={inn(0.6 + k * 0.22)}>
            <span className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${c}26` }}><I size={28} style={{ color: c }} /></span>
            <span>
              <span className="block text-white text-[22px] font-bold">{name}</span>
              <span className="block text-white/60 text-[15px]">{line}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pb-10">
      <div style={{ animation: 'reelPop 1s cubic-bezier(.22,1.4,.36,1) .1s both' }}><Mark size={104} /></div>
      <div className="mt-7 text-[64px] font-extrabold tracking-[-0.03em] text-white" style={inn(0.5)}>Area<span className="text-brand-400">Connector</span></div>
      <div className="mt-2 text-[24px] text-white/70" style={inn(0.8)}>One platform. Every kind of site.</div>
      <div className="mt-9 flex items-center gap-4" style={inn(1.2)}>
        <span className="rounded-full bg-brand-500 text-white px-7 py-3.5 text-[19px] font-semibold">Start your 14-day free trial</span>
        <span className="text-[21px] font-bold text-white/85">area-connector.com</span>
      </div>
    </div>
  );
}

export default function Reel() {
  const [t, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setT((x) => x + 0.1), 100); return () => clearInterval(id); }, []);
  const i = Math.max(0, SCENES.findIndex(([a, b]) => t >= a && t < b));
  const leaving = i < SCENES.length - 1 && t > SCENES[i][1] - 0.55;
  return (
    <div id="ad" className="relative overflow-hidden font-sans bg-slate-950" style={{ width: 1280, height: 720 }}>
      <style>{`
        @keyframes reelOut { to { opacity: 0; transform: translateY(-14px) scale(.985); } }
        @keyframes reelPop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
        @keyframes reelDrift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(60px,-40px); } }
      `}</style>
      <div className="absolute -top-60 -left-40 w-[760px] h-[760px] rounded-full blur-3xl bg-brand-500/20" style={{ animation: 'reelDrift 14s ease-in-out infinite' }} />
      <div className="absolute -bottom-72 -right-40 w-[820px] h-[820px] rounded-full blur-3xl bg-indigo-500/20" style={{ animation: 'reelDrift 17s ease-in-out -6s infinite reverse' }} />
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.9) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      <div key={i} className="absolute inset-0" style={leaving ? { animation: 'reelOut .55s ease-in forwards' } : undefined}>
        <Scene i={i} />
      </div>
    </div>
  );
}
