'use strict';
/* Video sahnesi "mars": Mars'ın geri hareketi, 2026–2027. araclar/deney_video.js bu dosyayı boş bir sayfada yükler.
   Bütün video tek bir kameradır: yıldızlar ve Mars'ın gökteki yeri sonsuz uzakta (yalnız yön), Güneş, Dünya ve Mars AB ölçeğinde.
   Bu yüzden Dünya'dan Mars'a giden bakış çizgisi ekranda tam olarak Mars'ın gökte göründüğü yerde biter; ayrıca ayarlanmaz.
   Konumlar her karede Astronomy Engine'den. Kaynaklar, formüller, seçimler: arastirma/mars_videosu_kaynak.md
   Değerler senaryodaki `degerler`den gelir (zamanlar baslangic'tan gün):
     zamanG (1.–2. sahne) · zamanY (yörünge sahneleri) · zamanS (Şubat akşamı)
     boylam (bakış yönünün tutulum boylamı) · el, uz (kameranın Güneş'e göre yüksekliği °, uzaklığı AB) · kal (Güneş'ten yukarı kaldırma °) · yan (yana kayma, AB) · odak (px)
     ufuk (0: tutulum düzlemine göre, 1: ufka göre bakış) · azimut, yukseklik (ufka göre bakış)
     rL (Mars küresinin ln piksel yarıçapı) · orta (Mars'ın ortasındaki boylam) · nokta (gökteki Mars'ın ışığı)
     gok (gökteki iz ve nokta) · sistem (Güneş, gezegenler, yörüngeler) · cizgi (bakış çizgisinin uzunluğu 0–1) · izY (çizginin gökte bıraktığı iz) · izBas (izin başladığı gün)
     aslan (takımyıldız çizgileri) · yer (Şubat akşamı) · yildiz · sar (0: gökteki gün, 1: yörünge günü; arada tarih geri sarar) · tarihG, tarihS, adG, adY, adGok, adlar (yazıların saydamlığı) · donus (küçük kürelerin dönüşü °) */
