import { useEffect, useState } from 'react';
import './Splash.css';

const LAMA = 2900;      // ms, as in the prototype
const LAMA_DIAM = 900;  // ms, when the user asks for reduced motion
const PUDAR = 500;      // ms, fade out

const BINTANG = [
  [40, 60, 1.8, 0], [330, 40, 1.6, 0.6], [300, 170, 1.2, 1.1],
  [70, 210, 1.4, 0.3], [200, 20, 1.2, 0.9], [360, 250, 1.6, 1.4],
];
const DAUN = [
  ['M60 58 Q26 40 10 74 Q32 52 60 58 Z', '#2F8A5E'], ['M60 58 Q94 40 110 74 Q88 52 60 58 Z', '#2F8A5E'],
  ['M60 58 Q36 22 14 40 Q38 34 60 58 Z', '#44A477'], ['M60 58 Q84 22 106 40 Q82 34 60 58 Z', '#44A477'],
  ['M60 58 Q44 34 38 14 Q54 32 60 58 Z', '#6FBF8E'], ['M60 58 Q76 34 82 14 Q66 32 60 58 Z', '#6FBF8E'],
  ['M60 58 Q54 30 60 6 Q66 30 60 58 Z', '#A4D3AB'],
];
const KURMA = [[53, 65], [50, 70], [55, 71], [67, 65], [70, 70], [65, 71]];

/** Opening animation shown once when the app opens. Tap to skip. */
export default function Splash() {
  const [tahap, setTahap] = useState('tampil'); // tampil -> pergi -> selesai

  useEffect(() => {
    const diam = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setTahap('pergi'), diam ? LAMA_DIAM : LAMA);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (tahap !== 'pergi') return undefined;
    const t = setTimeout(() => setTahap('selesai'), PUDAR);
    return () => clearTimeout(t);
  }, [tahap]);

  if (tahap === 'selesai') return null;

  return (
    <button
      type="button"
      className={`splash${tahap === 'pergi' ? ' pergi' : ''}`}
      aria-label="Mashraf, tumbuh dari dalam. Ketuk untuk lewati."
      onClick={() => setTahap('pergi')}
    >
      <svg aria-hidden="true" viewBox="0 0 390 420" width="390" height="420">
        {BINTANG.map(([cx, cy, r, d]) => (
          <circle key={`${cx}-${cy}`} className="sp-bintang" cx={cx} cy={cy} r={r} fill="#F2E6C6" style={{ animationDelay: `${d}s` }} />
        ))}
        <circle className="sp-cincin" cx="195" cy="190" r="118" fill="none" stroke="#F2E9D2" strokeWidth="10" />
        <circle className="sp-bulan" cx="195" cy="190" r="96" fill="#F2E9D2" />
        <g className="sp-tanah"><path d="M-400 352 Q195 318 790 352 L790 1600 L-400 1600 Z" fill="#0F4A35" /></g>
        <ellipse className="sp-benih" cx="195" cy="336" rx="7" ry="9" fill="#8A6A3C" />
        <g transform="translate(195 340) scale(1.6) translate(-60 -132)">
          <g className="sp-batang"><path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#7A5A2E" /></g>
          <g className="sp-daun">{DAUN.map(([d, fill]) => <path key={d} d={d} fill={fill} />)}</g>
          <g className="sp-kurma">{KURMA.map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill="#E3C17A" />)}</g>
        </g>
      </svg>
      <span className="sp-nama">Mashraf</span>
      <span className="sp-sub">Tumbuh dari dalam.</span>
    </button>
  );
}
