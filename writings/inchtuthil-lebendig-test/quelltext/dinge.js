// Figuren, Tiere und Einrichtung als kleine Formen aus Grundkörpern.
// Blickrichtung +z, Boden y = 0, Einheit Meter. Alles frei erfunden bzw. nach allgemeinem Bild der Zeit.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
class Form {
  constructor() { this.l = []; }
  // glied: [Schwung, Drehpunkt y, Drehpunkt z]; maske: 1 = Farbe der einzelnen Figur einmischen
  add(g, farbe, [x = 0, y = 0, z = 0] = [], [rx = 0, ry = 0, rz = 0] = [], [sx = 1, sy = 1, sz = 1] = [], glied = null, maske = 0) {
    M4.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)); g.applyMatrix4(M4); g.deleteAttribute('uv');
    if (!g.index) { const i = []; for (let k = 0; k < g.attributes.position.count; k++) i.push(k); g.setIndex(i); }
    const n = g.attributes.position.count, c = new THREE.Color(farbe), fc = new Float32Array(n * 3), gl = new Float32Array(n * 3), m = new Float32Array(n);
    for (let i = 0; i < n; i++) { fc.set([c.r, c.g, c.b], i * 3); if (glied) gl.set(glied, i * 3); m[i] = maske; }
    g.setAttribute('color', new THREE.BufferAttribute(fc, 3)); g.setAttribute('glied', new THREE.BufferAttribute(gl, 3)); g.setAttribute('maske', new THREE.BufferAttribute(m, 1)); this.l.push(g); return this;
  }
  box(f, w, h, d, p = [0, 0, 0], r, gl, m) { return this.add(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), f, p, r, undefined, gl, m); }
  zyl(f, r1, r2, h, p, r, gl, m, seg = 8, s) { return this.add(new THREE.CylinderGeometry(r1, r2, h, seg).translate(0, h / 2, 0), f, p, r, s, gl, m); }
  kug(f, r, p, s, gl, m, seg = 8) { return this.add(new THREE.SphereGeometry(r, seg, Math.max(5, seg - 2)), f, p, undefined, s, gl, m); }
  fertig() { const g = mergeGeometries(this.l); g.computeBoundingSphere(); return g; }
}
const HAUT = '#c99470', LEDER = '#5b3a22', HOLZ = '#8a5f38', HELL = '#b98a55', EISEN = '#8d9196', DUNKEL = '#3d2a1b', TON = '#b5663c', LEIN = '#d9ccb0', ROT = '#8f2a1e', GOLD = '#c79a3c', STROH = '#c9ab62';

