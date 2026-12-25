// Arazi: kıyı çizgisi, dağlar, tarlalar, uzak ormanlar, harita tabanlı deniz ve şehir yolları.
import * as T from 'three';
import { U, CLOUD_FN, SKY_FN, broadleaf, conifer, palmFronds, palmTrunk } from './nature.js';
import { Builder } from './build.js';
import { mergeGeometries } from './vendor-utils.js';

export const P = 12.6, N = 9, HALF = N * P / 2 + 1.3, YOL = 1.3;
export const bx = c => (c - 4) * P, bz = r => (r - 4) * P, nx = i => (i - 4.5) * P;
export const LIMAN = { x: HALF + 20, z: -P, hw: 8, hd: 13 }, HAVA = { x: 0, z: HALF + 22, hw: 32, hd: 9 };
export const RAY_Z = -HALF - 7, TUNEL = HALF + 34;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
/** Şehir tiplerinin arazi karakteri */
export const BIYOM = {
  kiyi: { dag: 62, sivri: .55, kar: 50, a: [.115, .235, .045], b: [.27, .33, .08], kaya: [.3, .28, .25], kum: [.72, .6, .4], agac: [0, 0, 1, 0], cok: 1, tarla: 1, tohum: 3 },
  fiyort: { dag: 105, sivri: 1, kar: 34, a: [.085, .175, .06], b: [.2, .27, .095], kaya: [.25, .26, .28], kum: [.45, .43, .38], agac: [1, 1, 1, 0], cok: 1.35, tarla: .5, tohum: 17 },
  akdeniz: { dag: 44, sivri: .35, kar: 200, a: [.2, .25, .06], b: [.42, .36, .14], kaya: [.46, .33, .24], kum: [.85, .72, .5], agac: [2, 0, 1, 2], cok: .75, tarla: 1, tohum: 29 },
  ada: { dag: 52, sivri: .5, kar: 200, a: [.09, .25, .05], b: [.24, .36, .08], kaya: [.27, .24, .22], kum: [.95, .84, .63], agac: [2, 2, 0, 0], cok: 1.1, tarla: 0, tohum: 41, ada: 1 },
  dag: { dag: 125, sivri: 1.15, kar: 26, a: [.1, .17, .065], b: [.24, .27, .12], kaya: [.28, .28, .29], kum: [.42, .4, .36], agac: [1, 1, 1, 0], cok: 1.4, tarla: .3, tohum: 57, soguk: 1 },
  col: { dag: 58, sivri: .3, kar: 999, a: [.68, .47, .26], b: [.78, .57, .34], kaya: [.56, .33, .2], kum: [.86, .67, .43], agac: [2, 2, 2, 2], cok: .16, tarla: .25, tohum: 71, col: 1 },
};
// küçük ve hızlı gürültü
const h2 = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v) * 2 - 1; };
const fbm = (x, y, o = 4) => { let t = 0, a = .5; for (let i = 0; i < o; i++) { t += vn(x, y) * a; a *= .5; const q = x; x = x * 1.62 - y * 1.18 + 7.1; y = q * 1.18 + y * 1.62 + 3.7; } return t; };
const ridge = (x, y, o = 5) => { let t = 0, a = .55, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(vn(x, y)); n *= n * w; w = clamp(n * 1.7, 0, 1); t += n * a; a *= .5; const q = x; x = x * 1.6 - y * 1.2 + 5.3; y = q * 1.2 + y * 1.6 + 1.9; } return t; };

