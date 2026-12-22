'use strict';
/* Video sahnesi "ay": gerçek Ay, gerçek geometriyle. araclar/deney_video.js bu dosyayı boş bir sayfada yükler.
   Ay: NASA SVS haritalarıyla, Dünya: Natural Earth II haritasıyla kaplı küre (WebGL2). Kaynaklar, formüller, seçimler: arastirma/ay_videosu_kaynak.md
   Konumlar Astronomy Engine'den (yer merkezli); Ay gövde çerçevesi uygulamanın ay.js'inden (Horizons'la doğrulanmış).
   Görüş: gök kuzeyi üstte. Kabartı ×1 (abartısız). Değerler senaryodaki `degerler`den gelir:
     zaman (baslangic'tan gün) · x, y, r (büyük Ay, px) · poz (pozlama) · kizil (tam gölge pozlaması) · yildiz (0–1)
     sema (0–1), semaX, semaY, semaR (px) · egim (derece; 0: yörüngeye kuzeyden, 90: tam yandan bakış) · dunyaDonus (derece; şemadaki Dünya) */
window.sahneKur = async function ({ s, EN, BOY, dokular }) {
  const A = window.Astronomy, Y = window.AyRehber, D = Math.PI / 180;
  const R_AY = Y.R_AY, R_GUNES = 695700, R_GOLGE = 6459;        // km; 6459: Astronomy Engine'in tutulma yarıçapı (Dünya + ~88 km hava)
  const T0 = Date.parse(s.baslangic), GOK = [[.018, .032, .060], [.043, .076, .128]];   // göğün üst ve alt rengi (--gece'den koyu)
  const olc = {}; ['syEvre', 'syOran', 'syTutulma'].forEach(id => { olc[id] = document.body.appendChild(document.createElement('span')); olc[id].id = id; });

  const cv = document.createElement('canvas'); cv.width = EN; cv.height = BOY;
  const g = cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!g) throw new Error('WebGL2 yok');
  const KOSE = `#version 300 es
  in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
  const ORTAK = `#version 300 es
  precision highp float; precision highp int; out vec4 c;
  float tane(vec2 q){ vec3 a = fract(vec3(q.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
  float titre(vec2 q){ return (tane(q) + tane(q + 71.7) - 1.) / 255.; }             /* 8 bit basamaklarını dağıtan sabit doku */
  vec3 srgb(vec3 v){ v = max(v, 0.); return mix(12.92 * v, 1.055 * pow(v, vec3(1. / 2.4)) - .055, step(.0031308, v)); }`;
  const ZEMIN = ORTAK + `
  uniform vec3 ust, alt; uniform vec4 isik; uniform vec4 gunes; uniform vec4 koni; uniform float boy, koniG;
  void main(){ vec2 q = vec2(gl_FragCoord.x, boy - gl_FragCoord.y);
    vec3 v = mix(ust, alt, smoothstep(0., boy, q.y));
    float d = length(q - isik.xy) / isik.z; v += isik.w * vec3(.80, .88, 1.) * exp(-1.9 * max(d - .9, 0.));
    if (koniG > 0. && q.x < koni.x) {                                                 /* şemada Dünya'nın tam gölgesi: Güneş'in tersine incelen koni */
      float u = (koni.x - q.x) / koni.z, e = abs(q.y - koni.y) - koni.w * (1. - .265 * u), sn = smoothstep(2.05, 1.1, u);
      v = mix(v, v * .12, koniG * sn * smoothstep(1., -1., e)); v += koniG * sn * vec3(.62, .36, .22) * (.55 * exp(-e * e / 5.) + .10 * smoothstep(1., -1., e)); }
    if (gunes.w > 0.) { float e = length(q - gunes.xy) - gunes.z; v += gunes.w * (vec3(1., .80, .50) * .55 * exp(-max(e, 0.) / 60.) + vec3(1., .72, .38) * .16 * exp(-max(e, 0.) / 230.)); v = mix(v, vec3(1., .965, .88), gunes.w * smoothstep(1., -1., e)); }
    c = vec4(v + titre(q), 1.); }`;
  const KURE = ORTAK + `
  uniform mat3 B; uniform vec3 S; uniform vec3 M; uniform float boy, faz, dunyaIs, poz, sal, kizil; uniform int tur;
  uniform sampler2D renk, yuk; uniform vec3 gokUst, gokAlt; uniform vec3 eksen, konum; uniform vec2 golge;
  const float PI = 3.14159265359, RA = ${R_AY.toFixed(1)};
  vec2 uvOf(vec3 b){ return vec2(atan(b.y, b.x) / (2. * PI) + .5, .5 - asin(clamp(b.z, -1., 1.)) / PI); }
  vec3 yuzey(vec2 q){ float r2 = min(dot(q, q), .9999); return vec3(q * sqrt(r2 / max(dot(q, q), 1e-9)), sqrt(1. - r2)); }
  float h(vec3 b){ return texture(yuk, uvOf(b)).r; }                                  /* yarıçap birimiyle yükseklik */
  vec3 isikla(vec2 q){
    vec3 n = yuzey(q), b = B * n; vec2 uv = uvOf(b); float px = 1. / M.z;
    vec2 gx = uvOf(B * yuzey(q + vec2(px, 0.))) - uv, gy = uvOf(B * yuzey(q + vec2(0., px))) - uv;
    gx.x -= round(gx.x); gy.x -= round(gy.x);                                         /* ±180° dikişi */
    vec3 al = textureGrad(renk, uv, gx, gy).rgb;
    float mu = max(n.z, .02), m0 = dot(n, S);
    if (tur == 1) {                                                                   /* Dünya: Lambert + ince hava kuşağı */
      al = mix(al, al * vec3(.10, .26, .55), smoothstep(-.02, .10, al.b - al.r));                  /* deniz: harita rengi açık, uzaydan koyu görünür */
      al = pow(al, vec3(1.25)); float gun = smoothstep(-.08, .25, m0) * max(m0, .06), kenar = pow(1. - n.z, 3.);
      return al * (1.7 * gun + .006) + vec3(.25, .5, 1.) * kenar * (.55 * max(m0 + .1, 0.) + .01);
    }
    /* Kabartı: LOLA yüksekliğinden eğim (×1), sonra Güneş'e doğru yürüyüp önünü kesen yükselti var mı */
    vec3 L = B * S; float e = max(2. * PI / 5760., .8 * px);
    vec3 dogu = normalize(vec3(-b.y, b.x, 1e-6)), kuzey = cross(b, dogu);
    float hE = h(normalize(b + e * dogu)) - h(normalize(b - e * dogu)), hN = h(normalize(b + e * kuzey)) - h(normalize(b - e * kuzey));
    /* Dolunaya yakın bakışta eğimler gölge vermez, kenardaki yüzler de görünmez: kabartı kenarda söner */
    float evre = smoothstep(8., 50., faz);
    vec3 nb = normalize(b - mix(smoothstep(.05, .5, n.z), 1., evre) * (hE * dogu + hN * kuzey) / (2. * e)); m0 = dot(nb, L);
    mu = max(dot(nb, B * vec3(0., 0., 1.)), .02);
    float gor = 1.;
    if (m0 > 0. && dot(b, L) < .4) {
      vec3 P = b * (1. + h(b)); float en = 1.;
      for (int i = 1; i <= 26; i++) { float t = e * 1.2 + .16 * pow(float(i) / 26., 2.); vec3 Q = P + L * t; float l = length(Q); en = min(en, (l - 1. - h(Q / l)) / t); }
      gor = mix(1., smoothstep(-.0047, .0047, en), evre);                                            /* Güneş'in açısal yarıçapı 0,27° */
    }
    /* Lunar-Lambert (McEwen 1991; USGS ISIS "LunarLambertMcEwen") */
    float Lf = clamp(1. - .019 * faz + .000242 * faz * faz - .00000146 * faz * faz * faz, 0., 1.);
    float I = m0 > 0. ? gor * (2. * Lf * m0 / (m0 + mu) + (1. - Lf) * m0) : 0.;
    /* Dünya'nın gölgesi: eksene uzaklık (km); yarı gölgede Güneş'in görünen kesri, tam gölgede kırılan kızıl ışık */
    vec3 d = konum + RA * n; float r = length(d - eksen * dot(d, eksen));
    float x = clamp((r - golge.x) / (golge.y - golge.x), 0., 1.), th = acos(1. - 2. * x), acik = (th - sin(th) * cos(th)) / PI;
    float ic = 1. - smoothstep(golge.x - 60., golge.x + 1100., r), kn = clamp(r / golge.x, 0., 1.);
    vec3 bakir = mix(vec3(.40, .040, .012), vec3(1., .25, .075), pow(kn, 2.2));
    vec3 v = al * poz * I * acik + al * kizil * bakir * ic * max(I, 0.);
    return v + al * dunyaIs * vec3(.72, .86, 1.);
  }
  vec3 ton(vec3 v){ return v / (1. + max(max(v.r, v.g), v.b) * .18); }               /* parlak uçta yumuşak sıkıştırma */
  void main(){ vec2 f = vec2(gl_FragCoord.x, boy - gl_FragCoord.y), q = (f - M.xy) / M.z; q.y = -q.y;
    float a = clamp((1. - length(q)) * M.z + .5, 0., 1.); if (a <= 0.) discard;
    vec3 v = vec3(0.); float o = .25 / M.z;
    v += ton(isikla(q + vec2(o, .5 * o * 1.))); v += ton(isikla(q + vec2(-o, -.5 * o))); v += ton(isikla(q + vec2(-.5 * o, o))); v += ton(isikla(q + vec2(.5 * o, -o)));
    vec3 o4 = srgb(v / 4.); if (tur == 0) o4 = mix(o4, o4 * o4 * (3. - 2. * o4), .45);    /* hafif kontrast */
    if (tur == 0) o4 += mix(gokUst, gokAlt, smoothstep(0., boy, f.y)) * (1. - o4) * (.75 - .5 * min(kizil, 1.));   /* gök ışığı Ay'ın önünde de var */
    a *= sal; c = vec4((o4 + titre(f)) * a, a); }`;
  const NOKTA = `#version 300 es
  in vec3 y; in vec3 rk; uniform vec2 boyut; out vec3 r; void main(){ r = rk; gl_Position = vec4(y.x / boyut.x * 2. - 1., 1. - y.y / boyut.y * 2., 0., 1.); gl_PointSize = y.z; }`;
  const YILDIZ = `#version 300 es
  precision highp float; in vec3 r; out vec4 c; uniform float g; void main(){ vec2 d = gl_PointCoord * 2. - 1.; c = vec4(r * g * exp(-5. * dot(d, d)) * step(dot(d, d), 1.), 0.); }`;
  function program(v, f) {
    const p = g.createProgram(); [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]].forEach(([t, k]) => { const o = g.createShader(t); g.shaderSource(o, k); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); g.attachShader(p, o); });
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    const u = {}; return { p, u: ad => (ad in u ? u[ad] : (u[ad] = g.getUniformLocation(p, ad))) };
  }
  const PZ = program(KOSE, ZEMIN), PK = program(KOSE, KURE), PY = program(NOKTA, YILDIZ);
  const kare = g.createBuffer(), vaoK = g.createVertexArray(); g.bindVertexArray(vaoK); g.bindBuffer(g.ARRAY_BUFFER, kare); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  [PZ, PK].forEach(P => { const l = g.getAttribLocation(P.p, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0); });

  const al = async ad => { const r = await fetch(dokular[ad].url); if (!r.ok) throw new Error('doku alınamadı: ' + ad); return r.arrayBuffer(); };
  const aniso = g.getExtension('EXT_texture_filter_anisotropic');
  if (!g.getExtension('OES_texture_float_linear')) throw new Error('kayan noktalı doku süzgeci yok');
  function doku(veri, en, boy, yukseklik) {
    const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t);
    if (yukseklik) g.texImage2D(g.TEXTURE_2D, 0, g.R32F, en, boy, 0, g.RED, g.FLOAT, veri);
    else { g.texImage2D(g.TEXTURE_2D, 0, g.SRGB8_ALPHA8, en, boy, 0, g.RGBA, g.UNSIGNED_BYTE, veri); g.generateMipmap(g.TEXTURE_2D); if (aniso) g.texParameterf(g.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, yukseklik ? g.LINEAR : g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return t;
  }
  const dAy = doku(new Uint8Array(await al('ayRenk')), dokular.ayRenk.en, dokular.ayRenk.boy);
  const ham = new Uint16Array(await al('ayYukseklik')), yk = new Float32Array(ham.length);
  for (let i = 0; i < ham.length; i++) yk[i] = (ham[i] - 20000) * 0.0005 / R_AY;        // yarım metre, 20 000 kaydırmalı → yarıçap birimi
  const dYuk = doku(yk, dokular.ayYukseklik.en, dokular.ayYukseklik.boy, true);
  const dDunya = doku(new Uint8Array(await al('dunya')), dokular.dunya.en, dokular.dunya.boy);

  /* Uygulamanın yıldızları: yildizlar.json (≤ 6 kadir) ve sonuk_yildizlar.bin (6–8 kadir); [ra, dec, kadir, B−V] */
  const yl = (await (await fetch('/veri/yildizlar.json')).json()).y.map(a => a.slice(0, 4));
  { const t = await (await fetch('/veri/sonuk_yildizlar.bin')).arrayBuffer(), n = t.byteLength / 6, v = new DataView(t); for (let i = 0; i < n; i++) { const bv = v.getUint8(5 * n + i); yl.push([v.getUint16(2 * i, true) * 360 / 65536, v.getUint16(2 * n + 2 * i, true) * 180 / 65535 - 90, 2 + v.getUint8(4 * n + i) * 0.025, bv === 255 ? 0.6 : bv * 0.02 - 0.5]); } }
  const yv = yl.map(a => Y.normal(a[0], a[1]));
  const bufY = g.createBuffer(), vaoY = g.createVertexArray(); g.bindVertexArray(vaoY); g.bindBuffer(g.ARRAY_BUFFER, bufY);
  [['y', 0], ['rk', 12]].forEach(([ad, o]) => { const l = g.getAttribLocation(PY.p, ad); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 3, g.FLOAT, false, 24, o); });

  const V = (x, y, z) => ({ x, y, z }), nok = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z, cap = (a, b) => V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  const kat = (a, k) => V(a.x * k, a.y * k, a.z * k), top = (a, b) => V(a.x + b.x, a.y + b.y, a.z + b.z), uz = a => Math.hypot(a.x, a.y, a.z), bir = a => kat(a, 1 / uz(a));
  const cerceve = (z, ust) => { const y = bir(top(ust, kat(z, -nok(ust, z)))); return { x: cap(y, z), y, z }; };      // z: gözlemciye, y: yukarı
  const gor = (v, f) => [nok(v, f.x), nok(v, f.y), nok(v, f.z)];
  const govdeM = (f, b) => [f.x, f.y, f.z].flatMap(e => [nok(e, b.x), nok(e, b.y), nok(e, b.z)]);                    // görüş → gövde (sütun sütun)

  function durum(gun) {
    const t = A.MakeTime(new Date(T0 + gun * 864e5));
    const ay = kat(A.GeoVector('Moon', t, true), A.KM_PER_AU), gn = kat(A.GeoVector('Sun', t, true), A.KM_PER_AU);
    const f = cerceve(bir(kat(ay, -1)), V(0, 0, 1)), gd = bir(top(gn, kat(ay, -1))), govde = Y.govde(t);
    const eks = bir(kat(gn, -1)), u = nok(ay, eks) / uz(gn), sapma = uz(top(ay, kat(eks, -nok(ay, eks))));
    const tam = R_GUNES - (1 + u) * (R_GUNES - R_GOLGE), yari = -R_GUNES + (1 + u) * (R_GUNES + R_GOLGE);           // gölge konilerinin Ay'daki yarıçapı (km)
    const uzanim = A.MoonPhase(t), faz = Math.acos(nok(gd, f.z)) / D;
    const golgede = u > 0 && sapma < tam + R_AY ? (sapma < tam - R_AY ? 'Gölgede: tam tutulma' : 'Gölgede') : 'Gölge yok';
    const disarida = u > 0 ? Math.max(0, Math.min(1, (sapma - tam + R_AY) / (2 * R_AY))) : 1;                          // tam gölgenin dışında kalan pay (yaklaşık)
    return { disarida, t, ay, gn, f, gd, govde, eks, golge: u > 0 ? [tam, yari] : [1, 2], sapma, uzanim, faz, golgede, oran: (1 + Math.cos(faz * D)) / 2 };
  }
  function kure(o) {
    const u = PK.u; g.useProgram(PK.p); g.bindVertexArray(vaoK); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    g.enable(g.SCISSOR_TEST); const [x, y, r] = o.M, p = Math.ceil(r) + 2; g.scissor(Math.floor(x - p), Math.floor(BOY - y - p), 2 * p + 1, 2 * p + 1);
    g.uniformMatrix3fv(u('B'), false, o.B); g.uniform3fv(u('gokUst'), GOK[0]); g.uniform3fv(u('gokAlt'), GOK[1]); g.uniform3fv(u('S'), o.S); g.uniform3fv(u('M'), o.M); g.uniform1f(u('boy'), BOY); g.uniform1f(u('faz'), o.faz || 0);
    g.uniform1f(u('dunyaIs'), o.dunyaIs || 0); g.uniform1f(u('poz'), o.poz || 1); g.uniform1f(u('sal'), o.sal); g.uniform1f(u('kizil'), o.kizil || 0); g.uniform1i(u('tur'), o.tur || 0);
    g.uniform3fv(u('eksen'), o.eksen || [0, 0, 1]); g.uniform3fv(u('konum'), o.konum || [1e7, 0, 0]); g.uniform2fv(u('golge'), o.golge || [1, 2]);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, o.doku); g.uniform1i(u('renk'), 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, dYuk); g.uniform1i(u('yuk'), 1);
    g.drawArrays(g.TRIANGLES, 0, 3); g.disable(g.SCISSOR_TEST);
  }
  const bvRenk = bv => (bv < 0 ? [.78, .86, 1] : bv < .5 ? [.92, .95, 1] : bv < 1 ? [1, .95, .84] : [1, .82, .62]);

  /* d: senaryo değerleri (o andaki). c: aracın 2B çizim yüzeyi. gecis 0→1: `zaman` anından `zaman2` anına yumuşak geçiş (iki kare üst üste) */
  return function ciz(d, c) {
    if (d.gecis < .999) an(d, c);
    if (d.gecis > .001) { c.save(); c.globalAlpha = d.gecis; an({ ...d, zaman: d.zaman2 }, c); c.restore(); }
  };
  function an(d, c) {
    const S = durum(d.zaman), isikOr = S.oran * S.disarida;   // Ay'ın çevresindeki parıltı gölgeye girdikçe söner
    olc.syEvre.textContent = window.Gok.evreAdi(S.uzanim); olc.syOran.textContent = '%' + Math.round(S.oran * 100); olc.syTutulma.textContent = S.golgede;
    window.__durum = S;
    g.viewport(0, 0, EN, BOY); g.disable(g.BLEND); g.useProgram(PZ.p); g.bindVertexArray(vaoK);
    g.uniform3fv(PZ.u('ust'), GOK[0]); g.uniform3fv(PZ.u('alt'), GOK[1]); g.uniform1f(PZ.u('boy'), BOY);
    g.uniform4f(PZ.u('isik'), d.x, d.y, d.r, .055 * isikOr * Math.min(1, d.poz)); g.uniform4f(PZ.u('gunes'), EN + 150, d.semaY, 190, d.sema); g.uniform4f(PZ.u('koni'), d.semaX, d.semaY, d.semaR, 70); g.uniform1f(PZ.u('koniG'), d.sema * Math.max(0, Math.min(1, d.egim / 40 - .5))); g.drawArrays(g.TRIANGLES, 0, 3);
    /* Yıldızlar: Ay'ın arkasındaki gök, gerçek konumlar; Ay'a göre küçük ölçekli (gorusAlani derece = kare genişliği) */
    if (d.yildiz > 0.003) {
      const ol = EN / (2 * Math.tan(s.gorusAlani * D / 2)), ls = [];
      for (let i = 0; i < yv.length; i++) {
        const q = gor(yv[i], S.f); if (q[2] > -0.5) continue;
        const X = EN / 2 - ol * q[0] / q[2], Yy = BOY / 2 + ol * q[1] / q[2]; if (X < -9 || X > EN + 9 || Yy < -9 || Yy > BOY + 9 || Math.hypot(X - EN - 150, Yy - d.semaY) < 200) continue;
        const m = yl[i][2], pr = Math.min(1, Math.pow(10, -0.4 * (m - 3.6) * .62)), b = 5 + 8 * Math.pow(pr, .6), rk = bvRenk(yl[i][3]); ls.push(X, Yy, b, rk[0] * pr, rk[1] * pr, rk[2] * pr);
      }
      g.useProgram(PY.p); g.bindVertexArray(vaoY); g.bindBuffer(g.ARRAY_BUFFER, bufY); g.bufferData(g.ARRAY_BUFFER, new Float32Array(ls), g.DYNAMIC_DRAW);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); g.uniform2f(PY.u('boyut'), EN, BOY); g.uniform1f(PY.u('g'), d.yildiz); g.drawArrays(g.POINTS, 0, ls.length / 6);
    }
    const dunyaEvre = (1 - S.oran);                                                      // Ay'dan görülen Dünya'nın aydınlık kesri
    kure({ M: [d.x, d.y, d.r], B: govdeM(S.f, S.govde), S: gor(S.gd, S.f), faz: S.faz, dunyaIs: s.dunyaIsigi * dunyaEvre, poz: d.poz, kizil: d.kizil, sal: 1, doku: dAy, eksen: gor(S.eks, S.f), konum: gor(S.ay, S.f), golge: S.golge });
    /* Şema: Güneş sağda, Ay saat yönünün tersine. egim büyüdükçe bakış yörüngenin yanına iner; dikey sapma gerçek uzaklıktan,
       DIKEY px/km ile (yatay ölçekten büyük: ekranda "Ölçekli değil" yazar) */
    let sm = null;
    if (d.sema > 0.003) {
      const DIKEY = 0.005, ek = 23.4393 * D, kutup = V(0, -Math.sin(ek), Math.cos(ek)), gx = bir(top(S.gn, kat(kutup, -nok(S.gn, kutup)))), gy = cap(kutup, gx);
      const ce = Math.cos(d.egim * D), se = Math.sin(d.egim * D), f = { x: gx, y: top(kat(gy, ce), kat(kutup, se)), z: top(kat(kutup, ce), kat(gy, -se)) };
      const yer = ay => { const a = Math.atan2(nok(ay, gy), nok(ay, gx)), h = nok(ay, kutup) * DIKEY; return [d.semaX + d.semaR * Math.cos(a), d.semaY - d.semaR * Math.sin(a) * ce - h * se, h * ce - d.semaR * Math.sin(a) * se]; };
      const ax = A.RotationAxis('Earth', A.MakeTime(new Date(T0))), z = bir(ax.north), q = bir(cap(V(0, 1, 0), z)), w = d.dunyaDonus * D, bx = top(kat(q, Math.cos(w)), kat(cap(z, q), Math.sin(w)));
      const [X, Yy, on] = yer(S.ay), rAy = 46 - 18 * se;
      const dunya = () => kure({ M: [d.semaX, d.semaY, 70], B: govdeM(f, { x: bx, y: cap(z, bx), z }), S: gor(bir(S.gn), f), tur: 1, sal: d.sema, doku: dDunya });
      if (on >= 0) dunya();
      kure({ M: [X, Yy, rAy], B: govdeM(f, S.govde), S: gor(S.gd, f), faz: 90, dunyaIs: .012, poz: 1.25, kizil: .5, sal: d.sema, doku: dAy, eksen: gor(S.eks, f), konum: gor(S.ay, f), golge: S.golge });
      if (on < 0) dunya();
      sm = { X, Y: Yy, r: rAy, se, yol: Array.from({ length: 97 }, (_, i) => yer(kat(A.GeoMoon(A.MakeTime(new Date(T0 + (d.zaman + (i / 96 - .5) * 27.32) * 864e5))), A.KM_PER_AU))) };
    }
    g.flush(); c.drawImage(cv, 0, 0);
    if (sm) {
      c.save(); c.lineWidth = 3;
      const uzak = (p, x, y, r) => Math.hypot(p[0] - x, p[1] - y) > r;
      const yan = Math.min(1, sm.se / .3), [b0, b1] = [sm.yol[0], sm.yol[96]].map(p => [...p]);        // tepeden bakışta uçlar birleştirilir (birkaç piksel), yandan bakışta söner
      sm.yol.forEach((p, i) => { for (const j of [0, 1]) p[j] += (1 - yan) * (b0[j] - b1[j]) * (i / 96 - .5); });
      sm.yol.slice(1).forEach((p, i) => {                                                // yörünge: bir ay boyunca hesaplanan yerler; uçları (13,7 gün ötesi) söner
        const o = sm.yol[i], u = Math.min(1, (48 - Math.abs(i - 47.5)) / 6);
        if (!uzak(p, sm.X, sm.Y, sm.r + 9) || !uzak(o, sm.X, sm.Y, sm.r + 9) || (p[2] < 0 && !uzak(p, d.semaX, d.semaY, 73))) return;
        c.strokeStyle = `rgba(233,226,208,${(.36 * d.sema * (1 - yan + yan * u)).toFixed(3)})`; c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(p[0], p[1]); c.stroke();
      });
      /* Dünya'dan Ay'a bakış: yumuşak bir görüş konisi */
      const bk = d.sema * Math.max(0, 1 - 2.2 * sm.se);
      if (bk > .01) {
        const dx = sm.X - d.semaX, dy = sm.Y - d.semaY, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, k = c.createLinearGradient(d.semaX + ux * 72, d.semaY + uy * 72, sm.X - ux * sm.r, sm.Y - uy * sm.r);
        k.addColorStop(0, `rgba(200,164,93,${(.5 * bk).toFixed(3)})`); k.addColorStop(1, `rgba(200,164,93,${(.14 * bk).toFixed(3)})`);
        c.fillStyle = k; c.beginPath(); c.moveTo(d.semaX + ux * 72, d.semaY + uy * 72); c.lineTo(sm.X - uy * sm.r, sm.Y + ux * sm.r); c.arc(sm.X, sm.Y, sm.r + 1, Math.atan2(ux, -uy), Math.atan2(-ux, uy)); c.closePath(); c.fill();
      }
      c.restore();
    }
  }
};