function mensch(F, o = {}, dy = 0, sitz = false) {
  const p = (x, y, z = 0) => [x, y + dy, z], bein = i => sitz ? null : [i, .86 + dy, 0], arm = i => [i * .6, 1.38 + dy, 0];
  for (const s of [-1, 1]) {
    if (sitz) { F.zyl(HAUT, .06, .075, .46, p(s * .16, .8, .02), [1.05, 0, s * .28]); F.zyl(HAUT, .045, .06, .46, p(s * .3, .56, .3), [.25, 0, 0]); F.box(LEDER, .09, .07, .2, p(s * .3, .52, .36)); }
    else { F.zyl(HAUT, .075, .05, .5, p(s * .09, .06), undefined, bein(s)); F.box(LEDER, .09, .08, .23, p(s * .09, 0, .035), undefined, bein(s)); }
    const wink = o.traegt ? [-1.1, 0, s * .12] : sitz ? [-.7, 0, s * .1] : [0, 0, s * .1], a = o.traegt || sitz ? null : arm(-s);
    F.add(new THREE.CylinderGeometry(.045, .04, .54, 6).translate(0, -.27, 0), HAUT, p(s * .225, 1.4), wink, undefined, a); F.add(new THREE.CylinderGeometry(.075, .085, .2, 7).translate(0, -.08, 0), o.tunika || LEIN, p(s * .215, 1.42), wink, undefined, a, o.tunika ? 0 : 1);
  }
  const t = o.tunika || LEIN, mt = o.tunika ? 0 : 1;
  if (sitz) F.zyl(t, .19, .24, .3, p(0, .82), undefined, null, mt, 9); else F.zyl(t, .17, .245, .56, p(0, .46), undefined, null, mt, 9, [1, 1, .8]);
  F.zyl(t, .2, .165, .46, p(0, 1), undefined, null, mt, 9, [1, 1, .68]); F.zyl(LEDER, .176, .18, .06, p(0, .98), undefined, null, 0, 9, [1, 1, .78]);
  F.zyl(HAUT, .05, .055, .1, p(0, 1.44)); F.kug(HAUT, .1, p(0, 1.59, .01), [.9, 1.12, 1]); F.kug(o.haar || '#4a3020', .106, p(0, 1.625, -.012), [.94, 1, 1]);
  if (o.panzer) { for (let i = 0; i < 4; i++) F.zyl(i % 2 ? '#a3a7ab' : EISEN, .212 - i * .008, .205 - i * .008, .085, p(0, 1.31 - i * .09), undefined, null, 0, 10, [1, 1, .74]); for (const s of [-1, 1]) F.kug('#a3a7ab', .1, p(s * .2, 1.4), [1.1, .55, 1.15]); for (let i = -1; i < 2; i++) F.box(LEDER, .05, .3, .02, p(i * .07, .66, .19)); }
  if (o.helm) { F.add(new THREE.SphereGeometry(.128, 10, 6, 0, 6.3, 0, 1.7), '#b0a27c', p(0, 1.62, 0), [0, 0, 0], [.95, 1.05, 1.08]); F.box('#b0a27c', .2, .02, .11, p(0, 1.55, -.14), [.35, 0, 0]); F.box('#b0a27c', .19, .025, .04, p(0, 1.645, .125)); for (const s of [-1, 1]) F.box('#a39468', .015, .11, .08, p(s * .1, 1.49, .035)); }
  if (o.busch) F.add(new THREE.CylinderGeometry(.17, .17, .05, 12, 1, false, 0, Math.PI), ROT, p(0, 1.68, 0), o.busch === 'quer' ? [Math.PI / 2, Math.PI / 2, 0] : [Math.PI / 2, Math.PI / 2, 0].map((v, i) => i === 1 ? 0 : v), [1, 1, 1]);
  if (o.mantel) F.add(new THREE.CylinderGeometry(.19, .34, .95, 10, 1, true, Math.PI * .55, Math.PI * .9), o.mantel, p(0, .98, -.02), [.06, 0, 0], [1, 1, .85]);
  if (o.schild) { F.add(new THREE.CylinderGeometry(.42, .42, 1.02, 7, 1, true, -.78, 1.56), ROT, p(-.3, 1, -.1), [0, -.35, 0]); const r = -.35; F.add(new THREE.SphereGeometry(.09, 7, 5), GOLD, p(-.3 + Math.sin(r) * .42, 1.02, -.1 + Math.cos(r) * .42)); for (const y of [.5, 1.49]) F.add(new THREE.CylinderGeometry(.427, .427, .035, 7, 1, true, -.78, 1.56), GOLD, p(-.3, y + .01, -.1), [0, r, 0]); }
  if (o.pilum) { F.zyl(HOLZ, .016, .018, 1.35, p(.3, .35, .12)); F.zyl(EISEN, .006, .008, .65, p(.3, 1.7, .12), undefined, null, 0, 5); }
  if (o.schwert) F.box(LEDER, .05, .55, .03, p(.22, .5, 0), [.12, 0, 0]);
  return F;
}
function pferd(F, o = {}, dz = 0, dx = 0) {
  const f = '#ffffff', p = (x, y, z) => [x + dx, y, z + dz], dkl = '#2a1c14';
  F.kug(f, .34, p(0, 1.14, 0), [.86, .96, 1.9], null, 1, 11); F.kug(f, .33, p(0, 1.17, .42), [.82, 1.04, .95], null, 1, 10); F.kug(f, .35, p(0, 1.2, -.45), [.86, 1.02, 1], null, 1, 10);
  F.zyl(f, .12, .24, .78, p(0, 1.2, .52), [.72, 0, 0], null, 1, 9, [.72, 1, 1.05]); F.zyl(f, .085, .13, .54, p(0, 1.86, .93), [2.35, 0, 0], null, 1, 8, [.8, 1, 1]); F.kug(f, .13, p(0, 1.82, .98), [.8, 1, 1], null, 1); F.kug('#6d5344', .078, p(0, 1.48, 1.31), [.9, .9, .9], null, .6);
  for (const s of [-1, 1]) { F.add(new THREE.ConeGeometry(.035, o.maultier ? .26 : .13, 5).translate(0, .06, 0), f, p(s * .07, 1.93, .95), [-.1, 0, -s * .15], undefined, null, 1);
    for (const v of [1, -1]) { const z = v > 0 ? .46 : -.52, g = [s * v * .8, 1.05, z + dz]; F.zyl(f, .1, .06, .5, p(s * .17, .58, z), undefined, g, 1, 7); F.zyl(f, .055, .045, .52, p(s * .17, .1, z - (v < 0 ? .03 : 0)), undefined, g, 1, 6); F.zyl(dkl, .05, .065, .1, p(s * .17, 0, z), undefined, g, 0, 7); } }
  F.add(new THREE.BoxGeometry(.05, .72, .2).translate(0, .4, -.17), dkl, p(0, 1.28, .5), [.72, 0, 0], undefined, null, o.hellmaehne ? 1 : 0); F.zyl(dkl, .05, .09, .62, p(0, .66, -.84), [-.12, 0, 0], null, 0, 6);
  if (o.sattel) { F.add(new THREE.CylinderGeometry(.335, .335, .55, 10, 1, true, -1.9, 3.8), ROT, p(0, 1.16, -.02), [Math.PI / 2, 0, Math.PI], [.9, 1, 1]); F.box(LEDER, .36, .07, .44, p(0, 1.45, -.02)); for (const s of [-1, 1]) for (const z of [-.2, .18]) F.zyl(LEDER, .03, .04, .15, p(s * .14, 1.48, z), [z > 0 ? .3 : -.3, 0, -s * .3], null, 0, 5); }
  if (o.zaum) { F.box(LEDER, .19, .03, .03, p(0, 1.56, 1.3)); F.zyl(LEDER, .012, .012, .9, p(0, 1.5, 1.2), [-1.15, 0, 0], null, 0, 4); }
  return F;
}
function rad(F, p, r = .62, gl = null) {
  F.add(new THREE.TorusGeometry(r, .055, 5, 18), HOLZ, p, [0, Math.PI / 2, 0], undefined, gl); F.add(new THREE.TorusGeometry(r + .05, .02, 4, 18), '#55585c', p, [0, Math.PI / 2, 0], undefined, gl); F.add(new THREE.CylinderGeometry(.11, .11, .24, 8), HOLZ, p, [0, 0, Math.PI / 2], undefined, gl);
  for (let i = 0; i < 5; i++) F.add(new THREE.BoxGeometry(.045, r * 2, .06), HELL, p, [i * Math.PI / 5, 0, 0], undefined, gl);
}
const wagen = (F, dz = 0) => { F.box(HOLZ, 1.35, .08, 2.5, [0, .78, dz]); for (const s of [-1, 1]) { F.box(HELL, .05, .45, 2.5, [s * .65, .86, dz]); rad(F, [s * .82, .67, dz], .62, [2, .67, dz]); } for (const s of [-1, 1]) F.box(HELL, 1.3, .45, .05, [0, .86, dz + s * 1.22]); F.zyl(HOLZ, .05, .05, 2.6, [0, .8, dz + 1.1], [Math.PI / 2 - .06, 0, 0]); return F; };
const zeichen = (F, art, x = 0, z = 0) => { F.zyl(HOLZ, .02, .025, 2.5, [x, 0, z]);
  if (art === 'adler') { F.kug(GOLD, .1, [x, 2.62, z], [.8, 1.1, 1.5]); for (const s of [-1, 1]) F.box(GOLD, .3, .05, .14, [x + s * .18, 2.68, z], [0, 0, s * .85]); F.kug(GOLD, .055, [x, 2.76, z + .12]); F.box(GOLD, .22, .07, .12, [x, 2.45, z]); }
  else if (art === 'fahne') { F.box(HOLZ, .7, .03, .03, [x, 2.38, z + .03]); F.box(ROT, .62, .62, .015, [x, 1.75, z + .03]); F.box(GOLD, .62, .05, .02, [x, 1.75, z + .032]); F.add(new THREE.ConeGeometry(.04, .2, 6), GOLD, [x, 2.6, z]); }
  else { for (let i = 0; i < 4; i++) F.add(new THREE.CylinderGeometry(.13, .13, .03, 12), i % 2 ? GOLD : '#b8bcc0', [x, 1.45 + i * .25, z + .035], [Math.PI / 2, 0, 0]); F.box(GOLD, .4, .05, .03, [x, 2.4, z]); F.box(ROT, .06, .25, .015, [x - .17, 2.16, z]); F.box(ROT, .06, .25, .015, [x + .17, 2.16, z]); F.box(GOLD, .06, .22, .05, [x, 2.5, z]); } return F; };

