// Dosya #16 "Mühürlü Oda" — ÇÖZÜM
const L = TL.lines;
const wT = (i, w, end = false) => { const x = L[i].words.find(v => v[0].toLowerCase().replace(/[^a-zçğıöşü0-9]/g, '').startsWith(w.toLowerCase())); return x ? x[end ? 2 : 1] : L[i].start; };
const speaking = (i, t) => L[i].words.some(w => t >= w[1] - .02 && t <= w[2] + .02);
const cut = i => (L[i].end + L[i + 1].start) / 2;
const CHIP = 'DOSYA #16 · ÇÖZÜM';
const TUBE = 'M250,1250 V1050 H560 V700 H780 V560';

// floor plan: kitchen (bottom-left), study (top-right), corridor
function plan(t, o = {}) {
  let g = bpPath('M120,1000H500V1340H120Z', 5) + bpLabel(310, 1310, 'MUTFAK', { size: 30 });
  g += bpPath('M600,380H960V760H600Z', 5) + bpLabel(780, 420, 'ÇALIŞMA ODASI', { size: 28 });
  g += bpPath('M500,1000V780H600', 3, { dash: '12 8' }) + bpLabel(530, 900, 'KORİDOR', { size: 22 });
  g += bpPath('M600,560V640', 10, { color: '#123f7f' }) + bpLabel(560, 610, 'KAPI', { size: 20, anchor: 'end' });
  if (o.tube != null) g += bpPath(TUBE, 8, { draw: o.tube, color: '#ffd23f' });
  if (o.tube > .98) g += `<circle cx="250" cy="1260" r="22" fill="none" stroke="#ffd23f" stroke-width="6"/><circle cx="780" cy="550" r="22" fill="none" stroke="#ffd23f" stroke-width="6"/>`;
  return bpInk(g);
}
const S = [];
// 0: trap reveal
S.push({ a: 0, b: cut(0), draw: (t) => {
  let s = `<rect width="${W}" height="${H}" fill="#0c1324"/>` + snowfall(t, 9, 40, .25, 30) + chip(CHIP, 250);
  s += `<g transform="translate(${W / 2} 380) scale(${lerp(1.3, 1, ease.out(prog(t, 0, .35)))})">${txt(0, 0, 'KATİL KİMDİ?', { size: 110, fill: C.red })}</g>`;
  const cards = [['Suna', 1, C.blue, LOOK.suna], ['Mahir', 2, C.green, LOOK.mahir], ['Vedat', 3, C.orange, LOOK.vedat]];
  const tz = wT(0, 'Suna');
  cards.forEach(([n, num, col, look], i) => {
    const ta = .2 + .15 * i, k = ease.back(prog(t, ta, ta + .3));
    s += `<g transform="translate(${215 + i * 325} 760) scale(${k})">${polaroid(t, 0, 0, 290, n, tt => person(tt, look), { num, numColor: col, rot: [-3, 2, -2][i] })}`;
    if (i === 0 && t > tz) { const kk = ease.out(prog(t, tz, tz + .25)); s += `<path d="M-120 -150 L${lerp(-120, 120, kk)} ${lerp(-150, 150, kk)} M120 -150 L${lerp(120, -120, kk)} ${lerp(-150, 150, kk)}" stroke="${C.red}" stroke-width="20" stroke-linecap="round"/>`; }
    s += '</g>';
  });
  s += stamp(t, wT(0, 'tuzağa') + .1, W / 2, 1110, 'İLK TUZAK', { size: 110, rot: -6 });
  return s + caption(t, L[0], 1440);
} });
// 1: the voice was real — but not from inside
S.push({ a: cut(0), b: cut(1), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 16-A · KAT PLANI', code: 'ÇERKEŞ KONAĞI' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'SES NEREDEN GELDİ?', { size: 48 });
  s += plan(t, {});
  const kv = wT(1, 'içinden');
  s += `<g opacity="${prog(t, wT(1, 'sesi'), wT(1, 'sesi') + .3)}">${txt(780, 590, '?', { size: 140, fill: '#ffd23f' })}</g>`;
  if (t > kv) s += `<g opacity="${prog(t, kv, kv + .3)}"><path d="M640 420 L920 720 M920 420 L640 720" stroke="#ff6a5a" stroke-width="12"/></g>`;
  return s + caption(t, L[1], 1640);
} });
// 2: the speaking tube
S.push({ a: cut(1), b: cut(2), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 16-B · BORU', code: 'DUVAR İÇİ' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'DUVARDAKİ BORU', { size: 48 });
  const kt = prog(t, wT(2, 'mutfaktan') - .2, wT(2, 'uzanan') + .4);
  s += plan(t, { tube: kt });
  if (t > wT(2, 'sesi')) {
    const ph = (t * 1.2) % 1;
    for (let i = 0; i < 4; i++) {
      const f = (ph + i / 4) % 1, pts = [[250, 1250], [250, 1050], [560, 1050], [560, 700], [780, 700], [780, 560]];
      const segs = pts.slice(1).map((p, k) => Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1])), tot = segs.reduce((a, b) => a + b);
      let d = f * tot, k = 0; while (d > segs[k]) { d -= segs[k]; k++; }
      const x = lerp(pts[k][0], pts[k + 1][0], d / segs[k]), y = lerp(pts[k][1], pts[k + 1][1], d / segs[k]);
      s += `<circle cx="${x}" cy="${y}" r="16" fill="#ffd23f" opacity="${1 - f * .5}"/>`;
    }
    s += txt(W / 2, 1460, 'SES ODANIN İÇİNDENMİŞ GİBİ GELİR', { size: 36, fill: '#ffd23f', family: MONO, weight: 700 });
  }
  return s + caption(t, L[2], 1640);
} });
// 3: who knew the tube? the steward
S.push({ a: cut(2), b: cut(3), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 16-B · BORU', code: 'DUVAR İÇİ' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'BORUYU KİM BİLİRDİ?', { size: 48 });
  s += plan(t, { tube: 1 });
  const km = wT(3, 'kahya');
  if (t > km - .2) { const k = ease.back(prog(t, km - .2, km + .2)); s += `<g transform="translate(300 1130) scale(${.42 * k})"><circle r="250" fill="#123f7f" stroke="#ffd23f" stroke-width="12"/><g transform="translate(0 60)">${person(t, Object.assign({}, LOOK.mahir))}</g></g>`; }
  if (t > km) s += txt(W / 2, 1480, 'KAHYA MAHİR', { size: 60, fill: '#ffd23f', family: MONO, weight: 700 });
  return s + caption(t, L[3], 1640);
} });
// 4: time — the watch was broken later
S.push({ a: cut(3), b: cut(4), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 16-C · ZAMAN', code: 'SAAT · ELEKTRİK' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'SAAT YALAN SÖYLÜYOR', { size: 48 });
  let g = bpPath('M140,620H940', 5);
  [['20:00', 300], ['21:15', 780]].forEach(([h, x]) => { g += bpPath(`M${x},595V645`, 4) + bpLabel(x, 700, h, { size: 32 }); });
  s += bpInk(g);
  const k1 = wT(4, 'Elektrik'), k2 = wT(4, 'Cep'), k3 = wT(4, 'Mahir');
  if (t > k1) s += `<g opacity="${prog(t, k1, k1 + .3)}">${txt(300, 560, 'ELEKTRİK KESİLDİ', { size: 30, fill: '#eef6ff', family: MONO, weight: 700 })}</g>`;
  if (t > k2) s += `<g opacity="${prog(t, k2, k2 + .3)}">${pocketWatch(t, 780, 920, .9, 9, 15, true)}</g>`;
  if (t > k3) { s += bpCircle(780, 920, 160, 160, prog(t, k3, k3 + .5), '#ffd23f'); s += txt(W / 2, 1240, 'SAAT SONRADAN KIRILDI', { size: 46, fill: '#ffd23f', family: MONO, weight: 700 }) + txt(W / 2, 1310, 'ZAMAN İLERİ ÇEKİLDİ', { size: 40, fill: '#ffd23f', family: MONO, weight: 700 }); }
  return s + caption(t, L[4], 1640);
} });
// 5: the bolt pulled with a wire
S.push({ a: cut(4), b: cut(5), draw: (t) => {
  let s = blueprintBg({ title: 'DELİL 16-D · SÜRGÜ', code: 'KAPI KESİTİ' }) + chip(CHIP, 140) + bpLabel(W / 2, 260, 'KAPI NASIL KİLİTLENDİ?', { size: 48 });
  let g = bpPath('M460,400V1260', 8) + bpLabel(300, 450, 'İÇERİ', { size: 30 }) + bpLabel(780, 450, 'DIŞARI', { size: 30 });
  g += bpPath('M460,1260H980', 4) + bpPath('M150,1260H440', 4);
  const kw = prog(t, wT(5, 'telle') - .3, wT(5, 'çekilmişti', true));
  const bx = lerp(330, 380, kw);
  g += bpPath('M300,760H420V820H300Z', 4) + bpPath(`M${bx - 40},780H${bx + 40}V800H${bx - 40}Z`, 4);
  g += bpPath(`M${bx - 40},790 Q260,1000 360,1250 L470,1255 L${lerp(700, 960, kw)},1250`, 3, { color: '#ffd23f', dash: '8 6' });
  s += bpInk(g);
  if (t > wT(5, 'lifleri')) { s += bpCircle(bx, 790, 90, 90, prog(t, wT(5, 'lifleri'), wT(5, 'lifleri') + .5), '#ff6a5a'); s += txt(W / 2, 1420, 'TEL LİFLERİ SÜRGÜDE', { size: 46, fill: '#ff6a5a', family: MONO, weight: 700 }); }
  return s + caption(t, L[5], 1640);
} });
// 6: silent-film flashback — the whole night
S.push({ a: cut(5), b: cut(6), draw: (t) => {
  const t0 = cut(5), ft = filmTime(t), m1 = wT(6, 'sonra'), m2 = wT(6, 'Ardından');
  let s;
  if (t < m1) { s = study(ft, { doorBolt: 'open', body: true, dark: true }) + `<g transform="translate(560 1080) scale(.85)">${person(ft, Object.assign({ smile: -8 }, LOOK.mahir))}</g>` + txt(W / 2, 330, 'O GECE · 20:10', { size: 48, fill: '#ece8dd', family: SERIF, weight: 700, ls: 6 }); }
  else if (t < m2) {
    s = `<rect width="${W}" height="${H}" fill="#4a3a30"/><rect y="1300" width="${W}" height="620" fill="#2a1c14"/>` + speakTube(400, 860, 1.4, 600, 'up');
    s += `<g transform="translate(560 1000) scale(.9)">${person(ft, Object.assign({ speaking: true }, LOOK.mahir))}</g>` + txt(W / 2, 330, 'MUTFAK · 21:15', { size: 48, fill: '#ece8dd', family: SERIF, weight: 700, ls: 6 });
    s += `<g transform="translate(540 560)">${txt(0, 0, '"KİMSE İÇERİ GİRMESİN!"', { size: 60, fill: '#ece8dd', family: SERIF, weight: 700 })}</g>`;
  } else {
    const k = prog(ft, m2, m2 + 1.6);
    s = `<rect width="${W}" height="${H}" fill="#3a2a20"/><rect y="1350" width="${W}" height="570" fill="#1a120c"/><g transform="translate(540 1350)"><rect x="-200" y="-760" width="400" height="760" fill="#6a4228" stroke="#3a2414" stroke-width="10"/></g>`;
    s += `<path d="M560 1350 Q${lerp(600, 820, k)} ${1350 + 10} ${lerp(620, 900, k)} 1330" stroke="#ece8dd" stroke-width="4" fill="none"/>`;
    s += `<g transform="translate(${lerp(640, 900, k)} 1150) scale(.75)">${person(ft, Object.assign({ smile: -8 }, LOOK.mahir))}</g>` + txt(W / 2, 330, 'KAPININ ALTINDAN TEL', { size: 48, fill: '#ece8dd', family: SERIF, weight: 700, ls: 4 });
  }
  return flashback(t, s, { iris: [t0 - .1, t0 + .45, 99, 100], sepia: true }) + caption(t, L[6], 1660);
} });
// 7-8: Mahir confesses, verdict
S.push({ a: cut(6), b: cut(8), draw: (t) => {
  let s = interroWall() + spotlight() + chip(CHIP, 250);
  s += `<g transform="translate(540 ${770 + Math.sin(t * 1.2) * 4}) scale(1.3)">${person(t, Object.assign({ speaking: speaking(7, t), smile: -8 }, LOOK.mahir))}</g>`;
  s += plate(540, 1210, 'MAHİR', 'KAHYA', C.green, 2);
  s += statement(t, L[7], 90, 1300, 900, 240, { accent: C.green, title: "MAHİR'İN İFADESİ" });
  s += stamp(t, wT(8, 'Katil'), 540, 760, 'KATİL', { size: 130, rot: -9 });
  return s + caption(t, L[8], 1660);
} });
// 9: outro
S.push({ a: cut(8), b: TL.duration, draw: (t) => {
  const t0 = cut(8);
  let s = interroWall() + spotlight(.8) + chip(CHIP, 250);
  s += `<g transform="translate(540 760) scale(1.2)">${kuzgun(t, { speaking: speaking(9, t) })}</g>`;
  s += `<g opacity="${prog(t, t0, t0 + .3)}">${txt(W / 2, 1300, 'DOSYA KAPANDI', { size: 84, fill: C.cream, stroke: '#0b1222', sw: 10 })}${txt(W / 2, 1360, 'DOĞRU BİLENLER YORUMLARDA', { size: 38, fill: C.gold, ls: 1 })}</g>`;
  const tn = L[9].start;
  if (t > tn - .1) { const k = ease.out(prog(t, tn - .1, tn + .25)); s += `<g opacity="${k}">${txt(W / 2, 1500, 'DOSYA #17 · BİGA', { size: 72, fill: C.red })}${txt(W / 2, 1570, 'PAZARTESİ · 19:30', { size: 46, fill: C.cream, ls: 2 })}</g>`; }
  return s;
} });

function renderAt(t) {
  const i = Math.max(0, S.findIndex(s => t >= s.a && t < s.b));
  const sc = S[i < 0 ? S.length - 1 : i];
  const over = progressBar(t, i, S.length, prog(t, sc.a, sc.b)) + (t > TL.duration - .5 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${prog(t, TL.duration - .5, TL.duration)}"/>` : '');
  return frame(t, compose(t, S), over);
}