export class Arazi {
  constructor(tip) { this.b = BIYOM[tip]; this.tip = tip; }
  /** Kıyıya işaretli uzaklık: artı kara, eksi deniz */
  kiyi(x, z) {
    const b = this.b, t = b.tohum, w = fbm(x * .018 + t, z * .018 - t, 3) * 22 + fbm(x * .07 + t, z * .07, 2) * 5; const ic = Math.max(Math.abs(x), Math.abs(z)) < HALF + 9 ? 1 : 0;
    let s = Math.min(HALF + 15 + ss(HALF, HALF + 80, Math.abs(z)) * (22 * vn(z * .012 + t, 3) - 6) - x, HALF + 15 + ss(HALF, HALF + 80, Math.abs(x)) * (22 * vn(x * .012, t) - 6) - z);
    if (b.ada) { const q = Math.hypot((x + 34) / 1.05, z + 34); s = Math.min(s, 158 - q + 8 * vn(x * .03, z * .03)); }
    s += w * ss(HALF - 4, HALF + 26, Math.max(Math.abs(x), Math.abs(z))) * .55; if (!b.ada) { const q = x * .78 + z * .62 - 326 + 16 * vn(x * .017 + t, z * .017) + 6 * vn(x * .05, z * .05 + t); if (q > s) s = q; } return ic ? Math.max(s, 6.5) : s;
  }
  yuk(x, z, s = this.kiyi(x, z)) {
    const b = this.b, t = b.tohum; if (s < 0) return -1.15 + Math.max(-26, s * .19 - .1); let h = s < 6 ? -1.25 + ss(0, 6, s) * 1.11 : -.14;
    const dx = -x - HALF - 8, dz = -z - HALF - 8, d = Math.max(dx, dz); if (d > 0) { const m = ss(2, 105, d) * ss(4, 46, s), k = ss(0, 26, d) * ss(4, 26, s); h += k * (2.2 + fbm(x * .03 + t, z * .03, 3) * 5); const r = ridge(x * .0098 + t, z * .0098 - t, 5); h += m * b.dag * (Math.pow(r, 1 + b.sivri * .8) * 1.15 + .1 * fbm(x * .05, z * .05, 3)); if (b.col) h += k * Math.abs(Math.sin((x * .7 + z) * .045 + fbm(x * .02, z * .02, 2) * 3)) * 3; }
    const ky = b.ada ? 0 : x * .78 + z * .62 - 326; if (ky > 0) { h += ss(4, 60, ky) * ss(4, 30, s) * (10 + 26 * Math.pow(ridge(x * .008 + t, z * .008, 4), 1.2) + fbm(x * .03, z * .03, 3) * 5); }
    // yol ve ray yarması
    for (const q of [d < 30 && dx > -9 ? Math.abs(z - nx(3)) : 99, d < 30 && dz > -9 ? Math.abs(x - nx(3)) : 99, dx > -9 && dx < 30 ? Math.abs(z - RAY_Z) : 99]) if (q < 14) h = Math.min(h, -.16 + Math.max(0, q - 2.6) * .85);
    return h;
  }
  /** Deniz gölgelendiricisi için kıyı haritası */
  harita(n = 448, boy = 1200) { const a = new Float32Array(n * n), hf = new Uint16Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) a[j * n + i] = this.kiyi(((i + .5) / n - .5) * boy, ((j + .5) / n - .5) * boy); for (let i = 0; i < a.length; i++) hf[i] = T.DataUtils.toHalfFloat(a[i]); const t = new T.DataTexture(hf, n, n, T.RedFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; this.boy = boy; return t; }
  mesh(n = 230) {
    const p = new Float32Array((n + 1) ** 2 * 3), a = new Float32Array((n + 1) ** 2), ix = [], w = u => { const t = u * 2 - 1; return 660 * (.24 * t + .76 * t * t * t); };
    for (let j = 0, k = 0; j <= n; j++) for (let i = 0; i <= n; i++, k++) { const x = w(i / n), z = w(j / n), s = this.kiyi(x, z); p[k * 3] = x; p[k * 3 + 1] = this.yuk(x, z, s); p[k * 3 + 2] = z; a[k] = s; }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; if (p[q * 3 + 1] < -9 && p[(q + n + 2) * 3 + 1] < -9) continue; ix.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('aS', new T.BufferAttribute(a, 1)); g.setIndex(ix); g.computeVertexNormals();
    const m = new T.MeshStandardMaterial({ roughness: .95, envMapIntensity: .4 }), b = this.b, c = v => ({ value: new T.Vector3(...v) }); this.u = { uA: c(b.a), uB: c(b.b), uKaya: c(b.kaya), uKum: c(b.kum), uKarY: { value: b.kar }, uTarla: { value: b.tarla }, uCol: { value: b.col ? 1 : 0 } };
    m.onBeforeCompile = sh => {
      for (const k in U) sh.uniforms[k] = U[k]; Object.assign(sh.uniforms, this.u);
      sh.vertexShader = 'attribute float aS; varying vec3 vWP, vWN; varying float vS;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(position,1.)).xyz; vWN = normal; vS = aS;');
      sh.fragmentShader = `varying vec3 vWP, vWN; varying float vS; uniform vec3 uA, uB, uKaya, uKum; uniform float uKarY, uTarla, uCol; ${CLOUD_FN}
        float hh(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx + 33.33); return fract((p.x+p.y)*p.y*7.); }\n` + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 w = vWP.xz; float ny = normalize(vWN).y; vec4 g1 = texture(uDet, vec3(w*.3,3.)), g2 = texture(uDet, vec3(w*.031,3.)), g3 = texture(uDet, vec3(w.yx*.0085,8.)), k1 = texture(uDet, vec3(w*.09 + vWP.y*.06,8.)), sd = texture(uDet, vec3(w*.11,4.));
          vec3 ot = mix(uA, uB, clamp(g3.b*1.15 - .35 + (g2.a-.5)*.6, 0., 1.)); ot *= (g1.b*1.2 + .36) * (.62 + g2.a*.72) * mix(uCim, vec3(1.), uCol); float cal = texture(uDet, vec3(w*.0135+.3,8.)).b; ot = mix(ot, uA*vec3(.62,.72,.5)*(.6+g1.b*.6), smoothstep(.52,.74,cal)*.62*(1.-uCol)); float cic = smoothstep(.62,.7,texture(uDet, vec3(w*.021+.7,8.)).b) * step(.86, g1.b*.55+texture(uDet, vec3(w*.61,3.)).b*.5); ot += cic*mix(vec3(.5,.36,.05), vec3(.42,.3,.4), step(.5,fract(w.x*.013)))*(1.-uCol)*(1.-uKar);
          // tarlalar: eğik ızgarada renk ve pulluk izleri
          float dis = max(max(-w.x, -w.y), 0.); vec2 q = mat2(.86,.5,-.5,.86)*w/vec2(15.,11.) + (texture(uDet, vec3(w*.004,8.)).rg-.5)*.5; vec2 id = floor(q), f = fract(q); float hv = hh(id), tar = uTarla * step(.42, hv) * smoothstep(${(HALF - 2).toFixed(1)}, ${(HALF + 6).toFixed(1)}, dis) * (1.-smoothstep(${(HALF + 56).toFixed(1)}, ${(HALF + 84).toFixed(1)}, dis)) * smoothstep(.975,.992,ny) * smoothstep(9.,16.,vS);
          vec3 tc = hv < .56 ? vec3(.44,.34,.1) : hv < .7 ? vec3(.2,.31,.07) : hv < .85 ? vec3(.24,.16,.09) : vec3(.4,.4,.13); vec2 ax = hv > .7 ? f : f.yx; tc *= .82 + .3*smoothstep(-.4,.4,sin(ax.x*75.)) ; float kn = smoothstep(.0,.045,min(min(f.x,1.-f.x),min(f.y,1.-f.y))); tc = mix(uA*.55, tc*(g1.b*.5+.7), kn); ot = mix(ot, tc, tar*.9);
          float kaya = smoothstep(.86,.7, ny + (k1.b-.5)*.16); vec3 ky = uKaya * (.55 + k1.b*.8) * (.85 + .3*sin(vWP.y*1.7 + k1.a*5.)*uCol + .1);
          vec3 c = mix(ot, ky, kaya*(1.-tar)); vec3 km = uKum * (sd.b*.75+.3) * mix(1., .62, smoothstep(1.6, .1, vS)); c = mix(km, c, smoothstep(4.2, 6.4, vS + (g2.b-.5)*2.4));
          float kr = smoothstep(uKarY, uKarY + 16., vWP.y + (k1.b-.5)*22.) * smoothstep(.52,.72,ny + (k1.b-.5)*.12); float mev = uKar * smoothstep(.55,.75,ny) * smoothstep(3.,7.,vS) * smoothstep(.12,.5,k1.b*.6+g1.b*.4); c = mix(c, vec3(.82,.87,.94)*(.86+g1.b*.2), clamp(max(kr, mev*.94),0.,1.)); diffuseColor.rgb = c;`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nvec2 dn = mix(g1.rg*2.-1., (texture(uDet, vec3(w*.12 + vWP.y*.1,8.)).rg*2.-1.)*1.6, kaya); normal = normalize(normal + mat3(viewMatrix) * vec3(dn.x,0.,dn.y) * .55);`)
        .replace('#include <opaque_fragment>', 'outgoingLight *= cloudShade(vWP.xz);\n#include <opaque_fragment>');
    };
    const o = new T.Mesh(g, m); o.receiveShadow = true; o.frustumCulled = false; return o;
  }
  /** Seyrek yapraklı uzak ağaçlar; bölümlere ayrılır ki kameranın görmedikleri çizilmesin */
  orman(mats, tints) {
    const b = this.b, A = [[0, 1.75, 0, .62], [.4, 1.5, .2, .5], [-.4, 1.55, -.18, .5], [.05, 2.2, .05, .48]]; const buyut = (g, k) => { const p = g.attributes.position; for (let q = 0; q < p.count; q += 4) { let x = 0, y = 0, z = 0; for (let j = 0; j < 4; j++) { x += p.getX(q + j) / 4; y += p.getY(q + j) / 4; z += p.getZ(q + j) / 4; } for (let j = 0; j < 4; j++) p.setXYZ(q + j, x + (p.getX(q + j) - x) * k, y + (p.getY(q + j) - y) * k, z + (p.getZ(q + j) - z) * k); } return g; };
    Arazi.lod ??= [buyut(broadleaf(17, A, 40), 1.55).translate(0, -.62, 0).scale(1.12, 1.18, 1.12), (() => { const g = conifer(), i = g.index.array, k = []; for (let q = 0; q < i.length; q += 6) if ((q / 6) % 2 === 0) k.push(...i.slice(q, q + 6)); g.setIndex(k); return g; })(), palmFronds()]; Arazi.govde ??= new T.CylinderGeometry(.06, .11, 1.1, 5, 1, true).translate(0, .45, 0);
    const hucre = new Map(), M = new T.Matrix4(), Q = new T.Quaternion(), UP = new T.Vector3(0, 1, 0), V = new T.Vector3(), S = new T.Vector3(); let n = 0; const ek = (x, z, y, s, tur) => { const k = `${Math.floor(x / 90)},${Math.floor(z / 90)},${tur}`; (hucre.get(k) || hucre.set(k, []).get(k)).push([x, y, z, s]); n++; };
    let r = b.tohum * 7919; const R = () => (r = r * 16807 % 2147483647) / 2147483647; const grp = new T.Group();
    for (let k = 0; k < 9000 * b.cok && n < 2600; k++) { const u = Math.pow(R(), .62) * 250, a = R() * 6.283, x = -46 + Math.cos(a) * u, z = -46 + Math.sin(a) * u, ic = Math.max(Math.abs(x), Math.abs(z)); if (ic < HALF + 4) continue; const s = this.kiyi(x, z); if (s < 7) continue; if (Math.abs(z - RAY_Z) < 3.4 || Math.abs(z - nx(3)) < 3.6 || Math.abs(x - nx(3)) < 3.6) continue; const y = this.yuk(x, z, s); if (y > b.kar + 6 || y > 62) continue; if (vn(x * .035 + 5, z * .035) + .25 < R() * .9 - .25) continue; const eg = Math.abs(this.yuk(x + 1.5, z, this.kiyi(x + 1.5, z)) - y); if (eg > 1.9) continue; ek(x, z, y - .1, (b.ada || b.col ? .95 : 1.15) + R() * .8, b.agac[Math.floor(R() * 4)]); }
    this.gruplar = [];
    for (const [k, l] of hucre) { const tur = +k.split(',')[2], m = new T.InstancedMesh(Arazi.lod[tur], mats[tur], l.length); l.forEach(([x, y, z, s], i) => { M.compose(V.set(x, y, z), Q.setFromAxisAngle(UP, x * 3.1 + z), S.set(s, s * (.9 + (i % 5) * .07), s)); m.setMatrixAt(i, M); }); m.userData.tur = tur; m.computeBoundingSphere(); m.castShadow = false; grp.add(m); this.gruplar.push(m); const kok = tur === 2 ? (Arazi.pal ??= palmTrunk()) : Arazi.govde, tm = new T.InstancedMesh(kok, Arazi.kab ??= new T.MeshStandardMaterial({ color: 0x5a4332, roughness: 1 }), l.length); tm.instanceMatrix = m.instanceMatrix; tm.boundingSphere = m.boundingSphere; grp.add(tm); }
    this.boya(tints); return grp;
  }
  boya(t) { const a = new T.Color(), c = new T.Color(), E = { 0: 0, 1: 4, 2: 5 }; for (const m of this.gruplar || []) { const [p, q] = t[E[m.userData.tur]], [p2, q2] = t[1]; for (let i = 0; i < m.count; i++) { const h = h2(i, m.id), y = m.userData.tur === 0 && h > .5; a.set(y ? p2 : p).lerp(c.set(y ? q2 : q), h2(i, 7)); m.setColorAt(i, a.multiplyScalar(.86)); } m.instanceColor.needsUpdate = true; } }
}

