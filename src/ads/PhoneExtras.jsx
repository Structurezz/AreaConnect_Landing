import {
  Wallet, Receipt, Megaphone, Users, LogIn, LogOut, CalendarClock, ShieldCheck, Wifi, UserPlus, Pin, ChevronRight,
} from 'lucide-react';

// Below-the-fold dashboard sections for the email GIFs: the phones scroll down
// into these, then back up. Same card styles as the landing mockups.

const Head = ({ title, link, color }) => (
  <div className="flex items-end justify-between mb-1.5">
    <div className="text-[11px] font-semibold text-slate-900 tracking-tight">{title}</div>
    {link && <span className="text-[8.5px] font-semibold" style={{ color }}>{link} ↗</span>}
  </div>
);
const Pill = ({ children, bg, text }) => (
  <span className="inline-flex items-center h-4 px-1.5 rounded-full text-[7.5px] font-semibold flex-shrink-0" style={{ background: bg, color: text }}>{children}</span>
);
const Row = ({ I, c, t, s, right }) => (
  <div className="relative flex items-center gap-2 px-1.5 py-1.5 rounded-xl">
    <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${c}1F` }}><I size={11} style={{ color: c }} /></span>
    <div className="flex-1 min-w-0 leading-tight">
      <div className="text-[10px] font-semibold text-slate-900 truncate">{t}</div>
      <div className="text-[8.5px] text-slate-500 truncate">{s}</div>
    </div>
    {right}
  </div>
);
const Card = ({ children, className = '' }) => <div className={`rounded-[14px] bg-white border border-slate-200/70 p-1 ${className}`}>{children}</div>;
const PAID = <Pill bg="#ECFDF5" text="#047857">Paid</Pill>;

export function MatesExtra() {
  return (
    <>
      <div>
        <Head title="Payments" link="All bills" color="#4F46E5" />
        <Card>
          <Row I={Wallet} c="#10B981" t="November service charge" s="₦25,000 · receipt sent" right={PAID} />
          <Row I={Receipt} c="#F59E0B" t="December estate levy" s="₦10,000 · due 15 Dec" right={<Pill bg="#FEF3C7" text="#B45309">Due</Pill>} />
        </Card>
      </div>
      <div>
        <Head title="Notices" link="All" color="#4F46E5" />
        <Card>
          <Row I={Pin} c="#6366F1" t="Estate AGM — Saturday, 10am" s="Pinned by management" right={<span className="text-[8px] text-slate-400">1d</span>} />
          <Row I={Megaphone} c="#EF4444" t="Water off tomorrow 10am–2pm" s="Notice from management" right={<span className="text-[8px] text-slate-400">3h</span>} />
        </Card>
      </div>
      <div>
        <Head title="My household" />
        <Card className="flex items-center gap-2 px-2 py-2">
          <div className="flex -space-x-1.5">
            {[['A', '#6366F1'], ['T', '#EC4899'], ['K', '#F59E0B']].map(([l, c]) => (
              <span key={l} className="w-6 h-6 rounded-full border-2 border-white text-white text-[9px] font-bold flex items-center justify-center" style={{ background: c }}>{l}</span>
            ))}
          </div>
          <div className="flex-1 leading-tight"><div className="text-[10px] font-semibold text-slate-900">3 members</div><div className="text-[8.5px] text-slate-500">Each with their own permissions</div></div>
          <ChevronRight size={11} className="text-slate-300" />
        </Card>
      </div>
    </>
  );
}

export function GuardExtra() {
  const log = [
    [LogIn, '#10B981', 'Tunde Adeyemi', 'In · Block C · 4', '19:02'],
    [LogOut, '#94A3B8', 'Chioma Obi', 'Out · Block A · 2', '18:40'],
    [LogIn, '#10B981', 'Plumber · Emeka', 'In · Block B · 7', '17:15'],
    [LogOut, '#94A3B8', 'Jumia Rider', 'Out · Block C · 1', '13:20'],
  ];
  return (
    <>
      <div className="rounded-xl bg-white border border-slate-200/70 p-2.5">
        <div className="flex items-center justify-between mb-1"><span className="text-[10.5px] font-semibold text-slate-900">Entry log</span><span className="text-[7.5px] font-semibold text-blue-600">See all ↗</span></div>
        {log.map(([I, c, n, s, tm]) => (
          <div key={n} className="flex items-center gap-2 py-1.5 border-t border-slate-100 first:border-0">
            <span className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${c}1F` }}><I size={10} style={{ color: c }} /></span>
            <div className="flex-1 min-w-0 leading-tight"><div className="text-[9.5px] font-semibold text-slate-900 truncate">{n}</div><div className="text-[7.5px] text-slate-400 truncate">{s}</div></div>
            <span className="text-[8px] font-semibold text-slate-500">{tm}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white border border-slate-200/70 p-2.5">
        <div className="text-[10.5px] font-semibold text-slate-900 mb-1">Expected tonight</div>
        <div className="flex items-center gap-2 py-1">
          <span className="w-6 h-6 rounded-lg flex items-center justify-center bg-indigo-50"><CalendarClock size={10} className="text-indigo-600" /></span>
          <div className="flex-1 leading-tight"><div className="text-[9.5px] font-semibold text-slate-900">Kola Bello</div><div className="text-[7.5px] text-slate-400">Friend · for Femi K. · Block B · 3</div></div>
          <Pill bg="#EEF2FF" text="#4338CA">19:10</Pill>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1 py-1 text-[7.5px] text-slate-400"><ShieldCheck size={9} /> Guards see today’s passes only</div>
    </>
  );
}

export function AdminExtra() {
  return (
    <>
      <div>
        <Head title="Payments · November" link="Payments" color="#059669" />
        <Card className="p-2">
          <div className="flex items-end justify-between px-1">
            <div className="leading-tight"><div className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-400">Collected</div><div className="text-[16px] font-bold text-slate-900">₦2.4M</div></div>
            <span className="text-[9px] font-bold text-emerald-600">82%</span>
          </div>
          <div className="mx-1 mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full rounded-full bg-emerald-500" style={{ width: '82%' }} /></div>
          <div className="mt-1.5">
            <Row I={Wallet} c="#10B981" t="Ada Okafor paid ₦25,000" s="Service charge · receipt sent" right={<span className="text-[8px] text-slate-400">now</span>} />
            <Row I={Wallet} c="#10B981" t="Emeka N. paid ₦25,000" s="Service charge · receipt sent" right={<span className="text-[8px] text-slate-400">2h</span>} />
          </div>
        </Card>
      </div>
      <div>
        <Head title="Residents" link="Residents" color="#059669" />
        <Card>
          <Row I={UserPlus} c="#6366F1" t="Ada Okafor joined" s="Block C · Unit 4 · invited by you" right={<span className="text-[8px] text-slate-400">1h</span>} />
          <Row I={Users} c="#0EA5E9" t="248 residents · 96 units" s="12 households added this month" right={<ChevronRight size={11} className="text-slate-300" />} />
        </Card>
      </div>
      <div>
        <Head title="Guards on duty" />
        <Card>
          {[['Musa', 'Gate 2 · evening shift'], ['Ibrahim', 'Main gate · evening shift']].map(([n, s]) => (
            <Row key={n} I={ShieldCheck} c="#1D4ED8" t={n} s={s} right={<span className="inline-flex items-center gap-0.5 text-[7.5px] font-semibold text-emerald-700"><Wifi size={8} /> Online</span>} />
          ))}
        </Card>
      </div>
      <div className="h-2" />
    </>
  );
}
