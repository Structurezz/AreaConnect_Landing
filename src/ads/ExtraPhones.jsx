import { useEffect, useState } from 'react';
import {
  Signal, BatteryFull, Home as HomeIcon, UserPlus, CreditCard, MessagesSquare, LayoutGrid, ChevronLeft, ChevronRight,
  Scale, Gavel, Plus, Banknote, CheckCircle2, Users, Radio, Headphones, UserCheck, MessageSquare, Music, ShoppingBag,
  PhoneCall, Send, BarChart3, Lock,
} from 'lucide-react';

// Extra AreaMates screens for ads (estate court, Nkechi, FM, buzz, household,
// polls), copied from residents/src (Courtroom.jsx, Chat.jsx, Nkechi.jsx,
// Podcasts.jsx, Neighbours.jsx, Household.jsx).

const PRIMARY = '#6366F1';

function useTick(ms = 2600) {
  const [n, setN] = useState(0);
  useEffect(() => { const t = setInterval(() => setN((x) => x + 1), ms); return () => clearInterval(t); }, [ms]);
  return n;
}

const TABS = [[HomeIcon, 'Home'], [UserPlus, 'Visitors'], [CreditCard, 'Payments'], [MessagesSquare, 'Chat'], [LayoutGrid, 'Menu']];

