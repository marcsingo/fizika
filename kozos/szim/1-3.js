/* 3. fejezet, hajítások. Színek: kék = vízszintes, vörös = függőleges, fekete = a test és az eredő. */
{
const NYIL = 90;                                // a kezdősebesség nyilának hossza képpontban
const sebessegek = (g, x, y, vx, vy, k, eredo = true) => {
  g.nyil(x, y, vx * k, 0, 'kek', 'v_x'); g.nyil(x, y, 0, vy * k, 'voros', 'v_y'); if (eredo) g.nyil(x, y, vx * k, vy * k, 'ink', 'v');
};
const V = (x, n = 1) => `<span class="v">${sz(x, n)}</span>`, F = (x, n = 1) => `<span class="f">${sz(x, n)}</span>`;
const VX = '<i class="v">v<sub>x</sub></i>', VY = '<i class="f">v<sub>y</sub></i>';

/* ---------- Példa 3.7: lövés a domboldalra ---------- */
const domb = p => {
  const vx = p.v * Math.cos(p.a * RAD), vy = p.v * Math.sin(p.a * RAD), D = vy * vy - 2 * G * p.h, ok = D > 1e-9;
  const t1 = ok ? (vy - Math.sqrt(D)) / G : NaN, t2 = ok ? (vy + Math.sqrt(D)) / G : 2 * vy / G;
  return { vx, vy, ok, t1, t2, x: t => vx * t, y: t => vy * t - G * t * t / 2 };
};
SZIM['1/mechanika/3/peldafeladat/7'] = {
  leiras: 'Lövedék pályája, amely egy domb tetején ér földet', arany: .6,
  params: [
    { id: 'v', nev: 'Kezdősebesség', jel: 'v<sub>0</sub>', egys: 'm/s', min: 20, max: 70, step: 1, def: 50, szin: 'ink' },
    { id: 'a', nev: 'Kilövési szög', jel: 'θ<sub>0</sub>', egys: '°', min: 10, max: 85, step: 1, def: 55, szin: 'ink' },
    { id: 'h', nev: 'A domb magassága', jel: 'h', egys: 'm', min: 0, max: 120, step: 1, def: 60, szin: 'voros' }],
  kapcs: [{ id: 'n', nev: 'Sebesség és összetevői', def: true }],
  kezd: .8,
  ido: p => domb(p).t2,
  hatar: p => { const d = domb(p); return { x0: 0, x1: kerekFel(d.x(d.t2) * 1.12, 50), y0: 0, y1: kerekFel(Math.max(p.h, d.vy ** 2 / 20) * 1.12, 20) }; },
  rajz(g, p, t, T) {
    const d = domb(p), xl = d.x(T);
    g.racs('x (m)', 'y (m)');
    if (d.ok && p.h > 0) {
      const w = .62 * (xl - d.x(d.t1)), pt = [];
      for (let i = 0; i <= 50; i++) { const s = i / 50; pt.push([xl - w + w * s, p.h * s * s * (3 - 2 * s)]); }
      g.folt([...pt, [g.h.x1, p.h], [g.h.x1, 0]], 'fold');
    }
    g.vonal([[0, 0], [g.h.x1, 0]], 'ink');
    if (p.h > 0) { g.vonal([[0, p.h], [g.h.x1, p.h]], 'voros', { sr: [7, 5], v: 1.5 }); g.ir(g.X(g.h.x1) - 4, g.Y(p.h) - 13, `h = ${p.h} m`, { sz: 'voros', ig: 'right' }); }
    g.vonal(palya(T, d.x, d.y), 'ink', { sr: [2, 6], v: 2, a: .8 });
    g.vonal(palya(t, d.x, d.y), 'ink', { v: 2.5 });
    g.iv(0, 0, 0, p.a, 34, p.a + '°');
    if (d.ok && p.h > 0) for (const [k, q] of [['t₁', d.t1], ['t₂', d.t2]]) {
      g.pont(d.x(q), p.h, 'voros', 6, { ures: true }); g.ir(g.X(d.x(q)) + (k === 't₁' ? -12 : 0), g.Y(p.h) + (k === 't₁' ? -16 : 20), `${k} = ${sz(q)} s`, { ig: k === 't₁' ? 'right' : 'center' });
    }
    if (p.n) sebessegek(g, d.x(t), d.y(t), d.vx, d.vy - G * t, NYIL / p.v);
    g.pont(d.x(t), d.y(t));
  },
  adatok: (p, t) => { const d = domb(p), vy = d.vy - G * t; return [
    ['vízszintes távolság, <i>x</i>', sz(d.x(t), 1) + ' m', 'kek'], ['magasság, <i>y</i>', sz(d.y(t), 1) + ' m', 'voros'],
    ['vízszintes sebesség, <i>v<sub>x</sub></i>', sz(d.vx, 1) + ' m/s', 'kek'], ['függőleges sebesség, <i>v<sub>y</sub></i>', sz(vy, 1) + ' m/s', 'voros'],
    ['a sebesség nagysága, <i>v</i>', sz(Math.hypot(d.vx, vy), 1) + ' m/s'], ['iránya a vízszinteshez', sz(Math.atan2(vy, d.vx) / RAD, 1) + '°']]; },
  uzenet: p => { const d = domb(p); return d.ok
    ? `<p class="k">Mikor van a lövedék <i>h</i> magasan?&ensp; 5<i>t</i>² − ${sz(d.vy, 1)}<i>t</i> + ${p.h} = 0</p><p>Két megoldás: ${sz(d.t1)} s (felfelé menet) és ${sz(d.t2)} s (lefelé jövet). A becsapódás a második.</p>`
    : `<p>A lövedék legfeljebb ${sz(d.vy ** 2 / 20, 1)} m magasra jut, a ${p.h} m-es dombot nem éri el. Az egyenletnek ilyenkor nincs valós megoldása.</p>`; },
  keplet: `${VX} = <i>v</i><sub>0</sub> cos <i>θ</i><sub>0</sub> <span class="v">állandó</span><br>${VY} = <i>v</i><sub>0</sub> sin <i>θ</i><sub>0</sub> − <i>gt</i><br><i class="v">x</i> = <i>v</i><sub>0</sub> cos <i>θ</i><sub>0</sub> · <i>t</i><br><i class="f">y</i> = <i>v</i><sub>0</sub> sin <i>θ</i><sub>0</sub> · <i>t</i> − ½<i>gt</i>²`,
  feladatok: [
    ['Állítsd az időt t₁-re, majd t₂-re. Miben egyezik és miben különbözik a két pillanat sebessége?', 'A nagysága egyezik, és a vízszintes összetevő is. A függőleges összetevő ugyanakkora, de ellentétes előjelű: egyszer felfelé, egyszer lefelé mutat.'],
    ['Emeld a dombot egyre magasabbra 50 m/s és 55° mellett. Mi történik t₁-gyel és t₂-vel? Mekkora h-nál tűnik el mindkettő?', 'Közelednek egymáshoz, és a pálya csúcsánál találkoznának: h = (v₀ sin θ₀)²/(2g) ≈ 83,9 m. E fölött nincs megoldás.'],
    ['Mikor nulla a függőleges sebesség? Nulla-e ekkor a teljes sebesség?', 'A pálya csúcsán. A teljes sebesség ott sem nulla: a vízszintes összetevő végig megmarad.']]
};

/* ---------- Példa 3.8: lőtávolság ---------- */
SZIM['1/mechanika/3/peldafeladat/8'] = {
  leiras: 'Vízszintes talajról indított hajítás pályája és a pótszöghöz tartozó pálya', arany: .5,
  grafLeiras: 'A lőtávolság a kilövési szög függvényében',
  params: [
    { id: 'v', nev: 'Kezdősebesség', jel: 'v<sub>0</sub>', egys: 'm/s', min: 5, max: 30, step: 1, def: 20, szin: 'ink' },
    { id: 'a', nev: 'Kilövési szög', jel: 'θ', egys: '°', min: 5, max: 85, step: 1, def: 30, szin: 'ink' }],
  kapcs: [{ id: 'k', nev: 'A pótszög pályája is (90° − <i>θ</i>)', def: true }, { id: 'n', nev: 'Sebesség és összetevői', def: false }],
  alap: 'Alaphelyzet', kezd: .55,
  ido: p => lo(p.v, p.a).T,
  hatar: p => { const v = Math.max(p.v, ...(p.meg || []).map(q => q.v)); return { x0: 0, x1: kerekFel(v * v / G * 1.06, 5), y0: 0, y1: kerekFel(v * v / 20 * 1.05, 2) }; },
  rajz(g, p, t, T) {
    const d = lo(p.v, p.a), e = lo(p.v, 90 - p.a);
    g.racs('x (m)', 'y (m)'); g.vonal([[0, 0], [g.h.x1, 0]], 'ink');
    for (const q of p.meg || []) { const u = lo(q.v, q.a); g.vonal(palya(u.T, u.x, u.y), 'ko', { v: 1.5 }); g.ir(g.X(u.R / 2), g.Y(u.m) - 11, q.a + '°', { ig: 'center', sz: 'halk', m: 14 }); }
    if (p.k && p.a !== 45) { g.vonal(palya(e.T, e.x, e.y), 'voros', { sr: [7, 5] }); g.ir(g.X(e.R / 2), g.Y(e.m) - 12, 90 - p.a + '°', { ig: 'center', sz: 'voros' }); }
    g.vonal(palya(T, d.x, d.y), 'ink', { sr: [2, 6], a: .8 }); g.vonal(palya(t, d.x, d.y), 'ink', { v: 2.5 });
    g.ir(g.X(d.R / 2), g.Y(d.m) + 18, p.a + '°', { ig: 'center' });
    g.pont(d.R, 0, 'ink', 6, { ures: true });
    if (p.n) sebessegek(g, d.x(t), d.y(t), d.vx, d.vy - G * t, 70 / p.v);
    g.pont(d.x(t), d.y(t));
  },
  grafHatar: p => ({ x0: 0, x1: 90, y0: 0, y1: p.v * p.v / G * 1.15 }),
  graf(g, p) {
    const R = a => lo(p.v, a).R; g.racs('θ (°)', 'R (m)', { xl: 15 });
    g.vonal(palya(90, a => a, R), 'ink', { v: 2.5 });
    if (p.k && p.a !== 45) { g.vonal([[p.a, R(p.a)], [90 - p.a, R(p.a)]], 'voros', { sr: [7, 5], v: 1.5 }); g.pont(90 - p.a, R(p.a), 'voros', 6); }
    g.vonal([[p.a, 0], [p.a, R(p.a)]], 'ink', { sr: [2, 5], v: 1.5 }); g.pont(p.a, R(p.a), 'ink', 7);
  },
  adatok: p => { const d = lo(p.v, p.a); return [['lőtávolság, <i>R</i>', sz(d.R, 1) + ' m'], ['repülési idő', sz(d.T) + ' s'], ['legnagyobb magasság', sz(d.m, 1) + ' m', 'voros'],
    ['a pótszög repülési ideje', sz(lo(p.v, 90 - p.a).T) + ' s']]; },
  extra(api) {
    api.p.meg = []; let torol;
    api.gomb('Pálya megtartása', () => { api.p.meg = [...api.p.meg.filter(q => q.a !== api.p.a || q.v !== api.p.v), { v: api.p.v, a: api.p.a }].slice(-8); torol.disabled = false; api.ujra(); });
    torol = api.gomb('Megtartottak törlése', () => { api.p.meg = []; torol.disabled = true; api.ujra(); }); torol.disabled = true;
  },
  keplet: `repülési idő: 2<i>v</i><sub>0</sub> sin <i>θ</i> / <i>g</i><br><i>R</i> = <i>v</i><sub>0</sub>² sin(2<i>θ</i>) / <i>g</i><br>legnagyobb, ha 2<i>θ</i> = 90°, vagyis <i>θ</i> = 45°`,
  feladatok: [
    ['Keresd meg a szöget, amelynél a legnagyobb a lőtávolság. Függ-e ez a kezdősebességtől?', 'Mindig 45°. A kezdősebesség csak a grafikon magasságát változtatja, a csúcs helyét nem.'],
    ['Tartsd meg a 20°, 30°, 40°, 50°, 60° és 70° pályáját. Melyik párok érnek ugyanoda?', '20° és 70°, 30° és 60°, 40° és 50°: a két szög összege mindig 90°.'],
    ['A két pótszög közül melyiknél repül tovább a test, és miért ér mégis ugyanoda?', 'A meredekebbnél: nagyobb a függőleges sebessége, ezért tovább van a levegőben, de vízszintesen lassabban halad. A két hatás éppen kiegyenlíti egymást.'],
    ['Kétszerezd meg a kezdősebességet. Hányszoros lesz R?', 'Négyszeres, mert R a sebesség négyzetével arányos.']]
};

/* ---------- Példa 3.9: kő a hídról ---------- */
SZIM['1/mechanika/3/peldafeladat/9'] = {
  leiras: 'Hídról vízszintesen eldobott kő pályája a vízig', arany: .62,
  params: [
    { id: 'v', nev: 'Kezdősebesség', jel: 'v<sub>0</sub>', egys: 'm/s', min: 2, max: 25, step: .1, tiz: 1, def: 11.2 },
    { id: 'h', nev: 'A híd magassága', jel: 'h', egys: 'm', min: 5, max: 60, step: 1, def: 25, szin: 'voros' }],
  kapcs: [{ id: 'l', nev: 'Látóirány a becsapódás helyére', def: true }, { id: 'n', nev: 'Sebesség és összetevői', def: true }],
  kezd: .6,
  ido: p => Math.sqrt(2 * p.h / G),
  hatar: p => { const x = p.v * Math.sqrt(2 * p.h / G); return { x0: -Math.max(p.h, x) * .22, x1: kerekFel(x * 1.2, 5), y0: -p.h * .1, y1: p.h * 1.12 }; },
  rajz(g, p, t, T) {
    const x = s => p.v * s, y = s => p.h - 5 * s * s, h = g.h, v = 7 / g.sy;
    g.folt([[h.x0, h.y0], [h.x1, h.y0], [h.x1, 0], [h.x0, 0]], 'viz');
    g.racs('x (m)', 'magasság a víz felett (m)');
    g.vonal([[h.x0, 0], [h.x1, 0]], 'kek', { v: 1.5 });
    const b = -h.x0; g.folt([[-.62 * b, h.y0], [-.3 * b, h.y0], [-.36 * b, p.h - v], [-.56 * b, p.h - v]], 'ko'); g.folt([[h.x0, p.h - 2 * v], [0, p.h - 2 * v], [0, p.h - v], [h.x0, p.h - v]], 'ko');
    if (p.l) { g.vonal([[0, p.h], [x(T), 0]], 'ink', { sr: [8, 5], v: 1.5 }); g.vonal([[0, p.h], [x(T) * .5, p.h]], 'halk', { sr: [3, 4], v: 1.2 }); g.iv(0, p.h, 0, -Math.atan2(p.h, x(T)) / RAD, 42, sz(Math.atan2(p.h, x(T)) / RAD, 0) + '°'); }
    g.vonal(palya(T, x, y), 'ink', { sr: [2, 6], a: .8 }); g.vonal(palya(t, x, y), 'ink', { v: 2.5 });
    g.pont(x(T), 0, 'ink', 6, { ures: true });
    if (p.n) sebessegek(g, x(t), y(t), p.v, -G * t, 70 / Math.max(p.v, G * T));
    g.pont(x(t), y(t));
  },
  adatok: (p, t, T) => [['vízszintes távolság, <i>x</i>', sz(p.v * t, 1) + ' m', 'kek'], ['esés, <i>y</i> (lefelé pozitív)', sz(5 * t * t, 1) + ' m', 'voros'],
    ['vízszintes sebesség, <i>v<sub>x</sub></i>', sz(p.v, 1) + ' m/s', 'kek'], ['lefelé mutató sebesség, <i>v<sub>y</sub></i>', sz(G * t, 1) + ' m/s', 'voros'],
    ['a sebesség nagysága, <i>v</i>', sz(Math.hypot(p.v, G * t), 1) + ' m/s'], ['iránya a függőlegeshez', sz(Math.atan2(p.v, G * t) / RAD, 1) + '°'],
    ['esési idő a vízig', sz(T) + ' s'], ['becsapódás távolsága', sz(p.v * T, 1) + ' m', 'kek']],
  keplet: `esési idő: √(2<i>h</i> / <i>g</i>), <i>v</i><sub>0</sub>-tól független<br><i class="v">x</i> = <i>v</i><sub>0</sub><i>t</i><br><i class="f">y</i> = ½<i>gt</i>² &ensp;(lefelé pozitív)<br><i>v</i> = √(${VX}² + ${VY}²)`,
  feladatok: [
    ['Változtasd a kezdősebességet. Mi változik, és mi marad ugyanaz?', 'A távolság és a becsapódási sebesség változik. Az esési idő nem, mert csak a magasságtól függ.'],
    ['Állítsd a hidat 50 m-re, és keresd meg azt a kezdősebességet, amellyel a becsapódás helye megint 45° alatt látszik.', 'Most x = h = 50 m és az esési idő √10 ≈ 3,16 s, ezért v₀ = 50/3,16 ≈ 15,8 m/s.'],
    ['45°-os látóiránynál miért nem 45°-os a becsapódás iránya?', 'A látóirány az átlagos mozgásirányt adja, a kő viszont egyre meredekebben esik. A végén v_y = 2h/t, ami itt a vízszintes sebesség kétszerese.']]
};

/* ---------- Elmélet 2: egy hajítás, két egyszerű mozgás ---------- */
SZIM['1/mechanika/3/elmelet/2'] = {
  leiras: 'Ferdén elhajított test, valamint vízszintes és függőleges vetületének mozgása', arany: .56,
  grafLeiras: 'A vízszintes és a függőleges sebesség az idő függvényében',
  params: [
    { id: 'v', nev: 'Kezdősebesség', jel: 'v<sub>0</sub>', egys: 'm/s', min: 10, max: 25, step: 1, def: 20, szin: 'ink' },
    { id: 'a', nev: 'Kilövési szög', jel: 'θ', egys: '°', min: 20, max: 90, step: 1, def: 60, szin: 'ink' }],
  kapcs: [{ id: 'x', nev: 'Vízszintes mozgás bekapcsolva', def: true }, { id: 'y', nev: 'Nehézségi erő bekapcsolva', def: true }, { id: 's', nev: 'Pillanatképek 0,25 s-onként', def: true }],
  alap: 'Alaphelyzet', kezd: .7,
  ido: p => 2 * p.v * Math.sin(p.a * RAD) / G,
  hatar: p => ({ x0: -4, x1: kerekFel(p.v * p.v / G * 1.05, 5), y0: -2.5, y1: kerekFel(p.v * p.v / 20 * 1.1, 2) }),
  rajz(g, p, t, T) {
    const vx = p.x ? p.v * Math.cos(p.a * RAD) : 0, vy = p.v * Math.sin(p.a * RAD), a = p.y ? G : 0, x = s => vx * s, y = s => vy * s - a * s * s / 2;
    const X0 = -2, Y0 = -1.3;
    g.racs('x (m)', 'y (m)'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink', { v: 1.5 }); g.vonal([[0, g.h.y0], [0, g.h.y1]], 'ink', { v: 1.5 });
    if (p.s) for (let s = 0; s <= t + 1e-9; s += .25) { g.pont(x(s), Y0, 'kek', 5, { a: .4 }); g.pont(X0, y(s), 'voros', 5, { a: .4 }); g.pont(x(s), y(s), 'ink', 5, { a: .3 }); }
    g.vonal(palya(t, x, y), 'ink', { v: 2 });
    g.vonal([[x(t), Y0], [x(t), y(t)]], 'kek', { sr: [6, 5], v: 1.5 }); g.vonal([[X0, y(t)], [x(t), y(t)]], 'voros', { sr: [6, 5], v: 1.5 });
    g.nyil(x(t), Y0, vx * 3.2, 0, 'kek'); g.nyil(X0, y(t), 0, (vy - a * t) * 3.2, 'voros');
    g.pont(x(t), Y0, 'kek', 8); g.pont(X0, y(t), 'voros', 8); g.pont(x(t), y(t), 'ink', 9);
  },
  grafHatar: p => ({ x0: 0, x1: SZIM['1/mechanika/3/elmelet/2'].ido(p) * 1.04, y0: -p.v * 1.1, y1: p.v * 1.25 }),
  graf(g, p, t, T) {
    const vx = p.x ? p.v * Math.cos(p.a * RAD) : 0, vy = p.v * Math.sin(p.a * RAD), a = p.y ? G : 0;
    g.racs('t (s)', 'sebesség (m/s)'); g.vonal([[0, 0], [g.h.x1, 0]], 'ink', { v: 1.5 });
    g.vonal([[0, vx], [T, vx]], 'kek', { v: 2.5 }); g.vonal([[0, vy], [T, vy - a * T]], 'voros', { v: 2.5 });
    g.vonal([[t, g.h.y0], [t, g.h.y1]], 'halk', { sr: [3, 4], v: 1.2 }); g.pont(t, vx, 'kek', 6); g.pont(t, vy - a * t, 'voros', 6);
    g.ir(g.X(T) - 4, g.Y(vx) - 13, 'vízszintes', { sz: 'kek', ig: 'right' }); g.ir(g.X(T) - 12, g.Y(vy - a * T) + (a ? 2 : -13), 'függőleges', { sz: 'voros', ig: 'right' });
  },
  adatok: (p, t) => { const vx = p.x ? p.v * Math.cos(p.a * RAD) : 0, vy = p.v * Math.sin(p.a * RAD), a = p.y ? G : 0; return [
    ['vízszintes hely, <i>x</i>', sz(vx * t, 1) + ' m', 'kek'], ['vízszintes sebesség', sz(vx, 1) + ' m/s', 'kek'],
    ['függőleges hely, <i>y</i>', sz(vy * t - a * t * t / 2, 1) + ' m', 'voros'], ['függőleges sebesség', sz(vy - a * t, 1) + ' m/s', 'voros']]; },
  keplet: `<span class="v">Vízszintesen nem hat erő: egyenletes mozgás.</span><br><i class="v">x</i> = <i>v</i><sub>0<i>x</i></sub> · <i>t</i><br><span class="f">Függőlegesen <i>g</i> a gyorsulás: felfelé hajítás.</span><br><i class="f">y</i> = <i>v</i><sub>0<i>y</i></sub> · <i>t</i> − ½<i>gt</i>²`,
  feladatok: [
    ['Figyeld a pillanatképeket. Milyen a kék és milyen a vörös pontok távolsága?', 'A kékek egyenlő távolságra vannak: a vízszintes sebesség állandó. A vörösek a csúcs közelében sűrűsödnek, mert ott lassú a függőleges mozgás.'],
    ['Kapcsold ki a vízszintes mozgást. Változik-e a vörös pont mozgása?', 'Nem. A függőleges mozgás ugyanaz, akár halad közben oldalra a test, akár nem. Ezt jelenti a függetlenség.'],
    ['Kapcsold ki a nehézségi erőt. Milyen lesz a pálya?', 'Egyenes: mindkét irányban egyenletes a mozgás. A görbületet egyedül a függőleges gyorsulás okozza.']]
};

/* ---------- Kísérlet 1: két golyó ---------- */
SZIM['1/mechanika/3/kiserlet/1'] = {
  leiras: 'Egy leejtett és egy vízszintesen ellökött golyó stroboszkópos képe', arany: .56,
  params: [
    { id: 'v', nev: 'Az ellökött golyó sebessége', jel: 'v<sub>0</sub>', egys: 'm/s', min: 0, max: 5, step: .1, tiz: 1, def: 3 },
    { id: 'h', nev: 'Az asztal magassága', jel: 'h', egys: 'm', min: .5, max: 2, step: .05, tiz: 2, def: 1.25, szin: 'voros' }],
  kapcs: [{ id: 's', nev: 'Villanások 0,05 s-onként', def: true }, { id: 'o', nev: 'Egyszerre villanó képek összekötése', def: true }],
  alap: 'Alaphelyzet', kezd: 0, seb: .25,
  ido: p => Math.sqrt(2 * p.h / G),
  hatar: p => ({ x0: -.45, x1: Math.max(1.4, kerekFel(p.v * Math.sqrt(2 * p.h / G) * 1.1, .2)), y0: -.06, y1: p.h * 1.2 }),
  rajz(g, p, t) {
    const y = s => p.h - 5 * s * s, D = -.12, v = 8 / g.sy, e = 7 / g.sx;
    g.racs('x (m)', 'magasság (m)');
    g.folt([[g.h.x0, 0], [g.h.x1, 0], [g.h.x1, g.h.y0], [g.h.x0, g.h.y0]], 'fold'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink');
    g.folt([[D - e, p.h - v], [e * .3, p.h - v], [e * .3, p.h - 2.6 * v], [D - e, p.h - 2.6 * v]], 'ko'); g.folt([[D * .72, p.h - 2 * v], [D * .4, p.h - 2 * v], [D * .4, 0], [D * .72, 0]], 'ko');
    const n = Math.floor(t / .05 + 1e-9);
    if (p.s) for (let i = 0; i <= n; i++) { const s = i * .05; if (p.o) g.vonal([[D - e * 2, y(s)], [p.v * s + e, y(s)]], 'voros', { v: 1.2, sr: [5, 4], a: .8 }); g.pont(D - e * 2, y(s), 'voros', 8, { a: .35 }); g.pont(p.v * s + e, y(s), 'kek', 8, { a: .35 }); }
    g.pont(D - e * 2, y(t), 'voros', 10); g.pont(p.v * t + e, y(t), 'kek', 10);
    if (t === 0) { g.ir(g.X(D - e * 2), g.Y(p.h) - 22, 'leejtjük', { ig: 'center', sz: 'voros' }); g.ir(g.X(e) + 10, g.Y(p.h) - 22, 'ellökjük', { sz: 'kek' }); g.nyil(e, p.h, p.v * 16, 0, 'kek'); }
  },
  adatok: (p, t, T) => [['a leejtett golyó magassága', sz(p.h - 5 * t * t) + ' m', 'voros'], ['az ellökött golyó magassága', sz(p.h - 5 * t * t) + ' m', 'kek'],
    ['az ellökött golyó távolsága', sz(p.v * t) + ' m', 'kek'], ['a leejtett golyó sebessége', sz(G * t) + ' m/s', 'voros'], ['az ellökött golyó sebessége', sz(Math.hypot(p.v, G * t)) + ' m/s', 'kek']],
  extra(api) {
    const p = api.p; p.tipp = '';
    api.$('uzenet').addEventListener('click', e => { const v = e.target.dataset?.t; if (v) { p.tipp = v; api.megy(true); } });
  },
  uzenet: (p, t, T) => !p.tipp && t < T
    ? `<p><b>Tippelj, mielőtt elindítod: melyik ér előbb földet?</b></p><div style="display:flex;flex-wrap:wrap;gap:8px">${['A leejtett', 'Az ellökött', 'Egyszerre'].map(x => `<button data-t="${x}">${x}</button>`).join('')}</div>`
    : t >= T ? `<p><b>Egyszerre értek földet, ${sz(T)} s alatt.</b> ${p.tipp ? (p.tipp === 'Egyszerre' ? 'Jól tippeltél.' : `A tipped ez volt: ${p.tipp.toLowerCase()}.`) : ''} Minden villanáskor azonos magasságban voltak, pedig az egyik közben oldalra is haladt.</p>` : `<p>A tipped: ${p.tipp ? p.tipp.toLowerCase() : 'nem tippeltél'}. Figyeld a két golyó magasságát!</p>`,
  keplet: `mindkét golyó: <i class="f">y</i> = <i>h</i> − ½<i>gt</i>²<br>az ellökött: <i class="v">x</i> = <i>v</i><sub>0</sub><i>t</i><br>esési idő: √(2<i>h</i> / <i>g</i>)`,
  feladatok: [
    ['Állítsd az ellökött golyót a leggyorsabbra. Előbb vagy később ér földet?', 'Se előbb, se később. Az esési idő csak az asztal magasságától függ.'],
    ['Melyik golyó csapódik be nagyobb sebességgel?', 'Az ellökött. A függőleges sebességük egyenlő, de az ellököttnek vízszintes sebessége is van.'],
    ['Mekkora magasságból tart az esés pontosan kétszer annyi ideig, mint 0,50 m-ről?', 'Négyszer akkoráról, 2,00 m-ről, mert a magasság az idő négyzetével arányos.']],
  otthon: `<h2>Csináld meg otthon</h2><p>Kell hozzá két egyforma pénzérme, egy asztal és egy társ.</p><ol><li>Tedd az egyik érmét az asztal szélére. A társad tartsa a másikat az asztal mellett, pontosan az asztallap magasságában.</li><li>Számoljatok vissza. Te pöcköld le vízszintesen az érmét, a társad ugyanekkor engedje el a másikat.</li><li>Ne nézd, hanem hallgasd: hány koppanást hallasz? Ismételjétek meg erősebb pöckölésekkel is.</li></ol><p>Ha a két koppanás egybeesik, a két érme egyszerre ért földet. Néhány próba kell, mire sikerül egyszerre indítani őket.</p>`
};

/* ---------- Kísérlet 2: kilövő a mérőasztalon ---------- */
const meredekseg = m => m.reduce((s, q) => s + q.x * q.R, 0) / m.reduce((s, q) => s + q.x * q.x, 0);
SZIM['1/mechanika/3/kiserlet/2'] = {
  leiras: 'Asztali kilövő, mérőszalaggal', arany: .5,
  params: [{ id: 'a', nev: 'Kilövési szög', jel: 'θ', egys: '°', min: 10, max: 80, step: 5, def: 30, szin: 'ink' }],
  kezd: 0, seb: .5,
  ido: p => lo(p.u || 5, p.a).T,
  hatar: () => ({ x0: -.2, x1: 4.2, y0: -.12, y1: 1.9 }),
  valtozott: api => { api.all(); api.p.kesz = 0; api.ido(0); },
  rajz(g, p, t) {
    const d = lo(p.u || 5, p.a);
    g.racs('x (m)', 'y (m)', { xl: .5, yl: .5 });
    g.folt([[g.h.x0, 0], [g.h.x1, 0], [g.h.x1, g.h.y0], [g.h.x0, g.h.y0]], 'fold'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink');
    for (let i = 0; i <= 42; i++) g.vonal([[i / 10, 0], [i / 10, i % 5 ? -.03 : -.06]], 'ink', { v: 1 });
    const c = Math.cos(p.a * RAD), s = Math.sin(p.a * RAD); g.vonal([[-.16 * c, -.16 * s + .02], [.1 * c, .1 * s]], 'ko', { v: 13 });
    for (const q of p.m || []) g.pont(q.R, 0, 'voros', 5, { a: .7 });
    if (t > 0) { g.vonal(palya(t, d.x, d.y), 'ink', { v: 2 }); g.pont(d.x(t), d.y(t), 'ink', 8); }
    g.iv(0, 0, 0, p.a, 62, p.a + '°');
    if (p.kesz) g.ir(g.X(d.R) + 14, g.Y(0) - 18, sz(p.R) + ' m', { sz: 'voros', m: 17 });
  },
  adatok: p => [['mérések száma', (p.m || []).length], ['utolsó lőtávolság', p.m?.length ? sz(p.m.at(-1).R) + ' m' : 'még nincs', 'voros']],
  uzenet: p => (p.m || []).length ? '' : '<p>Válassz szöget, és lőj! Minden lövés kicsit más, mint egy valódi mérésben. Ugyanazzal a szöggel többször is érdemes mérni.</p>',
  extra(api, hely) {
    const p = api.p, uj = () => { p.v0 = 4.5 + Math.random() * 1.6; p.m = []; p.kesz = 0; p.fel = 0; };
    uj();
    const d = document.createElement('div'); d.className = 'meres';
    d.innerHTML = `<div><h2>Mérési napló</h2><div class="tab"><table><thead><tr><th><i>θ</i></th><th>sin 2<i>θ</i></th><th><i>R</i> (m)</th></tr></thead><tbody id="naplo"></tbody></table></div></div>
      <div><h2>Lőtávolság és sin 2<i>θ</i></h2><canvas id="g3" role="img" aria-label="A mért lőtávolságok sin 2θ függvényében" style="margin:8px 0"></canvas><label class="kap"><input type="checkbox" id="egy"><span>Illesztett egyenes (legalább 3 különböző szög kell)</span></label>
      <div class="gombok" style="align-items:center"><label>Szerintem <span class="k"><i>v</i><sub>0</sub></span> = <input type="text" inputmode="decimal" id="tipp" autocomplete="off"> m/s</label><button id="ell">Ellenőrzés</button></div><div class="uzenet" id="valasz" aria-live="polite"></div></div>`;
    hely.append(d);
    const g = new Rajz(d.querySelector('#g3')), q = i => d.querySelector('#' + i);
    const rajzol = () => {
      if (!d.isConnected) return;
      const tobb = new Set(p.m.map(m => m.x.toFixed(3))).size >= 3; q('egy').disabled = !tobb; if (!tobb) q('egy').checked = false;
      q('naplo').innerHTML = p.m.map(m => `<tr><td>${m.a}°</td><td>${sz(m.x, 3)}</td><td>${sz(m.R)}</td></tr>`).join('') || '<tr><td colspan="3" style="text-align:left">Az első lövés után itt jelennek meg az adatok.</td></tr>';
      g.kezd({ x0: 0, x1: 1.05, y0: 0, y1: 4.2 }, { egyenlo: false, mag: 250 }); g.racs('sin 2θ', 'R (m)', { xl: .2, yl: 1 });
      if (q('egy').checked) { const k = meredekseg(p.m); g.vonal([[0, 0], [1.05, k * 1.05]], 'kek', { v: 2 }); g.ir(g.X(.42), g.Y(k * .42) - 20, `meredekség: ${sz(k)} m`, { sz: 'kek', ig: 'right' }); }
      for (const m of p.m) g.pont(m.x, m.R, 'voros', 5, { a: .8 });
    };
    const lov = api.gomb('Lövés', () => { p.u = p.v0 * (1 + .012 * gauss()); p.R = Math.round(lo(p.u, p.a).R * 100) / 100; p.kesz = 0; lov.disabled = true; hely.querySelector('#p-a').disabled = true; api.megy(true); });
    lov.className = 'fo';
    const vege = () => { if (lov.disabled) { p.m.push({ a: p.a, x: Math.sin(2 * p.a * RAD), R: p.R }); p.kesz = 1; } lov.disabled = false; hely.querySelector('#p-a').disabled = false; api.ujra(); rajzol(); };
    api.vegen(vege);
    api.gomb('Utolsó mérés törlése', () => { p.m.pop(); p.kesz = 0; api.ujra(); rajzol(); });
    api.gomb('Új kilövő', () => { uj(); q('valasz').innerHTML = ''; q('tipp').value = ''; lov.disabled = false; hely.querySelector('#p-a').disabled = false; api.ido(0); rajzol(); });
    for (const b of ['indit', 'elore', 'ido', 'idoki']) hely.querySelector('#' + b).hidden = true;
    q('egy').onchange = rajzol;
    q('ell').onclick = () => { const v = parseFloat(q('tipp').value.replace(',', '.')); q('valasz').innerHTML = !(v > 0) ? '<p>Írj be egy pozitív számot.</p>' : Math.abs(v / p.v0 - 1) < .03 ? `<p><b>Jó mérés!</b> A kilövő valódi kezdősebessége ${sz(p.v0)} m/s, az eltérésed ${sz(Math.abs(v / p.v0 - 1) * 100, 1)}%.</p>` : `<p>Több mint 3%-kal ${v > p.v0 ? 'nagyobb' : 'kisebb'} a valódinál. A meredekség <i>v</i><sub>0</sub>² / <i>g</i>, ebből kell gyököt vonnod.</p>`; };
    new ResizeObserver(rajzol).observe(q('g3')); new MutationObserver(rajzol).observe(document.documentElement, { attributeFilter: ['data-theme'] }); document.fonts?.ready.then(rajzol);
  },
  keplet: `<i>R</i> = (<i>v</i><sub>0</sub>² / <i>g</i>) · sin 2<i>θ</i><br>egyenes arányosság, a meredekség <i>v</i><sub>0</sub>² / <i>g</i><br><i>v</i><sub>0</sub> = √(meredekség · <i>g</i>)`,
  feladatok: [
    ['Mérj legalább három különböző szöggel, szögenként háromszor. Egy egyenesre esnek a pontok?', 'Jó közelítéssel igen, és az egyenes átmegy az origón: R egyenesen arányos sin 2θ-val.'],
    ['Határozd meg a kezdősebességet a meredekségből, és ellenőrizd.', 'v₀ = √(meredekség · g). Például 2,5 m meredekségnél √(2,5 · 10) = 5,0 m/s.'],
    ['Miért pontosabb az egyenes meredeksége, mint egyetlen lövésből számolni?', 'Mert minden mérést felhasznál, így a véletlen eltérések nagyrészt kiejtik egymást.']]
};

/* ---------- Vektorok összeadása ---------- */
SZIM['1/mechanika/3/elmelet/1'] = {
  leiras: 'Két húzható vektor és az eredőjük', arany: .66,
  indul: p => { p.A ??= [4, 1]; p.B ??= [1, 3]; },
  valaszt: [{ id: 'm', nev: 'Módszer', def: 'h', opciok: [['h', 'Háromszög'], ['p', 'Paralelogramma'], ['o', 'Összetevők']] }],
  kapcs: [{ id: 'k', nev: 'Különbség: <b>A</b> − <b>B</b> összeg helyett', def: false }],
  hatar: () => ({ x0: -6, x1: 9, y0: -4, y1: 7 }),
  huz: p => { const e = p.m === 'h' ? p.A : [0, 0], j = p.k ? -1 : 1; return [{ x: p.A[0], y: p.A[1], be: (x, y) => { p.A = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; } }, { x: e[0] + j * p.B[0], y: e[1] + j * p.B[1], be: (x, y) => { p.B = [Math.round((x - e[0]) * 2) / 2 * j, Math.round((y - e[1]) * 2) / 2 * j]; } }]; },
  rajz(g, p) {
    const j = p.k ? -1 : 1, [a, b] = p.A, [c, d] = p.B.map(q => q * j), n = p.k ? '−B' : 'B', C = [a + c, b + d];
    g.racs('x', 'y', { xl: 1, yl: 1 }); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink', { v: 1.2 }); g.vonal([[0, g.h.y0], [0, g.h.y1]], 'ink', { v: 1.2 });
    if (p.m === 'h') { g.vek(a, b, c, d, 'zold', n); g.pont(a + c, b + d, 'zold', 5); }
    else { g.vek(0, 0, c, d, 'zold', n); g.pont(c, d, 'zold', 5); if (p.m === 'p') { g.vonal([[a, b], C, [c, d]], 'halk', { sr: [6, 5], v: 1.5 }); } }
    if (p.m === 'o') { g.vek(0, 0, C[0], 0, 'kek', 'C_x'); g.vek(C[0], 0, 0, C[1], 'voros', 'C_y'); g.vonal([[a, 0], [a, b], [0, b]], 'halk', { sr: [3, 4], v: 1.2 }); g.vonal([[c, 0], [c, d], [0, d]], 'halk', { sr: [3, 4], v: 1.2 }); }
    g.vek(0, 0, a, b, 'arany', 'A'); g.pont(a, b, 'arany', 5); g.vek(0, 0, ...C, 'ink', 'C');
  },
  adatok: p => { const j = p.k ? -1 : 1, C = [p.A[0] + j * p.B[0], p.A[1] + j * p.B[1]]; return [['<b>A</b> összetevői', `(${sz(p.A[0], 1)}; ${sz(p.A[1], 1)})`, 'arany'], ['<b>B</b> összetevői', `(${sz(p.B[0], 1)}; ${sz(p.B[1], 1)})`, 'zold'], ['<b>C</b> összetevői', `(${sz(C[0], 1)}; ${sz(C[1], 1)})`], ['|<b>A</b>| + |<b>B</b>|', sz(Math.hypot(...p.A) + Math.hypot(...p.B))], ['|<b>C</b>|', sz(Math.hypot(...C))], ['<b>C</b> iránya', sz(Math.atan2(C[1], C[0]) / RAD, 1) + '°']]; },
  uzenet: () => '<p>Húzd a nyilak végét. Minden vektor fél egységre ugrik.</p>',
  keplet: `<b>C</b> = <b>A</b> + <b>B</b><br>${v_('C<sub>x</sub>')} = ${v_('A<sub>x</sub>')} + ${v_('B<sub>x</sub>')}<br>${f_('C<sub>y</sub>')} = ${f_('A<sub>y</sub>')} + ${f_('B<sub>y</sub>')}<br><i>C</i> = √(${v_('C<sub>x</sub>')}² + ${f_('C<sub>y</sub>')}²)`,
  feladatok: [['Mikor lesz az eredő nagysága pontosan a két nagyság összege?', 'Ha a két vektor egyirányú. Minden más esetben kisebb.'], ['Állíts be egy 3 és egy 4 egység hosszú, egymásra merőleges vektort. Mekkora az eredő?', '√(3² + 4²) = 5 egység.'], ['Hogyan kapható nulla eredő két vektorból?', 'Ugyanolyan hosszú, ellentétes irányú vektorokkal.']]
};
}
