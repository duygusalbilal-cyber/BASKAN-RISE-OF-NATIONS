// Düzlemsel yansıma: sahne deniz seviyesine göre aynalanıp ayrı bir hedefe çizilir. Deniz ve ıslak yollar bunu okur.
import * as T from 'three';
import { U } from './nature.js';
export const H = -1.15;
const P = new T.Vector3(), Y = new T.Vector3(), UP = new T.Vector3(), PL = new T.Plane(), Q = new T.Vector4(), K = new T.Vector4(), R = new T.Matrix4();
export class Yansima {
  constructor(r) { this.r = r; this.t = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }); this.c = new T.PerspectiveCamera(); this.on = true; U.uRef.value = this.t.texture; }
  boyut(w, h) { this.t.setSize(Math.max(8, w | 0), Math.max(8, h | 0)); }
  ciz(scene, cam) {
    U.uRefG.value = this.on ? 1 : 0; if (!this.on || this.yari && (this.n = (this.n || 0) + 1) % 2) return; const c = this.c; R.extractRotation(cam.matrixWorld); P.setFromMatrixPosition(cam.matrixWorld); Y.set(0, 0, -1).applyMatrix4(R).add(P); UP.set(0, 1, 0).applyMatrix4(R); P.y = 2 * H - P.y; Y.y = 2 * H - Y.y; UP.y *= -1;
    c.position.copy(P); c.up.set(UP.x, UP.y, UP.z); c.lookAt(Y); c.near = cam.near; c.far = cam.far; c.updateMatrixWorld(); c.projectionMatrix.copy(cam.projectionMatrix); U.uRefM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // eğik yakın düzlem: su altında kalan hiçbir şey yansımaya girmez
    PL.normal.set(0, 1, 0); PL.constant = -H - .04; PL.applyMatrix4(c.matrixWorldInverse); K.set(PL.normal.x, PL.normal.y, PL.normal.z, PL.constant); const e = c.projectionMatrix.elements; Q.x = (Math.sign(K.x) + e[8]) / e[0]; Q.y = (Math.sign(K.y) + e[9]) / e[5]; Q.z = -1; Q.w = (1 + e[10]) / e[14]; K.multiplyScalar(2 / K.dot(Q)); e[2] = K.x; e[6] = K.y; e[10] = K.z + 1; e[14] = K.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const s = this.r.shadowMap.needsUpdate; U.uRef.value = null; U.uRefG.value = 0; this.r.shadowMap.needsUpdate = false; this.r.setRenderTarget(this.t); this.r.clear(); this.r.render(scene, c); this.r.shadowMap.needsUpdate = s; this.r.setRenderTarget(null); U.uRef.value = this.t.texture; U.uRefG.value = 1;
  }
}
