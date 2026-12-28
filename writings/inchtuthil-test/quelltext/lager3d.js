// Holzmodell des Legionslagers Inchtuthil. Lage und Grundrisse aus plan.json (siehe plan.py),
// Höhen und Dächer sind Ergänzung. Einheit: Meter, x = Plan rechts, z = Plan unten.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
let saat = 7; const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647;

// ---------- Baukasten: sammelt Flächen, jede mit einem Holzton ----------
class Bau {
  constructor() { this.p = []; this.n = []; this.c = []; this.ton = 1; }
  neu(streu = .07) { this.ton = 1 - streu / 2 + zufall() * streu; return this; }
  dreieck(a, b, c) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z); if (l < 1e-9) return;
    x /= l; y /= l; z /= l; this.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { this.n.push(x, y, z); this.c.push(this.ton, this.ton, this.ton); }
  }
  viereck(a, b, c, d) { this.dreieck(a, b, c); this.dreieck(a, c, d); }
  kiste(x1, y1, z1, x2, y2, z2) {
    const e = [[x1, y1, z1], [x2, y1, z1], [x2, y1, z2], [x1, y1, z2], [x1, y2, z1], [x2, y2, z1], [x2, y2, z2], [x1, y2, z2]];
    this.viereck(e[7], e[6], e[5], e[4]); this.viereck(e[3], e[2], e[6], e[7]); this.viereck(e[1], e[0], e[4], e[5]); this.viereck(e[0], e[3], e[7], e[4]); this.viereck(e[2], e[1], e[5], e[6]);
  }
  pfosten(x, z, h, d = .32, y = 0) { this.kiste(x - d / 2, y, z - d / 2, x + d / 2, y + h, z + d / 2); }
  // Prisma über beliebigem Umriss mit Löchern
  prisma(ringe, y1, y2) {
    const r = ringe.map(g => g.map(q => new THREE.Vector2(q[0], q[1])));
    if (THREE.ShapeUtils.isClockWise(r[0])) r[0].reverse(); for (let i = 1; i < r.length; i++) if (!THREE.ShapeUtils.isClockWise(r[i])) r[i].reverse();
    const alle = r.flat(); for (const f of THREE.ShapeUtils.triangulateShape(r[0], r.slice(1))) this.dreieck(...[f[0], f[2], f[1]].map(i => [alle[i].x, y2, alle[i].y]));
    for (const g of r) for (let i = 0; i < g.length; i++) { const a = g[i], b = g[(i + 1) % g.length]; this.viereck([a.x, y1, a.y], [a.x, y2, a.y], [b.x, y2, b.y], [b.x, y1, b.y]); }
  }
  // Satteldach über Kasten k. ri = Firstrichtung; t1/t2 Traufhöhen (kleine/große Seite); f = Firsthöhe; m = Lage des Firsts 0..1
  sattel(k, ri, t1, t2, f, m = .5, ue = .45, uf = .3) {
    const Q = ri === 'x' ? (l, y, q) => [l, y, q] : (l, y, q) => [q, y, l], s = ri === 'x';
    let [l1, l2, q1, q2] = s ? [k[0], k[2], k[1], k[3]] : [k[1], k[3], k[0], k[2]]; const qm = q1 + (q2 - q1) * m;
    const F = (a, b, c, d) => s ? this.viereck(a, b, c, d) : this.viereck(d, c, b, a), T = (a, b, c) => s ? this.dreieck(a, b, c) : this.dreieck(c, b, a);
    const a1 = (f - t1) / (qm - q1), a2 = (f - t2) / (q2 - qm), o1 = q1 - ue, o2 = q2 + ue, h1 = t1 - a1 * ue, h2 = t2 - a2 * ue, e1 = l1 - uf, e2 = l2 + uf, d = .22;
    F(Q(e1, h1, o1), Q(e1, f, qm), Q(e2, f, qm), Q(e2, h1, o1)); F(Q(e2, h2, o2), Q(e2, f, qm), Q(e1, f, qm), Q(e1, h2, o2));
    F(Q(e2, h1 - d, o1), Q(e1, h1 - d, o1), Q(e1, h1, o1), Q(e2, h1, o1)); F(Q(e1, h2 - d, o2), Q(e2, h2 - d, o2), Q(e2, h2, o2), Q(e1, h2, o2));
    for (const [e, i] of [[e1, l1], [e2, l2]]) { const v = e === e1;
      const S = (a, b, c, g) => v ? F(a, b, c, g) : F(g, c, b, a);
      S(Q(e, h1 - d, o1), Q(e, f - d, qm), Q(e, f, qm), Q(e, h1, o1)); S(Q(e, f - d, qm), Q(e, h2 - d, o2), Q(e, h2, o2), Q(e, f, qm));
      const lo = Math.min(t1, t2); const g = [Q(i, lo, q1), Q(i, lo, q2), Q(i, t2, q2), Q(i, f, qm), Q(i, t1, q1)];
      for (let j = 1; j < 4; j++) v ? T(g[0], g[j], g[j + 1]) : T(g[0], g[j + 1], g[j]); }
  }
  // umlaufendes Dach zwischen Außenkasten a und Innenkasten b
  ring(a, b, ta, tb, f, ue = .4) {
    const A = [a[0] - ue, a[1] - ue, a[2] + ue, a[3] + ue], B = [b[0] + ue, b[1] + ue, b[2] - ue, b[3] - ue], M = a.map((x, i) => (x + b[i]) / 2);
    const E = k => [[k[0], k[1]], [k[2], k[1]], [k[2], k[3]], [k[0], k[3]]], ea = E(A), eb = E(B), em = E(M), d = .22;
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, P = (e, y, q) => [e[q][0], y, e[q][1]];
      this.viereck(P(ea, ta, i), P(em, f, i), P(em, f, j), P(ea, ta, j)); this.viereck(P(em, f, i), P(eb, tb, i), P(eb, tb, j), P(em, f, j));
      this.viereck(P(ea, ta - d, i), P(ea, ta, i), P(ea, ta, j), P(ea, ta - d, j)); this.viereck(P(eb, tb, i), P(eb, tb - d, i), P(eb, tb - d, j), P(eb, tb, j)); }
  }
  netz(mat) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; return m;
  }
}

