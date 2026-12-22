/* bulucu.js — dürbün hedefleri için bulma haritası (yıldızdan yıldıza atlama).
   Bir hedef için: çıplak gözle kolay bulunan parlak bir yıldızdan başlayıp hedefe giden kısa adımlar,
   7×50 dürbünün görüş alanı ve gözlemcinin o an gördüğü yönelim (haritanın üstü = başucu).
   İzdüşüm: stereografik (açı koruyan; küçük daireler daire kalır), merkez başlangıç yıldızı ile hedefin ortası.
   Hesap kısmı DOM'a dokunmaz: Node'da module.exports olur (testler buradan çağırır),
   tarayıcıda window.Bulucu = { ac(hedef, secenek) }.
   v58: 6–8 kadir yıldızlar (veri/sonuk_yildizlar.bin) ve "Dürbünden bak" görünümü. */
(function (kok) {
  'use strict';
  const NODE = typeof module !== 'undefined' && module.exports;
  const G = NODE ? require('./gok.js') : kok.Gok;
  const DER = Math.PI / 180;

  /* 7×50 dürbünün gerçek görüş alanı (derece). Üretici belgeleri (28.10.2026'da bakıldı):
     - Nikon Action EX 7×50 CF: 6,4° (görünür alan 42,7°, 1000 m'de 112 m)
       https://imaging.nikon.com/sport-optics/lineup/binoculars/standard/ex_x35x40x50/
     - Celestron Cometron 7×50: 6,6° (1000 yd'de 344 ft)
       https://www.celestron.com/products/cometron-7x50
     - Bresser 7×50 Travel (1250752): 6,97° (1000 m'de 122 m)
       https://www.bresser.com/p/bresser-7x50-travel-binoculars-1250752
     Kaynaklar 6,4–7,0° arasında ayrışıyor; temkinli olarak en küçüğü (6,4°) kullanılır: adımlar kısa kalır,
     haritadaki daire gerçek alandan büyük çizilmez (alanı daha geniş bir dürbünde hedef rahatça girer). */
  const DURBUN_ALANI = G.DURBUN_ALANI;   // 6,4 — tek kaynak gok.js (kavuşum eşiği de aynı değer)
  /* "Dürbünden bak" görünümünün çapı: Celestron Cometron 7×50'nin gerçek görüş alanı, 6,6° (üreticinin ürün sayfası, yukarıda;
     22.12.2026'da sayfa doğrudan açılmadı (429), değer arama motorunun aynı sayfadan verdiği özetle denetlendi). Adım hesabı, bulma haritasındaki daire ve kavuşum eşiği DURBUN_ALANI'nda kalır. */
  const GORUNUM_ALANI = 6.6;
  const YILDIZ_SINIR = 6;      // veri/yildizlar.json'dan çizilen en sönük yıldız (kadir); 6–8 kadir veri/sonuk_yildizlar.bin'den
  const SONUK_SINIR = 8;       // veri/sonuk_yildizlar.bin'in sınırı (araclar/sonuk_yildiz.py)
  const YILDIZ_BASINA = 220;   // bulma haritasında sönük yıldız başına en az alan (px²): kalabalıksa sınır yarımşar kadir düşer
  const BASAMAK_SINIR = 5;     // ara basamak yıldızı: şehir/banliyö gökünde dürbünle hemen seçilen yıldızlar
  const YAKIN = 16;            // başlangıç yıldızı için "yakın" sayılan uzaklık (°)

  /* ---- Vektör yardımcıları ---- */
  const nokta = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const capraz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const bol = a => { const n = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / n, a[1] / n, a[2] / n]; };
  /* İki birim vektör arasındaki açı (°); küçük açılarda da kararlı */
  function aci(a, b) { const c = capraz(a, b); return Math.atan2(Math.hypot(c[0], c[1], c[2]), nokta(a, b)) / DER; }
  /* a'dan b'ye giden büyük çember üzerinde a'dan t derece ötedeki nokta (t < 0: ters yönde) */
  function yolda(a, b, t) {
    const d = aci(a, b) * DER;
    if (d < 1e-9) return a.slice();
    const s = Math.sin(d), f1 = Math.sin(d - t * DER) / s, f2 = Math.sin(t * DER) / s;
    return bol([a[0] * f1 + b[0] * f2, a[1] * f1 + b[1] * f2, a[2] * f1 + b[2] * f2]);
  }
  /* Ekvatoral (J2000) birim vektör → ufuk çerçevesi (gok.js ufkaCevir ile aynı: x kuzey, y batı, z başucu) */
  function ufukV(m, v) {
    return [m[0][0] * v[0] + m[1][0] * v[1] + m[2][0] * v[2],
      m[0][1] * v[0] + m[1][1] * v[1] + m[2][1] * v[2],
      m[0][2] * v[0] + m[1][2] * v[1] + m[2][2] * v[2]];
  }
  const yukseklik = h => Math.asin(Math.max(-1, Math.min(1, h[2]))) / DER;

  /* Stereografik izdüşüm, ufuk çerçevesinde merkez c'ye teğet düzlem: "yukarı" başucuna, "sağ" gözlemcinin sağına.
     Döndürür: p → {x, y} radyan cinsinden (merkezde 1 birim = 1 radyan), y yukarı. */
  function izdusum(c) {
    let u = [-c[2] * c[0], -c[2] * c[1], 1 - c[2] * c[2]];   // başucunun teğet bileşeni
    if (Math.hypot(u[0], u[1], u[2]) < 1e-3) u = [1 - c[0] * c[0], -c[0] * c[1], -c[0] * c[2]];   // tam başucunda: kuzey yukarı
    u = bol(u);
    const r = bol(capraz(c, u));   // kuzeye bakarken sağ = doğu
    const f = p => { const k = 2 / (1 + Math.max(-0.999, nokta(p, c))); return { x: k * nokta(p, r), y: k * nokta(p, u) }; };
    f.u = u; f.r = r; f.c = c;
    return f;
  }

  /* ---- Sönük yıldızlar (veri/sonuk_yildizlar.bin; biçim: araclar/sonuk_yildiz.py) ----
     Küçük uçlu, sütun sütun: ra uint16[n], dec uint16[n], kadir uint8[n], B−V uint8[n]; kadire göre sıralı.
     6 kadirlik dosyadaki yıldızlar burada yok (konumla eşlenip çıkarıldı): iki dosya birlikte çizilince çift ya da eksik olmaz. */
  function sonukCoz(tampon) {
    const n = tampon.byteLength / 6;
    if (!n || n !== Math.floor(n)) throw new Error('sonuk_yildizlar.bin bozuk');
    const g = new DataView(tampon), b = new Uint8Array(tampon);
    const s = { n, ra: new Float64Array(n), dec: new Float64Array(n), kadir: new Float64Array(n), bv: new Float64Array(n), v: new Array(n) };
    for (let i = 0; i < n; i++) {
      s.ra[i] = g.getUint16(2 * i, true) * 360 / 65536;
      s.dec[i] = g.getUint16(2 * n + 2 * i, true) * 180 / 65535 - 90;
      s.kadir[i] = 2 + b[4 * n + i] * 0.025;
      s.bv[i] = b[5 * n + i] === 255 ? NaN : b[5 * n + i] * 0.02 - 0.5;
      s.v[i] = G.birimVektor(s.ra[i], s.dec[i]);
    }
    return s;
  }

  /* "178x63′" → büyük eksen (°); "110′" → 1,83°; boşsa 0 */
  function boyutDer(b) {
    const s = String(b || '').replace(',', '.');
    const m = s.match(/([\d.]+)(?:\s*[x×]\s*[\d.]+)?\s*(′|'|°|″|")/);
    if (!m) return 0;
    const v = parseFloat(m[1]);
    return m[2] === '°' ? v : (m[2] === '″' || m[2] === '"') ? v / 3600 : v / 60;
  }

  /* ---- Başlangıç yıldızı ----
     Parlak (≤ 2,5 kadir; yakında yoksa ≤ 3,5) ve hedefe olabildiğince yakın; adı olan yıldız yeğlenir
     (adsız yıldıza 4° ceza, her kadir sönüklük 0,5°), hedef ufkun üstündeyse ufkun altındaki yıldız elenir.
     M13: adsız η Her (3,5 kadir, 2,5°) yerine Tianji (ζ Her, 2,8 kadir, 4,9°) seçilir: şehir gökünde çıplak gözle bulunur. */
  function baslangicSec(yv, veri, hedefV, ic, hAlt, m) {
    const y = veri.y, adlar = veri.adlar || {};
    const adaylar = [];
    for (let i = 0; i < y.length && y[i][2] <= 3.5; i++) {
      const d = aci(yv[i], hedefV);
      if (d < ic || d > 40) continue;   // hedefin kendisi ya da içindeki yıldız (Ülker'de Alkyone) başlangıç olamaz
      const alt = yukseklik(ufukV(m, yv[i]));
      adaylar.push({ i, d, kadir: y[i][2], ad: adlar[i] || null, alt });
    }
    const puan = a => a.d + (a.ad ? 0 : 4) + 0.5 * (a.kadir - 2) + (hAlt > 0 && a.alt < 3 ? 60 : 0);
    const en = ls => ls.reduce((e, a) => (!e || puan(a) < puan(e) ? a : e), null);
    return en(adaylar.filter(a => a.kadir <= 2.5 && a.d <= YAKIN)) ||
      en(adaylar.filter(a => a.d <= YAKIN)) ||
      en(adaylar.filter(a => a.kadir <= 2.5)) || en(adaylar);
  }

  /* ---- Atlama yolu ----
     Hedef ~1,5 dürbün alanı içindeyse tek ok. Değilse her adım en çok bir dürbün alanı: o andaki noktadan
     bir alan içinde kalan, hedefe yaklaştıran ve başlangıç–hedef çizgisinden az sapan en uygun parlak yıldız;
     böyle yıldız yoksa çizgi üzerinde bir alan ilerideki nokta (ara nokta). */
  function atlamaYolu(yv, veri, bas, hedefV, F) {
    const basV = yv[bas.i];
    const yol = [{ v: basV, tur: 'baslangic', i: bas.i }];
    const toplam = aci(basV, hedefV);
    if (toplam > 1.5 * F) {
      const eksen = bol(capraz(basV, hedefV));   // başlangıç–hedef büyük çemberinin kutbu
      const adaylar = [];
      for (let i = 0; i < veri.y.length && veri.y[i][2] <= BASAMAK_SINIR; i++) {
        if (i === bas.i) continue;
        const v = yv[i];
        if (aci(v, basV) > toplam + F || aci(v, hedefV) > toplam + F) continue;
        adaylar.push({ i, v, kadir: veri.y[i][2], sapma: Math.abs(Math.asin(Math.max(-1, Math.min(1, nokta(v, eksen))))) / DER });
      }
      let simdi = basV;
      for (let k = 0; k < 12 && aci(simdi, hedefV) > 0.95 * F; k++) {
        const kalan = aci(simdi, hedefV);
        let en = null;
        adaylar.forEach(a => {
          const s = aci(simdi, a.v);
          if (s < 0.35 * F || s > 0.95 * F) return;
          const r = aci(a.v, hedefV);
          if (r > kalan - 0.3 * F || a.sapma > 0.5 * F) return;
          const p = r + 0.8 * a.sapma + 0.3 * (a.kadir - 3);
          if (!en || p < en.p) en = { a, p };
        });
        if (en) { yol.push({ v: en.a.v, tur: 'durak', i: en.a.i }); simdi = en.a.v; }
        else { simdi = yolda(simdi, hedefV, Math.min(0.8 * F, kalan - 0.5 * F)); yol.push({ v: simdi, tur: 'ara' }); }
      }
    }
    yol.push({ v: hedefV, tur: 'hedef' });
    return yol;
  }

  /* Ekrandaki yön (y aşağı): sekiz yön, okunuşları */
  const YON = ['sağa', 'sağ yukarı', 'yukarı', 'sol yukarı', 'sola', 'sol aşağı', 'aşağı', 'sağ aşağı'];
  const YONDA = ['sağında', 'sağ yukarısında', 'yukarısında', 'sol yukarısında', 'solunda', 'sol aşağısında', 'aşağısında', 'sağ aşağısında'];
  function ekranYon(dx, dy) { const a = Math.atan2(-dy, dx) / DER; return ((Math.round(a / 45) % 8) + 8) % 8; }
  /* Pusula yönünün bulunma hâli: "doğuda", "kuzeybatıda" */
  const PUSULA_DA = { K: 'kuzeyde', KD: 'kuzeydoğuda', D: 'doğuda', GD: 'güneydoğuda', G: 'güneyde', GB: 'güneybatıda', B: 'batıda', KB: 'kuzeybatıda' };

  /* ---- Tüm haritanın hesabı (DOM'suz) ----
     veri: { yildizlar, takimyildizlar }, W×H: çizim boyu (CSS px). Döndürülen konumlar piksel. */
  function hesapla(veri, hedef, zaman, gzl, W, H) {
    const yd = veri.yildizlar;
    const yv = veri._yv || yd.y.map(s => G.birimVektor(s[0], s[1]));
    const m = G.ufukMatrisi(zaman, gzl);
    const F = DURBUN_ALANI;
    const hedefV = G.birimVektor(hedef.ra, hedef.dec);
    const hH = ufukV(m, hedefV);
    const boy = boyutDer(hedef.boyut);
    const bas = baslangicSec(yv, yd, hedefV, Math.max(0.5, boy / 2 + 0.2), yukseklik(hH), m);
    if (!bas) return null;
    const yol = atlamaYolu(yv, yd, bas, hedefV, F);

    /* Merkez: başlangıç ile hedefin ortası; alan ikisini ve hedefteki dürbün dairesini payla içine alır */
    const merkezE = bol([yv[bas.i][0] + hedefV[0], yv[bas.i][1] + hedefV[1], yv[bas.i][2] + hedefV[2]]);
    const yaricap = Math.max(...yol.map(n => aci(merkezE, n.v)), aci(merkezE, hedefV) + F / 2) + 1.5;
    const alan = Math.max(15, 2 * yaricap);   // haritanın kısa kenarının kapsadığı açı (°)
    const c = ufukV(m, merkezE);
    const P = izdusum(c);
    const pad = 6;
    const s = (Math.min(W, H) / 2 - pad) / (2 * Math.tan(alan / 4 * DER));   // px / radyan (merkezde)
    const cx = W / 2, cy = H / 2;
    const ekran = vE => { const q = P(ufukV(m, vE)); return { x: cx + s * q.x, y: cy - s * q.y }; };
    const ekranH = vH => { const q = P(vH); return { x: cx + s * q.x, y: cy - s * q.y }; };
    const icerde = (p, k) => p.x >= -k && p.x <= W + k && p.y >= -k && p.y <= H + k;
    const kose = Math.cos(Math.min(170, alan * 0.75 + 2) * DER);

    /* Yıldızlar: harita.js ile aynı boy kuralı */
    const olc = Math.max(W / 400, 0.9);   // harita.js'nin W/480'i; yakın plan harita olduğu için biraz iri
    const yildizlar = [];
    yd.y.forEach((st, i) => {
      if (st[2] > YILDIZ_SINIR || nokta(yv[i], merkezE) < kose) return;
      const p = ekran(yv[i]);
      const r = Math.max(0.55, (7.2 - st[2]) * 0.62 * olc);
      if (!icerde(p, r)) return;
      yildizlar.push({ i, x: p.x, y: p.y, r, kadir: st[2], alt: yukseklik(ufukV(m, yv[i])) });
    });
    /* 6–8 kadir: küçük ve soluk; harita kalabalıklaşıyorsa sınır yarımşar kadir düşer (6,5'in altına inmez) */
    let sonuk = [], sonukSinir = YILDIZ_SINIR;
    if (veri.sonuk) {
      const S = veri.sonuk;
      for (let i = 0; i < S.n; i++) {
        if (nokta(S.v[i], merkezE) < kose) continue;
        const p = ekran(S.v[i]);
        if (icerde(p, 0)) sonuk.push({ x: p.x, y: p.y, r: Math.max(0.42, (7.2 - Math.min(S.kadir[i], 6.4)) * 0.62 * olc - Math.max(0, S.kadir[i] - 6.4) * 0.12), kadir: S.kadir[i], alt: yukseklik(ufukV(m, S.v[i])) });
      }
      for (sonukSinir = SONUK_SINIR; sonukSinir > 6.5 && sonuk.filter(y => y.kadir <= sonukSinir).length > W * H / YILDIZ_BASINA;) sonukSinir -= 0.5;
      sonuk = sonuk.filter(y => y.kadir <= sonukSinir);
    }

    /* Takımyıldız çizgileri (alana değen bölümler) */
    const cizgiler = [];
    (veri.takimyildizlar || []).forEach(t => t.c.forEach(seri => {
      for (let k = 1; k < seri.length; k++) {
        const a = G.birimVektor(seri[k - 1][0], seri[k - 1][1]), b = G.birimVektor(seri[k][0], seri[k][1]);
        if (nokta(a, merkezE) < kose && nokta(b, merkezE) < kose) continue;
        if (nokta(a, merkezE) < 0 || nokta(b, merkezE) < 0) continue;
        const p = ekran(a), q = ekran(b);
        if (!icerde(p, W) || !icerde(q, W)) continue;
        cizgiler.push([p.x, p.y, q.x, q.y]);
      }
    }));

    /* Ufuk: alana giriyorsa çizgi ve altında kalan bölge */
    let ufuk = null;
    if (yukseklik(c) < alan * 0.75) {
      const nk = [];
      for (let az = 0; az < 360; az += 0.5) {
        const vH = [Math.cos(az * DER), -Math.sin(az * DER), 0];
        if (nokta(vH, c) < Math.cos(Math.min(150, alan * 1.2 + Math.abs(yukseklik(c))) * DER)) continue;
        const p = ekranH(vH);
        if (p.x < -W || p.x > 2 * W || p.y < -H || p.y > 2 * H) continue;
        nk.push(p);
      }
      nk.sort((a, b) => a.x - b.x);
      if (nk.length > 1) ufuk = nk;
    }

    /* Atlama yolu, başlangıç ve hedef */
    const yolE = yol.map(n => Object.assign({ alt: yukseklik(ufukV(m, n.v)) }, ekran(n.v), { tur: n.tur, i: n.i }));
    const hP = ekran(hedefV);
    const bP = yolE[0];
    /* Dürbün dairesi: hedeften merkez yönünde ve ters yönde F/2 ötedeki iki nokta çapın uçlarıdır
       (stereografik izdüşümde daire daire kalır; merkezden geçen doğru simetri ekseni) */
    const d1 = ekran(yolda(hedefV, merkezE, F / 2)), d2 = ekran(yolda(hedefV, merkezE, -F / 2));
    const daire = { x: (d1.x + d2.x) / 2, y: (d1.y + d2.y) / 2, r: Math.hypot(d1.x - d2.x, d1.y - d2.y) / 2 };
    /* Kuzey: gök kutbunun merkezdeki teğet yönü */
    const kutup = ufukV(m, [0, 0, 1]);
    const nT = [kutup[0] - nokta(kutup, c) * c[0], kutup[1] - nokta(kutup, c) * c[1], kutup[2] - nokta(kutup, c) * c[2]];
    const nn = Math.hypot(nT[0], nT[1], nT[2]);
    const kuzey = nn > 1e-3 ? { dx: nokta(nT, P.r) / nn, dy: -nokta(nT, P.u) / nn } : null;

    const ayrim = aci(yv[bas.i], hedefV);
    const hAA = G.sabitAltAz(hedef.ra, hedef.dec, zaman, gzl);
    const bAA = G.sabitAltAz(yd.y[bas.i][0], yd.y[bas.i][1], zaman, gzl);
    /* Başlangıç yıldızının takımyıldızı (IAU sınırları, Astronomy Engine) ve o takımyıldızın veri dosyasındaki en parlağı mı */
    const ty = G.A.Constellation(yd.y[bas.i][0] / 15, yd.y[bas.i][1]).symbol;
    let enParlak = true;
    for (let i = 0; i < yd.y.length && yd.y[i][2] <= yd.y[bas.i][2]; i++) {   // eşit parlaklıkta (Alpheratz–Mirach, 2,07) "en parlak" denmez
      if (i !== bas.i && G.A.Constellation(yd.y[i][0] / 15, yd.y[i][1]).symbol === ty) { enParlak = false; break; }
    }
    const tyAd = ((veri.takimyildizlar || []).find(t => t.k === ty) || {}).ad || ty;

    return {
      W, H, alan, olcek: s * DER, gorus: F, ayrim,
      merkez: { x: cx, y: cy },
      baslangic: { i: bas.i, ad: bas.ad, kadir: bas.kadir, x: bP.x, y: bP.y, r: Math.max(0.55, (7.2 - bas.kadir) * 0.62 * olc), alt: bAA.alt, az: bAA.az, ty, tyAd, enParlak },
      /* Hedef halkası: cismin açısal boyu kadar, ama en az 6 px ve dürbün dairesinin üçte birinden büyük değil
         (M31'in 3°'lik dış halesi dürbünde görünmez; büyük halka ikinci bir dürbün dairesi gibi okunuyordu) */
      hedef: { x: hP.x, y: hP.y, alt: hAA.alt, az: hAA.az, rPx: Math.max(6, Math.min(daire.r / 3, boy / 2 * s * DER)) },
      yol: yolE, daire, yildizlar, sonuk, sonukSinir, cizgiler, ufuk, kuzey,
      adim: yol.length - 1, alanSayisi: ayrim / F, yon: ekranYon(hP.x - bP.x, hP.y - bP.y)
    };
  }

  /* ---- "Dürbünden bak" görünümünün hesabı (DOM'suz) ----
     Yuvarlak alan (çap GORUNUM_ALANI), hedef ortada, üst = başucu; dürbün görüntüyü ters çevirmez.
     veri: { yildizlar, sonuk, uyeler: veri/kume_uyeleri.json "kumeler", boyut: veri/hedef_boyut.json "hedefler" };
     sinir: çizilecek en sönük kadir (null: verinin tamamı). Döndürülen konumlar piksel. */
  const UYE_ESLEME = 12 / 3600;   // küme üyesi ile katalog yıldızı aynı sayılır (°): dosyanın konum adımı en çok 11″
  function durbunHesapla(veri, hedef, zaman, gzl, W, H, sinir) {
    const yd = veri.yildizlar, yv = veri._yv || yd.y.map(s => G.birimVektor(s[0], s[1]));
    const m = G.ufukMatrisi(zaman, gzl);
    const hedefV = G.birimVektor(hedef.ra, hedef.dec);
    const c = ufukV(m, hedefV), P = izdusum(c);
    const R = Math.min(W, H) / 2 - 3, cx = W / 2, cy = H / 2;
    const s = R / (2 * Math.tan(GORUNUM_ALANI / 4 * DER));   // stereografik: merkezden F/2 uzaktaki nokta tam çemberde
    const ekranH = vH => { const q = P(vH); return { x: cx + s * q.x, y: cy - s * q.y }; };
    const ekran = vE => ekranH(ufukV(m, vE));
    const olc = Math.max(W / 520, 0.8);
    const tavan = Number.isFinite(sinir) ? sinir : Infinity;
    const kosYari = Math.cos(GORUNUM_ALANI / 2 * DER);
    const yildizlar = [];
    const ekle = (v, kadir, bv, ek) => {
      if (nokta(v, hedefV) < kosYari) return;
      const h = ufukV(m, v), p = ekranH(h);
      yildizlar.push(Object.assign({ x: p.x, y: p.y, r: Math.max(0.7, (8.9 - kadir) * 0.62) * olc, kadir, bv, alt: yukseklik(h), v }, ek));
    };
    yd.y.forEach((st, i) => { if (st[2] <= YILDIZ_SINIR) ekle(yv[i], st[2], st[3], { i }); });
    const S = veri.sonuk;
    if (S) for (let i = 0; i < S.n; i++) ekle(S.v[i], S.kadir[i], S.bv[i]);
    /* Küme üyeleri: katalogda karşılığı olan işaretlenir (ikinci kez çizilmez), olmayan (çoğu 8 kadirden sönük) eklenir */
    const kume = veri.uyeler && veri.uyeler[hedef.id];
    ((kume && kume.uyeler) || []).forEach(u => {
      const kadir = Number.isFinite(u.Vhesap) ? u.Vhesap : u.V;   // gorunurluk.js hedefVerisi ile aynı değer
      if (!Number.isFinite(u.ra) || !Number.isFinite(u.dec) || !Number.isFinite(kadir)) return;
      const v = G.birimVektor(u.ra, u.dec);
      let en = null;
      yildizlar.forEach(y => { const d = aci(y.v, v); if (d < UYE_ESLEME && !y.uye && (!en || d < en.d)) en = { y, d }; });
      if (en) en.y.uye = true; else ekle(v, kadir, null, { uye: true });
    });
    const gorunen = yildizlar.filter(y => y.kadir <= tavan).sort((a, b) => a.kadir - b.kadir);

    /* Yaygın cisim: gerçek boyutunda elips; konum açısı kuzeyden doğuya (OpenNGC PosAng) */
    const b = (veri.boyut || []).find(x => x.id === hedef.id);
    const kutup = [0, 0, 1], dogu = bol(capraz(kutup, hedefV));
    const nP = ekran(yolda(hedefV, kutup, 0.5)), eP = ekran(yolda(hedefV, dogu, 0.5));
    const kN = Math.hypot(nP.x - cx, nP.y - cy), kE = Math.hypot(eP.x - cx, eP.y - cy);
    const kuzey = { dx: (nP.x - cx) / kN, dy: (nP.y - cy) / kN }, doguY = { dx: (eP.x - cx) / kE, dy: (eP.y - cy) / kE };
    let cisim = null;
    if (b && b.buyukEksen > 0) {
      const pa = (b.konumAcisi || 0) * DER;
      const ex = Math.cos(pa) * kuzey.dx + Math.sin(pa) * doguY.dx, ey = Math.cos(pa) * kuzey.dy + Math.sin(pa) * doguY.dy;
      cisim = { rx: b.buyukEksen / 120 * s * DER, ry: (b.kucukEksen || b.buyukEksen) / 120 * s * DER, aci: Math.atan2(ey, ex) / DER,
        yonBelirsiz: b.konumAcisi == null && !!b.kucukEksen && b.kucukEksen !== b.buyukEksen };
    }
    /* Ufuk alana giriyorsa çizgisi */
    let ufuk = null;
    if (Math.abs(yukseklik(c)) < GORUNUM_ALANI / 2) {
      const az0 = Math.atan2(-c[1], c[0]) / DER;
      ufuk = [];
      for (let k = -5; k <= 5; k += 0.5) ufuk.push(ekranH([Math.cos((az0 + k) * DER), -Math.sin((az0 + k) * DER), 0]));
    }
    return { W, H, x: cx, y: cy, R, olcek: s * DER, gorus: GORUNUM_ALANI, alt: yukseklik(c), yildizlar: gorunen, cisim, kuzey, ufuk, enParlak: gorunen[0] || null };
  }

  /* ---- Tarif metni (Türkçe, 1–3 kısa cümle). Yıldız adı ve takımyıldızı yalnız veri dosyalarından. ---- */
  const sayi = (x, b) => (kok.Urania ? kok.Urania.sayi(x, b) : x.toFixed(b).replace('.', ','));
  const derece = x => (kok.Urania ? kok.Urania.derece(x) : Math.round(x) + '°');
  const kadirB = x => (kok.Urania ? kok.Urania.kadir(x) : sayi(x, 1));
  /* "şu an" yalnız harita gerçekten şimdiyi gösteriyorsa; listeden en iyi saatle açılınca "23:19'da" */
  let anIfadesi = 'şu an';
  function konumMetni(alt, az) { return alt < 0 ? anIfadesi + ' ufkun altında' : anIfadesi + ' ' + PUSULA_DA[G.yon(az)] + ', ' + derece(alt) + ' yükseklikte'; }

  function tarif(h, hedef) {
    const b = h.baslangic;
    const nerede = (b.enParlak ? b.tyAd + ' takımyıldızının en parlak yıldızı' : b.tyAd + ' takımyıldızında') + ', ' + kadirB(b.kadir) + ' kadir; ' + konumMetni(b.alt, b.az);
    const c1 = b.ad ? 'Önce çıplak gözle ' + b.ad + ' yıldızını bul (' + nerede + ').'
      : 'Önce çıplak gözle haritada «başlangıç» yazan yıldızı bul (' + nerede + ').';
    const k = hedef.kisa;
    const uzak = 'yaklaşık ' + sayi(h.alanSayisi, 1) + ' dürbün alanı (' + derece(h.ayrim) + ')';   // 1 alan = DURBUN_ALANI
    let c2;
    if (h.ayrim <= h.gorus * 0.45) c2 = 'Dürbünü bu yıldıza çevir: ' + k + ' aynı dürbün alanında, yıldızın ' + YONDA[h.yon] + '.';
    else if (h.adim === 1) c2 = 'Dürbünü oradan ' + YON[h.yon] + ' doğru ' + uzak + ' kaydır; ' + k + ' haritadaki halkanın yerinde.';
    else {
      const duraklar = h.yol.filter(n => n.tur === 'durak').length;
      const ara = duraklar === h.adim - 1 ? 'her adımda işaretli ara yıldızı alanın ortasına al'
        : duraklar ? 'işaretli ara yıldızları basamak olarak kullan, her adım en çok bir dürbün alanı'
          : 'her adımda en çok bir dürbün alanı ilerle';
      c2 = 'Dürbünü oradan ' + YON[h.yon] + ' doğru ' + h.adim + ' adımda, toplam ' + uzak + ' kaydır; ' + ara + '.';
    }
    return [c1, c2];
  }
  function ozet(h, hedef) {
    const b = h.baslangic;
    return 'Bulma haritası. Başlangıç: ' + (b.ad || 'parlak yıldız') + ', ' + b.tyAd + ' takımyıldızında. Hedef ' + hedef.kisa +
      ' başlangıcın ' + YONDA[h.yon] + ', ' + derece(h.ayrim) + ' uzakta; ' + (h.adim === 1 ? 'tek adım' : h.adim + ' adım') +
      '. Dairede 7×50 dürbünün görüş alanı. Haritanın üstü başucu yönü' + (h.kuzey ? ', kuzey ' + YON[ekranYon(h.kuzey.dx, h.kuzey.dy)] : '') + '.';
  }

  /* Dürbün görünümünün metinleri. sinir: { kadir } ya da { neden } (hesaplanamadı); durum: 'gece' | 'karanlik' */
  function durbunSinirMetni(durum, sinir, d) {
    /* Kümelerin parlak üyeleri (veri/kume_uyeleri.json) 8 kadirden sönük olabilir: M11, M37 … */
    const uye = d && d.yildizlar.some(y => y.uye && y.kadir > SONUK_SINIR) ? ' ve kümenin daha sönük birkaç üyesi' : '';
    if (durum === 'karanlik') return 'Karanlık gökte: ' + sayi(SONUK_SINIR, 0) + ' kadire kadar bütün yıldızlar' + uye + '.';
    if (!Number.isFinite(sinir.kadir)) return 'Bu gecenin sınırı hesaplanamıyor (' + sinir.neden + '); ' + sayi(SONUK_SINIR, 0) + ' kadire kadar bütün yıldızlar' + uye + ' gösteriliyor.';
    return 'Bu gece dürbünle burada görülebilecek en sönük yıldız yaklaşık ' + kadirB(sinir.kadir) + ' kadir' +
      (sinir.kadir > SONUK_SINIR ? '; çizim ' + (uye ? 'küme üyeleri dışında ' : '') + sayi(SONUK_SINIR, 0) + ' kadirde bitiyor, daha sönükleri de görebilirsin.' : '.');
  }
  function durbunSayimMetni(d, veri) {
    if (!d.enParlak) return 'Alanda bu sınırdan parlak yıldız yok.';
    const e = d.enParlak, ad = e.i != null && veri.yildizlar.adlar ? veri.yildizlar.adlar[e.i] : null;
    return 'Alanda ' + d.yildizlar.length + ' yıldız var; en parlağı ' + (ad ? ad + ' (' + kadirB(e.kadir) + ' kadir)' : kadirB(e.kadir) + ' kadirlik bir yıldız') + '.';
  }
  function durbunOzet(d, hedef, veri, durum, sinir) {
    return 'Dürbünden görünüm: ' + hedef.kisa + ' ortada, görüş alanı ' + sayi(d.gorus, 1) + '°. ' + durbunSinirMetni(durum, sinir, d) + ' ' + durbunSayimMetni(d, veri) +
      ' Üst başucu yönü, kuzey ' + YON[ekranYon(d.kuzey.dx, d.kuzey.dy)] + '.';
  }

  const hesap = { DURBUN_ALANI, GORUNUM_ALANI, SONUK_SINIR, sonukCoz, durbunHesapla, durbunOzet, durbunSinirMetni, durbunSayimMetni, aci, yolda, izdusum, boyutDer, baslangicSec, atlamaYolu, hesapla, tarif, ozet, ekranYon };
  if (NODE) { module.exports = hesap; return; }

  /* =================== Tarayıcı: diyalog ve SVG =================== */
  const SVGNS = 'http://www.w3.org/2000/svg';
  let panel = null, acan = null, son = null, veriSoz = null, olcKanvas = null;

  function svgEl(ad, oz, ata) {
    const e = document.createElementNS(SVGNS, ad);
    for (const k in oz) e.setAttribute(k, oz[k]);
    if (ata) ata.appendChild(e);
    return e;
  }
  const yuvar = x => Math.round(x * 10) / 10;
  function metinGenislik(metin, font) {
    olcKanvas = olcKanvas || document.createElement('canvas').getContext('2d');
    olcKanvas.font = font;
    return olcKanvas.measureText(metin).width;
  }

  function panelKur() {
    if (panel) return panel;
    panel = document.createElement('dialog');
    panel.id = 'bulucuPanel';
    panel.className = 'bulucu';
    panel.setAttribute('aria-labelledby', 'bulucuBaslik');
    const bas = document.createElement('div'); bas.className = 'bulucu-bas';
    const h = document.createElement('h2'); h.id = 'bulucuBaslik';
    const kapat = document.createElement('button'); kapat.type = 'button'; kapat.className = 'dugme bulucu-kapat'; kapat.textContent = 'Kapat';
    kapat.addEventListener('click', () => panel.close());
    bas.append(h, kapat);
    const alt = document.createElement('p'); alt.className = 'bulucu-alt'; alt.id = 'bulucuAlt';
    const cizim = document.createElement('div'); cizim.className = 'bulucu-cizim'; cizim.id = 'bulucuCizim';
    const durum = document.createElement('p'); durum.className = 'bulucu-durum'; durum.id = 'bulucuDurum';
    const tarifP = document.createElement('p'); tarifP.className = 'bulucu-tarif'; tarifP.id = 'bulucuTarif';
    const not = document.createElement('p'); not.className = 'bulucu-not'; not.id = 'bulucuNot';
    /* İki görünüm: bulma haritası ("Yol") ve dürbünden görünüm; ikincisinde iki gök durumu */
    const grup = (id, ad, ls) => {
      const g = document.createElement('div'); g.className = 'cip-grup bulucu-secim'; g.id = id;
      g.setAttribute('role', 'group'); g.setAttribute('aria-label', ad);
      ls.forEach(([deger, yazi]) => { const d = document.createElement('button'); d.type = 'button'; d.className = 'dugme'; d.dataset.deger = deger; d.textContent = yazi; g.append(d); });
      return g;
    };
    const gorunumG = grup('bulucuGorunum', 'Görünüm', [['yol', 'Yol'], ['durbun', 'Dürbünden bak']]);
    const gokG = grup('bulucuGok', 'Gök durumu', [['gece', 'Bu gece'], ['karanlik', 'Karanlık gökte']]);
    [[gorunumG, 'gorunum'], [gokG, 'gok']].forEach(([g, alan]) => g.addEventListener('click', e => {
      const d = e.target.closest('button'); if (!d || !son) return;
      son[alan] = d.dataset.deger; doldur();
    }));
    const alan = document.createElement('p'); alan.className = 'bulucu-durum'; alan.id = 'bulucuAlan'; alan.setAttribute('aria-live', 'polite');
    /* v50: Binocular Sky'dan çevrilmiş "Nasıl bulunur" ve "Ne görürsün" (icerik.js; kaynak satırıyla). Üstteki tarif
       Urania'nın kendi hesapladığı yıldız atlama yoludur; ikisi yan yana durur. */
    const ekTarif = document.createElement('div'); ekTarif.className = 'bulucu-ek-tarif'; ekTarif.id = 'bulucuEkTarif';
    panel.append(bas, alt, gorunumG, gokG, cizim, alan, durum, tarifP, ekTarif, not);
    /* Kapanınca odak açan öğeye döner (Esc, Kapat ya da form) */
    panel.addEventListener('close', () => {
      if (panel.open) return;   // kapanıp hemen yeniden açıldı: olay gecikmeli gelir, yeni haritanın durumu silinmesin
      const a = acan; acan = null; son = null;
      if (a && a.isConnected && typeof a.focus === 'function') a.focus();
    });
    document.body.appendChild(panel);
    let zm = null;
    window.addEventListener('resize', () => { clearTimeout(zm); zm = setTimeout(() => { if (panel.open && son) ciz(); }, 120); });
    document.addEventListener('urania:tema', () => { if (panel.open && son) ciz(); });
    return panel;
  }

  function veriYukle() {
    if (!veriSoz) {
      /* Sönük yıldızlar (242 KB) yalnız burada, harita ilk açılınca okunur; okunamazsa harita 6 kadirle çizilir, sonraki açılışta yeniden denenir */
      const sonukOku = fetch('./veri/sonuk_yildizlar.bin').then(r => { if (!r.ok) throw new Error('sonuk_yildizlar.bin (' + r.status + ')'); return r.arrayBuffer(); }).then(sonukCoz);
      const olmazsa = s => s.catch(e => { veriSoz = null; if (kok.Tani) kok.Tani.hataEkle('bulucu: ' + (e && e.message)); return null; });
      veriSoz = Promise.all([kok.Urania.veri('yildizlar'), kok.Urania.veri('takimyildiz'), olmazsa(sonukOku), olmazsa(kok.Urania.veri('hedef_boyut')), olmazsa(kok.Urania.veri('kume_uyeleri'))]).then(([yildizlar, takimyildizlar, sonuk, boyut, kume]) => {
        const v = { yildizlar, takimyildizlar, sonuk, boyut: boyut && boyut.hedefler, uyeler: kume && kume.kumeler };
        v._yv = yildizlar.y.map(s => G.birimVektor(s[0], s[1]));
        return v;
      }).catch(e => { veriSoz = null; throw e; });
    }
    return veriSoz;
  }

  /* Etiket yerleştirme: sekiz aday konum, SVG içinde kalan ve öbür etiket/işaretlerle çakışmayan ilk yer */
  function etiketKoy(kutular, W, H, metin, x, y, ofset, font, boy) {
    const w = metinGenislik(metin, font) + 2, h = boy * 1.15, o = ofset, oc = o * 0.75;
    const adaylar = [[x + o, y - h / 2], [x - o - w, y - h / 2], [x - w / 2, y - o - h], [x - w / 2, y + o],
      [x + oc, y - oc - h], [x - oc - w, y - oc - h], [x + oc, y + oc], [x - oc - w, y + oc]];
    const kes = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    let sec = null;
    for (const [ax, ay] of adaylar) {
      const k = { x: ax, y: ay, w, h };
      if (k.x < 2 || k.y < 2 || k.x + k.w > W - 2 || k.y + k.h > H - 2) continue;
      if (kutular.some(b => kes(k, b))) continue;
      sec = k; break;
    }
    if (!sec) {   // sığmazsa kenara kıstırılır (taşmaz)
      sec = { x: Math.min(Math.max(2, x + o), W - 2 - w), y: Math.min(Math.max(2, y - h / 2), H - 2 - h), w, h };
    }
    kutular.push(sec);
    return { x: sec.x + 1, y: sec.y + h * 0.8 };
  }

  function kuzeyOku(svg, kx, ky, kuzey, zeminsiz) {
    /* Kuzey oku: kuyruk merkezin 11 px gerisinde, uç 9 px önünde; "K" ucun ötesinde */
    const g4 = svgEl('g', { class: 'bulucu-kuzey' }, svg);
    const ux = kuzey.dx, uy = kuzey.dy;
    if (!zeminsiz) svgEl('circle', { cx: kx, cy: ky, r: 25, class: 'bulucu-kuzey-zemin' }, g4);
    svgEl('line', { x1: yuvar(kx - ux * 11), y1: yuvar(ky - uy * 11), x2: yuvar(kx + ux * 4), y2: yuvar(ky + uy * 4) }, g4);
    const ox = kx + ux * 9, oy = ky + uy * 9;
    svgEl('polygon', { points: [[ox, oy], [ox - ux * 7 - uy * 4, oy - uy * 7 + ux * 4], [ox - ux * 7 + uy * 4, oy - uy * 7 - ux * 4]].map(q => yuvar(q[0]) + ',' + yuvar(q[1])).join(' ') }, g4);
    const tk = svgEl('text', { x: yuvar(kx + ux * 17), y: yuvar(ky + uy * 17 + 4.5), 'text-anchor': 'middle', class: 'bulucu-kuzey-et' }, g4);
    tk.textContent = 'K';
  }
  /* Çok sayıda sönük yıldız tek tek daire yerine sınıf başına tek yol: DOM küçük kalır */
  const noktaYolu = ls => ls.map(y => { const q = Math.round(y.r * 100) / 100; return 'M' + yuvar(y.x - q) + ',' + yuvar(y.y) + 'a' + q + ',' + q + ' 0 1,0 ' + 2 * q + ',0a' + q + ',' + q + ' 0 1,0 ' + (-2 * q) + ',0'; }).join('');

  /* O anki dürbün sınırı: var olan görünürlük modeli (gorunurluk.js), hedefin yönünde. ortam: gozlem.js ortamKur.
     degerlendir'de 0 kadirlik nokta kaynağın sınıra uzaklığı = görülebilen en sönük kadir (sönümleme ve kişisel ayar içinde). */
  function geceSiniri() {
    const { hedef, zaman, gzl, ortam } = son, Gor = kok.Gorunurluk;
    if (!Gor || !ortam) return { neden: 'görünürlük modeli yüklü değil' };
    const a = G.sabitAltAz(hedef.ra, hedef.dec, zaman, gzl);
    if (a.alt <= 0) return { neden: hedef.kisa + ' ufkun altında' };
    const gunes = G.cisimAltAz('Sun', zaman, gzl).alt;
    if (gunes > -18) return { neden: gunes > 0 ? 'Güneş ufkun üstünde' : 'gök tam karanlık değil, model alacakaranlığı hesaba katmıyor' };
    const o = ortam(zaman, a.alt, a.az);
    const s = o && Gor.degerlendir({ kadir: 0, nokta: true }, o);
    return s && Number.isFinite(s.fark) ? { kadir: s.fark } : { neden: (s && s.neden) || 'gök parlaklığı bilinmiyor' };
  }

  function durbunCiz() {
    const { hedef, zaman, gzl, veri, gok } = son;
    const kap = panel.querySelector('#bulucuCizim');
    const W = Math.max(240, Math.floor(kap.clientWidth || 320)), H = W;
    const sinir = gok === 'gece' ? geceSiniri() : {};
    const d = durbunHesapla(veri, hedef, zaman, gzl, W, H, sinir.kadir);
    kap.textContent = '';
    const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', class: 'bulucu-svg durbun-svg',
      'data-olcek': d.olcek.toFixed(4), 'data-gorus': d.gorus, 'data-sinir': Number.isFinite(sinir.kadir) ? sinir.kadir.toFixed(3) : '', 'data-sayi': d.yildizlar.length });
    svg.setAttribute('aria-label', durbunOzet(d, hedef, veri, gok, sinir));
    kap.appendChild(svg);
    const defs = svgEl('defs', {}, svg);
    svgEl('circle', { cx: d.x, cy: d.y, r: yuvar(d.R) }, svgEl('clipPath', { id: 'durbunKirp' }, defs));
    const gr = svgEl('radialGradient', { id: 'durbunCisim' }, defs);
    [[0, 0.42], [0.45, 0.2], [1, 0.05]].forEach(([k, o]) => svgEl('stop', { offset: k, 'stop-opacity': o, class: 'durbun-cisim-renk' }, gr));
    svgEl('rect', { x: 0, y: 0, width: W, height: H, class: 'durbun-dis' }, svg);
    svgEl('circle', { cx: d.x, cy: d.y, r: yuvar(d.R), class: 'durbun-gok' }, svg);
    const g = svgEl('g', { 'clip-path': 'url(#durbunKirp)' }, svg);
    if (d.cisim) svgEl('ellipse', { cx: d.x, cy: d.y, rx: yuvar(d.cisim.rx), ry: yuvar(d.cisim.ry), transform: 'rotate(' + yuvar(d.cisim.aci) + ' ' + d.x + ' ' + d.y + ')', fill: 'url(#durbunCisim)', class: 'durbun-cisim' }, g);
    const kirmizi = document.documentElement.classList.contains('kirmizi'), renk = kok.Harita && kok.Harita.bvRenk;
    d.yildizlar.slice().reverse().forEach(y => {   // parlaklar üstte
      const c = svgEl('circle', { cx: yuvar(y.x), cy: yuvar(y.y), r: Math.round(y.r * 100) / 100, class: 'bulucu-yildiz' + (y.alt < 0 ? ' altta' : ''), 'data-kadir': y.kadir.toFixed(2) }, g);
      if (y.uye) c.dataset.uye = '1';
      if (y.alt >= 0 && y.kadir > 6) c.setAttribute('fill-opacity', Math.max(0.5, 1 - (y.kadir - 6) * 0.22).toFixed(2));
      const rk = !kirmizi && renk && renk(y.bv); if (rk) c.style.fill = rk;
    });
    if (d.ufuk) svgEl('polyline', { points: d.ufuk.map(n => yuvar(n.x) + ',' + yuvar(n.y)).join(' '), class: 'bulucu-ufuk' }, g);
    svgEl('circle', { cx: d.x, cy: d.y, r: yuvar(d.R), class: 'durbun-kenar' }, svg);
    const t0 = svgEl('text', { x: 7, y: 17, class: 'bulucu-kose' }, svg); t0.textContent = '↑ başucu';
    const t1 = svgEl('text', { x: 7, y: H - 8, class: 'bulucu-kose' }, svg); t1.textContent = hedef.kisa + ' ortada';
    const t2 = svgEl('text', { x: W - 7, y: H - 8, 'text-anchor': 'end', class: 'bulucu-kose' }, svg); t2.textContent = sayi(d.gorus, 1) + '°';
    kuzeyOku(svg, W - 23, 23, d.kuzey, true);   // köşede: 320 px'te de dürbün dairesine binmez
    return { d, sinir };
  }

  function ciz() {
    return son.gorunum === 'durbun' ? durbunCiz() : yolCiz();
  }
  function yolCiz() {
    const { hedef, zaman, gzl, veri } = son;
    const kap = panel.querySelector('#bulucuCizim');
    const W = Math.max(240, Math.floor(kap.clientWidth || 320));
    const H = W;
    const h = hesapla(veri, hedef, zaman, gzl, W, H);
    kap.textContent = '';
    if (!h) { kap.textContent = 'Bu hedef için uygun başlangıç yıldızı bulunamadı.'; return null; }
    const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', class: 'bulucu-svg',
      'data-olcek': h.olcek.toFixed(4), 'data-gorus': h.gorus, 'data-alan': h.alan.toFixed(2) });
    svg.setAttribute('aria-label', ozet(h, hedef));
    kap.appendChild(svg);
    svgEl('rect', { x: 0, y: 0, width: W, height: H, class: 'bulucu-zemin' }, svg);
    const kutular = [];

    /* Ufkun altı ve ufuk çizgisi */
    if (h.ufuk) {
      /* Ufkun altı taralı (zeminden açık bir dolgu "yer"i gökten parlak gösteriyordu) */
      const desen = svgEl('pattern', { id: 'bulucuYerDesen', patternUnits: 'userSpaceOnUse', width: 7, height: 7 }, svgEl('defs', {}, svg));
      svgEl('path', { d: 'M-1,8 L8,-1 M-1,1 L1,-1 M6,8 L8,6', class: 'bulucu-yer-cizgi' }, desen);
      const p = h.ufuk.map(n => yuvar(n.x) + ',' + yuvar(n.y));
      const sol = h.ufuk[0], sag = h.ufuk[h.ufuk.length - 1];
      svgEl('path', { d: 'M' + p.join(' L') + ' L' + yuvar(sag.x) + ',' + (2 * H) + ' L' + yuvar(sol.x) + ',' + (2 * H) + ' Z', class: 'bulucu-yer' }, svg);
      svgEl('polyline', { points: p.join(' '), class: 'bulucu-ufuk' }, svg);
    }
    /* Takımyıldız çizgileri */
    const g1 = svgEl('g', { class: 'bulucu-ty' }, svg);
    h.cizgiler.forEach(l => svgEl('line', { x1: yuvar(l[0]), y1: yuvar(l[1]), x2: yuvar(l[2]), y2: yuvar(l[3]) }, g1));
    /* Dürbün görüş alanı */
    svgEl('circle', { cx: yuvar(h.daire.x), cy: yuvar(h.daire.y), r: yuvar(h.daire.r), class: 'bulucu-alan' }, svg);
    /* Sönük yıldızlar (altta), sonra 6 kadire kadar olanlar */
    const g0 = svgEl('g', { class: 'bulucu-sonuklar', 'data-sinir': h.sonukSinir, 'data-sayi': h.sonuk.length }, svg);
    [[-9, 6.5, 's1'], [6.5, 7, 's2'], [7, 7.5, 's3'], [7.5, 99, 's4']].forEach(([a, b, ad]) => [false, true].forEach(altta => {
      const ls = h.sonuk.filter(y => y.kadir > a && y.kadir <= b && (y.alt < 0) === altta);
      if (ls.length) svgEl('path', { d: noktaYolu(ls), class: 'bulucu-sonuk ' + ad + (altta ? ' altta' : '') }, g0);
    }));
    const g2 = svgEl('g', { class: 'bulucu-yildizlar' }, svg);
    h.yildizlar.forEach(y => svgEl('circle', { cx: yuvar(y.x), cy: yuvar(y.y), r: yuvar(y.r), class: y.alt < 0 ? 'bulucu-yildiz altta' : 'bulucu-yildiz' }, g2));

    /* Atlama yolu: her adım ayrı ok, uçlar yıldız noktasından ve hedef halkasından açıkta */
    const g3 = svgEl('g', { class: 'bulucu-yol' }, svg);
    const pay = n => (n.tur === 'hedef' ? h.hedef.rPx + 3 : n.tur === 'baslangic' ? h.baslangic.r + 5 : n.tur === 'durak' ? 7 : 3);
    for (let k = 1; k < h.yol.length; k++) {
      const a = h.yol[k - 1], b = h.yol[k];
      const L = Math.hypot(b.x - a.x, b.y - a.y);
      const ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
      const p0 = pay(a), p1 = pay(b);
      if (L <= p0 + p1 + 6) continue;
      const x0 = a.x + ux * p0, y0 = a.y + uy * p0, x1 = b.x - ux * p1, y1 = b.y - uy * p1;
      svgEl('line', { x1: yuvar(x0), y1: yuvar(y0), x2: yuvar(x1 - ux * 4), y2: yuvar(y1 - uy * 4), class: 'bulucu-adim' }, g3);
      const o = 7, e = 4;
      svgEl('polygon', { points: [[x1, y1], [x1 - ux * o - uy * e, y1 - uy * o + ux * e], [x1 - ux * o + uy * e, y1 - uy * o - ux * e]].map(q => yuvar(q[0]) + ',' + yuvar(q[1])).join(' '), class: 'bulucu-ok' }, g3);
      kutular.push({ x: Math.min(x0, x1) - 1, y: Math.min(y0, y1) - 1, w: Math.abs(x1 - x0) + 2, h: Math.abs(y1 - y0) + 2, cizgi: true });
    }
    h.yol.forEach(n => {
      if (n.tur === 'durak') svgEl('circle', { cx: yuvar(n.x), cy: yuvar(n.y), r: 6, class: 'bulucu-durak' }, g3);
      else if (n.tur === 'ara') svgEl('circle', { cx: yuvar(n.x), cy: yuvar(n.y), r: 2.5, class: 'bulucu-ara' }, g3);
    });
    /* Başlangıç yıldızı halkası ve hedef halkası (gök levhasıyla aynı: --hedef renginde ince halka) */
    const b = h.baslangic;
    svgEl('circle', { cx: yuvar(b.x), cy: yuvar(b.y), r: yuvar(b.r + 4), class: 'bulucu-baslangic' }, svg);
    svgEl('circle', { cx: yuvar(h.hedef.x), cy: yuvar(h.hedef.y), r: yuvar(h.hedef.rPx), class: 'bulucu-hedef', 'data-rol': 'hedef' }, svg);
    kutular.push({ x: b.x - b.r - 5, y: b.y - b.r - 5, w: 2 * b.r + 10, h: 2 * b.r + 10 });
    kutular.push({ x: h.hedef.x - h.hedef.rPx - 1, y: h.hedef.y - h.hedef.rPx - 1, w: 2 * h.hedef.rPx + 2, h: 2 * h.hedef.rPx + 2 });

    /* Köşe işaretleri önce yer ayırır: sol üstte başucu, sağ üstte kuzey oku */
    const kucukFont = '500 12px Plex, system-ui, sans-serif';
    const basucu = '↑ başucu';
    const bw = metinGenislik(basucu, kucukFont) + 2;
    kutular.push({ x: 6, y: 5, w: bw, h: 16 });
    const t0 = svgEl('text', { x: 7, y: 17, class: 'bulucu-kose' }, svg); t0.textContent = basucu;
    if (h.kuzey) {
      const kx = W - 30, ky = 30;
      kuzeyOku(svg, kx, ky, h.kuzey);
      kutular.push({ x: kx - 26, y: ky - 26, w: 52, h: 52 });
    }
    if (h.ufuk) {
      /* "ufuk" yazısı çizginin hemen altında, görünen bölümün ortasına en yakın noktada */
      const ic = h.ufuk.filter(n => n.x > 30 && n.x < W - 60 && n.y > 20 && n.y < H - 8);
      if (ic.length) {
        const n = ic.reduce((a, q) => (Math.abs(q.x - W * 0.3) < Math.abs(a.x - W * 0.3) ? q : a));
        const ufukGen = metinGenislik('ufuk', kucukFont) + 2;
        if (!kutular.some(k => !k.cizgi && n.x < k.x + k.w && n.x + ufukGen > k.x && n.y + 2 < k.y + k.h && n.y + 18 > k.y)) {
          const tu = svgEl('text', { x: yuvar(n.x), y: yuvar(Math.min(H - 4, n.y + 14)), class: 'bulucu-kose' }, svg); tu.textContent = 'ufuk';
          kutular.push({ x: n.x, y: n.y + 2, w: ufukGen, h: 16 });
        }
      }
    }
    /* Etiketler: önce hedef, sonra başlangıç yıldızı */
    const buyukFont = '600 14px Plex, system-ui, sans-serif';
    const eh = etiketKoy(kutular, W, H, hedef.kisa, h.hedef.x, h.hedef.y, h.hedef.rPx + 4, buyukFont, 14);
    const th = svgEl('text', { x: yuvar(eh.x), y: yuvar(eh.y), class: 'bulucu-et bulucu-hedef-et', 'data-rol': 'hedef-et' }, svg); th.textContent = hedef.kisa;
    const bAd = b.ad || 'başlangıç';
    const eb = etiketKoy(kutular, W, H, bAd, b.x, b.y, b.r + 7, buyukFont, 14);
    const tb = svgEl('text', { x: yuvar(eb.x), y: yuvar(eb.y), class: 'bulucu-et', 'data-rol': 'baslangic', 'data-yildiz': b.i }, svg); tb.textContent = bAd;
    return h;
  }

  function doldur() {
    const { hedef, zaman } = son;
    const U = kok.Urania;
    panel.querySelector('#bulucuBaslik').textContent = (son.gorunum === 'durbun' ? 'Dürbünden bak: ' : 'Bulma haritası: ') + hedef.kisa;
    panel.querySelector('#bulucuAlt').textContent = [hedef.ad !== hedef.kisa ? hedef.ad : null, hedef.turAd, hedef.kadir != null ? kadirB(hedef.kadir) + ' kadir' : null,
      U && U.gun ? U.gun(zaman) + ' ' + U.saat(zaman) : null].filter(Boolean).join(' · ');
    const durbun = son.gorunum === 'durbun';
    panel.querySelectorAll('#bulucuGorunum button').forEach(d => d.setAttribute('aria-pressed', String(d.dataset.deger === son.gorunum)));
    panel.querySelectorAll('#bulucuGok button').forEach(d => d.setAttribute('aria-pressed', String(d.dataset.deger === son.gok)));
    panel.querySelector('#bulucuGok').hidden = !durbun;
    const c = ciz(), h = durbun ? null : c;
    const alan = panel.querySelector('#bulucuAlan');
    alan.hidden = !durbun;
    alan.textContent = durbun ? durbunSinirMetni(son.gok, c.sinir, c.d) + ' ' + durbunSayimMetni(c.d, son.veri) : '';
    notYaz(c);
    const durum = panel.querySelector('#bulucuDurum');
    const tarifP = panel.querySelector('#bulucuTarif');
    durum.textContent = ''; tarifP.textContent = '';
    if (!c) return;
    const k = h ? h.hedef : G.sabitAltAz(hedef.ra, hedef.dec, zaman, son.gzl);
    durum.append(document.createTextNode(hedef.kisa + ' ' + konumMetni(k.alt, k.az) + '.'));
    if (k.alt < 20) {
      const u = document.createElement('span'); u.className = 'bulucu-uyari';
      u.textContent = k.alt < 0 ? ' Bu saatte görülemez; yükselince yeniden bak.'
        : ' Ufka yakın (20°’nin altında): pus, binalar ve şehir ışığı bulmayı zorlaştırır; daha yükseğe çıkmasını bekle.';
      durum.append(u);
      durum.classList.add('uyari-var');
    } else durum.classList.remove('uyari-var');
    if (h) tarifP.textContent = tarif(h, hedef).join(' ');
  }
  function notYaz(c) {
    const not = panel.querySelector('#bulucuNot');
    if (son.gorunum === 'durbun') {
      not.textContent = 'Çizim yıldızların yerini gösterir; bulutsu ve galaksiler gözle bu kadar belirgin görünmez. ' +
        (c.d.cisim && c.d.cisim.yonBelirsiz ? 'Silik elipsin boyutu gerçek, yönü temsilî (kaynakta yön yok). ' : '') +
        'Daire: Celestron Cometron 7×50’nin görüş alanı (' + sayi(GORUNUM_ALANI, 1) + '°). Üst başucuna bakar; K oku kuzeyi gösterir.' +
        (son.veri.sonuk ? '' : ' Sönük yıldız dosyası okunamadı: yıldızlar 6 kadire kadar.');
    } else {
      not.textContent = 'Kesikli daire: 7×50 dürbünün görüş alanı (yaklaşık ' + sayi(DURBUN_ALANI, 1) + '°). Haritanın üstü başucuna bakar; K oku kuzeyi gösterir. Yıldızlar ' +
        (c ? sayi(c.sonukSinir, c.sonukSinir % 1 ? 1 : 0) : '6') + ' kadire kadar; 6 kadirden sönükler küçük ve soluk.';
    }
  }
  function ekTarifYaz() {
    if (!panel || !son) return;
    const k = panel.querySelector('#bulucuEkTarif'), I = kok.Icerik;
    k.innerHTML = I && I.hazir() ? I.tarifHtml(son.hedef.id) : '';
  }

  /* hedef: hedefler.json öğesi; secenek: { zaman: Date, gzl: G.gozlemci(...), ortam: (t, alt, az) → gorunurluk.js ortamı }
     (zaman ve gzl verilmezse şimdi ve kayıtlı konum; ortam verilmezse "Bu gece" sınırı hesaplanamaz) */
  function ac(hedef, secenek) {
    const s = secenek || {};
    const zaman = s.zaman instanceof Date ? s.zaman : new Date();
    const U = kok.Urania;
    anIfadesi = U && U.ek && Math.abs(zaman - Date.now()) > 10 * 60e3 ? U.ek(U.saat(zaman), 'de') : 'şu an';
    let gzl = s.gzl;
    if (!gzl) { const k = kok.Urania.konum(); gzl = G.gozlemci(k.enlem, k.boylam, k.yukseklik || 0); }
    panelKur();
    if (!panel.open) acan = document.activeElement;
    panel.querySelector('#bulucuBaslik').textContent = 'Bulma haritası: ' + hedef.kisa;
    panel.querySelector('#bulucuCizim').textContent = 'Yükleniyor…';
    panel.querySelector('#bulucuDurum').textContent = '';
    panel.querySelector('#bulucuTarif').textContent = '';
    panel.querySelector('#bulucuAlan').textContent = '';
    panel.querySelector('#bulucuNot').textContent = '';
    panel.querySelector('#bulucuGok').hidden = true;
    panel.querySelector('#bulucuEkTarif').textContent = '';
    if (!panel.open) { if (panel.showModal) panel.showModal(); else panel.setAttribute('open', ''); }
    return veriYukle().then(veri => {
      if (!panel.open) return null;
      son = { hedef, zaman, gzl, veri, ortam: s.ortam, gorunum: 'yol', gok: 'gece' };
      doldur();
      ekTarifYaz();
      if (kok.Icerik && !kok.Icerik.hazir()) kok.Icerik.yukle().then(() => { if (panel.open && son && son.hedef === hedef) ekTarifYaz(); });
      return son;
    }).catch(e => {
      panel.querySelector('#bulucuCizim').textContent = 'Yıldız verisi yüklenemedi: ' + (e && e.message || e);
      return null;
    });
  }

  kok.Bulucu = { ac, _hesap: hesap };
})(typeof self !== 'undefined' ? self : this);