function Device({ children, title, sub, tab, back = true, bg = '#F8FAFC', glow }) {
  return (
    <div className="relative mx-auto w-[290px]">
      <div className="absolute -inset-4 blur-3xl rounded-full opacity-80" style={{ background: glow || 'radial-gradient(circle, rgba(99,102,241,.35), rgba(16,185,129,.15))' }} />
      <div className="relative rounded-[2.6rem] bg-slate-900 p-2.5 shadow-2xl shadow-slate-900/25">
        <div className="relative rounded-[2.1rem] overflow-hidden h-[560px] flex flex-col" style={{ background: bg }}>
          <div className="h-9 flex items-center justify-between px-6 text-[10px] font-semibold flex-shrink-0 relative z-10 text-slate-900 bg-white">
            <span>9:41</span>
            <span className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-slate-900" />
            <span className="flex items-center gap-1"><Signal size={10} /><BatteryFull size={12} /></span>
          </div>
          {title && (
            <div className="bg-white border-b border-slate-100 px-4 py-2.5 flex items-center gap-2.5 flex-shrink-0">
              {back && <ChevronLeft size={18} className="text-slate-500" />}
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-slate-900 leading-tight">{title}</div>
                {sub && <div className="text-[10px] text-slate-400 truncate">{sub}</div>}
              </div>
            </div>
          )}
          <div className="flex-1 overflow-hidden relative">{children}</div>
          {tab !== undefined && (
            <div className="h-14 bg-white border-t border-[#E2E8F0] grid grid-cols-5 flex-shrink-0">
              {TABS.map(([I, l], i) => (
                <div key={l} className="flex flex-col items-center justify-center gap-0.5">
                  <I size={16} style={{ color: i === tab ? PRIMARY : '#94A3B8' }} />
                  <span className="text-[8px] font-semibold" style={{ color: i === tab ? PRIMARY : '#94A3B8' }}>{l}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const pop = (d = 0) => ({ animation: `fadeInUp .55s cubic-bezier(.22,1,.36,1) ${d}s both` });

// ── Estate court ──────────────────────────────────────────────────────────
const STATUS = [
  { label: 'Just Filed', color: '#64748B', hint: 'Waiting for the other side to respond' },
  { label: 'Open', color: '#2563EB', hint: 'Both sides can share their story' },
  { label: 'Jury Voting', color: '#7C3AED', hint: 'Neighbours are voting on the case' },
  { label: 'Decided', color: '#065F46', hint: 'The judge has given a decision' },
];

function StageDots({ step }) {
  return (
    <span className="flex items-center gap-1">
      {[0, 1, 2, 3].map((i) => <span key={i} className="h-1.5 rounded-full transition-all duration-500" style={{ width: i === step ? 14 : 6, background: i <= step ? STATUS[step].color : '#E2E8F0' }} />)}
    </span>
  );
}

function CaseCard({ no, sev, sevBg, sevText, title, a, b, type, step, mine, juror, d }) {
  const st = STATUS[step];
  return (
    <div className="rounded-[18px] bg-white border p-3" style={{ borderColor: mine || juror ? `${PRIMARY}55` : 'rgba(226,232,240,0.9)', ...pop(d) }}>
      <div className="flex items-center gap-1.5">
        <span className="text-[9px] font-mono text-slate-400">{no}</span>
        <span className="text-[8px] font-bold px-1 py-0.5 rounded" style={{ color: sevText, background: sevBg }}>{sev}</span>
        {mine && <span className="text-[8px] font-semibold px-1 py-0.5 rounded bg-indigo-50 text-indigo-700">Your case</span>}
        {juror && <span className="text-[8px] font-semibold px-1 py-0.5 rounded bg-violet-50 text-violet-700">You're on the jury</span>}
      </div>
      <div className="mt-1 text-[12px] font-semibold text-slate-900 leading-snug">{title}</div>
      <div className="mt-0.5 text-[10px] text-slate-500 truncate">{a} <span className="font-bold text-red-500">vs</span> {b} <span className="text-slate-300">·</span> {type}</div>
      <div className="mt-2 flex items-center gap-2">
        <StageDots step={step} />
        <span className="text-[9.5px] font-semibold" style={{ color: st.color }}>{st.label}</span>
        <span className="text-[9px] text-slate-400 truncate">· {st.hint}</span>
        <ChevronRight size={12} className="ml-auto text-slate-300 flex-shrink-0" />
      </div>
    </div>
  );
}

function CourtFilePhone() {
  const n = useTick(2600);
  const step = Math.min(n, 3);
  return (
    <Device title="Estate Court" sub="Settle disputes fairly, out in the open" tab={4}>
      <div className="p-3 space-y-2.5">
        <div className="rounded-[18px] p-3 text-white flex items-center gap-3" style={{ background: 'linear-gradient(135deg,#4F46E5,#7C3AED)' }}>
          <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"><Scale size={18} /></span>
          <div className="flex-1"><div className="text-[12px] font-bold">Got a dispute?</div><div className="text-[9.5px] opacity-80">AI counsel, a neighbour jury and Judge Orizu</div></div>
          <span className="rounded-full bg-white text-indigo-700 text-[10px] font-bold px-2.5 py-1 flex items-center gap-1"><Plus size={11} /> File</span>
        </div>
        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider pt-1">Cases</div>
        <CaseCard key={`c${n > 0}`} no="EC-0042" sev="MINOR" sevBg="#FEF3C7" sevText="#B45309" title="Generator running past midnight" a="Ada O." b="Femi K." type="Noise Complaint" step={step} mine d={0.1} />
        <CaseCard no="EC-0039" sev="MODERATE" sevBg="#FFEDD5" sevText="#C2410C" title="Car blocking my driveway, again" a="Tunde A." b="Kola B." type="Community Rules" step={2} juror d={0.25} />
        <CaseCard no="EC-0035" sev="MINOR" sevBg="#FEF3C7" sevText="#B45309" title="Unpaid repair for a shared fence" a="Chioma O." b="Emeka N." type="Payment Dispute" step={3} d={0.4} />
      </div>
    </Device>
  );
}

function CourtJuryPhone() {
  const n = useTick(1300);
  const votes = [[3, 1, 0], [4, 1, 1], [5, 2, 1], [6, 2, 1], [7, 2, 1], [7, 2, 1], [7, 2, 1], [7, 2, 1]][Math.min(n, 7)];
  const total = votes.reduce((a, b) => a + b, 0);
  const opts = [['Guilty', '#DC2626'], ['Not guilty', '#059669'], ['Abstain', '#64748B']];
  return (
    <Device title="EC-0039" sub="Car blocking my driveway, again" tab={4}>
      <div className="p-3 space-y-2.5">
        <div className="rounded-[16px] bg-violet-50 border border-violet-200 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-violet-700"><Users size={12} /> JURY VOTING · 10 NEIGHBOURS</div>
          <div className="mt-1 text-[10px] text-violet-900/70">Neighbours chosen at random hear both sides, then vote.</div>
        </div>
        <div className="rounded-[16px] bg-white border border-slate-200 p-3 space-y-2.5">
          {opts.map(([l, c], i) => (
            <div key={l}>
              <div className="flex justify-between text-[11px] font-semibold"><span style={{ color: c }}>{l}</span><span className="text-slate-500">{votes[i]}</span></div>
              <div className="mt-1 h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${(votes[i] / 10) * 100}%`, background: c }} /></div>
            </div>
          ))}
          <div className="text-[9.5px] text-slate-400">{total} of 10 jurors have voted</div>
        </div>
        <div className="rounded-[16px] bg-white border border-indigo-200 p-3">
          <div className="text-[10px] font-bold text-slate-700">Your vote</div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {opts.map(([l, c], i) => (
              <span key={l} className="text-center rounded-lg py-1.5 text-[10px] font-semibold border transition-all duration-500"
                style={n >= 2 && i === 0 ? { borderColor: c, background: `${c}15`, color: c } : { borderColor: '#E2E8F0', color: '#64748B' }}>{l}</span>
            ))}
          </div>
          <div className="mt-2 rounded-lg py-2 text-center text-[11px] font-bold text-white transition-all duration-500" style={{ background: n >= 3 ? '#059669' : PRIMARY }}>
            {n >= 3 ? '✓ Vote cast. Thank you for your service' : 'Cast vote'}
          </div>
        </div>
      </div>
    </Device>
  );
}

function CourtVerdictPhone() {
  const n = useTick(2600);
  return (
    <Device title="EC-0039" sub="Car blocking my driveway, again" tab={4}>
      <div className="p-3 space-y-2.5">
        {n >= 1 ? (
          <div className="rounded-[16px] p-4 border" style={{ background: 'linear-gradient(135deg,#1C0A0A,#2D0A0A)', borderColor: '#DC2626', animation: 'fadeInUp .7s cubic-bezier(.22,1,.36,1) both' }}>
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg p-2" style={{ background: '#DC262620' }}><Gavel size={18} color="#DC2626" /></span>
              <div>
                <div className="text-[8.5px] font-bold uppercase tracking-[0.12em] text-slate-400">Judge Orizu delivers</div>
                <div className="text-[19px] font-black text-red-300">GUILTY</div>
              </div>
            </div>
            <div className="mt-3 rounded-lg bg-white/5 p-2.5 text-[10px] leading-relaxed text-slate-300">
              The jury found the driveway was blocked on three occasions, breaking the parking rules in the estate constitution.
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="rounded-lg p-2 border" style={{ background: '#DC262618', borderColor: '#DC262640' }}>
                <div className="text-[8px] font-bold uppercase text-red-300">Fine imposed</div>
                <div className="text-[15px] font-extrabold text-red-300">₦10,000</div>
              </div>
              <div className="rounded-lg p-2 border" style={{ background: '#7C2D1218', borderColor: '#7C2D1240' }}>
                <div className="text-[8px] font-bold uppercase text-red-300">Jury</div>
                <div className="text-[12px] font-bold text-amber-300">7 of 10 agreed</div>
              </div>
            </div>
            <div className="mt-2.5 rounded-lg py-2 text-center text-[11px] font-bold text-white flex items-center justify-center gap-1.5" style={{ background: n >= 3 ? '#065F46' : 'linear-gradient(135deg,#DC2626,#B91C1C)' }}>
              {n >= 3 ? <><CheckCircle2 size={13} /> Fine paid</> : <><Banknote size={13} /> Pay fine · ₦10,000</>}
            </div>
          </div>
        ) : (
          <div className="rounded-[16px] bg-red-50 border border-red-200 p-4 text-center">
            <Gavel size={22} className="mx-auto text-red-500" />
            <div className="mt-2 text-[12px] font-bold text-red-700">Awaiting decision</div>
            <div className="text-[10px] text-red-600/70">Judge Orizu is making the final call</div>
          </div>
        )}
        <div className="rounded-[16px] bg-white border border-slate-200 p-3 text-[10px] text-slate-500">
          <div className="font-bold text-slate-700 text-[10.5px] mb-1">Timeline</div>
          {['Case filed by Tunde A.', 'AI counsel argued both sides', 'Jury vote: 7 guilty, 2 not guilty', 'Verdict delivered'].map((t, i) => (
            <div key={t} className="flex items-center gap-2 py-0.5"><span className="w-1.5 h-1.5 rounded-full" style={{ background: i < 3 || n >= 1 ? '#6366F1' : '#E2E8F0' }} />{t}</div>
          ))}
        </div>
      </div>
    </Device>
  );
}

function LawyerPhone() {
  const n = useTick(2000);
  const msgs = [
    ['me', 'He keeps parking across my gate. What are my options?'],
    ['ai', 'The constitution says no vehicle may block another unit’s access. We can ask for a fine and an order to stop.'],
    ['me', 'Can we try to settle first?'],
    ['ai', 'Yes. I’ll propose a settlement: he parks in bay 4 and pays ₦5,000. If he refuses, we go to the jury.'],
  ];
  return (
    <Device title="My lawyer" sub="EC-0039 · Private consultation" tab={4}>
      <div className="p-3 flex flex-col gap-2 h-full">
        <div className="rounded-[14px] border border-indigo-200 p-2.5 flex items-center gap-2.5" style={{ background: 'linear-gradient(135deg,#F8FAFC,#EEF2FF)' }}>
          <span className="w-9 h-9 rounded-lg flex items-center justify-center text-[11px] font-extrabold" style={{ background: '#DC262622', color: '#DC2626' }}>AO</span>
          <div className="flex-1 min-w-0">
            <div className="text-[11.5px] font-extrabold text-slate-900">Barrister Adaeze Okafor</div>
            <div className="flex gap-1 mt-0.5">
              <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: '#DC2626', background: '#DC262615' }}>Prosecution Counsel</span>
              <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-violet-100 text-violet-700">AI Counsel</span>
            </div>
          </div>
          <Lock size={12} className="text-slate-400" />
        </div>
        {msgs.slice(0, Math.min(n + 1, 4)).map(([who, t], i) => (
          <div key={i} className={`flex ${who === 'me' ? 'justify-end' : 'justify-start'} gap-1.5 items-end`} style={pop(0)}>
            {who === 'ai' && <span className="w-6 h-6 rounded-md flex-shrink-0 flex items-center justify-center text-[7px] font-extrabold" style={{ background: '#DC262622', color: '#DC2626' }}>AO</span>}
            <div className={`max-w-[78%] px-2.5 py-2 text-[10.5px] leading-snug ${who === 'me' ? 'text-white rounded-[12px_12px_4px_12px]' : 'text-slate-700 bg-white border border-slate-200 rounded-[12px_12px_12px_4px]'}`}
              style={who === 'me' ? { background: 'linear-gradient(135deg,#6366F1,#4F46E5)' } : undefined}>{t}</div>
          </div>
        ))}
      </div>
    </Device>
  );
}

// ── Nkechi (from components/chat/Nkechi.jsx) ──────────────────────────────
let uid = 0;
function NkechiMascot({ size = 32 }) {
  const id = `nka${++uid}`;
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className="flex-shrink-0">
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FEF3C7" /><stop offset="100%" stopColor="#FCE7F3" /></linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F97316" /><stop offset="55%" stopColor="#EC4899" /><stop offset="100%" stopColor="#A855F7" /></linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#10B981" /><stop offset="100%" stopColor="#0D9488" /></linearGradient>
        <clipPath id={`${id}c`}><circle cx="60" cy="60" r="58" /></clipPath>
      </defs>
      <circle cx="60" cy="60" r="58" fill={`url(#${id}bg)`} />
      <g clipPath={`url(#${id}c)`}>
        <path d="M18 120 C22 92 40 86 60 86 C80 86 98 92 102 120 Z" fill={`url(#${id}d)`} />
        <path d="M44 88 L60 104 L76 88" fill="none" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
        <rect x="52" y="74" width="16" height="14" rx="6" fill="#7C4A21" />
        <ellipse cx="60" cy="62" rx="21" ry="23" fill="#8D5524" />
        <circle cx="38.5" cy="70" r="3.2" fill="#FBBF24" /><circle cx="81.5" cy="70" r="3.2" fill="#FBBF24" />
        <ellipse cx="51.5" cy="61" rx="2.8" ry="3.4" fill="#1F2937" /><ellipse cx="68.5" cy="61" rx="2.8" ry="3.4" fill="#1F2937" />
        <circle cx="52.4" cy="59.8" r="0.9" fill="#fff" /><circle cx="69.4" cy="59.8" r="0.9" fill="#fff" />
        <path d="M47 55 Q51.5 52.5 56 54.5" stroke="#3B2314" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M64 54.5 Q68.5 52.5 73 55" stroke="#3B2314" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <circle cx="46" cy="69" r="3.6" fill="#F472B6" opacity="0.35" /><circle cx="74" cy="69" r="3.6" fill="#F472B6" opacity="0.35" />
        <path d="M52 71.5 Q60 79 68 71.5" stroke="#3B1A0B" strokeWidth="2.2" fill="#fff" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M34 50 C30 30 46 18 62 20 C80 20 92 32 86 50 C78 42 70 40 60 40 C50 40 41 43 34 50 Z" fill={`url(#${id}g)`} />
        <path d="M62 20 C70 8 90 10 96 22 C88 20 80 24 76 30 Z" fill="#F472B6" />
        <path d="M60 22 C50 10 32 12 26 26 C34 23 42 26 46 31 Z" fill="#FB923C" />
        <g transform="translate(80 36)">{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-4.2" rx="2.6" ry="4" fill="#FBCFE8" transform={`rotate(${r})`} />)}<circle r="2.2" fill="#F59E0B" /></g>
      </g>
    </svg>
  );
}

function ChatPhone({ thread }) {
  const n = useTick(1700);
  const shown = [];
  let t = 0;
  for (const m of thread) {
    if (m.nk) { if (n > t) shown.push({ typing: true, key: `t${t}` }); t += 1; }
    if (n > t) { if (shown.at(-1)?.typing) shown.pop(); shown.push(m); }
    t += 1;
  }
  return (
    <Device title="Sunrise Estate chat" sub="248 members · Nkechi is here 🌸" tab={3}>
      <div className="p-3 flex flex-col justify-end h-full gap-1.5">
        {shown.map((m, i) => m.typing ? (
          <div key={m.key} className="flex items-end gap-1.5" style={pop(0)}>
            <NkechiMascot size={26} />
            <div className="px-3 py-2 rounded-2xl rounded-bl-md flex items-center gap-1.5 border border-amber-200" style={{ background: 'linear-gradient(135deg,#FFFBEB,#FDF2F8)' }}>
              <span className="text-[10px] font-medium text-amber-700">Nkechi is typing</span>
              {[0, 150, 300].map((d) => <span key={d} className="w-1 h-1 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: `${d}ms` }} />)}
            </div>
          </div>
        ) : m.me ? (
          <div key={i} className="flex justify-end" style={pop(0)}>
            <div className="px-3 py-2 text-[11px] leading-snug text-white rounded-2xl rounded-br-md max-w-[80%]" style={{ background: 'linear-gradient(135deg,#6366F1,#4F46E5)' }}>
              {m.text.split(/(@Nkechi)/).map((p, k) => p === '@Nkechi' ? <span key={k} className="font-semibold px-0.5 rounded bg-white/20">@Nkechi</span> : p)}
            </div>
          </div>
        ) : m.nk ? (
          <div key={i} className="flex items-end gap-1.5" style={pop(0)}>
            <NkechiMascot size={26} />
            <div className="max-w-[80%]">
              <div className="text-[9.5px] font-semibold flex items-center gap-1 mb-0.5 pl-0.5" style={{ color: '#D97706' }}>Nkechi
                <span className="text-[7px] font-bold px-1 py-px rounded-full text-white" style={{ background: 'linear-gradient(90deg,#F97316,#EC4899)' }}>AI</span></div>
              <div className="px-3 py-2 text-[11px] leading-snug text-amber-950 rounded-2xl rounded-bl-md border border-amber-200" style={{ background: 'linear-gradient(135deg,#FFFBEB,#FDF2F8)' }}>{m.text}</div>
            </div>
          </div>
        ) : (
          <div key={i} className="flex items-end gap-1.5" style={pop(0)}>
            <span className="w-[26px] h-[26px] rounded-full bg-emerald-100 text-emerald-700 text-[9px] font-bold flex items-center justify-center">{m.init}</span>
            <div className="max-w-[80%]">
              <div className="text-[9.5px] font-semibold text-slate-500 mb-0.5 pl-0.5">{m.name}</div>
              <div className="px-3 py-2 text-[11px] leading-snug text-slate-900 bg-white rounded-2xl rounded-bl-md border border-slate-200/80">{m.text}</div>
            </div>
          </div>
        ))}
        <div className="mt-1 rounded-full bg-white border border-slate-200 px-3 py-2 text-[10px] text-slate-400 flex items-center justify-between">Message the group… <Send size={12} className="text-indigo-400" /></div>
      </div>
    </Device>
  );
}

const NK_HELLO = [
  { name: 'Amaka E.', init: 'AE', text: 'Good morning everyone ☀️' },
  { me: true, text: '@Nkechi when is the residents meeting?' },
  { nk: true, text: 'Saturday, 10am at the clubhouse, my dear! And the generator poll closes Friday o, go and vote 🗳️' },
  { me: true, text: 'Thank you Nkechi 💚' },
];
const NK_RULES = [
  { me: true, text: '@Nkechi can I park on the street overnight?' },
  { nk: true, text: 'Ehn, no o! The estate constitution says no street parking after 10pm. Use the visitors’ bay instead 🚗' },
  { me: true, text: 'And pets?' },
  { nk: true, text: 'Pets are welcome, but dogs must be on a lead in common areas. No wahala!' },
];

// ── FM radio (Podcasts.jsx · "AreaConnector FM · Live") ────────────────────
function FmPhone() {
  const n = useTick(450);
  const bars = Array.from({ length: 16 }, (_, i) => 20 + ((i * 37 + n * 23) % 70));
  return (
    <Device title="Podcasts & FM" sub="Live rooms, mixtapes, FM shows." tab={4}>
      <div className="p-3 space-y-2.5">
        <div className="text-[8.5px] font-extrabold text-slate-400 uppercase tracking-[0.1em]">Live right now</div>
        <div className="rounded-[18px] p-3.5 text-white" style={{ background: 'linear-gradient(135deg,#7C3AED,#DB2777)' }}>
          <div className="flex items-center gap-1.5 text-[8.5px] font-extrabold tracking-[0.14em] uppercase opacity-90"><span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> AreaConnector FM · Live</div>
          <div className="mt-1.5 text-[15px] font-extrabold leading-tight">Friday Night Vibes with DJ Kels</div>
          <div className="text-[10px] opacity-80">Afrobeats & old school · Sunrise Estate</div>
          <div className="mt-3 h-10 flex items-end gap-[3px]">
            {bars.map((h, i) => <span key={i} className="flex-1 rounded-full bg-white/80 transition-all duration-300" style={{ height: `${h}%` }} />)}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="flex items-center gap-1 text-[10px] font-semibold"><Headphones size={12} /> {38 + (n % 9)} listening</span>
            <span className="rounded-full bg-white text-violet-700 text-[10px] font-bold px-3 py-1">Tune in</span>
          </div>
        </div>
        <div className="text-[8.5px] font-extrabold text-slate-400 uppercase tracking-[0.1em] pt-1">Coming up on AreaConnector FM</div>
        {[['Sunday Praise Hour', 'Sun · 8:00 AM', '#F59E0B'], ['Estate Gist with Nkechi', 'Mon · 7:00 PM', '#EC4899'], ['Kids Story Time', 'Wed · 5:00 PM', '#10B981']].map(([t, w, c], i) => (
          <div key={t} className="rounded-[14px] bg-white border border-slate-200 p-2.5 flex items-center gap-2.5" style={pop(0.2 + i * 0.12)}>
            <span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${c}1f`, color: c }}><Radio size={15} /></span>
            <div className="flex-1"><div className="text-[11px] font-semibold text-slate-900">{t}</div><div className="text-[9.5px] text-slate-400">{w}</div></div>
          </div>
        ))}
      </div>
    </Device>
  );
}

// ── Buzz a neighbour (Neighbours.jsx) ─────────────────────────────────────
function BuzzPhone() {
  const n = useTick(2400);
  const sel = Math.min(n, 2);
  const BUZZES = [['👋', 'Check in', '“Just checking up on you”'], ['😊', 'Say hello', 'A friendly hello'], ['💛', 'Thinking of you', 'Let them know you care']];
  return (
    <Device title="Neighbours" sub="Call or buzz anyone on your site" tab={4}>
      <div className="p-3 space-y-2">
        {[['Mama Ngozi', 'Block C · 12', 'MN'], ['Mr. Bello', 'Block A · 3', 'MB']].map(([nm, u, i]) => (
          <div key={nm} className="rounded-[14px] bg-white border border-slate-200 p-2.5 flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-pink-100 text-pink-700 text-[10px] font-bold flex items-center justify-center">{i}</span>
            <div className="flex-1"><div className="text-[11.5px] font-semibold text-slate-900">{nm}</div><div className="text-[9.5px] text-slate-400">{u}</div></div>
            <span className="w-7 h-7 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center"><PhoneCall size={13} /></span>
          </div>
        ))}
        <div className="rounded-[18px] bg-white border border-slate-200 p-3 shadow-lg" style={pop(0.2)}>
          <div className="text-[12px] font-bold text-slate-900">Buzz Mama Ngozi</div>
          <div className="text-[9.5px] text-slate-400 mb-2">A gentle nudge, no call needed</div>
          {BUZZES.map(([e, l, s], i) => (
            <div key={l} className="flex items-center gap-2.5 rounded-xl p-2 mb-1 border transition-all duration-500" style={i === sel ? { borderColor: '#EC4899', background: '#FDF2F8' } : { borderColor: '#F1F5F9' }}>
              <span className="text-[18px]">{e}</span>
              <div><div className="text-[11px] font-semibold text-slate-900">{l}</div><div className="text-[9.5px] text-slate-400">{s}</div></div>
            </div>
          ))}
          <div className="mt-1.5 rounded-xl py-2 text-center text-[11px] font-bold text-white transition-all duration-500" style={{ background: n >= 3 ? '#059669' : '#EC4899' }}>
            {n >= 3 ? '✓ Buzz sent to Mama Ngozi' : 'Send buzz'}
          </div>
        </div>
      </div>
    </Device>
  );
}

// ── Household (Household.jsx) ─────────────────────────────────────────────
function HouseholdPhone() {
  const n = useTick(1800);
  const PERMS = [[UserCheck, 'Visitors', '#6366F1'], [CreditCard, 'Payments', '#10B981'], [MessageSquare, 'Chat', '#3B82F6'], [Music, 'Community', '#8B5CF6'], [ShoppingBag, 'Marketplace', '#F59E0B'], [PhoneCall, 'Neighbours', '#EC4899']];
  const on = [true, n >= 2, true, true, n >= 3, true];
  return (
    <Device title="My household" sub="Family members never pay extra" tab={4}>
      <div className="p-3 space-y-2">
        {[['Ada Okafor', 'Head of household', 'AO', '#6366F1'], ['Chidi Okafor', 'Spouse', 'CO', '#10B981'], ['Ifeoma Okafor', 'Child · 17', 'IO', '#F59E0B']].map(([nm, r, i, c], k) => (
          <div key={nm} className="rounded-[14px] bg-white border p-2.5 flex items-center gap-2.5" style={{ borderColor: k === 2 ? `${PRIMARY}66` : '#E2E8F0' }}>
            <span className="w-8 h-8 rounded-full text-white text-[10px] font-bold flex items-center justify-center" style={{ background: c }}>{i}</span>
            <div className="flex-1"><div className="text-[11.5px] font-semibold text-slate-900">{nm}</div><div className="text-[9.5px] text-slate-400">{r}</div></div>
            {k === 2 && <span className="text-[8.5px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">Editing</span>}
          </div>
        ))}
        <div className="rounded-[16px] bg-white border border-slate-200 p-3" style={pop(0.2)}>
          <div className="text-[11px] font-bold text-slate-900 mb-1.5">What Ifeoma can use</div>
          {PERMS.map(([I, l, c], k) => (
            <div key={l} className="flex items-center gap-2.5 py-1">
              <span className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${c}1a`, color: c }}><I size={12} /></span>
              <span className="flex-1 text-[11px] text-slate-700">{l}</span>
              <span className="w-8 h-[18px] rounded-full p-[2px] transition-all duration-500" style={{ background: on[k] ? '#10B981' : '#CBD5E1' }}>
                <span className="block w-[14px] h-[14px] rounded-full bg-white transition-all duration-500" style={{ transform: `translateX(${on[k] ? 14 : 0}px)` }} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </Device>
  );
}

// ── Polls (Lounge "Active polls") ─────────────────────────────────────────
function PollPhone() {
  const n = useTick(1300);
  const k = Math.min(n, 6);
  const yes = 42 + k * 9, no = 18 + k * 3, total = yes + no;
  return (
    <Device title="Polls" sub="Everyone on site gets a vote" tab={4}>
      <div className="p-3 space-y-2.5">
        <div className="rounded-[18px] bg-white border border-slate-200 p-3.5">
          <div className="flex items-center gap-1.5 text-[9px] font-bold text-violet-600 uppercase tracking-wider"><BarChart3 size={12} /> Active poll · closes Friday</div>
          <div className="mt-1.5 text-[14px] font-bold text-slate-900 leading-snug">Extend generator hours to midnight?</div>
          <div className="text-[10px] text-slate-400">From management · cost shared in service charge</div>
          {[['Yes, extend to midnight', yes, '#10B981'], ['No, keep 10pm', no, '#94A3B8']].map(([l, v, c], i) => (
            <div key={l} className="mt-2.5">
              <div className="relative h-9 rounded-xl border overflow-hidden" style={{ borderColor: i === 0 && n >= 1 ? c : '#E2E8F0' }}>
                <div className="absolute inset-y-0 left-0 transition-all duration-700" style={{ width: `${(v / total) * 100}%`, background: `${c}26` }} />
                <div className="relative h-full flex items-center justify-between px-3 text-[11px] font-semibold text-slate-800">
                  <span className="flex items-center gap-1.5">{i === 0 && n >= 1 && <CheckCircle2 size={13} style={{ color: c }} />}{l}</span>
                  <span>{Math.round((v / total) * 100)}%</span>
                </div>
              </div>
            </div>
          ))}
          <div className="mt-2.5 text-[10px] text-slate-400">{total} votes · results update live</div>
        </div>
        <div className="rounded-[18px] bg-white border border-slate-200 p-3.5 opacity-90">
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Closed</div>
          <div className="mt-1 text-[12px] font-semibold text-slate-900">Paint the main gate green?</div>
          <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full w-[68%] rounded-full bg-emerald-500" /></div>
          <div className="mt-1 text-[10px] text-slate-500">68% voted yes · 214 votes</div>
        </div>
      </div>
    </Device>
  );
}

const PHONES = {
  'court-file': CourtFilePhone,
  'court-jury': CourtJuryPhone,
  'court-verdict': CourtVerdictPhone,
  lawyer: LawyerPhone,
  'nkechi-hello': () => <ChatPhone thread={NK_HELLO} />,
  'nkechi-rules': () => <ChatPhone thread={NK_RULES} />,
  fm: FmPhone,
  buzz: BuzzPhone,
  household: HouseholdPhone,
  polls: PollPhone,
};

export default function ExtraPhone({ id }) {
  const C = PHONES[id];
  return C ? <C /> : null;
}
