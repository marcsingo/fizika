/* 11. fejezet, a forgómozgás kinematikája. */
{
SZIM['1/mechanika/11/elmelet/1'] = {
  leiras: 'Csúszás nélkül gördülő kerék pontjainak sebessége', arany: .42, kezd: .3, seb: .5, alap: 'Alaphelyzet',
  params: [{ id: 'v', nev: 'A kerék sebessége', jel: 'v', egys: 'm/s', min: .5, max: 3, step: .1, tiz: 1, def: 1.5 }, { id: 'r', nev: 'A kerék sugara', jel: 'R', egys: 'm', min: .3, max: .7, step: .05, tiz: 2, def: .6, szin: 'ink' }],
  valaszt: [{ id: 'm', nev: 'Mit mutassunk?', def: 'o', opciok: [['h', 'Csak haladás'], ['f', 'Csak forgás'], ['o', 'Gördülés']] }], kapcs: [{ id: 'c', nev: 'A kerületi pont pályája', def: true }],
  ido: p => 2.6 * Math.PI * p.r / p.v, hatar: p => ({ x0: -1, x1: 2.6 * Math.PI * p.r + 1, y0: -.25, y1: 1.9, sima: true, lent: true }),
  rajz(g, p, t) {
    const w = p.v / p.r, a = p.m === 'h' ? 0 : w * t, X = p.m === 'f' ? 1.3 * Math.PI * p.r : p.v * t, R = p.r, k = 34 / 1.5; g.teg(g.h.x0, 0, g.h.x1, g.h.y0, 'fold'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink'); g.kor(X, R, R, 'ink', { v: 5, toltes: 'lap' }); for (let i = 0; i < 6; i++) { const f = -a + i * Math.PI / 3; g.vonal([[X, R], [X + R * Math.cos(f), R + R * Math.sin(f)]], 'ko', { v: 1.5 }); }
    if (p.c && p.m === 'o') g.vonal(Array.from({ length: 160 }, (_, i) => { const s = t * i / 159; return [p.v * s - R * Math.sin(w * s), R - R * Math.cos(w * s)]; }), 'arany', { v: 2 });
    for (let i = 0; i < 8; i++) { const f = -a - Math.PI / 2 + i * Math.PI / 4, x = X + R * Math.cos(f), y = R + R * Math.sin(f), vx = (p.m === 'f' ? 0 : p.v) + (p.m === 'h' ? 0 : p.v * Math.sin(f)), vy = p.m === 'h' ? 0 : -p.v * Math.cos(f); g.nyil(x, y, vx * k, vy * k, 'kek'); g.pont(x, y, i ? 'ink' : 'arany', i ? 3 : 6); } g.nyil(X, R, p.m === 'f' ? 0 : p.v * k, 0, 'voros', 'v'); g.pont(X, R, 'voros', 5);
  },
  adatok: (p, t) => { const h = p.r * (1 - Math.cos(p.v / p.r * t)); return [['szögsebesség, <i>ω</i> = <i>v</i>/<i>R</i>', sz(p.v / p.r) + ' 1/s'], ['a legfelső pont sebessége', sz(p.m === 'o' ? 2 * p.v : p.v) + ' m/s', 'kek'], ['az érintkezési pont sebessége', sz(p.m === 'o' ? 0 : p.v) + ' m/s', 'kek'], ['a sárga pont sebessége', sz(p.m === 'o' ? p.v * Math.sqrt(2 * h / p.r) : p.v) + ' m/s', 'arany']]; },
  keplet: '<b>v</b><sub>pont</sub> = <b>v</b><sub>haladás</sub> + <b>v</b><sub>forgás</sub><br>csúszás nélkül: <i>v</i> = <i>Rω</i><br>legfelül 2<i>v</i>, az érintkezésnél 0',
  feladatok: [['Nézd meg külön a haladást és a forgást. Mi lesz a kettő összege a talajnál?', 'A két sebesség ott egyenlő és ellentétes, az összegük nulla.'], ['Mekkora a kerék legfelső pontjának sebessége, ha a kocsi 1,5 m/s-mal halad?', '3,0 m/s.'], ['Miért marad éles a gördülő kerék alja egy fényképen, amikor a teteje elmosódott?', 'Mert az érintkezési pont pillanatnyilag áll, a legfelső pedig kétszer olyan gyors, mint a kocsi.']]
};
}
