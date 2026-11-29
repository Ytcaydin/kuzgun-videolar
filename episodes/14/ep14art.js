// Dosya #14 "Sessiz Gece" shared art — Sivas, Kangal village in deep winter
function snowfall(t, seed = 2, n = 70, op = .8, speed = 60) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x0 = r() * W, y0 = r() * H, sz = 2 + r() * 5, sp = speed * (.5 + r());
    const x = x0 + Math.sin(t * .8 + i) * 25, y = ((y0 + t * sp) % H + H) % H;
    s += `<circle cx="${x}" cy="${y}" r="${sz}" fill="#fff" opacity="${op * (.4 + r() * .6)}"/>`;
  }
  return s;
}
function snowHills(y0, col = '#dfe8f5', shade = '#b9c7dd') {
  return `<path d="M0 ${y0} Q270 ${y0 - 70} 540 ${y0 - 20} T1080 ${y0 - 40} V1920 H0Z" fill="${shade}"/>
    <path d="M0 ${y0 + 60} Q300 ${y0 - 10} 620 ${y0 + 50} T1080 ${y0 + 30} V1920 H0Z" fill="${col}"/>`;
}
function house(x, y, s = 1, lit = true, smoke = 0) {
  let g = `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-90" y="-80" width="180" height="120" fill="#5a4636"/>
    <path d="M-110 -78 L0 -160 L110 -78Z" fill="#3a2c24"/><path d="M-116 -76 L0 -166 L116 -76 L104 -70 L0 -150 L-104 -70Z" fill="#f4f8ff"/>
    <rect x="-60" y="-50" width="44" height="40" fill="${lit ? '#ffcf6b' : '#1b2238'}"/><rect x="20" y="-50" width="44" height="40" fill="${lit ? '#ffcf6b' : '#1b2238'}"/>
    <rect x="50" y="-150" width="22" height="50" fill="#3a2c24"/>`;
  if (lit) g += `<circle cx="-38" cy="-30" r="70" fill="url(#lamp)" opacity=".35"/>`;
  return g + '</g>';
}
// Ahır (barn) front; doorOpen 0..1
function barn(x, y, s = 1, o = {}) {
  let g = `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-260" y="-260" width="520" height="300" fill="#6a4a32"/>
    <path d="M-300 -250 L0 -420 L300 -250Z" fill="#4a3424"/><path d="M-310 -246 L0 -428 L310 -246 L290 -238 L0 -404 L-290 -238Z" fill="#f4f8ff"/>
    ${[...Array(9)].map((_, i) => `<rect x="${-260 + i * 58}" y="-260" width="4" height="300" fill="#000" opacity=".18"/>`).join('')}
    <rect x="-110" y="-200" width="220" height="240" fill="#2a1c14"/>
    <rect x="-110" y="-200" width="${110 * (1 - (o.open || 0))}" height="240" fill="#7a5638" stroke="#4a3424" stroke-width="6"/>
    <rect x="${110 - 110 * (1 - (o.open || 0))}" y="-200" width="${110 * (1 - (o.open || 0))}" height="240" fill="#7a5638" stroke="#4a3424" stroke-width="6"/>
    <rect x="-200" y="-200" width="60" height="50" fill="${o.lit ? '#ffcf6b' : '#1b2238'}"/>
    ${txt(0, -300, 'AHIR', { size: 30, fill: '#e8d9b8', family: MONO, weight: 700, ls: 6 })}`;
  if (o.tape) g += `<path d="M-130 -120 L130 -60 M-130 -60 L130 -120" stroke="#ffd23f" stroke-width="16"/>`;
  return g + '</g>';
}
// Kangal dog. o: bark, wag, sleep, chain
function kangal(t, o = {}) {
  const bark = o.bark ? Math.max(0, Math.sin(t * 10)) : 0, wag = o.wag ? Math.sin(t * 9) * 18 : 0;
  const head = o.sleep ? 30 : -bark * 6;
  let s = `<g>
   <path d="M-150 -40 C-150 -120 140 -130 150 -50 C155 10 120 40 60 40 L-90 40 C-140 40 -152 10 -150 -40Z" fill="#cda46e"/>
   <path d="M-150 -40 C-150 -120 140 -130 150 -50" fill="none" stroke="#a9834f" stroke-width="10"/>
   <g transform="rotate(${-20 + wag} -150 -60)"><path d="M-150 -60 C-210 -90 -220 -170 -160 -170 C-130 -168 -150 -120 -140 -90" fill="none" stroke="#cda46e" stroke-width="30" stroke-linecap="round"/></g>`;
  if (!o.sleep) s += `<rect x="-120" y="20" width="30" height="110" rx="12" fill="#c49a62"/><rect x="-70" y="20" width="30" height="110" rx="12" fill="#cda46e"/>
     <rect x="60" y="20" width="30" height="110" rx="12" fill="#c49a62"/><rect x="105" y="10" width="30" height="120" rx="12" fill="#cda46e"/>`;
  else s += `<ellipse cx="0" cy="45" rx="160" ry="24" fill="#c49a62"/>`;
  s += `<g transform="translate(150 ${-80 + head})">
     <ellipse cx="0" cy="0" rx="70" ry="62" fill="#cda46e"/>
     <path d="M30 -20 C80 -20 110 10 104 34 C96 60 50 64 20 50Z" fill="#1d1712"/>
     <path d="M-40 -40 C-70 -40 -80 10 -56 34 C-40 20 -30 -10 -40 -40Z" fill="#1d1712"/>
     <circle cx="36" cy="-12" r="${o.sleep ? 0 : 7}" fill="#f2e6c8"/>${o.sleep ? `<path d="M26 -10 q10 6 20 0" stroke="#000" stroke-width="4" fill="none"/>` : ''}
     <ellipse cx="100" cy="24" rx="12" ry="9" fill="#000"/>`;
  if (bark) s += `<path d="M60 48 L108 ${40 + bark * 34} L52 ${70 + bark * 10}Z" fill="#7a1f1f"/>`;
  s += `</g><path d="M90 -110 L130 -40 L170 -120" stroke="#3a3a3a" stroke-width="14" fill="none"/>
     ${[0, 1, 2, 3].map(i => `<path d="M${98 + i * 22} -96 l6 -16 l6 16Z" fill="#bbb"/>`).join('')}`;
  if (o.chain) s += `<path d="M140 -60 Q${o.chain[0] / 2} ${o.chain[1] + 60} ${o.chain[0]} ${o.chain[1]}" fill="none" stroke="#888" stroke-width="7" stroke-dasharray="14 6"/>`;
  if (bark && o.bubble !== false) s += `<g transform="translate(330 -200) rotate(-8)">${txt(0, 0, 'HAV!', { size: 90, fill: '#fff', stroke: '#111', sw: 12 })}</g>`;
  return s + '</g>';
}
function bootprints(x0, y0, x1, y1, n, k = 1, col = '#8fa3c4') {
  let s = '';
  for (let i = 0; i < n * k; i++) {
    const f = i / n, x = lerp(x0, x1, f) + (i % 2 ? 22 : -22), y = lerp(y0, y1, f), sc = lerp(1.2, .55, f);
    const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90;
    s += `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sc})"><ellipse cx="0" cy="-12" rx="14" ry="22" fill="${col}" opacity=".8"/><ellipse cx="0" cy="22" rx="11" ry="12" fill="${col}" opacity=".8"/></g>`;
  }
  return s;
}
const LOOK = {
  hakan: { skin: '#e2ad83', hair: '#2b2018', style: 'short', topType: 'plain', top: '#2f5d8a', hat: 'cap', hatColor: '#b3202a', beard: true, seed: 1 },
  rasim: { skin: '#d9a47c', hair: '#9a948c', style: 'bald', mustache: '#6a645c', topType: 'vest', top: '#4a4038', lines: true, hat: 'cap', hatColor: '#3a3631', seed: 2 },
  emre: { skin: '#efc29c', hair: '#3a2a1c', style: 'messy', topType: 'plain', top: '#2f7a5a', seed: 3 },
};