window.sahneKur = async function ({ s, EN, BOY, dokular }) {
  const A = window.Astronomy, D = Math.PI / 180, T0 = Date.parse(s.baslangic), GOZ = new A.Observer(s.gozlem.enlem, s.gozlem.boylam, 0);
  const R_DUNYA = .17, R_MARS = R_DUNYA * 3396.2 / 6378.1, R_GUNES = .11;     // AB; büyütülmüş (ekranda yazar), Dünya–Mars oranı gerçek
  const DUZ = [.74, .79, .88], GERI = [1, .47, .13];                            // izin renkleri: ileri, geri

  const { V, nok, cap, kat, top, bir, yumusak, cv, g, ORTAK, SIRT, ekranProgrami, vaoK, doku, yl, yon, yv, bvRenk, kirp, isik, serit, yildizCiz } = await window.sahneOrtak({ EN, BOY, dokular });      // ortak.js
  const zmn = gun => A.MakeTime(new Date(T0 + gun * 864e5));
  const EK = 23.4392911 * D, KUTUP = V(0, -Math.sin(EK), Math.cos(EK));          // J2000 tutulum kutbu (J2000 ekvator koordinatlarında)
  const tutulum = (bo, en) => V(Math.cos(en) * Math.cos(bo), Math.cos(en) * Math.sin(bo) * Math.cos(EK) - Math.sin(en) * Math.sin(EK), Math.cos(en) * Math.sin(bo) * Math.sin(EK) + Math.sin(en) * Math.cos(EK));
  const gokYeri = (cisim, gun) => A.GeoVector(cisim, zmn(gun), true);              // yer merkezli, ışık süresi ve sapınç düzeltmeli
  const merkez = (cisim, gun) => A.HelioVector(cisim, zmn(gun));

  const ISIN = `
  uniform mat3 K; uniform vec3 ek; uniform vec3 tepe, kuzey; uniform float yer;      /* K: sağ, yukarı, ileri; ek: en, boy, odak */
  vec3 isin(){ return normalize(K * vec3(gl_FragCoord.x - ek.x / 2., gl_FragCoord.y - ek.y / 2., ek.z)); }
  vec2 ufukta(vec3 v){ return vec2(atan(dot(v, cross(kuzey, tepe)), dot(v, kuzey)), asin(clamp(dot(v, tepe), -1., 1.))) * 57.29578; }`;
  const ZEMIN = ORTAK + ISIN + `
  void main(){ vec2 q = vec2(gl_FragCoord.x, ek.y - gl_FragCoord.y);
    vec3 v = mix(vec3(.014, .025, .050), vec3(.036, .064, .112), smoothstep(0., ek.y, q.y));
    if (yer > 0.) { float h = max(ufukta(isin()).y, 0.);                                 /* akşam: ufka doğru açılan gök */
      vec3 u = vec3(.013, .024, .052) + vec3(.030, .062, .100) * exp(-h / 17.) + vec3(.085, .070, .060) * exp(-h / 5.); v = mix(v, u, yer); }
    c = vec4(v + titre(q), 1.); }`;
  const YERYUZU = ORTAK + ISIN + SIRT + `
  void main(){ vec4 v = sirtlar(ufukta(isin()), 57.3 / ek.z); c = vec4((v.rgb + titre(gl_FragCoord.xy)) * v.a * yer, v.a * yer); }`;
  const KURE = ORTAK + `
  uniform mat3 B; uniform vec3 S, M; uniform float sal, dolgu; uniform int tur; uniform sampler2D renk;
  const float PI = 3.14159265359;
  vec2 uvOf(vec3 b){ return vec2(atan(b.y, b.x) / (2. * PI) + .5, .5 - asin(clamp(b.z, -1., 1.)) / PI); }
  vec3 yuzey(vec2 q){ float r2 = min(dot(q, q), .9999); return vec3(q * sqrt(r2 / max(dot(q, q), 1e-9)), sqrt(1. - r2)); }
  vec3 isikla(vec2 q){
    vec3 n = yuzey(q); vec2 uv = uvOf(B * n); float px = 1. / M.z;
    vec2 gx = uvOf(B * yuzey(q + vec2(px, 0.))) - uv, gy = uvOf(B * yuzey(q + vec2(0., px))) - uv; gx.x -= round(gx.x); gy.x -= round(gy.x);   /* ±180° dikişi */
    vec3 al = textureGrad(renk, uv, gx, gy).rgb; float mu = max(n.z, .02), m0 = dot(n, S);
    if (tur == 1) {                                                                   /* Dünya: ay.js'teki görünüş */
      al = mix(al, al * vec3(.10, .26, .55), smoothstep(-.02, .10, al.b - al.r)); al = pow(al, vec3(1.25));
      float gun = smoothstep(-.08, .25, m0) * max(m0, .06), kenar = pow(1. - n.z, 3.);
      return al * (2.1 * gun + .012 + .5 * dolgu) + vec3(.25, .5, 1.) * kenar * (.7 * max(m0 + .1, 0.) + .02);
    }
    /* Mars: Minnaert (k = 0,7), ince ve soluk hava kuşağı; renk dengesi görünüş için */
    al.b = mix(al.b, min(al.b, al.r * .55 + .01), .75); al = pow(al, vec3(1.28)) * vec3(MARS_RENK);
    float I = m0 > 0. ? pow(m0, .7) * pow(mu, -.3) : 0.; I *= smoothstep(0., .10, m0);
    vec3 v = al * (I * 2.35 + dolgu);
    return v + vec3(.78, .50, .33) * pow(1. - n.z, 4.) * .15 * smoothstep(-.05, .5, m0) * smoothstep(20., 90., M.z);
  }
  vec3 ton(vec3 v){ return v / (1. + max(max(v.r, v.g), v.b) * .22); }
  void main(){ vec2 f = vec2(gl_FragCoord.x, ${BOY}. - gl_FragCoord.y), q = (f - M.xy) / M.z; q.y = -q.y;
    float a = clamp((1. - length(q)) * M.z + .5, 0., 1.); if (a <= 0.) discard;
    float o = .25 / M.z; vec3 v = ton(isikla(q + vec2(o, .5 * o))) + ton(isikla(q + vec2(-o, -.5 * o))) + ton(isikla(q + vec2(-.5 * o, o))) + ton(isikla(q + vec2(.5 * o, -o)));
    vec3 r = srgb(v / 4.); r = mix(r, r * r * (3. - 2. * r), .35); r += vec3(.022, .039, .072) * (1. - r);     /* hafif kontrast; gök ışığı kürenin önünde de var */
    a *= sal; c = vec4((r + titre(f)) * a, a); }`.replace('MARS_RENK', (s.marsRenk || [1, 1, 1]).map(x => x.toFixed(3)).join(','));
  const PZ = ekranProgrami(ZEMIN), PT = ekranProgrami(YERYUZU), PK = ekranProgrami(KURE);

  const dMars = await doku('mars'), dDunya = await doku('dunya');

  const ASLAN = (await (await fetch('/veri/takimyildiz.json')).json()).find(t => t.k === 'Leo').c.map(k => k.map(p => yon(p[0], p[1])));

  /* Yörüngeler: birer dolanım boyunca hesaplanan yerler. İz: yer merkezli yön, yarım gün arayla */
  const yorunge = (cisim, sure, n) => Array.from({ length: n + 1 }, (_, i) => merkez(cisim, i / n * sure));
  const YOR = { Earth: yorunge('Earth', 365.256, 240), Mars: yorunge('Mars', 686.98, 300) };
  const IZ0 = -60, IZ = Array.from({ length: 640 }, (_, i) => bir(gokYeri('Mars', IZ0 + i / 2)));
  const boylami = v => Math.atan2(v.y * Math.cos(EK) + v.z * Math.sin(EK), v.x) / D;
  const izRenk = i => { const a = boylami(IZ[i + 1]) - boylami(IZ[i]), u = yumusak(.012, -.012, a); return DUZ.map((x, j) => x + (GERI[j] - x) * u); };      // yön: boylamın artması (ileri) ya da azalması (geri)
  const IZR = IZ.slice(0, -1).map((_, i) => izRenk(i));

  /* ---- Kamera ---- */
  function dondur(a, b, u) {                                                         // iki çerçeve arasında en kısa dönüş (dördey)
    const q = m => { const [r, y, f] = m, t = r.x + y.y - f.z, k = V(-f.x, -f.y, -f.z); void t;
      const w = Math.sqrt(Math.max(0, 1 + r.x + y.y + k.z)) / 2, x = Math.sqrt(Math.max(0, 1 + r.x - y.y - k.z)) / 2, e = Math.sqrt(Math.max(0, 1 - r.x + y.y - k.z)) / 2, z = Math.sqrt(Math.max(0, 1 - r.x - y.y + k.z)) / 2;
      return [w, x * Math.sign(y.z - k.y || 1), e * Math.sign(k.x - r.z || 1), z * Math.sign(r.y - y.x || 1)]; };
    let p = q(a), n = q(b), c = p.reduce((t, x, i) => t + x * n[i], 0); if (c < 0) { n = n.map(x => -x); c = -c; }
    const o = Math.acos(Math.min(1, c)), k = o < 1e-6 ? [1 - u, u] : [Math.sin((1 - u) * o) / Math.sin(o), Math.sin(u * o) / Math.sin(o)];
    p = p.map((x, i) => x * k[0] + n[i] * k[1]); const [w, x, y, z] = p;
    return [V(1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)), V(2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)), V(-2 * (x * z + y * w), -2 * (y * z - x * w), -(1 - 2 * (x * x + y * y)))];
  }
  function ufukCerceve(gun) { const t = zmn(gun), m = A.Rotation_HOR_EQJ(t, GOZ), v = (x, y, z) => A.RotateVector(m, new A.Vector(x, y, z, t)); return { kuzey: v(1, 0, 0), bati: v(0, 1, 0), tepe: v(0, 0, 1) }; }
  function kamera(d) {
    const L = d.boylam * D, ileri0 = tutulum(L, 0), sol = cap(KUTUP, ileri0), eg = (d.kal - d.el) * D;        // eg: bakışın tutulum düzleminden yüksekliği
    const yer = top(kat(ileri0, -d.uz * Math.cos(d.el * D)), kat(KUTUP, d.uz * Math.sin(d.el * D)), kat(sol, -d.yan));
    const f = top(kat(ileri0, Math.cos(eg)), kat(KUTUP, Math.sin(eg))), y = top(kat(ileri0, -Math.sin(eg)), kat(KUTUP, Math.cos(eg)));
    let m = [cap(f, y), y, f]; const h = ufukCerceve(d.zamanS);
    if (d.ufuk > 0) { const a = d.azimut * D, b = d.yukseklik * D, yt = top(kat(h.kuzey, Math.cos(a)), kat(h.bati, -Math.sin(a))), f2 = top(kat(yt, Math.cos(b)), kat(h.tepe, Math.sin(b))), y2 = top(kat(yt, -Math.sin(b)), kat(h.tepe, Math.cos(b))); m = dondur(m, [cap(f2, y2), y2, f2], d.ufuk); }
    const [sag, yuk, ilr] = m, iz = v => { const w = nok(v, ilr); return [EN / 2 + d.odak * nok(v, sag) / w, BOY / 2 - d.odak * nok(v, yuk) / w, w]; };
    return { yer, sag, yuk, ilr, h, odak: d.odak, yone: iz, noktaya: p => iz(top(p, kat(yer, -1))) };                // yone: sonsuzdaki yön; noktaya: AB'deki yer
  }

  /* ---- Çizim yardımcıları ---- */
  const tamEkran = (P, k, d) => { g.useProgram(P.p); g.bindVertexArray(vaoK); g.uniformMatrix3fv(P.u('K'), false, [k.sag, k.yuk, k.ilr].flatMap(v => [v.x, v.y, v.z])); g.uniform3f(P.u('ek'), EN, BOY, k.odak); g.uniform3f(P.u('tepe'), k.h.tepe.x, k.h.tepe.y, k.h.tepe.z); g.uniform3f(P.u('kuzey'), k.h.kuzey.x, k.h.kuzey.y, k.h.kuzey.z); g.uniform1f(P.u('yer'), d.yer); g.drawArrays(g.TRIANGLES, 0, 3); };
  function kure(k, o) {                                                             // o: x, y, r, z (küreden göze), gun (küreden Güneş'e), govde
    const y = bir(top(k.yuk, kat(o.z, -nok(k.yuk, o.z)))), x = cap(y, o.z), e = [x, y, o.z];
    kirp(o.x, o.y, o.r + 2, () => {
      g.useProgram(PK.p); g.bindVertexArray(vaoK); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.uniformMatrix3fv(PK.u('B'), false, e.flatMap(a => [nok(a, o.govde.x), nok(a, o.govde.y), nok(a, o.govde.z)])); g.uniform3fv(PK.u('S'), e.map(a => nok(o.gun, a))); g.uniform3f(PK.u('M'), o.x, o.y, o.r);
      g.uniform1f(PK.u('sal'), o.sal); g.uniform1f(PK.u('dolgu'), o.dolgu || .004); g.uniform1i(PK.u('tur'), o.tur); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, o.tur ? dDunya : dMars); g.uniform1i(PK.u('renk'), 0); g.drawArrays(g.TRIANGLES, 0, 3);
    });
  }
  /* Gövde çerçevesi: kutup IAU ekseninden; `w` derece, ana meridyenin yeri. bak verilirse w = o yöne bakan boylam */
  function govde(cisim, gun, w, bak) {
    const z = bir(A.RotationAxis(cisim, zmn(gun)).north), q = bir(cap(V(0, 0, 1), z)), r = cap(z, q), a = bak ? Math.atan2(nok(bak, r), nok(bak, q)) - w * D : w * D;
    const x = top(kat(q, Math.cos(a)), kat(r, Math.sin(a))); return { x, y: cap(z, x), z };
  }
  function yildizlar(d, t, an) {
    /* Kamera hızlı dönerken yıldızlar bir karelik pozun yarısı boyunca iz bırakır (hareket bulanıklığı) */
    const k0 = kamera(d), k1 = kamera(an(t + 1 / 60)), hiz = k0.odak * Math.acos(Math.min(1, nok(k0.ilr, k1.ilr))), N = Math.max(1, Math.min(16, Math.ceil(hiz / 2.2))), ls = [];
    for (let j = 0; j < N; j++) {
      const k = N === 1 ? k0 : kamera(an(t + j / N / 60));
      for (let i = 0; i < yv.length; i++) {
        const v = yv[i]; if (nok(v, k.ilr) < .4) continue; const [x, y] = k.yone(v); if (x < -20 || x > EN + 20 || y < -20 || y > BOY + 20) continue;
        const m = yl[i][2]; let pr = Math.min(1.25, Math.pow(10, -.4 * (m - 3.1) * .60)), h = 90;
        if (d.yer > 0) { h = Math.asin(nok(v, k.h.tepe)) / D; if (h < -1) continue; const X = 1 / (Math.sin(Math.max(h, 0) * D) + .15 * Math.pow(Math.max(h, 0) + 3.885, -1.253)); pr *= 1 + d.yer * (Math.pow(10, -.4 * .22 * (X - 1)) * (1 + .10 * Math.min(1, X / 6) * Math.sin(t * (5 + i % 7) + i * 2.4) * Math.sin(t * (3.1 + i % 5) + i)) - 1); }
        pr *= 1 - .85 * yumusak(470, 330, Math.abs(x - EN / 2)) * yumusak(225, 265, y) * yumusak(510 + 60 * d.sistem, 465 + 60 * d.sistem, y);      // yazının arkasında kısılır
        const b = 8 + 17 * Math.pow(pr, .75), rk = bvRenk(yl[i][3]), c = pr * d.yildiz / Math.pow(N, .8); ls.push(x, y, b, rk[0] * c, rk[1] * c, rk[2] * c);
      }
    }
    yildizCiz(ls);
  }
  const ustSol = y => yumusak(522, 610, y);                                          // başlık, tarih ve etiket kuşağında çizgiler söner
  const parlaklik = (cisim, gun) => A.Illumination(cisim, zmn(gun)).mag;
  function izCiz(k, bas, son, guc, kal) {                                             // gökteki iz: bas → son günleri; eskidikçe hafifçe söner
    if (guc < .003 || son <= bas) return; const n = []; let on = null;
    const yaz = (v, i, gun, zorla) => { const [x, y, w] = k.yone(v); if (on && !zorla && Math.hypot(x - on[0], y - on[1]) < 3) return; on = [x, y];
      n.push(w > .05 ? [x, y, kal, IZR[Math.max(0, Math.min(IZR.length - 1, i))], guc * (.45 + .55 * yumusak(90, 0, son - gun)) * yumusak(-1, 7, gun - bas) * ustSol(y)] : null); };
    yaz(bir(gokYeri('Mars', bas)), Math.floor((bas - IZ0) * 2), bas);
    for (let i = Math.floor((bas - IZ0) * 2) + 1; IZ0 + i / 2 < son; i++) yaz(IZ[i], i, IZ0 + i / 2);
    yaz(bir(gokYeri('Mars', son)), Math.floor((son - IZ0) * 2), son, true); serit(n);
  }
  const marsIsik = (x, y, gun, guc) => { const m = parlaklik('Mars', gun); isik(x, y, 10.5 * Math.pow(10, -.4 * (m + 1.2) * .30), guc, [1, .80, .58], [1, .42, .14]); };

  const AY_AD = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], renkAd = ad => getComputedStyle(document.documentElement).getPropertyValue(ad).trim(), PIRINC = renkAd('--pirinc'), PARSOMEN = renkAd('--parsomen');
  function tarih(c, gun, alfa) {                                                     // gün rakamı kendi yerinde değişir, yazı titremez (Türkiye saati)
    if (alfa < .003) return; const t = new Date(T0 + gun * 864e5 + 108e5), ay = AY_AD[t.getUTCMonth()] + ' ' + t.getUTCFullYear();
    c.save(); c.globalAlpha = alfa; c.fillStyle = PIRINC; c.font = '500 50px Plex, sans-serif'; c.textBaseline = 'alphabetic'; const gw = c.measureText('00 ').width, sol = (EN - gw - c.measureText(ay).width) / 2;
    c.textAlign = 'right'; c.fillText(String(t.getUTCDate()), sol + gw - c.measureText(' ').width, s.tarihY); c.textAlign = 'left'; c.fillText(ay, sol + gw, s.tarihY); c.restore();
  }

  return function ciz(d, c, t, an) {
    const k = kamera(d), durum = window.__durum = { t };
    g.viewport(0, 0, EN, BOY); g.disable(g.BLEND); tamEkran(PZ, k, d); g.enable(g.BLEND);
    yildizlar(d, t, an);
    /* Aslan: çizgiler yıldızlara değmeden biter */
    if (d.aslan > .003) ASLAN.forEach(dizi => { for (let i = 0; i + 1 < dizi.length; i++) { const p = k.yone(dizi[i]), q = k.yone(dizi[i + 1]); if (p[2] < .1 || q[2] < .1) continue; const l = Math.hypot(q[0] - p[0], q[1] - p[1]), b = Math.min(.3, 15 / l), u = x => [p[0] + (q[0] - p[0]) * x, p[1] + (q[1] - p[1]) * x, 1.1, [.55, .68, .90], .50 * d.aslan * ustSol(p[1] + (q[1] - p[1]) * x + 90 * d.yer)]; serit(Array.from({ length: 13 }, (_, j) => u(b + (1 - 2 * b) * j / 12))); } });

    /* 1.–2. sahne: gökteki Mars ve izi; başta küre */
    const gG = bir(gokYeri('Mars', d.zamanG)), pG = k.yone(gG);
    if (d.gok > .003) {
      izCiz(k, s.izBasG, d.zamanG, d.gok * d.nokta, 3.2); marsIsik(pG[0], pG[1], d.zamanG, d.gok * d.nokta); durum.gok = pG;
      const r = Math.exp(d.rL); if (r > 1.2) { const gz = kat(gG, -1), m = merkez('Mars', d.zamanG); kure(k, { x: pG[0], y: pG[1], r, z: gz, gun: bir(kat(m, -1)), govde: govde('Mars', d.zamanG, d.orta, gz), tur: 0, sal: d.gok * yumusak(1.2, 7, r) }); }
    }

    /* 3.–6. sahne: Güneş Sistemi, bakış çizgisi, çizginin gökte bıraktığı iz */
    const geo = gokYeri('Mars', d.zamanY), dunya = merkez('Earth', d.zamanY), mars = top(dunya, geo), gY = bir(geo);
    if (d.sistem > .003 || d.izY > .003) {
      const G = k.noktaya(V(0, 0, 0)), E = k.noktaya(dunya), M = k.noktaya(mars), buy = yumusak(0, 1, d.sistem), ol = z => k.odak / z * buy, dol = Math.min(1, d.sistem * 5);      // gezegenler büyüyerek belirir, küçülerek kaybolur
      if (G[2] > .1) isik(G[0], G[1], Math.max(1, R_GUNES * ol(G[2])), d.sistem, [1, .93, .78], [1, .62, .26]);
      ['Earth', 'Mars'].forEach((ad, j) => {
        const rk = j ? [.92, .50, .34] : [.40, .66, 1];
        serit(YOR[ad].map(p => { const q = k.noktaya(p); return q[2] > .25 ? [q[0], q[1], Math.min(2, 5 / q[2]), rk, .40 * d.sistem * yumusak(.25, .9, q[2])] : null; }));
        const kuy = Array.from({ length: 49 }, (_, i) => { const q = k.noktaya(merkez(ad, d.zamanY - 48 + i)); return q[2] > .25 ? [q[0], q[1], Math.min(6.5, 19 / q[2]) * (.25 + .75 * i / 48), rk, .9 * d.sistem ** 3 * Math.pow(i / 48, 1.7)] : null; }); serit(kuy);   // geçtiği yol: son 48 gün
      });
      /* Bakış çizgisi: Dünya → Mars → yıldızlar. Ucu, Mars'ın gökteki yeri (sonsuzdaki yön) */
      const uc = k.yone(gY), son = uc[2] > .03 ? uc : k.noktaya(top(dunya, kat(gY, 12)));
      if (d.cizgi > .003) {
        const n = 60, u = d.cizgi, nk = Array.from({ length: n + 1 }, (_, i) => { const x = i / n * u; const Y = E[1] + (son[1] - E[1]) * x; return [E[0] + (son[0] - E[0]) * x, Y, 2.3, [1, .84, .60], ustSol(Y) * d.sistem * (.80 - .30 * x) * (u < 1 ? yumusak(0, .12, u - x) : 1)]; });
        serit(nk);
      }
      if (d.izY > .003) { izCiz(k, d.izBas, d.zamanY, d.izY, 3.2); if (uc[2] > .03) marsIsik(uc[0], uc[1], d.zamanY, d.izY * ustSol(uc[1])); }
      durum.E = E; durum.M = M; durum.uc = uc;
      [['Earth', dunya, E, R_DUNYA, 1], ['Mars', mars, M, R_MARS, 0]].sort((a, b) => b[2][2] - a[2][2]).forEach(([ad, p, q, R, tur]) => {
        if (q[2] < .3 || d.sistem < .003) return; const r = R * ol(q[2]); isik(q[0], q[1], r * .9, (tur ? .34 : .5) * d.sistem, [0, 0, 0], tur ? [.22, .45, 1] : [1, .40, .15]);
        kure(k, { x: q[0], y: q[1], r, z: bir(top(k.yer, kat(p, -1))), gun: bir(kat(p, -1)), govde: govde(ad, d.zamanY, d.donus), tur, sal: dol, dolgu: tur ? .14 : .70 });
      });
    }

    /* 7. sahne: Şubat akşamı, doğu ufku */
    let pS, pJ;
    if (d.yer > .003) {
      const yerel = cisim => { const e = A.Equator(cisim, zmn(d.zamanS), GOZ, false, true); return yon(e.ra * 15, e.dec); };
      pS = k.yone(yerel('Mars')); pJ = k.yone(yerel('Jupiter')); durum.aksam = [pS, pJ];
      isik(pJ[0], pJ[1], 11.5, .9 * d.yer, [1, .97, .90], [.80, .74, .62]); marsIsik(pS[0], pS[1], d.zamanS, d.yer); isik(pS[0], pS[1], 10, .30 * d.yer, [0, 0, 0], [1, .40, .12]);
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); tamEkran(PT, k, d);
    }
    g.flush(); c.drawImage(cv, 0, 0);
    tarih(c, d.zamanG + (d.zamanY - d.zamanG) * d.sar, d.tarihG); tarih(c, d.zamanS, d.tarihS);
    if (d.sar > 0 && d.sar < 1) { c.save(); c.globalAlpha = yumusak(0, .06, d.sar) * yumusak(1, .94, d.sar); c.fillStyle = PIRINC; [0, 26].forEach(x => { c.beginPath(); c.moveTo(300 + x, s.tarihY - 17); c.lineTo(324 + x, s.tarihY - 34); c.lineTo(324 + x, s.tarihY); c.fill(); }); c.restore(); }      // geri sarma imi
    const SOLUK = renkAd('--soluk'), ad = (yazi, x, y, alfa, renk, hiza, px) => { if (alfa < .003) return; c.save(); c.globalAlpha = alfa; c.font = '500 ' + (px || 44) + 'px Plex, sans-serif'; c.textBaseline = 'middle'; c.textAlign = hiza || 'center'; c.fillStyle = renk; c.fillText(yazi, x, y); c.restore(); };
    const as = k.yone(yon(162.5, 17.3)); if (as[2] > .1) ad('Aslan', as[0], as[1], .85 * Math.max(d.adG, d.adlar), SOLUK);
    if (d.adG > .003) [[70.54, '10 Ocak'], [151.59, '1 Nisan']].forEach(([gun, yazi]) => { const p = k.yone(bir(gokYeri('Mars', gun))); ad(yazi, p[0], p[1] + 72, d.adG * yumusak(gun - .3, gun + (gun < 100 ? 6 : .1), d.zamanG), PIRINC); });      // durduğu iki gün
    if (durum.E) { const { E, M, uc } = durum, r = R_DUNYA * k.odak / E[2]; ad('Dünya', E[0] - r - 18, E[1] + 6, d.adY, PARSOMEN, 'right'); 
      const fark = d.cizgi > .003 && uc[2] > .1 ? uc[0] - M[0] : -999, yan = fark > 0 ? -1 : 1; ad('Mars', M[0] + yan * (R_MARS * k.odak / M[2] + 14), M[1] - 40, d.adY * yumusak(15, 80, Math.abs(fark)), PARSOMEN, yan > 0 ? 'left' : 'right');      // çizginin öbür yanında
      if (uc[2] > .1) ad('Gökteki Mars', uc[0], uc[1] - 52, d.adGok, PARSOMEN); }
    if (pS) { ad('Mars', pS[0] - 12, pS[1] + 66, d.adlar, PARSOMEN, 'right', 48); ad('Jüpiter', pJ[0] + 34, pJ[1] + 2, d.adlar, SOLUK, 'left', 48); const e = k.yone(top(kat(k.h.bati, -Math.cos(1.9 * D)), kat(k.h.tepe, -Math.sin(1.9 * D)))); ad('Doğu', e[0], e[1], d.adlar, SOLUK); }
  };
};
