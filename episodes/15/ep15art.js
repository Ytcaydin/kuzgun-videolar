// Dosya #15 "Sürgülü Oda" shared art — Mardin stone mansion, telkari workshop
const STONE = '#d8b27c', STONE2 = '#c49a62', STONE3 = '#a87d4c';
function mardinSkyline(t, y0 = 1100) {
  let s = `<rect width="${W}" height="${H}" fill="url(#dusk)"/>`;
  s += `<rect y="${y0 + 250}" width="${W}" height="${H}" fill="#8f7a5a"/>`; // Mesopotamian plain
  for (let i = 0; i < 12; i++) s += `<rect x="0" y="${y0 + 260 + i * 30}" width="${W}" height="2" fill="#000" opacity=".06"/>`;
  const r = rng(15);
  for (let row = 0; row < 5; row++) {
    const y = y0 - 380 + row * 140;
    for (let i = 0; i < 6; i++) {
      const x = -40 + i * 200 + (row % 2) * 90 + r() * 30, w = 150 + r() * 60, h = 120 + r() * 40, c = [STONE, STONE2, STONE3][(i + row) % 3];
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
      for (let k = 0; k < 2; k++) { const ax = x + 25 + k * (w / 2); s += `<path d="M${ax} ${y + h - 10} V${y + 50} Q${ax + 22} ${y + 25} ${ax + 44} ${y + 50} V${y + h - 10}Z" fill="#3a2a1c" opacity=".85"/>`; }
      s += `<rect x="${x - 4}" y="${y - 8}" width="${w + 8}" height="10" fill="#e8c890"/>`;
    }
  }
  // minaret
  s += `<rect x="760" y="${y0 - 640}" width="44" height="300" fill="#e2bf88"/><path d="M752 ${y0 - 640} L782 ${y0 - 720} L812 ${y0 - 640}Z" fill="#c49a62"/><rect x="748" y="${y0 - 520}" width="68" height="14" fill="#c49a62"/>`;
  return s;
}
// Carved wooden door seen from the corridor. o.open 0..1, o.boltOpen, o.damaged
function atelierDoor(t, x, y, s, o = {}) {
  const op = o.open || 0;
  let g = `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-260" y="-560" width="520" height="620" fill="${STONE2}"/>
   <path d="M-200 60 V-400 Q0 -560 200 -400 V60Z" fill="#2a1c14"/>`;
  if (op < .98) {
    const w = 400 * (1 - op);
    g += `<g><rect x="-200" y="-400" width="${w}" height="460" fill="#6a4228"/>
      ${op < .2 ? `<path d="M-200 -400 Q0 -560 200 -400Z" fill="#6a4228"/>` : ''}
      ${[0, 1, 2].map(i => `<rect x="${-180}" y="${-370 + i * 140}" width="${Math.max(0, w - 40)}" height="110" fill="none" stroke="#8a5a36" stroke-width="8"/>`).join('')}
      ${[0, 1, 2].map(i => `<circle cx="${-200 + w * .5}" cy="${-315 + i * 140}" r="18" fill="none" stroke="#c9a24a" stroke-width="5"/>`).join('')}
      <circle cx="${-200 + w - 40}" cy="-160" r="12" fill="#c9a24a"/></g>`;
  }
  if (op > .5) g += `<path d="M-200 -400 L-110 -370 L-110 30 L-200 60Z" fill="#5a3820" stroke="#3a2414" stroke-width="5"/>
      <rect x="-170" y="-185" width="50" height="40" rx="4" fill="#5f6672" stroke="#30343a" stroke-width="3"/><rect x="-150" y="-174" width="${o.boltOut ? 90 : 26}" height="16" rx="5" fill="#8a929e"/>`;
  if (o.damaged) g += `<path d="M196 -220 l-30 20 l26 16 l-34 26 l30 10" stroke="#f4e6c8" stroke-width="6" fill="none"/>`;
  // keeper on the frame (the clue): intact by default
  g += `<rect x="196" y="-185" width="34" height="58" fill="#5f6672" stroke="#30343a" stroke-width="4"/>
        <circle cx="213" cy="-174" r="5" fill="#bfc6d0"/><circle cx="213" cy="-139" r="5" fill="#bfc6d0"/>`;
  if (o.label) g += txt(0, -480, o.label, { size: 30, fill: '#3a2a1c', family: SERIF, weight: 700, ls: 3 });
  return g + '</g>';
}
// barred window (the iron bars are the clue)
function barredWindow(t, x, y, s, o = {}) {
  let g = `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-170" y="-200" width="340" height="300" fill="${STONE2}"/>
    <path d="M-130 80 V-120 Q0 -200 130 -120 V80Z" fill="#9fc0e6"/>
    <rect x="-130" y="20" width="260" height="60" fill="#c49a62" opacity=".6"/>`;
  for (let i = 0; i < 5; i++) g += `<rect x="${-110 + i * 52}" y="-150" width="10" height="230" fill="#2a2a2a"/>`;
  g += `<rect x="-130" y="-40" width="260" height="10" fill="#2a2a2a"/>`;
  if (o.ajar) g += `<path d="M-130 -120 L-60 -100 L-60 80 L-130 80Z" fill="#9fc0e6" stroke="#6a4228" stroke-width="8" opacity=".85"/>`;
  return g + '</g>';
}
function pigeon(x, y, s = 1, t = 0, i = 0) {
  const b = Math.sin(t * 6 + i) * 4;
  return `<g transform="translate(${x} ${y + b}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="22" fill="#8a94a8"/><circle cx="28" cy="-18" r="14" fill="#7a849a"/><path d="M40 -18 l12 4 l-12 3Z" fill="#e8b923"/><path d="M-30 -4 l-22 -8 l4 16Z" fill="#6a748a"/></g>`;
}
const LOOK = {
  yusuf: { skin: '#e0a97e', hair: '#1c140f', style: 'short', mustache: '#1c140f', topType: 'vest', top: '#5a4a3a', seed: 1 },
  nisan: { skin: '#f0c4a0', hair: '#2a1a12', style: 'bob', topType: 'blazer', top: '#2f5d6a', earrings: true, lipstick: true, seed: 2 },
  behcet: { skin: '#d6a07a', hair: '#8a847c', style: 'bald', mustache: '#8a847c', topType: 'plain', top: '#6a5a3a', hat: 'cap', hatColor: '#2a2a2a', lines: true, beard: true, seed: 3 },
};
