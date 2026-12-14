import { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck, Instagram, Play, Sparkles, Tag, Shield } from 'lucide-react';
import Seo from '../components/Seo';
import { API } from '../lib/blog';

// area-connector.com/links: the Instagram "link in bio" page. Big trial and
// demo buttons first, then the latest posts, each opening the page it's
// about. Every link is tagged (utm_*) so admin → Visitor insights shows
// what Instagram brings in. Rendered without the site's navbar, footer or
// intro, so it opens fast from the Instagram app.

const tag = (href, content) => {
  const u = new URL(href, 'https://area-connector.com');
  u.searchParams.set('utm_source', 'instagram');
  u.searchParams.set('utm_medium', 'social');
  u.searchParams.set('utm_campaign', 'link_in_bio');
  u.searchParams.set('utm_content', content);
  return `${u.pathname}${u.search}${u.hash}`;
};

const MAIN = [
  { href: '/get-started', label: 'Start your 14-day free trial', sub: 'No card needed. Set up your estate in minutes.', icon: Sparkles, primary: true, content: 'trial' },
  { href: '/contact#book-demo', label: 'Book a free 15-minute demo', sub: 'See it on a call with the founder.', icon: CalendarCheck, content: 'demo' },
];
const MORE = [
  { href: '/estates', label: 'For estates', icon: Shield, content: 'estates' },
  { href: '/pricing', label: 'Pricing', icon: Tag, content: 'pricing' },
];

export default function Links() {
  const [posts, setPosts] = useState(null);
  useEffect(() => {
    let live = true;
    fetch(`${API}/social/links`).then((r) => r.json()).then((d) => live && setPosts(d.posts || [])).catch(() => live && setPosts([]));
    return () => { live = false; };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 via-white to-white">
      <Seo title="AreaConnector · Links" description="Start your free trial, book a demo, and see our latest posts." path="/links" noindex />
      <div className="mx-auto max-w-md px-4 pt-10 pb-12">
        <header className="text-center">
          <img src="/logo-512.png" alt="AreaConnector" width="80" height="80" className="mx-auto h-20 w-20 rounded-2xl shadow-lg shadow-brand-500/20" />
          <h1 className="mt-4 text-[22px] font-bold text-slate-900">AreaConnector</h1>
          <p className="mt-1 text-[14px] text-slate-600">Visitor passes, gate security and dues collection for Lagos estates.</p>
          <a href="https://www.instagram.com/areaconnector/" className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-medium text-slate-500 hover:text-slate-800">
            <Instagram size={13} /> @areaconnector
          </a>
        </header>

        <nav className="mt-7 space-y-3">
          {MAIN.map(({ href, label, sub, icon: Icon, primary, content }) => (
            <a key={href} href={tag(href, content)}
              className={`group flex items-center gap-3 rounded-2xl px-4 py-3.5 transition active:scale-[.99] ${primary ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700' : 'bg-white text-slate-900 ring-1 ring-slate-200 hover:ring-brand-400'}`}>
              <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${primary ? 'bg-white/15' : 'bg-brand-50 text-brand-700'}`}><Icon size={19} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold">{label}</span>
                <span className={`block text-[12.5px] ${primary ? 'text-white/80' : 'text-slate-500'}`}>{sub}</span>
              </span>
              <ArrowRight size={18} className="flex-shrink-0 transition group-hover:translate-x-0.5" />
            </a>
          ))}
          <div className="grid grid-cols-2 gap-3">
            {MORE.map(({ href, label, icon: Icon, content }) => (
              <a key={href} href={tag(href, content)} className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 text-[13.5px] font-semibold text-slate-800 ring-1 ring-slate-200 hover:ring-brand-400">
                <Icon size={15} className="text-brand-600" /> {label}
              </a>
            ))}
          </div>
        </nav>

        <section className="mt-9">
          <h2 className="text-[13px] font-semibold uppercase tracking-wide text-slate-500">Latest posts</h2>
          <p className="text-[12.5px] text-slate-400">Tap a post to read more about it.</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {posts === null
              ? Array.from({ length: 4 }, (_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-slate-100" />)
              : posts.map((p) => (
                <a key={p.id} href={tag(p.href, `post_${p.format}`)} className="group overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition hover:ring-brand-400">
                  <div className="relative aspect-square bg-slate-100">
                    {p.image && <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" />}
                    {p.video && <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white"><Play size={11} fill="currentColor" /></span>}
                  </div>
                  <div className="p-2.5">
                    <p className="line-clamp-2 text-[12.5px] font-medium leading-snug text-slate-800">{p.title}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-brand-700">{p.cta} <ArrowRight size={11} /></p>
                  </div>
                </a>
              ))}
          </div>
          {posts?.length === 0 && <p className="mt-2 text-center text-[13px] text-slate-500">New posts will show up here.</p>}
        </section>

        <footer className="mt-10 text-center text-[12px] text-slate-400">
          <a href={tag('/', 'home')} className="font-medium text-slate-500 hover:text-slate-800">area-connector.com</a>
        </footer>
      </div>
    </div>
  );
}