const D = {
  // Menschen
  legionaer: () => mensch(new Form(), { tunika: '#9a3324', panzer: 1, helm: 1, schild: 1, pilum: 1, schwert: 1 }),
  wache: () => mensch(new Form(), { tunika: '#8d3023', panzer: 1, helm: 1, pilum: 1, mantel: '#5d4a35', schwert: 1 }),
  zenturio: () => mensch(new Form(), { tunika: '#a83826', panzer: 1, helm: 1, busch: 'quer', mantel: '#7d2018', schwert: 1 }),
  traeger: () => zeichen(mensch(new Form(), { tunika: '#9a3324', panzer: 1, helm: 1, mantel: '#a57b45', schwert: 1 }), 'signum', .3, .12),
  mann: () => mensch(new Form()),
  offizier: () => mensch(new Form(), { tunika: '#e9e0cc', mantel: '#8a231b' }),
  lasttraeger: () => { const F = mensch(new Form(), { traegt: 1 }); F.kug('#c2a673', .23, [0, 1.12, .36], [1.15, .8, .85]); return F; },
  schmied: () => { const F = mensch(new Form(), { traegt: 1 }); F.box(LEDER, .32, .62, .03, [0, .62, .21]); F.zyl(HOLZ, .015, .015, .4, [.24, 1.1, .5], [.2, 0, 0]); F.box(EISEN, .06, .07, .15, [.24, 1.48, .58]); return F; },
  fechter: () => { const F = mensch(new Form(), { tunika: '#a88f66', traegt: 1 }); F.box(HELL, .04, .6, .02, [.25, 1.14, .5], [.9, 0, 0]); F.add(new THREE.CylinderGeometry(.42, .42, 1, 7, 1, true, -.78, 1.56), HELL, [-.22, .95, .05]); return F; },
  kranker: () => { const F = new Form(); F.kug(HAUT, .1, [0, .58, .78], [.9, .95, 1.1]); F.kug('#4a3020', .1, [0, .6, .83], [.95, .9, 1]); F.box('#ffffff', .8, .05, 1.45, [0, .53, -.24], undefined, null, 1); F.kug('#ffffff', .27, [0, .54, -.16], [.95, .55, 2.5], null, 1, 10); F.kug(LEIN, .2, [0, .5, .8], [1.3, .4, .8]); F.box('#efe8d6', .5, .04, .2, [0, .62, .5]); return F; },
  // Hospital
  arzt: () => { const F = mensch(new Form(), { tunika: '#e9e3d2', traegt: 1, haar: '#6a625a' }); F.box('#5a7a6a', .16, .95, .3, [-.13, .5, -.02], [0, 0, .12]); F.box(EISEN, .015, .02, .2, [.24, 1.06, .52]); return F; },
  pfleger: () => { const F = mensch(new Form(), { tunika: '#c9c3a8', traegt: 1 }); F.box('#efe8d6', .34, .7, .03, [0, .5, .22]); F.zyl('#b8a07a', .2, .13, .1, [0, 1.06, .46], undefined, null, 0, 10); F.box('#efe8d6', .2, .05, .14, [0, 1.14, .46]); return F; },
  liegedecke: () => { const F = new Form(); F.box('#ffffff', .8, .05, 1.35, [0, .53, -.28], undefined, null, 1); F.box(LEIN, .56, .1, .3, [0, .53, .78]); return F; },
  arzneiregal: () => { const F = new Form(); for (const x of [-.8, .8]) F.box(HOLZ, .05, 1.8, .34, [x, 0, 0]); for (let y = 0; y < 4; y++) { F.box(HELL, 1.62, .04, .34, [0, y * .5 + .12, 0]); for (let i = 0; i < 7; i++) if ((i * 5 + y) % 6) F.zyl([TON, '#8fb0a4', '#d3b98a', '#7a8f5a'][(i + y * 3) % 4], .05 + (i % 3) * .015, .07, .16 + (i % 2) * .08, [-.66 + i * .22, y * .5 + .16, 0], undefined, null, 0, 7); } for (let i = 0; i < 4; i++) F.add(new THREE.ConeGeometry(.07, .26, 5), '#7f8f4f', [-.5 + i * .33, 1.42, .2], [Math.PI, 0, 0]); return F; },
  waschtisch: () => { const F = new Form(); F.box(HELL, 1.1, .05, .5, [0, .74, 0]); for (const x of [-.48, .48]) F.box(HOLZ, .06, .74, .42, [x, 0, 0]); F.zyl('#b8a07a', .22, .13, .12, [-.22, .79, 0], undefined, null, 0, 11); F.zyl('#6f98a4', .19, .19, .01, [-.22, .895, 0], undefined, null, 0, 11); F.zyl(TON, .06, .09, .26, [.16, .79, .02], undefined, null, 0, 8); F.box('#efe8d6', .24, .06, .3, [.4, .79, 0]); return F; },
  behandlung: () => { const F = new Form(); F.box(HOLZ, .85, .1, 2.05, [0, .78, 0]); for (const x of [-.34, .34]) for (const z of [-.85, .85]) F.box(HOLZ, .1, .78, .1, [x, 0, z]); F.box(LEIN, .8, .05, 2, [0, .88, 0]); F.box(LEIN, .5, .08, .28, [0, .93, .8]); F.box(HELL, .5, .05, .7, [.85, .74, .3]); F.box(HOLZ, .08, .74, .08, [.85, 0, .3]); for (let i = 0; i < 5; i++) F.box('#b5b9bd', .02, .015, .22, [.68 + i * .08, .8, .3], [0, .1, 0]); return F; },
  brunnen: () => { const F = new Form(); F.zyl('#a8977f', 1.05, 1.15, .75, [0, 0, 0], undefined, null, 0, 14); F.zyl('#3c5a64', .82, .82, .02, [0, .75, 0], undefined, null, 0, 14); for (const s of [-1, 1]) F.box(HOLZ, .12, 2.1, .12, [s * 1, 0, 0]); F.box(HOLZ, 2.3, .12, .12, [0, 2.05, 0]); F.zyl(HELL, .16, .13, .26, [.1, 1.2, 0]); F.zyl('#c9b27a', .012, .012, .65, [.1, 1.44, 0], undefined, null, 0, 4); return F; },
  // Tiere
  pferd: () => pferd(new Form(), { zaum: 1 }), gesattelt: () => pferd(new Form(), { sattel: 1, zaum: 1 }),
  reiter: () => { const F = pferd(new Form(), { sattel: 1, zaum: 1 }), G = new Form(); mensch(G, { tunika: '#9a3324', panzer: 1, helm: 1, mantel: '#5d4a35' }, .68, true); G.zyl(HOLZ, .016, .016, 2.5, [.32, 1.2, .2]); G.add(new THREE.ConeGeometry(.04, .2, 5), EISEN, [.32, 3.8, .2]); G.add(new THREE.CylinderGeometry(.36, .36, .05, 14), '#31566b', [-.4, 1.72, .1], [0, 0, Math.PI / 2], [1, 1, .72]); G.kug(GOLD, .08, [-.44, 1.72, .1]); F.l.push(...G.l); return F; },
  gespann: () => { const F = wagen(new Form(), -1.6); for (const s of [-1, 1]) pferd(F, { maultier: 1, zaum: 1 }, 1.6, s * .48); F.box(HOLZ, 1.4, .08, .09, [0, 1.42, 2]); const G = new Form(); mensch(G, { tunika: '#8b7248' }, .12, true); for (const g of G.l) g.translate(0, 0, -.7); F.l.push(...G.l); for (let i = 0; i < 7; i++) F.kug('#bfa36d', .27, [(i % 2 - .5) * .62, 1.05 + (i > 5 ? .3 : 0), -2.5 + (i >> 1) * .52], [1.1, .75, .9]); return F; },
  hund: () => { const F = new Form(); F.kug('#6d4f35', .15, [0, .4, 0], [.8, .85, 1.9]); F.kug('#6d4f35', .1, [0, .56, .3], [.85, .9, 1.3]); for (const s of [-1, 1]) for (const z of [-.18, .18]) F.zyl('#6d4f35', .03, .025, .36, [s * .07, 0, z]); F.zyl('#6d4f35', .015, .03, .28, [0, .42, -.26], [-.9, 0, 0]); return F; },
  huhn: () => { const F = new Form(); F.kug('#a4632f', .11, [0, .17, 0], [.8, .85, 1.3]); F.kug('#a4632f', .05, [0, .3, .12]); F.box('#b52a1c', .015, .05, .05, [0, .33, .12]); F.box('#54321a', .03, .12, .1, [0, .2, -.15], [-.5, 0, 0]); return F; },
  // Kaserne
  stockbett: () => { const F = new Form(); for (const x of [-.36, .36]) for (const z of [-.93, .93]) F.box(HOLZ, .07, 1.45, .07, [x, 0, z]); for (const y of [.32, 1.05]) { F.box(HELL, .76, .07, 1.9, [0, y, 0]); F.box(STROH, .7, .1, 1.82, [0, y + .07, 0]); F.box('#ffffff', .72, .05, 1.25, [0, y + .16, -.27], undefined, null, 1); F.box(LEIN, .5, .09, .28, [0, y + .16, .74]); } return F; },
  schildwand: () => { const F = new Form(); F.box(HOLZ, 1.7, .06, .3, [0, .02, 0]); for (let i = 0; i < 3; i++) { F.add(new THREE.CylinderGeometry(.42, .42, 1.02, 7, 1, true, -.7, 1.4), ROT, [-.55 + i * .56, .6, -.33], [-.1, 0, 0]); F.kug(GOLD, .08, [-.55 + i * .56, .62, .1]); F.box(GOLD, .05, .8, .012, [-.55 + i * .56, .2, .098], [-.1, 0, 0]); } return F; },
  pilenstand: () => { const F = new Form(); F.box(HOLZ, 1.1, .06, .1, [0, 1, 0]); for (const s of [-1, 1]) F.box(HOLZ, .06, 1.06, .1, [s * .5, 0, 0]); for (let i = 0; i < 6; i++) { F.zyl(HELL, .016, .018, 1.3, [-.4 + i * .16, 0, .12], [-.1, 0, 0], null, 0, 5); F.zyl(EISEN, .006, .008, .6, [-.4 + i * .16, 1.29, -.01], [-.1, 0, 0], null, 0, 4); } return F; },
  helmbrett: () => { const F = new Form(); F.box(HELL, 1.3, .05, .3, [0, 1.6, 0]); for (let i = 0; i < 4; i++) { F.add(new THREE.SphereGeometry(.13, 9, 5, 0, 6.3, 0, 1.6), '#b0a27c', [-.45 + i * .3, 1.67, 0]); F.box('#a3a7ab', .26, .4, .1, [-.45 + i * .3, 1.12, -.06]); } return F; },
  herd: () => { const F = new Form(); F.box('#8a7a68', 1, .22, .8); F.box('#2a211b', .7, .03, .52, [0, .22, 0]); F.add(new THREE.ConeGeometry(.16, .2, 6), '#ff8a2c', [0, .33, 0]); F.zyl('#3a3a3a', .15, .1, .18, [.22, .3, .08]); return F; },
  // Vorräte
  amphore: () => { const F = new Form(); F.zyl(TON, .13, .04, .45, [0, 0, 0], undefined, null, 0, 9); F.zyl(TON, .07, .13, .18, [0, .45, 0], undefined, null, 0, 9); F.zyl(TON, .055, .05, .22, [0, .63, 0], undefined, null, 0, 7); for (const s of [-1, 1]) F.add(new THREE.TorusGeometry(.08, .016, 4, 7, 3.1), TON, [s * .06, .7, 0], [0, 0, -s * 1.57]); return F; },
  fass: () => { const F = new Form(); F.zyl(HELL, .38, .32, .5, [0, 0, 0], undefined, null, 0, 12); F.zyl(HELL, .32, .38, .5, [0, .5, 0], undefined, null, 0, 12); for (const y of [.12, .42, .52, .82]) F.zyl(EISEN, y > .5 ? .378 - (y - .5) * .1 : .335 + y * .1, y > .5 ? .385 - (y - .5) * .1 : .33 + y * .1, .05, [0, y, 0], undefined, null, 0, 12); return F; },
  sack: () => { const F = new Form(); F.kug('#c2a673', .3, [0, .26, 0], [.95, .9, .8]); F.zyl('#c2a673', .1, .07, .12, [0, .5, 0], undefined, null, 0, 7); return F; },
  sackstapel: () => { const F = new Form(); for (let y = 0; y < 4; y++) for (let i = 0; i < 4 - (y > 2 ? 1 : 0); i++) for (let k = 0; k < 2; k++) F.kug(['#c2a673', '#b5986a', '#cdb482'][(y * 3 + i + k) % 3], .34, [-.9 + i * .6 + (y % 2) * .12, .2 + y * .34, (k - .5) * .72], [.95, .62, 1.05], null, 0, 7); return F; },
  kiste: () => { const F = new Form(); F.box(HELL, .8, .55, .55); for (const s of [-1, 1]) { F.box(HOLZ, .07, .57, .58, [s * .3, 0, 0]); } return F; },
  korb: () => { const F = new Form(); F.zyl('#a8854b', .28, .2, .38, [0, 0, 0], undefined, null, 0, 10); F.kug('#7f9247', .22, [0, .38, 0], [1, .45, 1]); return F; },
  truhe: () => { const F = new Form(); F.box('#6d4526', 1, .5, .5); F.box('#7b5130', 1.04, .1, .54, [0, .5, 0]); for (const s of [-1, 1]) F.box(EISEN, .05, .62, .56, [s * .32, 0, 0]); F.box(GOLD, .1, .12, .03, [0, .38, .27]); return F; },
  holzstapel: () => { const F = new Form(); for (let y = 0; y < 4; y++) for (let i = 0; i < 5 - y; i++) F.add(new THREE.CylinderGeometry(.13, .13, 3.6, 7), i % 2 ? '#8d6a46' : '#7a5838', [(i - (4 - y) / 2) * .27, .13 + y * .23, 0], [Math.PI / 2, 0, 0]); return F; },
  balken: () => { const F = new Form(); for (let y = 0; y < 3; y++) for (let i = 0; i < 4; i++) F.box(i % 2 ? '#c29a63' : '#b58c56', .26, .24, 5.2, [(i - 1.5) * .32, y * .29, (i % 3) * .15]); return F; },
  steine: () => { const F = new Form(); for (let y = 0; y < 3; y++) for (let i = 0; i < 4 - y; i++) for (let k = 0; k < 2; k++) F.box(['#a07f6b', '#b08d76', '#947462'][(i + y + k) % 3], .46, .27, .4, [(i - (3 - y) / 2) * .5, y * .28, (k - .5) * .45]); return F; },
  // Möbel
  tisch: () => { const F = new Form(); F.box(HELL, 1.4, .06, .75, [0, .72, 0]); for (const x of [-.6, .6]) for (const z of [-.3, .3]) F.box(HOLZ, .07, .72, .07, [x, 0, z]); F.zyl(TON, .06, .05, .12, [.3, .78, .1]); F.box('#e8dcbe', .3, .02, .22, [-.25, .78, 0], [0, .3, 0]); return F; },
  schreibpult: () => { const F = new Form(); F.box(HELL, 1.3, .05, .65, [0, .74, 0]); for (const x of [-.55, .55]) F.box(HOLZ, .06, .74, .55, [x, 0, 0]); for (let i = 0; i < 3; i++) F.add(new THREE.CylinderGeometry(.035, .035, .32, 7), '#eadfc4', [-.35 + i * .13, .825, .1], [0, 0, Math.PI / 2 - .3]); F.box('#4a2f1b', .3, .02, .2, [.3, .79, .05]); F.box(HOLZ, .42, .44, .36, [0, 0, -.7]); return F; },
  rollenregal: () => { const F = new Form(); for (const x of [-.8, 0, .8]) F.box(HOLZ, .05, 1.9, .36, [x, 0, 0]); for (let y = 0; y < 5; y++) { F.box(HELL, 1.62, .04, .36, [0, y * .44 + .1, 0]); if (y < 4) for (let i = 0; i < 11; i++) if ((i * 7 + y * 3) % 5) F.add(new THREE.CylinderGeometry(.045, .045, .3, 6), (i + y) % 3 ? '#eadfc4' : '#d8c49b', [-.72 + i * .144, y * .44 + .19 + (i % 2) * .05, 0], [Math.PI / 2, 0, 0]); } return F; },
  hocker: () => { const F = new Form(); F.box(HELL, .4, .05, .34, [0, .42, 0]); for (const s of [-1, 1]) F.box(HOLZ, .05, .42, .3, [s * .15, 0, 0]); return F; },
  bank: () => { const F = new Form(); F.box(HELL, 1.8, .06, .32, [0, .42, 0]); for (const s of [-1, 1]) F.box(HOLZ, .06, .42, .28, [s * .75, 0, 0]); return F; },
  bett: () => { const F = new Form(); F.box(HOLZ, 1.1, .3, 2.1, [0, .12, 0]); F.box(LEIN, 1.02, .16, 2, [0, .42, 0]); F.box('#ffffff', 1.12, .07, 1.35, [0, .56, -.35], undefined, null, 1); F.box(LEIN, .75, .13, .35, [0, .57, .76]); F.box(HOLZ, 1.1, .85, .07, [0, .1, 1.05]); return F; },
  liege: () => { const F = new Form(); F.box(HOLZ, .8, .08, 2, [0, .36, 0]); for (const x of [-.35, .35]) for (const z of [-.9, .9]) F.box(HOLZ, .06, .36, .06, [x, 0, z]); F.box(LEIN, .76, .1, 1.94, [0, .44, 0]); return F; },
  kline: () => { const F = new Form(); F.box('#6d4526', .95, .34, 2.1, [0, .08, 0]); F.box('#ffffff', .95, .14, 2.05, [0, .42, 0], undefined, null, 1); F.kug('#d8b75a', .17, [0, .64, .78], [2, .9, .9]); F.box(GOLD, .97, .04, 2.12, [0, .36, 0]); return F; },
  rundtisch: () => { const F = new Form(); F.zyl('#cdbfa8', .5, .5, .05, [0, .5, 0], undefined, null, 0, 14); F.zyl('#8d7b62', .06, .1, .5); F.zyl('#b8bcc0', .2, .08, .06, [.08, .55, 0], undefined, null, 0, 10); F.kug('#7d2a3c', .05, [.06, .62, .02]); F.kug('#93a24a', .05, [.14, .62, -.04]); F.zyl(TON, .05, .04, .13, [-.24, .55, .1]); return F; },
  kohle: () => { const F = new Form(); F.zyl('#4b4038', .3, .16, .24, [0, .4, 0], undefined, null, 0, 10); for (let i = 0; i < 3; i++) F.zyl('#4b4038', .02, .02, .45, [Math.cos(i * 2.1) * .17, 0, Math.sin(i * 2.1) * .17]); F.kug('#ff7b2a', .22, [0, .6, 0], [1, .35, 1]); return F; },
  leuchter: () => { const F = new Form(); F.zyl('#7b6234', .02, .02, 1.3); F.zyl('#7b6234', .16, .19, .04); F.zyl('#7b6234', .12, .08, .04, [0, 1.3, 0]); F.kug('#ffc35a', .035, [0, 1.39, 0], [1, 1.7, 1]); return F; },
  // Handwerk
  amboss: () => { const F = new Form(); F.zyl('#6e4d30', .27, .3, .52); F.box('#54575b', .22, .2, .46, [0, .52, 0]); F.add(new THREE.ConeGeometry(.09, .25, 6), '#54575b', [0, .64, .34], [Math.PI / 2, 0, 0]); F.box('#ff8a3a', .04, .03, .3, [0, .72, .03]); return F; },
  esse: () => { const F = new Form(); F.box('#8a6f5a', 1.9, .82, 1.3); F.box('#2b211b', 1.3, .05, .8, [0, .82, 0]); F.kug('#ff6a1e', .4, [0, .86, 0], [1.2, .3, .8]); F.kug('#ffb347', .22, [0, .92, 0], [1.2, .4, .9]); F.box('#75604f', 1.9, 1.3, .22, [0, .8, -.6]); F.add(new THREE.ConeGeometry(.3, 1, 8), LEDER, [1.45, .75, 0], [0, 0, Math.PI / 2]); return F; },
  werkbank: () => { const F = new Form(); F.box(HELL, 2.6, .1, .8, [0, .82, 0]); for (const x of [-1.1, 1.1]) for (const z of [-.3, .3]) F.box(HOLZ, .12, .82, .12, [x, 0, z]); F.box('#c9a56b', .16, .09, 1.1, [-.5, .92, 0], [0, 1.2, 0]); F.box(EISEN, .3, .03, .08, [.3, .92, .2]); F.box(HOLZ, .04, .04, .35, [.75, .92, 0], [0, .5, 0]); F.box('#54575b', .1, .08, .14, [.82, .92, -.15], [0, .5, 0]); F.kug('#dcc18c', .25, [.2, .03, .7], [1.4, .25, 1]); return F; },
  radlager: () => { const F = new Form(); for (let i = 0; i < 4; i++) rad(F, [i * .22 - .3, .68, 0], .6); return F; },
  wagen: () => { const F = wagen(new Form()); return F; },
  geschuetz: () => { const F = new Form(); F.box(HOLZ, .12, .8, .12, [0, 0, 0]); for (let i = 0; i < 3; i++) F.zyl(HOLZ, .04, .04, .85, [Math.sin(i * 2.1) * .4, 0, Math.cos(i * 2.1) * .4], [-Math.cos(i * 2.1) * .5, 0, Math.sin(i * 2.1) * .5]); F.box(HELL, .14, .12, 1.7, [0, .86, .1], [-.08, 0, 0]); F.box(EISEN, .8, .34, .1, [0, .84, .75]); for (const s of [-1, 1]) { F.zyl('#c9b27a', .07, .07, .42, [s * .3, .8, .75]); F.box(HOLZ, .5, .05, .05, [s * .58, .98, .6], [0, s * .45, 0]); } return F; },
  uebungspfahl: () => { const F = new Form(); F.zyl(HOLZ, .1, .12, 1.8, [0, 0, 0]); F.zyl(STROH, .17, .17, .7, [0, .9, 0], undefined, null, 0, 9); return F; },
  // Kult, Hof, Straße
  aquila: () => { const F = zeichen(new Form(), 'adler'); F.box('#b9b0a0', .7, .5, .7); return F; }, signum: () => zeichen(new Form(), 'signum'), vexillum: () => zeichen(new Form(), 'fahne'),
  statue: () => { const F = new Form(), S = '#d8d2c4'; F.box('#a99f8e', 1.1, 1.1, 1.1); for (const s of [-1, 1]) F.zyl(S, .1, .08, .9, [s * .13, 1.1, 0]); F.zyl(S, .2, .32, .55, [0, 1.75, 0]); F.zyl(S, .27, .22, .6, [0, 2.2, 0], undefined, null, 0, 9, [1, 1, .7]); F.kug(S, .15, [0, 3, 0], [.9, 1.1, 1]); F.zyl(S, .06, .05, .7, [.27, 2.7, 0], [.6, 0, -.9]); F.zyl(S, .06, .05, .65, [-.28, 2.05, 0], [0, 0, .12]); return F; },
  altar: () => { const F = new Form(); F.box('#bdb4a4', .8, .18, .7); F.box('#c9c1b2', .6, .8, .5, [0, .18, 0]); F.box('#bdb4a4', .76, .16, .66, [0, .98, 0]); F.kug('#ff8a2c', .12, [0, 1.17, 0], [1, .8, 1]); return F; },
  ofen: () => { const F = new Form(); F.add(new THREE.SphereGeometry(1.25, 12, 6, 0, 6.3, 0, 1.57), '#a08468', [0, .3, 0], undefined, [1, .95, 1]); F.zyl('#8f7a66', 1.3, 1.4, .34, [0, 0, 0], undefined, null, 0, 12); F.box('#2b1d14', .6, .5, .3, [0, .34, 1.08]); F.box('#ff7a26', .42, .16, .1, [0, .34, 1.2]); F.box('#8f7a66', 1, .3, .9, [0, 0, 1.6]); return F; },
  brotkorb: () => { const F = new Form(); F.zyl('#a8854b', .4, .3, .25, [0, 0, 0], undefined, null, 0, 10); for (let i = 0; i < 5; i++) F.kug('#b98043', .14, [Math.cos(i * 1.3) * .2, .28, Math.sin(i * 1.3) * .2], [1, .5, 1]); return F; },
  beet: () => { const F = new Form(); F.box('#4a3626', 1.4, .14, 5); for (let i = 0; i < 11; i++) for (const s of [-1, 1]) F.kug(['#5f7a3a', '#7c8f4a', '#8a7a9c', '#4f6e3c'][(i * 3 + s + 1) % 4], .2, [s * .34, .24, -2.25 + i * .45], [1, .8, 1], null, 0, 6); return F; },
  busch: () => { const F = new Form(); F.kug('#51692f', .4, [0, .32, 0], [1, .85, 1]); F.kug('#5f7a3a', .28, [.22, .45, .1]); return F; },
  verhau: () => { const F = new Form(); for (let i = 0; i < 6; i++) F.zyl('#5e4932', .01, .035, .75 + (i % 3) * .2, [0, 0, 0], [(i % 3 - 1) * .55 + .35, i * 1.05, (i % 2 - .5) * .8], null, 0, 4); return F; },
  anbinder: () => { const F = new Form(); F.box(HOLZ, 4, .1, .1, [0, 1, 0]); for (const x of [-1.9, 0, 1.9]) F.box(HOLZ, .12, 1.05, .12, [x, 0, 0]); F.box(HOLZ, 3, .35, .45, [0, .1, .45]); F.box(STROH, 2.9, .08, .38, [0, .42, .45]); return F; },
  heu: () => { const F = new Form(); F.add(new THREE.SphereGeometry(1.1, 9, 5, 0, 6.3, 0, 1.57), STROH, [0, 0, 0], undefined, [1.1, 1.25, 1]); return F; },
  trog: () => { const F = new Form(); F.box('#8b7f6e', 2.2, .5, .7); F.box('#5d8894', 2, .02, .5, [0, .5, 0]); return F; },
  laterne: () => { const F = new Form(), p = (y, z = .12) => [.3, y, z]; F.zyl('#8a6a34', .075, .08, .03, p(.56)); F.zyl('#8a6a34', .05, .08, .05, p(.78)); F.zyl('#ffb347', .055, .055, .19, p(.59)); for (let i = 0; i < 3; i++) F.zyl('#8a6a34', .007, .007, .2, [.3 + Math.cos(i * 2.1) * .07, .59, .12 + Math.sin(i * 2.1) * .07], undefined, null, 0, 4); F.add(new THREE.TorusGeometry(.06, .007, 4, 9, 3.14), '#8a6a34', p(.83)); return F; },
  wachfeuer: () => { const F = new Form(); for (let i = 0; i < 6; i++) F.zyl('#4a3322', .05, .06, .75, [Math.sin(i * 1.05) * .38, .05, Math.cos(i * 1.05) * .38], [-Math.cos(i * 1.05) * .95, 0, Math.sin(i * 1.05) * .95], null, 0, 6); for (let i = 0; i < 7; i++) F.kug('#8a7f72', .13, [Math.sin(i * .9) * .68, .06, Math.cos(i * .9) * .68], [1, .7, 1], null, 0, 6); F.add(new THREE.ConeGeometry(.24, .65, 7), '#ff8a2c', [0, .42, 0]); F.add(new THREE.ConeGeometry(.12, .42, 6), '#ffc04a', [.1, .4, .08]); return F; },
  // Bäume
  kiefer: () => { const F = new Form(); F.zyl('#8a5a3a', .14, .28, 7, [0, 0, 0], undefined, null, 0, 7); for (let i = 0; i < 6; i++) { const a = i * 2.4, r = i ? 1.3 : 0; F.add(new THREE.IcosahedronGeometry(1.5 + (i % 3) * .35, 1), ['#3d5a3a', '#466541', '#35513a'][i % 3], [Math.cos(a) * r, 7 + (i % 4) * .8, Math.sin(a) * r], undefined, [1.15, .6, 1.15], null, .5); } return F; },
  birke: () => { const F = new Form(); F.zyl('#d9d4c8', .07, .14, 5.5, [0, 0, 0], undefined, null, 0, 6); for (let i = 0; i < 5; i++) { const a = i * 2.4; F.add(new THREE.IcosahedronGeometry(1.15, 1), i % 2 ? '#7f9a4c' : '#8fa858', [Math.cos(a) * .8, 4.4 + i * .75, Math.sin(a) * .8], undefined, [1, 1, 1], null, .5); } return F; },
  strauch: () => { const F = new Form(); for (let i = 0; i < 4; i++) F.add(new THREE.IcosahedronGeometry(.9, 1), i % 2 ? '#5d7a3d' : '#6c8845', [Math.cos(i * 1.7) * .8, .7 + (i % 2) * .4, Math.sin(i * 1.7) * .8], undefined, [1, .8, 1], null, .5); return F; }
};
const lager = {}; export const ding = n => (lager[n] ??= D[n]().fertig());
export const dinge = Object.keys(D);
