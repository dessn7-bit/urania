'use strict';
/* Video sahnelerinin ortak parçaları (mars.js, kis.js): vektörler, WebGL kurulumu, uygulamanın yıldızları, ışık, çizgi.
   Senaryonun `betikler` listesinden yüklenir. Değiştirilirse eski videoların kareleri de değişir: <ad>_kareler.sha256 ile karşılaştır. */
window.sahneOrtak = async function ({ EN, BOY, dokular }) {
  const D = Math.PI / 180;
  const V = (x, y, z) => ({ x, y, z }), nok = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z, cap = (a, b) => V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  const kat = (a, k) => V(a.x * k, a.y * k, a.z * k), top = (...a) => a.reduce((p, q) => V(p.x + q.x, p.y + q.y, p.z + q.z)), uz = a => Math.hypot(a.x, a.y, a.z), bir = a => kat(a, 1 / uz(a));
  const yumusak = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

  /* ---- WebGL ---- */
  const cv = document.createElement('canvas'); cv.width = EN; cv.height = BOY;
  const g = cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error('WebGL2 yok');
  const KOSE = `#version 300 es
  in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
  const ORTAK = `#version 300 es
  precision highp float; precision highp int; out vec4 c;
  float tane(vec2 q){ vec3 a = fract(vec3(q.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
  float titre(vec2 q){ return (tane(q) + tane(q + 71.7) - 1.) / 255.; }             /* 8 bit basamaklarını dağıtan sabit doku */
  float gur(float x, float k){ float i = floor(x), u = fract(x); return mix(tane(vec2(i, k)), tane(vec2(i + 1., k)), u * u * (3. - 2. * u)); }
  float gur2(vec2 q){ vec2 i = floor(q), u = fract(q); u = u * u * (3. - 2. * u); return mix(mix(tane(i), tane(i + vec2(1., 0.)), u.x), mix(tane(i + vec2(0., 1.)), tane(i + 1.), u.x), u.y); }
  vec3 srgb(vec3 v){ v = max(v, 0.); return mix(12.92 * v, 1.055 * pow(v, vec3(1. / 2.4)) - .055, step(.0031308, v)); }`;
  const SIRT = `
  float tepeler(float a, float k, float s){ return .55 * gur(a * s, k) + .28 * gur(a * s * 2.3 + 7., k + 1.) + .12 * gur(a * s * 5.1 + 3., k + 2.) + .05 * gur(a * s * 13., k + 3.); }
  vec4 sirtlar(vec2 h, float px){ vec3 v = vec3(0.); float o = 0.;                   /* h: yatay ve düşey açı (°); px: bir pikselin açısı */
    /* Uydurma, art arda sırtlar: hiçbir gerçek yer değil. Uzak sırt puslu, yakın sırt koyu; aralarında ince sis */
    for (int i = 0; i < 6; i++) { float f = float(i), taban = 1.4 - 1.1 * f - .62 * f * f, boy = 2.6 + .5 * f, sik = .055 + .012 * f;
      float t = taban + boy * (tepeler(h.x + 40. * f + 200., 10. * f + 3., sik) - .45);
      if (i > 1) t += (.09 + .06 * f) * smoothstep(.25, .8, gur(h.x * 1.1, 80. + f)) * (gur(h.x * (7. - .8 * f), 60. + f) + .35 * gur(h.x * (17. - 2. * f), 90. + f));   /* ağaç dizileri */
      float a = smoothstep(-.7 * px, .7 * px, t - h.y), sis = 1. - exp(-max(t - h.y, 0.) / (1.2 + .5 * f));
      vec3 r = mix(vec3(.046, .074, .108), vec3(.007, .012, .020), pow(f / 5., .6)); r += sis * vec3(.026, .040, .056) * (1. - f / 5.4);
      v = mix(v, r, a); o = max(o, a); }
    return vec4(v, o); }`;
  /* Işık: parlak çekirdek + iki kuşaklı yumuşak hale (toplanır) */
  const ISIK = ORTAK + `
  uniform vec4 y; uniform vec3 rk, hale; void main(){ float d = length(vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y) - y.xy), r = y.z;
    float k = r < 16. ? 1.2 * exp(-1.1 * d * d / (r * r)) : smoothstep(r + 1.2, r - 1.2, d), a = max(d - r * .6, 0.), son = smoothstep(r * 26. + 60., r * 6. + 14., d);
    vec2 q = (vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y) - y.xy) / r; vec3 yz = rk; float isn = 1.;
    if (r >= 16.) { float mu = sqrt(max(1. - dot(q, q), 0.)); vec2 w = q / (1. + mu);                       /* Güneş: kenara doğru kararan, taneli yüzey; ışınlı hale (görünüş) */
      yz = mix(vec3(1., .44, .12), rk, pow(mu, .6)) * (.80 + .16 * gur2(w * 9.) + .12 * gur2(w * 23.)); vec2 e = q / max(length(q), 1e-4); isn = (1. - .72 * k) * (.66 + .42 * gur2(e * 3.1 + 9.) + .26 * gur2(e * 8.3)); }
    c = vec4((yz * k + isn * hale * (.62 * exp(-a / (r * 1.05)) + .16 * exp(-a / (r * 4.2))) * son + titre(gl_FragCoord.xy) * son * step(.02, y.w)) * y.w, r < 16. ? 0. : k * y.w); }`;
  const NOKTA = `#version 300 es
  in vec3 y; in vec3 rk; uniform vec2 boyut; out vec3 r; void main(){ r = rk; gl_Position = vec4(y.x / boyut.x * 2. - 1., 1. - y.y / boyut.y * 2., 0., 1.); gl_PointSize = y.z; }`;
  const YILDIZ = `#version 300 es
  precision highp float; in vec3 r; out vec4 c; void main(){ vec2 d = gl_PointCoord * 2. - 1.; float e = dot(d, d); c = vec4(r * (exp(-14. * e) + .16 * exp(-3.5 * e)) * smoothstep(1., .7, e), 0.); }`;
  /* Çizgi parçası: iki ucu yuvarlak (uçtan uca uzaklık); parçalar en parlak olanla birleştiği için dönüşlerde köşe kalmaz */
  const SERIT = `#version 300 es
  in vec2 y; in vec4 uc; in vec2 w; in vec4 r0, r1; uniform vec2 boyut; flat out vec4 U; flat out vec2 W; flat out vec4 A, B; void main(){ U = uc; W = w; A = r0; B = r1; gl_Position = vec4(y.x / boyut.x * 2. - 1., 1. - y.y / boyut.y * 2., 0., 1.); }`;
  const CIZGI = `#version 300 es
  precision highp float; flat in vec4 U; flat in vec2 W; flat in vec4 A, B; uniform vec2 boyut; out vec4 c;
  void main(){ vec2 q = vec2(gl_FragCoord.x, boyut.y - gl_FragCoord.y) - U.xy, e = U.zw - U.xy; float t = clamp(dot(q, e) / max(dot(e, e), 1e-6), 0., 1.), d = length(q - e * t), w = mix(W.x, W.y, t); vec4 r = mix(A, B, t);
    c = vec4(r.rgb * r.a * (smoothstep(w + .7, w - .7, d) + .26 * exp(-pow(d / (w * 2.6 + 1.5), 2.))), 0.); }`;
  function program(v, f) {
    const p = g.createProgram(); [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]].forEach(([t, k]) => { const o = g.createShader(t); g.shaderSource(o, k); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); g.attachShader(p, o); });
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    const u = {}; return { p, u: ad => (ad in u ? u[ad] : (u[ad] = g.getUniformLocation(p, ad))) };
  }
  const ucgen = g.createBuffer(), vaoK = g.createVertexArray(); g.bindVertexArray(vaoK); g.bindBuffer(g.ARRAY_BUFFER, ucgen); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const ekranProgrami = f => { const P = program(KOSE, f), l = g.getAttribLocation(P.p, 'p'); g.bindVertexArray(vaoK); g.bindBuffer(g.ARRAY_BUFFER, ucgen); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0); return P; };
  const tampon = (P, alan) => { const b = g.createBuffer(), v = g.createVertexArray(), adim = alan.reduce((t, a) => t + a[1], 0) * 4; g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, b); let o = 0; alan.forEach(([ad, n]) => { const l = g.getAttribLocation(P.p, ad); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, g.FLOAT, false, adim, o); o += n * 4; }); return { b, v }; };
  const PI = ekranProgrami(ISIK), PY = program(NOKTA, YILDIZ), PC = program(SERIT, CIZGI);
  const tY = tampon(PY, [['y', 3], ['rk', 3]]), tC = tampon(PC, [['y', 2], ['uc', 4], ['w', 2], ['r0', 4], ['r1', 4]]);

  const aniso = g.getExtension('EXT_texture_filter_anisotropic');
  async function doku(ad) {
    const r = await fetch(dokular[ad].url); if (!r.ok) throw new Error('doku alınamadı: ' + ad);
    const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.SRGB8_ALPHA8, dokular[ad].en, dokular[ad].boy, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(await r.arrayBuffer())); g.generateMipmap(g.TEXTURE_2D);
    if (aniso) g.texParameterf(g.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return t;
  }
  /* Uygulamanın yıldızları (J2000): yildizlar.json (≤ 6 kadir), sonuk_yildizlar.bin (6–8 kadir); [ra, dec, kadir, B−V] */
  const yl = (await (await fetch('/veri/yildizlar.json')).json()).y.map(a => a.slice(0, 4));
  { const t = await (await fetch('/veri/sonuk_yildizlar.bin')).arrayBuffer(), n = t.byteLength / 6, v = new DataView(t); for (let i = 0; i < n; i++) { const bv = v.getUint8(5 * n + i); yl.push([v.getUint16(2 * i, true) * 360 / 65536, v.getUint16(2 * n + 2 * i, true) * 180 / 65535 - 90, 2 + v.getUint8(4 * n + i) * 0.025, bv === 255 ? 0.6 : bv * 0.02 - 0.5]); } }
  const yon = (ra, dec) => V(Math.cos(dec * D) * Math.cos(ra * D), Math.cos(dec * D) * Math.sin(ra * D), Math.sin(dec * D)), yv = yl.map(a => yon(a[0], a[1]));
  const bvRenk = bv => (bv < 0 ? [.74, .84, 1] : bv < .5 ? [.90, .94, 1] : bv < 1 ? [1, .95, .84] : [1, .80, .58]);

  const kirp = (x, y, r, is) => { const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(EN, Math.ceil(x + r)), y0 = Math.max(0, Math.floor(BOY - y - r)), y1 = Math.min(BOY, Math.ceil(BOY - y + r)); if (x1 <= x0 || y1 <= y0) return; g.enable(g.SCISSOR_TEST); g.scissor(x0, y0, x1 - x0, y1 - y0); is(); g.disable(g.SCISSOR_TEST); };
  function isik(x, y, r, guc, rk, hale) { if (guc < .003) return; kirp(x, y, r * 26 + 62, () => { g.useProgram(PI.p); g.bindVertexArray(vaoK); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform4f(PI.u('y'), x, y, r, guc); g.uniform3fv(PI.u('rk'), rk); g.uniform3fv(PI.u('hale'), hale); g.drawArrays(g.TRIANGLES, 0, 3); }); }
  /* Çizgi: [x, y, yarı kalınlık, renk, saydamlık]; null: kopuk */
  function serit(n) {
    const v = []; for (let i = 0; i + 1 < n.length; i++) {
      const p = n[i], q = n[i + 1]; if (!p || !q) continue; const x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y); if (l < .01) continue;
      const b = Math.max(p[2], q[2]) * 5 + 6, ex = x / l * b, ey = y / l * b, ortak = [p[0], p[1], q[0], q[1], p[2], q[2], ...p[3], p[4], ...q[3], q[4]];
      const kose = (a, on, yan) => v.push(a[0] + ex * on - ey * yan, a[1] + ey * on + ex * yan, ...ortak);
      kose(p, -1, 1); kose(p, -1, -1); kose(q, 1, 1); kose(q, 1, 1); kose(p, -1, -1); kose(q, 1, -1);
    }
    if (!v.length) return; g.useProgram(PC.p); g.bindVertexArray(tC.v); g.bindBuffer(g.ARRAY_BUFFER, tC.b); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.DYNAMIC_DRAW); g.blendFunc(g.ONE, g.ONE); g.blendEquation(g.MAX); g.uniform2f(PC.u('boyut'), EN, BOY); g.drawArrays(g.TRIANGLES, 0, v.length / 16); g.blendEquation(g.FUNC_ADD);
  }
  /* Yıldız noktaları: [x, y, boy, r, g, b, …] */
  function yildizCiz(ls) {
    if (!ls.length) return; g.useProgram(PY.p); g.bindVertexArray(tY.v); g.bindBuffer(g.ARRAY_BUFFER, tY.b); g.bufferData(g.ARRAY_BUFFER, new Float32Array(ls), g.DYNAMIC_DRAW); g.blendFunc(g.ONE, g.ONE); g.uniform2f(PY.u('boyut'), EN, BOY); g.drawArrays(g.POINTS, 0, ls.length / 6);
  }
  return { V, nok, cap, kat, top, uz, bir, yumusak, cv, g, ORTAK, SIRT, ekranProgrami, vaoK, doku, yl, yon, yv, bvRenk, kirp, isik, serit, yildizCiz };
};
