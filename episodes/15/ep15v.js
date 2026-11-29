// Dosya #15 "Sürgülü Oda" — VAKA
const L = TL.lines;
const wT = (i, w, end = false) => { const x = L[i].words.find(v => v[0].toLowerCase().startsWith(w.toLowerCase())); return x ? x[end ? 2 : 1] : L[i].start; };
const speaking = (i, t) => L[i].words.some(w => t >= w[1] - .02 && t <= w[2] + .02);
const cut = i => (L[i].end + L[i + 1].start) / 2;
const corridor = () => `<rect width="${W}" height="${H}" fill="#b88a58"/>` + [...Array(14)].map((_, i) => `<rect x="0" y="${i * 140}" width="${W}" height="4" fill="#000" opacity=".08"/>`).join('') + `<rect y="1420" width="${W}" height="500" fill="#8a6440"/>`;

function titleBlock(t, y = 200) {
  const k = ease.out(prog(t, 0, .5)), out = 1 - prog(t, 4.8, 5.3);
  return `<g opacity="${k * out}" transform="translate(0 ${(1 - k) * -30})">
   ${txt(W / 2, y, 'SİZCE', { size: 84, fill: C.cream, stroke: '#0b1222', sw: 8 })}
   ${txt(W / 2, y + 112, 'KATİL KİM?', { size: 124, fill: C.red, stroke: '#0b1222', sw: 10 })}
   ${txt(W / 2, y + 172, '— DOSYA #15 · MARDİN —', { size: 30, fill: '#efe6d6', family: MONO, weight: 700, ls: 6 })}</g>`;
}
const S = [];
// 0: Mardin at dusk → locked workshop door
S.push({ a: 0, b: cut(0), draw: (t) => {
  const sw = wT(0, 'Telkari') - .1;
  let s = '';
  if (t < sw + .4) s += `<g opacity="${1 - prog(t, sw, sw + .4)}">${mardinSkyline(t, 1150)}${titleBlock(t, 190)}</g>`;
  if (t > sw) {
    s += `<g opacity="${prog(t, sw, sw + .4)}">${corridor()}${atelierDoor(t, 540, 1350, 1.4, { label: 'ŞÜKRÜ USTA · TELKARİ' })}`;
    const tk = wT(0, 'ses');
    if (t > tk - .3) s += `<g opacity="${prog(t, tk - .3, tk)}">${txt(860, 640, 'TAK TAK', { size: 64, fill: '#fff', stroke: '#111', sw: 10, rot: 8 })}</g>`;
    s += tag(t, wT(0, 'saatlerdir'), 300, 560, 'SAATLERDİR SES YOK', { rot: -4 }) + '</g>';
  }
  return s + caption(t, L[0], 1620);
} });
// 1: Yusuf "breaks" the door; master on the floor
S.push({ a: cut(0), b: cut(1), draw: (t) => {
  const hit = wT(1, 'kırdı'), dead = wT(1, 'ölüydü');
  let s = corridor();
  const open = ease.out(prog(t, hit, hit + .35));
  if (t > hit) s += `<g opacity="${open}"><ellipse cx="560" cy="1360" rx="200" ry="40" fill="#000" opacity=".25"/><path d="M420 1340 q40 -60 120 -50 q90 10 140 60" stroke="#fff" stroke-width="6" fill="none" stroke-dasharray="14 10"/></g>`;
  s += atelierDoor(t, 540, 1350, 1.4, { open, label: 'ŞÜKRÜ USTA · TELKARİ' });
  if (t < hit + .3) { const k = prog(t, hit - .8, hit); s += `<g transform="translate(${lerp(1000, 820, ease.inOut(k))} 1000) scale(.9)">${person(t, Object.assign({}, LOOK.yusuf))}</g>`; }
  else s += `<g transform="translate(860 1050) scale(.8)">${person(t, Object.assign({}, LOOK.yusuf))}</g>`;
  s += `<g transform="translate(170 1120) scale(.6)">${person(t, Object.assign({ smile: -6 }, LOOK.nisan))}</g>`;
  s += tag(t, wT(1, 'sürgülü'), 540, 360, 'İÇERİDEN SÜRGÜLÜ', { bg: C.navy, rot: -3 });
  s += tag(t, dead, 560, 1240, 'USTA ÖLÜ', { rot: 3 });
  if (t > hit - .05 && t < hit + .25) s += `<rect width="${W}" height="${H}" fill="#fff" opacity="${.35 * (1 - prog(t, hit - .05, hit + .25))}"/>`;
  return s + caption(t, L[1], 1620);
} });
// 2: the window over the roof (bars visible)
S.push({ a: cut(1), b: cut(2), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="${STONE}"/>` + [...Array(14)].map((_, i) => `<rect x="0" y="${i * 140}" width="${W}" height="4" fill="#000" opacity=".08"/>`).join('');
  s += barredWindow(t, 540, 900, 1.9, { ajar: true });
  s += pigeon(380, 1200, 1.2, t, 1) + pigeon(700, 1220, 1.1, t, 2);
  s += tag(t, wT(2, 'aralıktı'), 540, 420, 'PENCERE ARALIK', { rot: -3 });
  return s + caption(t, L[2], 1620);
} });
// 3..5 interrogations
const SUS = [
  { line: 3, head: 'ŞÜPHELİ 1/3', name: 'YUSUF', role: 'KALFA', col: '#3a7bff', num: 1, tag: 'İÇERİ İLK O GİRDİ', accent: C.blue, look: LOOK.yusuf },
  { line: 4, head: 'ŞÜPHELİ 2/3', name: 'NİSAN', role: 'USTANIN KIZI', col: C.green, num: 2, tag: 'ANAHTAR ONDA', accent: C.green, look: LOOK.nisan },
  { line: 5, head: 'ŞÜPHELİ 3/3', name: 'BEHÇET', role: 'KOMŞU · GÜVERCİNCİ', col: C.orange, num: 3, tag: 'DAMDA İZLERİ VAR', accent: C.orange, look: LOOK.behcet },
];
SUS.forEach((p, i) => {
  S.push({ a: cut(2 + i), b: cut(3 + i), draw: (t) => {
    let s = interroWall() + spotlight() + header(p.head, 300);
    s += `<g transform="translate(540 ${770 + Math.sin(t * 1.2) * 4}) scale(1.3)">${person(t, Object.assign({ speaking: speaking(p.line, t) }, p.look))}</g>`;
    s += plate(540, 1210, p.name, p.role, p.col, p.num);
    s += tag(t, L[p.line].start - .1, 540, 1305, p.tag, { rot: -2, size: 32 });
    s += statement(t, L[p.line], 90, 1370, 900, 330, { accent: p.accent });
    return s;
  } });
});
// 6: roof dust (loud trap) → "look at the broken door" (quiet clue)
S.push({ a: cut(5), b: cut(6), draw: (t) => {
  const sw = wT(6, 'Ama') - .1;
  let s = '';
  if (t < sw + .4) {
    let r = `<rect width="${W}" height="${H}" fill="url(#dusk)"/><rect y="900" width="${W}" height="1020" fill="${STONE}"/>`;
    r += barredWindow(t, 820, 980, .8, { ajar: true }) + bootprints(80, 1700, 700, 1150, 12, ease.out(prog(t, cut(5), cut(5) + 1.5)), '#8a6a4a');
    r += pigeon(300, 1000, .9, t, 3) + tag(t, wT(6, 'Behçet'), 400, 860, 'BEHÇET\'İN İZLERİ', { rot: -3 });
    s += `<g opacity="${1 - prog(t, sw, sw + .4)}">${r}</g>`;
  }
  if (t > sw) {
    // close-up of the "broken" door: swung open, keeper and wood perfectly intact
    let d = corridor() + atelierDoor(t, 540, 1420, 1.65, { open: 1 });
    s += `<g opacity="${prog(t, sw, sw + .4)}">${d}</g>`;
  }
  return s + caption(t, L[6], 1700);
} });
// 7: final question
S.push({ a: cut(6), b: TL.duration, shake: .6, draw: (t) => {
  const t0 = cut(6);
  let s = `<rect width="${W}" height="${H}" fill="#0c1324"/>` + dust(t, 9, 30, .25);
  s += txt(W / 2, 270, 'SİZCE', { size: 76, fill: C.cream }) + txt(W / 2, 370, 'KATİL KİM?', { size: 104, fill: C.red });
  const cards = [['Yusuf', 1, C.blue, LOOK.yusuf, 'Bir'], ['Nisan', 2, C.green, LOOK.nisan, 'iki'], ['Behçet', 3, C.orange, LOOK.behcet, 'üç']];
  cards.forEach(([n, num, col, look, w], i) => {
    const ta = t0 + .15 * i, k = ease.back(prog(t, ta, ta + .3)), hw = wT(7, w), hot = t > hw && t < hw + .9;
    s += `<g transform="translate(${215 + i * 325} 640) scale(${k * (hot ? 1.06 : 1)})">${polaroid(t, 0, 0, 280, n, tt => person(tt, look), { num, numColor: col, rot: [-3, 2, -2][i], border: hot ? col : 'none' })}</g>`;
  });
  const kp = ease.out(prog(t, t0 + .6, t0 + 1));
  s += `<g opacity="${kp}"><rect x="140" y="860" width="800" height="330" rx="8" fill="#b88a58" stroke="#3a4560" stroke-width="4"/>
    <clipPath id="cp"><rect x="140" y="860" width="800" height="330" rx="8"/></clipPath><g clip-path="url(#cp)">
    ${atelierDoor(t, 420, 1240, .62, { open: 1 })}${barredWindow(t, 790, 1080, .55, { ajar: true })}</g>
    ${txt(170, 896, 'ATÖLYE · KAPI VE PENCERE', { size: 22, fill: '#2a1c14', family: MONO, weight: 700, anchor: 'start', ls: 2 })}</g>`;
  s += `<g opacity="${prog(t, t0 + .8, t0 + 1.1)}">${txt(W / 2, 1290, '1, 2 YA DA 3?', { size: 70, fill: C.yellow })}${txt(W / 2, 1360, 'YORUMA YAZ', { size: 50, fill: C.cream, ls: 3 })}</g>`;
  const k1 = wT(8, 'Kuzgun'), k2 = wT(8, 'Sen');
  if (t > k1) s += `<g opacity="${prog(t, k1, k1 + .2)}">${txt(W / 2, 1460, 'KUZGUN HER ŞEYİ GÖRÜR.', { size: 46, fill: C.cream })}</g>`;
  if (t > k2) s += `<g opacity="${prog(t, k2, k2 + .2)}">${txt(W / 2, 1520, 'SEN DE GÖRDÜN MÜ?', { size: 46, fill: '#6fb0ff' })}</g>`;
  s += `<g transform="translate(${W / 2} 1630) scale(${ease.back(prog(t, t0 + 1, t0 + 1.3))})">${pill(0, 0, 'ÇÖZÜM YARIN · 19:30')}</g>`;
  return s;
} });

function renderAt(t) {
  const i = Math.max(0, S.findIndex(s => t >= s.a && t < s.b));
  const sc = S[i < 0 ? S.length - 1 : i];
  const over = progressBar(t, i, S.length, prog(t, sc.a, sc.b)) + (t > TL.duration - .4 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${prog(t, TL.duration - .4, TL.duration)}"/>` : '');
  return frame(t, compose(t, S), over);
}
