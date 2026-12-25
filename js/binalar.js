// BAŞKAN'a özel yapılar: konut, enerji, kamu, devlet ve anıtlar. Kademe t = 0..4 (bina seviyesi − 1), v = görünüm çeşidi.
// Her çizim fonksiyonu tabela listesi döndürür; b.anim içindeki parçalar sahnede hareket eder (kanat, bayrak, roket, duman).
import * as T from 'three';
import { Builder } from './build.js';
import { F as TEMEL, sign, ground, planter, goldTrim, home, palm, tri, disc } from './binalar-temel.js';

const CIM = 0x86c25a, TAS = 0xe3d9c6, TAS2 = 0xcdbfa8, ALTIN = 0xf2bb3f, BEYAZ = 0xf4f3ee, KOYU = 0x2a3440, CAM = 0x5f93b4, BX = new T.BoxGeometry(1, 1, 1);
const cache = {}, memo = (k, f) => cache[k] ??= f();
const lathe = (k, pts, seg = 28) => memo(k, () => { const g = new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), seg); return g; });
const sogutma = () => lathe('sog', [[1, 0], [.86, .25], [.7, .55], [.64, .78], [.68, 1], [.6, 1], [.56, .78], [.6, .5]], 30);
const anim = (b, t, x, y, z, s = 1, o = {}) => { (b.anim ??= []).push({ t, x: x + b.off[0], y: y + b.off[1], z: z + b.off[2], s, ...o }); };
const direk = (b, x, y, z, h = 3.6) => { b.cyl(.03, .05, h, 0xdfe3e6, x, y, z, 8).ball(.07, ALTIN, x, y + h + .04, z, 1, 1); anim(b, 'bayrak', x, y + h - .62, z, 1); };
const araba = (b, x, z, c, ry = 0) => { const s = b.surf; b.surf = 7; b.box(.6, .22, 1.4, c, x, .2, z, ry).box(.5, .2, .7, 0x1c2630, x, .42, z - .05, ry); b.surf = s; };
const kapi = (b, w, h, x, y, z, c = KOYU) => b.box(w + .2, h + .1, .08, 0xf4f1e8, x, y, z).pane(w, h, .06, x, y, z + .03, 0x6f94a6, .2).box(.03, h, .09, c, x, y, z + .03);
/** Cam kule: ince döşeme bantları arasında tam boy pencereler */
function kule(b, w, d, fl, x, y, z, o = {}) { const fh = o.fh ?? .92; b.mass(w, fl * fh, d, x, y, z, { wall: o.wall ?? 0x24394c, trim: o.trim ?? 0xe6ebef, glass: o.glass ?? 0x4f8fb8, floors: fl, cols: o.cols ?? Math.round(w / .85), colsD: o.colsD ?? Math.round(d / .85), wh: .78, gap: .1, sill: false, band: o.band ?? true }); return y + fl * fh; }
const sutun = (b, n, x0, x1, y, z, h, r = .17) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1); b.box(r * 3, .12, r * 3, 0xffffff, x, y, z).cyl(r * .84, r, h - .26, 0xf7f4ec, x, y + .12, z, 14).box(r * 3, .14, r * 3, 0xffffff, x, y + h - .14, z); } };
const merdiven = (b, w, n, x, y, z, c = 0xf3efe6, st = .28) => { for (let i = 0; i < n; i++) b.box(w, .14, st * (n - i), c, x, y + i * .14, z + st * (n - i) / 2); };

