/* 10. fejezet, merev testek egyensúlya. */
{
const egyensuly = p => (p.B * 3 + p.P * 1.5) / (p.A + p.B + p.P);
SZIM['1/mechanika/10/peldafeladat/8'] = {
  leiras: 'Két gyerek egy pallón, elmozdítható alátámasztással', arany: .42,
  params: [{ id: 'A', nev: 'A bal oldali gyerek súlya', jel: 'F<sub>1</sub>', egys: 'N', min: 100, max: 500, step: 10, def: 150 }, { id: 'B', nev: 'A jobb oldali gyerek súlya', jel: 'F<sub>2</sub>', egys: 'N', min: 100, max: 500, step: 10, def: 200, szin: 'voros' }, { id: 'P', nev: 'A palló súlya', jel: 'F<sub>p</sub>', egys: 'N', min: 0, max: 400, step: 10, def: 250, szin: 'arany' }, { id: 'd', nev: 'Az alátámasztás helye a bal végtől', jel: 'd', egys: 'm', min: .3, max: 2.7, step: .005, tiz: 3, def: 1.5, szin: 'ink' }],
  hatar: () => ({ x0: -.55, x1: 3.55, y0: -1, y1: 1.5, sima: true }), huz: p => [{ x: p.d, y: -.2, be: x => p.d = hat(Math.round(x * 200) / 200, .3, 2.7) }], valtozott: api => api.beallit('d', api.p.d),
  rajz(g, p) {
    const M = p.A * p.d - p.B * (3 - p.d) - p.P * (1.5 - p.d), a = Math.abs(M) < 3 ? 0 : hat(M / 60, -1, 1) * 9 + Math.sign(M) * 2, c = Math.cos(a * RAD), s = Math.sin(a * RAD), H = x => [p.d + (x - p.d) * c, (x - p.d) * s], k = .16; g.vonal([[g.h.x0, -.42], [g.h.x1, -.42]], 'ink'); g.folt([[p.d, -.03], [p.d - .2, -.42], [p.d + .2, -.42]], 'ko');
    const m = H(1.5); g.doboz(m[0], m[1], 3 * g.sx, 11, a, 'arany');
    for (const [x, F, sn, n] of [[0, p.A, 'kek', 'F₁'], [3, p.B, 'voros', 'F₂']]) { const q = H(x), r = 9 + Math.sqrt(F) * .5, e = 6 / g.sy; g.kor(q[0], q[1] + e + 2.9 * r / g.sy, r / g.sx, sn, { toltes: sn }); g.doboz(q[0], q[1] + e + r / g.sy, r * 1.7, 2 * r, 0, sn, { sarok: 7 }); g.nyil(q[0], q[1], 0, -F * k, sn, n); }
    g.nyil(m[0], m[1], 0, -p.P * k, 'arany', 'F_p'); g.nyil(p.d, 0, 0, (p.A + p.B + p.P) * k * .75, 'zold', 'F'); g.meret(p.d, -.62, 0, -.62, '');  g.cimke(p.d / 2, -.5, `d = ${sz(p.d)} m`, { ig: 'center' });
  },
  adatok: p => { const b = p.A * p.d, j = p.B * (3 - p.d), q = p.P * (1.5 - p.d); return [['balra forgat', sz(b + Math.max(0, -q), 0) + ' N·m', 'kek'], ['jobbra forgat', sz(j + Math.max(0, q), 0) + ' N·m', 'voros'], ['az alátámasztás ereje', sz(p.A + p.B + p.P, 0) + ' N', 'zold']]; },
  uzenet: p => { const d = egyensuly(p); return Math.abs(d - p.d) < .006 ? '<p><b>Egyensúly!</b> A két irányba forgató nyomatékok összege egyenlő.</p>' : `<p>A palló ${d > p.d ? 'jobbra' : 'balra'} billen. Húzd az alátámasztást a megfelelő helyre.</p>`; },
  keplet: `<i>F</i><sub>1</sub><i>d</i> = <i>F<sub>p</sub></i>(1,5 m − <i>d</i>) + <i>F</i><sub>2</sub>(3 m − <i>d</i>)<br><i>F</i> = <i>F</i><sub>1</sub> + <i>F<sub>p</sub></i> + <i>F</i><sub>2</sub>`,
  feladatok: [['Hol kell alátámasztani a pallót a példa adataival?', 'A bal végtől 1,625 m-re, tehát a közepétől egy kicsit a nehezebb gyerek felé.'], ['Állítsd a palló súlyát nullára. Miért változik meg az egyensúlyi hely?', 'Mert a palló súlya is forgat, ha nem a közepén támasztjuk alá. Nélküle d = 600/350 ≈ 1,71 m.'], ['Miért érdemes a forgáspontot az alátámasztáshoz felvenni?', 'Mert ott hat az ismeretlen F erő, így annak nincs forgatónyomatéka.']]
};

SZIM['1/mechanika/10/peldafeladat/10'] = {
  leiras: 'Sima falnak támasztott létra, rajta egy ember', arany: .72,
  params: [{ id: 's', nev: 'Meddig mászott fel (a létra hosszának arányában)', jel: '', egys: '%', min: 0, max: 100, step: 1, def: 60, szin: 'ink' }, { id: 'f', nev: 'A létra szöge a talajjal', jel: 'θ', egys: '°', min: 35, max: 80, step: 1, def: 60, szin: 'ink' }, { id: 'u', nev: 'Tapadási együttható', jel: 'μ<sub>0</sub>', egys: '', min: .1, max: 1, step: .05, tiz: 2, def: .5, szin: 'arany' }],
  hatar: () => ({ x0: -4.4, x1: 1.6, y0: -1.05, y1: 4.5, sima: true }),
  rajz(g, p) {
    const f = p.f * RAD, L = 4.2, B = L * Math.cos(f), H = L * Math.sin(f), q = p.s / 100, kell = q / Math.tan(f), cs = kell > p.u + 1e-9, x = -B + B * q, y = H * q, k = 62; fal(g, 0, 4.5, 0, 0); fal(g, 1.4, 0, -4.3, 0); g.teg(0, 0, 0, 0, 'ko');
    for (const e of [-.06, .06]) g.vonal([[-B + e * Math.sin(f), e * -Math.cos(f)], [e * Math.sin(f), H - e * Math.cos(f)]], cs ? 'voros' : 'arany', { v: 3 }); for (let i = 1; i < 12; i++) { const u = i / 12; g.vonal([[-B + B * u - .06 * Math.sin(f), H * u + .06 * Math.cos(f)], [-B + B * u + .06 * Math.sin(f), H * u - .06 * Math.cos(f)]], cs ? 'voros' : 'arany', { v: 2 }); }
    g.iv(-B, 0, 0, p.f, 40, p.f + '°'); g.pont(x, y, 'ink', 10); g.nyil(x, y, 0, -k, 'voros', 'mg'); g.nyil(-B, 0, 0, k, 'zold', 'F_y'); g.nyil(-B, 0, k * kell, 0, 'kek', 'F_x'); g.nyil(0, H, -k * kell, 0, 'kek', 'N'); if (cs) g.ir(g.W * .25, 26, 'megcsúszik!', { sz: 'voros', m: 20, ig: 'center' });
  },
  adatok: p => { const c = 1 / Math.tan(p.f * RAD); return [['szükséges tapadás, <i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>', sz(p.s / 100 * c), 'kek'], ['a tapadási együttható', sz(p.u), 'arany'], ['legfeljebb eddig mászhat', p.u / c >= 1 ? 'a tetejéig' : sz(100 * p.u / c, 1) + '%'], ['ennek magassága', sz(Math.min(1, p.u / c) * Math.sin(p.f * RAD), 3) + ' ℓ']]; },
  uzenet: p => p.u * Math.tan(p.f * RAD) >= 1 ? '<p>Ilyen meredek létrán az ember a tetejéig biztonságosan felmehet.</p>' : '',
  keplet: `vízszintesen: ${v_('F<sub>x</sub>')} = ${v_('N')}<br>függőlegesen: <i>F<sub>y</sub></i> = ${f_('mg')}<br>nyomatékok a létra lábára: <i>N</i>ℓ sin <i>θ</i> = <i>mg</i> · <i>s</i> · cos <i>θ</i><br>nem csúszik, ha ${v_('F<sub>x</sub>')} ≤ <i>μ</i><sub>0</sub><i>F<sub>y</sub></i>`,
  feladatok: [['Meddig mászhat az ember a példa létráján?', 'A létra hosszának 86,6%-áig, vagyis 0,75ℓ magasságig.'], ['Hogyan függ az eredmény az ember tömegétől?', 'Sehogy, mert minden erő arányos a súlyával.'], ['Miért veszélyes a lapos szögben támasztott létra?', 'Mert ugyanakkora magasságban nagyobb vízszintes erő kell, hogy ne csússzon ki. 45°-nál a tetejéhez már μ₀ = 1 kellene.']]
};

SZIM['1/mechanika/10/elmelet/1'] = {
  leiras: 'Tengely körül forgatható rúd, a végén állítható irányú erő és az erőkar', arany: .6, alap: 'Alaphelyzet',
  params: [{ id: 'F', nev: 'Erő', jel: 'F', egys: 'N', min: 5, max: 50, step: 1, def: 30, szin: 'voros' }, { id: 'r', nev: 'A támadáspont távolsága', jel: 'r', egys: 'm', min: .1, max: 1, step: .05, tiz: 2, def: .8, szin: 'ink' }, { id: 'f', nev: 'Az erő és a rúd szöge', jel: 'φ', egys: '°', min: 0, max: 180, step: 1, def: 50, szin: 'voros' }],
  hatar: () => ({ x0: -.65, x1: 1.75, y0: -.6, y1: 1, sima: true }),
  huz: p => [{ x: p.r + Math.cos(p.f * RAD) * p.F * .017, y: Math.sin(p.f * RAD) * p.F * .017, be: (x, y) => { p.f = Math.round(Math.atan2(Math.max(0, y), x - p.r) / RAD); p.F = hat(Math.round(Math.hypot(x - p.r, y) / .017), 5, 50); } }],
  valtozott: api => { api.beallit('f', api.p.f); api.beallit('F', api.p.F); },
  rajz(g, p) {
    const c = Math.cos(p.f * RAD), s = Math.sin(p.f * RAD), k = p.r * s, X = p.r * s * s, Y = -p.r * s * c; g.vonal([[0, 0], [1.05, 0]], 'ko', { v: 11 }); g.pont(0, 0, 'bg', 7); g.pont(0, 0, 'ink', 7, { ures: true });
    g.vonal([[p.r - c * 2.4, -s * 2.4], [p.r + c * 2, s * 2]], 'halk', { sr: [6, 5], v: 1.3 }); if (k > .03) { g.vonal([[0, 0], [X, Y]], 'kek', { v: 3.5 }); g.cimke(X / 2, Y / 2, 'k', { dx: -s * 0 - 12, dy: c > 0 ? -12 : 12, dolt: true, sz: 'kek', m: 19 }); const e = 11 / g.sx, a = [-X / k * e, -Y / k * e], b = [c * e, s * e]; g.vonal([[X + a[0], Y + a[1]], [X + a[0] + b[0], Y + a[1] + b[1]], [X + b[0], Y + b[1]]], 'kek', { v: 1.3 }); }
    g.vek(p.r, 0, c * p.F * .017, s * p.F * .017, 'voros', 'F'); g.pont(p.r, 0, 'ink', 5); g.iv(p.r, 0, 0, p.f, 30, 'φ'); if (s > .01) g.kor(0, 0, .2, 'zold', { a0: 20, a1: 20 + 250 * Math.min(1, p.F * k / 50) + 10, v: 4 });
  },
  adatok: p => { const s = Math.sin(p.f * RAD); return [['erőkar, <i>k</i> = <i>r</i> sin <i>φ</i>', sz(p.r * s, 3) + ' m', 'kek'], ['forgatónyomaték, <i>M</i> = <i>F</i> · <i>k</i>', sz(p.F * p.r * s, 1) + ' N·m', 'zold'], ['a rúdra merőleges erőösszetevő', sz(p.F * s, 1) + ' N', 'voros']]; },
  uzenet: () => '<p>Húzd a nyíl végét. A szaggatott vonal az erő hatásvonala.</p>',
  keplet: `erőkar: ${v_('k')} = <i>r</i> sin <i>φ</i>, a tengely és a hatásvonal távolsága<br><i>M</i> = ${f_('F')} · ${v_('k')}`,
  feladatok: [['Melyik szögnél forgat az erő a legjobban, és mikor egyáltalán nem?', '90°-nál a legjobban. 0°-nál és 180°-nál nem forgat, mert a hatásvonala átmegy a tengelyen.'], ['30°-nál hányad része a nyomaték a 90°-osnak?', 'A fele, mert sin 30° = 0,5.'], ['Miért könnyebb hosszú kulccsal meglazítani egy csavart?', 'Mert ugyanakkora erő hosszabb karon nagyobb nyomatékot ad.']]
};

const LEMEZ = { a: { P: [[-1.6, -.6], [-1.1, .9], [.1, 1.2], [.5, .3], [1.7, .5], [1.4, -.9], [.2, -1.1]], L: [[-1, .72], [.12, 1.02], [1.5, .38], [1.25, -.74]] }, b: { P: [[-1.5, 1.3], [-.7, 1.3], [-.7, -.4], [1.6, -.4], [1.6, -1.2], [-1.5, -1.2]], L: [[-1.32, 1.12], [-.86, 1.12], [1.44, -.56], [-1.32, -1.03]] } };
const sulyp = P => { let A = 0, x = 0, y = 0; P.forEach(([a, b], i) => { const [c, d] = P[(i + 1) % P.length], k = a * d - c * b; A += k; x += (a + c) * k; y += (b + d) * k; }); return [x / 3 / A, y / 3 / A]; };
SZIM['1/mechanika/10/kiserlet/1'] = {
  leiras: 'Felfüggesztett szabálytalan lemez függőónnal', arany: .78, elo: true, idoNelkul: true, alap: false,
  valaszt: [{ id: 'l', nev: 'A lemez alakja', def: 'a', opciok: [['a', 'Szabálytalan'], ['b', 'L alakú']] }, { id: 'i', nev: 'Felfüggesztés helye', def: 0, opciok: [[0, 'A'], [1, 'B'], [2, 'C'], [3, 'D']] }], ujraindit: ['i', 'l'],
  indul(p) { p.von ??= []; const D = LEMEZ[p.l], S = sulyp(D.P), Q = D.L[p.i], v = [S[0] - Q[0], S[1] - Q[1]]; p.cel = -Math.PI / 2 - Math.atan2(v[1], v[0]); p.L = Math.hypot(...v); p.a = p.cel + .9; p.w = 0; },
  lep(p, dt) { for (let i = 0; i < 20; i++) { p.w += (-9 * Math.sin(p.a - p.cel) - 1.5 * p.w) * dt / 20; p.a += p.w * dt / 20; } },
  valtozott: (api, id) => { if (id === 'l') { api.p.von = []; } }, hatar: () => ({ x0: -3, x1: 3, y0: -3.7, y1: .5, sima: true }),
  rajz(g, p) { const D = LEMEZ[p.l], Q = D.L[p.i], c = Math.cos(p.a), s = Math.sin(p.a), F = ([x, y]) => [(x - Q[0]) * c - (y - Q[1]) * s, (x - Q[0]) * s + (y - Q[1]) * c]; g.folt(D.P.map(F), 'arany', .45); g.vonal([...D.P, D.P[0], D.P[1]].map(F), 'ink'); for (const v of p.von) if (v.l === p.l) g.vonal([F(v.a), F(v.b)], 'kek', { v: 2 }); D.L.forEach((q, i) => { g.pont(...F(q), 'ink', 5, { ures: true }); g.cimke(...F(q), 'ABCD'[i], { dx: 9, dy: 9 }); }); if (new Set(p.von.map(v => v.i)).size >= 2) g.pont(...F(sulyp(D.P)), 'voros', 6); g.vonal([[0, .4], [0, 0]], 'ink'); fal(g, -.5, .4, .5, .4); g.vonal([[0, 0], [0, -3.3]], 'voros', { v: 1.5 }); g.folt([[-.07, -3.3], [.07, -3.3], [0, -3.55]], 'voros'); },
  adatok: p => [['berajzolt egyenesek', new Set(p.von.map(v => v.i)).size], ['a lengés kitérése', sz(Math.abs(p.a - p.cel) / RAD, 0) + '°']],
  extra(api) { const { p } = api; api.gomb('Függőleges berajzolása', () => { if (Math.abs(p.a - p.cel) > .02 || Math.abs(p.w) > .05) { p.korai = 1; api.ujra(); return; } p.korai = 0; const S = sulyp(LEMEZ[p.l].P), Q = LEMEZ[p.l].L[p.i], v = [S[0] - Q[0], S[1] - Q[1]], h = Math.hypot(...v); p.von = p.von.filter(q => q.i !== p.i).concat({ l: p.l, i: p.i, a: Q, b: [Q[0] + v[0] / h * 2.6, Q[1] + v[1] / h * 2.6] }); api.ujra(); }).className = 'fo'; api.gomb('Vonalak törlése', () => { p.von = []; api.ujra(); }); },
  uzenet: p => { const n = new Set(p.von.map(v => v.i)).size; return p.korai ? '<p>Várd meg, amíg a lemez megnyugszik.</p>' : n >= 3 ? '<p><b>Mindegyik egyenes ugyanabban a pontban metszi egymást:</b> ez a súlypont. Az L alakú lemeznél a lemezen kívülre is eshet.</p>' : n === 2 ? '<p>Két egyenes metszéspontja már kijelöli a súlypontot. Ellenőrizd egy harmadik felfüggesztéssel.</p>' : '<p>Ha a lemez megnyugodott, rajzold be a függőón vonalát, majd függeszd fel máshol.</p>'; },
  keplet: 'nyugalomban a súly hatásvonala átmegy a felfüggesztési ponton<br>ezért a súlypont a felfüggesztés alatti függőlegesen van',
  feladatok: [['Miért lendül mindig ugyanabba a helyzetbe a lemez?', 'Mert ha a súlypont nincs a felfüggesztés alatt, a súlynak forgatónyomatéka van, és visszafordítja.'], ['Hány felfüggesztés kell a súlypont megtalálásához?', 'Kettő elég, a harmadik az ellenőrzés.'], ['Lehet-e a súlypont a testen kívül?', 'Igen, például az L alakú lemeznél vagy egy gyűrűnél.']],
  otthon: '<h2>Csináld meg otthon</h2><p>Vágj ki kartonból egy szabálytalan alakot, szúrd át a szélén gombostűvel, és akassz a tűre egy cérnára kötött csavart. Rajzold be a cérna vonalát, majd ismételd meg két másik pontból. A metszéspontnál alátámasztva a lap egyensúlyban marad a ceruzád hegyén.</p>'
};
}
