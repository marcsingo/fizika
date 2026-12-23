/* 7. fejezet, energiamegmaradás. Zöld = helyzeti, arany = mozgási energia, vörös = hő. */
{
SZIM['1/mechanika/7/peldafeladat/3'] = {
  leiras: 'Lengő inga a kötélerővel', grafLeiras: 'A helyzeti és a mozgási energia oszlopa', arany: .62, elo: true, ujraindit: ['l', 'f'], grafMag: 130, seb: .5,
  params: [{ id: 'f', nev: 'Indítási szög', jel: 'θ', egys: '°', min: 5, max: 90, step: 1, def: 60, szin: 'ink' }, { id: 'l', nev: 'A fonál hossza', jel: 'ℓ', egys: 'm', min: .5, max: 2, step: .1, tiz: 1, def: 1, szin: 'ink' }, { id: 'm', nev: 'Tömeg', jel: 'm', egys: 'kg', min: .5, max: 3, step: .1, tiz: 1, def: 1, szin: 'ink' }], alap: 'Alaphelyzet',
  indul(p) { p.a = p.f * RAD; p.w = 0; },
  lep(p, dt) { for (let i = 0; i < 40; i++) { const h = dt / 40; p.w -= G / p.l * Math.sin(p.a) * h; p.a += p.w * h; } },
  hatar: p => ({ x0: -p.l * 1.15, x1: p.l * 1.15, y0: -p.l * 1.45, y1: p.l * .12, sima: true }),
  rajz(g, p) {
    const x = p.l * Math.sin(p.a), y = -p.l * Math.cos(p.a), a0 = p.f * RAD, v2 = 2 * G * p.l * (Math.cos(p.a) - Math.cos(a0)), k = 40 / G; fal(g, -.3 * p.l, 0, .3 * p.l, 0); g.kor(0, 0, p.l, 'halk', { sr: [4, 6], v: 1.3, a0: 270 - p.f, a1: 270 + p.f }); g.vonal([[0, 0], [0, -p.l]], 'halk', { sr: [4, 4], v: 1.2 });
    g.vonal([[-p.l * Math.sin(a0), -p.l * Math.cos(a0)], [p.l * Math.sin(a0), -p.l * Math.cos(a0)]], 'zold', { sr: [6, 5], v: 1.3 }); g.vonal([[0, 0], [x, y]], 'ink'); const K = G * Math.cos(p.a) + Math.max(0, v2) / p.l;
    g.nyil(x, y, 0, -G * k, 'voros', 'mg'); g.nyil(x, y, -Math.sin(p.a) * K * k, Math.cos(p.a) * K * k, 'zold', 'K'); g.pont(x, y, 'ink', 8 + p.m * 3);
  },
  graf(g, p) { const E = p.m * G * p.l * (1 - Math.cos(p.f * RAD)), H = p.m * G * p.l * (1 - Math.cos(p.a)); g.savok([['helyzeti energia', H, 'zold'], ['mozgási energia', Math.max(0, E - H), 'arany'], ['összesen', E, 'ink']], E, 'J'); },
  adatok: p => { const v = Math.sqrt(Math.max(0, 2 * G * p.l * (Math.cos(p.a) - Math.cos(p.f * RAD)))), v0 = Math.sqrt(2 * G * p.l * (1 - Math.cos(p.f * RAD))); return [['pillanatnyi sebesség', sz(v) + ' m/s', 'arany'], ['kötélerő most', sz(p.m * (G * Math.cos(p.a) + v * v / p.l), 1) + ' N', 'zold'], ['sebesség a legalsó ponton', sz(v0) + ' m/s'], ['kötélerő a legalsó ponton', sz(p.m * G * (3 - 2 * Math.cos(p.f * RAD)), 1) + ' N']]; },
  keplet: '<i>h</i> = <i>ℓ</i>(1 − cos <i>θ</i>)<br><i>mgh</i> = ½<i>mv</i>²<br>a legalsó ponton: <i>K</i> − <i>mg</i> = <i>mv</i>²/<i>ℓ</i><br><i>K</i> = <i>mg</i>(3 − 2 cos <i>θ</i>)',
  feladatok: [['Mekkora a kötélerő a legalsó ponton 90°-os indításnál? Függ-e a fonál hosszától?', '3mg, vagyis a súly háromszorosa, bármilyen hosszú a fonál.'], ['Mikor a legnagyobb és mikor nulla a mozgási energia?', 'A legalsó ponton a legnagyobb, a két szélső helyzetben nulla.'], ['Miért nem végez munkát a kötélerő?', 'Mert mindig merőleges a test sebességére.']]
};

const VX7 = [[-6, 0], [0, 0], [20, -10], [36, -10], [56, 0], [62, 0]];
const vasut = p => simaPalya(VX7.map(([x, y], i) => [x, i < 2 ? 10 : i < 4 ? 0 : p.h2]));
SZIM['1/mechanika/7/peldafeladat/6'] = {
  leiras: 'Lejtőn leguruló kocsi, majd egy második domb, súrlódással', grafLeiras: 'A helyzeti és a mozgási energia, valamint a fejlődött hő oszlopa', arany: .36, minMag: 230, elo: true, ujraindit: ['S', 'v', 'h2'], grafMag: 170,
  params: [{ id: 'S', nev: 'Fékező erő', jel: 'F<sub>s</sub>', egys: 'N', min: 0, max: 4000, step: 20, def: 1100, szin: 'voros' }, { id: 'v', nev: 'Kezdősebesség', jel: 'v<sub>0</sub>', egys: 'm/s', min: 1, max: 10, step: .5, tiz: 1, def: 4 }, { id: 'h2', nev: 'A második domb magassága', jel: 'h<sub>2</sub>', egys: 'm', min: 4, max: 16, step: .5, tiz: 1, def: 12, szin: 'zold' }],
  indul(p) { p.x = 0; p.V = p.v; p.Q = 0; p.pal = vasut(p); p.also = 0; p.all = 0; },
  allj: p => p.x > 61 || p.x < -5.5 || p.all,
  lep(p, dt) {
    for (let i = 0; i < 40; i++) { const h = dt / 40, d = p.pal.d(p.x), c = 1 / Math.hypot(1, d), a = -G * d * c, s = p.S / 2000; if (Math.abs(p.V) < s * h * 1.2 && Math.abs(a) <= s) { p.V = 0; p.all = 1; return; }
      const r = p.V, w = r + (a - Math.sign(r) * s) * h; const u = (r + w) / 2 * h; p.x += u * c; p.Q += p.S * Math.abs(u); if (!p.also && p.x >= 20) p.also = { v: Math.abs(w), Q: p.Q }; const E = 1000 * p.v ** 2 + 2e4 * 10 - p.Q - 2e4 * p.pal.f(p.x); p.V = E > 0 ? (Math.sign(w) || 1) * Math.sqrt(E / 1000) : w; if (E <= 0 && a) p.V = Math.sign(a) * 1e-3; }
  },
  hatar: () => ({ x0: -5, x1: 60, y0: 0, y1: 19 }),
  rajz(g, p) { g.racs('x (m)', 'magasság (m)'); const pt = Array.from({ length: 220 }, (_, i) => { const x = g.h.x0 + (g.h.x1 - g.h.x0) * i / 219; return [x, p.pal.f(x)]; }); g.folt([[g.h.x0, 0], ...pt, [g.h.x1, 0]], 'fold'); g.vonal(pt, 'ink', { v: 3 }); const a = Math.atan(p.pal.d(p.x) * g.sy / g.sx), e = (2e5 + 1000 * p.v ** 2 - p.Q) / 2e4; g.vonal([[g.h.x0, e], [g.h.x1, e]], 'arany', { sr: [8, 5], v: 1.5 }); g.cimke(g.h.x1, e, 'mechanikai energia', { ig: 'right', dy: 11, sz: 'arany', m: 14 }); g.doboz(p.x - 11 / g.sx * Math.sin(a), p.pal.f(p.x) + 11 / g.sy * Math.cos(a), 34, 16, a / RAD, 'voros'); },
  graf(g, p) { const E = 2e5 + 1000 * p.v ** 2, H = 2e4 * p.pal.f(p.x); g.savok([['helyzeti energia', H / 1000, 'zold'], ['mozgási energia', p.V ** 2, 'arany'], ['fejlődött hő', p.Q / 1000, 'voros'], ['összesen', E / 1000, 'ink']], E / 1000, 'kJ', { n: 0 }); },
  adatok: p => [['a kocsi tömege', '2000 kg'], ['pillanatnyi sebesség', sz(Math.abs(p.V), 1) + ' m/s', 'arany'], ['sebesség az első lejtő alján', p.also ? sz(p.also.v, 1) + ' m/s' : 'még nem ért oda'], ['hő az első lejtőn', p.also ? sz(p.also.Q / 1000, 1) + ' kJ' : 'még nem ért oda', 'voros'], ['súrlódás nélkül a lejtő alján', sz(Math.sqrt(p.v ** 2 + 200), 1) + ' m/s']],
  uzenet: p => p.all ? `<p>A kocsi megállt. Eddig ${sz(p.Q / p.S, 0)} m utat tett meg, és ${sz(p.Q / 1000, 0)} kJ hő fejlődött.</p>` : p.x > 61 ? '<p>A kocsi átjutott a második dombon.</p>' : p.x < -5.5 ? '<p>A kocsi visszajutott a kiindulási domb fölé.</p>' : '',
  keplet: '½<i>mv</i><sub>0</sub>² + <i>mgh</i> = ½<i>mv</i>² + <i>Q</i><br><i>Q</i> = <i>F<sub>s</sub></i> · <i>s</i>, ahol <i>s</i> a megtett út',
  feladatok: [['Állítsd a fékező erőt nullára. Mekkora a sebesség a lejtő alján?', '√(4² + 2 · 10 · 10) = 14,7 m/s.'], ['Az 1100 N-os fékező erővel mekkora hő fejlődik az első lejtőn?', 'Kb. 25 kJ, ezért csak kb. 13,8 m/s a sebesség.'], ['Hol áll meg végül a kocsi? Hogyan becsülhető a teljes útja?', 'A völgyben. A teljes út a kezdeti energia osztva a fékező erővel: 216 000 J / 1100 N ≈ 196 m.']]
};

const U = x => (.02 * (x * x - 9) ** 2 + .35 * x + 1.3);
SZIM['1/mechanika/7/elmelet/1'] = {
  leiras: 'Potenciálisenergia-görbe, rajta ide-oda mozgó test', arany: .6, egyenlo: false, elo: true, ujraindit: true, alap: 'Alaphelyzet', seb: 1,
  params: [{ id: 'E', nev: 'Összes energia', jel: 'E', egys: 'J', min: .4, max: 5.6, step: .1, tiz: 1, def: 2.2, szin: 'arany' }],
  valaszt: [{ id: 'h', nev: 'Honnan indul?', def: -1, opciok: [[-1, 'Bal völgy'], [1, 'Jobb völgy']] }],
  indul(p) { p.x = p.h < 0 ? -3.2 : 2.75; p.ir = 1; p.lent = U(p.x) > p.E; },
  lep(p, dt) { if (p.lent) return; for (let i = 0; i < 40; i++) { const k = p.E - U(p.x), d = (U(p.x + 1e-3) - U(p.x - 1e-3)) / 2e-3; if (k <= 2e-4 && d * p.ir > 0) p.ir *= -1; p.x += p.ir * Math.sqrt(2 * Math.max(k, 5e-4)) * dt / 40; } },
  hatar: () => ({ x0: -5, x1: 5, y0: -.3, y1: 6 }),
  rajz(g, p) {
    g.racs('x (m)', 'energia (J)'); let sz_ = null; for (let x = -5; x <= 5; x += .02) { const b = U(x) <= p.E; if (b && sz_ === null) sz_ = x; if (!b && sz_ !== null) { g.folt([...Array.from({ length: 41 }, (_, i) => { const q = sz_ + (x - sz_) * i / 40; return [q, Math.min(U(q), p.E)]; })], 'arany', .22); for (const q of [sz_, x]) { g.vonal([[q, g.h.y0], [q, p.E]], 'halk', { sr: [4, 4], v: 1.3 }); g.pont(q, p.E, 'voros', 5, { ures: true }); } sz_ = null; } }
    g.gorbe(U, -4.7, 4.55, 'zold', { v: 3 }); g.vonal([[-5, p.E], [5, p.E]], 'arany', { sr: [8, 5] }); g.cimke(5, p.E, 'E', { ig: 'right', dy: 13, dx: -4, sz: 'arany', dolt: true, m: 18 }); g.cimke(-4.3, U(-4.3), 'U(x)', { dx: 14, sz: 'zold', dolt: true, m: 18 });
    if (!p.lent) { g.vonal([[p.x, U(p.x)], [p.x, p.E]], 'arany', { v: 4 }); g.pont(p.x, U(p.x), 'ink', 9); g.pont(p.x, g.h.y0, 'ink', 7); }
  },
  adatok: p => p.lent ? [['mozgási energia', 'nem lehetséges']] : [['hely, <i>x</i>', sz(p.x) + ' m'], ['helyzeti energia, <i>U</i>', sz(U(p.x)) + ' J', 'zold'], ['mozgási energia, <i>E</i> − <i>U</i>', sz(Math.max(0, p.E - U(p.x))) + ' J', 'arany'], ['erő, <i>F</i> = −Δ<i>U</i>/Δ<i>x</i>', sz(-(U(p.x + .001) - U(p.x - .001)) / .002) + ' N', 'voros']],
  uzenet: p => p.lent ? '<p>Ekkora összes energiával a test nem lehet ebben a völgyben, mert ott a helyzeti energia már nagyobb lenne.</p>' : '<p>A test csak ott lehet, ahol a görbe az energiaszint alatt van. A vörös karikák a fordulópontok.</p>',
  keplet: '<i>E</i> = <i>U</i>(<i>x</i>) + ½<i>mv</i>² állandó<br>fordulópont: <i>U</i>(<i>x</i>) = <i>E</i><br>egyensúly: ahol a görbe érintője vízszintes',
  feladatok: [['Melyik ponton stabil és hol labilis az egyensúly?', 'A völgyek alján stabil, a középső domb tetején labilis: onnan a legkisebb kitérítésre is legurul.'], ['Mekkora energiánál jut át a test az egyik völgyből a másikba?', 'Ha E nagyobb a középső domb kb. 2,9 J-os magasságánál.'], ['Hol a legnagyobb a sebesség?', 'Ahol a görbe a legmélyebben van az energiaszint alatt, vagyis a völgy alján.']]
};
}
