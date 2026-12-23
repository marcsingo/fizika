/* 5. fejezet, Newton törvényei és a körmozgás dinamikája. Kék = vízszintes vagy pálya menti, vörös = függőleges vagy arra merőleges. */
{
/** Lejtőn lévő test képpontban eltolt középpontja és irányai. */
const lejton = (g, a, L, d, m) => { const c = Math.cos(a), s = Math.sin(a), H = L * s; return { x: (d) * c + m / g.sx * s, y: H - d * s + m / g.sy * c, H, B: L * c, c, s }; };

SZIM['1/mechanika/5/peldafeladat/3'] = {
  leiras: 'Súrlódásmentes lejtőn lecsúszó test a rá ható erőkkel', arany: .56, kezd: .35,
  params: [{ id: 'f', nev: 'Hajlásszög', jel: 'θ', egys: '°', min: 5, max: 70, step: 1, def: 30, szin: 'ink' }, { id: 'm', nev: 'Tömeg', jel: 'm', egys: 'kg', min: .5, max: 5, step: .5, tiz: 1, def: 2, szin: 'ink' }, { id: 's', nev: 'Megtett út', jel: 's', egys: 'm', min: 1, max: 5, step: .5, tiz: 1, def: 4, szin: 'kek' }],
  kapcs: [{ id: 'b', nev: 'A nehézségi erő összetevői', def: true }],
  ido: p => Math.sqrt(2 * p.s / (G * Math.sin(p.f * RAD))), hatar: p => ({ x0: -1.6, x1: 6 * Math.cos(p.f * RAD) + .9, y0: -.4, y1: 6 * Math.sin(p.f * RAD) + 1.4, sima: true, lent: true }),
  rajz(g, p, t) {
    const a = p.f * RAD, d = .5 + G * Math.sin(a) * t * t / 2, q = lejton(g, a, 6, d, 15), w = 62 + p.m * 8, N = w * q.c, S = w * q.s;
    g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink'); g.folt([[0, 0], [0, q.H], [q.B, 0]], 'fold'); g.iv(q.B, 0, 180, 180 - p.f, 46, p.f + '°');
    for (const [e, n] of [[.5, 'start'], [.5 + p.s, `${sz(p.s, 1)} m`]]) { const u = lejton(g, a, 6, e, 0); g.cimke(u.x, u.y, n, { ig: 'center', dx: -20 * q.s, dy: -20 * q.c - 4, m: 14 }); g.pont(u.x, u.y, 'ink', 4, { ures: true }); }
    g.doboz(q.x, q.y, 44, 30, -p.f, 'ko');
    if (p.b) { g.nyil(q.x, q.y, S * q.c, -S * q.s, 'kek', 'mg sin θ'); g.nyil(q.x, q.y, -N * q.s, -N * q.c, 'voros', 'mg cos θ'); }
    g.nyil(q.x, q.y, 0, -w, 'ink', 'mg'); g.nyil(q.x, q.y, N * q.s, N * q.c, 'zold', 'N');
  },
  adatok: (p, t, T) => { const s = Math.sin(p.f * RAD); return [['lejtő menti erő, <i>mg</i> sin <i>θ</i>', sz(p.m * G * s, 1) + ' N', 'kek'], ['nyomóerő, <i>N</i> = <i>mg</i> cos <i>θ</i>', sz(p.m * G * Math.cos(p.f * RAD), 1) + ' N', 'zold'], ['gyorsulás', sz(G * s) + ' m/s²', 'kek'], ['sebesség most', sz(G * s * t) + ' m/s'], ['az út megtételéhez szükséges idő', sz(T) + ' s']]; },
  keplet: `lejtő mentén: ${v_('mg')} sin <i>θ</i> = <i>ma</i><br>merőlegesen: <i>N</i> − ${f_('mg')} cos <i>θ</i> = 0<br><i>a</i> = <i>g</i> sin <i>θ</i>`,
  feladatok: [['Változtasd a tömeget. Miért nem változik a gyorsulás?', 'Kétszer akkora tömegre kétszer akkora erő hat, ezért a hányadosuk ugyanaz marad.'], ['Mihez közelít a gyorsulás és a nyomóerő, ha a lejtő egyre meredekebb?', 'A gyorsulás g-hez, a nyomóerő nullához: függőleges „lejtőn” a test szabadon esne.'], ['Melyik szögnél lesz a gyorsulás éppen g/2?', '30°-nál, mert sin 30° = 0,5.']]
};

SZIM['1/mechanika/5/peldafeladat/4'] = {
  leiras: 'Ember mérlegen egy liftben, az erőkkel és a mérleg mutatójával', arany: .6, alap: 'A példa adatai',
  params: [{ id: 'a', nev: 'A lift gyorsulása (felfelé pozitív)', jel: 'a', egys: 'm/s²', min: -10, max: 6, step: .5, tiz: 1, def: 2, szin: 'voros' }, { id: 'm', nev: 'Az ember tömege', jel: 'm', egys: 'kg', min: 40, max: 100, step: 5, def: 60, szin: 'ink' }],
  hatar: () => ({ x0: -5, x1: 7, y0: -.6, y1: 7, sima: true }),
  rajz(g, p) {
    const N = p.m * (G + p.a), k = .14; g.keret(-3, 0, 1.6, 6, 'ink', { v: 3 }); g.vonal([[-.7, 6], [-.7, 7.4]], 'ink', { v: 3 }); g.teg(-2, 0, .6, .32, 'ko');
    const c = -.7; g.kor(c, 3.35, .36, 'ink', { toltes: 'ko' }); g.vonal([[c, 3], [c, 1.7], [c - .4, .35]], 'ink', { v: 5 }); g.vonal([[c, 1.7], [c + .4, .35]], 'ink', { v: 5 }); g.vonal([[c - .65, 1.9], [c, 2.7], [c + .65, 1.9]], 'ink', { v: 4 });
    g.nyil(c, 2, 0, -p.m * G * k, 'voros', 'mg'); g.nyil(c + .25, .35, 0, N * k, 'zold', 'N');
    if (p.a) g.nyil(-3.9, 3, 0, p.a * 14, 'ink', 'a');
    const X = 4.6, Y = 3; g.kor(X, Y, 1.75, 'ink', { v: 3, toltes: 'lap' }); for (let i = 0; i <= 16; i++) { const f = (225 - i * 270 / 16) * RAD, r = i % 4 ? 1.55 : 1.42; g.vonal([[X + r * Math.cos(f), Y + r * Math.sin(f)], [X + 1.7 * Math.cos(f), Y + 1.7 * Math.sin(f)]], 'ink', { v: i % 4 ? 1 : 2 }); if (i % 4 === 0) g.cimke(X + 1.08 * Math.cos(f), Y + 1.08 * Math.sin(f), i * 100, { ig: 'center', m: 13 }); }
    const f = (225 - N / 1600 * 270) * RAD; g.vonal([[X, Y], [X + 1.3 * Math.cos(f), Y + 1.3 * Math.sin(f)]], 'voros', { v: 3.5 }); g.pont(X, Y, 'voros', 6); g.cimke(X, Y - 2.15, `a mérleg: ${sz(N, 0)} N`, { ig: 'center', m: 18 });
  },
  adatok: p => [['nehézségi erő, <i>mg</i>', sz(p.m * G, 0) + ' N', 'voros'], ['nyomóerő (ezt mutatja a mérleg)', sz(p.m * (G + p.a), 0) + ' N', 'zold'], ['eredő erő, felfelé', sz(p.m * p.a, 0) + ' N']],
  uzenet: p => p.a === -10 ? '<p><b>Szabadesés:</b> a lift és az ember együtt esik, a mérleg nullát mutat. Ez a súlytalanság, pedig a nehézségi erő most is hat.</p>' : p.a > 0 ? '<p>A lift felfelé gyorsul (vagy lefelé menet fékez): az ember nehezebbnek érzi magát.</p>' : p.a < 0 ? '<p>A lift lefelé gyorsul (vagy felfelé menet fékez): az ember könnyebbnek érzi magát.</p>' : '<p>A lift áll, vagy állandó sebességgel mozog. A mérleg a két esetben ugyanazt mutatja.</p>',
  keplet: `<i>N</i> − ${f_('mg')} = <i>ma</i><br><i>N</i> = <i>m</i>(<i>g</i> + <i>a</i>)`,
  feladatok: [['Mit mutat a mérleg, ha a lift állandó 5 m/s sebességgel emelkedik?', 'Ugyanazt, mint álló liftben, mert a gyorsulás nulla. A sebesség nem számít.'], ['Milyen gyorsulásnál mutat a mérleg fele akkora értéket, mint álló liftben?', 'Ha a lift 5 m/s²-tel lefelé gyorsul.'], ['Felfelé haladó lift megáll. Többet vagy kevesebbet mutat közben a mérleg?', 'Kevesebbet, mert fékezéskor a gyorsulás lefelé mutat.']]
};

const atw = p => { const a = (p.M - p.m) * G / (p.M + p.m); return { a, K: 2 * p.M * p.m * G / (p.M + p.m) }; };
SZIM['1/mechanika/5/peldafeladat/8'] = {
  leiras: 'Csigán átvetett fonál két végén két test', arany: .72,
  params: [{ id: 'M', nev: 'Az egyik test tömege', jel: 'M', egys: 'kg', min: 0, max: 10, step: .5, tiz: 1, def: 3 }, { id: 'm', nev: 'A másik test tömege', jel: 'm', egys: 'kg', min: .5, max: 10, step: .5, tiz: 1, def: 2, szin: 'voros' }],
  ido: p => { const a = Math.abs(atw(p).a); return a < .05 ? 3 : Math.min(6, Math.sqrt(2 * 1.2 / a)); }, hatar: () => ({ x0: -2.4, x1: 2.4, y0: -3.3, y1: .6, sima: true }),
  rajz(g, p, t) {
    const d = atw(p), s = d.a * t * t / 2, R = .36, yM = -1.6 - s, ym = -1.6 + s, k = 1.05, b = m => 22 + 11 * Math.cbrt(m) * 1.3; fal(g, -1, .5, 1, .5);
    g.vonal([[0, .5], [0, 0]], 'ink', { v: 3 }); g.kor(0, 0, R, 'ink', { toltes: 'ko', v: 2 }); const f = s / R; g.vonal([[R * .8 * Math.cos(f), R * .8 * Math.sin(f)], [-R * .8 * Math.cos(f), -R * .8 * Math.sin(f)]], 'bg', { v: 2 });
    g.vonal([[-R, 0], [-R, yM]], 'ink'); g.vonal([[R, 0], [R, ym]], 'ink');
    if (p.M) g.doboz(-R, yM, b(p.M), b(p.M), 0, 'kek'); g.doboz(R, ym, b(p.m), b(p.m), 0, 'voros');
    if (p.M) g.cimke(-R, yM, 'M', { ig: 'center', sz: 'bg', dolt: true, m: 18 }); g.cimke(R, ym, 'm', { ig: 'center', sz: 'bg', dolt: true, m: 18 });
    const o = 42 / g.sx; g.nyil(-R - o, yM, 0, -p.M * G * k, 'kek', 'Mg'); g.nyil(-R - o, yM, 0, d.K * k, 'zold', 'K'); g.nyil(R + o, ym, 0, -p.m * G * k, 'voros', 'mg'); g.nyil(R + o, ym, 0, d.K * k, 'zold', 'K');
  },
  adatok: (p, t) => { const d = atw(p); return [['gyorsulás', sz(Math.abs(d.a)) + ' m/s²'], ['a fonalat feszítő erő, <i>K</i>', sz(d.K, 1) + ' N', 'zold'], ['a két súly', `${sz(p.M * G, 0)} N és ${sz(p.m * G, 0)} N`], ['pillanatnyi sebesség', sz(Math.abs(d.a) * t) + ' m/s']]; },
  uzenet: p => p.M === p.m ? '<p>Egyenlő tömegeknél nincs gyorsulás: a testek állnak, vagy állandó sebességgel mozognak.</p>' : p.M === 0 ? '<p>Ellensúly nélkül a másik test szabadon esik, a fonál laza.</p>' : `<p>${p.M > p.m ? 'A kék' : 'A vörös'} test süllyed. A fonálerő a két súly közé esik.</p>`,
  keplet: '<i>Mg</i> − <i>K</i> = <i>Ma</i><br><i>K</i> − <i>mg</i> = <i>ma</i><br><i>a</i> = <i>g</i>(<i>M</i> − <i>m</i>)/(<i>M</i> + <i>m</i>)<br><i>K</i> = 2<i>Mmg</i>/(<i>M</i> + <i>m</i>)',
  feladatok: [['Olvasd le a gyorsulást és a fonálerőt 3 kg és 2 kg esetén.', 'a = 10 · 1/5 = 2,0 m/s², K = 24 N. Ez kisebb a 30 N-nál, de nagyobb a 20 N-nál.'], ['Miért jó ez az eszköz a g mérésére?', 'Közel egyenlő tömegekkel a gyorsulás kicsi, könnyen mérhető, és a képletből g kiszámítható.'], ['Mihez közelít a gyorsulás, ha az egyik tömeg sokkal nagyobb a másiknál?', 'g-hez, a fonálerő pedig a kisebb súly kétszereséhez.']]
};

const huz = (p, f = p.f) => { const c = Math.cos(f * RAD), s = Math.sin(f * RAD), N = p.m * G - p.T * s; if (N <= 0) return { N: 0, S: 0, a: p.T * c / p.m, fel: true }; const S = Math.min(p.u * N, p.T * c); return { N, S, a: (p.T * c - S) / p.m }; };
SZIM['1/mechanika/5/peldafeladat/10'] = {
  leiras: 'Ferde kötéllel húzott doboz a rá ható erőkkel', grafLeiras: 'A gyorsulás a húzás szögének függvényében', arany: .44, kezd: .45,
  params: [{ id: 'f', nev: 'A kötél szöge', jel: 'θ', egys: '°', min: 0, max: 80, step: 1, def: 35, szin: 'ink' }, { id: 'T', nev: 'Húzóerő', jel: 'T', egys: 'N', min: 5, max: 38, step: 1, def: 20 }, { id: 'u', nev: 'Csúszási súrlódási együttható', jel: 'μ', egys: '', min: 0, max: .8, step: .05, tiz: 2, def: .2, szin: 'arany' }, { id: 'm', nev: 'Tömeg', jel: 'm', egys: 'kg', min: 4, max: 10, step: .5, tiz: 1, def: 4, szin: 'ink' }],
  ido: p => { const a = huz(p).a; return a < .05 ? 2 : Math.min(8, Math.sqrt(12 / a)); }, hatar: () => ({ x0: -2, x1: 9, y0: -1.1, y1: 3.4, sima: true }),
  rajz(g, p, t) {
    const d = huz(p), x = d.a * t * t / 2, y = .55, k = 2.6, c = Math.cos(p.f * RAD), s = Math.sin(p.f * RAD); g.teg(g.h.x0, 0, g.h.x1, g.h.y0, 'fold'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink');
    g.teg(x - .8, 0, x + .8, 1.1, 'ko'); g.nyil(x + .8, y, p.T * c * k, p.T * s * k, 'ink', 'T'); g.nyil(x + .8, y, p.T * c * k, 0, 'kek', ''); g.vonal([[x + .8 + p.T * c * k / g.sx, y], [x + .8 + p.T * c * k / g.sx, y + p.T * s * k / g.sy]], 'halk', { sr: [4, 4], v: 1.3 });
    g.nyil(x, y, 0, -p.m * G * 1.3, 'voros', 'mg'); g.nyil(x - .25, 0, 0, d.N * 1.3, 'zold', 'N'); g.nyil(x - .8, .06, -d.S * k * 1.5, 0, 'arany', 'S');
  },
  grafHatar: p => ({ x0: 0, x1: 90, y0: 0, y1: Math.max(1, ...[...Array(91).keys()].map(f => huz(p, f).a)) * 1.2 }),
  graf(g, p) { g.racs('θ (°)', 'a (m/s²)', { xl: 15 }); g.gorbe(f => huz(p, f).a, 0, 90, 'ink'); let j = 0; for (let f = 0; f <= 90; f++) if (huz(p, f).a > huz(p, j).a) j = f; g.pont(j, huz(p, j).a, 'zold', 6, { ures: true }); g.cimke(j, huz(p, j).a, `legjobb: ${j}°`, { ig: 'left', dy: 14, sz: 'zold' }); g.pont(p.f, huz(p).a, 'ink', 7); },
  adatok: p => { const d = huz(p); return [['nyomóerő, <i>N</i>', sz(d.N, 1) + ' N', 'zold'], ['súrlódási erő, <i>S</i>', sz(d.S, 1) + ' N', 'arany'], ['vízszintes húzóerő', sz(p.T * Math.cos(p.f * RAD), 1) + ' N', 'kek'], ['gyorsulás', sz(d.a) + ' m/s²']]; },
  uzenet: p => huz(p).fel ? '<p>A kötélerő függőleges összetevője már a doboz súlyával egyenlő vagy nagyobb: a doboz elemelkedik.</p>' : huz(p).a <= 0 ? '<p>Ekkora húzóerő nem tudja legyőzni a súrlódást, a doboz nem gyorsul fel.</p>' : '',
  keplet: `függőlegesen: <i>N</i> = <i>mg</i> − <i>T</i> sin <i>θ</i><br>súrlódás: <i>S</i> = <i>μN</i><br>vízszintesen: <i>T</i> cos <i>θ</i> − <i>S</i> = <i>ma</i>`,
  feladatok: [['Miért kisebb a nyomóerő a doboz súlyánál?', 'Mert a kötél felfelé is húzza a dobozt, és így a talajnak kevesebbet kell tartania.'], ['Melyik szög a legjobb μ = 0,20 esetén? És μ = 0,50-nél?', 'Kb. 11° és 27°. A legjobb szögre tan θ = μ.'], ['Mi történne, ha a dobozt ugyanekkora erővel ferdén lefelé tolnánk?', 'A nyomóerő és vele a súrlódás is nőne, ezért kisebb lenne a gyorsulás.']]
};

const kany = p => { const v = p.v / 3.6, c = Math.cos(p.f * RAD), s = Math.sin(p.f * RAD), k = v * v / p.r; return { v, k, S: k * c - G * s, N: G * c + k * s }; };        // egységnyi tömegre
SZIM['1/mechanika/5/peldafeladat/13'] = {
  leiras: 'Autó a megdöntött kanyarban hátulról nézve, az erőkkel', arany: .56, alap: 'A példa adatai',
  params: [{ id: 'v', nev: 'Sebesség', jel: 'v', egys: 'km/h', min: 0, max: 160, step: 1, def: 72 }, { id: 'r', nev: 'A kanyar sugara', jel: 'r', egys: 'm', min: 40, max: 300, step: 10, def: 100, szin: 'ink' }, { id: 'f', nev: 'A túlemelés szöge', jel: 'θ', egys: '°', min: 0, max: 40, step: .1, tiz: 1, def: 21.8, szin: 'ink' }],
  hatar: () => ({ x0: -5, x1: 5, y0: -.7, y1: 5, sima: true }),
  rajz(g, p) {
    const d = kany(p), a = p.f * RAD, c = Math.cos(a), s = Math.sin(a), L = 7, H = L * s, k = 9; g.folt([[-3.5, 0], [-3.5 + L * c, 0], [-3.5 + L * c, H]], 'fold'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink'); g.vonal([[-3.5, 0], [-3.5 + L * c, H]], 'ink', { v: 4 }); if (p.f > 3) g.iv(-3.5, 0, 0, p.f, 60, sz(p.f, 1) + '°');
    const m = [-3.5 + L * c / 2, H / 2], e = 25 / g.sx, x = m[0] - e * s, y = m[1] + e * c; g.doboz(x, y, 74, 28, p.f, 'ko'); g.doboz(x - 20 / g.sx * s, y + 20 / g.sx * c, 48, 20, p.f, 'ko', { a: .7 }); for (const w of [-26, 26]) g.doboz(m[0] + w / g.sx * c - 6 / g.sx * s, m[1] + w / g.sx * s + 6 / g.sx * c, 13, 16, p.f, 'ink');
    g.nyil(x, y, 0, -G * k, 'voros', 'mg'); g.nyil(x, y, -d.N * s * k, d.N * c * k, 'zold', 'N'); if (Math.abs(d.S) > .15) g.nyil(m[0], m[1], -d.S * c * k, -d.S * s * k, 'arany', 'S'); g.cimke(-4.6, 4.7, '← a kanyar középpontja', { m: 15, sz: 'halk' }); g.nyil(x, y + 1.1, -d.k * k, 0, 'kek', 'a_cp');
  },
  adatok: p => { const d = kany(p), id = Math.sqrt(p.r * G * Math.tan(p.f * RAD)) * 3.6; return [['centripetális gyorsulás', sz(d.k) + ' m/s²', 'kek'], ['a súrlódás nélküli sebesség', sz(id, 0) + ' km/h'], ['szükséges súrlódási együttható', sz(Math.abs(d.S) / d.N), 'arany']]; },
  uzenet: p => { const d = kany(p), u = Math.abs(d.S) / d.N; return `<p>${u < .01 ? 'Ennél a sebességnél nem kell súrlódás: a nyomóerő vízszintes összetevője adja a teljes centripetális erőt.' : d.S > 0 ? 'Az autó kifelé csúszna, a súrlódás a lejtőn lefelé, a kanyar belseje felé mutat.' : 'Az autó túl lassú, a lejtőn lefelé csúszna, a súrlódás felfelé tartja.'} ${u > .8 ? '<b>Ekkora tapadás száraz aszfalton sincs meg, az autó megcsúszik.</b>' : ''}</p>`; },
  keplet: `súrlódás nélkül:<br><i>N</i> cos <i>θ</i> = ${f_('mg')}<br><i>N</i> sin <i>θ</i> = <i>m</i>${v_('v')}²/<i>r</i><br>tan <i>θ</i> = <i>v</i>²/(<i>rg</i>)`,
  feladatok: [['A példa adataival mekkora súrlódási együttható kell?', 'Gyakorlatilag nulla: 72 km/h-hoz és 100 m-es sugárhoz éppen 21,8° a megfelelő szög.'], ['Jeges úton (μ₀ = 0,1) baj-e, ha valaki nagyon lassan megy ebben a kanyarban?', 'Igen. Álló autónál tan 21,8° = 0,4 tapadás kellene, ezért lecsúszna a kanyar belseje felé.'], ['Kell-e más szög egy nehéz teherautónak?', 'Nem, a tömeg kiesik az egyenletekből.']]
};

SZIM['1/mechanika/5/peldafeladat/17'] = {
  leiras: 'Kúpinga oldalnézetben és felülnézetben', arany: .56,
  params: [{ id: 'l', nev: 'A kötél hossza', jel: 'l', egys: 'm', min: 1, max: 4, step: .1, tiz: 1, def: 2.5, szin: 'ink' }, { id: 'r', nev: 'A kör sugara', jel: 'r', egys: 'm', min: .2, max: 3, step: .1, tiz: 1, def: 1 }, { id: 'm', nev: 'Tömeg', jel: 'm', egys: 'kg', min: .5, max: 5, step: .5, tiz: 1, def: 2, szin: 'ink' }],
  valtozott: api => { const m = Math.floor(api.p.l * 9.4) / 10; if (api.p.r > m) api.beallit('r', m); },
  ismetel: true, kezd: .08, ido: p => 2 * Math.PI * Math.sqrt(Math.sqrt(Math.max(.01, p.l * p.l - p.r * p.r)) / G),
  hatar: () => ({ x0: -3.4, x1: 10.2, y0: -4.8, y1: .8, sima: true }),
  rajz(g, p, t, T) {
    const f = 2 * Math.PI * t / T, h = Math.sqrt(Math.max(.01, p.l ** 2 - p.r ** 2)), x = p.r * Math.cos(f), y = -h + p.r * .18 * Math.sin(f), k = 46 / (p.m * G) * Math.min(1.6, Math.max(.5, p.m / 2)), c = g.c; fal(g, -1, 0, 1, 0);
    c.strokeStyle = g.sz.halk; c.lineWidth = 1.5; c.setLineDash([5, 5]); c.beginPath(); c.ellipse(g.X(0), g.Y(-h), p.r * g.sx, p.r * .18 * g.sy, 0, 0, 7); c.stroke(); c.setLineDash([]);
    g.vonal([[0, 0], [0, -h]], 'halk', { sr: [4, 4], v: 1.3 }); g.vonal([[0, 0], [x, y]], 'ink'); g.nyil(x, y, 0, -p.m * G * k, 'voros', 'mg'); const K = p.m * G * p.l / h * k; g.nyil(x, y, -x / p.l * K, h / p.l * K, 'zold', 'K'); g.pont(x, y, 'ink', 9);
    const X = 7, Y = -2; g.kor(X, Y, p.r, 'halk', { sr: [5, 5], v: 1.5 }); g.pont(X, Y, 'ink', 4); g.vonal([[X, Y], [X + x, Y + p.r * Math.sin(f)]], 'ink'); g.nyil(X + x, Y + p.r * Math.sin(f), -Math.cos(f) * 42, -Math.sin(f) * 42, 'voros', 'F_e'); g.nyil(X + x, Y + p.r * Math.sin(f), -Math.sin(f) * 42, Math.cos(f) * 42, 'kek', 'v'); g.pont(X + x, Y + p.r * Math.sin(f), 'ink', 9);
    g.cimke(-3, -4.6, 'oldalnézet', { sz: 'halk' }); g.cimke(X, -4.6, 'felülnézet', { sz: 'halk', ig: 'center' });
  },
  adatok: (p, t, T) => { const h = Math.sqrt(p.l ** 2 - p.r ** 2); return [['a kötél szöge a függőlegessel', sz(Math.asin(p.r / p.l) / RAD, 1) + '°'], ['kötélerő, <i>K</i>', sz(p.m * G * p.l / h, 1) + ' N', 'zold'], ['a két erő eredője', sz(p.m * G * p.r / h, 1) + ' N', 'voros'], ['sebesség', sz(2 * Math.PI * p.r / T) + ' m/s', 'kek'], ['keringési idő', sz(T) + ' s']]; },
  keplet: `<i>K</i> cos <i>θ</i> = <i>mg</i><br><i>K</i> sin <i>θ</i> = <i>mv</i>²/<i>r</i><br>sin <i>θ</i> = <i>r</i>/<i>l</i>`,
  feladatok: [['Mekkora a kötélerő és a keringési idő a példa adataival?', 'K = 21,8 N, T = 3,01 s.'], ['Növeld a tömeget. Mi változik, és mi nem?', 'A kötélerő arányosan nő, a keringési idő és a szög változatlan.'], ['Lehet-e a kötél pontosan vízszintes?', 'Nem, mert a súlyt csak a kötélerő függőleges összetevője tarthatja. A szög 90°-hoz közelítve a kötélerő minden határon túl nőne.']]
};

SZIM['1/mechanika/5/peldafeladat/21'] = {
  leiras: 'Kocsi a függőleges síkú hurokban', arany: .6, elo: true, ujraindit: true, magatol: false, seb: 1,
  params: [{ id: 'v', nev: 'Sebesség a hurok alján', jel: 'v<sub>0</sub>', egys: 'm/s', min: 6, max: 26, step: .1, tiz: 1, def: 18.6, szin: 'kek' }, { id: 'r', nev: 'A hurok sugara', jel: 'r', egys: 'm', min: 4, max: 9, step: .1, tiz: 1, def: 6.3, szin: 'ink' }],
  indul(p) { p.s = { mod: 'be', x: -10, y: 0, f: 0, v: p.v, ny: [], N: 0 }; },
  allj: p => p.s.mod === 'veg',
  lep(p, dt) {
    const s = p.s; for (let i = 0; i < 20; i++) { const h = dt / 20;
      if (s.mod === 'be') { s.x += p.v * h; if (s.x >= 0) { s.mod = 'kor'; s.f = 0; s.w = p.v / p.r; } }
      else if (s.mod === 'kor') {
        s.w -= G / p.r * Math.sin(s.f) * h; s.f += s.w * h; s.x = p.r * Math.sin(s.f); s.y = p.r * (1 - Math.cos(s.f)); s.v = Math.abs(s.w) * p.r; s.N = p.r * s.w * s.w + G * Math.cos(s.f); s.csucs ||= s.f > Math.PI;
        if (s.f >= 2 * Math.PI) { s.mod = 'ki'; s.x = 0; s.y = 0; s.v = p.v; } else if (s.f < 0) { s.mod = 'vissza'; s.x = 0; s.y = 0; }
        else if (s.N < 0) { s.mod = 'repul'; s.vx = s.w * p.r * Math.cos(s.f); s.vy = s.w * p.r * Math.sin(s.f); }
      } else if (s.mod === 'ki') { s.x += p.v * h; if (s.x > 14) s.mod = 'veg'; } else if (s.mod === 'vissza') { s.x -= p.v * h; if (s.x < -10) { s.mod = 'veg'; s.vissza = 1; } }
      else if (s.mod === 'repul') { s.leesett = 1; s.vy -= G * h; s.x += s.vx * h; s.y += s.vy * h; s.v = Math.hypot(s.vx, s.vy); if (s.y <= 0 || Math.hypot(s.x, s.y - p.r) > p.r * 1.001) s.mod = 'veg'; } }
    s.ny.push([s.x, s.y]); if (s.ny.length > 400) s.ny.shift();
  },
  hatar: p => ({ x0: -11, x1: 15, y0: -1.4, y1: 2 * p.r + 2.4, sima: true, lent: true }),
  rajz(g, p) {
    const s = p.s, kor = s.mod === 'kor' || s.mod === 'repul' || s.leesett; g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink', { v: 4 }); g.kor(0, p.r, p.r, 'ink', { v: 4 }); g.pont(0, p.r, 'ink', 3); g.vonal(s.ny, 'arany', { v: 2, a: .7 });
    const f = kor && !s.leesett ? s.f : 0, e = 9 / g.sx, x = s.x - e * Math.sin(f), y = s.y + e * Math.cos(f); g.doboz(x, y, 26, 14, f / RAD, 'kek');
    g.nyil(x, y, 0, -42, 'voros', 'mg'); if (s.mod === 'kor') g.nyil(x, y, -Math.sin(s.f) * s.N * 4.2, Math.cos(s.f) * s.N * 4.2, 'zold', 'N');
  },
  adatok: p => { const t2 = p.v ** 2 - 4 * G * p.r; return [['pillanatnyi sebesség', sz(p.s.v, 1) + ' m/s', 'kek'], ['nyomóerő a súlyhoz képest', p.s.mod === 'kor' ? sz(p.s.N / G) + '-szoros' : 'nincs a hurokban', 'zold'], ['sebesség a csúcson', t2 > G * p.r ? sz(Math.sqrt(t2), 1) + ' m/s' : 'nem jut el odáig'], ['legkisebb szükséges sebesség ott', sz(Math.sqrt(G * p.r), 1) + ' m/s'], ['70 kg-os utasra ható erő a csúcson', t2 > G * p.r ? sz(70 * (t2 / p.r - G), 0) + ' N' : 'nem jut el odáig', 'zold']]; },
  uzenet: p => p.s.leesett ? '<p><b>A kocsi elvált a pályától.</b> A nyomóerő nullára csökkent, onnantól ferde hajítással mozog.</p>' : p.s.vissza ? '<p>A kocsi a hurok alsó felében megállt, és visszagurult.</p>' : p.s.csucs ? '<p>A kocsi átért a csúcson: ott a nehézségi erő és a pálya nyomóereje együtt adja a centripetális erőt.</p>' : '<p>Indítsd el, aztán csökkentsd a sebességet, és keresd meg, mikor válik el a kocsi.</p>',
  keplet: `a csúcson: ${f_('mg')} + <i>N</i> = <i>mv</i>²/<i>r</i><br>a pályán marad, ha <i>N</i> ≥ 0, vagyis <i>v</i><sub>csúcs</sub> ≥ √(<i>rg</i>)<br>energiával: <i>v</i><sub>0</sub> ≥ √(5<i>rg</i>)`,
  feladatok: [['Mekkora az ülés nyomóereje a csúcson a 70 kg-os utasra a példa adataival? Kell-e öv?', 'Kb. 345 N, lefelé. Mivel ez pozitív, az utas az ülésbe nyomódik, az öv nélkül sem esne ki.'], ['Mekkora v₀ kell legalább a 6,3 m-es hurokhoz?', '√(5 · 6,3 · 10) ≈ 17,7 m/s.'], ['Hol válik el a kocsi, ha v₀ = 16 m/s? Miért nem a csúcson?', 'A csúcs előtt, a felső félkörben. Ott, ahol a nehézségi erő sugár irányú összetevője már magában elég a körpályához, a nyomóerő nulla lesz.']]
};

SZIM['1/mechanika/5/elmelet/1'] = {
  leiras: 'Egyre nagyobb erővel húzott láda, erőmérővel', grafLeiras: 'A súrlódási erő a húzóerő függvényében', arany: .36, minMag: 230, alap: 'Alaphelyzet', kezd: .3, seb: 1,
  params: [{ id: 'm', nev: 'Tömeg', jel: 'm', egys: 'kg', min: 1, max: 5, step: .5, tiz: 1, def: 2, szin: 'ink' }, { id: 'u0', nev: 'Tapadási együttható', jel: 'μ<sub>0</sub>', egys: '', min: .1, max: .9, step: .05, tiz: 2, def: .5, szin: 'arany' }, { id: 'u', nev: 'Csúszási együttható', jel: 'μ', egys: '', min: .05, max: .85, step: .05, tiz: 2, def: .3, szin: 'arany' }],
  valtozott: (api, id) => { const { p } = api; if (p.u > p.u0) id === 'u0' ? api.beallit('u', p.u0) : api.beallit('u0', p.u); },
  ido: p => 8, hatar: () => ({ x0: -2.5, x1: 11, y0: -.8, y1: 3.2, sima: true }),
  rajz(g, p, t) {
    const d = tap(p, t), x = d.x; g.teg(g.h.x0, 0, g.h.x1, g.h.y0, 'fold'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink'); g.teg(x - 1, 0, x + 1, 1.4, 'ko'); const k = 95 / p.F1; g.nyil(x + 1, .7, d.F * k, 0, 'kek', 'F'); g.nyil(x - 1, .08, -d.S * k, 0, 'arany', 'F_s'); g.cimke(x, .7, d.v > 0 ? 'csúszik' : 'áll', { ig: 'center', sz: 'bg' });
  },
  grafHatar: p => { p.F1 = p.u0 * p.m * G * 1.7; return { x0: 0, x1: p.F1, y0: 0, y1: p.u0 * p.m * G * 1.25 }; },
  graf(g, p, t) { const M = p.u0 * p.m * G, c = p.u * p.m * G, F = p.F1 * t / 8; g.racs('F (N)', 'F_s (N)'); g.vonal([[0, 0], [M, M], [M, c], [p.F1, c]], 'arany', { v: 2, a: .4 }); g.vonal(F <= M ? [[0, 0], [F, F]] : [[0, 0], [M, M], [M, c], [F, c]], 'arany', { v: 3 }); g.pont(F, F <= M ? F : c, 'ink', 6); g.cimke(M, M, 'megcsúszik', { ig: 'center', dy: 15 }); },
  adatok: (p, t) => { const d = tap(p, t); return [['húzóerő, <i>F</i>', sz(d.F, 1) + ' N', 'kek'], ['súrlódási erő, <i>F<sub>s</sub></i>', sz(d.S, 1) + ' N', 'arany'], ['a tapadás legnagyobb értéke', sz(p.u0 * p.m * G, 1) + ' N'], ['a test gyorsulása', sz((d.F - d.S) / p.m) + ' m/s²']]; },
  keplet: 'amíg tapad: <i>F<sub>s</sub></i> = <i>F</i>, legfeljebb <i>μ</i><sub>0</sub><i>N</i><br>ha már csúszik: <i>F<sub>s</sub></i> = <i>μN</i><br>mindig <i>μ</i> ≤ <i>μ</i><sub>0</sub>',
  feladatok: [['Mekkora a súrlódási erő, ha a 2 kg-os testet 6 N-nal húzzuk, és μ₀ = 0,50?', '6 N. A tapadási erő mindig éppen akkora, amekkora kell, amíg el nem éri a 10 N-os határt.'], ['Miért rándul meg a láda, amikor megindul?', 'Mert a súrlódás hirtelen 10 N-ról 6 N-ra csökken, miközben a húzóerő megmarad.'], ['Nagyobb tömegnél mi változik a grafikonon?', 'Mindkét szint arányosan feljebb kerül, mert a nyomóerő nagyobb.']]
};
const tap = (p, t) => { p.F1 = p.u0 * p.m * G * 1.7; const w = p.F1 / 8, F = w * t, M = p.u0 * p.m * G, c = p.u * p.m * G; if (F <= M) return { F, S: F, x: 0, v: 0 }; const q = t - M / w; return { F, S: c, v: ((M - c) * q + w * q * q / 2) / p.m, x: Math.min(5.5, ((M - c) * q * q / 2 + w * q ** 3 / 6) / p.m * .35) }; };

const kocsiA = p => p.F / p.m;
SZIM['1/mechanika/5/kiserlet/1'] = {
  leiras: 'Légpárnás sínen gyorsuló kocsi fénykapuval', arany: .32, minMag: 220, kezd: 0, alap: false,
  valaszt: [{ id: 'mod', nev: 'Mit változtatunk?', def: 'F', opciok: [['F', 'Az erőt'], ['m', 'A tömeget']] }],
  params: [{ id: 'F', nev: 'Gyorsító erő', jel: 'F', egys: 'N', min: .1, max: 1, step: .1, tiz: 1, def: .4 }, { id: 'm', nev: 'Gyorsuló tömeg', jel: 'm', egys: 'kg', min: .2, max: 1, step: .1, tiz: 1, def: .5, szin: 'ink' }],
  ido: p => Math.sqrt(2 / kocsiA(p)), hatar: () => ({ x0: -.25, x1: 1.35, y0: -.12, y1: .32, sima: true }),
  valtozott: (api, id) => { api.all(); api.ido(0); if (id === 'mod' || id === 'm' && api.p.mod === 'F' || id === 'F' && api.p.mod === 'm') api.M?.uj(); },
  rajz(g, p, t) { const x = kocsiA(p) * t * t / 2; g.teg(-.15, -.03, 1.2, 0, 'ko'); for (let i = 0; i <= 10; i++) { g.vonal([[i / 10, 0], [i / 10, -.03]], 'ink', { v: 1 }); if (i % 5 === 0) g.cimke(i / 10, -.03, sz(i / 10, 1) + ' m', { ig: 'center', dy: -13, m: 13 }); } for (const [q, n] of [[0, 'indul'], [1, 'megáll']]) { g.vonal([[q, 0], [q, .2]], 'voros', { sr: [5, 4], v: 2 }); g.cimke(q, .22, n, { ig: 'center', sz: 'voros', dy: 6 }); } g.doboz(x - .04, 11 / g.sy, 46, 16 + p.m * 14, 0, 'kek'); g.nyil(x + 20 / g.sx, 11 / g.sy, 24 + p.F * 60, 0, 'ink', 'F'); g.ir(g.W - 14, 20, `óra: ${sz(t)} s`, { ig: 'right', m: 18 }); },
  adatok: p => [['mérések száma', (p.naplo || []).length], ['változatlan mennyiség', p.mod === 'F' ? `m = ${sz(p.m, 1)} kg` : `F = ${sz(p.F, 1)} N`]],
  extra(api) {
    const { p } = api;
    api.M = meres(api, { gombnev: null, cim: 'A gyorsulás grafikonja', oszlopok: [['<i>F</i> (N)', m => sz(m.F, 1)], ['<i>m</i> (kg)', m => sz(m.m, 1)], ['<i>t</i> (s)', m => sz(m.t)], ['<i>a</i> (m/s²)', m => sz(m.a)]], rogzit: () => { const t = mert(Math.sqrt(2 / kocsiA(p)), .008); return { F: p.F, m: p.m, t, a: 2 / t / t }; }, x: m => p.mod === 'F' ? m.F : 1 / m.m, y: m => m.a, get xn() { return p.mod === 'F' ? 'F (N)' : '1/m (1/kg)'; }, yn: 'a (m/s²)', origo: true, hatar: () => p.mod === 'F' ? { x0: 0, x1: 1.08, y0: 0, y1: 1.15 / p.m } : { x0: 0, x1: 5.4, y0: 0, y1: 5.6 * p.F }, meredekseg: k => `meredekség: ${sz(k)}`, kerdes: { nev: 'a meredekség', egys: '', igazi: () => p.mod === 'F' ? 1 / p.m : p.F, tures: .04, segit: 'Az első módban 1/<i>m</i>, a másodikban <i>F</i> a meredekség.' } });
    api.gomb('Kocsi elengedése', () => api.megy(true)).className = 'fo'; api.vegen(() => api.M.felvesz());
  },
  uzenet: p => p.naplo?.length ? '' : '<p>A kocsi 1,00 m-es úton gyorsul. Mérj legalább három különböző erővel, majd válts át, és mérj különböző tömegekkel is.</p>',
  keplet: '<i>a</i> = 2<i>s</i>/<i>t</i>², itt <i>s</i> = 1,00 m<br><i>a</i> = <i>F</i>/<i>m</i>',
  feladatok: [['Milyen az a–F grafikon, és mit ad meg a meredeksége?', 'Origón átmenő egyenes. A meredeksége 1/m, 0,5 kg-nál 2,0 1/kg.'], ['Miért az 1/m-et ábrázoljuk a második mérésnél, és nem az m-et?', 'Mert a gyorsulás a tömeggel fordítottan arányos: az a–m grafikon görbe, az a–1/m viszont egyenes.'], ['Miért kell légpárnás sín?', 'Hogy a súrlódás elhanyagolható legyen, különben a gyorsító erő nem az eredő erő volna.']]
};

SZIM['1/mechanika/5/kiserlet/2'] = {
  leiras: 'Lassan emelkedő lejtő, rajta egy hasábbal', arany: .5, elo: true, magatol: false, alap: false,
  valaszt: [{ id: 'k', nev: 'A két felület', def: .4, opciok: [[.4, 'Fa a fán'], [.6, 'Gumi a fán'], [.2, 'Fa a jégen']] }],
  indul(p) { p.f = 0; p.d = 0; p.v = 0; p.u = p.k * p.elt * (1 + .035 * gauss()); p.rogz = 0; }, ujraindit: true,
  allj: p => p.d > .55,
  lep(p, dt) { if (p.d === 0 && Math.tan(p.f * RAD) < p.u) p.f += 7 * dt; else { p.csuszo = p.csuszo || p.f; const a = G * (Math.sin(p.f * RAD) - .75 * p.u * Math.cos(p.f * RAD)); p.v += a * dt; p.d = Math.min(.56, p.d + p.v * dt); } },
  valtozott: (api, id) => { if (id === 'k') { api.all(); api.M?.uj(); } },
  hatar: () => ({ x0: -.12, x1: 1.5, y0: -.06, y1: .72, sima: true, lent: true }),
  rajz(g, p) { const a = p.f * RAD, c = Math.cos(a), s = Math.sin(a); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink'); g.vonal([[0, 0], [1.1 * c, 1.1 * s]], 'ko', { v: 9 }); if (p.f > 3) g.iv(0, 0, 0, p.f, 110, sz(p.f, 1) + '°'); const e = 17 / g.sx, q = .85 - p.d; g.doboz(q * c - e * s, q * s + e * c, 46, 26, p.f, 'arany'); if (p.d) g.ir(g.W / 2, 22, `megcsúszott ${sz(p.f, 1)}°-nál`, { ig: 'center', m: 18, sz: 'voros' }); },
  adatok: p => [['a lejtő szöge', sz(p.f, 1) + '°'], ['mérések száma', (p.naplo || []).length]],
  extra(api) {
    const { p } = api; p.elt = .9 + Math.random() * .2;
    api.M = meres(api, { gombnev: null, cim: 'A megcsúszás szögének tangense', atlag: true, oszlopok: [['mérés', m => m.n + '.'], ['<i>α</i>', m => sz(m.a, 1) + '°'], ['tan <i>α</i>', m => sz(m.t, 3)]], rogzit: p => ({ n: p.naplo.length + 1, a: +p.f.toFixed(1), t: Math.tan(+p.f.toFixed(1) * RAD) }), x: m => m.n, y: m => m.t, xn: 'mérés sorszáma', yn: 'tan α', hatar: p => ({ x0: 0, x1: Math.max(8, p.naplo.length + 1), y0: 0, y1: .85 }), meredekseg: (k, b) => `átlag: ${sz(b, 3)}`, kerdes: { nev: 'μ₀', egys: '', igazi: p => p.k * p.elt, tures: .05, segit: 'A tapadási együttható a megcsúszás szögének tangense, több mérés átlagából.' } });
    api.gomb('Lejtő emelése', () => api.megy(true)).className = 'fo'; api.vegen(() => api.M.felvesz()); api.elejere();
  },
  uzenet: p => p.naplo?.length ? '' : '<p>Emeld a lejtőt, amíg a hasáb megcsúszik. Egyetlen mérés bizonytalan, ezért ismételd meg ötször-hatszor.</p>',
  keplet: 'a megcsúszás határán:<br><i>mg</i> sin <i>α</i> = <i>μ</i><sub>0</sub><i>mg</i> cos <i>α</i><br><i>μ</i><sub>0</sub> = tan <i>α</i>',
  feladatok: [['Miért nem kell megmérni a hasáb tömegét?', 'Mert a nyomóerő és a lejtő menti erő is arányos vele, így kiesik.'], ['Miért gyorsul a hasáb, amint megindult, pedig a lejtőt már nem emeljük?', 'Mert a csúszási súrlódás kisebb, mint a legnagyobb tapadási erő.'], ['Hogyan adnád meg az eredményt hibával?', 'Az átlag és a tőle mért legnagyobb (vagy átlagos) eltérés, például 0,40 ± 0,02.']],
  otthon: '<h2>Csináld meg otthon</h2><p>Tegyél egy érmét egy keményfedeles könyvre, és lassan emeld a könyv egyik szélét. Amikor az érme megcsúszik, mérd meg a szél magasságát és a vízszintes távolságot: a kettő hányadosa a tapadási együttható.</p>'
};
}
