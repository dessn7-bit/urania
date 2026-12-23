'use strict';
/* Video sahnesi "kis": en yakınken neden kış? 3 Ocak ve 5 Temmuz 2027. araclar/deney_video.js bu dosyayı boş bir sayfada yükler; ortak parçalar ortak.js'te.
   Dünya: NASA Blue Marble (ocak ve temmuz haritaları), gerçek eksen ve gerçek Güneş yönü (Astronomy Engine). Kaynaklar, formüller, seçimler: arastirma/kis_videosu_kaynak.md
   Değerler senaryodaki `degerler`den gelir:
     yildiz (0–1) · yazının arkası kendiliğinden kısılır
     g1x, g1y, g1r, g1 (ocak Güneşi: yer, yarıçap px, saydamlık) · g2x, g2 (temmuz Güneşi; yarıçapı uzaklıkların gerçek oranından) · kes (1: x = 540 çizgisinin iki yanı iki Güneş)
     dunya (0–1) · gun (3 Ocak'tan gün) · mevsim (0 ocak haritası, 1 temmuz) · fi, el (kameranın baktığı tutulum boylamı °, tutulumdan yüksekliği °) · uz (kamera uzaklığı, Dünya yarıçapı) · dR (px / Dünya yarıçapı) · dX, dY (kayma px)
     boylam (kameraya bakan coğrafi boylam) · dolgu (gece yüzünün okunurluğu) · kos (0: kamera Güneş'e, 1: Dünya'ya bağlı) · sistem (Güneş ve yörünge) · inis (0–1: kamera 41° kuzeyin öğle yerine)
     eksen, aci, kusak, adK (eksen çizgisi, 23,4° yayı, 41° kuzey çemberi, gündüz / gece adları) · isin, adI (iki eş güneş demeti ve adları) · fark (ocak diskinin hizası)
     yer (0–1) · yOl (px / demet genişliği) · yEl (bakışın yerden yüksekliği °) · yKay (px) · d1, d2 (demetlerin gücü) · ay2 (ikinci demetin yüksekliği °) · yol2 (ikinci demet ocak yerine kayar)
     ufuk (0–1) · uKay (px) · saat (öğleden uzaklık, saat)
     adG, adD, adU, adY1, adY2, tarih (yazıların saydamlığı) */
