// Sinematik görüntü: çok örneklemeli HDR hedef, temas gölgesi (SSAO), ışık taşması, renk düzeltme ve kenar karartma.
import * as T from 'three';
const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const mat = (fs, u, o = {}) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, ...o });
export class Post {
  constructor(r) {
    this.r = r; this.on = true; this.ao = true; const v = () => ({ value: null }), H = { type: T.HalfFloatType, depthBuffer: false }; this.sahne = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }); this.sahne.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
    this.m = [0, 1, 2, 3].map(() => new T.WebGLRenderTarget(4, 4, H)); this.u = [0, 1, 2].map(() => new T.WebGLRenderTarget(4, 4, H)); this.aoT = new T.WebGLRenderTarget(4, 4, { depthBuffer: false });
    this.kam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new T.Mesh(new T.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc = new T.Scene(); this.sc.add(this.q);
    this.az = mat(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float esik; void main(){ vec3 c = vec3(0.); for (int i=0;i<4;i++){ vec2 o = vec2(i<2?-1.:1., (i==0||i==2)?-1.:1.); vec3 s = min(texture2D(t, v + o*px).rgb, vec3(24.)); c += s; } c *= .25; if (esik > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(esik, esik*2.4, l); } gl_FragColor = vec4(c, 1.); }`, { t: v(), px: { value: new T.Vector2() }, esik: { value: 0 } });
    this.yu = mat(`varying vec2 v; uniform sampler2D t, a; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb*4.; for (int i=0;i<4;i++){ float s = i<2?-1.:1.; c += texture2D(t, v + (i%2==0 ? vec2(s,0.) : vec2(0.,s))*px*1.5).rgb*2.; c += texture2D(t, v + vec2(s, (i%2==0)?1.:-1.)*px*1.5).rgb; } gl_FragColor = vec4(texture2D(a, v).rgb + c/16., 1.); }`, { t: v(), a: v(), px: { value: new T.Vector2() } });
    this.aoM = mat(`varying vec2 v; uniform sampler2D d; uniform mat4 iP, P; uniform vec2 px; uniform float yar; vec3 kon(vec2 u){ u = (floor(u/px)+.5)*px; vec4 q = iP * vec4(vec3(u, texture2D(d, u).r)*2.-1., 1.); return q.xyz/q.w; }
      void main(){ float z = texture2D(d, v).r; if (z > .99999) { gl_FragColor = vec4(1.); return; } vec3 p = kon(v); vec3 a = kon(v+vec2(px.x,0.))-p, a2 = p-kon(v-vec2(px.x,0.)), b = kon(v+vec2(0.,px.y))-p, b2 = p-kon(v-vec2(0.,px.y)); vec3 n = normalize(cross(abs(a.z)<abs(a2.z)?a:a2, abs(b.z)<abs(b2.z)?b:b2));
        float r = yar * P[1][1] / -p.z * .5, f = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))*6.2832, o = 0.; r = min(r, .09);
        for (int i=0;i<10;i++){ float k = (float(i)+.5)/10., g = f + float(i)*2.39996; vec2 u = v + vec2(cos(g)*P[0][0]/P[1][1], sin(g))*r*sqrt(k); vec3 q = kon(u) - p; float l = length(q); o += max(0., dot(q, n)/l - .16) * smoothstep(yar*2., yar*.2, l); }
        gl_FragColor = vec4(vec3(1. - clamp(o/10.*2.1, 0., .85)), 1.); }`, { d: v(), iP: { value: new T.Matrix4() }, P: { value: new T.Matrix4() }, px: { value: new T.Vector2() }, yar: { value: 1.5 } });
    this.son = mat(`varying vec2 v; uniform sampler2D t, b, o; uniform vec2 apx; uniform float aoG, tas, vin, zaman, gece, cine, hz; uniform vec2 gs; float rn(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec3 c = texture2D(t, v).rgb; if (aoG > 0.) { float a = 0.; for (int i=0;i<4;i++) a += texture2D(o, v + vec2(i<2?-1.:1., (i==0||i==2)?-1.:1.)*apx).r; float l = dot(c, vec3(.3,.59,.11)); c *= mix(1., a*.25, aoG * (1. - smoothstep(.9, 2.6, l))); }
        vec3 bl = texture2D(b, v).rgb; c += bl*tas; if (cine > 0.) { float k = smoothstep(.18,.62,abs(v.y-.5)) * cine; c = mix(c, c*.96 + bl*.1, k); }
        if (hz > .005) { vec2 dd = (gs - v)*.055, u = v; float w = 1.; vec3 h = vec3(0.); for (int i=0;i<14;i++) { u += dd; h += min(texture2D(b, clamp(u,0.,1.)).rgb, vec3(3.))*w; w *= .9; } c += h/14.*hz; }
        float l = dot(c, vec3(.2126,.7152,.0722)); c = mix(vec3(l), c, 1.09); c *= mix(vec3(.965,.99,1.05), vec3(1.035,1.,.955), smoothstep(.05,.7,l)); vec2 q = v-.5; c *= 1. - dot(q,q)*vin; c += (fract(52.9829189*fract(dot(gl_FragCoord.xy + zaman*37., vec2(.06711056,.00583715))))-.5)*.006;
        gl_FragColor = vec4(max(c, 0.), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`, { t: v(), b: v(), o: v(), apx: { value: new T.Vector2() }, aoG: { value: .9 }, tas: { value: .3 }, vin: { value: .5 }, zaman: { value: 0 }, gece: { value: 0 }, cine: { value: 0 }, hz: { value: 0 }, gs: { value: new T.Vector2() } });
  }
  boyut(w, h) { w = Math.max(8, Math.floor(w)); h = Math.max(8, Math.floor(h)); if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.sahne.setSize(w, h); this.m.forEach((t, i) => t.setSize(Math.max(2, w >> i + 1), Math.max(2, h >> i + 1))); this.u.forEach((t, i) => t.setSize(Math.max(2, w >> i + 1), Math.max(2, h >> i + 1))); this.aoT.setSize(w >> 1, h >> 1); }
  #gec(m, t) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.kam); }
  ciz(scene, cam, { gece = 0, zaman = 0, cine = 0, hz = 0, gs = [0, 0] } = {}) {
    const r = this.r; if (!this.on) { r.setRenderTarget(null); r.render(scene, cam); return; }
    r.setRenderTarget(this.sahne); r.render(scene, cam); this.bilgi = { calls: r.info.render.calls, tri: r.info.render.triangles };
    if (this.ao) { const u = this.aoM.uniforms; u.d.value = this.sahne.depthTexture; u.P.value.copy(cam.projectionMatrix); u.iP.value.copy(cam.projectionMatrixInverse); u.px.value.set(1 / this.w, 1 / this.h); this.#gec(this.aoM, this.aoT); }
    let k = this.sahne; this.m.forEach((t, i) => { const u = this.az.uniforms; u.t.value = k.texture; u.px.value.set(.5 / k.width, .5 / k.height); u.esik.value = i ? 0 : 1.15 - gece * .55; this.#gec(this.az, t); k = t; });
    for (let i = 2; i >= 0; i--) { const u = this.yu.uniforms; u.t.value = k.texture; u.a.value = this.m[i].texture; u.px.value.set(1 / k.width, 1 / k.height); this.#gec(this.yu, this.u[i]); k = this.u[i]; }
    const u = this.son.uniforms; u.t.value = this.sahne.texture; u.b.value = this.u[0].texture; u.o.value = this.aoT.texture; u.apx.value.set(1 / this.w, 1 / this.h); u.aoG.value = this.ao ? .95 - gece * .35 : 0; u.tas.value = .16 + gece * .22; u.vin.value = .42 + cine * .5; u.zaman.value = zaman % 7; u.cine.value = cine; u.hz.value = hz; u.gs.value.set(...gs); this.#gec(this.son, null);
  }
}
