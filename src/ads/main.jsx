import ReactDOM from 'react-dom/client';
import '../index.css';
import Ad, { ADS } from './Ad';
import Reel from './Reel';
import AreaMatesPhone from '../components/mockups/AreaMatesPhone';
import GuardPhone from '../components/mockups/GuardPhone';
import FeaturePhone from '../components/mockups/FeaturePhones';
import SectorPhone from '../components/mockups/SectorPhone';
import { MatesExtra, GuardExtra, AdminExtra } from './PhoneExtras';
import { useEffect, useState } from 'react';
import SocialPost, { decodeSpec } from './SocialPost';

const q = new URLSearchParams(location.search);
const i = Number(q.get('ad') || 0);
const reel = q.has('reel');
// ?phone=mates|guard|admin|sector-<type> — one real landing phone on its own, for
// email GIF recording (sector-school, sector-hotel… are Tunde's pitch GIFs)
const PHONE = {
  mates: () => <AreaMatesPhone extra={<MatesExtra />} />,
  guard: () => <GuardPhone chips={false} extra={<GuardExtra />} />,
  admin: () => <FeaturePhone id="admin" extra={<AdminExtra />} />,
}[q.get('phone')] || (/^sector-/.test(q.get('phone') || '') ? () => <SectorPhone id={q.get('phone').slice(7)} /> : null);
const Phone = PHONE && (() => (
  <div id="phone" className="bg-white flex items-center justify-center" style={{ width: 380, height: 660 }}>
    {/* keep sections full height so the screen overflows and can scroll; hide landing-page floating chips */}
    <style>{'#phone .overflow-hidden.flex-1 > *, #phone .overflow-hidden.flex-1 > * > * { flex-shrink: 0 !important } #phone .animate-float, #phone .animate-float-delayed, #phone .animate-float-slow, #phone .about-spin { display: none }'}</style>
    <PHONE />
  </div>
));
// ?social=<base64url spec> — a social post for the API renderer and the
// admin's live preview. The admin iframe sends edits by postMessage so the
// preview updates without reloading.
const ADMIN_ORIGIN = /^https:\/\/([a-z0-9-]+\.)?area-connector\.com$|^https:\/\/[a-z0-9-]+\.up\.railway\.app$|^http:\/\/localhost:\d+$/;
function Social() {
  const [spec, setSpec] = useState(() => { try { return decodeSpec(q.get('social')); } catch { return null; } });
  const [key, setKey] = useState(0);
  useEffect(() => {
    const on = (e) => {
      if (!ADMIN_ORIGIN.test(e.origin) || e.data?.type !== 'social-spec') return;
      setSpec(e.data.spec);
      setKey((k) => k + 1); // replay the entrance animations
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);
  return spec ? <SocialPost key={key} spec={spec} /> : <p style={{ padding: 24, fontFamily: 'sans-serif' }}>Bad spec</p>;
}

ReactDOM.createRoot(document.getElementById('root')).render(q.has('social') ? <Social /> : Phone ? <Phone /> : reel ? <Reel /> : <Ad ad={ADS[i]} />);