window.sahneKur = async function ({ s, EN, BOY, dokular }) {
  const { V, nok, cap, kat, top, bir, yumusak, cv, g, ORTAK, SIRT, ekranProgrami, vaoK, doku, yl, yv, bvRenk, kirp, isik, serit, yildizCiz } = await window.sahneOrtak({ EN, BOY, dokular });      // ortak.js
  const A = window.Astronomy, D = Math.PI / 180, T0 = Date.parse(s.baslangic), GOZ = new A.Observer(s.gozlem.enlem, s.gozlem.boylam, 0), ENLEM = s.gozlem.enlem * D;
  const zmn = gun => A.MakeTime(new Date(T0 + gun * 864e5)), YORUNGE = 2.7, R_GUNES = .8;          // yörünge yarıçapı ve Güneş, Dünya yarıçapıyla: ölçekli değil (ekranda yazar)
  const EK = 23.4392911 * D, KUTUP = V(0, -Math.sin(EK), Math.cos(EK)), tutulum = b => V(Math.cos(b), Math.sin(b) * Math.cos(EK), Math.sin(b) * Math.sin(EK));

  /* ---- Sayılar: ekrandaki oran, açı ve yaylar buradan çıkar ---- */
  const gunes = gun => { const v = A.HelioVector('Earth', zmn(gun)), u = Math.hypot(v.x, v.y, v.z); return { yon: kat(v, -1 / u), uzaklik: u * A.KM_PER_AU }; };
  const GUN_YAZ = (Date.parse(s.yaz) - T0) / 864e5, ORAN = Math.asin(695700 / gunes(GUN_YAZ).uzaklik) / Math.asin(695700 / gunes(0).uzaklik);      // temmuz / ocak açısal çap
  function gunYayi(gun) {                                                            // o günün Güneş yolu: [saat açısı (sa), yön °, yükseklik °]
    const t = A.SearchHourAngle('Sun', GOZ, 0, zmn(gun - .5)).time;
    const yer = h => { const a = t.AddDays(h / 24), e = A.Equator('Sun', a, GOZ, true, true), k = A.Horizon(a, GOZ, e.ra, e.dec, null); return [h, k.azimuth, k.altitude]; };
    return Array.from({ length: 193 }, (_, i) => yer(-8 + i / 12));
  }
  const YAY = [gunYayi(0), gunYayi(GUN_YAZ)], OGLE = YAY.map(y => y[96][2]);
  window.__sayilar = { ORAN, OGLE, ocakKm: gunes(0).uzaklik, temmuzKm: gunes(GUN_YAZ).uzaklik };

  /* ---- Gölgelendiriciler ---- */
  const PZ = ekranProgrami(ORTAK + `
  void main(){ float y = 1. - gl_FragCoord.y / ${BOY}.; c = vec4(mix(vec3(.012, .021, .043), vec3(.030, .052, .092), y) + titre(gl_FragCoord.xy), 1.); }`);
  const GURULTU = `
  vec3 rast(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
  float gur3(vec3 p){ vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); i += 100.;
    #define K(a, b, d) rast(i + vec3(a, b, d)).x
    return mix(mix(mix(K(0., 0., 0.), K(1., 0., 0.), u.x), mix(K(0., 1., 0.), K(1., 1., 0.), u.x), u.y), mix(mix(K(0., 0., 1.), K(1., 0., 1.), u.x), mix(K(0., 1., 1.), K(1., 1., 1.), u.x), u.y), u.z); }
  float bulut(vec3 p){ return .53 * gur3(p) + .27 * gur3(p * 2.1 + 7.) + .13 * gur3(p * 4.3 + 19.) + .07 * gur3(p * 8.9 + 31.); }`;
  /* Güneş: kaynayan taneler (hareketli Worley hücreleri), parlak bölgeler, kenar kararması, taç ve kenar alevleri. Görünüş içindir, ölçüm değil */
  const PG = ekranProgrami(ORTAK + GURULTU + `
  uniform vec4 y, o; uniform float z, taraf, kes, pay;                                    /* o: öteki Güneş'in diski; bunun halesi onun üstüne düşmez */
  vec2 hucre(vec3 p, float t){ vec3 i = floor(p), f = p - i; float a = 9., b = 9.; i += 100.;
    for (int k = 0; k < 27; k++) { vec3 o = vec3(float(k % 3), float((k / 3) % 3), float(k / 9)) - 1., r = o + .5 + .40 * sin(t + 6.2832 * rast(i + o)) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else b = min(b, d); }
    return sqrt(vec2(a, b)); }
  void main(){ vec2 f = vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y), q = (f - y.xy) / y.z; q.y = -q.y; float l = length(q), d = l - 1., k = smoothstep(.8, -.8, d * y.z);
    vec3 v = vec3(0.), h = vec3(0.);
    if (k > 0.) { float mu = sqrt(max(1. - l * l, 0.)); vec3 n = vec3(q, mu); float w = .035 * z; n.xz = mat2(cos(w), -sin(w), sin(w), cos(w)) * n.xz;
      vec3 p = n + .045 * (vec3(gur3(n * 9. + z * .35), gur3(n * 9. + 40. - z * .3), gur3(n * 9. + 80.)) - .5) + .012 * (vec3(gur3(n * 41. + z * .6), gur3(n * 41. + 40.), gur3(n * 41. + 80. - z * .5)) - .5);
      vec2 a = hucre(p * 30., z * 1.9), b = hucre(p * 63., z * 3.1 + 2.); float buyuk = bulut(n * 3.1 + vec3(0., 0., z * .05)), orta = bulut(n * 9. + vec3(z * .13, 0., 5.));
      float t = .40 + .30 * (1. - smoothstep(.10, .78, a.x)) + .10 * smoothstep(0., .5, a.y - a.x) + .20 * (1. - smoothstep(.1, .8, b.x)) + 1.0 * (buyuk - .5) + .75 * (orta - .5);
      t += .38 * smoothstep(.56, .80, buyuk) * smoothstep(.40, .72, orta); t *= .42 + .62 * pow(mu, .55);
      v = mix(vec3(.30, .030, .002), vec3(.92, .20, .012), smoothstep(.05, .38, t)); v = mix(v, vec3(1.25, .56, .085), smoothstep(.34, .66, t)); v = mix(v, vec3(1.45, 1.02, .46), smoothstep(.68, 1.35, t));
      v += vec3(.55, .13, .01) * pow(1. - mu, 5.); }
    float u = max(d, 0.); vec2 e = q / max(l, 1e-4); float n1 = bulut(vec3(e * 1.9, z * .10)), n2 = bulut(vec3(e * 8., z * .22 + u * 1.5));
    float alev = pow(smoothstep(.42, .80, bulut(vec3(e * 5.5, z * .16 + 9.))), 1.6), boyu = .012 + .13 * alev;
    h = vec3(1., .33, .05) * (1.05 * exp(-u * 15.) + .42 * exp(-u * 4.2) * (.45 + 1.1 * n1) + .20 * exp(-u * 1.75) * n1 * 1.6 + .30 * exp(-u * 5.) * n2);
    h += vec3(1., .30, .04) * 1.1 * alev * exp(-u / boyu) * (.35 + .9 * gur3(vec3(e * 26., u * 22. - z * 1.2)));
    h *= smoothstep(2.6, .4, u) * mix(.30, 1., smoothstep(330., 560., f.y));                                          /* yazının arkasında taç kısılır */
    float yan = mix(1., smoothstep(-1., 1., taraf * (f.x - 540.)), kes), yanH = mix(1., smoothstep(-150., 150., taraf * (f.x - 540.)), kes);
    v = v / (1. + max(max(v.r, v.g), v.b) * .16); h *= 1. - o.w * smoothstep(.8, -.8, length(f - o.xy) - o.z);
    vec3 r = srgb(v) * k * yan + srgb(h * .55) * (1. - k * yan) * yanH * pay; r += titre(f) * step(.004, r.r);
    c = vec4(r * y.w, k * y.w * yan); }`);
  /* Dünya: her pikselden ışın; Lambert'e yakın gündüz yüzü, alacakaranlık kuşağı, deniz parıltısı, ince hava */
  const PD = ekranProgrami(ORTAK + `
  uniform mat3 B; uniform vec3 S, C, P; uniform float mevsim, sal, dolgu; uniform sampler2D ocak, yaz; uniform vec3 m1, m2; uniform vec2 iz;               /* C: Dünya'nın merkezi (sağ, yukarı, ileri); P: ana nokta x, y ve odak */
  const float PI = 3.14159265359;
  vec2 uvOf(vec3 b){ return vec2(atan(b.y, b.x) / (2. * PI) + .5, .5 - asin(clamp(b.z, -1., 1.)) / PI); }
  vec3 bak(vec2 f){ return normalize(vec3((f.x - P.x) / P.z, (P.y - f.y) / P.z, 1.)); }
  vec3 yuzey(vec2 f){ vec3 v = bak(f); float b = dot(v, C); return normalize(v * (b - sqrt(max(b * b - dot(C, C) + 1., 0.))) - C); }
  vec3 isikla(vec2 f){ vec3 n = yuzey(f), b = B * n; vec2 uv = uvOf(b), gx = uvOf(B * yuzey(f + vec2(1., 0.))) - uv, gy = uvOf(B * yuzey(f + vec2(0., 1.))) - uv; gx.x -= round(gx.x); gy.x -= round(gy.x);
    gx = clamp(gx, -.02, .02); gy = clamp(gy, -.02, .02);
    float m = clamp(mevsim * 1.7 - .7 * clamp(asin(clamp(b.z, -1., 1.)) / 1.25, 0., 1.), 0., 1.); m = m * m * (3. - 2. * m);          /* kar güneyden kuzeye doğru çekilir; iki uç gerçek harita */
    vec3 al = mix(textureGrad(ocak, uv, gx, gy).rgb, textureGrad(yaz, uv, gx, gy).rgb, m);
    float su = smoothstep(1.35, 2.1, al.b / (al.r + .002)) * smoothstep(.30, .16, al.r), m0 = dot(n, S), mu = max(-dot(n, bak(f)), 0.);
    al = mix(al * 1.12, vec3(.004, .017, .050) + al * vec3(.22, .42, .62), su);
    float gun = smoothstep(-.05, .10, m0) * pow(max(m0, .015), .72); vec3 renk = mix(vec3(1., .50, .24), vec3(1., .985, .95), smoothstep(-.02, .26, m0));
    vec3 r = al * (2.15 * gun * renk + dolgu * vec3(.55, .72, 1.));
    vec3 yari = normalize(S - bak(f)); r += su * vec3(1., .80, .52) * (.075 * pow(max(dot(n, yari), 0.), 42.) + .030 * pow(max(dot(n, yari), 0.), 9.)) * smoothstep(0., .15, m0);
    if (iz.x > 0.) { vec3 q = n - m0 * S; float d = min(length(q - m1), length(q - m2)) / iz.y; r += (al * 1.9 + .07) * vec3(1., .80, .44) * gun * iz.x * smoothstep(1.03, .97, d) * step(0., m0); }      /* iki demetin izi: Güneş'e dik uzaklığı demetin yarıçapından küçük olan her yer */
    float hava = pow(1. - mu, 2.6); r += vec3(.20, .46, 1.) * hava * (.62 * smoothstep(-.12, .45, m0) + .012) + vec3(.030, .060, .115) * gun;
    return r / (1. + max(max(r.r, r.g), r.b) * .30); }
  void main(){ vec2 f = vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y); vec3 v = bak(f); float b = dot(v, C), h = sqrt(max(dot(C, C) - b * b, 0.)) - 1., olc = P.z / length(C), a = clamp(.5 - h * olc, 0., 1.);
    vec3 r = vec3(0.);
    if (a > 0.) { r = isikla(f + vec2(.25, .12)) + isikla(f + vec2(-.25, -.12)) + isikla(f + vec2(-.12, .25)) + isikla(f + vec2(.12, -.25)); r = srgb(r / 4.); r = mix(r, r * r * (3. - 2. * r), .40); r += vec3(.014, .024, .044) * (1. - r); r *= mix(.42, 1., smoothstep(400., 560., f.y)); }
    vec3 nt = normalize(v * b - C); float dis = max(h, 0.), g0 = smoothstep(-.25, .55, dot(nt, S)); vec3 hale = vec3(.16, .42, 1.) * (.75 * exp(-dis / .011) + .20 * exp(-dis / .045)) * g0;
    c = vec4((r * a + hale * (1. - a) + titre(f) * step(.002, a + hale.b)) * sal, a * sal); }`);
  /* Dünya'ya düşen güneş demetinin bir teli: iki uç ve iki yarı kalınlık (px); teller toplanır, uçları demetin küre üstündeki izini doldurur */
  const PB = ekranProgrami(ORTAK + `
  uniform vec4 ab; uniform vec3 kg; void main(){ vec2 f = vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y), a = ab.xy, b = ab.zw - a; float u = dot(f - a, b) / max(dot(b, b), 1.), k = mix(kg.x, kg.y, clamp(u, 0., 1.)), d = length(f - a - b * u) / k;
    float g = exp(-1.6 * d * d) * smoothstep(0., .45, u) * smoothstep(0., -1., (u - 1.) * length(b) / k - 1.) * kg.z; if (g < .001) discard; c = vec4((vec3(1., .74, .34) + titre(f)) * g, 0.); }`);
  /* Yer: çakıllı, uydurma bir zemin; Güneş'ten gelen iki eş genişlikte demet. x güney, y yukarı, z uzak; birim = demetin genişliği */
  const PY = ekranProgrami(ORTAK + GURULTU + `
  uniform sampler2D tas; uniform vec4 K, F; uniform vec3 A2; uniform float sal, z;       /* K: ol, el, ana y, uzaklık · F: demetlerin yerdeki ortası (x1, z1, x2, z2) · A2: yükseklik 1, 2 (rad) */
  uniform vec2 guc; const float H = .075, TASN = 5.;
  float yuk(vec2 p){ return textureLod(tas, p / TASN, 0.).a; }
  float golge(vec3 p, vec3 L){ float a = 1.; float son = (H - p.y) / L.y; for (int i = 1; i <= 16; i++) { float t = son * pow(float(i) / 16., 1.5); vec3 q = p + L * t; a = min(a, .5 + (q.y - yuk(q.xz)) / (.05 * t + .0015)); } return clamp(a, 0., 1.); }
  float icinde(vec3 p, vec3 m, vec3 L){ vec3 q = p - m; return length(q - dot(q, L) * L); }
  float hacim(vec3 o, vec3 d, float son, vec3 m, vec3 L){ vec3 q = o - m, a = d - dot(d, L) * L, b = q - dot(q, L) * L; float A = dot(a, a), Bb = dot(b, a), k = Bb * Bb - A * (dot(b, b) - .25); if (k <= 0.) return 0.; k = sqrt(k);
    float t0 = (-Bb - k) / A, t1 = min((-Bb + k) / A, son); if (t1 <= t0) return 0.; vec3 p = o + d * (t0 + t1) * .5; float s1 = dot(p - m, L);
    return (t1 - t0) * (.72 + .56 * bulut(p * 2.6 + vec3(-z * .12, z * .05, 0.))) * exp(-.16 * max(s1, 0.)); }
  vec3 bakis(vec2 f){ vec3 ileri = vec3(0., -sin(K.y), cos(K.y)), yukari = vec3(0., cos(K.y), sin(K.y)), sag = vec3(1., 0., 0.), d = normalize(sag * (f.x - 540.) / K.x + yukari * (K.z - f.y) / K.x + ileri * K.w), o = -ileri * K.w;
    float t = (H - o.y) / d.y, u = -o.y / d.y, adim = (u - t) / 34.; for (int i = 0; i < 34; i++) { vec3 p = o + d * t; if (p.y < yuk(p.xz)) break; t += adim; }
    float a = t - adim, b = t; for (int i = 0; i < 5; i++) { float m = .5 * (a + b); vec3 p = o + d * m; if (p.y < yuk(p.xz)) b = m; else a = m; } t = b;
    vec3 p = o + d * t; const float e = .0030; vec3 n = normalize(vec3(yuk(p.xz - vec2(e, 0.)) - yuk(p.xz + vec2(e, 0.)), 2. * e, yuk(p.xz - vec2(0., e)) - yuk(p.xz + vec2(0., e)))), al = texture(tas, p.xz / TASN).rgb;
    float acik = .55 + .45 * smoothstep(0., .030, p.y); vec3 r = al * acik * vec3(.066, .108, .195) * (.65 + .6 * n.y);
    vec3 L1 = vec3(cos(A2.x), sin(A2.x), 0.), L2 = vec3(cos(A2.y), sin(A2.y), 0.), m1 = vec3(F.x, 0., F.y), m2 = vec3(F.z, 0., F.w), ren = vec3(1., .86, .58);
    float i1 = icinde(p, m1, L1), i2 = icinde(p, m2, L2);
    float a1 = 0., a2 = 0.;                                                          /* ikinci demet birinciden ayrılırken iki ışık toplanmaz: her an tek demetin parlaklığı */
    if (guc.x > 0.) a1 = guc.x * (smoothstep(.520, .480, i1) * max(dot(n, L1), 0.) * golge(p + n * .002, L1) + .030 * exp(-3.2 * max(i1 - .5, 0.)));
    if (guc.y > 0.) a2 = guc.y * (smoothstep(.520, .480, i2) * max(dot(n, L2), 0.) * golge(p + n * .002, L2) + .015 * exp(-3.2 * max(i2 - .5, 0.)));
    r += al * ren * 3.1 * max(a1, a2);
    float perde = mix(.10, 1., smoothstep(250., 640., f.y)); r += vec3(1., .74, .33) * .25 * perde * max(guc.x * hacim(o, d, t, m1, L1), guc.y * hacim(o, d, t, m2, L2));
    return r / (1. + max(max(r.r, r.g), r.b) * .12); }
  void main(){ vec2 f = vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y); vec3 r = srgb((bakis(f + vec2(.22, .13)) + bakis(f - vec2(.22, .13))) * .5); c = vec4((r + titre(f)) * sal, sal); }`);
  /* Ufuk: güneye bakan geniş görünüş; doğu solda. Düşey ve yatay ölçek ayrı (ekranda "Ölçekli değil") */
  const PU = ekranProgrami(ORTAK + SIRT + `
  uniform vec4 U; uniform float sal, on; void main(){ vec2 f = vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y); vec2 h = vec2((f.x - 540.) / U.y, (U.x - f.y) / U.y);
    if (on > .5) { vec4 v = sirtlar(vec2(h.x + 131., h.y), 1. / U.y); c = vec4((v.rgb * (1.15 + 1.5 * U.z) + titre(f)) * v.a * sal, v.a * sal); return; }
    float a = max(h.y, 0.); vec3 v = vec3(.016, .032, .078) + vec3(.030, .075, .135) * exp(-a / 26.) + vec3(.155, .105, .070) * exp(-a / 7.) + U.z * vec3(.045, .150, .300) * (.60 + .55 * exp(-a / 34.)); c = vec4((v + titre(f)) * sal, sal); }`);

  const dOcak = await doku('ocak'), dYaz = await doku('temmuz'), dTas = taslar();
  /* Çakıl dokusu: renk + yükseklik; sabit tohum, kenarları birleşir */
  function taslar() {
    const N = 2048, O = N / 5, v = new Float32Array(N * N * 4); let t = 20270103; const r = () => { t = t + 0x6D2B79F5 | 0; let x = Math.imul(t ^ t >>> 15, 1 | t); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    for (let i = 0; i < N * N; i++) { const q = .27 + .06 * r(); v[4 * i] = q * 1.06; v[4 * i + 1] = q * .93; v[4 * i + 2] = q * .76; v[4 * i + 3] = .0011 * r(); }
    for (let n = 0; n < 30000; n++) {
      const R = 2.2 + 19 * Math.pow(r(), n < 260 ? 1.6 : 9), X = r() * N, Y = r() * N, a = r() * Math.PI, oran = .62 + .36 * r(), ca = Math.cos(a), sa = Math.sin(a), boy = R / O * (.36 + .26 * r()), taban = -.18 * boy;
      const p = .20 + .20 * r(), sicak = r(), rk = [p * (1 + .10 * sicak), p * (.96 + .02 * sicak), p * (.93 - .20 * sicak)], ez = 2 + 1.4 * r(), f1 = r() * 6, f2 = r() * 6, K = Math.ceil(R);
      for (let j = -K; j <= K; j++) for (let i = -K; i <= K; i++) {
        const x = (i * ca + j * sa) / R, y = (j * ca - i * sa) / (R * oran), d = Math.pow(Math.abs(x), ez) + Math.pow(Math.abs(y), ez); if (d >= 1) continue;
        const h = taban + boy * Math.pow(1 - d, .48) * (1 + .07 * Math.sin(x * 5 + f1) * Math.sin(y * 4 + f2)), o = 4 * ((((Math.floor(Y) + j) % N + N) % N) * N + ((Math.floor(X) + i) % N + N) % N); if (h <= v[o + 3]) continue;
        const b = .90 + .16 * r(); v[o] = rk[0] * b; v[o + 1] = rk[1] * b; v[o + 2] = rk[2] * b; v[o + 3] = Math.min(h, .074);
      }
    }
    g.getExtension('EXT_color_buffer_float'); const d = g.createTexture(); g.bindTexture(g.TEXTURE_2D, d); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, N, N, 0, g.RGBA, g.FLOAT, v); g.generateMipmap(g.TEXTURE_2D);
    [[g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.REPEAT], [g.TEXTURE_WRAP_T, g.REPEAT]].forEach(([a, b]) => g.texParameteri(g.TEXTURE_2D, a, b)); return d;
  }

  /* ---- Kamera: tutulum düzlemine göre `fi` boylamına bakar, `el` kadar yukarıdadır ---- */
  function yonler(d) { const f0 = tutulum(d.fi * D), e = d.el * D, ilr = top(kat(f0, Math.cos(e)), kat(KUTUP, -Math.sin(e))), yuk = top(kat(f0, Math.sin(e)), kat(KUTUP, Math.cos(e))); return { ilr, yuk, sag: cap(ilr, yuk) }; }
  const EKSEN = bir(A.RotationAxis('Earth', zmn(0)).north);
  const CY = 1010;
  function dunyaKur(d) {
    const k = yonler(d), G = gunes(d.gun), E = kat(G.yon, -YORUNGE), odak = d.dR * d.uz;
    const og = bir(top(G.yon, kat(EKSEN, -nok(G.yon, EKSEN)))), ogle = top(kat(og, Math.cos(ENLEM)), kat(EKSEN, Math.sin(ENLEM)));      // 41° kuzeyin öğle yeri (Dünya merkezinden)
    const T = top(kat(E, d.kos), kat(ogle, d.inis)), px = EN / 2 + d.dX, py = CY + d.dY;
    const cam = p => { const q = top(p, kat(T, -1)); return [nok(q, k.sag), nok(q, k.yuk), nok(q, k.ilr) + d.uz]; }, iz = p => { const c = cam(p); return [px + odak * c[0] / c[2], py - odak * c[1] / c[2], c[2]]; };
    const bakan = kat(k.ilr, -1), q = bir(cap(V(0, 0, 1), EKSEN)), r = cap(EKSEN, q), a = Math.atan2(nok(bakan, r), nok(bakan, q)) - d.boylam * D, x = top(kat(q, Math.cos(a)), kat(r, Math.sin(a)));
    return { k, G, E, odak, px, py, cam, iz, ogle, govde: { x, y: cap(EKSEN, x), z: EKSEN }, goz: top(T, kat(k.ilr, -d.uz)) };
  }
  const DEMET = .085;                                                              // Dünya'ya düşen iki demetin yarıçapı (Dünya yarıçapı)
  function dunyaCiz(d, w) {
    const C = w.cam(w.E), M = w.iz(w.E), r = w.odak / Math.sqrt(Math.max(.02, C[0] ** 2 + C[1] ** 2 + C[2] ** 2 - 1)), e = [w.k.sag, w.k.yuk, w.k.ilr];
    kirp(M[0], M[1], r * 1.30 + 4, () => {
      g.useProgram(PD.p); g.bindVertexArray(vaoK); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); const u = PD.u;
      g.uniformMatrix3fv(u('B'), false, e.flatMap(a => [nok(a, w.govde.x), nok(a, w.govde.y), nok(a, w.govde.z)])); g.uniform3fv(u('S'), e.map(a => nok(w.G.yon, a))); g.uniform3fv(u('C'), C); g.uniform3f(u('P'), w.px, w.py, w.odak);
      g.uniform1f(u('mevsim'), d.mevsim); g.uniform1f(u('sal'), d.dunya); g.uniform1f(u('dolgu'), d.dolgu);
      const orta = n => { const c = top(n, kat(w.G.yon, -nok(n, w.G.yon))); return e.map(a => nok(c, a)); }; g.uniform3fv(u('m1'), orta(w.ogle)); g.uniform3fv(u('m2'), orta(w.G.yon)); g.uniform2f(u('iz'), d.isin, DEMET);
      [[dOcak, 'ocak'], [dYaz, 'yaz']].forEach(([t, ad], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(u(ad), i); }); g.activeTexture(g.TEXTURE0); g.drawArrays(g.TRIANGLES, 0, 3);
    });
    return [M[0], M[1], r];
  }
  function gunesCiz(x, y, r, guc, t, taraf, kes, oteki, pay) {
    if (guc < .003) return; kirp(x, y, r * 3.6, () => { g.useProgram(PG.p); g.bindVertexArray(vaoK); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform4f(PG.u('y'), x, y, r, guc); g.uniform4f(PG.u('o'), ...(oteki || [0, 0, 0, 0])); g.uniform1f(PG.u('z'), t); g.uniform1f(PG.u('taraf'), taraf || 1); g.uniform1f(PG.u('kes'), kes || 0); g.uniform1f(PG.u('pay'), pay ?? 1); g.drawArrays(g.TRIANGLES, 0, 3); });
  }
  const gorunur = (w, p) => { const v = top(p, kat(w.goz, -1)); return nok(bir(top(p, kat(w.E, -1))), bir(v)) < 0; };      // küre yüzündeki nokta kameraya bakıyor mu

  function yildizlar(d, t, an) {
    const OD = s.gokOdak, k0 = yonler(d), k1 = yonler(an(t + 1 / 60)), N = Math.max(1, Math.min(10, Math.ceil(OD * Math.acos(Math.min(1, nok(k0.ilr, k1.ilr))) / 2.2))), ls = [];      // hızlı dönüşte kısa iz
    for (let j = 0; j < N; j++) {
      const k = N === 1 ? k0 : yonler(an(t + j / N / 60));
      for (let i = 0; i < yv.length; i++) {
        const w = nok(yv[i], k.ilr); if (w < .4) continue; const x = EN / 2 + OD * nok(yv[i], k.sag) / w, y = BOY / 2 - OD * nok(yv[i], k.yuk) / w; if (x < -20 || x > EN + 20 || y < -20 || y > BOY + 20) continue;
        const pr = Math.min(1.25, Math.pow(10, -.4 * (yl[i][2] - 3.3) * .60)) * (1 - .85 * yumusak(470, 330, Math.abs(x - EN / 2)) * yumusak(225, 265, y) * yumusak(530, 480, y)), rk = bvRenk(yl[i][3]), c = pr * d.yildiz / Math.pow(N, .8);
        ls.push(x, y, 8 + 17 * Math.pow(pr, .75), rk[0] * c, rk[1] * c, rk[2] * c);
      }
    }
    yildizCiz(ls);
  }

  const renkAd = ad => getComputedStyle(document.documentElement).getPropertyValue(ad).trim(), PIRINC = renkAd('--pirinc'), PARSOMEN = renkAd('--parsomen');
  const ad = (c, yazi, x, y, alfa, renk, hiza, px) => { if (alfa < .003) return; c.save(); c.globalAlpha = alfa; c.font = '500 ' + (px || 46) + 'px Plex, sans-serif'; c.textBaseline = 'middle'; c.textAlign = hiza || 'center'; c.shadowColor = 'rgba(4,8,18,.85)'; c.shadowBlur = 14; c.fillStyle = renk || PARSOMEN; c.fillText(yazi, x, y); c.restore(); };
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz'];
  const GECE = [.42, .62, 1], GUNDUZ = [1, .80, .34], SOGUK = [.60, .80, 1];

  return function ciz(d, c, t, an) {
    const yazi = [];                                                                 // çizim bitince yazılacak adlar
    g.viewport(0, 0, EN, BOY); g.disable(g.BLEND); g.useProgram(PZ.p); g.bindVertexArray(vaoK); g.drawArrays(g.TRIANGLES, 0, 3); g.enable(g.BLEND);
    if (d.yildiz > .003) yildizlar(d, t, an);

    /* 1.–3. sahne: Güneş; ikinci sahnede ocak ve temmuz yan yana, sonra yarım yarım */
    const r2 = d.g1r * ORAN;
    const ort = .5 * (1 - yumusak(0, 1.4, Math.abs(d.g1x - d.g2x) / d.g1r)) * (1 - d.kes);      // üst üste gelen iki halenin toplamı bir haleyi geçmez
    if (d.g2 > .003) gunesCiz(d.g2x, d.g1y, r2, d.g2, t, 1, d.kes, null, 1 - ort);
    gunesCiz(d.g1x, d.g1y, d.g1r, d.g1, t, -1, d.kes, [d.g2x, d.g1y, r2, d.g2], 1 - ort * d.g2);
    if (d.fark > .003) [-1, 1].forEach(y => serit(Array.from({ length: 13 }, (_, i) => [540 + 25 * i, d.g1y + y * d.g1r, 2.4, [1, .95, .84], d.fark * (1 - .9 * i / 12)])));      // ocak diskinin üst ve alt hizası, temmuz yarısının üstünde
    yazi.push(['Ocak', Math.min(d.g1x, 540 - d.g1r * .48), d.g1y + d.g1r + 78, d.adG], ['Temmuz', Math.max(d.g2x, 540 + d.g1r * .48), d.g1y + d.g1r + 78, d.adG]);

    /* Dünya: 1., 3., 6., 7. sahne */
    if (d.dunya > .003) {
      const w = dunyaKur(d), gM = w.iz(V(0, 0, 0)), eM = w.iz(w.E), gr = R_GUNES * w.odak / gM[2];
      const yol = (g0, g1, n, is) => serit(Array.from({ length: n + 1 }, (_, i) => { const gn = g0 + (g1 - g0) * i / n, p = w.iz(kat(gunes(gn).yon, -YORUNGE)); return p[2] > 1 ? [p[0], p[1], ...is(p, i / n)] : null; }));
      if (d.sistem > .003) yol(-120, 245.26, 150, p => [Math.min(3, 30 / p[2]), [.42, .60, .95], .42 * d.sistem * yumusak(560, 640, p[1])]);
      const G = () => { if (d.sistem > .003 && gM[2] > 1) gunesCiz(gM[0], gM[1], gr, d.sistem, t, 1, 0); };
      const Dn = () => {
        if (d.sistem > .003 && d.gun > .5) yol(Math.max(0, d.gun - 60), d.gun, 60, (p, u) => [6, [.55, .76, 1], .95 * d.sistem * u ** 1.6]);
        const uc = b => { const p = w.iz(top(w.E, kat(EKSEN, b))); return [p[0], p[1]]; }, ek = (a, b) => { if (d.eksen < .003) return; const p = uc(a), q = uc(b); serit(Array.from({ length: 9 }, (_, i) => [p[0] + (q[0] - p[0]) * i / 8, p[1] + (q[1] - p[1]) * i / 8, 3.4, [1, .90, .66], d.eksen * d.dunya * (1 - .75 * i / 8)])); };
        const kuzeyOnde = gorunur(w, top(w.E, EKSEN)); ek(kuzeyOnde ? -.9 : .9, kuzeyOnde ? -1.42 : 1.42);                                    // eksenin arkada kalan ucu, kürenin altında kalsın
        const m = dunyaCiz(d, w); ek(kuzeyOnde ? 1 : -1, kuzeyOnde ? 1.42 : -1.42);
        if (d.aci > .003) {                                                          // düşey (tutuluma dik) ile eksen arasındaki açı
          const a0 = -Math.PI / 2, p = uc(1.42), a1 = Math.atan2(p[1] - m[1], p[0] - m[0]), R = m[2] * 1.29;
          serit(Array.from({ length: 9 }, (_, i) => [m[0], m[1] - m[2] * (1.03 + .37 * i / 8), 1.8, [.62, .72, .90], .55 * d.aci])); serit(Array.from({ length: 13 }, (_, i) => { const a = a0 + (a1 - a0) * i / 12; return [m[0] + R * Math.cos(a), m[1] + R * Math.sin(a), 2.2, [1, .90, .66], .8 * d.aci]; }));
          yazi.push(['23,4°', p[0] + 26, p[1] + 26, d.aci, PIRINC, 'left']);
        }
        if (Math.max(d.kusak, d.adD) > .003) {                                       // 41° kuzey çemberi: gündüzü altın, gecesi mavi; üstünde İstanbul
          const nk = la => { const n = top(kat(w.govde.x, Math.cos(ENLEM) * Math.cos(la)), kat(w.govde.y, Math.cos(ENLEM) * Math.sin(la)), kat(EKSEN, Math.sin(ENLEM))); return { n, p: top(w.E, kat(n, 1.004)) }; }, GOLGE = Math.sin(-.833 * D);
          const parca = on => serit(Array.from({ length: 361 }, (_, i) => { const { n, p } = nk(i * D); if (gorunur(w, p) !== on) return null; const e = yumusak(GOLGE - .012, GOLGE + .012, nok(n, w.G.yon)), q = w.iz(p); return [q[0], q[1], on ? 3.2 + 2.6 * e : 1.4, GECE.map((x, j) => x + (GUNDUZ[j] - x) * e), d.kusak * (on ? .62 + .38 * e : .22)]; }));
          parca(false); parca(true); const { n, p } = nk(s.gozlem.boylam * D), q = w.iz(p), on = yumusak(0, .10, -nok(n, bir(top(p, kat(w.goz, -1))))), gd = nok(n, w.G.yon) > GOLGE;
          isik(q[0], q[1], 13, Math.max(d.kusak, d.adD) * on, gd ? [1, .95, .80] : [.80, .90, 1], gd ? [1, .66, .20] : [.25, .48, 1]); const yon = h => w.iz(nk(Math.atan2(nok(w.G.yon, w.govde.y), nok(w.G.yon, w.govde.x)) + h * 15 * D).p), g1 = yon(2.6), g2 = yon(8);      // öğleden h saat sonra
          yazi.push(['gündüz', g1[0] - 22, g1[1] + 34, d.kusak * d.adK, '#ffd98a', 'right'], ['gece', g2[0], g2[1] + 52, d.kusak * d.adK, '#9fc4ff']);
          yazi.push(['İstanbul', q[0] - 26, q[1] - 34, on * d.adD, PARSOMEN, 'right']);
        }
        if (d.isin > .003) [w.ogle, w.G.yon].forEach(n => {                          // eş genişlikte iki güneş demeti: 41° kuzeye ve Güneş'in tepede olduğu enleme, öğle vakti
          const S = w.G.yon, ek0 = kat(S, -nok(n, S)), c = top(n, ek0), u = bir(cap(S, V(0, 0, 1))), v = cap(S, u), B = DEMET, bas = 2.6;
          const us = (x, y) => { const e = top(c, kat(u, x), kat(v, y)); return top(e, kat(S, Math.sqrt(Math.max(0, 1 - nok(e, e))))); }, P = p => w.iz(top(w.E, p)), m0 = P(us(0, 0)), kal = B * w.odak / m0[2];
          g.useProgram(PB.p); g.bindVertexArray(vaoK); g.blendFunc(g.ONE, g.ONE);
          for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {               // altıgen düzende 19 tel
            const X = (x + y / 2) * .42 * B, Y = y * .866 * .42 * B; if (Math.abs(x + y) > 2) continue; const a = P(top(us(X, Y), kat(S, bas))), b = P(us(X, Y));
            g.uniform4f(PB.u('ab'), a[0], a[1], b[0], b[1]); g.uniform3f(PB.u('kg'), .40 * B * w.odak / a[2], .40 * kal, .068 * d.isin * d.dunya * (1 - .6 * d.inis)); g.drawArrays(g.TRIANGLES, 0, 3);
          }
          g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
          let y = .62, q = P(top(us(0, 0), kat(S, y))); while (q[0] < 130 && y > .1) q = P(top(us(0, 0), kat(S, y -= .02)));      // ad, demetin ekranda görünen yerinde ve yanında
          const a = Math.atan2(m0[1] - q[1], m0[0] - q[0]), k = (n === S ? 1 : -1) * (kal + 44); yazi.push([n === S ? 'dik' : 'yatık', Math.max(100, q[0] - k * Math.sin(a)), q[1] + k * Math.cos(a) + 14, d.isin * d.adI * yumusak(20, 90, m0[0]), '#ffe2a0']);
          serit(Array.from({ length: 49 }, (_, i) => { const a = i * Math.PI / 24, q = P(kat(us(B * Math.cos(a), B * Math.sin(a)), 1.003)); return [q[0], q[1], 3.2, [1, .93, .70], .95 * d.isin * d.dunya]; }));
        });
        window.__dunya = m;
      };
      if (gM[2] < eM[2]) { Dn(); G(); } else { G(); Dn(); }
    }

    /* 4. sahne: yerde iki demet */
    if (d.yer > .003) {
      const F = s.demet, x2 = F[0] + (F[2] - F[0]) * d.yol2, z2 = F[1] + (F[3] - F[1]) * d.yol2, py = 1150 + d.yKay, el = d.yEl * D;
      g.useProgram(PY.p); g.bindVertexArray(vaoK); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.bindTexture(g.TEXTURE_2D, dTas); g.uniform1i(PY.u('tas'), 0);
      g.uniform4f(PY.u('K'), d.yOl, el, py, 30); g.uniform4f(PY.u('F'), F[0], F[1], x2, z2); g.uniform3f(PY.u('A2'), OGLE[1] * D, d.ay2 * D, 0); g.uniform2f(PY.u('guc'), d.d1, d.d2); g.uniform1f(PY.u('sal'), d.yer); g.uniform1f(PY.u('z'), t); g.drawArrays(g.TRIANGLES, 0, 3);
      const yz = (x, z) => [540 + x * d.yOl, py - z * Math.sin(el) * d.yOl], alt = .5 * Math.sin(el) * d.yOl + 56, p = yz(F[0], F[1]), q = yz(x2, z2);
      yazi.push(['Temmuz', p[0] + .5 * d.yOl + 44, p[1] + 6, d.adY1 * d.yer, PARSOMEN, 'left'], ['Ocak', q[0], q[1] + alt, d.adY2 * d.yer]);
    }

    /* 5. sahne: aynı ufukta iki günün Güneş yolu, aynı saatte iki Güneş */
    if (d.ufuk > .003) {
      const hy = 1470 + d.uKay, ay = 12.6, ax = 4.15, yer = p => [540 + (p[1] - 180) * ax, hy - p[2] * ay];
      const zemin = on => { g.useProgram(PU.p); g.bindVertexArray(vaoK); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform4f(PU.u('U'), hy, ay, yumusak(8, 4, Math.abs(d.saat)), 0); g.uniform1f(PU.u('sal'), d.ufuk); g.uniform1f(PU.u('on'), on); g.drawArrays(g.TRIANGLES, 0, 3); };
      zemin(0); const iz = .95 * d.ufuk * yumusak(140, 10, Math.abs(d.uKay));         // yaylar kamera durunca belirir
      [[YAY[1], GUNDUZ, [1, .90, .70], [1, .60, .22], 'Temmuz', '#ffd98a'], [YAY[0], SOGUK, [1, .90, .74], [.98, .52, .22], 'Ocak', '#b9d6ff']].forEach(([Y, rk, yz, hale, ad5, yazRk]) => {
        const i = Math.max(0, Math.min(191.999, (d.saat + 8) * 12)), a = Math.floor(i), u = i - a, S = [0, 1, 2].map(j => Y[a][j] + (Y[a + 1][j] - Y[a][j]) * u), n = [];
        serit(Y.map(p => { const q = yer(p); return p[2] > -3 ? [q[0], q[1], 1.6, rk, .27 * iz] : null; }));
        for (let j = 0; j <= a; j++) if (Y[j][2] > -3) { const q = yer(Y[j]); n.push([q[0], q[1], 5, rk, iz]); } if (S[2] > -3) { const q = yer(S); n.push([q[0], q[1], 5, rk, iz]); } serit(n);
        const q = yer(S); isik(q[0], q[1], 54, d.ufuk * yumusak(-9, -3, S[2]), yz, hale); const t0 = yer(Y[96]); yazi.push([ad5, t0[0], t0[1] + 112, d.adU * d.ufuk, yazRk]);
      });
      zemin(1);
    }
    g.flush(); c.drawImage(cv, 0, 0);
    yazi.forEach(y => ad(c, ...y));
    if (d.tarih > .003) { const x = new Date(T0 + d.gun * 864e5 + 108e5); ad(c, x.getUTCDate() + ' ' + AYLAR[x.getUTCMonth()], EN / 2, s.tarihY, d.tarih, PIRINC, 'center', 50); }
  };
};
