// Dosya #14 "Sessiz Gece" — VAKA
const L = TL.lines;
const wT = (i, w, end = false) => { const x = L[i].words.find(v => v[0].toLowerCase().startsWith(w.toLowerCase())); return x ? x[end ? 2 : 1] : L[i].start; };
const speaking = (i, t) => L[i].words.some(w => t >= w[1] - .02 && t <= w[2] + .02);
const cut = i => (L[i].end + L[i + 1].start) / 2;
const nightSky = () => `<rect width="${W}" height="${H}" fill="url(#night)"/><circle cx="820" cy="300" r="70" fill="#f4f1e0"/><circle cx="845" cy="285" r="70" fill="#16213f"/>`;

function titleBlock(t, y = 200) {
  const k = ease.out(prog(t, 0, .5)), out = 1 - prog(t, 5.4, 5.9);
  return `<g opacity="${k * out}" transform="translate(0 ${(1 - k) * -30})">
   ${txt(W / 2, y, 'SİZCE', { size: 84, fill: C.cream, stroke: '#0b1222', sw: 8 })}
   ${txt(W / 2, y + 112, 'KATİL KİM?', { size: 124, fill: C.red, stroke: '#0b1222', sw: 10 })}
   ${txt(W / 2, y + 172, '— DOSYA #14 · SİVAS —', { size: 30, fill: '#8d96ad', family: MONO, weight: 700, ls: 6 })}</g>`;
}
const S = [];
// 0: village at night, deep cold
S.push({ a: 0, b: cut(0), draw: (t) => {
  let s = nightSky() + snowHills(1000, '#cfd9ea', '#9fb0cc');
  s += house(220, 1000, .9, true) + house(560, 960, .7, false) + house(880, 1010, 1, true);
  s += barn(560, 1250, .55, {}) + snowHills(1330, '#e6eef9', '#c4d1e6');
  s += snowfall(t, 3, 80, .9, 50);
  s += tag(t, wT(0, 'eksi'), 790, 560, '-22°C', { bg: C.blue, rot: 4, size: 44 });
  s += titleBlock(t, 190);
  return s + caption(t, L[0], 1600);
} });
// 1: barn in the morning, Paşa chained at the door
S.push({ a: cut(0), b: cut(1), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="#9fb3d4"/>` + snowHills(950, '#e9f0fa', '#c9d6ea');
  s += barn(560, 1150, 1.15, { tape: t > wT(1, 'ölü') });
  s += `<g transform="translate(300 1330) scale(.75)">${kangal(t, { chain: [-180, -20] })}</g>`;
  s += snowfall(t, 5, 40, .7, 40);
  s += tag(t, wT(1, 'ölü'), 560, 560, 'AHIRDA ÖLÜ BULUNDU', { rot: -3 });
  s += tag(t, wT(1, 'Paşa'), 360, 1180, 'KANGAL · PAŞA', { bg: C.navy, rot: 3, size: 34 });
  s += `<g transform="translate(140 1720) scale(.55)">${kuzgun(t)}</g>`;
  return s + caption(t, L[1], 1560);
} });
// 2: the silent night (whisper)
S.push({ a: cut(1), b: cut(2), zoom: t => 1.02 + .04 * prog(t, cut(1), cut(2)), draw: (t) => {
  let s = nightSky() + snowHills(1100, '#cfd9ea', '#9fb0cc');
  s += house(200, 1100, .8, false) + house(880, 1080, .9, false) + barn(560, 1320, .6, {});
  s += `<g transform="translate(400 1420) scale(.4)">${kangal(t, { sleep: true })}</g>`;
  s += snowfall(t, 8, 110, .95, 35);
  s += `<g opacity="${.6 * prog(t, cut(1) + .5, cut(1) + 1.2)}">${txt(W / 2, 420, '02:00', { size: 60, fill: '#cfd6e6', family: MONO, weight: 700, ls: 8 })}</g>`;
  return s + caption(t, L[2], 1660);
} });
// 3..5 interrogations
const SUS = [
  { line: 3, head: 'ŞÜPHELİ 1/3', name: 'HAKAN', role: 'YOLDA KALAN KAMYONCU', col: '#3a7bff', num: 1, tag: 'İZLER AHIRA GİDİYOR', accent: C.blue, look: LOOK.hakan },
  { line: 4, head: 'ŞÜPHELİ 2/3', name: 'RASİM', role: 'KOMŞU', col: C.green, num: 2, tag: 'ARAZİ KAVGASI VARDI', accent: C.green, look: LOOK.rasim },
  { line: 5, head: 'ŞÜPHELİ 3/3', name: 'EMRE', role: 'YEĞEN · ÜNİVERSİTELİ', col: C.orange, num: 3, tag: 'O GECE ŞEHİRDEYDİ', accent: C.orange, look: LOOK.emre },
];
SUS.forEach((p, i) => {
  S.push({ a: cut(2 + i), b: cut(3 + i), draw: (t) => {
    let s = interroWall() + spotlight();
    s += header(p.head, 300);
    s += `<g transform="translate(540 ${770 + Math.sin(t * 1.2) * 4}) scale(1.3)">${person(t, Object.assign({ speaking: speaking(p.line, t) }, p.look))}</g>`;
    s += plate(540, 1210, p.name, p.role, p.col, p.num);
    s += tag(t, L[p.line].start - .1, 540, 1305, p.tag, { rot: -2, size: 32 });
    s += statement(t, L[p.line], 90, 1370, 900, 330, { accent: p.accent });
    return s;
  } });
});
// 6: footprints in the snow (the loud trap)
S.push({ a: cut(5), b: cut(6), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="#9fb3d4"/>` + snowHills(700, '#eef3fb', '#d3deee');
  s += barn(560, 900, .7, { tape: true });
  s += bootprints(560, 1750, 560, 960, 14, ease.out(prog(t, cut(5), cut(5) + 1.6)));
  const kb = wT(6, 'botlarına');
  if (t > kb - .2) {
    const k = ease.back(prog(t, kb - .2, kb + .2));
    s += `<g transform="translate(830 1350) scale(${k})"><rect x="-150" y="-190" width="300" height="380" rx="16" fill="#0f1628" stroke="#fff" stroke-width="5"/>
      <g transform="translate(0 -10) scale(2.4)"><ellipse cx="0" cy="-12" rx="14" ry="22" fill="#8a6a4a"/><ellipse cx="0" cy="22" rx="11" ry="12" fill="#8a6a4a"/></g>
      ${txt(0, 160, 'HAKAN\'IN BOTU', { size: 28, fill: C.cream, family: MONO, weight: 700 })}</g>`;
  }
  s += tag(t, wT(6, 'izler'), 300, 1080, 'İZLER AHIRA GİDİYOR', { rot: -3 });
  s += tag(t, wT(6, 'Ölüm'), 560, 520, 'ÖLÜM SAATİ · 02:00', { bg: C.navy, rot: 2 });
  return s + caption(t, L[6], 1650);
} });
// 7: final question
S.push({ a: cut(6), b: TL.duration, shake: .6, draw: (t) => {
  const t0 = cut(6);
  let s = `<rect width="${W}" height="${H}" fill="#0c1324"/>` + snowfall(t, 9, 40, .3, 30);
  s += txt(W / 2, 270, 'SİZCE', { size: 76, fill: C.cream }) + txt(W / 2, 370, 'KATİL KİM?', { size: 104, fill: C.red });
  const cards = [['Hakan', 1, C.blue, LOOK.hakan, 'Bir'], ['Rasim', 2, C.green, LOOK.rasim, 'iki'], ['Emre', 3, C.orange, LOOK.emre, 'üç']];
  cards.forEach(([n, num, col, look, w], i) => {
    const ta = t0 + .15 * i, k = ease.back(prog(t, ta, ta + .3));
    const hw = wT(7, w), hot = t > hw && t < hw + .9;
    s += `<g transform="translate(${215 + i * 325} 640) scale(${k * (hot ? 1.06 : 1)})">${polaroid(t, 0, 0, 280, n, tt => person(tt, look), { num, numColor: col, rot: [-3, 2, -2][i], border: hot ? col : 'none' })}</g>`;
  });
  const kp = ease.out(prog(t, t0 + .6, t0 + 1));
  s += `<g opacity="${kp}"><rect x="140" y="860" width="800" height="330" rx="8" fill="#16213f" stroke="#3a4560" stroke-width="4"/>
    <clipPath id="cp"><rect x="140" y="860" width="800" height="330" rx="8"/></clipPath><g clip-path="url(#cp)">
    <rect x="140" y="860" width="800" height="330" fill="url(#night)"/>${snowHills(1120, '#cfd9ea', '#9fb0cc').replace(/1920/g, '1190')}
    <g transform="translate(0 0)">${barn(620, 1150, .42, {})}</g><g transform="translate(420 1150) scale(.3)">${kangal(t, { sleep: true })}</g></g>
    ${txt(170, 896, 'AHIR · GECE 02:00', { size: 22, fill: '#8d96ad', family: MONO, weight: 700, anchor: 'start', ls: 2 })}</g>`;
  s += `<g opacity="${prog(t, t0 + .8, t0 + 1.1)}">${txt(W / 2, 1290, '1, 2 YA DA 3?', { size: 70, fill: C.yellow })}${txt(W / 2, 1360, 'YORUMA YAZ', { size: 50, fill: C.cream, ls: 3 })}</g>`;
  const k1 = wT(8, 'Kuzgun'), k2 = wT(8, 'Sen');
  if (t > k1) s += `<g opacity="${prog(t, k1, k1 + .2)}">${txt(W / 2, 1460, 'KUZGUN HER ŞEYİ GÖRÜR.', { size: 46, fill: C.cream })}</g>`;
  if (t > k2) s += `<g opacity="${prog(t, k2, k2 + .2)}">${txt(W / 2, 1520, 'SEN DE DUYDUN MU?', { size: 46, fill: '#6fb0ff' })}</g>`;
  const pk = ease.back(prog(t, t0 + 1, t0 + 1.3));
  s += `<g transform="translate(${W / 2} 1630) scale(${pk})">${pill(0, 0, 'ÇÖZÜM YARIN · 19:30')}</g>`;
  return s;
} });

function renderAt(t) {
  const i = Math.max(0, S.findIndex(s => t >= s.a && t < s.b));
  const sc = S[i < 0 ? S.length - 1 : i];
  const over = progressBar(t, i, S.length, prog(t, sc.a, sc.b)) + (t > TL.duration - .4 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${prog(t, TL.duration - .4, TL.duration)}"/>` : '');
  return frame(t, compose(t, S), over);
}