export function start(ziel, plan, { melde = () => {}, waehle = () => {}, zeigeName = () => {} } = {}) {
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NeutralToneMapping; ziel.prepend(renderer.domElement);
  const szene = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(24, 1, 20, 6000);
  const T = {}; // Teile: art + Stufe -> Bau
  const teil = (art, s) => (T[art + s] ??= Object.assign(new Bau(), { art, s }));
  const pick = [];
  const merke = (id, k, h, y = 0) => pick.push({ id, k, h, b: new THREE.Box3(V(k[0], y, k[1]), V(k[2], h, k[3])) });
  const mx = x => (x - 526) / 1.7125, mz = y => (y - 634) / 1.7125;
  const boden = (k, s, h = .12) => teil('boden', s).neu(.05).kiste(k[0], 0, k[1], k[2], h, k[3]);

  // ---------- Kasernen ----------
  const D = .3, WH = 2.7;
  for (const b of plan.baracken) {
    const s = 2, w = teil('wand', s).neu(), p = teil('pfosten', s), k = b.k, x = b.ri === 'x', [l1, l2, q1, q2] = x ? [k[0], k[2], k[1], k[3]] : [k[1], k[3], k[0], k[2]];
    const kiste = (a, c, d, e, h = WH) => x ? w.kiste(a, .1, d, c, h, e) : w.kiste(d, .1, a, e, h, c), v = b.v || -1;
    boden(k, s); kiste(l1, l2, q1, q1 + D); kiste(l1, l2, q2 - D, q2);
    if (!b.eins) { const t = v > 0 ? q2 - 2.9 : q1 + 2.9; kiste(l1, l2, t - D / 2, t + D / 2); }
    for (let i = 0; i <= b.n; i++) { const a = l1 + D / 2 + (l2 - l1 - D) * i / b.n; kiste(a - D / 2, a + D / 2, q1, q2); }
    let e = [...k];
    if (b.v) { const q = b.v > 0 ? q2 + 2.6 : q1 - 2.6, n = Math.round((l2 - l1) / 1.85); p.neu(); for (let i = 0; i <= n; i++) { const a = l1 + .2 + (l2 - l1 - .4) * i / n; x ? p.pfosten(a, q, 2.2, .24) : p.pfosten(q, a, 2.2, .24); }
      if (x) b.v > 0 ? e[3] = q : e[1] = q; else b.v > 0 ? e[2] = q : e[0] = q; }
    const br = x ? e[3] - e[1] : e[2] - e[0], m = !b.v ? .5 : b.v > 0 ? 4.1 / br : 1 - 4.1 / br;
    teil('dach', s).neu().sattel(e, b.ri, b.v < 0 ? 2.25 : 2.75, b.v > 0 ? 2.25 : 2.75, 4.5, m, .3, .1); merke(b.g, e, 4.5);
  }
  for (const b of plan.koepfe) {
    const s = b.plan ? 1 : 2, k = b.k; boden(k, s);
    if (!b.plan) { const w = teil('wand', s).neu(); w.kiste(k[0], .1, k[1], k[2], 2.9, k[1] + D); w.kiste(k[0], .1, k[3] - D, k[2], 2.9, k[3]); w.kiste(k[0], .1, k[1], k[0] + D, 2.9, k[3]); w.kiste(k[2] - D, .1, k[1], k[2], 2.9, k[3]); }
    teil('dach', s).neu().sattel(k, b.ri, 2.95, 2.95, 5.1, .5, .3, .15); merke(b.g === 'k1x' ? 'k1x' : 'kopf', k, 5.1);
  }
  // ---------- Tabernae ----------
  for (const t of plan.tabernae) {
    const s = 2, w = teil('wand', s).neu(), k = t.k, x = t.s === 'n' || t.s === 's', plus = t.s === 's' || t.s === 'o', [l1, l2, q1, q2] = x ? [k[0], k[2], k[1], k[3]] : [k[1], k[3], k[0], k[2]];
    const kiste = (a, c, d, e, h = 3) => x ? w.kiste(a, .1, d, c, h, e) : w.kiste(d, .1, a, e, h, c); boden(k, s);
    plus ? kiste(l1, l2, q1, q1 + D) : kiste(l1, l2, q2 - D, q2);
    const f = plus ? q2 - D : q1;
    for (let i = 0; i <= t.n; i++) { const a = l1 + D / 2 + (l2 - l1 - D) * i / t.n; kiste(a - D / 2, a + D / 2, q1, q2); kiste(Math.max(l1, a - .9), Math.min(l2, a + .9), f, f + D); }
    let e = [...k];
    if (t.p) { const q = plus ? q2 + 4 : q1 - 4, n = Math.max(2, Math.round((l2 - l1) / 2.45)), p = teil('pfosten', s).neu(); for (let i = 0; i <= n; i++) { const a = l1 + .2 + (l2 - l1 - .4) * i / n; x ? p.pfosten(a, q, 2.5, .28) : p.pfosten(q, a, 2.5, .28); }
      e[x ? (plus ? 3 : 1) : (plus ? 2 : 0)] = q; }
    const br = x ? e[3] - e[1] : e[2] - e[0], h = (x ? k[3] - k[1] : k[2] - k[0]) / 2, m = !t.p ? .5 : plus ? h / br : 1 - h / br;
    teil('dach', s).neu().sattel(e, x ? 'x' : 'z', !plus && t.p ? 2.55 : 3.1, plus && t.p ? 2.55 : 3.1, 5.2, m, .3, .1); merke(t.g, e, 5.2);
  }
  for (const r of plan.reste) { const w = teil('wand', 2).neu(); for (let i = 1; i < r.p.length; i++) { const [a, b] = [r.p[i - 1], r.p[i]]; w.kiste(Math.min(a[0], b[0]) - .2, 0, Math.min(a[1], b[1]) - .2, Math.max(a[0], b[0]) + .2, .8, Math.max(a[1], b[1]) + .2); }
    const X = r.p.map(q => q[0]), Z = r.p.map(q => q[1]); merke('rest', [Math.min(...X) - 1.5, Math.min(...Z) - 1.5, Math.max(...X) + 1.5, Math.max(...Z) + 1.5], 1); }
  // ---------- Speicher: 29 Pfostenreihen unter gehobenem Boden, ohne Dach sichtbar ----------
  for (const b of plan.speicher) {
    const s = b.nr === 'II' ? 1 : 2, k = b.k, x = b.ri === 'x', [l1, l2, q1, q2] = x ? [k[0], k[2], k[1], k[3]] : [k[1], k[3], k[0], k[2]], w = teil('wand', s).neu(), o = teil('oben', s).neu(), p = teil('pfosten', s).neu(); boden(k, s, .08);
    const K = (B, a, c, d, e, y1, y2) => x ? B.kiste(a, y1, d, c, y2, e) : B.kiste(d, y1, a, e, y2, c);
    for (let i = 0; i < 29; i++) { const a = l1 + 1 + (l2 - l1 - 2) * i / 28; K(w, a - .2, a + .2, q1 + .5, q2 - .5, 0, .9); }
    K(o, l1, l2, q1, q1 + .4, .9, 4.4); K(o, l1, l2, q2 - .4, q2, .9, 4.4); K(o, l1, l1 + .4, q1, q2, .9, 4.4); K(o, l2 - .4, l2, q1, q2, .9, 4.4); K(o, l1, l2, q1, q2, .8, 1);
    for (const e of [l1 - 2.3, l2 + 2.3]) for (const q of [q1 + 1.6, q2 - 1.6]) x ? p.pfosten(e, q, 4.4, .45) : p.pfosten(q, e, 4.4, .45);
    const e = x ? [k[0] - 2.4, k[1], k[2] + 2.4, k[3]] : [k[0], k[1] - 2.4, k[2], k[3] + 2.4]; teil('dach', s).neu().sattel(e, b.ri, 4.5, 4.5, 7.6, .5, .9, .4); merke('speicher:' + b.nr, e, 7.6);
  }
  // ---------- Bauten mit eigenem Grundriss ----------
  const G = plan.grundrisse, waende = (n, h, s = 1, hp = h) => { const w = teil('wand', s).neu(), p = teil('pfosten', s).neu(); for (const r of G[n].w) { const X = r[0].map(q => q[0]), Z = r[0].map(q => q[1]), kl = Math.max(...X) - Math.min(...X) < 1.3 && Math.max(...Z) - Math.min(...Z) < 1.3; kl ? p.prisma(r, .05, hp) : w.prisma(r, .05, h); } };
  // Abbildung Skizze -> Meter: Außenmaße der Skizze auf den Kasten
  const karte = (k, u1, v1, u2, v2, dreh) => (a, b, c, d) => { const X = u => k[0] + (u - u1) / (u2 - u1) * (k[2] - k[0]), Y = v => k[1] + (v - v1) / (v2 - v1) * (k[3] - k[1]);
    if (!dreh) return [X(a), Y(b), X(c), Y(d)]; const P = v => k[0] + (v - v1) / (v2 - v1) * (k[2] - k[0]), R = u => k[3] - (u - u1) / (u2 - u1) * (k[3] - k[1]); return [P(b), R(c), P(d), R(a)]; };
  { // Principia
    const k = G.principia.k, f = karte(k, 170, 206, 828, 935), d = teil('dach', 1); boden(f(170, 206, 828, 920), 1); waende('principia', 3.1, 1, 3.1);
    d.neu(); d.sattel(f(170, 206, 828, 365), 'x', 3.3, 3.3, 5.6); d.neu(); d.sattel(f(170, 365, 828, 520), 'x', 6, 6, 8.6); const e = f(170, 365, 828, 520), o = teil('oben', 1); o.neu();
    o.kiste(e[0], 3.1, e[1], e[2], 6, e[1] + .4); o.kiste(e[0], 3.1, e[3] - .4, e[2], 6, e[3]); o.kiste(e[0], 3.1, e[1], e[0] + .4, 6, e[3]); o.kiste(e[2] - .4, 3.1, e[1], e[2], 6, e[3]);
    const a = f(428, 200, 572, 372); o.kiste(a[0], 3.1, a[1], a[2], 5.4, a[3]); d.neu(); d.sattel(a, 'z', 5.4, 5.4, 7.6, .5, .3, .2);
    d.neu(); d.ring(f(170, 522, 828, 935), f(300, 580, 712, 805), 3.05, 3.05, 4.9); merke('principia', k, 8.6);
  }
  { // Fabrica
    const k = G.fabrica.k, f = karte(k, 113, 377, 1600, 1767, 1), d = teil('dach', 1), p = teil('pfosten', 1).neu(); boden(k, 1); waende('fabrica', 3.6, 1, 4);
    d.neu(); d.ring(f(113, 377, 1600, 1500), f(455, 716, 1250, 1430), 4, 3.7, 7); d.neu(); const v = f(113, 1500, 1600, 1767), po = f(113, 1767, 1600, 1868); d.sattel([v[0], v[1], po[2], v[3]], 'z', 4, 2.9, 6.4, (v[2] - v[0]) / 2 / (po[2] - v[0]), .3, .3);
    for (const u of [142, 210, 288, 356, 432, 511, 587, 666, 742, 811, 905, 977, 1053, 1133, 1208, 1284, 1363, 1441, 1516, 1595]) { const q = f(u, 1855, u, 1855); p.pfosten(q[0], q[1], 2.8, .34); }
    const g = teil('grube', 1).neu(0); for (const q of [[212, 1562, 319, 1658], [279, 1056, 331, 1148], [380, 668, 420, 714]]) { const e = f(...q); g.kiste(e[0], .1, e[1], e[2], .2, e[3]); }
    const h = f(449, 1645, 540, 1714); teil('hort', 1).neu(0).kiste(h[0], .1, h[1], h[2], .3, h[3]); merke('hort', [h[0] - .6, h[1] - .6, h[2] + .6, h[3] + .6], .5); merke('fabrica', [k[0], k[1], po[2], k[3]], 7);
  }
  { // Hospital: zwei Kammerringe, dazwischen der höhere Korridor
    const k = G.hospital.k, f = karte(k, 97, 52, 613, 881, 1), d = teil('dach', 1), o = teil('oben', 1).neu(); boden(k, 1); waende('hospital', 2.9);
    const a = f(97, 52, 613, 881), b = f(156, 112, 558, 826), c = f(220, 170, 504, 768), e = f(268, 178, 450, 705);
    d.neu(); d.ring(a, b, 3, 3, 4.7, .3); d.neu(); d.ring(b, c, 4.5, 4.5, 6.3, .35); d.neu(); d.ring(c, e, 3, 3, 4.5, .3);
    for (const q of [b, c]) for (const [x1, z1, x2, z2] of [[q[0], q[1], q[2], q[1] + .35], [q[0], q[3] - .35, q[2], q[3]], [q[0], q[1], q[0] + .35, q[3]], [q[2] - .35, q[1], q[2], q[3]]]) o.kiste(x1, 2.9, z1, x2, 4.4, z2);
    merke('hospital', k, 6.3);
  }
  const haus = (n, id, hof, wohn, rest, h = 3, s = 1) => { const k = G[n].k; boden(k, s); waende(n, h - .1, s, 2.6); const d = teil('dach', s); d.neu(); d.ring(wohn, hof, h, 2.7, h + 1.9, .3); for (const r of rest) { d.neu(); d.sattel(r, 'z', h, h, h + (r[2] - r[0]) * .19, .5, .3, .25); } merke(id, k, h + 2); };
  { let k = G.haus1.k, f = karte(k, 120, 125, 555, 435); haus('haus1', 'haus1', f(203, 234, 364, 347), f(120, 125, 383, 435), [f(383, 125, 470, 435), f(470, 125, 555, 435)]);
    k = G.haus4.k; f = karte(k, 890, 775, 1325, 1083); haus('haus4', 'haus4', f(973, 883, 1134, 998), f(890, 775, 1152, 1083), [f(1152, 775, 1238, 1083), f(1238, 775, 1325, 1083)]);
    k = G.haus2.k; f = karte(k, 918, 116, 1366, 436); haus('haus2', 'haus2', f(925, 242, 1038, 356), f(918, 116, 1068, 436), [f(1068, 116, 1164, 436)]); teil('dach', 1).neu().ring(f(1166, 116, 1366, 436), f(1202, 216, 1332, 288), 3, 3, 4.9, .3);
    const w = f(1217, 232, 1250, 271); teil('wasser', 1).neu(0).kiste(w[0], .1, w[1], w[2], .2, w[3]);
    k = G.haus3.k; f = karte(k, 118, 845, 553, 1082); haus('haus3', 'haus3', f(186, 926, 398, 1013), f(118, 845, 412, 1082), [f(412, 845, 485, 1082), f(485, 845, 553, 1082)]);
    k = G.zent1.k; f = karte(k, 148, 150, 459, 356); haus('zent1', 'zent1', f(236, 212, 392, 264), k, [], 2.9);
    k = G.zent2.k; f = karte(k, 1240, 183, 1500, 423); haus('zent2', 'zent', f(1325, 258, 1440, 350), k, [], 2.9);
    k = G.zent3.k; f = karte(k, 925, 182, 1192, 424); haus('zent3', 'zent', f(1006, 262, 1132, 352), k, [], 2.9);
    k = G.zent4.k; f = karte(k, 256, 518, 438, 655); haus('zent4', 'zent45', f(308, 551, 385, 612), k, [], 2.9, 2);
    k = G.zent5.k; f = karte(k, 42, 514, 232, 655); haus('zent5', 'zent45', f(80, 551, 192, 612), k, [], 2.9, 2); }
  { // Hallenbau
    const k = G.halle.k, f = karte(k, 1085, 793, 1407, 1022), d = teil('dach', 1), o = teil('oben', 1); boden(k, 1); waende('halle', 2.9, 1, 4.2); const m = f(1113, 860, 1350, 957);
    d.neu(); d.sattel(f(1085, 793, 1407, 860), 'x', 3, 3, 4.8); d.neu(); d.sattel(f(1085, 957, 1407, 1022), 'x', 3, 3, 4.8); d.neu(); d.sattel([m[0], m[1], k[2], m[3]], 'x', 4.8, 4.8, 7.2); o.neu(); o.kiste(m[0], 2.9, m[1], k[2], 4.8, m[1] + .35); o.kiste(m[0], 2.9, m[3] - .35, k[2], 4.8, m[3]); o.kiste(k[2] - .35, 2.9, m[1], k[2], 4.8, m[3]);
    const p = teil('pfosten', 1).neu(); for (const v of [886, 938]) { const q = f(1063, v, 1063, v); p.pfosten(q[0], q[1], 3.6, .4); } merke('halle', k, 7.2);
  }
  { // kleine Bauten südlich der Tribunenhäuser
    const w = karte(G.west.k, 902, 147, 1260, 349), d = teil('dach', 1); waende('west', 2.7); waende('westf', .9);
    for (const [q, r] of [[[902, 260, 1049, 349], 'x'], [[907, 147, 1128, 223], 'x'], [[1098, 267, 1148, 349], 'z'], [[1159, 251, 1256, 349], 'x'], [[1159, 147, 1258, 237], 'x']]) { const e = w(...q); boden(e, 1); d.neu(); d.sattel(e, r, 2.8, 2.8, 4.6, .5, .3, .2); merke('west', e, 4.6); }
    merke('west', G.westf.k, 1); waende('ost2', .9); merke('ost', G.ost2.k, 1);
    for (const n of ['ost1', 'ost3', 'ost4']) { const e = G[n].k; waende(n, 2.7); if (n === 'ost3') { const f = karte(e, 398, 124, 499, 216); for (const q of [f(398, 133, 445, 216), f(448, 124, 499, 216)]) { boden(q, 1); d.neu(); d.sattel(q, 'z', 2.8, 2.8, 4.4, .5, .25, .2); merke('ost', q, 4.4); } } else { boden(e, 1); d.neu(); d.sattel(e, 'z', 2.8, 2.8, 4.6, .5, .3, .2); merke('ost', e, 4.6); } }
    waende('kopf1', 2.9); waende('kopf2', 2.9);
  }

  // ---------- Umwehrung ----------
  const M = plan.mauer, R = 19, kante = plan.kante, zKante = x => { for (let i = 1; i < kante.length; i++) if (x <= kante[i][0]) { const [a, b] = [kante[i - 1], kante[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, x - a[0]) / (b[0] - a[0]); } return kante.at(-1)[1]; };
  const lauf = []; { // Außenflucht im Uhrzeigersinn ab Mitte Süd: Punkt + Außennormale, alle ~3 m
    const ger = (x1, z1, x2, z2, nx, nz) => { const n = Math.ceil(Math.hypot(x2 - x1, z2 - z1) / 3); for (let i = 0; i < n; i++) lauf.push([x1 + (x2 - x1) * i / n, z1 + (z2 - z1) * i / n, nx, nz]); };
    const eck = (cx, cz, w) => { for (let i = 0; i < 12; i++) { const a = w + Math.PI / 2 * i / 12; lauf.push([cx + R * Math.cos(a), cz + R * Math.sin(a), Math.cos(a), Math.sin(a)]); } }; const [a, b, c, d] = M;
    ger(0, d, a + R, d, 0, 1); eck(a + R, d - R, Math.PI / 2); ger(a, d - R, a, b + R, -1, 0); eck(a + R, b + R, Math.PI); ger(a + R, b, c - R, b, 0, -1); eck(c - R, b + R, -Math.PI / 2); ger(c, b + R, c, d - R, 1, 0); eck(c - R, d - R, 0); ger(c - R, d, 0, d, 0, 1);
  }
  const tore = [[0, M[3], 0, 1, 'S', 1], [M[2], mz(634), 1, 0, 'O', 1], [0, M[1], 0, -1, 'N', 3], [M[0], mz(640), -1, 0, 'W', 2]];
  // Lauf an den Toren aufschneiden; b = halbe Lücke
  const stuecke = b => { const fern = (p, t) => Math.abs((p[0] - t[0]) * t[3] - (p[1] - t[1]) * t[2]) + Math.abs((p[0] - t[0]) * t[2] + (p[1] - t[1]) * t[3]) * 9, aus = []; const n = lauf.length;
    for (let i = 0; i < n; i++) { let p = lauf[i], q = lauf[(i + 1) % n], weg = false; for (const t of tore) { const fp = fern(p, t), fq = fern(q, t); if (fp < b && fq < b) weg = true; else if (fp < b || fq < b) { const f = (b - fp) / (fq - fp), s = p.map((v, j) => v + (q[j] - v) * f); fp < b ? p = s : q = s; } } if (!weg) aus.push([p, q]); } return aus; };
  const quer = (B, p, q, prof) => { const P = (e, [o, y]) => [e[0] + e[2] * o, y, e[1] + e[3] * o]; for (let i = 1; i < prof.length; i++) B.viereck(P(p, prof[i - 1]), P(q, prof[i - 1]), P(q, prof[i]), P(p, prof[i])); };
  const deckel = (B, e, prof, um) => { const P = ([o, y]) => [e[0] + e[2] * o, y, e[1] + e[3] * o]; for (let i = 1; i < prof.length - 1; i++) um ? B.dreieck(P(prof[0]), P(prof[i]), P(prof[i + 1])) : B.dreieck(P(prof[0]), P(prof[i + 1]), P(prof[i])); };
  const weg = p => p[1] < zKante(p[0]) + 1.5, mauer = [[0, 0], [0, 4], [-1.5, 4], [-1.5, 3.4]], wall = [[-1.5, 3.4], [-3.8, 3.4], [-7.2, 0]], agger = [[17.8, 0], [15.2, 1.1], [13.4, 1.1], [11.2, 0]];
  const st = stuecke(10.25); let gez = 0;
  st.forEach(([p, q], i) => { const s = weg(p) || weg(q) ? 3 : 2, a = teil('mauer', s), b = teil('wall', s); a.ton = b.ton = 1; quer(a, p, q, mauer); quer(b, p, q, wall);
    const vor = st[(i - 1 + st.length) % st.length][1], nach = st[(i + 1) % st.length][0], ab = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]) > .5; for (const [e, um, j] of [[p, 1, ab(vor, p)], [q, 0, ab(nach, q)]]) if (j) { deckel(a, e, [[0, 0], [0, 4], [-1.5, 4], [-1.5, 0]], !um); deckel(b, e, [[-1.5, 0], [-1.5, 3.4], [-3.8, 3.4], [-7.2, 0]], !um); }
    if (gez++ % 1 === 0) { const m = p.map((v, j) => (v + q[j]) / 2), l = Math.hypot(q[0] - p[0], q[1] - p[1]) * .3, tx = -m[3], tz = m[2], E = (o, u, y) => [m[0] + m[2] * o + tx * u, y, m[1] + m[3] * o + tz * u]; const y1 = 4, y2 = 5; // Zinne
      a.viereck(E(0, l, y1), E(0, -l, y1), E(0, -l, y2), E(0, l, y2)); a.viereck(E(-.5, -l, y1), E(-.5, l, y1), E(-.5, l, y2), E(-.5, -l, y2)); a.viereck(E(0, -l, y2), E(-.5, -l, y2), E(-.5, l, y2), E(0, l, y2)); a.viereck(E(0, -l, y1), E(-.5, -l, y1), E(-.5, -l, y2), E(0, -l, y2)); a.viereck(E(-.5, l, y1), E(0, l, y1), E(0, l, y2), E(-.5, l, y2)); } });
  // Graben: Löcher im Boden, V-Profil darunter
  const gr = stuecke(10.65), loecher = []; let kette = [];
  const graben = teil('graben', 0), damm = teil('damm', 0);
  const dreh = gr.findIndex(([p], i) => { const v = gr[(i - 1 + gr.length) % gr.length][1]; return Math.hypot(v[0] - p[0], v[1] - p[1]) > .5; }), G2 = [...gr.slice(dreh), ...gr.slice(0, dreh)];
  G2.forEach(([p, q], i) => { if (!kette.length) { kette = [p]; deckel(graben, p, [[5, 0], [8, -2.1], [11, 0]], false); } kette.push(q); quer(graben, p, q, [[11, 0], [8, -2.1], [5, 0]]); quer(damm, p, q, agger);
    const n = G2[(i + 1) % G2.length][0]; if (Math.hypot(n[0] - q[0], n[1] - q[1]) > .5) { deckel(graben, q, [[5, 0], [8, -2.1], [11, 0]], true); deckel(damm, q, agger, true); deckel(damm, kette[0], agger, false); const P = (e, o) => new THREE.Vector2(e[0] + e[2] * o, e[1] + e[3] * o); loecher.push([...kette.map(e => P(e, 5)), ...kette.map(e => P(e, 11)).reverse()]); kette = []; } });
  { const b = 2; const [a, c, e, f] = M; merke('mauer', [a - 11, c, a + 7, f], b); merke('mauer', [e - 7, c, e + 11, f], b); merke('mauer', [a, c - 11, e, c + 7], b); merke('mauer', [a, f - 7, e, f + 11], b); }
  // Tore: je Seite ein Turm auf neun Pfosten, dazwischen zwei Durchfahrten mit Wehrgang
  for (const [tx, tz, nx, nz, name, s] of tore) {
    const h = teil('holz', s).neu(.04), P = (q, o) => [tx + nx * o - nz * q, tz + nz * o + nx * q], reihe = [-.6, -3.4, -6.4], sp = [-10.2, -7.1, -4.2, 0, 4.2, 7.1, 10.2];
    const K = (q1, q2, o1, o2, y1, y2) => { const [a, b] = [P(q1, o1), P(q2, o2)]; h.kiste(Math.min(a[0], b[0]), y1, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y2, Math.max(a[1], b[1])); };
    for (const q of sp) for (const o of reihe) K(q - .16, q + .16, o - .16, o + .16, 0, Math.abs(q) < 1 ? 4.4 : 7.6);
    K(-4.2, 4.2, -.4, -6.6, 4, 4.25); K(-4.2, 4.2, -.4, -.55, 4.25, 5.3);
    for (const v of [-1, 1]) { const [a, b] = v < 0 ? [-10.4, -4] : [4, 10.4]; K(a, b, -.4, -6.6, 4, 4.25); K(a, b, -.4, -6.6, 6.9, 7.15); for (const y of [4.25, 7.15]) { K(a, b, -.4, -.55, y, y + 1.05); K(a, b, -6.45, -6.6, y, y + 1.05); K(a, a + .15, -.4, -6.6, y, y + 1.05); K(b - .15, b, -.4, -6.6, y, y + 1.05); }
      K(a + .2, b - .2, -.5, -.62, 0, 4); K(a + .2, b - .2, -6.38, -6.5, 0, 4); K(a + .15, a + .3, -.5, -6.5, 0, 4); K(b - .3, b - .15, -.5, -6.5, 0, 4); }
    const a = P(-10.6, 0), b = P(10.6, -7); merke('tor:' + name, [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])], 8.2);
  }

  // ---------- Platte, Straßen ----------
  const rand = 34, P0 = [M[0] - rand, M[1] - rand, M[2] + rand, M[3] + rand];
  { const f = new THREE.Shape(); const r = 6, [a, b, c, d] = P0; f.moveTo(a + r, b); f.lineTo(c - r, b); f.quadraticCurveTo(c, b, c, b + r); f.lineTo(c, d - r); f.quadraticCurveTo(c, d, c - r, d); f.lineTo(a + r, d); f.quadraticCurveTo(a, d, a, d - r); f.lineTo(a, b + r); f.quadraticCurveTo(a, b, a + r, b);
    const u = f.getPoints(6).slice(0, -1).map(q => [q.x, q.y]); teil('platte', 0).ton = 1; const T0 = teil('platte', 0), rr = [u.map(q => new THREE.Vector2(...q)), ...loecher];
    if (THREE.ShapeUtils.isClockWise(rr[0])) rr[0].reverse(); for (let i = 1; i < rr.length; i++) if (!THREE.ShapeUtils.isClockWise(rr[i])) rr[i].reverse(); const alle = rr.flat();
    for (const t of THREE.ShapeUtils.triangulateShape(rr[0], rr.slice(1))) T0.dreieck(...[t[0], t[2], t[1]].map(i => [alle[i].x, 0, alle[i].y]));
    const S = teil('sockel', 0), g = rr[0]; for (let i = 0; i < g.length; i++) { const p = g[i], q = g[(i + 1) % g.length]; S.viereck([p.x, -11, p.y], [p.x, 0, p.y], [q.x, 0, q.y], [q.x, -11, q.y]); } }
  const str = (x1, y1, x2, y2, h = .05) => { const s = teil('strasse', 0); s.ton = 1; s.kiste(mx(x1), 0, mz(y1), mx(x2), h, mz(y2)); };
  str(104, 627, 951, 641, .05); str(518.5, 641, 533.5, 1000, .05); str(518.5, 128, 533.5, 510, .05); str(158, 448.5, 902, 453, .04); str(484, 509, 574, 602, .045); str(518.5, 601, 533.5, 628, .05);
  for (const q of [[156, 162, 166, 948], [894, 162, 904, 948], [166, 162, 894, 172], [166, 938, 894, 948]]) str(...q, .035);

  // ---------- Stoffe ----------
  const std = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, metalness: 0, side: THREE.DoubleSide, ...o });
  // feine Maserung für die Platte
  const maser = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 420; i++) { const y = zufall() * 512, a = zufall() * 5, ph = zufall() * 6.3; g.strokeStyle = `rgba(70,40,15,${.02 + zufall() * .05})`; g.lineWidth = .5 + zufall() * 1.6; for (const o of [-512, 0, 512]) { g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + o + a * Math.sin(ph + x / 512 * Math.PI * 2)); g.stroke(); } }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
  const stoffe = {}, netze = [], daecher = new THREE.Group(); szene.add(daecher);
  for (const [n, b] of Object.entries(T)) {
    const m = stoffe[n] = std(b.s === 3 ? { transparent: true, opacity: .5 } : {}); m.userData = { art: b.art, s: b.s };
    if (b.art === 'platte') m.map = maser; const o = b.netz(m); netze.push(o);
    if (b.art === 'platte') { const p = o.geometry.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[2 * i] = p.getX(i) / 130; uv[2 * i + 1] = p.getZ(i) / 130; } o.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); o.castShadow = false; }
    if (['strasse', 'graben', 'sockel', 'boden', 'damm'].includes(b.art)) o.castShadow = false;
    (b.art === 'dach' || b.art === 'oben' ? daecher : szene).add(o);
  }
  // Linien: leere Bauplätze gestrichelt, heutige Kante
  const linie = (pkt, y, breite, gestr) => { const g = new LineSegmentsGeometry(); g.setPositions(pkt.flatMap(q => [q[0], y, q[1]])); const m = new LineMaterial({ linewidth: breite, dashed: !!gestr, dashSize: gestr || 1, gapSize: gestr || 1, transparent: true }); const l = new LineSegments2(g, m); l.computeLineDistances(); szene.add(l); return l; };
  const umriss = k => [[k[0], k[1]], [k[2], k[1]], [k[2], k[1]], [k[2], k[3]], [k[2], k[3]], [k[0], k[3]], [k[0], k[3]], [k[0], k[1]]];
  const leer = linie(plan.leer.flatMap(l => umriss(l.k)), .12, 1.6, 2.2); for (const l of plan.leer) merke(l.g, l.k, .4);
  let wahl = null;

  // ---------- Licht ----------
  const himmel = new THREE.HemisphereLight(0xfff1dd, 0x8a6a4a, 1.25), sonne = new THREE.DirectionalLight(0xffe2b8, 3.6); const fuell = new THREE.DirectionalLight(0xffeedd, .55); fuell.position.set(200, 160, 420); szene.add(himmel, sonne, sonne.target, fuell);
  sonne.position.set(-430, 340, -330); sonne.castShadow = true; const sc = sonne.shadow; sc.mapSize.set(4096, 4096); Object.assign(sc.camera, { left: -340, right: 340, top: 300, bottom: -300, near: 50, far: 1300 }); sc.bias = -.0004; sc.normalBias = .6; sc.radius = 2.5;
  let belege = false;
  function stil() {
    const F = { dach: '--dach', oben: '--wand', wand: '--wand', pfosten: '--pfosten', boden: '--boden', holz: '--dach', mauer: '--stein', wall: '--wall', damm: '--platte', graben: '--platte', platte: '--platte', sockel: '--sockel', strasse: '--strasse', hort: '--hort', grube: '--grube', wasser: '--wasser' };
    for (const m of Object.values(stoffe)) { const { art, s } = m.userData; m.color.set(css(belege && s && !['hort', 'grube', 'wasser'].includes(art) ? '--stufe' + s : F[art])); if (belege && art === 'boden') m.color.multiplyScalar(.8); }
    leer.material.color.set(css('--linie')); if (wahl) wahl.material.color.set(css('--wahl')); himmel.intensity = +css('--himmel'); sonne.intensity = +css('--sonne'); male();
  }

  // ---------- Kamera ----------
  const MZ = (M[1] + M[3]) / 2;
  const st2 = new OrbitControls(kamera, renderer.domElement); Object.assign(st2, { enableDamping: true, dampingFactor: .09, maxPolarAngle: 1.42, minDistance: 60, maxDistance: 2600, zoomToCursor: true, screenSpacePanning: false, rotateSpeed: .6 });
  st2.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  let ang = false; const male = () => { if (!ang) { ang = true; requestAnimationFrame(bild); } };
  let flug = null, dach = 1, dachZiel = 1, dachStart = 0;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const saum = { o: 0, u: 0, s: 0, sz: 0, v: 0 }, nutz = () => Math.max(.3, 1 - (saum.o + saum.u) / (ziel.clientHeight || 1));
  // Abstand, bei dem halbe Breite b und halbe Höhe h in die freie Fläche passen
  const abstand = (b, h = b) => { const f = Math.tan(kamera.fov * Math.PI / 360); return Math.max(h / (f * nutz()), b / (f * kamera.aspect)); };
  const lage = () => { const s = new THREE.Spherical().setFromVector3(kamera.position.clone().sub(st2.target)); return { x: st2.target.x, y: st2.target.y, z: st2.target.z, r: s.radius, phi: s.phi, th: s.theta }; };
  const setze = l => { st2.target.set(l.x, l.y, l.z); kamera.position.setFromSpherical(new THREE.Spherical(l.r, Math.max(1e-4, l.phi), l.th)).add(st2.target); };
  function fahre({ x = 0, z = MZ, r, kippung = 0, drehung = 0 }, sofort) {
    const a = lage(), b = { x, y: 0, z, r: r ? abstand(r) : abstand(kippung ? 330 : 268, kippung ? 258 : 282), phi: kippung, th: drehung }; b.th = a.th + Math.atan2(Math.sin(b.th - a.th), Math.cos(b.th - a.th));
    if (sofort || ruhig.matches) { flug = null; setze(b); if (sofort) st2.update(); } else flug = { a, b, t: performance.now(), d: 1100 }; male();
  }
  st2.addEventListener('start', () => { flug = null; }); st2.addEventListener('change', male);
  const versatz = (b, h) => kamera.setViewOffset(b, h, saum.s, saum.v, b, h), naeher = (n, z) => { if (Math.abs(saum[n] - z) < .3) return false; saum[n] += (z - saum[n]) * (ruhig.matches ? 1 : .16); if (Math.abs(saum[n] - z) < .3) saum[n] = z; return true; };
  function groesse() { const b = ziel.clientWidth, h = ziel.clientHeight; if (!b || !h) return; kamera.aspect = b / h; versatz(b, h); renderer.setSize(b, h); male(); }
  function bild(t) {
    ang = false; let weiter = false; const jetzt = performance.now();
    if (flug) { const k = Math.min(1, (jetzt - flug.t) / flug.d), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, l = {}; for (const n in flug.a) l[n] = flug.a[n] + (flug.b[n] - flug.a[n]) * e; setze(l); weiter = k < 1; if (!weiter) flug = null; }
    if (dach !== dachZiel) { dach += Math.sign(dachZiel - dach) * Math.min(Math.abs(dachZiel - dach), Math.min(.05, (jetzt - dachStart) / 750)); dachStart = jetzt; if (ruhig.matches) dach = dachZiel; weiter ||= dach !== dachZiel; const e = 1 - dach;
      daecher.visible = dach > .001; daecher.position.y = 34 * e * e; for (const o of daecher.children) { const m = o.material, tr = dach < 1; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = dach; o.matrixWorldNeedsUpdate = true; o.castShadow = dach > .5; } renderer.shadowMap.needsUpdate = true; }
    if ([naeher('s', saum.sz), naeher('v', (saum.u - saum.o) / 2)].some(Boolean)) { versatz(ziel.clientWidth, ziel.clientHeight); weiter = true; }
    if (st2.update()) weiter = true; renderer.render(szene, kamera); const l = lage(); melde({ nah: l.r < abstand(268, 282) * .8, kippung: l.phi, drehung: l.th, meterProPixel: 2 * l.r * Math.tan(kamera.fov * Math.PI / 360) / ziel.clientHeight }); if (weiter) male();
  }
  // ---------- Auswahl ----------
  const strahl = new THREE.Raycaster(), hilf = V(0, 0, 0);
  function treffer(e) { const r = renderer.domElement.getBoundingClientRect(); strahl.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), kamera); let best = null, d = 1e9;
    for (const p of pick) { if (p.id === 'hort' && dachZiel) continue; const q = strahl.ray.intersectBox(p.b, hilf); if (!q) continue; let a = q.distanceTo(strahl.ray.origin); if (p.id === 'hort') a -= 40; if (p.id === 'mauer') a += 30; if (a < d) { d = a; best = p; } }
    return best; }
  function markiere(id) {
    if (wahl) { szene.remove(wahl); wahl.geometry.dispose(); wahl.material.dispose(); wahl = null; } if (!id) return male();
    const l = pick.filter(p => p.id === id), y = .3; if (id === 'mauer' || !l.length) return male(); wahl = linie(l.flatMap(p => umriss([p.k[0] - .6, p.k[1] - .6, p.k[2] + .6, p.k[3] + .6])), y, 3.2); wahl.material.color.set(css('--wahl')); wahl.material.depthTest = false; wahl.renderOrder = 9; male();
  }
  const kastenVon = id => { const l = pick.filter(p => p.id === id); return l.length ? [Math.min(...l.map(p => p.k[0])), Math.min(...l.map(p => p.k[1])), Math.max(...l.map(p => p.k[2])), Math.max(...l.map(p => p.k[3]))] : null; };
  let ab = null; const D0 = renderer.domElement;
  D0.addEventListener('pointerdown', e => { ab = e.isPrimary ? [e.clientX, e.clientY] : null; });
  D0.addEventListener('pointerup', e => { if (!ab || e.button) return; const w = Math.hypot(e.clientX - ab[0], e.clientY - ab[1]); ab = null; if (w < 6) { const p = treffer(e); waehle(p ? p.id : null, p?.k); } });
  D0.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.buttons) return zeigeName(null); const p = treffer(e); D0.style.cursor = p ? 'pointer' : ''; zeigeName(p?.id, e.clientX, e.clientY); }); D0.addEventListener('pointerleave', () => zeigeName(null));

  // Mausrad und Wischen scrollen die Seite. Zoom: zwei Finger, Strg/Cmd + Rad oder die Knöpfe
  D0.style.touchAction = 'pan-y'; ziel.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) e.stopPropagation(); }, { capture: true, passive: true });
  D0.addEventListener('touchstart', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  if (!('ontouchend' in document)) { let r0 = 0; D0.addEventListener('gesturestart', e => { e.preventDefault(); r0 = lage().r; }); D0.addEventListener('gesturechange', e => { e.preventDefault(); flug = null; setze({ ...lage(), r: eng(r0 / e.scale) }); male(); }); }
  const eng = r => Math.min(st2.maxDistance, Math.max(st2.minDistance, r)), zoom = f => { const a = lage(), z = flug ? flug.b : a, b = { ...z, r: eng(z.r * f) }; if (ruhig.matches) setze(b); else flug = { a, b, t: performance.now(), d: 420 }; male(); };
  new ResizeObserver(groesse).observe(ziel); groesse(); setze({ x: 0, y: 0, z: MZ, r: abstand(268, 282), phi: 0, th: 0 }); renderer.shadowMap.needsUpdate = true; stil();
  return { zoom, stelle: l => { flug = null; setze(l); male(); }, seite: s => { saum.sz = s; male(); }, rand: (o, u, sofort) => { saum.o = o; saum.u = u; if (sofort) saum.v = (u - o) / 2; groesse(); }, fahre, markiere, kastenVon, stil, pick, daecher: an => { dachZiel = an ? 1 : 0; dachStart = performance.now(); male(); }, belege: an => { belege = an; stil(); }, lage, info: () => ({ dreiecke: renderer.info.render.triangles, aufrufe: renderer.info.render.calls }), renderer, bild };
}
