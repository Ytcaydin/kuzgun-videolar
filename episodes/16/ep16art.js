// Dosya #16 "Mühürlü Oda" shared art — Çerkeş, snowy stone mansion, map collector's study
function konakExterior(t, y0 = 1300) {
  let s = `<rect width="${W}" height="${H}" fill="url(#night)"/>` + snowHills(y0 - 150, '#cfd9ea', '#9fb0cc');
  s += `<g transform="translate(540 ${y0})">
    <rect x="-360" y="-520" width="720" height="520" fill="#8a7a6a"/>
    <rect x="-400" y="-560" width="800" height="50" fill="#5a4a3e"/><path d="M-420 -560 L0 -720 L420 -560Z" fill="#4a3a30"/>
    <path d="M-430 -556 L0 -728 L430 -556 L410 -548 L0 -706 L-410 -548Z" fill="#f4f8ff"/>
    ${[...Array(6)].map((_, i) => `<rect x="${-300 + i * 110}" y="-430" width="60" height="90" fill="${i === 3 ? '#1b2238' : '#ffcf6b'}"/><rect x="${-300 + i * 110}" y="-200" width="60" height="90" fill="${i % 2 ? '#ffcf6b' : '#1b2238'}"/>`).join('')}
    <rect x="-60" y="-160" width="120" height="160" fill="#3a2a1c"/>
    ${[...Array(4)].map((_, i) => `<rect x="${30 + i * 12}" y="-430" width="4" height="90" fill="#222"/>`).join('')}
  </g>`;
  return s + snowHills(y0 + 20, '#e6eef9', '#c4d1e6');
}
// speaking tube: brass pipe with a funnel mouth
function speakTube(x, y, s = 1, len = 300, dir = 'up') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-9" y="${dir === 'up' ? -len : 0}" width="18" height="${len}" fill="#b8892e"/>
    <path d="M-34 -10 L34 -10 L16 30 L-16 30Z" fill="#d9a83c" stroke="#8a6420" stroke-width="4"/>
    <ellipse cx="0" cy="-10" rx="34" ry="10" fill="#3a2a10"/></g>`;
}
function pocketWatch(t, x, y, s = 1, hh = 9, mm = 15, cracked = true) {
  const ha = (hh % 12 + mm / 60) * 30, ma = mm * 6;
  let g = `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-12 -150 Q0 -180 12 -150" stroke="#c9a24a" stroke-width="10" fill="none"/><rect x="-14" y="-150" width="28" height="22" fill="#c9a24a"/>
    <circle r="130" fill="#c9a24a"/><circle r="112" fill="#f6f0e0"/>`;
  for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; g += `<rect x="-3" y="-104" width="6" height="18" fill="#333" transform="rotate(${i * 30})"/>`; }
  g += `<rect x="-5" y="-62" width="10" height="66" rx="4" fill="#222" transform="rotate(${ha})"/><rect x="-3.5" y="-92" width="7" height="96" rx="3" fill="#222" transform="rotate(${ma})"/><circle r="9" fill="#222"/>`;
  if (cracked) g += `<path d="M-60 -80 L-10 -20 L-40 30 L10 60 L-5 110 M-10 -20 L50 -50 L95 -30 M-40 30 L-100 40" stroke="#555" stroke-width="3" fill="none"/>`;
  return g + '</g>';
}
// study room interior (front view). o: doorBolt 'closed'|'open', tube, body, dark
function study(t, o = {}) {
  let s = `<rect width="${W}" height="${H}" fill="#5a4a3e"/><rect y="1350" width="${W}" height="570" fill="#3a2a20"/>`;
  for (let i = 0; i < 10; i++) s += `<rect x="0" y="${300 + i * 105}" width="${W}" height="3" fill="#000" opacity=".1"/>`;
  // maps on the wall
  [[170, 520, -4], [380, 470, 3]].forEach(([x, y, r]) => { s += `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-90" y="-70" width="180" height="140" fill="#e9dcb8" stroke="#7a5a36" stroke-width="8"/><path d="M-70 -30 q30 -30 60 0 t60 10 M-60 30 q40 -20 90 10" stroke="#8a6a4a" stroke-width="4" fill="none"/><circle cx="30" cy="0" r="6" fill="#b3202a"/></g>`; });
  // barred window
  s += `<g transform="translate(780 560)"><rect x="-120" y="-150" width="240" height="250" fill="#1b2238"/>${[0, 1, 2, 3].map(i => `<rect x="${-95 + i * 60}" y="-150" width="10" height="250" fill="#333"/>`).join('')}<rect x="-130" y="-160" width="260" height="20" fill="#7a6a5a"/></g>`;
  // door on the left with bolt
  s += `<g transform="translate(150 1060)"><rect x="-110" y="-420" width="220" height="420" fill="#6a4228" stroke="#3a2414" stroke-width="8"/>
    <rect x="70" y="-230" width="46" height="34" fill="#5f6672"/><rect x="${o.doorBolt === 'open' ? 74 : 60}" y="-220" width="${o.doorBolt === 'open' ? 26 : 70}" height="14" rx="5" fill="#9aa2ae"/></g>`;
  // speaking tube on the wall near desk (quiet clue)
  if (o.tube !== false) s += speakTube(620, 860, 1, 520, 'up');
  // desk
  s += `<rect x="330" y="1080" width="520" height="40" fill="#7a5638"/><rect x="350" y="1120" width="30" height="230" fill="#5a3a22"/><rect x="800" y="1120" width="30" height="230" fill="#5a3a22"/>`;
  s += `<rect x="420" y="1040" width="160" height="44" fill="#e9dcb8"/>` + pocketWatch(t, 700, 1050, .26, 9, 15, true);
  if (o.body) s += `<path d="M360 1480 q60 -70 180 -40 q120 30 200 -10 q40 40 -10 70 q-150 40 -370 -20Z" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="16 12"/>`;
  if (o.dark) s += `<rect width="${W}" height="${H}" fill="#05070c" opacity=".55"/><circle cx="500" cy="1000" r="260" fill="url(#lamp)" opacity=".4"/>`;
  return s;
}
const LOOK = {
  suna: { skin: '#f2c8a4', hair: '#5a3020', style: 'bob', glasses: true, topType: 'blazer', top: '#7a5a8a', earrings: true, seed: 1 },
  mahir: { skin: '#dba67e', hair: '#7a746c', style: 'short', mustache: '#5a544c', topType: 'vest', top: '#2f3a4a', lines: true, seed: 2 },
  vedat: { skin: '#e4b48c', hair: '#2b2018', style: 'short', beard: true, topType: 'blazer', top: '#4a3a2a', glasses: false, seed: 3 },
};
