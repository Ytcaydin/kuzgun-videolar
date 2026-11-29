// Dosya #15 "Sürgülü Oda" — ÇÖZÜM
const L = TL.lines;
const wT = (i, w, end = false) => { const x = L[i].words.find(v => v[0].toLowerCase().startsWith(w.toLowerCase())); return x ? x[end ? 2 : 1] : L[i].start; };
const speaking = (i, t) => L[i].words.some(w => t >= w[1] - .02 && t <= w[2] + .02);
const cut = i => (L[i].end + L[i + 1].start) / 2;
const CHIP = 'DOSYA #15 · ÇÖZÜM';
const corridor = () => `<rect width="${W}" height="${H}" fill="#b88a58"/>` + [...Array(14)].map((_, i) => `<rect x="0" y="${i * 140}" width="${W}" height="4" fill="#000" opacity=".08"/>`).join('') + `<rect y="1420" width="${W}" height="500" fill="#8a6440"/>`;

// blueprint door frame + keeper + bolt; mode 'expected' (ripped) or 'actual'
function bpDoor(t, mode, k) {
  let g = bpPath('M300,420V1260', 6) + bpPath('M760,420V1260', 6) + bpPath('M300,420H760', 6);
  g += bpPath('M760,420H830V1260H760', 4);           // frame jamb
  g += bpLabel(530, 400, 'KAPI KANADI', { size: 26 }) + bpLabel(880, 400, 'KASA', { size: 26 });
  // bolt on the leaf
  g += bpPath('M640,780H720V840H640Z', 4) + bpPath(`M680,800H${mode === 'actual' ? 700 : 790}V820H680`, 4);
  if (mode === 'expected') {
    g += bpPath('M780,760H830V860H780Z', 4, { dash: '10 8', opacity: .6 });
    // ripped keeper flying + splintered jamb
    const x = lerp(805, 960, k), y = lerp(810, 700, k), r = 60 * k;
    g += `<g transform="translate(${x} ${y}) rotate(${r})">` + bpPath('M-25,-50H25V50H-25Z', 4) + '</g>';
    g += bpPath(`M830,760 L${850 + 30 * k},790 L830,815 L${860 + 30 * k},840 L830,870`, 4);
  } else {
    g += bpPath('M780,760H830V860H780Z', 5) + `<circle cx="805" cy="780" r="7" fill="#eef6ff"/><circle cx="805" cy="840" r="7" fill="#eef6ff"/>`;
  }
  return bpInk(g);
}
const S = [];
// 0: trap reveal
S.push({ a: 0, b: cut(0), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="#0c1324"/>` + dust(t, 9, 30, .25) + chip(CHIP, 250);
  s += `<g transform="translate(${W / 2} 380) scale(${lerp(1.3, 1, ease.out(prog(t, 0, .35)))})">${txt(0, 0, 'KATİL KİMDİ?', { size: 110, fill: C.red })}</g>`;
  const cards = [['Yusuf', 1, C.blue, LOOK.yusuf], ['Nisan', 2, C.green, LOOK.nisan], ['Behçet', 3, C.orange, LOOK.behcet]];
  const tz = wT(0, 'Behçet');
  cards.forEach(([n, num, col, look], i) => {
    const ta = .2 + .15 * i, k = ease.back(prog(t, ta, ta + .3));
    s += `<g transform="translate(${215 + i * 325} 760) scale(${k})">${polaroid(t, 0, 0, 290, n, tt => person(tt, look), { num, numColor: col, rot: [-3, 2, -2][i] })}`;
    if (i === 2 && t > tz) { const kk = ease.out(prog(t, tz, tz + .25)); s += `<path d="M-120 -150 L${lerp(-120, 120, kk)} ${lerp(-150, 150, kk)} M120 -150 L${lerp(120, -120, kk)} ${lerp(-150, 150, kk)}" stroke="${C.red}" stroke-width="20" stroke-linecap="round"/>`; }
    s += '</g>';
  });
  s += stamp(t, wT(0, 'tuzağa') + .1, W / 2, 1110, 'TUZAK', { size: 130, rot: -6 });
  return s + caption(t, L[0], 1440);
} });
// 1: blueprint — barred window
S.push({ a: cut(0), b: cut(1), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 15-A · PENCERE', code: 'ÖLÇEK 1:10' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'PENCEREDEN GİRİLİR Mİ?', { size: 46 });
  let g = bpPath('M260,1180V560Q540,380 820,560V1180Z', 6);
  const kb = prog(t, wT(1, 'parmaklıklıydı') - .4, wT(1, 'parmaklıklıydı') + .5);
  for (let i = 0; i < 5; i++) g += bpPath(`M${330 + i * 105},500V1180`, 7, { draw: kb });
  g += bpPath('M260,860H820', 5, { draw: kb });
  s += bpInk(g);
  if (kb > .9) s += bpDim(330, 1240, 435, 1240, '12 cm');
  if (t > wT(1, 'kedi')) s += txt(W / 2, 1420, 'KEDİ BİLE GEÇMEZ', { size: 58, fill: '#ffd23f', family: MONO, weight: 700 });
  return s + caption(t, L[1], 1640);
} });
// 2: blueprint — what a shouldered door looks like
S.push({ a: cut(1), b: cut(2), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 15-B · HASAR', code: 'OMUZ DARBESİ' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'KIRILAN KAPI NASIL OLUR?', { size: 46 });
  const k = ease.out(prog(t, wT(2, 'sökülür') - .3, wT(2, 'sökülür') + .4));
  s += bpDoor(t, 'expected', k);
  if (k > .5) s += txt(900, 640, 'YUVA SÖKÜLÜR', { size: 30, fill: '#ff6a5a', family: MONO, weight: 700 });
  if (t > wT(2, 'çatlar')) s += txt(900, 960, 'TAHTA ÇATLAR', { size: 30, fill: '#ff6a5a', family: MONO, weight: 700 });
  return s + caption(t, L[2], 1640);
} });
// 3: blueprint — this door: intact
S.push({ a: cut(2), b: cut(3), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 15-C · BU KAPI', code: 'ATÖLYE KAPISI' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'PEKİ BU KAPI?', { size: 46 });
  s += bpDoor(t, 'actual', 0);
  const marks = [['vidalar', 805, 810, 'VİDALAR YERİNDE ✓', 1340], ['çatlak', 830, 1000, 'TAHTADA ÇATLAK YOK ✓', 1410], ['açık', 690, 810, 'SÜRGÜ AÇIK ✓', 1480]];
  marks.forEach(([w, cx, cy, label, ly]) => {
    const tw0 = wT(3, w); if (t < tw0 - .1) return;
    s += bpCircle(cx, cy, 80, 80, prog(t, tw0 - .1, tw0 + .4), '#ffd23f');
    s += txt(540, ly, label, { size: 34, fill: '#ffd23f', family: MONO, weight: 700 });
  });
  return s + caption(t, L[3], 1700);
} });
// 4: silent-film flashback — Yusuf shuts an unlocked door, then "breaks" it
S.push({ a: cut(3), b: cut(4), draw: (t) => {
  const t0 = cut(3), ft = filmTime(t), mid = wT(4, 'sonra');
  let s = corridor();
  if (t < mid) {
    // closing the door quietly, bolt untouched
    const k = prog(ft, t0 + .3, mid - .6);
    s += atelierDoor(ft, 540, 1350, 1.4, { open: 1 - ease.inOut(k) });
    s += `<g transform="translate(${lerp(560, 860, k)} 1050) scale(.85)">${person(ft, Object.assign({ smile: -6 }, LOOK.yusuf))}</g>`;
    s += txt(W / 2, 330, 'O GÜN · 16:10', { size: 48, fill: '#ece8dd', family: SERIF, weight: 700, ls: 6 });
  } else {
    const hit = mid + .9, open = ease.out(prog(ft, hit, hit + .35));
    s += atelierDoor(ft, 540, 1350, 1.4, { open });
    const k = prog(ft, mid, hit);
    s += `<g transform="translate(${lerp(1000, 820, ease.inOut(k))} 1050) scale(.85)">${person(ft, Object.assign({}, LOOK.yusuf))}</g>`;
    s += `<g transform="translate(170 1120) scale(.6)">${person(ft, Object.assign({ smile: -6 }, LOOK.nisan))}</g>`;
    s += txt(W / 2, 330, 'BİR SAAT SONRA', { size: 48, fill: '#ece8dd', family: SERIF, weight: 700, ls: 6 });
    if (t > hit) s += `<g opacity="${prog(ft, hit, hit + .3)}">${txt(540, 560, '"KIRDIM!"', { size: 80, fill: '#ece8dd', family: SERIF, weight: 700 })}</g>`;
  }
  return flashback(t, s, { iris: [t0 - .1, t0 + .45, 99, 100], sepia: true }) + caption(t, L[4], 1660);
} });
// 5-6: Yusuf confesses, verdict
S.push({ a: cut(4), b: cut(6), draw: (t) => {
  let s = interroWall() + spotlight() + chip(CHIP, 250);
  s += `<g transform="translate(540 ${770 + Math.sin(t * 1.2) * 4}) scale(1.3)">${person(t, Object.assign({ speaking: speaking(5, t), smile: -8 }, LOOK.yusuf))}</g>`;
  s += plate(540, 1210, 'YUSUF', 'KALFA', '#3a7bff', 1);
  s += statement(t, L[5], 90, 1300, 900, 220, { accent: C.blue, title: "YUSUF'UN İFADESİ" });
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
  if (t > tn - .1) { const k = ease.out(prog(t, tn - .1, tn + .25)); s += `<g opacity="${k}">${txt(W / 2, 1500, 'DOSYA #16 · BİGA', { size: 72, fill: C.red })}${txt(W / 2, 1570, 'YARIN · 19:30', { size: 46, fill: C.cream, ls: 2 })}</g>`; }
  return s;
} });

function renderAt(t) {
  const i = Math.max(0, S.findIndex(s => t >= s.a && t < s.b));
  const sc = S[i < 0 ? S.length - 1 : i];
  const over = progressBar(t, i, S.length, prog(t, sc.a, sc.b)) + (t > TL.duration - .5 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${prog(t, TL.duration - .5, TL.duration)}"/>` : '');
  return frame(t, compose(t, S), over);
}