/** Deniz: kıyı uzaklığı haritadan okunur; sığ turkuaz, köpük, gemi izi */
export function denizYap(tex, boy) {
  const m = new T.ShaderMaterial({ uniforms: Object.assign({ uKiyi: { value: tex }, uBoy: { value: boy } }, U),
    vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `${CLOUD_FN} ${SKY_FN} varying vec3 w; uniform sampler2D uKiyi, uRef; uniform mat4 uRefM; uniform float uRefG; uniform float uBoy; uniform vec4 uShip[7]; uniform vec3 uShipL[7];
      vec4 wt(vec2 p){ return texture(uDet, vec3(p, 7.)); }
      void main(){
        vec2 p = w.xz, cu = p/uBoy + .5; float ic = step(0.,cu.x)*step(cu.x,1.)*step(0.,cu.y)*step(cu.y,1.); float d = mix(60., -texture(uKiyi, cu).r, ic);
        vec2 q1 = abs(p - vec2(${LIMAN.x.toFixed(1)},${LIMAN.z.toFixed(1)})) - vec2(8.,13.), q2 = abs(p - vec2(${HAVA.x.toFixed(1)},${HAVA.z.toFixed(1)})) - vec2(32.,9.); d = min(d, 2.2 + min(length(max(q1,0.)), length(max(q2,0.))));
        vec3 vd = cameraPosition - w; float dist = length(vd); vd /= dist; float t = uTime;
        vec2 n = (wt(p*.021 + t*vec2(.0045,.003)).rg - .5)*1.15 + (wt(p.yx*.047 - t*vec2(.008,-.005)).rg - .5)*.95; float nr = 1. - smoothstep(60., 260., dist);
        n += ((wt(p*.13 + t*vec2(.018,.012)).rg - .5)*.8 + (wt(p.yx*.33 - t*vec2(.03,.022)).rg - .5)*.45) * (.25 + .75*nr);
        float far = smoothstep(120., 900., dist); vec3 N = normalize(vec3(n.x*.62, 1. , n.y*.62) * vec3(1.-far*.6,1.,1.-far*.6));
        float swell = texture(uDet, vec3(p*.013 + t*.002, 8.)).b; float dep = max(0., d + (swell-.5)*5.);
        vec3 sand = vec3(.78,.68,.47) * (.8 + texture(uDet, vec3((p+n*1.2)*.11, 4.)).b*.4); float ca = min(wt((p+n)*.075 + t*.011).b, wt((p-n)*.082 - t*.009 + .4).b); sand += ca*vec3(.5,.55,.42)*(1.-uNight);
        vec3 deep = mix(vec3(.004,.075,.135), vec3(.008,.13,.19), swell); vec3 turq = vec3(.03,.40,.42); vec3 body = mix(turq, deep, smoothstep(3., 40., dep)); vec3 abso = exp(-dep*vec3(.42,.12,.10)); vec3 c = mix(body, sand*vec3(.72,.95,.9), abso*exp(-dep*.09));
        c += turq * max(0., n.x + n.y)*.35 * (1.-smoothstep(20.,90.,dep)); float sh = cloudShade(p); c *= mix(1., .11, uNight) * sh;
        float fr = .02 + .98*pow(1. - max(dot(N,vd),0.), 5.); vec3 R = reflect(-vd, N); R.y = abs(R.y); vec3 sk = skyCol(R); if (uRefG > .5) { vec4 rp = uRefM * vec4(w, 1.); vec2 ru = rp.xy/rp.w + vec2(n.x, n.y*1.5)*(.05 + .02*nr)*clamp(40./dist,.3,1.); vec3 rr = texture(uRef, clamp(ru, .002, .998)).rgb; rr += texture(uRef, clamp(ru + vec2(n.y,.9)*.010, .002, .998)).rgb; sk = min(rr*.5, vec3(6.)); fr = .035 + .965*pow(1. - max(dot(normalize(mix(vec3(0.,1.,0.), N, .72)), vd), 0.), 4.2); }
        c = mix(c, sk, clamp(fr*1.08,0.,.95));
        vec3 H = normalize(vd + uSun); float sp = pow(max(dot(normalize(vec3(n.x*1.25,1.,n.y*1.25)),H),0.), 260.); float yol = pow(max(dot(normalize(vec3(n.x*2.1,1.,n.y*2.1)),H),0.), 90.); c += uGlow * (sp * mix(6.5, .6, uNight) + yol*uAks*1.5) * sh;
        float fo = wt(p*.16 + n*.35).a, fo2 = wt(p*.41 - n*.3 + .3).a; float ph = d*.42 + t*.42 + (texture(uDet, vec3(p*.03, 8.)).b-.5)*5.; float wave = pow(.5+.5*sin(ph), 7.) * smoothstep(15., 1.5, d) ;
        float edge = 1. - smoothstep(.0, 1.7 + .7*sin(t*.42 + swell*6.), d); float foam = clamp(edge*1.25 - (1.-fo)*.42, 0., 1.) + wave*smoothstep(.28,.8,fo*.75+fo2*.45)*.95;
        float cap = smoothstep(.80,.97, texture(uDet, vec3(p*.02 + t*.004, 8.)).a) * smoothstep(.42,.85,fo) * smoothstep(12.,40.,d); foam += cap*.28*nr;
        for (int i = 0; i < 7; i++) { vec2 r = p - uShip[i].xy, dr = uShip[i].zw; float L = uShipL[i].x, B = uShipL[i].y, a = -dot(r, dr) + L*.5, s = abs(r.x*dr.y - r.y*dr.x); if (a < -L*.1 || a > L*5. || s > L*1.6) continue; float k = max(0., a - L);
          float core = smoothstep(B*.62 + k*.05, B*.1, s) * step(L*.9, a) * exp(-k/(L*1.5)); float arm = B*.35 + a*.26, v = exp(-pow((s - arm)/(.10*B + a*.022 + .06), 2.)) * exp(-a/(L*1.5)) * smoothstep(-L*.05, L*.15, a); float side = smoothstep(B*.26 + .1, 0., abs(s - B*.5)) * step(a, L*1.05) * step(0., a);
          foam += (core*(.35 + fo*.9) + v*(.12 + fo*.95) + side*(.25 + fo2*.6)) * uShipL[i].z; }
        c = mix(c, vec3(.93,.97,.98)*mix(1.,.17,uNight)*sh, clamp(foam,0.,.95)); c = mix(c, uHor, smoothstep(380., 1900., dist)); gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const s = new T.Mesh(new T.CircleGeometry(3200, 64).rotateX(-Math.PI / 2), m); s.position.y = -1.15; s.frustumCulled = false; s.renderOrder = 8; return s;
}

/** Bir imar bölgesinin yolları, kaldırımları, çizgileri ve lambaları */
export function bolgeYol(z, lamba) {
  const b = new Builder(5 + z), r0 = Math.floor(z / 3) * 3, c0 = z % 3 * 3, cx = bx(c0 + 1), cz = bz(r0 + 1), W = 3 * P + 2.6; b.slab(W + 1.4, W + 1.4, .1, 0xc9ccd0, cx, -.2, cz, 2).slab(W, W, .12, 0x565c66, cx, -.12, cz, 1.6);
  const ciz = (x, zz, w, d) => b.box(w, .012, d, 0xf5f1e2, x, .002, zz);
  for (let c = c0; c < c0 + 3; c++) for (let r = r0; r < r0 + 3; r++) b.slab(10, 10, .1, 0xd2d3d4, bx(c), 0, bz(r), 1.1);
  for (let i = c0; i <= c0 + 3; i++) for (let r = r0; r < r0 + 3; r++) { const x = nx(i); for (let k = -3; k <= 3; k++) ciz(x, bz(r) + k * 1.1, .1, .6); for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) ciz(x + k * .46, bz(r) + s * 4.5, .25, .85); }
  for (let j = r0; j <= r0 + 3; j++) for (let c = c0; c < c0 + 3; c++) { const q = nx(j); for (let k = -3; k <= 3; k++) ciz(bx(c) + k * 1.1, q, .6, .1); for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) ciz(bx(c) + s * 4.5, q + k * .46, .85, .25); }
  for (let c = c0; c < c0 + 3; c++) for (let r = r0; r < r0 + 3; r++) for (const [sx, sz] of [[1, -1], [-1, 1]]) { const x = bx(c) + sx * 4.86, q = bz(r) + sz * 2.2; b.lamp(x, .1, q, 2.7); lamba.push([x, q]); }
  return b.finish();
}
/** Şehirler arası yol, tren hattı, köprü ayakları, tüneller, rıhtım ve havaalanı dolgusu */
export function altyapi(ada) {
  const b = new Builder(77), A = 0x565c66, u = nx(3), a0 = -TUNEL - 6, a1 = HALF - 1, L = a1 - a0, m = (a0 + a1) / 2;
  b.box(L, .06, 2.6, A, m, -.12, u).box(2.6, .06, L, A, u, -.121, m); b.surf = 4; b.box(L, .05, 3.3, 0xc9a26d, m, -.15, u).box(3.3, .05, L, 0xc9a26d, u, -.151, m); delete b.surf; for (let i = 0; i < L / 1.6; i++) { const q = a0 + i * 1.6; b.box(.8, .012, .09, 0xf5f1e2, q, -.06, u).box(.09, .012, .8, 0xf5f1e2, u, -.06, q); }
  const x0 = -TUNEL - 8, x1 = 330; b.surf = 2; b.box(HALF + 14 - x0, .14, 2.2, 0x8d8b84, (x0 + HALF + 14) / 2, -.18, RAY_Z).box(x1 - HALF - 12, .5, 2.3, 0xc9ccd0, (x1 + HALF + 12) / 2, -.55, RAY_Z); delete b.surf; for (const s of [-1, 1]) b.box(x1 - x0, .07, .07, 0x9aa3ab, (x0 + x1) / 2, -.02, RAY_Z + s * .42).box(x1 - HALF - 12, .3, .1, 0xdfe3e6, (x1 + HALF + 12) / 2, -.05, RAY_Z + s * 1.1);
  for (let i = 0; i < (HALF + 14 - x0) / 1.1; i++) b.box(.3, .05, 1.5, 0x6b5a48, x0 + i * 1.1, -.05, RAY_Z); for (let x = HALF + 18; x < 112; x += 11) { b.box(1.2, 4, 2, 0xb9bfc4, x, -4.5, RAY_Z).put(new T.CylinderGeometry(1, 1, 1, 14, 1, false, 0, Math.PI), 0xb9bfc4, x + 5.5, -.6, RAY_Z, 1, 1, 1, 0, 0, 0); }
  for (const [x, z, ry] of [[-TUNEL + 2, u, 0], [-TUNEL + 2, RAY_Z, 0], [u, -TUNEL + 2, Math.PI / 2]]) { const k = ry ? 0 : 1; const w = (dx, dz) => k ? [x + dx, z + dz] : [x + dz, z - dx]; for (const s of [-1, 1]) { const [p, q] = w(0, s * 2); b.box(1.6, 3.2, 1, 0xa7a297, p, -.2, q, ry); } let [p, q] = w(0, 0); b.box(1.8, 1.1, 5.2, 0xb7b2a6, p, 2.7, q, ry); [p, q] = w(-.5, 0); b.box(.4, 3, 3.2, 0x0b0d10, p, -.2, q, ry); }
  b.slab(16, 26, 3, 0xb9bfc4, LIMAN.x, -2.95, LIMAN.z, .5).slab(64, 18, 3, 0xb9bfc4, HAVA.x, -2.95, HAVA.z, .5); b.slab(LIMAN.x - 8 - HALF + 3, 4, 2.6, 0xb9bfc4, (LIMAN.x - 8 + HALF) / 2, -2.62, LIMAN.z + P / 2, .3).slab(LIMAN.x - 8 - HALF + 4, 2.6, .05, A, (LIMAN.x - 8 + HALF) / 2, -.02, LIMAN.z + P / 2, .1); b.slab(4.4, HAVA.z - 9 - HALF + 3, 2.6, 0xb9bfc4, nx(6), -2.62, (HAVA.z - 9 + HALF) / 2, .3).slab(2.6, HAVA.z - 9 - HALF + 4, .05, A, nx(6), -.02, (HAVA.z - 9 + HALF) / 2, .1);
  for (let i = 0; i < 12; i++) b.torus(.32, .13, 0x22282d, LIMAN.x + 8.1, -.7, LIMAN.z - 11.6 + i * 2.1, 0); for (let i = 0; i < 14; i++) for (const s of [-1, 1]) b.ball(.5 + b.rnd() * .5, [0x8d8b84, 0x77756f, 0xa19c90][i % 3], -31 + i * 4.7 + b.rnd(), -1.2, HAVA.z + s * 9.2, .7, 1);
  for (let i = 0; i < 12; i++) { const x = 38 - i * 3.6, z = HALF + 12.2; if (Math.abs(x - nx(6)) < 4) continue; const cl = [[0xc23b32, 0xf4efe4], [0x2b6a94, 0xf4efe4], [0xd99a2b, 0xf4efe4]][i % 3]; b.parasol(x, -.55, z, .62, cl[0], cl[1], .8).lounger(x + .5, -.55, z + .1, .2).lounger(x - .5, -.55, z + .15, -.15); } return b;
}
