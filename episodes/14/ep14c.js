// Dosya #14 "Sessiz Gece" — ÇÖZÜM
const L = TL.lines;
const wT = (i, w, end = false) => { const x = L[i].words.find(v => v[0].toLowerCase().startsWith(w.toLowerCase())); return x ? x[end ? 2 : 1] : L[i].start; };
const speaking = (i, t) => L[i].words.some(w => t >= w[1] - .02 && t <= w[2] + .02);
const cut = i => (L[i].end + L[i + 1].start) / 2;
const CHIP = 'DOSYA #14 · ÇÖZÜM';

// blueprint timeline of the night: 19:00 barking, 02:00 silence
function bpNight(t, o) {
  let g = bpPath('M120,760H960', 5) + bpLabel(540, 470, 'GECE ÇİZELGESİ', { size: 40 });
  const ticks = [['18', 120], ['19', 240], ['22', 600], ['00', 840], ['02', 960]];
  ticks.forEach(([h, x]) => { g += bpPath(`M${x},740V780`, 4) + bpLabel(x, 830, h + ':00', { size: 26 }); });
  // 19:00 barking waveform
  if (o.k1 > 0) { let d = 'M180,760'; for (let x = 180; x <= 180 + 160 * o.k1; x += 8) d += `L${x},${760 - Math.sin(x * .35) * 70 * (1 - Math.abs(x - 260) / 90)}`; g += bpPath(d, 4); }
  if (o.k1 > .6) g += bpLabel(250, 640, 'HAV HAV · KÖY DUYDU', { size: 24 });
  // 02:00 flat line
  if (o.k2 > 0) g += bpPath(`M880,760H${880 + 90 * o.k2}`, 8, { color: '#ffd23f' });
  return bpInk(g);
}
const S = [];
// 0: trap reveal
S.push({ a: 0, b: cut(0), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="#0c1324"/>` + snowfall(t, 9, 40, .25, 30) + chip(CHIP, 250);
  s += `<g transform="translate(${W / 2} 380) scale(${lerp(1.3, 1, ease.out(prog(t, 0, .35)))})">${txt(0, 0, 'KATİL KİMDİ?', { size: 110, fill: C.red })}</g>`;
  const cards = [['Hakan', 1, C.blue, LOOK.hakan], ['Rasim', 2, C.green, LOOK.rasim], ['Emre', 3, C.orange, LOOK.emre]];
  const tz = wT(0, 'Hakan');
  cards.forEach(([n, num, col, look], i) => {
    const ta = .2 + .15 * i, k = ease.back(prog(t, ta, ta + .3));
    s += `<g transform="translate(${215 + i * 325} 760) scale(${k})">${polaroid(t, 0, 0, 290, n, tt => person(tt, look), { num, numColor: col, rot: [-3, 2, -2][i] })}`;
    if (i === 0 && t > tz) { const kk = ease.out(prog(t, tz, tz + .25)); s += `<path d="M-120 -150 L${lerp(-120, 120, kk)} ${lerp(-150, 150, kk)} M120 -150 L${lerp(120, -120, kk)} ${lerp(-150, 150, kk)}" stroke="${C.red}" stroke-width="20" stroke-linecap="round"/>`; }
    s += '</g>';
  });
  s += stamp(t, wT(0, 'tuzağa') + .1, W / 2, 1110, 'TUZAK', { size: 130, rot: -6 });
  return s + caption(t, L[0], 1440);
} });
// 1: blueprint — 19:00 the dog barked, the village heard
S.push({ a: cut(0), b: cut(1), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 14-A · SES KAYDI', code: 'KÖY · KANGAL' }) + chip(CHIP, 140);
  s += bpNight(t, { k1: prog(t, wT(1, 'Paşa') - .2, wT(1, 'kovalamıştı', true)), k2: 0 });
  s += `<g opacity="${prog(t, wT(1, 'izler'), wT(1, 'izler') + .3)}">${bpInk(bootprints(200, 1300, 360, 1050, 8, 1, '#eef6ff'))}${bpLabel(280, 1360, 'İZLER · 19:00', { size: 30 })}</g>`;
  if (t > wT(1, 'Paşa')) s += `<g transform="translate(760 1250) scale(.55)" opacity="${prog(t, wT(1, 'Paşa'), wT(1, 'Paşa') + .3)}">${kangal(t, { bark: t < wT(1, 'bütün'), bubble: false })}</g>`;
  return s + caption(t, L[1], 1640);
} });
// 2: blueprint — 02:00 nothing
S.push({ a: cut(1), b: cut(2), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 14-A · SES KAYDI', code: 'KÖY · KANGAL' }) + chip(CHIP, 140);
  s += bpNight(t, { k1: 1, k2: prog(t, wT(2, 'ikide'), wT(2, 'ikide') + .6) });
  s += bpCircle(925, 760, 110, 70, prog(t, wT(2, 'Paşa'), wT(2, 'Paşa') + .5));
  if (t > wT(2, 'havlamadı')) s += txt(W / 2, 1080, '02:00 · TEK HAV YOK', { size: 60, fill: '#ffd23f', family: MONO, weight: 700 });
  s += `<g transform="translate(540 1330) scale(.5)">${kangal(t, {})}</g>`;
  return s + caption(t, L[2], 1640);
} });
// 3: blueprint — who does Paşa bark at?
S.push({ a: cut(2), b: cut(3), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 14-B · TEPKİ', code: 'TANIK İFADELERİ' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'PAŞA KİME HAVLAR?', { size: 48 });
  const rows = [['YABANCI · HAKAN', 'HAVLAR', 'yabancıya'], ['KOMŞU · RASİM', 'HAVLAR', "Rasim'e"], ['YEĞEN · EMRE', 'SUSAR', 'Sustuğu']];
  let g = '';
  rows.forEach(([who, res, w], i) => {
    const y = 520 + i * 240, k = prog(t, wT(3, w) - .1, wT(3, w) + .3);
    if (k <= 0) return;
    g += `<g opacity="${k}">` + bpPath(`M110,${y - 90}H970V${y + 90}H110Z`, 3) + bpLabel(150, y + 12, who, { size: 38, anchor: 'start' }) + '</g>';
    const col = res === 'SUSAR' ? '#ffd23f' : '#eef6ff';
    s += `<g opacity="${k}">${txt(930, y + 14, res, { size: 52, fill: col, family: MONO, weight: 700, anchor: 'end' })}</g>`;
  });
  s = s.replace('</g>' + '', '</g>') + bpInk(g) + s.slice(0, 0);
  if (t > wT(3, 'Sustuğu')) s += bpCircle(800, 1000, 200, 80, prog(t, wT(3, 'Sustuğu'), wT(3, 'Sustuğu') + .5), '#ffd23f');
  if (t > wT(3, 'büyüten')) s += txt(W / 2, 1290, 'PAŞA\'YI YAVRUYKEN EMRE BÜYÜTTÜ', { size: 38, fill: '#ffd23f', family: MONO, weight: 700 });
  return s + caption(t, L[3], 1640);
} });
// 4: silent-film flashback — Emre walks 8 km through the snow, Paşa wags its tail
S.push({ a: cut(3), b: cut(4), draw: (t) => {
  const t0 = cut(3), ft = filmTime(t), lt = ft - t0;
  let s = `<rect width="${W}" height="${H}" fill="url(#night)"/>` + snowHills(1050, '#cfd9ea', '#9fb0cc');
  const walk = prog(t, t0, wT(4, 'Botları'));
  // road sign
  s += `<g transform="translate(200 1030)"><rect x="-6" y="0" width="12" height="160" fill="#555"/><rect x="-110" y="-70" width="220" height="70" fill="#f4f1e0" stroke="#333" stroke-width="5"/>${txt(0, -24, 'KÖY 8 KM', { size: 34, fill: '#222', family: MONO, weight: 700 })}</g>`;
  s += `<path d="M200 1000 V940" stroke="#b3202a" stroke-width="10"/>${txt(200, 930, 'YOL KAPALI', { size: 22, fill: '#ff6a5a', family: MONO, weight: 700 })}`;
  s += barn(820, 1250, .45, {});
  const ex = lerp(180, 700, walk), bob = Math.abs(Math.sin(ft * 6)) * 10;
  s += bootprints(180, 1500, ex, 1450, 12, walk, '#8fa3c4');
  s += `<g transform="translate(${ex} ${1260 - bob}) scale(.6)">${person(ft, Object.assign({}, LOOK.emre))}<rect x="-160" y="300" width="320" height="200" fill="#2f7a5a"/></g>`;
  // Paşa wags silently when Emre arrives
  s += `<g transform="translate(940 1430) scale(.45)">${kangal(ft, { wag: walk > .7 })}</g>`;
  if (walk > .75) s += txt(940, 1290, '♥', { size: 60, fill: '#ff6a8a' });
  s += txt(W / 2, 330, 'O GECE · 01:40', { size: 48, fill: '#ece8dd', family: SERIF, weight: 700, ls: 6 });
  return flashback(t, s, { iris: [t0 - .1, t0 + .45, 99, 100], sepia: true }) + caption(t, L[4], 1660);
} });
// 5-6: Emre confesses, verdict
S.push({ a: cut(4), b: cut(6), draw: (t) => {
  let s = interroWall() + spotlight() + chip(CHIP, 250);
  s += `<g transform="translate(540 ${770 + Math.sin(t * 1.2) * 4}) scale(1.3)">${person(t, Object.assign({ speaking: speaking(5, t), smile: -8 }, LOOK.emre))}</g>`;
  s += plate(540, 1210, 'EMRE', 'YEĞEN', C.orange, 3);
  s += statement(t, L[5], 90, 1300, 900, 220, { accent: C.orange, title: "EMRE'NİN İFADESİ" });
  s += stamp(t, wT(6, 'Katil'), 540, 760, 'KATİL', { size: 130, rot: -9 });
  return s + caption(t, L[6], 1660);
} });
// 7: outro
S.push({ a: cut(6), b: TL.duration, draw: (t) => {
  const t0 = cut(6);
  let s = interroWall() + spotlight(.8) + chip(CHIP, 250);
  s += `<g transform="translate(540 760) scale(1.2)">${kuzgun(t, { speaking: speaking(7, t) })}</g>`;
  s += `<g opacity="${prog(t, t0, t0 + .3)}">${txt(W / 2, 1300, 'DOSYA KAPANDI', { size: 84, fill: C.cream, stroke: '#0b1222', sw: 10 })}${txt(W / 2, 1360, 'DOĞRU BİLENLER YORUMLARDA', { size: 38, fill: C.gold, ls: 1 })}</g>`;
  const tn = L[7].start;
  if (t > tn - .1) { const k = ease.out(prog(t, tn - .1, tn + .25)); s += `<g opacity="${k}">${txt(W / 2, 1500, 'DOSYA #15', { size: 78, fill: C.red })}${txt(W / 2, 1570, 'YARIN · 19:30', { size: 46, fill: C.cream, ls: 2 })}</g>`; }
  return s;
} });

function renderAt(t) {
  const i = Math.max(0, S.findIndex(s => t >= s.a && t < s.b));
  const sc = S[i < 0 ? S.length - 1 : i];
  const over = progressBar(t, i, S.length, prog(t, sc.a, sc.b)) + (t > TL.duration - .5 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${prog(t, TL.duration - .5, TL.duration)}"/>` : '');
  return frame(t, compose(t, S), over);
}
