/* 2. fejezet, egyenes vonalú mozgások. */
{
/* ---------- Példa 2.7: felfelé hajított labda ---------- */
const labdaT = p => (p.v + Math.sqrt(p.v * p.v + 2 * G * p.h)) / G;
SZIM['1/mechanika/2/peldafeladat/7'] = {
  leiras: 'Felfelé hajított labda a szakadék szélénél, mellette a hely–idő grafikon', grafLeiras: 'A sebesség az idő függvényében', arany: .6, egyenlo: false,
  params: [
    { id: 'v', nev: 'Kezdősebesség', jel: 'v<sub>0</sub>', egys: 'm/s', min: 5, max: 30, step: 1, def: 20, szin: 'voros' },
    { id: 'h', nev: 'Meddig esik a kiindulópont alá', jel: 'h', egys: 'm', min: 0, max: 60, step: 1, def: 25, szin: 'ink' }],
  kezd: .3, ido: labdaT,
  hatar: p => { const T = labdaT(p); return { x0: -T * .28, x1: T * 1.06, y0: -Math.max(p.h * 1.12, 4), y1: Math.max(p.v * p.v / 20 * 1.2, 4) }; },
  rajz(g, p, t, T) {
    const y = s => p.v * s - 5 * s * s, b = g.h.x0 * .5;
    g.racs('t (s)', 'y (m)'); g.teg(g.h.x0, g.h.y0, b * 1.35, 0, 'fold'); g.vonal([[g.h.x0, 0], [b * 1.35, 0], [b * 1.35, g.h.y0]], 'ink');
    g.vonal([[b * 1.35, 0], [g.h.x1, 0]], 'halk', { v: 1.2 }); g.vonal([[0, g.h.y0], [0, g.h.y1]], 'ink', { v: 1.5 });
    if (p.h) { g.vonal([[b * 1.35, -p.h], [g.h.x1, -p.h]], 'voros', { sr: [7, 5], v: 1.5 }); }
    g.gorbe(y, 0, T, 'ink', { sr: [2, 6], v: 2 }); g.gorbe(y, 0, t, 'ink');
    g.vonal([[b, y(t)], [t, y(t)]], 'halk', { sr: [3, 4], v: 1.3 });
    g.pont(p.v / 10, y(p.v / 10), 'ink', 5, { ures: true }); g.pont(b, y(t), 'ink', 10); g.pont(t, y(t), 'ink', 6);
    g.nyil(b, y(t), 0, (p.v - G * t) * 60 / 30, 'voros', 'v');
  },
  grafHatar: p => { const T = labdaT(p); return { x0: -T * .28, x1: T * 1.06, y0: Math.min(-5, (p.v - G * T) * 1.12), y1: p.v * 1.2 }; },
  graf(g, p, t, T) { g.racs('t (s)', 'v (m/s)'); g.vonal([[0, 0], [g.h.x1, 0]], 'ink', { v: 1.2 }); g.gorbe(s => p.v - G * s, 0, T, 'voros', { a: .35 }); g.gorbe(s => p.v - G * s, 0, t, 'voros'); g.pont(t, p.v - G * t, 'voros', 6); },
  adatok: (p, t, T) => [['magasság, <i>y</i>', sz(p.v * t - 5 * t * t, 1) + ' m'], ['sebesség, <i>v</i>', sz(p.v - G * t, 1) + ' m/s', 'voros'], ['emelkedés ideje', sz(p.v / G) + ' s'], ['legnagyobb magasság', sz(p.v * p.v / 20, 1) + ' m'], ['ekkor van <i>h</i>-val a kiindulópont alatt', sz(T) + ' s']],
  keplet: `<i>y</i> = <i>v</i><sub>0</sub><i>t</i> − ½<i>gt</i>²<br>${f_('v')} = <i>v</i><sub>0</sub> − <i>gt</i><br><i>y</i><sub>max</sub> = <i>v</i><sub>0</sub>² / (2<i>g</i>)`,
  feladatok: [['Állítsd az időt a pálya tetejére. Mekkora ott a sebesség, és mekkora a gyorsulás?', 'A sebesség nulla, de a gyorsulás végig 10 m/s², lefelé. Ezt a v–t grafikon változatlan meredeksége mutatja.'], ['Mekkora a sebesség, amikor a labda visszaér a kiindulópontba?', 'Ugyanakkora, mint induláskor, csak lefelé mutat: 20 m/s helyett −20 m/s.'], ['Kétszerezd meg a kezdősebességet 10-ről 20 m/s-ra. Hányszor magasabbra jut a labda?', 'Négyszer magasabbra: 5 m helyett 20 m-re, mert a magasság a sebesség négyzetével arányos.']]
};

/* ---------- Példa 2.8: fékező gépkocsi ---------- */
const fek = p => { const v = p.v / 3.6, tf = v / p.a; return { v, tf, sr: v * p.r, sf: v * v / 2 / p.a, T: p.r + tf, x: t => t < p.r ? v * t : v * p.r + v * (t - p.r) - p.a * (t - p.r) ** 2 / 2, s: t => t < p.r ? v : v - p.a * (t - p.r) }; };
SZIM['1/mechanika/2/peldafeladat/8'] = {
  leiras: 'Fékező autó, a reakcióút és a fékút külön színnel', grafLeiras: 'A sebesség az idő függvényében, alatta a megtett út', arany: .26, minMag: 190, egyenlo: false, alap: 'Alaphelyzet',
  params: [
    { id: 'v', nev: 'Kezdősebesség', jel: 'v<sub>0</sub>', egys: 'km/h', min: 18, max: 130, step: 1, def: 54, szin: 'ink' },
    { id: 'a', nev: 'Lassulás', jel: 'a', egys: 'm/s²', min: 1, max: 9, step: .5, tiz: 1, def: 5, szin: 'voros' },
    { id: 'r', nev: 'Reakcióidő', jel: 't<sub>r</sub>', egys: 's', min: 0, max: 2, step: .1, tiz: 1, def: 1 }],
  ido: p => fek(p).T,
  hatar: p => { const d = fek(p); return { x0: -(d.sr + d.sf) * .06, x1: kerekFel((d.sr + d.sf) * 1.1, 5), y0: 0, y1: 1 }; },
  rajz(g, p, t) {
    const d = fek(p); g.teg(g.h.x0, 0, g.h.x1, .3, 'ko', .35);
    const y = .3; g.c.save(); for (let x = 0, k = lepes(g.h.x1, g.W / 80); x <= g.h.x1; x += k) { g.vonal([[x, 0], [x, .05]], 'ink', { v: 1.5 }); if (g.X(x) < g.W - 60) g.cimke(x, 0, sz(x, k < 1 ? 1 : 0), { ig: 'center', dy: -14, m: 13, sz: 'halk' }); } g.c.restore(); g.ir(g.W - 20, g.H - 30, 'x (m)', { dolt: true, ig: 'right', m: 16 });
    g.teg(0, .1, Math.min(d.x(t), d.sr), .2, 'kek'); if (d.x(t) > d.sr) g.teg(d.sr, .1, d.x(t), .2, 'voros');
    if (d.sr) g.cimke(d.sr / 2, .78, `reakcióút ${sz(d.sr, 1)} m`, { ig: 'center', sz: 'kek' }); g.cimke(d.sr + d.sf / 2, .93, `fékút ${sz(d.sf, 1)} m`, { ig: 'center', sz: 'voros' });
    g.vonal([[d.sr, .1], [d.sr, .7]], 'halk', { sr: [4, 4], v: 1.3 }); g.vonal([[d.sr + d.sf, .1], [d.sr + d.sf, .7]], 'halk', { sr: [4, 4], v: 1.3 });
    g.pont(0, 0, 'ink', 0); auto(g, d.x(t), y + 13 / g.sy, t < p.r ? 'kek' : 'voros');
  },
  grafHatar: p => { const d = fek(p); return { x0: 0, x1: d.T * 1.08, y0: 0, y1: d.v * 1.25 }; },
  graf(g, p, t) { const d = fek(p), a = Math.min(t, p.r); g.racs('t (s)', 'v (m/s)'); g.teg(0, 0, a, d.v, 'kek', .25); if (t > p.r) g.folt([[p.r, 0], [p.r, d.v], [t, d.s(t)], [t, 0]], 'voros', .25); g.vonal([[0, d.v], [p.r, d.v], [d.T, 0]], 'ink', { v: 2.5 }); g.pont(t, d.s(t), 'ink', 6); },
  adatok: (p, t) => { const d = fek(p); return [['kezdősebesség', sz(d.v, 1) + ' m/s'], ['pillanatnyi sebesség', sz(d.s(t), 1) + ' m/s'], ['megtett út', sz(d.x(t), 1) + ' m'], ['reakcióút', sz(d.sr, 1) + ' m', 'kek'], ['fékezés ideje', sz(d.tf) + ' s', 'voros'], ['fékút', sz(d.sf, 1) + ' m', 'voros'], ['teljes megállási út', sz(d.sr + d.sf, 1) + ' m']]; },
  keplet: `reakcióút: ${v_('s<sub>r</sub>')} = <i>v</i><sub>0</sub><i>t</i><sub>r</sub><br>fékút: ${f_('s<sub>f</sub>')} = <i>v</i><sub>0</sub>² / (2<i>a</i>)<br>az út a <i>v</i>–<i>t</i> grafikon alatti terület`,
  feladatok: [['Állítsd a reakcióidőt nullára. Mennyi idő alatt és mekkora úton áll meg az autó 54 km/h-ról?', '15 m/s-ról 5 m/s² lassulással 3 s alatt, 22,5 m-en.'], ['Hogyan változik a reakcióút és a fékút, ha a sebesség 50-ről 100 km/h-ra nő?', 'A reakcióút kétszeres, a fékút négyszeres lesz.'], ['Jeges úton a lassulás csak 1 m/s². Hányszorosára nő a fékút az 5 m/s²-hez képest?', 'Ötszörösére, mert a fékút fordítottan arányos a lassulással.']]
};

/* ---------- Példa 2.9: motoros és rendőr ---------- */
SZIM['1/mechanika/2/peldafeladat/9'] = {
  leiras: 'Az elszáguldó motoros és az utána induló rendőr az úton', grafLeiras: 'A két jármű hely–idő grafikonja', arany: .24, minMag: 170, egyenlo: false, grafMag: 300,
  params: [
    { id: 'v', nev: 'A motoros sebessége', jel: 'v<sub>M</sub>', egys: 'km/h', min: 36, max: 252, step: 4, def: 180, szin: 'voros' },
    { id: 'a', nev: 'A rendőr gyorsulása', jel: 'a<sub>P</sub>', egys: 'm/s²', min: 1, max: 10, step: .5, tiz: 1, def: 5 }],
  gyors: () => 4, ido: p => 2 * p.v / 3.6 / p.a * 1.2,
  hatar: p => { const s = 2 * (p.v / 3.6) ** 2 / p.a; return { x0: -s * .06, x1: s * 1.5, y0: 0, y1: 1 }; },
  rajz(g, p, t) {
    const s = 2 * (p.v / 3.6) ** 2 / p.a; g.teg(g.h.x0, .08, g.h.x1, .72, 'ko', .3); g.vonal([[g.h.x0, .4], [g.h.x1, .4]], 'bg', { v: 3, sr: [18, 14] });
    for (let x = 0, k = lepes(g.h.x1, g.W / 90); x <= g.h.x1; x += k) if (g.X(x) < g.W - 60) { g.vonal([[x, 0], [x, .08]], 'ink', { v: 1.5 }); g.cimke(x, 0, sz(x, 0), { ig: 'center', dy: -14, m: 13, sz: 'halk' }); } g.ir(g.W - 20, g.H - 30, 'x (m)', { dolt: true, ig: 'right', m: 16 });
    g.vonal([[0, .72], [0, .95]], 'ink', { v: 2 }); g.doboz(0, .95, 24, 14, 0, 'arany'); g.vonal([[s, .08], [s, .85]], 'halk', { sr: [4, 4], v: 1.4 }); g.cimke(s, .92, `${sz(s, 0)} m`, { ig: 'center' });
    g.doboz(p.v / 3.6 * t, .57, 34, 11, 0, 'voros'); g.doboz(p.a * t * t / 2, .24, 34, 11, 0, 'kek');
  },
  grafHatar: p => ({ x0: 0, x1: 2 * p.v / 3.6 / p.a * 1.25, y0: 0, y1: 2 * (p.v / 3.6) ** 2 / p.a * 1.5 }),
  graf(g, p, t, T) { const v = p.v / 3.6, tt = 2 * v / p.a, a = s => v * s, b = s => p.a * s * s / 2; g.racs('t (s)', 'x (m)'); g.gorbe(a, 0, T, 'voros', { a: .35 }); g.gorbe(b, 0, T, 'kek', { a: .35 }); g.gorbe(a, 0, t, 'voros'); g.gorbe(b, 0, t, 'kek'); g.pont(tt, a(tt), 'ink', 6, { ures: true }); g.cimke(tt, a(tt), 'találkozás', { ig: 'right', dx: -14, dy: 12 }); g.pont(t, a(t), 'voros', 6); g.pont(t, b(t), 'kek', 6); },
  adatok: (p, t) => { const v = p.v / 3.6; return [['a motoros sebessége', sz(v, 1) + ' m/s', 'voros'], ['a rendőr sebessége', sz(p.a * t, 1) + ' m/s', 'kek'], ['a köztük lévő távolság', sz(Math.abs(v * t - p.a * t * t / 2), 0) + ' m'], ['utolérés ideje', sz(2 * v / p.a, 1) + ' s'], ['utolérés helye', sz(2 * v * v / p.a, 0) + ' m']]; },
  keplet: `motoros: ${f_('x')} = ${f_('v<sub>M</sub>')}<i>t</i><br>rendőr: ${v_('x')} = ½${v_('a<sub>P</sub>')}<i>t</i>²<br>találkozás: <i>t</i> = 2<i>v</i><sub>M</sub> / <i>a</i><sub>P</sub>`,
  feladatok: [['Mikor a legnagyobb a távolság a két jármű között?', 'Amikor a sebességük egyenlő: a példában 10 s-nál, ekkor 250 m. Addig a rendőr lassabb, utána gyorsabb.'], ['Mekkora a rendőr sebessége az utolérés pillanatában?', 'Pontosan kétszerese a motorosénak, itt 100 m/s. Valódi járőr ezt nem éri el, de a feladat állandó gyorsulást tesz fel.'], ['Kétszerezd meg a rendőr gyorsulását. Mi történik az utolérés idejével és helyével?', 'Mindkettő a felére csökken.']]
};

/* ---------- Átlagsebességtől a pillanatnyi sebességig ---------- */
SZIM['1/mechanika/2/elmelet/1'] = {
  leiras: 'Hely–idő grafikon húzható ponttal; a szelő érintővé válik', arany: .6, egyenlo: false, alap: 'Alaphelyzet',
  params: [{ id: 't', nev: 'A vizsgált pillanat', jel: 't', egys: 's', min: .5, max: 3, step: .1, tiz: 1, def: 1.5, szin: 'ink' }, { id: 'd', nev: 'Időköz', jel: 'Δt', egys: 's', min: .01, max: 2, step: .01, tiz: 2, def: 1.5 }],
  kapcs: [{ id: 'e', nev: 'Az érintő is látszik', def: false }],
  hatar: () => ({ x0: 0, x1: 5.2, y0: 0, y1: 27 }),
  huz: p => [{ x: p.t + p.d, y: (p.t + p.d) ** 2, be: x => p.d = +hat(x - p.t, .01, 2).toFixed(2) }],
  valtozott: api => api.beallit('d', api.p.d),
  rajz(g, p) {
    const f = x => x * x, a = p.t, b = p.t + p.d, m = (f(b) - f(a)) / p.d; g.racs('t (s)', 'x (m)'); g.gorbe(f, 0, 5.2, 'ink');
    if (p.e) g.gorbe(x => f(a) + 2 * a * (x - a), Math.max(0, a - f(a) / (2 * a)), 5.2, 'voros', { v: 2, sr: [8, 5] });
    g.gorbe(x => f(a) + m * (x - a), Math.max(0, a - f(a) / m), Math.min(5.2, a + (27 - f(a)) / m), 'kek', { v: 2.5 });
    if (p.d > .25) { g.vonal([[a, f(a)], [b, f(a)], [b, f(b)]], 'halk', { sr: [4, 4], v: 1.5 }); g.cimke((a + b) / 2, f(a), 'Δt', { ig: 'center', dy: -15, dolt: true, m: 18 }); g.cimke(b, (f(a) + f(b)) / 2, 'Δx', { dx: 9, dolt: true, m: 18 }); }
    g.pont(a, f(a), 'ink', 7); g.pont(b, f(b), 'kek', 8);
  },
  adatok: p => [['elmozdulás, Δ<i>x</i>', sz((p.t + p.d) ** 2 - p.t ** 2, 3) + ' m'], ['időköz, Δ<i>t</i>', sz(p.d) + ' s'], ['átlagsebesség, Δ<i>x</i>/Δ<i>t</i>', sz(2 * p.t + p.d) + ' m/s', 'kek'], ['pillanatnyi sebesség', sz(2 * p.t) + ' m/s', 'voros']],
  uzenet: p => p.d <= .05 ? '<p>A szelő már szinte egybeesik az érintővel: az átlagsebesség gyakorlatilag a pillanatnyi sebesség.</p>' : '<p>Húzd a kék pontot egyre közelebb a feketéhez, és figyeld az átlagsebességet.</p>',
  keplet: `átlagsebesség: Δ<i>x</i> / Δ<i>t</i>, a szelő meredeksége<br>pillanatnyi sebesség: ugyanez, ha Δ<i>t</i> nagyon kicsi, vagyis az érintő meredeksége<br>itt <i>x</i> = (1 m/s²) · <i>t</i>²`,
  feladatok: [['1,5 s-nál csökkentsd az időközt 2 s-ról 0,01 s-ra. Milyen értékhez közeledik az átlagsebesség?', '5,00 m/s-ról indul, és 3,00 m/s-hoz közeledik. Ez a pillanatnyi sebesség.'], ['Miért nem írhatunk egyszerűen Δt = 0-t?', 'Mert akkor 0/0-t kellene számolni. A sebességet az mutatja meg, hogy az egyre kisebb időközökhöz tartozó hányadosok mihez közelednek.'], ['Hogyan látszik a grafikonon, hogy a test gyorsul?', 'Későbbi pillanatban meredekebb az érintő.']]
};

/* ---------- Hely, sebesség, gyorsulás grafikonja ---------- */
const TK = [0, 2, 4, 6, 8, 10];
const vT = (p, t) => { const i = Math.min(4, Math.floor(t / 2)), u = t / 2 - i; return p.V[i] * (1 - u) + p.V[i + 1] * u; };
const xT = (p, t) => { let x = 0; for (let i = 0; i < 5; i++) { const a = 2 * i, b = Math.min(t, a + 2); if (b <= a) break; x += (vT(p, a) + vT(p, b)) / 2 * (b - a); } return x; };
SZIM['1/mechanika/2/elmelet/2'] = {
  leiras: 'Húzható pontokból álló sebesség–idő grafikon, fölötte a mozgó autó', grafLeiras: 'A hely az idő függvényében', arany: .62, egyenlo: false,
  indul: p => p.V ??= [0, 4, 4, 0, -3, 0], ido: () => 10, kezd: .35, hatar: () => ({ x0: 0, x1: 10.4, y0: -6.5, y1: 10 }),
  huz: p => TK.map((t, i) => ({ x: t, y: p.V[i], be: (x, y) => p.V[i] = +hat(Math.round(y * 2) / 2, -6, 6) })),
  rajz(g, p, t) {
    g.teg(0, 7.1, 10.4, 11, 'bg'); g.racs('t (s)', '', { yl: 2 }); g.teg(0, 6.6, g.h.x1, 10.2, 'bg'); g.cimke(0, 5.4, 'v (m/s)', { dolt: true, dx: 6, m: 16 });
    const X = x => 5.2 + x / 60 * 5; g.vonal([[0, 7.6], [g.h.x1, 7.6]], 'ink', { v: 1.5 }); for (let x = -60; x <= 60; x += 20) { g.vonal([[X(x), 7.6], [X(x), 7.3]], 'ink', { v: 1.5 }); g.cimke(X(x), 7.6, x + (x === 60 ? ' m' : ''), { ig: 'center', dy: -17, m: 13, sz: 'halk' }); }
    auto(g, X(hat(xT(p, t), -60, 60)), 7.6 + 13 / g.sy, 'kek'); g.nyil(X(hat(xT(p, t), -60, 60)), 9.2, vT(p, t) * 12, 0, 'kek', 'v');
    g.vonal([[0, 0], [g.h.x1, 0]], 'ink', { v: 1.5 });
    const pt = []; for (let i = 0; i <= 200; i++) pt.push([t * i / 200, vT(p, t * i / 200)]);
    g.folt([[0, 0], ...pt.map(([a, b]) => [a, Math.max(0, b)]), [t, 0]], 'kek', .28); g.folt([[0, 0], ...pt.map(([a, b]) => [a, Math.min(0, b)]), [t, 0]], 'voros', .28);
    g.vonal(TK.map((a, i) => [a, p.V[i]]), 'ink', { v: 2.5 }); TK.forEach((a, i) => g.pont(a, p.V[i], 'kek', 8, { ures: true })); g.pont(t, vT(p, t), 'ink', 6);
  },
  grafHatar: p => { let a = 0, b = 5; for (let t = 0; t <= 10; t += .25) { a = Math.min(a, xT(p, t)); b = Math.max(b, xT(p, t)); } return { x0: 0, x1: 10.4, y0: a * 1.15, y1: b * 1.2 }; },
  graf(g, p, t) { g.racs('t (s)', 'x (m)'); g.vonal([[0, 0], [10.4, 0]], 'ink', { v: 1.3 }); g.gorbe(s => xT(p, s), 0, 10, 'ink', { a: .3 }); g.gorbe(s => xT(p, s), 0, t, 'ink'); g.pont(t, xT(p, t), 'ink', 6); },
  adatok: (p, t) => { const i = Math.min(4, Math.floor(t / 2)); let ut = 0; for (let s = 0; s < t; s += .01) ut += Math.abs(vT(p, s)) * .01; return [['sebesség, <i>v</i>', sz(vT(p, t), 1) + ' m/s'], ['gyorsulás (meredekség)', sz((p.V[i + 1] - p.V[i]) / 2) + ' m/s²'], ['elmozdulás (előjeles terület)', sz(xT(p, t), 1) + ' m'], ['megtett út', sz(ut, 1) + ' m']]; },
  extra: api => { for (const [n, V] of [['Egyenletes', [3, 3, 3, 3, 3, 3]], ['Gyorsuló', [0, 1, 2, 3, 4, 5]], ['Oda-vissza', [0, 3, 3, 0, -6, 0]]]) api.gomb(n, () => { api.p.V = [...V]; api.ujra(); }); },
  uzenet: () => '<p>Húzd a karikákat fel vagy le, majd indítsd el: az autó az általad rajzolt sebességgel mozog.</p>',
  keplet: 'gyorsulás: a <i>v</i>–<i>t</i> grafikon meredeksége<br>elmozdulás: a <i>v</i>–<i>t</i> grafikon alatti előjeles terület<br>sebesség: az <i>x</i>–<i>t</i> grafikon meredeksége',
  feladatok: [['Rajzolj olyan mozgást, amelynek végén az autó visszaér a kiindulópontba.', 'A tengely fölötti és alatti területnek egyenlőnek kell lennie. Az Oda-vissza gomb is ilyet rajzol.'], ['Hol van az x–t grafikonnak csúcsa?', 'Ott, ahol a sebesség nullán át előjelet vált, vagyis az autó megfordul.'], ['Lehet-e a sebesség csökkenő, miközben az autó egyre messzebb kerül?', 'Igen. Amíg a sebesség pozitív, az autó távolodik, akkor is, ha közben lassul.']]
};

/* ---------- Kísérlet: golyó a lejtőn ---------- */
const golyoA = p => 5 / 7 * G * Math.sin(p.f * RAD);
SZIM['1/mechanika/2/kiserlet/1'] = {
  leiras: 'Lejtőn leguruló golyó mérőszalaggal és stopperrel', arany: .42, alap: false, kezd: 0,
  params: [{ id: 's', nev: 'A golyó útja', jel: 's', egys: 'm', min: .2, max: 2, step: .1, tiz: 1, def: 1, szin: 'ink' }, { id: 'f', nev: 'A lejtő hajlásszöge', jel: 'α', egys: '°', min: 2, max: 15, step: 1, def: 6, szin: 'voros' }],
  ido: p => Math.sqrt(2 * p.s / golyoA(p)), hatar: () => ({ x0: -.15, x1: 2.25, y0: -.08, y1: .75, sima: true, lent: true }),
  valtozott: (api, id) => { api.all(); api.ido(0); if (id === 'f') api.M?.uj(); },
  rajz(g, p, t) {
    const c = Math.cos(p.f * RAD), s = Math.sin(p.f * RAD), H = 2.1 * s, hol = d => [d * c, H - d * s], r = 9 / g.sx;
    g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink'); g.folt([[0, 0], [0, H], [2.1 * c, 0]], 'fold');
    for (let i = 0; i <= 20; i++) { const [x, y] = hol(i / 10), k = (i % 5 ? 5 : 11) / g.sx; g.vonal([[x, y], [x - k * s, y - k * c]], 'ink', { v: 1.3 }); if (i % 5 === 0 && i) g.cimke(x, y, sz(i / 10, 1), { ig: 'center', dx: -14 * s, dy: -22, m: 13 }); }
    const [cx, cy] = hol(p.s); g.vonal([[cx, cy], [cx + .12 * s, cy + .12 * c]], 'voros', { v: 4 });
    const [x, y] = hol(golyoA(p) * t * t / 2); g.pont(x + r * s, y + r * c, 'ink', 9); g.iv(2.1 * c, 0, 180, 180 - p.f, 90, p.f + '°');
    g.ir(g.W - 14, 24, `stopper: ${sz(t)} s`, { ig: 'right', m: 18 });
  },
  adatok: (p, t) => [['a golyó útja', sz(golyoA(p) * t * t / 2) + ' m'], ['mérések száma', (p.naplo || []).length]],
  extra(api) {
    api.M = meres(api, { gombnev: null, cim: 'Út az idő négyzete szerint', oszlopok: [['<i>s</i> (m)', m => sz(m.s, 1)], ['<i>t</i> (s)', m => sz(m.t)], ['<i>t</i>² (s²)', m => sz(m.t ** 2)]], rogzit: p => ({ s: p.s, t: mert(Math.sqrt(2 * p.s / golyoA(p)), .012) }), x: m => m.t ** 2, y: m => m.s, xn: 't² (s²)', yn: 's (m)', origo: true, hatar: p => ({ x0: 0, x1: 4.4 / golyoA(p) * 1.05, y0: 0, y1: 2.3 }), meredekseg: k => `meredekség: ${sz(k, 3)} m/s²`, kerdes: { nev: 'a gyorsulás', egys: 'm/s²', igazi: golyoA, segit: 'A meredekség <i>a</i>/2, ezért kétszerezni kell.' } });
    api.gomb('Golyó elengedése', () => api.megy(true)).className = 'fo'; api.vegen(() => api.M.felvesz());
  },
  uzenet: p => p.naplo?.length ? '' : '<p>Állítsd be az utat, engedd el a golyót, és ismételd meg legalább három különböző úttal. A mért időben kis véletlen hiba is van.</p>',
  keplet: '<i>s</i> = ½<i>at</i>²<br>az <i>s</i>–<i>t</i>² grafikon egyenes, meredeksége <i>a</i>/2',
  feladatok: [['Négyszer akkora úthoz hányszor annyi idő kell? Próbáld ki 0,5 m-rel és 2,0 m-rel.', 'Kétszer annyi, mert az út az idő négyzetével arányos.'], ['Határozd meg a gyorsulást az egyenes meredekségéből.', '6°-nál a meredekség kb. 0,37 m/s², a gyorsulás ennek kétszerese, kb. 0,75 m/s².'], ['Miért kisebb a gyorsulás g · sin α-nál (6°-nál 1,05 m/s²)?', 'Mert a golyó gurul: a forgásba hozása is „elhasználja” a helyzeti energia egy részét. Tömör golyónál a gyorsulás a csúszó test gyorsulásának 5/7-e.']],
  otthon: '<h2>Csináld meg otthon</h2><p>Egy 1,5–2 m-es deszkát vagy kábelcsatornát támassz alá könyvekkel, guríts rajta üveggolyót, és mérd az időt a telefon stopperével. Minden úthoz mérj ötször, és vedd az átlagot.</p>'
};
}
