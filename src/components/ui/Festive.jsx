import { useEffect, useState } from 'react';

// Christmas season: Dec 1 → Jan 6 (Twelfth Night). Decided on the client so
// the prerendered HTML stays the same all year and it switches off by itself.
function inSeason(d = new Date()) {
  const m = d.getMonth(), day = d.getDate();
  return m === 11 || (m === 0 && day <= 6);
}

export function useFestive() {
  const [on, setOn] = useState(false);
  useEffect(() => { setOn(inSeason()); }, []);
  return on;
}

// Deterministic flake layout so it doesn't reshuffle on re-render.
const FLAKES = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 4 + ((i * 7) % 6),
  dur: 9 + ((i * 13) % 9),
  delay: -((i * 11) % 17),
  drift: ((i % 5) - 2) * 14,
  opacity: 0.45 + ((i * 3) % 5) / 10,
}));

export function Snowfall() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {FLAKES.map((f, i) => (
        <span key={i} className="xmas-flake"
          style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.opacity,
            animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, '--drift': `${f.drift}px` }} />
      ))}
    </div>
  );
}

const BULBS = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6'];

// A swag of twinkling fairy lights hung just under the floating navbar.
export function FairyLights() {
  const n = 28;
  return (
    <div aria-hidden className="absolute top-[4.6rem] inset-x-0 h-8 pointer-events-none overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 10">
        <path d={Array.from({ length: 7 }, (_, i) => `${i ? '' : 'M0,1 '}Q${i * 14.3 + 7.15},7 ${(i + 1) * 14.3},1`).join(' ')}
          fill="none" stroke="#334155" strokeWidth="1.5" vectorEffect="non-scaling-stroke" opacity=".5" />
      </svg>
      {Array.from({ length: n }, (_, i) => {
        const x = (i + 0.5) / n;                 // 0..1 across the width
        const seg = (x * 7) % 1;                 // position within one swag
        const y = 10 + 120 * seg * (1 - seg);      // follow the wire (% of height)
        return (
          <span key={i} className="xmas-bulb"
            style={{ left: `${x * 100}%`, top: `${y}%`, background: BULBS[i % BULBS.length],
              color: BULBS[i % BULBS.length], animationDelay: `${(i % 4) * 0.4}s` }} />
        );
      })}
    </div>
  );
}

export function XmasPill() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur border border-red-200 shadow-sm pl-1.5 pr-3 py-1 text-xs text-slate-600">
      <span className="rounded-full bg-red-600 text-white text-[10px] font-semibold px-2 py-0.5">🎄 Merry Christmas</span>
      Season’s greetings from the AreaConnector team
    </span>
  );
}
