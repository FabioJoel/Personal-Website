// Baukasten für Wände und Dächer. UV in Metern: waagrecht entlang der Fläche, senkrecht entlang der Neigung.
import * as THREE from 'three';
let s = 7; export const zufall = () => (s = (s * 16807) % 2147483647) / 2147483647;
export class Bau {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.b = []; this.nr = 0; this.ton = 1; }
  fuer(nr, streu = .12) { this.nr = nr; this.ton = 1 - streu / 2 + zufall() * streu; return this; }
  dreieck(a, b, c) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z); if (l < 1e-9) return; x /= l; y /= l; z /= l;
    let hx = 1, hz = 0; const w = Math.hypot(x, z); if (w > .03) { hx = z / w; hz = -x / w; } const kx = y * hz, ky = z * hx - x * hz, kz = -y * hx, v0 = w > .03 ? -1 : 1;
    for (const q of [a, b, c]) { this.p.push(...q); this.n.push(x, y, z); this.u.push(q[0] * hx + q[2] * hz, w > .03 ? (q[0] * kx + q[1] * ky + q[2] * kz) * Math.sign(ky || 1) : q[2] * v0); this.c.push(this.ton, this.ton, this.ton); this.b.push(this.nr); }
    if (this.kappe && w <= .03) for (let i = this.u.length - 5; i < this.u.length; i += 2) this.u[i] = 2;
  }
  viereck(a, b, c, d) { this.dreieck(a, b, c); this.dreieck(a, c, d); }
  kiste(x1, y1, z1, x2, y2, z2) {
    const e = [[x1, y1, z1], [x2, y1, z1], [x2, y1, z2], [x1, y1, z2], [x1, y2, z1], [x2, y2, z1], [x2, y2, z2], [x1, y2, z2]];
    this.viereck(e[7], e[6], e[5], e[4]); this.viereck(e[3], e[2], e[6], e[7]); this.viereck(e[1], e[0], e[4], e[5]); this.viereck(e[0], e[3], e[7], e[4]); this.viereck(e[2], e[1], e[5], e[6]);
  }
  pfosten(x, z, h, d = .28, y = 0) { this.kiste(x - d / 2, y, z - d / 2, x + d / 2, y + h, z + d / 2); }
  prisma(ringe, y1, y2) {
    const r = ringe.map(g => g.map(q => new THREE.Vector2(q[0], q[1])));
    if (THREE.ShapeUtils.isClockWise(r[0])) r[0].reverse(); for (let i = 1; i < r.length; i++) if (!THREE.ShapeUtils.isClockWise(r[i])) r[i].reverse();
    const alle = r.flat(); for (const f of THREE.ShapeUtils.triangulateShape(r[0], r.slice(1))) this.dreieck(...[f[0], f[2], f[1]].map(i => [alle[i].x, y2, alle[i].y]));
    for (const g of r) for (let i = 0; i < g.length; i++) { const a = g[i], b = g[(i + 1) % g.length]; this.viereck([a.x, y1, a.y], [a.x, y2, a.y], [b.x, y2, b.y], [b.x, y1, b.y]); }
  }
  netz(mat, tiefe) {
    const g = new THREE.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.u, 2); f('color', this.c, 3); f('bau', this.b, 1);
    const m = new THREE.Mesh(g, mat); if (tiefe) m.customDepthMaterial = tiefe; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m;
  }
}
// Satteldach. z = Bau für die Deckung, h = Bau für Holz (Sparrenköpfe, Ortgang, Firstbalken), w = Bau für die Giebelwand
export function sattel({ z, h, w }, k, ri, t1, t2, f, { m = .5, ue = .5, uf = .35, firstziegel = true, giebel = true } = {}) {
  const x = ri === 'x', Q = (l, y, q) => x ? [l, y, q] : [q, y, l], [l1, l2, q1, q2] = x ? [k[0], k[2], k[1], k[3]] : [k[1], k[3], k[0], k[2]], qm = q1 + (q2 - q1) * m;
  const F = (B, a, b, c, d) => x ? B.viereck(a, b, c, d) : B.viereck(d, c, b, a), a1 = (f - t1) / (qm - q1), a2 = (f - t2) / (q2 - qm), o1 = q1 - ue, o2 = q2 + ue, h1 = t1 - a1 * ue, h2 = t2 - a2 * ue, e1 = l1 - uf, e2 = l2 + uf, d = .1;
  F(z, Q(e1, h1, o1), Q(e1, f, qm), Q(e2, f, qm), Q(e2, h1, o1)); F(z, Q(e2, h2, o2), Q(e2, f, qm), Q(e1, f, qm), Q(e1, h2, o2));
  F(h, Q(e2, h1 - d, o1), Q(e2, f - d, qm), Q(e1, f - d, qm), Q(e1, h1 - d, o1)); F(h, Q(e1, h2 - d, o2), Q(e1, f - d, qm), Q(e2, f - d, qm), Q(e2, h2 - d, o2));
  F(z, Q(e2, h1 - d, o1), Q(e1, h1 - d, o1), Q(e1, h1, o1), Q(e2, h1, o1)); F(z, Q(e1, h2 - d, o2), Q(e2, h2 - d, o2), Q(e2, h2, o2), Q(e1, h2, o2));
  for (const [e, i, v] of [[e1, l1, 1], [e2, l2, 0]]) { const S = (B, a, b, c, g) => v ? F(B, a, b, c, g) : F(B, g, c, b, a), D = .24;
    S(h, Q(e, h1 - D, o1), Q(e, f - D, qm), Q(e, f + .03, qm), Q(e, h1 + .03, o1)); S(h, Q(e, f - D, qm), Q(e, h2 - D, o2), Q(e, h2 + .03, o2), Q(e, f + .03, qm));
    if (giebel) { const lo = Math.min(t1, t2) - .02, g = [Q(i, lo, q1), Q(i, lo, q2), Q(i, t2, q2), Q(i, f - .1, qm), Q(i, t1, q1)]; for (let j = 1; j < 4; j++) v === (x ? 1 : 0) ? w.dreieck(g[0], g[j], g[j + 1]) : w.dreieck(g[0], g[j + 1], g[j]); } }
  const K = (B, a, b, c, g, y1, y2) => { const p = Q(a, 0, c), r = Q(b, 0, g); B.kiste(Math.min(p[0], r[0]), y1, Math.min(p[2], r[2]), Math.max(p[0], r[0]), y2, Math.max(p[2], r[2])); };
  if (firstziegel) K(z, e1, e2, qm - .16, qm + .16, f - .06, f + .13);
  const n = Math.round((e2 - e1) / 1.1); for (let i = 0; i <= n; i++) { const a = e1 + .15 + (e2 - e1 - .3) * i / n; K(h, a - .05, a + .05, o1 - .02, o1 + .3, h1 - .24, h1 - .08); K(h, a - .05, a + .05, o2 - .3, o2 + .02, h2 - .24, h2 - .08); }
}
export function ring({ z, h }, a, b, ta, tb, f, ue = .45, ui = ue) {
  const A = [a[0] - ue, a[1] - ue, a[2] + ue, a[3] + ue], B = [b[0] + ui, b[1] + ui, b[2] - ui, b[3] - ui], M = a.map((x, i) => (x + b[i]) / 2), E = k => [[k[0], k[1]], [k[2], k[1]], [k[2], k[3]], [k[0], k[3]]], ea = E(A), eb = E(B), em = E(M), d = .16;
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, P = (e, y, q) => [e[q][0], y, e[q][1]];
    z.viereck(P(ea, ta, i), P(em, f, i), P(em, f, j), P(ea, ta, j)); z.viereck(P(em, f, i), P(eb, tb, i), P(eb, tb, j), P(em, f, j));
    h.viereck(P(ea, ta - d, i), P(ea, ta, i), P(ea, ta, j), P(ea, ta - d, j)); h.viereck(P(eb, tb, i), P(eb, tb - d, i), P(eb, tb - d, j), P(eb, tb, j));
    h.viereck(P(ea, ta - .1, j), P(em, f - .1, j), P(em, f - .1, i), P(ea, ta - .1, i)); h.viereck(P(em, f - .1, j), P(eb, tb - .1, j), P(eb, tb - .1, i), P(em, f - .1, i));
    const [p, q] = [em[i], em[j]]; z.kiste(Math.min(p[0], q[0]) - .16, f - .06, Math.min(p[1], q[1]) - .16, Math.max(p[0], q[0]) + .16, f + .13, Math.max(p[1], q[1]) + .16);
    const g = (u, y1, v, y2) => { const n = Math.ceil(Math.hypot(v[0] - u[0], v[1] - u[1]) / .6); for (let t = 0; t < n; t++) { const c = (t + .5) / n, X = u[0] + (v[0] - u[0]) * c, Z = u[1] + (v[1] - u[1]) * c, Y = y1 + (y2 - y1) * c; z.kiste(X - .22, Y - .05, Z - .22, X + .22, Y + .12, Z + .22); } }; g(ea[i], ta, em[i], f); g(em[i], f, eb[i], tb); }
}