const YENI = {
  // ---------- konut ----------
  mahalle(b, t, v) {
    b.slab(9.4, 9.4, .06, 0x8fc863, 0, 0, 0, .9).box(1, .03, 9.2, 0xe8d6b0, 0, .05, 0).box(9.2, .03, .9, 0xe8d6b0, 0, .05, 0);
    const yer = [[-2.45, -2.5], [2.45, -2.5], [2.45, 2.3], [-2.45, 2.3]]; yer.forEach(([x, z], i) => { if (i === 3 && t < 1) return; home(b, x, z, v * 7 + i * 5 + 1, t >= 4 ? 2 : t >= 2 ? 1 : 0); });
    if (t < 1) { b.slab(3, 2, .1, 0xc9a26d, -2.6, .05, 2.4, .3); for (let i = 0; i < 5; i++) b.bush(-3.6 + i * .5, .1, 2.4, .8, [0xffd23f, 0xff6f91][i % 2]); }
    b.tree(-4.1, .05, 0, .8, v % 5).tree(4.2, .05, .1, .75, (v + 1) % 5).tree(0, .05, 4.2, .75, 3).tree(.2, .05, -4.3, .85, (v + 2) % 5);
    for (const [x, z] of [[-4.2, 4.2], [4.2, 4.1], [-4.2, -4.2]]) b.bush(x, .05, z, 1, [0xff6f91, 0xffd23f, 0xffffff][v % 3]);
    if (t >= 3) b.slab(1.6, 1.1, .1, 0xf4f0ea, .1, .06, .1, .2).slab(1.3, .8, .13, 0x43c1e6, .1, .06, .1, .15); araba(b, -.3 + (v % 2) * .6, 3, [0xb3202c, 0xe9ebed, 0x2c5e8a, 0x1c1f24][v % 4]); return [];
  },
  apartman(b, t, v) {
    const P = [[0xe7ddc9, 0xffffff, 0xb5593c], [0xc97b5a, 0xfff0d8, 0x7c3f2a], [0xd9e2e8, 0x3d5a73, 0x3d5a73], [0xf3cf9b, 0xffffff, 0x5d7a68]], p = P[v % 4], q = P[(v + 1) % 4], f1 = 4 + t * 2, f2 = 3 + Math.round(t * 1.5);
    b.slab(9.4, 9.4, .08, 0xd8d3c8, 0, 0, 0, .9).slab(4.2, 4, .11, 0x7fc455, 2.2, 0, 2.2, .6);
    b.box(5.4, .7, 3.6, 0x59636d, -1.6, .08, -2.6).mass(5.2, f1 * .95, 3.4, -1.6, .78, -2.6, { wall: p[0], trim: p[1], glass: CAM, floors: f1, cols: 5, colsD: 3, sill: false }).roofKit(5.2, 3.4, .78 + f1 * .95, -1.6, -2.6, { c: p[2] });
    b.mass(3.2, f2 * .95, 4.2, -2.6, .08, 2, { wall: q[0], trim: q[1], glass: CAM, floors: f2, cols: 3, colsD: 4, sill: false }).roofKit(3.2, 4.2, .08 + f2 * .95, -2.6, 2, { c: q[2], solar: false });
    for (let k = 0; k < f1; k++) for (const u of [-1.6, 1.6]) b.balcony(1.1, -1.6 + u, .78 + k * .95, -.9, 'z', { glass: v % 2, c: p[1] }); for (let k = 1; k < f2; k++) b.balcony(1.3, -1, .08 + k * .95, 2, 'x', { glass: !(v % 2), c: q[1] });
    b.box(1.2, .08, .9, p[2], 0, 1.5, -.5); kapi(b, .8, 1.2, 0, .1, -.86);
    b.cyl(.7, .7, .06, 0xd97b52, 2.4, .1, 2.4, 20).box(.08, 1, .08, 0xc94c4c, 2, .1, 1.1).box(.08, 1, .08, 0xc94c4c, 3, .1, 1.1).box(1.1, .07, .07, 0xc94c4c, 2.5, 1.05, 1.1).box(.3, .05, .2, 0x2d8bba, 2.5, .45, 1.1);
    b.tree(3.9, .08, 3.9, .9, v % 5).tree(1, .08, 3.9, .8, (v + 3) % 5).tree(3.9, .08, .3, .85, 1).tree(3.6, .08, -4, .95, (v + 1) % 5).tree(1.6, .08, -4.1, .7, 4); araba(b, 2, -1.6, 0xe9ebed, 1.57); araba(b, 3.9, -1.8, 0x1f3a5f); b.lamp(4.3, .08, 1.9, 2.4); return [];
  },
  rezidans(b, t, v) {
    const f1 = 13 + t * 4, f2 = 9 + t * 3, P = [[0x24394c, 0xe6ebef, 0x4f8fb8], [0x3b3f46, 0xd9b77a, 0x6d93a8], [0xe9ecee, 0x51606d, 0x5aa0c4], [0x2e4a4a, 0xdfe8e4, 0x5fa9a4]], p = P[v % 4], q = P[(v + 2) % 4];
    b.slab(9.4, 9.4, .12, 0xd6dde6, 0, 0, 0, .9).slab(8, 8, .5, 0xe9e6df, 0, .06, 0, .8); b.surf = 7;
    let y = kule(b, 4.2, 3.8, Math.round(f1 * .6), -1.7, .56, -1.7, { wall: p[0], trim: p[1], glass: p[2] }); b.box(4.4, .18, 4, p[1], -1.7, y, -1.7); y = kule(b, 3.5, 3.1, Math.round(f1 * .4), -1.9, y + .18, -1.9, { wall: p[0], trim: p[1], glass: p[2] }); b.box(3.7, .5, 3.3, p[0], -1.9, y, -1.9).box(2.2, .6, 1.8, 0x59646d, -1.9, y + .5, -1.9).cyl(.03, .06, 2.6, 0xdfe5ea, -2.6, y + 1.1, -2.4, 6).glow(.09, 0xff3b30, -2.6, y + 3.8, -2.4);
    y = kule(b, 3, 3.4, f2, 2.1, .56, 1.5, { wall: q[0], trim: q[1], glass: q[2] }); b.box(3.2, .2, 3.6, q[1], 2.1, y, 1.5); if (t >= 2) b.slab(2.2, 2.6, .12, 0x43c1e6, 2.1, y + .2, 1.5, .3);
    delete b.surf; for (let k = 3; k < f2; k += 1) b.balcony(1.2, 2.1, .56 + k * .92, 3.2, 'z', { glass: 1, c: q[1] });
    b.slab(3, 2, .1, 0x43c1e6, -2.2, .5, 2.4, .4).lounger(-3.4, .56, 3.6, .2).lounger(-2.8, .56, 3.6, .2).lounger(-2.2, .56, 3.6, .2); b.tree(-4, .1, 4, .8, 5 % 5).tree(4.1, .1, -4, .9, 1).tree(1.9, .5, -2.7, .8, 0).tree(3.4, .5, -2.4, .75, 3); palm(b, .1, 3.5, .8, .5); palm(b, -.4, 1.2, .75, .5); return [];
  },
  // ---------- üretim ----------
  ciftlik(b, t, v) {
    b.slab(9.4, 9.4, .06, 0x9acb6b, 0, 0, 0, .9); b.surf = 3; b.slab(5.4, 8.6, .1, 0x7a5a38, 1.8, 0, 0, .25); delete b.surf;
    const ur = [[0xd9b13b, .5], [0x6fae3d, .34], [0xc9d06a, .42]][v % 3]; b.surf = 3; for (let i = 0; i < 11; i++) b.box(.28, ur[1], 8.2, ur[0], -.55 + i * .47, .1, 0); delete b.surf;
    b.box(3, 1.9, 3.6, 0xa8382e, -2.9, .06, -2.4).roof(3.9, 1.5, 3.4, 0x5b4a42, -2.9, 1.96, -2.4, Math.PI / 2).box(1.3, 1.5, .08, 0xf4efe4, -2.9, .1, -.58).box(.08, 1.5, .1, 0xa8382e, -2.9, .1, -.56).put(BX, 0xf4efe4, -2.9, 2.4, -.55, .7, .7, .06, 0, 0, Math.PI / 4);
    for (let i = 0; i < 1 + (t >= 1) + (t >= 3); i++) b.cyl(.55, .55, 2.8 + (i % 2) * .5, 0xdfe5ea, -4 + i * 1.2, .06, 1, 18).dome(.55, 0xb9c4cc, -4 + i * 1.2, 2.86 + (i % 2) * .5, 1, .7);
    if (t >= 2) b.box(2.6, 1.3, 1.6, 0xf4efe4, -2.9, .06, 2.9).roof(3, .9, 2, 0xb5593c, -2.9, 1.36, 2.9).pane(.5, .5, .05, -3.4, .6, 3.72).pane(.5, .5, .05, -2.4, .6, 3.72);
    b.surf = 7; b.box(.6, .34, 1, 0x2f8f4e, .1 + t * .8, .36, 1.4).box(.5, .44, .44, 0x1c2630, .1 + t * .8, .66, 1.2).pipe(.24, .7, 0x17181a, .1 + t * .8, .3, 1, 'x', 14).pipe(.15, .6, 0x17181a, .1 + t * .8, .22, 1.8, 'x', 12); delete b.surf;
    for (let i = 0; i < 4; i++) b.pipe(.32, .5, 0xd9b45a, -4.1 + (i % 2) * .7, .38, 4 - Math.floor(i / 2) * .7, 'x', 12);
    for (let i = 0; i < 10; i++) b.box(.07, .5, .07, 0xe9e2d2, -4.45, .06, -4.4 + i * .98); b.box(.04, .06, 8.8, 0xe9e2d2, -4.45, .42, 0).tree(-4, .05, 4.2, .7, 2).tree(-1.2, .05, -4.2, .7, 0); return [];
  },
  sera(b, t) {
    b.slab(9.4, 9.4, .08, 0xd8d3c8, 0, 0, 0, .9); const n = 2 + (t >= 1) + (t >= 3), g = memo('serat', () => new T.CylinderGeometry(1, 1, 1, 20, 1, false, -Math.PI / 2, Math.PI).toNonIndexed());
    for (let i = 0; i < n; i++) { const z = -3.2 + i * 2.1; b.box(7.2, .35, 1.9, 0xf4f3ee, -.6, .08, z).put(g, 0x9fd8c4, -.6, .4, z, .94, 7.1, 1.35, 0, 0, Math.PI / 2, .3); for (let k = 0; k <= 8; k++) b.put(memo('kem', () => new T.TorusGeometry(1, .035, 5, 18, Math.PI)), 0xffffff, -4.15 + k * .888, .4, z, .97, 1.38, .97, Math.PI / 2); }
    b.mass(1.4, 2 + t * .4, 3, 3.8, .08, -2.6, { wall: BEYAZ, trim: 0x2e8b57, floors: 2, sill: false }).cyl(.5, .5, 1.8, 0x7fb6c9, 3.8, .08, .4, 16).cyl(.5, .5, 1.8, 0x7fb6c9, 3.8, .08, 1.7, 16); for (let i = 0; i < 3; i++) b.box(1.2, .5, .7, [0x6fae3d, 0xe94f37, 0xf6a21e][i], -3 + i * 1.6, .08, 4); b.tree(4.2, .08, 4.1, .8, 1).lamp(3, .08, 3.6, 2.4); return [];
  },
  maden(b, t) {
    b.surf = 4; b.slab(9.4, 9.4, .1, 0xb08a5c, 0, 0, 0, .9); const kh = [0x9c7446, 0x87623a, 0x725230, 0x5f4427]; for (let i = 0; i < 4; i++) b.cyl(2.9 - i * .55, 3.2 - i * .55, .32, kh[i], 1.3, .08 + i * .3, 1.4, 11); delete b.surf;
    b.surf = 0; for (let i = 0; i < 26; i++) b.ball(.16 + b.rnd() * .24, [0x4a4540, 0x5d564e, 0x8a6a3a, 0x3b3835][i % 4], -3.6 + b.rnd() * 2.2, .16, 1.2 + b.rnd() * 2.8, .75, 0); delete b.surf;
    for (const [x, z] of [[-3.4, -3.2], [-1.6, -3.2], [-3.4, -1.6], [-1.6, -1.6]]) b.put(BX, 0x3f4a54, (x - 2.5) * .72 - .7 + 0, 2.4, (z + 2.4) * .72 - 2.4, .16, 4.6, .16, 0, 0, (x + 2.5) * .1); b.box(1.7, .2, 1.7, 0x3f4a54, -2.5, 4.6, -2.4); anim(b, 'cark', -2.5, 5.4, -2.4, .75);
    b.box(3, 1.8, 2.2, 0x8f9aa3, 2.4, .1, -3.2).roof(3.3, .8, 2.5, 0x5b6872, 2.4, 1.9, -3.2).pane(2.2, .5, .05, 2.4, 1, -2.08).put(BX, 0xe3a72a, .2, 1.8, -2.4, 4.6, .14, .5, 0, 0, -.42).box(.12, 1.6, .12, 0x5b6872, .3, .1, -2.4);
    if (t >= 1) b.box(1.6, 1.2, 1.4, 0xc9822b, -3.4, .1, -.2).roof(1.8, .6, 1.6, 0x6b4a2c, -3.4, 1.3, -.2); for (let i = 0; i < 1 + (t >= 2) + (t >= 4); i++) { b.surf = 7; b.box(.9, .5, 1.6, 0xe3a72a, 3.9 - i * 1.3, .4, 3.8 - i * .3).box(.8, .5, .5, 0x22303a, 3.9 - i * 1.3, .86, 4.3 - i * .3).pipe(.28, 1, 0x17181a, 3.9 - i * 1.3, .32, 3.3 - i * .3, 'x', 14).pipe(.28, 1, 0x17181a, 3.9 - i * 1.3, .32, 4.3 - i * .3, 'x', 14); delete b.surf; }
    b.lamp(-4.2, .1, 4.2, 3).lamp(4.3, .1, -4.2, 3); return [sign('MADEN', 2, .5, 2.4, 1.75, -2.05, { bg: '#3f4a54', fg: '#ffd23f' })];
  },
  tekno(b, t) { // teraslı cam kampüs, halka köprü ve sunucu kulesi
    b.slab(9.4, 9.4, .1, 0xd6dde6, 0, 0, 0, .9).slab(4, 3.4, .13, 0x7fc455, 2.3, .02, 2.6, .8); const f = 4 + t * 2; b.surf = 7; let y = .1; for (let i = 0; i < 3; i++) { const w = 5.4 - i * 1.1, n = Math.max(1, Math.round(f / 3)); y = kule(b, w, 4 - i * .7, n, -1.6 + i * .25, y, -2.3, { wall: 0x1d3a4a, trim: 0xeef3f6, glass: 0x4fb3c4 }); b.box(w + .2, .14, 4.2 - i * .7, 0xeef3f6, -1.6 + i * .25, y, -2.3); }
    b.cyl(.04, .06, 1.8, 0xdfe5ea, -1.1, y, -2.3, 6).glow(.09, 0x59e0ff, -1.1, y + 1.9, -2.3); b.cyl(1.7, 1.7, 1.5 + t * .3, 0x1d3a4a, 2.7, .1, -2.4, 30); for (let k = 0; k < 2 + t; k++) b.torus(1.72, .05, 0xeef3f6, 2.7, .4 + k * (1.3 + t * .3) / (2 + t), -2.4, Math.PI / 2); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; b.put(BX, 0x59b9cc, 2.7 + Math.sin(a) * 1.71, .85 + t * .15, -2.4 + Math.cos(a) * 1.71, .5, 1 + t * .3, .04, a, 0, 0, .1 + (i % 6) * .08); } b.dome(1.7, 0xeef3f6, 2.7, 1.6 + t * .3, -2.4, .35);
    b.mass(3.4, 1.7, 2.6, -2.5, .1, 2.2, { wall: 0xeef3f6, trim: 0x2f8fa3, floors: 1, wh: .72, sill: false }); for (let i = 0; i < 3; i++) b.put(BX, 0x15294a, -3.4 + i * .95, 1.98, 2.2, .85, .04, 2, 0, .22); if (t >= 1) b.torus(1.5, .09, 0x59e0ff, 2.3, .5, 2.6, Math.PI / 2).cyl(.5, .6, .4, 0xeef3f6, 2.3, .1, 2.6, 20).ball(.42, 0x59e0ff, 2.3, .95, 2.6, 1, 2); delete b.surf; if (t >= 2) anim(b, 'radar', -3.6, 1.95, 3.1, .5);
    b.tree(3.9, .1, 4, .8, 1).tree(.8, .1, 4.1, .75, 3).tree(4.1, .1, .8, .75, 0).lamp(0, .1, 4.2, 2.4).lamp(4.2, .1, -.2, 2.4); return [sign('TEKNOPARK', 2.6, .5, -2.5, 1.75, 3.54, { bg: '#1d3a4a', fg: '#8fe6f2' })];
  },
  // ---------- enerji ----------
  termik(b, t) {
    ground(b, 0xb9bfc4, 0xa7aeb5); const n = 1 + (t >= 2); for (let i = 0; i < n; i++) { b.put(sogutma(), 0xe4e2db, -2.5 + i * .2, .1, -2.4 + i * 4.3, 1.95, 4.6 + t * .35, 1.95); anim(b, 'duman', -2.5 + i * .2, 4.8 + t * .35, -2.4 + i * 4.3, 1.6, { beyaz: 1 }); }
    b.box(3.6, 3, 3, 0x7d8a94, 2, .1, -2.6).box(3.7, .2, 3.1, 0xe3a72a, 2, 2.3, -2.6); for (let i = 0; i < 6; i++) b.pane(.4, 1.3, .05, .5 + i * .6, .7, -1.08); for (let i = 0; i < 1 + Math.min(2, t); i++) { b.cyl(.26, .34, 6.4, 0xd9d6cc, .9 + i * 1.1, .1, -4.1, 14).cyl(.29, .29, .4, 0xc23b32, .9 + i * 1.1, 5.6, -4.1, 14).cyl(.3, .3, .4, 0xc23b32, .9 + i * 1.1, 4.7, -4.1, 14); anim(b, 'duman', .9 + i * 1.1, 6.7, -4.1, .9); }
    if (n < 2) { b.surf = 0; for (let i = 0; i < 20; i++) b.ball(.2 + b.rnd() * .3, 0x2b2a2a, -3.6 + b.rnd() * 2.4, .12, 1.6 + b.rnd() * 2, .7, 0); delete b.surf; }
    for (let i = 0; i < 3; i++) { const x = 1 + i * 1.25; b.box(.8, .8, .8, 0x9aa5ae, x, .1, 1.3).cyl(.05, .07, .5, 0xcfd6db, x, .9, 1.3, 8).ball(.09, 0x7a4a34, x, 1.42, 1.3, 1, 1); } for (const x of [1, 3.6]) b.box(.1, 3, .1, 0x7b868e, x, .1, 3).box(1.2, .08, .08, 0x7b868e, x, 2.9, 3).box(.9, .08, .08, 0x7b868e, x, 2.4, 3); b.lamp(4.3, .1, 4.3, 2.8);
    return [sign('ENERJİ', 2.2, .5, 2, 2.35, -1, { bg: '#39424e', fg: '#ffd23f' })];
  },
  gunes(b, t) {
    b.slab(9.4, 9.4, .06, 0x9ccc65, 0, 0, 0, .9); const r = 3 + (t >= 1) + (t >= 3); b.surf = 7;
    for (let j = 0; j < r; j++) for (let i = 0; i < 4; i++) { const x = -3.3 + i * 2.05, z = -3.5 + j * 1.75; b.put(BX, 0x15294a, x, .78, z, 1.92, .05, 1.2, 0, .52).put(BX, 0xc9d3da, x, .755, z, 1.98, .03, 1.26, 0, .52); for (let k = -2; k < 3; k++) b.put(BX, 0x5f7fa6, x + k * .38, .812, z, .015, .01, 1.18, 0, .52); b.put(BX, 0x5f7fa6, x, .812, z, 1.9, .01, .015, 0, .52); for (const s of [-.7, .7]) b.box(.06, .7, .06, 0x8a949b, x + s, .06, z); }
    delete b.surf; b.box(1.2, 1, .9, 0xf0efe9, 3.9, .06, 4).box(1.3, .08, 1, 0x4d6b7c, 3.9, 1.06, 4).box(.5, .5, .04, 0xe3a72a, 3.9, .3, 4.46); if (t >= 4) b.cyl(.12, .2, 4.2, 0xe8e6df, -4.1, .06, 4.1, 10).box(.7, .7, .7, 0xffe9a8, -4.1, 4.2, 4.1).glow(.3, 0xfff0c4, -4.1, 4.6, 4.1); b.bush(-4.2, .05, 0, 1).bush(-4.2, .05, -2, 1, 0xffd23f); return [];
  },
  ruzgar(b, t) {
    b.slab(9.4, 9.4, .06, 0x8fc863, 0, 0, 0, .9); const yer = [[-2.4, -2.2, 1], [2.4, 1, .86], [-2.6, 2.9, .72], [2.8, -3.2, .72]].slice(0, 1 + (t >= 1) + (t >= 2) + (t >= 4)); b.surf = 7;
    for (const [x, z, s] of yer) { const h = 9.5 * s; b.cyl(.6 * s, .7 * s, .2, 0xc9ccd0, x, .06, z, 18).cyl(.13 * s, .26 * s, h, 0xf5f6f7, x, .2, z, 16).box(.34 * s, .36 * s, 1 * s, 0xf5f6f7, x, h + .1, z - .1).glow(.05, 0xff3b30, x, h + .55 * s, z - .4 * s); anim(b, 'kanat', x, h + .28 * s, z + .5 * s, s); } delete b.surf;
    b.box(1.1, .9, .9, 0xf0efe9, .4, .06, -.4).box(1.2, .08, 1, 0x4d6b7c, .4, .96, -.4); for (const [x, z, k] of [[4, 4, 0], [-4, 0, 1], [.3, 3.8, 3], [4.1, -1.2, 4]]) b.tree(x, .05, z, .7, k); return [];
  },
  nukleer(b, t) {
    ground(b, 0xc9ccd0, 0xb9bfc4); b.put(sogutma(), 0xeceae4, -2.4, .1, -2.3, 2.3, 6.6, 2.3); anim(b, 'duman', -2.4, 6.9, -2.3, 2, { beyaz: 1 }); if (t >= 2) { b.put(sogutma(), 0xeceae4, -2.6, .1, 2.6, 1.8, 5.2, 1.8); anim(b, 'duman', -2.6, 5.5, 2.6, 1.6, { beyaz: 1 }); }
    for (let i = 0; i < 1 + (t >= 1); i++) { const z = -2.8 + i * 3.4; b.cyl(1.25, 1.25, 2.4, 0xf0efe9, 2.2, .1, z, 26).dome(1.25, 0xf7f6f1, 2.2, 2.5, z, .85).cyl(1.28, 1.28, .2, 0x2d8bba, 2.2, 2.2, z, 26).cyl(.05, .05, 1, 0xdfe3e6, 2.2, 3.5, z, 6).box(1.2, 1.5, 1.6, 0xdfe5ea, 3.9, .1, z); }
    b.box(3, 1.2, 1.4, 0x7d8a94, 2.4, .1, 3.6).pane(2.6, .5, .05, 2.4, .5, 4.32); for (let i = 0; i < 9; i++) b.box(.05, .8, .05, 0x6b747d, -4.4 + i * 1.1, .1, 4.5); b.box(8.8, .04, .04, 0x6b747d, 0, .8, 4.5).lamp(.2, .1, .6, 3); return [];
  },
  su(b, t) {
    b.slab(9.4, 9.4, .08, 0xb7c9a8, 0, 0, 0, .9); const n = 2 + Math.min(2, t); for (let i = 0; i < n; i++) { const x = i % 2 ? 2 : -2.2, z = i < 2 ? -2.3 : 2; b.cyl(1.75, 1.8, .7, 0xe4e6e6, x, .08, z, 30).cyl(1.58, 1.58, .06, [0x3fa9c9, 0x4f9f8f][i % 2], x, .7, z, 30).cyl(.16, .2, 1, 0xc9d3da, x, .1, z, 10); anim(b, 'kol', x, .95, z, 1.5); }
    if (n < 3) b.slab(3, 2, .2, 0xe4e6e6, -2.2, .05, 2.2, .3).slab(2.7, 1.7, .24, 0x3fa9c9, -2.2, .05, 2.2, .25); if (n < 4) b.mass(3, 1.9, 2.2, 2, .08, 2.2, { wall: BEYAZ, trim: 0x2d8bba, floors: 1 }).roofKit(3, 2.2, 1.98, 2, 2.2, { c: 0x2d8bba }); b.pipe(.13, 4.2, 0x2d8bba, 0, .3, 0, 'x', 10).pipe(.13, 4, 0x2d8bba, 0, .3, 0, 'z', 10).cyl(.7, .16, .5, 0xdfe5ea, 0, 3.6, 0, 18).cyl(.7, .7, 1.1, 0xdfe5ea, 0, 4.1, 0, 18).dome(.7, 0x2d8bba, 0, 5.2, 0, .5).cyl(.16, .2, 3.6, 0xdfe5ea, 0, .08, 0, 12).tree(4.1, .08, 4.1, .8, 1).tree(-4.1, .08, 4.1, .8, 4); return [];
  },
  // ---------- turizm ve ulaşım ----------
  muze(b, t) {
    ground(b, 0xe9e6df, 0xd8d3c8); merdiven(b, 5.4, 5, -.3, .1, .9); b.box(7.6, .7, 5.4, 0xefe8d8, -.4, .1, -1.9).mass(7.2, 2.7, 5, -.4, .8, -2, { wall: 0xf1e6cf, trim: 0xffffff, floors: 1, cols: 7, colsD: 4, wh: .62 });
    sutun(b, 6, -2.6, 2, .8, .85, 2.7); b.box(5.6, .4, 1.4, 0xf7f1e2, -.3, 3.5, .6).put(tri(), 0xf7f1e2, -.3, 3.9, 1, 5.6, 1.1, .25).roof(5.6, 1.1, 1.4, 0x4f8f7b, -.3, 3.9, .3); b.box(7.5, .22, 5.3, 0xffffff, -.4, 3.5, -2);
    b.cyl(1.5, 1.55, 1 + t * .25, 0xf1e6cf, -.4, 3.7, -2.2, 26); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; b.pane(.3, .6 + t * .15, .05, -.4 + Math.sin(a) * 1.55, 3.95, -2.2 + Math.cos(a) * 1.55, 0x8fb7c9); } b.dome(1.6, t >= 3 ? ALTIN : 0x4f8f7b, -.4, 4.7 + t * .25, -2.2, .95).cyl(.05, .05, .8, ALTIN, -.4, 6.2 + t * .25, -2.2, 6);
    for (const [x, c] of [[-3.4, 0x8c1c3a], [2.7, 0x12305a]]) b.box(.7, 2, .05, c, x, 1.2, .54); if (t >= 1) b.cyl(1, 1.1, .3, 0xf2ede2, -3.2, .1, 3.2, 22).cyl(.86, .86, .04, 0x5bc8e8, -3.2, .37, 3.2, 22).cyl(.1, .16, .9, 0xf2ede2, -3.2, .3, 3.2); if (t >= 2) b.cyl(.4, .5, .7, 0xf6f1e4, 3, .1, 3.2, 14).put(memo('dugum', () => new T.TorusKnotGeometry(1, .28, 80, 10)), ALTIN, 3, 1.5, 3.2, .42, .42, .42);
    b.tree(4, .1, -4, .9, 4).tree(4.1, .1, .6, .8, 4).tree(-4.2, .1, 1, .8, 4).lamp(-1.7, .1, 4.1).lamp(1.2, .1, 4.1); return [sign('MİLLÎ MÜZE', 3.2, .32, -.3, 3.62, 1.32, { bg: '#f7f1e2', fg: '#6d4a1c' })];
  },
  gar(b, t) {
    ground(b, 0xd2d3d4, 0xc9ccd0); b.mass(6.6, 2.4, 2.6, -.8, .1, -3, { wall: 0xd9a777, trim: 0xfff4df, floors: 1, cols: 6, colsD: 2, wh: .66 }).roof(6.9, 1.1, 2.9, 0x4d6b7c, -.8, 2.5, -3); b.box(1.5, 5.2 + t * .3, 1.5, 0xd9a777, 3.4, .1, -3).box(1.7, .2, 1.7, 0xfff4df, 3.4, 5.3 + t * .3, -3).put(memo('p4', () => new T.ConeGeometry(1, 1, 4)), 0x4d6b7c, 3.4, 6.2 + t * .3, -3, 1.15, 1.5, 1.15, Math.PI / 4).put(disc(), 0xffffff, 3.4, 4.5 + t * .3, -2.22, .5, .06, .5, 0, Math.PI / 2).put(disc(), 0xffffff, 4.17, 4.5 + t * .3, -3, .5, .06, .5, 0, 0, Math.PI / 2).box(.05, .32, .04, 0x1b1e23, 3.4, 4.5 + t * .3, -2.17).box(.24, .05, .04, 0x1b1e23, 3.5, 4.48 + t * .3, -2.17);
    const g = memo('garcati', () => new T.CylinderGeometry(1, 1, 1, 22, 1, true, -Math.PI / 2, Math.PI).toNonIndexed()), k = memo('garkem', () => new T.TorusGeometry(1, .03, 5, 20, Math.PI)); for (let i = 0; i < 9; i++) b.put(k, 0x3a4a56, -4.2 + i * 1.05, 1.5, .9, 2.5, 2.1, 2.5, Math.PI / 2); b.put(g, 0x7fb4cc, 0, 1.52, .9, 2.02, 8.4, 2.44, 0, 0, Math.PI / 2, .22); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.cyl(.07, .09, 1.45, 0x3a4a56, -4.2 + i * 2.1, .1, .9 + s * 2.42, 8);
    for (const z of [.2, 1.7]) { b.box(9.2, .06, .9, 0x6b655c, 0, .1, z); for (const s of [-.25, .25]) b.box(9.2, .05, .06, 0xaab2b8, 0, .16, z + s); } b.box(9, .34, .5, 0xd8d3c8, 0, .1, .95).box(9, .34, .7, 0xd8d3c8, 0, .1, 2.8); b.surf = 7; b.slab(6.4, .7, .8, 0xf4f6f8, .8, .24, 1.7, .3).box(5.6, .24, .74, 0x1c2630, .7, .64, 1.7).box(6.3, .1, .76, 0xc8102e, .8, .4, 1.7); delete b.surf;
    b.tree(-4.1, .1, 4.1, .75, 0).tree(4.1, .1, 4.1, .75, 3).lamp(0, .1, 4.2, 2.6); planter(b, -2, 4, 1.8, .4); return [sign('MERKEZ GAR', 3.8, .55, -.8, 2.62, -1.62, { bg: '#12305a', fg: '#ffe7a8' })];
  },
  // ---------- kamu ----------
  okul(b, t) {
    b.slab(9.4, 9.4, .08, 0xd8d3c8, 0, 0, 0, .9).slab(4.4, 3.6, .1, 0xb5593c, 1.9, .02, 2.3, .2); const f = 2 + (t >= 2) + (t >= 4); b.mass(7.4, f * 1.05, 2.8, -.6, .08, -2.8, { wall: 0xe8b04a, trim: 0xffffff, floors: f, cols: 8, colsD: 3 }).roofKit(7.4, 2.8, .08 + f * 1.05, -.6, -2.8, { c: 0xffffff }).mass(2.4, f * 1.05, 4.4, -3.2, .08, .8, { wall: 0xc65b3d, trim: 0xffffff, floors: f, cols: 2, colsD: 5 }).roofKit(2.4, 4.4, .08 + f * 1.05, -3.2, .8, { c: 0xffffff, solar: false });
    b.box(1.8, .12, 1, 0x2d6a8a, .6, 1.5, -1); kapi(b, 1.3, 1.3, .6, .1, -1.38); for (const [w, d, x, z] of [[4, .05, 1.9, .6], [4, .05, 1.9, 4], [.05, 3.4, -.1, 2.3], [.05, 3.4, 3.9, 2.3], [.05, 3.4, 1.9, 2.3]]) b.box(w, .01, d, 0xffffff, x, .13, z); b.torus(.5, .025, 0xffffff, 1.9, .14, 2.3, Math.PI / 2); for (const s of [-1, 1]) b.cyl(.04, .05, 1.5, 0x55606a, 1.9 + s * 2, .1, 2.3, 8).box(.05, .5, .7, 0xffffff, 1.9 + s * 1.9, 1.3, 2.3).torus(.14, .02, 0xe8641c, 1.9 + s * 1.72, 1.4, 2.3, Math.PI / 2);
    direk(b, -1.2, .1, .2, 3.2); b.tree(4.1, .08, -4, .85, 0).tree(4.2, .08, -.6, .8, 3).tree(-4.1, .08, 4.1, .8, 1); return [sign('OKUL', 1.8, .5, .6, 1.95 + (f - 2) * .4, -1.32, { bg: '#ffffff', fg: '#c65b3d' })];
  },
  hastane(b, t) {
    ground(b, 0xdfe3ea, 0xd2d3d4); const f = 4 + t * 2, W = 0xf6f8f9, M = 0x1f9c8f; b.mass(7.2, 1.9, 5.8, -.6, .1, -1.3, { wall: W, trim: M, floors: 1, wh: .62, cols: 7, colsD: 5, sill: false }).mass(5.6, f, 3.6, -1.2, 2, -2.2, { wall: W, trim: 0xdfe8ea, glass: 0x6db3c4, floors: f, cols: 6, colsD: 4, band: true, sill: false }).box(.6, f + .9, 3.7, M, -1.2 + 3, 2, -2.2);
    b.box(5.8, .3, 3.8, W, -1.2, 2 + f, -2.2).cyl(1.35, 1.35, .12, 0x39424e, -1.6, 2.3 + f, -2.2, 26).torus(1.1, .05, 0xffffff, -1.6, 2.44 + f, -2.2, Math.PI / 2).box(.12, .03, .9, 0xffffff, -1.9, 2.43 + f, -2.2).box(.12, .03, .9, 0xffffff, -1.3, 2.43 + f, -2.2).box(.6, .03, .12, 0xffffff, -1.6, 2.43 + f, -2.2);
    b.box(3, .16, 1.7, M, -.4, 1.75, 2.3).cyl(.07, .07, 1.7, W, -1.6, .1, 3, 8).cyl(.07, .07, 1.7, W, .8, .1, 3, 8); kapi(b, 1.8, 1.3, -.4, .12, 1.62); b.surf = 7; for (const [x, z] of [[2.7, 3], [2.7, 1.6 + 3 * .8]].slice(0, 1 + (t > 1))) b.box(.7, .62, 1.6, 0xfafafa, x + (z > 3.2 ? 1.1 : 0), .3, 3.2).box(.72, .12, 1.62, 0xc8102e, x + (z > 3.2 ? 1.1 : 0), .5, 3.2).bar(.4, .07, .14, 0x4aa3ff, x + (z > 3.2 ? 1.1 : 0), .93, 3.6); delete b.surf;
    b.tree(4, .1, -3.9, .9, 1).tree(-4.2, .1, 3.9, .85, 0).tree(-3.2, .1, 4.1, .7, 3).lamp(4.3, .1, 0); planter(b, -3, 2.4, 1.6, .4, 0xffffff); return [sign('HASTANE', 3, .6, -.4, 2, 1.72, { bg: '#1f9c8f' })];
  },
  karakol(b, t) {
    ground(b, 0xd2d3d4, 0xc9ccd0); const f = 2 + (t >= 1) + (t >= 3), M = 0x1d3f73; b.mass(5.6, f * 1.1, 4.4, -1.4, .1, -1.8, { wall: 0xe9edf0, trim: M, floors: f, cols: 5, colsD: 4 }).box(5.8, .4, 4.6, M, -1.4, .1 + f * 1.1, -1.8).roofKit(5.6, 4.4, .5 + f * 1.1, -1.4, -1.8, { c: M, solar: false }).box(1.9, .14, 1.1, M, -1.4, 1.6, .9); kapi(b, 1.2, 1.3, -1.4, .12, .42);
    b.box(2.6, 1.5, 3.4, 0xe9edf0, 2.8, .1, -2.3).box(2.8, .16, 3.6, M, 2.8, 1.6, -2.3); for (const x of [2.2, 3.4]) b.box(1, 1.1, .06, 0x59646d, x, .12, -.58); b.cyl(.03, .06, 3, 0xaab2b8, -3.4, .6 + f * 1.1, -3.2, 6).glow(.07, 0xff3b30, -3.4, 3.7 + f * 1.1, -3.2); b.surf = 7; for (let i = 0; i < 2 + Math.min(1, t); i++) { const x = 3.8 - i * 1.3; b.box(.66, .24, 1.5, 0xf4f6f8, x, .22, 2.6).box(.68, .1, 1.52, M, x, .28, 2.6).box(.56, .22, .8, 0x1c2630, x, .46, 2.55).bar(.2, .07, .12, 0xff3b30, x - .13, .7, 2.6).bar(.2, .07, .12, 0x3f8cff, x + .13, .7, 2.6); } delete b.surf;
    direk(b, -3.9, .1, 1.6, 3.2); b.tree(-4, .1, 4, .8, 4).lamp(.8, .1, 4.2).lamp(-2.8, .1, 4.2); return [sign('EMNİYET', 2.8, .55, -1.4, 1.95, .5, { bg: '#1d3f73' })];
  },
  itfaiye(b, t) {
    ground(b, 0xc9ccd0, 0xb9bfc4); const n = 2 + (t >= 1) + (t >= 3), w = n * 1.6 + .5; b.mass(w, 2.2, 4, -.6, .1, -2, { wall: 0xb84a4a, trim: 0xfff4df, floors: 1, cols: 1, colsD: 3, wh: .01 }).mass(w, 1.2, 4, -.6, 2.3, -2, { wall: 0xb84a4a, trim: 0xfff4df, floors: 1, cols: n * 2, colsD: 3 }).roofKit(w, 4, 3.5, -.6, -2, { c: 0xfff4df });
    for (let i = 0; i < n; i++) { const x = -.6 - w / 2 + .25 + 1.6 * (i + .5); b.box(1.36, 1.7, .08, 0xf4f1e8, x, .1, .03).box(1.2, 1.55, .08, i % 2 ? 0x2a3036 : 0xd9d9d4, x, .1, .06); for (let k = 0; k < 4; k++) b.box(1.2, .03, .1, 0xaab2b8, x, .4 + k * .36, .07); }
    b.box(1.5, 5.4 + t * .4, 1.5, 0xb84a4a, 3.7, .1, -3.2).box(1.7, .2, 1.7, 0xfff4df, 3.7, 5.5 + t * .4, -3.2).put(memo('p4', () => new T.ConeGeometry(1, 1, 4)), 0x4d6b7c, 3.7, 6.2 + t * .4, -3.2, 1.2, 1, 1.2, Math.PI / 4); for (let i = 0; i < 3; i++) b.pane(.4, .7, .05, 3.7, 1.4 + i * 1.4, -2.42);
    b.surf = 7; for (let i = 0; i < 1 + (t >= 2); i++) { const x = -1.6 + i * 2.6; b.box(.86, .7, 2.6, 0xd0222c, x, .32, 2.6).box(.8, .4, .7, 0x1c2630, x, .7, 3.5).box(.88, .1, 2.62, 0xf4f6f8, x, .5, 2.6).box(.4, .08, 2.4, 0xdfe3e6, x, 1.1, 2.3).bar(.6, .08, .16, 0x3f8cff, x, 1.12, 3.5); for (const z of [1.8, 3.4]) b.pipe(.24, .9, 0x17181a, x, .26, z, 'x', 14); } delete b.surf; b.tree(4, .1, 4, .8, 0).lamp(4.2, .1, 1, 2.6); return [sign('İTFAİYE', 2.4, .5, -.6, 1.98, .2, { bg: '#fff4df', fg: '#b3202c' })];
  },
  park(b, t, v) {
    b.slab(9.4, 9.4, .06, 0x7fc455, 0, 0, 0, .9).box(1.1, .02, 9.2, 0xe8d6b0, 0, .06, 0).box(9.2, .02, 1.1, 0xe8d6b0, 0, .06, 0).cyl(1.9, 1.9, .03, 0xe8d6b0, 0, .06, 0, 28);
    if (v % 2) { b.cyl(1.3, 1.4, .3, 0xf2ede2, 0, .06, 0, 24); for (let i = 0; i < 6; i++) { const a = i * 1.047; b.cyl(.06, .07, 1.7, 0xffffff, Math.cos(a) * 1.1, .36, Math.sin(a) * 1.1, 8); } b.put(memo('cad', () => new T.ConeGeometry(1, 1, 6)), 0xb5593c, 0, 2.5, 0, 1.55, .9, 1.55); }
    else { b.cyl(1.25, 1.35, .35, 0xf2ede2, 0, .06, 0, 24).cyl(1.1, 1.1, .04, 0x5bc8e8, 0, .39, 0, 24).cyl(.14, .22, 1, 0xf2ede2, 0, .3, 0).cyl(.55, .2, .16, 0xf2ede2, 0, 1.2, 0, 16); anim(b, 'fiskiye', 0, 1.4, 0, 1); }
    if (t >= 2) { b.surf = 7; b.cyl(1.35, 1.35, .04, 0xc9a26d, 2.8, .06, 2.8, 20).box(.1, 1.2, .1, 0xc94c4c, 2.2, .1, 2.4).box(.1, 1.2, .1, 0xc94c4c, 2.2, .1, 3.2).put(BX, 0xf2a900, 2.9, .7, 2.8, 1.7, .06, .5, 0, 0, -.72).box(.6, .06, .9, 0x2d8bba, 2.1, 1.2, 2.8); delete b.surf; } if (t >= 3) b.slab(2.6, 2, .1, 0x43a9c9, -2.7, .03, -2.7, .9);
    for (let i = 0; i < 12 + t * 2; i++) { const a = i * 2.4 + v, q = 2.6 + b.rnd() * 1.9, x = Math.max(-4.1, Math.min(4.1, Math.cos(a) * q * 1.2)), z = Math.max(-4.1, Math.min(4.1, Math.sin(a) * q * 1.2)); if (Math.abs(x) > .95 && Math.abs(z) > .95 && !(t >= 2 && x > 1.2 && z > 1.2) && !(t >= 3 && x < -1.2 && z < -1.2)) b.tree(x, .05, z, .85 + b.rnd() * .45, i % 5); }
    for (const [x, z] of [[1.8, 2.6], [-2.6, 1.1], [2.6, -1.1]]) b.box(1.1, .08, .36, 0x9a6a42, x, .36, z).box(1.1, .3, .06, 0x9a6a42, x, .44, z - .18).box(.08, .3, .3, 0x444444, x - .4, .06, z).box(.08, .3, .3, 0x444444, x + .4, .06, z);
    for (let i = 0; i < 8; i++) { const a = i * .785 + .39; b.bush(Math.cos(a) * 2.2, .06, Math.sin(a) * 2.2, .7, [0xff6f91, 0xffd23f, 0xffffff, 0xb58be8][i % 4]); } b.lamp(-.8, .06, 3.4, 2).lamp(.8, .06, -3.4, 2); return [];
  },
  stadyum(b, t) {
    b.slab(9.4, 9.4, .1, 0xd2d3d4, 0, 0, 0, .9); const H = 1.9 + t * .35, g = lathe('stad', [[.62, .06], [.66, .16], [1, .9], [1.02, 1], [1.05, 1], [1.05, 0]], 44), R = 4.5; b.put(g, 0xe9ecee, 0, .1, 0, R, H, R * .92); const kt = [0xc8102e, 0xf4f3ee, 0x12305a]; for (let k = 0; k < 5; k++) { const u = .69 + k * .062, y = (.24 + (u - .66) / .34 * .74) * H + .12; b.put(memo('hal', () => new T.TorusGeometry(1, .024, 5, 60)), kt[k % 3], 0, y, 0, R * u, R * .92 * u, R, 0, Math.PI / 2); }
    b.surf = 3; for (let i = 0; i < 8; i++) b.box(.62, .04, 3.1, i % 2 ? 0x86c25a : 0x7fc455, -2.17 + i * .62, .14, 0); delete b.surf; for (const [w, d, x, z] of [[4.8, .05, 0, 1.45], [4.8, .05, 0, -1.45], [.05, 2.9, -2.4, 0], [.05, 2.9, 2.4, 0], [.05, 2.9, 0, 0], [.7, .04, -2.05, .7], [.7, .04, -2.05, -.7], [.04, 1.4, -1.7, 0], [.7, .04, 2.05, .7], [.7, .04, 2.05, -.7], [.04, 1.4, 1.7, 0]]) b.box(w, .01, d, 0xffffff, x, .185, z); b.torus(.5, .02, 0xffffff, 0, .19, 0, Math.PI / 2);
    for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283, x = Math.cos(a) * R * 1.05, z = Math.sin(a) * R * .97; b.box(.09, H + .3, .09, 0xdfe3e6, x, .1, z, -a); if (i % 2) b.pane(.62, H * .3, .04, x * 1.004, .4, z * 1.004, 0x5aa0c4).put(BX, 0x3a4a56, 0, -9, 0, .01, .01, .01); }
    if (t >= 1) b.put(lathe('stadc', [[.72, .02], [1.09, .2], [1.09, .14], [.72, 0]], 44), 0xf7f8f9, 0, H + .1, 0, R, 1.6, R * .92); for (const [x, z] of [[4, 4], [-4, 4], [4, -4], [-4, -4]]) { b.cyl(.07, .12, H + 3.4, 0xb9c2c9, x, .1, z, 8).box(1, .6, .12, 0x39424e, x, H + 3.4, z, Math.atan2(-x, -z)); for (let i = -1; i < 2; i++) b.glow(.13, 0xfff6da, x + i * .22, H + 3.75, z - Math.sign(z) * .1); }
    return [sign('MİLLÎ STADYUM', 4, .55, 0, .75, 4.42, { bg: '#c8102e' })];
  },
  // ---------- devlet ----------
  saray(b, t) {
    b.slab(9.4, 9.4, .08, CIM, 0, 0, 0, .9).slab(3, 5, .11, TAS, 0, 0, 2.2, .4).cyl(1.7, 1.7, .05, TAS, 0, .08, 2.9, 28); const W = 0xf7f3e8, C = 0xffffff, Y = .1;
    b.box(8.4, .45, 4.2, 0xd8cfbd, 0, Y, -2.2).mass(3.6, 3 + (t >= 2 ? .9 : 0), 4, 0, .5, -2.2, { wall: W, trim: C, floors: 2 + (t >= 2), cols: 3, colsD: 3 }); for (const s of [-1, 1]) { b.mass(2.5, 2.2 + (t >= 1 ? .9 : 0), 3.4, s * 2.95, .5, -2.2, { wall: W, trim: C, floors: 2 + (t >= 1), cols: 3, colsD: 3 }); const h = .5 + 2.2 + (t >= 1 ? .9 : 0); b.box(2.8, .16, 3.7, C, s * 2.95, h, -2.2).put(memo('hip4', () => new T.ConeGeometry(.7071, 1, 4).rotateY(Math.PI / 4)), 0x4d6b7c, s * 2.95, h + .56, -2.2, 2.8, .85, 3.7); }
    const h = .5 + 3 + (t >= 2 ? .9 : 0); merdiven(b, 2.8, 4, 0, Y, -.1); sutun(b, 4, -1.35, 1.35, .55, .3, h - .75, .16); b.box(3.5, .34, 1.4, C, 0, h - .2, -.1).put(tri(), W, 0, h + .14, .28, 3.5, .95, .2).roof(3.5, .95, 1.2, 0x4d6b7c, 0, h + .14, -.2).cyl(.22, .22, .06, ALTIN, 0, h + .42, .52, 16); b.box(3.9, .18, 4.3, C, 0, h, -2.2);
    b.cyl(1.15, 1.2, .8, W, 0, h + .18, -2.3, 22); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .3; b.pane(.24, .46, .04, Math.sin(a) * 1.18, h + .34, -2.3 + Math.cos(a) * 1.18, 0x8fb7c9); } b.cyl(1.32, 1.32, .1, C, 0, h + .98, -2.3, 24).dome(1.2, t >= 3 ? ALTIN : 0x4f8f7b, 0, h + 1.08, -2.3, 1).cyl(.18, .2, .4, C, 0, h + 2.2, -2.3, 10).ball(.13, ALTIN, 0, h + 2.7, -2.3); b.cyl(.03, .04, 2.1, 0xdfe3e6, 0, h + 2.7, -2.3, 8); anim(b, 'bayrak', 0, h + 4.2, -2.3, 1.15);
    kapi(b, .9, 1.7, 0, .56, -.18, ALTIN); b.cyl(.9, 1, .26, 0xf2ede2, 0, .1, 2.9, 22).cyl(.78, .78, .04, 0x5bc8e8, 0, .34, 2.9, 22).cyl(.08, .14, .8, 0xf2ede2, 0, .26, 2.9).ball(.12, ALTIN, 0, 1.12, 2.9); anim(b, 'fiskiye', 0, 1.1, 2.9, .8);
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) b.bush(s * 1.75, .08, .6 + i * .75, .7, [0xff6f91, 0xffffff][i % 2]); b.tree(s * 4, .08, .8, .8, 4).tree(s * 4.1, .08, 3.9, .95, 0).tree(s * 2.9, .08, 2.6, .75, 3); b.slab(1.7, 1.3, .13, 0xc94c6a, s * 2.9, .02, 4, .3); b.lamp(s * 1.1, .08, 4.3, 2.2); if (t >= 2) direk(b, s * 2.1, .1, 1, 3); for (let i = 0; i < 4; i++) b.box(.05, .6, .05, 0x20262b, s * (1.6 + i * .85), .08, 4.62).ball(.05, ALTIN, s * (1.6 + i * .85), .72, 4.62, 1, 1); b.box(2.9, .04, .04, 0x20262b, s * 3, .52, 4.62); }
    if (t >= 4) goldTrim(b, 3.6, 4, h - .1, 0, -2.2); return [];
  },
  meclis(b, t) {
    ground(b, 0xe9e6df, 0xd8d3c8); const W = 0xe8dcc6, h = 3.2 + t * .3; merdiven(b, 6.6, 6, 0, .1, .55, 0xf3efe6, .34); b.box(8.6, .84, 5.2, 0xd8cfbd, 0, .1, -2); b.mass(8.2, h, 4.6, 0, .94, -2.2, { wall: W, trim: 0xfff9ec, floors: 2, cols: 9, colsD: 4, wh: .66 }); sutun(b, 9, -3.6, 3.6, .94, .5, h, .15); b.box(8.7, .5, 5.7, 0xfff9ec, 0, .94 + h, -1.8).box(8.2, .3, 5.2, W, 0, 1.44 + h, -1.9);
    b.cyl(1.9, 2, .7 + t * .12, W, 0, 1.7 + h, -2.1, 28); const g = memo('mkub', () => new T.SphereGeometry(1, 26, 10, 0, 6.2832, 0, 1.5708).toNonIndexed()); b.put(g, 0x7fb4cc, 0, 2.4 + h + t * .12, -2.1, 1.85, 1.6, 1.85, 0, 0, 0, .15); for (let i = 0; i < 8; i++) b.put(memo('mkem', () => new T.TorusGeometry(1, .022, 5, 20, Math.PI)), 0xfff9ec, 0, 2.4 + h + t * .12, -2.1, 1.87, 1.62, 1.87, i * Math.PI / 8); b.cyl(.04, .05, 1.9, 0xdfe3e6, 0, 3.9 + h + t * .12, -2.1, 8); anim(b, 'bayrak', 0, 5.2 + h + t * .12, -2.1, 1.1);
    for (const s of [-1, 1]) { direk(b, s * 3.9, .1, 3.6, 3.4); if (t >= 1) direk(b, s * 3, .1, 4, 3.4); b.tree(s * 4.2, .1, 2, .8, 4).lamp(s * 1.8, .1, 4.2); } return [sign('MİLLET MECLİSİ', 4.4, .38, 0, 1.08 + h, 1.1, { bg: '#fff9ec', fg: '#6d4a1c' })];
  },
  askeri(b, t) {
    b.slab(9.4, 9.4, .08, 0xa9a48f, 0, 0, 0, .9).slab(4, 4, .1, 0x565c66, 2.3, .02, 2.3, .3); const g = memo('hang', () => new T.CylinderGeometry(1, 1, 1, 22, 1, false, -Math.PI / 2, Math.PI).toNonIndexed()), Z = 0x6d7a5a; for (let i = 0; i < 2 + (t >= 2); i++) { const x = -3 + i * 3; b.put(g, i % 2 ? 0x5f6b52 : Z, x, .08, -2.9, 1.4, 3.2, 2, 0, -Math.PI / 2, 0).box(2.2, 1.4, .06, 0x3f4a3a, x, .08, -1.28); for (let k = 0; k < 4; k++) b.box(.04, 1.4, .08, 0x9aa58a, x - .75 + k * .5, .08, -1.25); }
    b.torus(1, .05, 0xffffff, 2.3, .16, 2.3, Math.PI / 2).box(.12, .01, .8, 0xffffff, 2, .16, 2.3).box(.12, .01, .8, 0xffffff, 2.6, .16, 2.3).box(.6, .01, .12, 0xffffff, 2.3, .16, 2.3); b.surf = 7; b.ball(.42, 0x4a5640, 2.3, .72, 2.5, .8, 2).pipe(.1, 1.8, 0x4a5640, 2.3, .78, 1.4, 'z', 8).box(.06, .5, .3, 0x4a5640, 2.3, .8, .55).box(.05, .3, .05, 0x2a3036, 2.3, 1, 2.4).ball(.3, 0x1c2630, 2.3, .74, 2.78, .7, 2).box(.05, .05, 1.2, 0x2a3036, 2, .22, 2.4).box(.05, .05, 1.2, 0x2a3036, 2.6, .22, 2.4); delete b.surf; anim(b, 'pervane', 2.3, 1.3, 2.4, 1);
    b.mass(3, 1.6 + t * .3, 2, -2.8, .08, 1.2, { wall: 0xc9c3a8, trim: 0x5f6b52, floors: 1 + (t >= 2), sill: false }).roofKit(3, 2, 1.68 + t * .3, -2.8, 1.2, { c: 0x5f6b52 }); b.cyl(.2, .3, 3, 0xdfe3e6, -3.8, .08, 3.7, 10).ball(.85, 0xf4f6f8, -3.8, 3.8, 3.7, 1, 2); if (t >= 1) { b.cyl(.1, .14, 1.4, 0x59646d, -1.4, .08, 3.8, 8); anim(b, 'radar', -1.4, 1.6, 3.8, .8); }
    for (const [x, z] of [[4.2, -.4]]) { for (const [u, w] of [[-.35, -.35], [.35, -.35], [-.35, .35], [.35, .35]]) b.box(.08, 2.4, .08, 0x6b5a40, x + u, .08, z + w); b.box(1, .7, 1, 0x7a6a4c, x, 2.4, z).roof(1.3, .5, 1.3, 0x5f6b52, x, 3.1, z); } direk(b, -.6, .08, 1.3, 3.6); return [];
  },
  kule(b, t) {
    b.slab(9.4, 9.4, .1, 0xd6dde6, 0, 0, 0, .9).cyl(3.6, 3.8, .3, 0xe9ecee, 0, .06, 0, 40).cyl(2.6, 2.9, 1.3, 0xf4f6f8, 0, .3, 0, 36); b.surf = 7; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; b.put(BX, 0x5aa0c4, Math.sin(a) * 2.72, .95, Math.cos(a) * 2.72, .7, .8, .05, a, 0, 0, .1 + b.rnd() * .5); }
    const H = 17 + t * 2; b.put(lathe('kulg', [[1.5, 0], [.85, .12], [.52, .35], [.42, .7], [.44, 1]], 24), 0xeef0f1, 0, 1.4, 0, 1, H, 1); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; b.put(BX, 0xdfe3e6, Math.sin(a) * 1.15, H * .19, Math.cos(a) * 1.15, .3, H * .36, .5, a, -.16); }
    const y = 1.4 + H; b.cyl(2, .8, .8, 0xe9ecee, 0, y - .5, 0, 36).cyl(2.15, 2.05, .5, 0x24394c, 0, y + .3, 0, 36); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; b.put(BX, 0x7fc4e0, Math.sin(a) * 2.12, y + .55, Math.cos(a) * 2.12, .46, .4, .05, a, 0, 0, .05 + (i % 5) * .06); } b.cyl(2.25, 2.25, .12, 0xffffff, 0, y + .8, 0, 36).cyl(1.5, 1.9, .7, 0xf4f6f8, 0, y + .92, 0, 32).cyl(1.55, 1.55, .1, ALTIN, 0, y + 1.6, 0, 32).cyl(.5, 1.1, .8, 0xe9ecee, 0, y + 1.7, 0, 24); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; b.glow(.06, 0xffe2a0, Math.sin(a) * 2.28, y + .86, Math.cos(a) * 2.28); }
    for (let i = 0; i < 5; i++) b.cyl(.3 - i * .055, .33 - i * .055, 1.5, i % 2 ? 0xc8102e : 0xf4f6f8, 0, y + 2.5 + i * 1.5, 0, 12); b.glow(.16, 0xff3b30, 0, y + 10.1, 0); delete b.surf; for (let i = 0; i < 6; i++) { const a = i * 1.047 + .5; b.tree(Math.cos(a) * 4.2, .1, Math.sin(a) * 4.2, .7, i % 5); } if (t >= 1) for (let i = 0; i < 4; i++) direk(b, -3 + i * 2, .1, 4.35, 2.6); return [];
  },
  uzay(b, t) {
    b.slab(9.4, 9.4, .1, 0xb9bfc4, 0, 0, 0, .9).slab(4.6, 4.6, .5, 0x9aa3ab, 1.8, .06, 1.6, .4); b.surf = 7; const X = 1.8, Z = 1.6; anim(b, 'roket', X, .7, Z, 1);
    for (const [u, w] of [[-1.7, -.5], [-1.7, .5], [-1.1, -.5], [-1.1, .5]]) b.box(.12, 12, .12, 0xc23b32, X + u, .5, Z + w); for (let i = 0; i < 12; i++) b.box(.72, .08, 1.12, 0xc23b32, X - 1.4, 1.2 + i, Z).put(BX, 0xc23b32, X - 1.4, 1.7 + i, Z + .5, .06, 1.18, .06, 0, 0, i % 2 ? .55 : -.55); for (const y of [3.4, 6.4, 9]) b.box(1, .14, .3, 0xdfe3e6, X - .75, y, Z); b.cyl(.03, .05, 2.4, 0xdfe3e6, X - 1.4, 12.5, Z, 6).glow(.12, 0xff3b30, X - 1.4, 15, Z);
    b.box(3.4, 6, 3.2, 0xf4f6f8, -2.9, .1, -2.8).box(3.5, .3, 3.3, 0x12305a, -2.9, 5.6, -2.8).box(1.9, 4.8, .08, 0x9aa3ab, -2.9, .1, -1.18); for (let i = 0; i < 6; i++) b.box(1.9, .04, .1, 0x7b868e, -2.9, .8 + i * .75, -1.17); b.cyl(.9, .9, .06, 0xc8102e, -1.18, 4, -2.8, 24).put(disc(), 0x12305a, -1.17, 4, -2.8, .9, .04, .9, 0, 0, Math.PI / 2);
    for (const [x, z] of [[-3.6, 1.4], [-2, 3.4], [-3.7, 3.4]].slice(0, 1 + Math.min(2, t))) b.ball(.8, 0xf4f6f8, x, 1.1, z, 1, 2).cyl(.5, .6, .4, 0x9aa3ab, x, .1, z, 12); b.mass(2.6, 1.6, 1.6, 2.6, .1, -3.6, { wall: BEYAZ, trim: 0x12305a, floors: 1, sill: false }).cyl(.08, .1, .7, 0xdfe3e6, 2.6, 1.7, -3.6, 8); delete b.surf; anim(b, 'radar', 2.6, 2.5, -3.6, 1); return [sign('UZAY ÜSSÜ', 2.6, .5, -2.9, 5.62, -1.06, { bg: '#12305a' })];
  },
  // ---------- ortak ----------
  cayir(b, t, v) { b.slab(9.4, 9.4, .06, [0x8fc863, 0x9acb6b, 0x86c25a][v % 3], 0, 0, 0, .9); const n = 2 + v % 3; for (let i = 0; i < n; i++) b.tree(-3.6 + b.rnd() * 7.2, .05, -3.8 + b.rnd() * 3.2, .7 + b.rnd() * .4, (v + i) % 5); for (let i = 0; i < 5; i++) b.bush(-4 + b.rnd() * 8, .05, -4 + b.rnd() * 8, .7 + b.rnd() * .4, [0, 0xffd23f, 0xffffff, 0][i % 4]); return []; },
  insaat(b) { // kaba yapı, iskele ve kule vinç
    b.surf = 4; b.slab(9.4, 9.4, .1, 0xb08a5c, 0, 0, 0, .9); delete b.surf; const G = 0xb9bfc4; b.box(6, .2, 5, G, -.6, .1, -.8); for (let f = 0; f < 3; f++) { for (const x of [-3.4, -1.5, .4, 2.2]) for (const z of [-3.1, -.8, 1.5]) if (f < 2 || x < 0) b.box(.26, 1.1, .26, G, x, .3 + f * 1.3, z); if (f < 2) b.box(6, .2, 5, G, -.6, 1.4 + f * 1.3, -.8); else b.box(2.6, .2, 5, G, -2.4, 4, -.8); }
    for (const x of [-3.6, -1.6, .4, 2.4]) for (const z of [1.95, 2.35]) b.cyl(.03, .03, 4, 0xe3a72a, x, .1, z, 5); for (let y = 0; y < 3; y++) b.box(6.2, .06, .5, 0xb07d4b, -.6, 1.2 + y * 1.25, 2.15).box(6.2, .03, .03, 0xe3a72a, -.6, 1.75 + y * 1.25, 2.38);
    for (let i = 0; i < 22; i++) b.box(.3, 1, .3, 0, 0, -9, 0); b.box(.42, 9.6, .42, 0xe3a72a, 3.7, .1, -3.6); for (let i = 0; i < 9; i++) b.put(BX, 0x9a6a1c, 3.7, .9 + i, -3.37, .05, 1.1, .05, 0, 0, i % 2 ? .4 : -.4); anim(b, 'vinc', 3.7, 9.7, -3.6, 1);
    b.box(1.5, .5, .7, 0xb07d4b, 3.2, .1, 2.8).box(1.4, .4, .6, 0x8d8b84, 3.2, .6, 2.8).box(1.5, .9, 1, 0x2d8bba, 3.4, .1, .6); for (let i = 0; i < 9; i++) b.box(.98, .7, .05, i % 2 ? 0xf4f6f8 : 0xe8641c, -4 + i, .1, 4.5); return [];
  },
};
const F = { ...TEMEL, ...YENI };
const depo = new Map();
/** Geometriler paylaşılır: aynı tür, kademe ve çeşitten yüz bina tek kopyadan çizilir */
export function binaYap(id, t = 0, v = 0) {
  const k = `${id}.${t}.${v}`; if (depo.has(k)) return depo.get(k); const b = new Builder(id.length * 31 + t * 7 + v * 101 + 3), signs = F[id](b, t, v) || [], an = b.anim || [], o = { ...b.finish(), signs, anim: an };
  let h = 0; for (const g of [o.solid, o.glass]) if (g) { g.computeBoundingBox(); h = Math.max(h, g.boundingBox.max.y); } o.h = h; depo.set(k, o); return o;
}
export const cesit = (id, i) => ['mahalle', 'apartman', 'rezidans', 'ciftlik', 'park', 'cayir'].includes(id) ? (i * 7 + (i >> 3)) % (id === 'mahalle' ? 6 : 4) : 0;
