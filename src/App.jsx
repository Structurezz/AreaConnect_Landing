import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback, useRef } from 'react';
import Navbar from './components/layout/Navbar';
import LoadingScreen from './components/ui/LoadingScreen';
import IntroVideo, { INTRO_KEY } from './components/ui/IntroVideo';
import UpdateBanner from './components/ui/UpdateBanner';
import Footer from './components/layout/Footer';
import { trackPageview, trackHeartbeat, noteScroll, resetScroll, installClickTracking, gaPageview } from './lib/visitorBeacon';
import Home from './pages/Home';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';
import Careers from './pages/Careers';
import Press from './pages/Press';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import Security from './pages/Security';
import ProductAdmin from './pages/ProductAdmin';
import ProductMates from './pages/ProductMates';
import ProductGuard from './pages/ProductGuard';
import SectorPage from './pages/SectorPage';
import GetStarted from './pages/GetStarted';
import NotFound from './pages/NotFound';
import Links from './pages/Links';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    // Wait a tick so the target page has rendered before jumping to the anchor.
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 50);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

// Visitor analytics (admin → Visitor insights) + GA4. A pageview per route
// change, then a heartbeat every 15s while the tab is visible, once on hide
// and a final one for the page being left. Clicks on CTAs, app-store,
// WhatsApp, email and outbound links are classified by one delegated
// listener (lib/visitorBeacon.js). Effects never run during the prerender.
function Analytics() {
  const { pathname, search } = useLocation();
  const enteredAt = useRef(Date.now());
  const visibleMs = useRef(0);

  const onPageMs = () =>
    visibleMs.current + (document.visibilityState === 'visible' ? Date.now() - enteredAt.current : 0);

  useEffect(() => {
    enteredAt.current = Date.now();
    visibleMs.current = 0;
    resetScroll();
    // Let the page's <Seo> set document.title before the pageview goes out.
    const t0 = window.setTimeout(() => trackPageview(pathname + search), 0);
    gaPageview(pathname + search);
    // Blog articles set their title once the article loads; sync it early.
    const t = window.setTimeout(() => trackHeartbeat(onPageMs()), 5000);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t);
      trackHeartbeat(onPageMs());
    };
  }, [pathname, search]);

  useEffect(() => {
    installClickTracking();
    // Time on page only counts while the tab is visible.
    const beat = () => {
      if (document.visibilityState !== 'visible') return;
      trackHeartbeat(onPageMs());
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        visibleMs.current += Date.now() - enteredAt.current;
        trackHeartbeat(visibleMs.current);
      } else {
        enteredAt.current = Date.now();
      }
    };
    const id = window.setInterval(beat, 15_000);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('scroll', noteScroll, { passive: true });
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', noteScroll);
    };
  }, []);

  return null;
}

// The router is supplied by the caller: BrowserRouter in main.jsx, and
// StaticRouter in entry-server.jsx when pages are prerendered at build time.
export default function App() {
  // /links (the Instagram link-in-bio page) opens bare and fast: no intro,
  // loader, navbar or footer.
  const bare = useLocation().pathname === '/links';
  const [loading, setLoading] = useState(true);
  const [intro, setIntro] = useState(false);
  const handleDone = useCallback(() => setLoading(false), []);
  const introDone = useCallback(() => { setIntro(false); setLoading(false); }, []);

  // First-time visitors get the video intro instead of the loader. Decided on
  // the client so the prerendered HTML stays identical for everyone.
  useEffect(() => {
    let seen = true;
    try { seen = !!localStorage.getItem(INTRO_KEY); } catch { /* storage blocked */ }
    const conn = navigator.connection;
    const lowData = conn && (conn.saveData || /2g/.test(conn.effectiveType || ''));
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!seen && !lowData && !reduced && !bare) setIntro(true);
  }, []);

  return (
    <>
      {!bare && (intro ? <IntroVideo onDone={introDone} /> : loading && <LoadingScreen onDone={handleDone} />)}
      <ScrollToTop />
      <Analytics />
      {!bare && <Navbar />}
      <main>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/get-started" element={<GetStarted />} />
          <Route path="/features"    element={<Features />} />
          <Route path="/pricing"     element={<Pricing />} />
          <Route path="/about"       element={<About />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="/blog"        element={<Blog />} />
          <Route path="/blog/:slug"  element={<BlogArticle />} />
          <Route path="/careers"     element={<Careers />} />
          <Route path="/press"       element={<Press />} />
          <Route path="/privacy"     element={<Privacy />} />
          <Route path="/terms"       element={<Terms />} />
          <Route path="/cookies"     element={<Cookies />} />
          <Route path="/security"    element={<Security />} />
          <Route path="/admin"       element={<ProductAdmin />} />
          <Route path="/mates"       element={<ProductMates />} />
          <Route path="/guard"       element={<ProductGuard />} />
          <Route path="/estates"     element={<SectorPage key="estate" id="estate" />} />
          <Route path="/universities" element={<SectorPage key="university" id="university" />} />
          <Route path="/schools"     element={<SectorPage key="school" id="school" />} />
          <Route path="/hotels"      element={<SectorPage key="hotel" id="hotel" />} />
          <Route path="/industries"  element={<SectorPage key="industrial" id="industrial" />} />
          <Route path="/hospitals"   element={<SectorPage key="hospital" id="hospital" />} />
          <Route path="/links"       element={<Links />} />
          <Route path="*"            element={<NotFound />} />
        </Routes>
      </main>
      {!bare && <Footer />}
      {!bare && <UpdateBanner />}
    </>
  );
}
