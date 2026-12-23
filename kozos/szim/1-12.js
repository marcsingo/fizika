/* 12. fejezet, a forgómozgás dinamikája. */
{
const hen = p => { const a = p.m * G / (p.m + p.M / 2); return { a, b: a / (p.R / 100), K: p.M * a / 2 }; };
SZIM['1/mechanika/12/peldafeladat/4'] = {
  leiras: 'Hengerre tekert kötélen süllyedő teher', arany: .72, kezd: .5,
  params: [{ id: 'm', nev: 'A teher tömege', jel: 'm', egys: 'kg', min: .1, max: 3, step: .1, tiz: 1, def: .5, szin: 'voros' }, { id: 'M', nev: 'A henger tömege', jel: 'M', egys: 'kg', min: .5, max: 5, step: .1, tiz: 1, def: 2, szin: 'ink' }, { id: 'R', nev: 'A henger sugara', jel: 'R', egys: 'cm', min: 5, max: 20, step: 1, def: 10, szin: 'ink' }],
  ido: p => Math.sqrt(2 * .8 / hen(p).a), hatar: () => ({ x0: -.65, x1: .75, y0: -1.5, y1: .28, sima: true }),
  rajz(g, p, t) { const d = hen(p), R = p.R / 100, s = d.a * t * t / 2, f = s / R, y = -.45 - s, w = 18 + 13 * Math.cbrt(p.m) * 1.6, k = 60 / (p.m * G); fal(g, .3, .27, -.3, .27); g.vonal([[-.03, .27], [0, 0], [.03, .27]], 'ink', { v: 3 }); g.kor(0, 0, R, 'ink', { toltes: 'ko', v: 2 }); g.vonal([[0, 0], [R * Math.cos(-f), R * Math.sin(-f)]], 'bg', { v: 3 }); g.pont(0, 0, 'ink', 5); g.vonal([[R, 0], [R, y]], 'ink'); g.doboz(R, y - w / 2 / g.sy, w, w, 0, 'voros'); const q = y - w / 2 / g.sy; g.nyil(R, q, 0, -p.m * G * k, 'voros', 'mg'); g.nyil(R + (w / 2 + 14) / g.sx, q, 0, d.K * k, 'zold', 'K'); g.nyil(R, 0, 0, -d.K * k, 'zold', 'K'); },
  adatok: (p, t) => { const d = hen(p); return [['a teher gyorsulása', sz(d.a) + ' m/s²', 'voros'], ['a henger szöggyorsulása', sz(d.b, 1) + ' 1/s²'], ['kötélerő, <i>K</i>', sz(d.K) + ' N', 'zold'], ['a teher súlya', sz(p.m * G, 1) + ' N', 'voros'], ['tehetetlenségi nyomaték', sz(p.M * (p.R / 100) ** 2 / 2, 4) + ' kg·m²'], ['megtett szögelfordulás', sz(d.a * t * t / 2 / (p.R / 100) / 2 / Math.PI) + ' fordulat']]; },
  keplet: `teher: ${f_('mg')} − <i>K</i> = <i>ma</i><br>henger: <i>KR</i> = <i>Θβ</i>, <i>Θ</i> = ½<i>MR</i>²<br>kapcsolat: <i>a</i> = <i>Rβ</i><br><i>a</i> = <i>mg</i>/(<i>m</i> + ½<i>M</i>)`,
  feladatok: [['Miért kisebb a kötélerő a teher súlyánál?', 'Mert a teher lefelé gyorsul, ehhez lefelé mutató eredő erő kell.'], ['Mekkora a szöggyorsulás a példa adataival?', '33,3 1/s², a kötélerő 3,33 N. Ha 5 N-nal húznánk a kötelet, 50 1/s² lenne.'], ['Változtasd a sugarat. Mi változik, és mi nem?', 'A teher gyorsulása és a kötélerő nem változik, a szöggyorsulás viszont a sugárral fordítottan arányos.']]
};

const kor12 = p => { const L = p.m * p.v * 1.5, I = p.I + p.m * 2.25; return { L, w: L / I, I }; };
SZIM['1/mechanika/12/peldafeladat/9'] = {
  leiras: 'Körhinta felülnézetben, a gyerek érintő irányból ugrik rá', arany: .62, kezd: .06, gyors: () => 2,
  params: [{ id: 'm', nev: 'A gyerek tömege', jel: 'm', egys: 'kg', min: 15, max: 80, step: 1, def: 32, szin: 'voros' }, { id: 'v', nev: 'A gyerek sebessége', jel: 'v', egys: 'm/s', min: .5, max: 5, step: .1, tiz: 1, def: 1.8, szin: 'voros' }, { id: 'I', nev: 'A hinta tehetetlenségi nyomatéka', jel: 'Θ', egys: 'kg·m²', min: 100, max: 1500, step: 10, def: 720 }],
  ido: p => 3 / p.v + Math.min(20, 5 / kor12(p).w), hatar: () => ({ x0: -3.4, x1: 3.4, y0: -1.9, y1: 1.9, sima: true }),
  rajz(g, p, t) { const d = kor12(p), T0 = 3 / p.v, f = t < T0 ? 0 : d.w * (t - T0); g.kor(0, 0, 1.6, 'ink', { toltes: 'lap', v: 3 }); for (let i = 0; i < 8; i++) { const a = f + i * Math.PI / 4; g.vonal([[0, 0], [1.6 * Math.cos(a), 1.6 * Math.sin(a)]], i ? 'vonal' : 'kek', { v: i ? 1.5 : 3 }); } g.pont(0, 0, 'ink', 6); if (t < T0) { const x = -3 + p.v * t; g.vonal([[-3.4, -1.5], [2, -1.5]], 'halk', { sr: [5, 5], v: 1.2 }); g.vonal([[0, 0], [0, -1.5]], 'halk', { sr: [4, 4], v: 1.3 }); g.cimke(0, -.8, '1,5 m', { dx: 8 }); g.pont(x, -1.5, 'voros', 11); g.nyil(x, -1.5, p.v * 26, 0, 'voros', 'v'); } else { const a = f - Math.PI / 2; g.pont(1.5 * Math.cos(a), 1.5 * Math.sin(a), 'voros', 11); g.nyil(1.5 * Math.cos(a), 1.5 * Math.sin(a), -Math.sin(a) * d.w * 1.5 * 60 + -Math.sin(a) * 14, Math.cos(a) * d.w * 1.5 * 60 + Math.cos(a) * 14, 'voros', ''); } },
  adatok: p => { const d = kor12(p), E = p.m * p.v ** 2 / 2, F = d.I * d.w ** 2 / 2; return [['a gyerek perdülete a futás közben', sz(d.L, 1) + ' kg·m²/s', 'voros'], ['közös tehetetlenségi nyomaték', sz(d.I, 0) + ' kg·m²'], ['szögsebesség a felugrás után', sz(d.w, 3) + ' 1/s', 'kek'], ['egy fordulat ideje', sz(2 * Math.PI / d.w, 0) + ' s'], ['mozgási energia előtte és utána', `${sz(E, 1)} J és ${sz(F, 1)} J`]]; },
  keplet: 'a futó gyerek perdülete: <i>L</i> = <i>mvR</i><br>megmaradás: <i>mvR</i> = (<i>Θ</i> + <i>mR</i>²)<i>ω</i>',
  feladatok: [['Hogyan lehet perdülete annak, aki egyenes vonalban fut?', 'A perdületet egy tengelyhez képest számoljuk: a lendület és a pálya tengelytől mért távolságának szorzata.'], ['Mekkora a körhinta szögsebessége a példa adataival?', '86,4/792 = 0,109 1/s, egy fordulat majdnem egy perc.'], ['Miért csökken a mozgási energia?', 'Mert a gyerek megkapaszkodása rugalmatlan ütközésnek felel meg. A perdület viszont megmarad.']]
};

const TH0 = 2.2, szek = p => TH0 + 2 * p.m * p.r * p.r;
SZIM['1/mechanika/12/kiserlet/1'] = {
  leiras: 'Forgószéken ülő ember súlyzókkal, felülnézetben', grafLeiras: 'A tehetetlenségi nyomaték, a szögsebesség és a perdület oszlopa', arany: .55, elo: true, grafMag: 150, alap: 'Alaphelyzet',
  params: [{ id: 'r', nev: 'A súlyzók távolsága a tengelytől', jel: 'r', egys: 'm', min: .15, max: .9, step: .01, tiz: 2, def: .8, szin: 'ink' }, { id: 'm', nev: 'Egy súlyzó tömege', jel: 'm', egys: 'kg', min: 0, max: 6, step: .5, tiz: 1, def: 3, szin: 'voros' }],
  indul(p) { p.L = szek({ m: p.m, r: .8 }) * 1.5; p.a = 0; p.rr = p.r; }, ujraindit: ['m'],
  lep(p, dt) { p.a += p.L / szek(p) * dt; }, hatar: () => ({ x0: -1.7, x1: 1.7, y0: -1.05, y1: 1.05, sima: true }),
  rajz(g, p) { const c = Math.cos(p.a), s = Math.sin(p.a), F = (x, y) => [x * c - y * s, x * s + y * c]; g.kor(0, 0, .9, 'halk', { sr: [4, 6], v: 1 }); g.kor(0, 0, .34, 'ink', { toltes: 'ko', v: 2 }); for (const j of [-1, 1]) { g.vonal([F(j * .3, 0), F(j * p.r, 0)], 'ko', { v: 13 }); const e = F(j * p.r, 0); if (p.m) g.doboz(...e, 12 + p.m * 2, 30 + p.m * 3, p.a / RAD, 'voros'); } g.kor(0, 0, .17, 'ink', { toltes: 'arany', v: 1.5 }); g.pont(...F(0, .15), 'ink', 4); },
  graf(g, p) { const I = szek(p), w = p.L / I, M = [szek({ ...p, r: .9 }), p.L / TH0, p.L]; g.savok([['nyomaték, Θ', I / M[0] * 100, 'kek'], ['szögsebesség, ω', w / M[1] * 100, 'voros'], ['perdület, L', 100, 'ink'], ['mozgási energia', w / M[1] * 100, 'arany']], 100, '%', { n: 0 }); },
  adatok: p => { const I = szek(p), w = p.L / I; return [['tehetetlenségi nyomaték, <i>Θ</i>', sz(I) + ' kg·m²', 'kek'], ['szögsebesség, <i>ω</i>', sz(w) + ' 1/s', 'voros'], ['fordulatszám', sz(w / 2 / Math.PI * 60, 0) + ' 1/perc'], ['perdület, <i>L</i> = <i>Θω</i>', sz(p.L) + ' kg·m²/s'], ['mozgási energia', sz(p.L * w / 2, 1) + ' J', 'arany']]; },
  uzenet: () => '<p>Húzd be és nyújtsd ki a karokat a csúszkával, miközben a szék forog.</p>',
  keplet: `külső forgatónyomaték nélkül:<br>${v_('Θ')}${f_('ω')} = állandó`,
  feladatok: [['Mi történik a szögsebességgel, ha a súlyzókat behúzod?', 'Megnő, mert a tehetetlenségi nyomaték csökken, a perdület pedig megmarad.'], ['Honnan származik a mozgási energia növekedése?', 'A karizmok munkájából: a súlyzókat befelé kell húzni.'], ['Vedd le a súlyzókat (m = 0). Mi változik a kar mozgatásakor?', 'Ebben a modellben semmi, mert a kar saját tömegét elhanyagoltuk. A valóságban kis változás így is érezhető.']],
  otthon: '<h2>Csináld meg otthon</h2><p>Ülj szabadon forgó irodai székre, vegyél a kezedbe két 1 literes vizespalackot, és nyújtsd ki a karod. Lökjön meg valaki óvatosan, aztán húzd be a palackokat. Legyen körülötted hely, és lassú forgással kezdd!</p>'
};
}
