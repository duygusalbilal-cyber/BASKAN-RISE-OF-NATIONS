// Kavşaklı yol ağında araçlar, kaldırımlarda yürüyen vatandaşlar, hızlı tren ve gemiler.
import * as T from 'three';
import { P, HALF, nx, bx, bz, RAY_Z } from './arazi.js';
import { makeCar, PAINT, Crowd, FLEET } from './vehicles.js';
import { Builder } from './build.js';
import { U } from './nature.js';

const DX = [1, 0, -1, 0], DZ = [0, 1, 0, -1], V = new T.Vector3(), Q = new T.Quaternion(), M = new T.Matrix4(), S = new T.Vector3(), UP = new T.Vector3(0, 1, 0), COL = new T.Color(), PAY = 1.3, SEG = P - 2 * PAY, SERIT = .62;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export class Trafik {
  constructor(scene, paint, trim, glass, radial) {
    this.mesh = {}; this.cars = []; const filo = { sedan: 22, hatch: 16, suv: 14, taxi: 10, van: 6, mini: 5, bus: 5 }; const sira = [];
    for (const k in filo) { const c = makeCar(k), n = filo[k], ms = [[c.paint, paint], [c.solid, trim], [c.glass, glass]].map(([g, m]) => { const x = new T.InstancedMesh(g, m, n); x.frustumCulled = false; x.receiveShadow = m !== glass; scene.add(x); return x; }); this.mesh[k] = ms; for (let i = 0; i < n; i++) { ms[0].setColorAt(i, COL.set(PAINT[k][i % PAINT[k].length])); sira.push({ k, i, L: c.L, max: (k === 'bus' ? 2.6 : 3.4) + Math.random() * 1.6 }); } }
    sira.sort((a, b) => a.i - b.i || (a.k > b.k ? 1 : -1)); this.hepsi = sira; const pl = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), n = sira.length;
    this.blob = new T.InstancedMesh(pl, new T.MeshBasicMaterial({ map: radial, color: 0, transparent: true, opacity: .5, depthWrite: false }), n); this.beamMat = new T.MeshBasicMaterial({ map: radial, color: 0xffe9b8, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }); this.beam = new T.InstancedMesh(pl, this.beamMat, n); for (const m of [this.blob, this.beam]) { m.frustumCulled = false; m.renderOrder = 4; scene.add(m); }
    this.crowd = new Crowd(scene, 240); this.pBlob = new T.InstancedMesh(pl, this.blob.material, 240); this.pBlob.frustumCulled = false; this.pBlob.renderOrder = 4; scene.add(this.pBlob); this.yaya = Array.from({ length: 240 }, (_, i) => ({ s: i * 9.7, v: (.36 + Math.random() * .22) * (i % 2 ? 1 : -1), h: 4.9 - (i % 4) * .13, k: .92 + Math.random() * .16, p: Math.random() * 9, l: -1 })); this.t = 0; this.n = 0; this.kenar = []; this.acik = new Set(); this.lots = [];
    this.#isik(scene);
  }
  #isik(scene) { const b = new Builder(3); b.cyl(.026, .04, 1.5, 0x59646d, 0, 0, 0, 8).box(.17, .46, .14, 0x2a3036, 0, 1.45, 0); const g = b.finish(true).solid; this.lam = new T.InstancedMesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .6 }), 260); this.lamb = new T.InstancedMesh(new T.SphereGeometry(.075, 8, 6), new T.MeshBasicMaterial({ toneMapped: true }), 260); for (const m of [this.lam, this.lamb]) { m.count = 0; m.frustumCulled = false; scene.add(m); } this.lamL = []; }
  /** Açık bölgelerden yol ağı kurar */
  ag(zoneMask, lots, lamba) {
    const ac = (c, r) => c >= 0 && c < 9 && r >= 0 && r < 9 && zoneMask >> (Math.floor(r / 3) * 3 + Math.floor(c / 3)) & 1; this.acik.clear();
    for (let i = -4; i < 10; i++) for (let j = -4; j < 10; j++) { if (i < 9 && (ac(i, j - 1) || ac(i, j) || (j === 3 && i < 9))) { this.acik.add(`${i},${j},0`); this.acik.add(`${i + 1},${j},2`); } if (j < 9 && (ac(i - 1, j) || ac(i, j) || (i === 3 && j < 9))) { this.acik.add(`${i},${j},1`); this.acik.add(`${i},${j + 1},3`); } }
    this.kenar = [...this.acik].map(k => k.split(',').map(Number)).filter(([i, j]) => i >= 0 && j >= 0); this.lots = lots; this.yaya.forEach(w => { w.l = lots.length ? lots[Math.floor(Math.random() * lots.length)] : -1; });
    this.cars = this.cars.filter(a => this.acik.has(`${a.x0},${a.z0},${a.d}`)); let n = 0; this.lamL = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (this.#kac(i, j) > 2) for (const [sx, sz, ek] of [[1, 1, 1], [-1, 1, 0]]) { if (n >= 260) break; const x = nx(i) + sx * 1.62, z = nx(j) + sz * 1.62; M.makeTranslation(x, .08, z); this.lam.setMatrixAt(n, M); this.lamL.push({ x, z, i, j, ek }); n++; } this.lam.count = this.lamb.count = n; this.lam.instanceMatrix.needsUpdate = true;
  }
  #kac(i, j) { let n = 0; for (let d = 0; d < 4; d++) if (this.acik.has(`${i},${j},${d}`)) n++; return n; }
  #yesil(i, j, d) { const f = (this.t + (i * 3 + j * 5) % 4) % 9; return d % 2 === 0 ? f < 4 : f > 4.5 && f < 8.5; }
  hedef(n) { this.n = Math.min(n, this.hepsi.length, Math.floor(this.kenar.length * .8)); }
  #dogur(a) { const e = this.kenar[Math.floor(Math.random() * this.kenar.length)]; if (!e) return false; const s = Math.random() * SEG; if (this.cars.some(o => o.x0 === e[0] && o.z0 === e[1] && o.d === e[2] && Math.abs(o.s - s) < 2.6)) return false; Object.assign(a, { x0: e[0], z0: e[1], d: e[2], s, v: 0, don: -1 }); this.#sec(a); return true; }
  #sec(a) { const i = a.x0 + DX[a.d], j = a.z0 + DZ[a.d], o = []; for (let d = 0; d < 4; d++) if (d !== (a.d + 2) % 4 && this.acik.has(`${i},${j},${d}`)) { o.push(d); if (d === a.d) o.push(d); } a.nd = o.length ? o[Math.floor(Math.random() * o.length)] : (a.d + 2) % 4; const q = (a.nd - a.d + 4) % 4; a.arc = q === 0 ? 2 * PAY : q === 1 ? 1.25 : q === 3 ? 3.1 : 2.4; }
  #yer(a, o) { // s < SEG düz yol, sonrası kavşak eğrisi
    const d = a.d, rx = -DZ[d], rz = DX[d], x = nx(a.x0), z = nx(a.z0); if (a.s <= SEG) { const u = PAY + a.s; o.x = x + DX[d] * u + rx * SERIT; o.z = z + DZ[d] * u + rz * SERIT; o.dx = DX[d]; o.dz = DZ[d]; return; }
    const k = clamp((a.s - SEG) / a.arc, 0, 1), e = a.nd, X = x + DX[d] * P, Z = z + DZ[d] * P, ax = X - DX[d] * PAY + rx * SERIT, az = Z - DZ[d] * PAY + rz * SERIT, qx = -DZ[e], qz = DX[e], cx = X + DX[e] * PAY + qx * SERIT, cz = Z + DZ[e] * PAY + qz * SERIT; let mx, mz; if (d % 2 !== e % 2) { mx = d % 2 === 0 ? cx : ax; mz = d % 2 === 0 ? az : cz; } else { mx = (ax + cx) / 2 + (d === e ? 0 : DX[d] * 1.4); mz = (az + cz) / 2 + (d === e ? 0 : DZ[d] * 1.4); }
    const i = 1 - k; o.x = i * i * ax + 2 * i * k * mx + k * k * cx; o.z = i * i * az + 2 * i * k * mz + k * k * cz; let vx = 2 * i * (mx - ax) + 2 * k * (cx - mx), vz = 2 * i * (mz - az) + 2 * k * (cz - mz); const l = Math.hypot(vx, vz) || 1; o.dx = vx / l; o.dz = vz / l;
  }
  guncelle(dt, yayaSayi) {
    this.t += dt; const cs = this.cars; while (cs.length > this.n) cs.pop(); if (cs.length < this.n) { const var1 = new Set(cs.map(a => a.k + a.i)), a = this.hepsi.find(q => !var1.has(q.k + q.i)); if (a && this.#dogur(a)) cs.push(a); }
    const yol = new Map(); for (const a of cs) { const k = `${a.x0},${a.z0},${a.d}`; (yol.get(k) || yol.set(k, []).get(k)).push(a); }
    for (const a of cs) {
      let lim = a.max, bos = 99; for (const o of yol.get(`${a.x0},${a.z0},${a.d}`)) if (o !== a && o.s > a.s) bos = Math.min(bos, o.s - a.s - (a.L + o.L) / 2);
      const i = a.x0 + DX[a.d], j = a.z0 + DZ[a.d]; if (a.s > SEG - 6) for (const o of yol.get(`${i},${j},${a.nd}`) || []) bos = Math.min(bos, SEG + a.arc - a.s + o.s - (a.L + o.L) / 2);
      if (a.s < SEG - .3 && this.#kac(i, j) > 2 && !this.#yesil(i, j, a.d)) bos = Math.min(bos, SEG - .35 - a.L / 2 - a.s + .3); if (a.s > SEG - 1.5 && a.nd !== a.d) lim = Math.min(lim, 1.9); if (bos < 3.5) lim = Math.min(lim, Math.max(0, bos - .45) * 1.5);
      a.v += clamp(lim - a.v, -9 * dt, 2.6 * dt); a.s += a.v * dt; if (a.s >= SEG + a.arc) { a.s -= SEG + a.arc; a.x0 = i; a.z0 = j; a.d = a.nd; if (!this.acik.has(`${i},${j},${a.d}`)) { a.sil = 1; continue; } this.#sec(a); }
    }
    this.cars = cs.filter(a => !a.sil || (delete a.sil, false)); const say = {}, o = {}; this.cars.forEach((a, n) => { const i = say[a.k] = (say[a.k] ?? -1) + 1; this.#yer(a, o); Q.setFromAxisAngle(UP, Math.atan2(o.dx, o.dz)); const y = Math.min(a.x0, a.z0) < 0 ? -.05 : .012; M.compose(V.set(o.x, y, o.z), Q, S.setScalar(1)); const ms = this.mesh[a.k]; for (const m of ms) m.setMatrixAt(i, M); ms[0].setColorAt(i, COL.set(PAINT[a.k][a.i % PAINT[a.k].length])); this.blob.setMatrixAt(n, M.compose(V.set(o.x, y + .015, o.z), Q, S.set(1.15, 1, a.L * 1.42))); this.beam.setMatrixAt(n, M.compose(V.set(o.x + o.dx * (a.L / 2 + 1), y + .02, o.z + o.dz * (a.L / 2 + 1)), Q, S.set(1.3, 1, 2.6))); });
    for (const k in this.mesh) for (const m of this.mesh[k]) { m.count = (say[k] ?? -1) + 1; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } this.blob.count = this.beam.count = this.cars.length; this.blob.instanceMatrix.needsUpdate = this.beam.instanceMatrix.needsUpdate = true;
    // trafik ışıkları
    this.lamL.forEach((l, n) => { const y = this.#yesil(l.i, l.j, l.ek ? 0 : 1); this.lamb.setMatrixAt(n, M.makeTranslation(l.x, y ? 1.57 : 1.79, l.z + .07)); this.lamb.setColorAt(n, COL.set(y ? 0x2bff88 : 0xff3a2a).multiplyScalar(1.6)); }); this.lamb.instanceMatrix.needsUpdate = true; if (this.lamb.instanceColor) this.lamb.instanceColor.needsUpdate = true;
    // yayalar
    const n = this.lots.length ? Math.min(yayaSayi, 240) : 0; this.crowd.m.count = this.pBlob.count = n; for (let i = 0; i < n; i++) { const w = this.yaya[i]; w.s += w.v * dt; this.#tur(w.l, w.s, w.h, .8, o); const sg = Math.sign(w.v); Q.setFromAxisAngle(UP, Math.atan2(o.dx * sg, o.dz * sg)); this.crowd.set(i, M.compose(V.set(o.x, .1, o.z), Q, S.setScalar(w.k)), Math.abs(w.s) * 13 + w.p); this.pBlob.setMatrixAt(i, M.compose(V.set(o.x, .125, o.z), Q, S.set(.34, 1, .3))); w.X = o.x; w.Z = o.z; } if (n) { this.crowd.done(); this.pBlob.instanceMatrix.needsUpdate = true; }
  }
  #tur(l, s, h, R, out) { const L = 2 * (h - R), A = Math.PI / 2 * R, P4 = L + A; s = ((s % (4 * P4)) + 4 * P4) % (4 * P4); const k = Math.floor(s / P4), u = s - k * P4; let x, z, dx, dz; if (u < L) { x = -h + R + u; z = -h; dx = 1; dz = 0; } else { const a = (u - L) / R; x = h - R + Math.sin(a) * R; z = -h + R - Math.cos(a) * R; dx = Math.cos(a); dz = Math.sin(a); } for (let i = 0; i < k; i++) { [x, z] = [-z, x]; [dx, dz] = [-dz, dx]; } out.x = bx(l % 9) + x; out.z = bz(Math.floor(l / 9)) + z; out.dx = dx; out.dz = dz; }
}
/** Hızlı tren: burun +x yönünde */
export function tren() {
  const b = new Builder(6), W = 0xf4f6f8, K = 0xc8102e; b.surf = 7; for (let i = 0; i < 6; i++) { const x = -i * 5.3; b.slab(5.1, 1.16, 1.15, W, x, .25, 0, .22).box(5.12, .13, 1.2, K, x, .52, 0); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) b.pane(.62, .34, .03, x - 2 + k * .8, .85, s * .585, 0x14202a, .3 + (k % 4) * .1); b.box(4.6, .12, .8, 0x9aa3ab, x, 1.4, 0).box(3.6, .2, .9, 0x22282d, x, .05, 0); }
  const g = new T.SphereGeometry(1, 20, 12, 0, 6.2832, 0, 1.5708); b.put(g, W, 2.5, .25, 0, 2.3, 1.15, .58).put(g, 0x14202a, 2.75, .5, 0, 1.6, .86, .5, 0, 0, 0, 0).put(g, W, -29, .25, 0, 2.3, 1.15, .58).glow(.08, 0xfff6da, 4.6, .5, .25).glow(.08, 0xfff6da, 4.6, .5, -.25); return b.finish();
}
/** Gemi rotası: doğu ve güney kıyısını dolanan L biçimli hat. k = -1..1 */
export function rota(k, R, o) { const c = 40, a = R - c, L = 320, ark = a * Math.PI / 2, T0 = 2 * L + ark, s = (k + 1) / 2 * T0; if (s < L) { o.x = R; o.z = c - L + s; o.dx = 0; o.dz = 1; } else if (s < L + ark) { const f = (s - L) / a; o.x = c + Math.cos(f) * a; o.z = c + Math.sin(f) * a; o.dx = -Math.sin(f); o.dz = Math.cos(f); } else { o.x = c - (s - L - ark); o.z = R; o.dx = -1; o.dz = 0; } return T0; }
export { FLEET };
