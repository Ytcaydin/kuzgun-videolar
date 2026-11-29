// Dosya #16 "Mühürlü Oda" — VAKA
const L = TL.lines;
const wT = (i, w, end = false) => { const x = L[i].words.find(v => v[0].toLowerCase().replace(/[^a-zçğıöşü0-9]/g, '').startsWith(w.toLowerCase())); return x ? x[end ? 2 : 1] : L[i].start; };
const speaking = (i, t) => L[i].words.some(w => t >= w[1] - .02 && t <= w[2] + .02);
const cut = i => (L[i].end + L[i + 1].start) / 2;

function titleBlock(t, y = 200) {
  const k = ease.out(prog(t, 0, .5)), out = 1 - prog(t, 6, 6.5);
  return `<g opacity="${k * out}" transform="translate(0 ${(1 - k) * -30})">
   ${txt(W / 2, y, 'SİZCE', { size: 84, fill: C.cream, stroke: '#0b1222', sw: 8 })}
   ${txt(W / 2, y + 112, 'KATİL KİM?', { size: 124, fill: C.red, stroke: '#0b1222', sw: 10 })}
   ${txt(W / 2, y + 172, '— DOSYA #16 · ÇERKEŞ —', { size: 30, fill: '#8d96ad', family: MONO, weight: 700, ls: 6 })}</g>`;
}
const S = [];
// 0: snowy mansion
S.push({ a: 0, b: cut(0), draw: (t) => {
  let s = konakExterior(t, 1330) + snowfall(t, 4, 80, .9, 45);
  s += tag(t, wT(0, 'eksi'), 800, 560, '-18°C', { bg: C.blue, rot: 4, size: 44 });
  s += tag(t, wT(0, 'içeride'), 540, 1460, 'TEK BİR ODA', { rot: -3 });
  s += titleBlock(t, 190);
  return s + caption(t, L[0], 1640);
} });
// 1: the study — bolted door, barred window, body
S.push({ a: cut(0), b: cut(1), draw: (t) => {
  let s = study(t, { doorBolt: 'closed', body: t > wT(1, 'ölü') });
  s += tag(t, wT(1, 'Haldun'), 540, 300, 'HALDUN BEY · HARİTA KOLEKSİYONCUSU', { size: 28, bg: C.navy, rot: -2 });
  s += tag(t, wT(1, 'sürgülüydü'), 190, 560, 'İÇERİDEN SÜRGÜLÜ', { rot: -4, size: 32 });
  s += tag(t, wT(1, 'parmaklıklıydı'), 800, 800, 'DEMİR PARMAKLIK', { rot: 3, size: 32 });
  return s + caption(t, L[1], 1640);
} });
// 2: the watch (21:15) vs the power cut (20:00)
S.push({ a: cut(1), b: cut(2), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="#3a2a20"/><rect y="0" width="${W}" height="1100" fill="#5a4a3e"/>`;
  s += pocketWatch(t, 540, 760, 2.1, 9, 15, true);
  s += tag(t, wT(2, 'yirmi'), 540, 360, 'SAAT 21:15\'TE DURMUŞ', { rot: -3 });
  const ke = wT(2, 'elektriği');
  if (t > ke - .2) {
    const k = ease.back(prog(t, ke - .2, ke + .2));
    s += `<g transform="translate(540 1300) scale(${k})"><rect x="-260" y="-110" width="520" height="220" rx="14" fill="#1b2238" stroke="#fff" stroke-width="5"/>
      <path d="M-200 -40 L-160 -40 L-190 20 L-150 20 L-210 90 L-185 30 L-225 30Z" fill="#ffd23f"/>
      ${txt(60, -10, 'ELEKTRİK', { size: 40, fill: C.cream })}${txt(60, 50, 'KESİK · 20:00', { size: 40, fill: '#ff6a5a' })}</g>`;
  }
  return s + caption(t, L[2], 1640);
} });
// 3: the voice from the room
S.push({ a: cut(2), b: cut(3), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="#2a2018"/><rect y="1350" width="${W}" height="570" fill="#1a120c"/>`;
  s += `<g transform="translate(540 1350)"><rect x="-200" y="-760" width="400" height="760" fill="#6a4228" stroke="#3a2414" stroke-width="10"/><circle cx="140" cy="-380" r="14" fill="#c9a24a"/>${txt(0, -700, 'ÇALIŞMA ODASI', { size: 28, fill: '#e9dcb8', family: MONO, weight: 700, ls: 4 })}</g>`;
  [[150, 1150, LOOK.suna], [930, 1150, LOOK.vedat]].forEach(([x, y, lk]) => { s += `<g transform="translate(${x} ${y}) scale(.6)">${person(t, Object.assign({ smile: -6 }, lk))}</g>`; });
  s += tag(t, wT(3, 'dokuzu'), 540, 300, 'SAAT 21:15', { bg: C.navy, rot: -3 });
  const kv = wT(3, 'kimse');
  if (t > kv - .1) {
    const k = ease.back(prog(t, kv - .1, kv + .25)), sh = Math.sin(t * 40) * 3 * (1 - prog(t, kv, kv + .6));
    s += `<g transform="translate(${540 + sh} 520) scale(${k})"><path d="M-400 -110 H400 V90 H60 L0 160 L-40 90 H-400Z" fill="#f4efe2" stroke="#111" stroke-width="6"/>${txt(0, 18, '"KİMSE İÇERİ GİRMESİN!"', { size: 54, fill: '#b3202a', family: SERIF, weight: 700 })}</g>`;
  }
  return s + caption(t, L[3], 1640);
} });
// 4..6 interrogations
const SUS = [
  { line: 4, head: 'ŞÜPHELİ 1/3', name: 'SUNA', role: 'RESTORATÖR', col: '#3a7bff', num: 1, tag: 'SESİ EN NET O DUYDU', accent: C.blue, look: LOOK.suna },
  { line: 5, head: 'ŞÜPHELİ 2/3', name: 'MAHİR', role: 'KAHYA', col: C.green, num: 2, tag: 'JENERATÖR · MUTFAK', accent: C.green, look: LOOK.mahir },
  { line: 6, head: 'ŞÜPHELİ 3/3', name: 'VEDAT', role: 'ANTİKACI', col: C.orange, num: 3, tag: 'HALDUN\'LA KAVGA ETTİ', accent: C.orange, look: LOOK.vedat },
];
SUS.forEach((p, i) => {
  S.push({ a: cut(3 + i), b: cut(4 + i), draw: (t) => {
    let s = interroWall() + spotlight() + header(p.head, 300);
    s += `<g transform="translate(540 ${770 + Math.sin(t * 1.2) * 4}) scale(1.3)">${person(t, Object.assign({ speaking: speaking(p.line, t) }, p.look))}</g>`;
    s += plate(540, 1210, p.name, p.role, p.col, p.num);
    s += tag(t, L[p.line].start - .1, 540, 1305, p.tag, { rot: -2, size: 32 });
    s += statement(t, L[p.line], 90, 1370, 900, 330, { accent: p.accent });
    return s;
  } });
});
// 7: Kuzgun's note
S.push({ a: cut(6), b: cut(7), draw: (t) => {
  let s = interroWall() + spotlight(.8) + header("KUZGUN'UN NOTU", 300, C.gold);
  s += `<g transform="translate(540 790) scale(1.2)">${kuzgun(t, { speaking: speaking(7, t) })}</g>`;
  const a1 = wT(7, 'Üç'), a2 = wT(7, 'Ama');
  if (t > a1) s += `<g opacity="${prog(t, a1, a1 + .2)}">${txt(540, 1330, 'ÜÇ İFADE DE MAKUL.', { size: 66, fill: C.cream, stroke: '#0b1222', sw: 10 })}</g>`;
  if (t > a2) s += `<g transform="translate(540 1450) scale(${lerp(1.4, 1, ease.out(prog(t, a2, a2 + .25)))})">${txt(0, 0, 'O SES NEREDEN GELDİ?', { size: 72, fill: C.red, stroke: '#0b1222', sw: 10 })}</g>`;
  return s;
} });
// 8: final question
S.push({ a: cut(7), b: TL.duration, shake: .6, draw: (t) => {
  const t0 = cut(7);
  let s = `<rect width="${W}" height="${H}" fill="#0c1324"/>` + snowfall(t, 9, 40, .3, 30);
  s += txt(W / 2, 270, 'SİZCE', { size: 76, fill: C.cream }) + txt(W / 2, 370, 'KATİL KİM?', { size: 104, fill: C.red });
  const cards = [['Suna', 1, C.blue, LOOK.suna, 'Bir'], ['Mahir', 2, C.green, LOOK.mahir, 'iki'], ['Vedat', 3, C.orange, LOOK.vedat, 'üç']];
  cards.forEach(([n, num, col, look, w], i) => {
    const ta = t0 + .15 * i, k = ease.back(prog(t, ta, ta + .3)), hw = wT(8, w), hot = t > hw && t < hw + .9;
    s += `<g transform="translate(${215 + i * 325} 640) scale(${k * (hot ? 1.06 : 1)})">${polaroid(t, 0, 0, 280, n, tt => person(tt, look), { num, numColor: col, rot: [-3, 2, -2][i], border: hot ? col : 'none' })}</g>`;
  });
  const kp = ease.out(prog(t, t0 + .6, t0 + 1));
  s += `<g opacity="${kp}"><rect x="140" y="860" width="800" height="330" rx="8" fill="#5a4a3e" stroke="#3a4560" stroke-width="4"/>
    <clipPath id="cp"><rect x="140" y="860" width="800" height="330" rx="8"/></clipPath><g clip-path="url(#cp)">
    <g transform="translate(140 860) scale(.74 .3) translate(0 -300)">${study(t, { doorBolt: 'closed' })}</g></g>
    ${txt(170, 896, 'ÇALIŞMA ODASI · 21:15', { size: 22, fill: '#e9dcb8', family: MONO, weight: 700, anchor: 'start', ls: 2 })}</g>`;
  s += `<g opacity="${prog(t, t0 + .8, t0 + 1.1)}">${txt(W / 2, 1290, '1, 2 YA DA 3?', { size: 70, fill: C.yellow })}${txt(W / 2, 1360, 'YORUMA YAZ', { size: 50, fill: C.cream, ls: 3 })}</g>`;
  const k1 = wT(9, 'Kuzgun'), k2 = wT(9, 'Sen');
  if (t > k1) s += `<g opacity="${prog(t, k1, k1 + .2)}">${txt(W / 2, 1460, 'KUZGUN HER ŞEYİ GÖRÜR.', { size: 46, fill: C.cream })}</g>`;
  if (t > k2) s += `<g opacity="${prog(t, k2, k2 + .2)}">${txt(W / 2, 1520, 'SEN DE DUYDUN MU?', { size: 46, fill: '#6fb0ff' })}</g>`;
  s += `<g transform="translate(${W / 2} 1630) scale(${ease.back(prog(t, t0 + 1, t0 + 1.3))})">${pill(0, 0, 'ÇÖZÜM YARIN · 19:30')}</g>`;
  return s;
} });

function renderAt(t) {
  const i = Math.max(0, S.findIndex(s => t >= s.a && t < s.b));
  const sc = S[i < 0 ? S.length - 1 : i];
  const over = progressBar(t, i, S.length, prog(t, sc.a, sc.b)) + (t > TL.duration - .4 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${prog(t, TL.duration - .4, TL.duration)}"/>` : '');
  return frame(t, compose(t, S), over);
}
