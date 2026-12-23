'use strict';
/* Bir deneyden kısa, sessiz, dikey video (MP4, 1080×1920, 30 kare/sn) üretir. Uygulama kodunu değiştirmez; deneyi kendi
   kaydırıcıları ve düğmeleriyle yönetir. Ne gösterileceği senaryo dosyasındadır (araclar/senaryolar/<ad>.json).
   Kullanım:
     node araclar/deney_video.js evreler [--cikti <klasör>] [--ad <dosya adı>]
     node araclar/deney_video.js evreler --onizle 0.5,12,30     yalnız bu saniyelerin kareleri (PNG), video yok
     node araclar/deney_video.js ay_evreleri_v2                 deney yerine video için çizilen sahne (araclar/sahneler/)
   Çıktı depo DIŞINA yazılır (varsayılan: deponun yanındaki urania-videolar): <ad>.mp4, <ad>_seslendirme.txt,
   <ad>_kareler.sha256 (kare kare özet: iki koşuyu karşılaştırmak için). ffmpeg PATH'te ya da FFMPEG ortam değişkeninde olmalı.

   Nasıl çalışır: sayfanın saati (requestAnimationFrame, performance.now, setTimeout, Date) sayfa açılmadan sahtesiyle değiştirilir; sıfırdan
   başlar, yalnız araç ilerletir: her karede 1/30 sn ilerletilir (simulasyon.js dongu bir adımda en çok 0,05 sn ilerler: 33 ms bunun altında). Deneyin kanvası
   `olcek` kat büyük arka tamponla çizdirilir (vektör çizim yeniden yapılır, bulanıklaşmaz); kareye yalnız küçültülerek konur.

   Senaryo alanları (zamanlar saniye):
     deney, kanvas (seçici), kanvasGenislik (CSS px), olcek, kanvasYazisi (false: deneyin kendi küçük yazıları çizilmez), sure
     ayarlar:   [{ sec, noktalar: [[t, değer], …] }]        kaydırıcı; iki nokta arası yumuşak geçiş, aynı t'de iki nokta: sıçrama
     tiklar:    [{ t, sec }]                                  düğme
     paneller:  [{ ad, kaynak: [x, y, en, boy] (kanvasın kesri), noktalar: [[t, X, Y, EN, saydamlık], …] }]   boy orandan gelir
     yazilar:   [{ bas, son, satirlar: [1–2 satır], bekle: { "#olcum": "metin" }, bekleBas, kaynak }]   bekle: yazı ekrandayken (bekleBas verilirse o andan sonra) deneyin ölçümü bu metinle başlamalı
     etiketler: [{ bas, son, yazi, x, y, hiza, kaynak }]     çizimin yanındaki tek satır
     kapanis:   { bas, ad, kaynak }
     seslendirme: [{ bas, son, metin }]
     crf       isteğe bağlı; koyu renk geçişleri için daha yüksek nitelik (küçük sayı, x264 aq-mode=3)
   Deney yerine sahne (video için baştan çizilen görüntü): `deney`, `kanvas`, `olcek`, `ayarlar`, `paneller` yerine
     sahne:    araclar/sahneler/<sahne>.js; window.sahneKur({ s, EN, BOY, dokular }) → ciz(değerler, 2B bağlam, t, t → değerler)
     betikler: [depo içi yol, …]                              sahneden önce yüklenen uygulama dosyaları (yalnız okunur)
     degerler: { ad: [[t, değer], …] }                        noktalar arasında durmadan akan eğri (monoton kübik)
     dokular:  { ad: { url, sha256, en, boy, bicim, zipIci } }         bir kez indirilir (<çıktı>/doku), özeti her koşuda denetlenir, ffmpeg ile açılır
               kucuk: ffmpeg'in açamadığı boyda, sıkıştırılmamış TIFF için: küçültülmüş ham pikselin özeti. Büyük dosya satır satır okunup
               küçültülür; küçüğü de saklanır, özeti tutuyorsa büyüğe yeniden bakılmaz
   Araç şu kuralları denetler, uymayan senaryoda durur: aynı anda en çok iki satır yazı; en az 48 px; üst 220 ve alt 400 px boş;
   her yazı iki kez okunacak süre ekranda; `bekle` koşulları; panel büyütülmüyor. */
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto'), zlib = require('zlib');
const { spawn } = require('child_process'), { pipeline } = require('stream/promises'), { Readable } = require('stream');
const { chromium } = require('@playwright/test');

const KOK = path.join(__dirname, '..');
const EN = 1080, BOY = 1920, FPS = 30, UST = 220, ALT = 400, KENAR = 50;
const YAZI = 60, ETIKET = 48;                       // px
const OKUMA = 15, SOLMA = 0.2;                      // sakin okuyuş: saniyede 15 karakter (varsayım); belirme/solma süresi (sn)
const PORT = Number(process.env.PORT) || 8147;
const bekle = ms => new Promise(r => setTimeout(r, ms));
const okumaSuresi = metin => 2 * metin.length / OKUMA + SOLMA;

function hata(m) { throw new Error('Senaryo: ' + m); }
function denetle(s) {
  if (s.sahne && !/^[\w-]+$/.test(s.sahne)) hata('sahne adı');
  const satir = [];                                  // [bas, son, satır sayısı, ad]
  s.yazilar.forEach(y => {
    if (!y.satirlar.length || y.satirlar.length > 2) hata('yazı en çok iki satır: ' + y.satirlar.join(' / '));
    satir.push([y.bas, y.son, y.satirlar.length, y.satirlar.join(' ')]);
    if (!y.kaynak) hata('kaynaksız yazı: ' + y.satirlar.join(' '));
  });
  s.etiketler.forEach(y => { satir.push([y.bas, y.son, 1, y.yazi]); if (!y.kaynak) hata('kaynaksız etiket: ' + y.yazi); });
  satir.push([s.kapanis.bas, s.sure, 2, s.kapanis.ad + ' ' + s.kapanis.kaynak]);
  satir.forEach(([bas, son, , ad]) => {
    /* bas'ta başlayıp aynı aralıkta biten bütün yazılar art arda ikişer kez okunabilmeli (üst üste binen başlık + etiket dahil) */
    satir.filter(o => o[1] >= son).forEach(o => {
      const hepsi = satir.filter(x => x[0] >= bas && x[1] <= o[1]).map(x => x[3]).join(''), gerek = okumaSuresi(hepsi);
      if (o[1] - bas < gerek - 1e-6) hata(`${bas}–${o[1]}. saniyeler arasındaki yazıları iki kez okumak ${gerek.toFixed(2)} sn ister, ${(o[1] - bas).toFixed(2)} sn var ("${ad}" …)`);
    });
    if (bas < 0 || son > s.sure + 1e-6) hata('süre dışında: ' + ad);
    const ayni = satir.filter(o => o[0] <= bas + 1e-6 && o[1] > bas + 1e-6).reduce((t, o) => t + o[2], 0);
    if (ayni > 2) hata(`${bas}. saniyede ${ayni} satır yazı var`);
  });
}

/* ---- Sayfada, uygulamadan önce çalışır: duran saat. Gerçek zamandan hiçbir şey almaz; yalnız __saat(ms) ilerletir ---- */
function sahteSaat(T0) {
  let simdi = 0, no = 0, kareler = new Map(); const zamanlar = new Map(), GercekDate = Date;
  window.Date = class extends GercekDate { constructor(...a) { if (a.length) super(...a); else super(T0 + simdi); } static now() { return T0 + simdi; } };
  performance.now = () => simdi;
  const kur = (f, ms, a, tekrar) => { const s = Math.max(1, Number(ms) || 0); zamanlar.set(++no, { f, a, t: simdi + s, s: tekrar ? s : 0 }); return no; };
  window.setTimeout = (f, ms, ...a) => kur(f, ms, a, false);
  window.setInterval = (f, ms, ...a) => kur(f, ms, a, true);
  window.clearTimeout = window.clearInterval = id => { zamanlar.delete(id); };
  window.requestAnimationFrame = f => { kareler.set(++no, f); return no; };
  window.cancelAnimationFrame = id => { kareler.delete(id); };
  window.requestIdleCallback = f => kur(() => f({ didTimeout: false, timeRemaining: () => 10 }), 1, [], false);
  window.cancelIdleCallback = window.clearTimeout;
  window.__saat = hedef => {
    for (;;) {
      let id = 0, ilk = null; zamanlar.forEach((z, k) => { if (z.t <= hedef && (!ilk || z.t < ilk.t)) { ilk = z; id = k; } });
      if (!ilk) break;
      simdi = ilk.t; if (ilk.s) ilk.t += ilk.s; else zamanlar.delete(id);
      if (typeof ilk.f === 'function') ilk.f(...ilk.a);
    }
    simdi = hedef;
    const k = kareler; kareler = new Map(); k.forEach(f => f(simdi));
  };
}

/* ---- Sayfada, uygulamadan önce çalışır: deney kanvasının arka tamponunu büyütür ---- */
function kanvasKancasi({ sec, olcek, yazi }) {
  const P = HTMLCanvasElement.prototype, eski = {}, sakli = new WeakMap();
  const bizim = cv => cv.matches(sec);
  ['width', 'height'].forEach(ad => {
    const o = eski[ad] = Object.getOwnPropertyDescriptor(P, ad);
    Object.defineProperty(P, ad, {
      configurable: true, enumerable: true,
      get() { const k = sakli.get(this); return k && ad in k ? k[ad] : o.get.call(this); },
      set(v) {
        if (!bizim(this)) { o.set.call(this, v); return; }
        if (!sakli.has(this)) sakli.set(this, {});
        sakli.get(this)[ad] = v; o.set.call(this, Math.round(v * olcek));
      }
    });
  });
  const C = CanvasRenderingContext2D.prototype, st = C.setTransform, rt = C.resetTransform;
  C.setTransform = function (a, b, c, d, e, f) {
    if (!bizim(this.canvas)) return arguments.length > 1 ? st.call(this, a, b, c, d, e, f) : st.call(this, a);
    const m = typeof a === 'object' && a ? a : { a, b, c, d, e, f };
    return st.call(this, m.a * olcek, m.b * olcek, m.c * olcek, m.d * olcek, m.e * olcek, m.f * olcek);
  };
  C.resetTransform = function () { return bizim(this.canvas) ? st.call(this, olcek, 0, 0, olcek, 0, 0) : rt.call(this); };
  if (!yazi) ['fillText', 'strokeText'].forEach(ad => { const o = C[ad]; C[ad] = function (...a) { if (!bizim(this.canvas)) o.apply(this, a); }; });
}

/* ---- Sayfada: kareyi kuran işlevler ---- */
function kareKur({ s, EN, BOY, UST, ALT, KENAR, YAZI, ETIKET, SOLMA }) {
  const renk = ad => getComputedStyle(document.documentElement).getPropertyValue(ad).trim();
  const R = { gece: renk('--gece'), parsomen: renk('--parsomen'), pirinc: renk('--pirinc'), soluk: renk('--soluk') };
  const cv = document.createElement('canvas'); cv.width = EN; cv.height = BOY;
  const c = cv.getContext('2d', { willReadFrequently: true });
  const kaynakCv = s.kanvas && document.querySelector(s.kanvas);
  const yumusak = x => x * x * (3 - 2 * x);
  function ara(noktalar, t) {                        // [[t, a, b…]] → [a, b…]
    let i = noktalar.length - 1; while (i > 0 && noktalar[i][0] > t) i--;
    const p = noktalar[i], q = noktalar[i + 1];
    if (!q || t <= p[0]) return p.slice(1);
    const k = yumusak((t - p[0]) / (q[0] - p[0]));
    return p.slice(1).map((v, j) => v + (q[j + 1] - v) * k);
  }
  /* Monoton kübik (Fritsch–Carlson): noktalardan geçer, aralarda durmaz, taşmaz */
  function egri(n, t) {
    let i = n.length - 1; while (i > 0 && n[i][0] > t) i--;
    if (i === n.length - 1 || t <= n[0][0]) return n[i][1];
    const eg = j => (n[j + 1][1] - n[j][1]) / (n[j + 1][0] - n[j][0]);
    const m = j => { if (j === 0 || j === n.length - 1) return 0; const a = eg(j - 1), b = eg(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
    const h = n[i + 1][0] - n[i][0], u = (t - n[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * n[i][1] + (u3 - 2 * u2 + u) * h * m(i) + (3 * u2 - 2 * u3) * n[i + 1][1] + (u3 - u2) * h * m(i + 1);
  }
  const degerler = t => { const d = {}; Object.entries(s.degerler).forEach(([ad, n]) => { d[ad] = egri(n, t); }); return d; };
  function sahneCiz(t) { window.__sahne(degerler(t), c, t, degerler); }
  function panelCiz(t) {
    const el = kaynakCv.getBoundingClientRect(), G = Math.round(kaynakCv.width * s.olcek), Y = Math.round(kaynakCv.height * s.olcek);
    if (Math.abs(el.width - s.kanvasGenislik) > 0.5) throw new Error('kanvas genişliği ' + el.width);
    s.paneller.forEach(p => {
      const [px, py, pw, alfa] = ara(p.noktalar, t); if (alfa <= 0.002) return;
      const [kx, ky, kw, kh] = p.kaynak, sw = kw * G, sh = kh * Y, ph = pw * sh / sw;
      if (pw > sw + 0.5) throw new Error(`panel ${p.ad} büyütülüyor (${Math.round(pw)} > ${Math.round(sw)}): olcek artmalı`);
      if (py < UST || py + ph > BOY - ALT + 0.5 || px < 0 || px + pw > EN) throw new Error(`panel ${p.ad} güvenli alanın dışında, t=${t.toFixed(2)}: ${[px, py, pw, ph].map(Math.round)}`);
      c.globalAlpha = alfa; c.drawImage(kaynakCv, kx * G, ky * Y, sw, sh, px, py, pw, ph);
    });
  }
  const saydam = (t, bas, son) => Math.max(0, Math.min(1, bas === 0 ? 1 : (t - bas) / SOLMA + 0.001, son >= s.sure ? 1 : (son - t) / SOLMA));
  function yaz(metin, x, y, yaziTipi, dolgu, hiza, alfa) {
    c.font = yaziTipi; c.textAlign = hiza; c.textBaseline = 'alphabetic'; c.fillStyle = dolgu; c.globalAlpha = alfa;
    const m = c.measureText(metin);
    const sol = x - m.actualBoundingBoxLeft, sag = x + m.actualBoundingBoxRight, ust = y - m.actualBoundingBoxAscent, alt = y + m.actualBoundingBoxDescent;
    if (sol < KENAR || sag > EN - KENAR || ust < UST || alt > BOY - ALT) throw new Error(`yazı güvenli alanın dışında: "${metin}" [${[sol, ust, sag, alt].map(Math.round)}]`);
    c.fillText(metin, x, y); c.globalAlpha = 1;
  }
  const baslik = `600 ${YAZI}px Spectral, serif`, govde = `500 ${ETIKET}px Plex, sans-serif`;
  function ayarla(t) {
    s.ayarlar.forEach(a => {
      const g = document.querySelector(a.sec); if (!g) throw new Error('kontrol yok: ' + a.sec);
      const v = String(+ara(a.noktalar, t)[0].toFixed(4));
      if (g.dataset.videoDeger === v) return;
      g.dataset.videoDeger = v; g.step = 'any'; g.value = v;      // adım: hareket kaydırıcının adımlarıyla sekmesin
      g.dispatchEvent(new Event('input', { bubbles: true })); g.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
  function ciz(t) {
    c.globalAlpha = 1; c.fillStyle = R.gece; c.fillRect(0, 0, EN, BOY);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    (s.sahne ? sahneCiz : panelCiz)(t);
    s.yazilar.forEach(y => {
      if (t < y.bas || t >= y.son) return;
      if (t >= (y.bekleBas || 0)) Object.entries(y.bekle || {}).forEach(([sec, m]) => {
        const g = document.querySelector(sec).textContent; if (!g.toLocaleLowerCase('tr').startsWith(m.toLocaleLowerCase('tr'))) throw new Error(`t=${t.toFixed(2)} "${y.satirlar.join(' ')}" yazarken ${sec} "${g}" (beklenen "${m}")`);
      });
      const n = y.satirlar.length;
      y.satirlar.forEach((m, i) => yaz(m, EN / 2, 350 + (i - (n - 1) / 2) * YAZI * 1.28, baslik, R.parsomen, 'center', saydam(t, y.bas, y.son)));
    });
    s.etiketler.forEach(y => { if (t >= y.bas && t < y.son) yaz(y.yazi, y.x, y.y, govde, R.soluk, y.hiza || 'center', saydam(t, y.bas, y.son)); });
    if (t >= s.kapanis.bas) {
      const a = saydam(t, s.kapanis.bas, s.sure);
      yaz(s.kapanis.ad, EN / 2, 318, `600 ${ETIKET + 4}px Spectral, serif`, R.pirinc, 'center', a);
      yaz(s.kapanis.kaynak, EN / 2, 392, govde, R.soluk, 'center', a);
    }
  }
  window.__video = { ayarla, ciz, png: () => cv.toDataURL('image/png').slice(22) };
}

function sunucuAc() {
  const p = spawn(process.execPath, [path.join(KOK, 'testler/sunucu.js')], { env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' });
  const yokla = () => new Promise(r => http.get(`http://127.0.0.1:${PORT}/index.html`, x => { x.resume(); r(x.statusCode === 200); }).on('error', () => r(false)));
  return (async () => { for (let i = 0; i < 100; i++) { if (await yokla()) return p; await bekle(100); } p.kill(); throw new Error('yerel sunucu açılmadı'); })();
}
function ffmpegAc(dosya, crf) {
  const p = spawn(process.env.FFMPEG || 'ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-', '-an',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', String(crf || 16), ...(crf ? ['-x264-params', 'aq-mode=3'] : []),
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-fflags', '+bitexact', '-flags:v', '+bitexact', '-movflags', '+faststart', dosya], { stdio: ['pipe', 'inherit', 'inherit'] });
  const bitti = new Promise((r, h) => { p.on('error', h); p.on('close', k => (k ? h(new Error('ffmpeg çıkış kodu ' + k)) : r())); });
  bitti.catch(() => {});
  p.stdin.on('error', () => {});                     // asıl hata `bitti`den gelir
  return { yaz: b => (p.stdin.write(b) ? null : Promise.race([new Promise(r => p.stdin.once('drain', r)), bitti])), son: () => { p.stdin.end(); return bitti; }, oldur: () => p.kill() };
}
/* Haritalar depoya girmez: eksikse indirilir, özeti denetlenir, ham piksele açılır (bellekte) */
function zipten(b, ad) {                              // tek dosya; merkez dizininden bulunur (saklı ya da deflate)
  let i = b.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6])), n = b.readUInt16LE(i + 10), p = b.readUInt32LE(i + 16);
  for (; n--; p += 46 + b.readUInt16LE(p + 28) + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32)) {
    if (b.toString('utf8', p + 46, p + 46 + b.readUInt16LE(p + 28)) !== ad) continue;
    const y = b.readUInt32LE(p + 42), bas = y + 30 + b.readUInt16LE(y + 26) + b.readUInt16LE(y + 28), v = b.subarray(bas, bas + b.readUInt32LE(p + 20));
    return b.readUInt16LE(p + 10) === 8 ? zlib.inflateRawSync(v) : v;
  }
  throw new Error('zip içinde yok: ' + ad);
}
/* Sıkıştırılmamış, renk düzlemleri ayrı, 8 bit RGB TIFF → en×boy RGBA; satır satır, alan ortalamasıyla (bütün dosya belleğe alınmaz) */
function tifftenKucult(dosya, en, boy) {
  const f = fs.openSync(dosya, 'r'), oku = (n, yer) => { const b = Buffer.alloc(n); if (fs.readSync(f, b, 0, n, yer) !== n) throw new Error('TIFF kısa: ' + dosya); return b; };
  try {
    const dizin = oku(8, 0).readUInt32LE(4), n = oku(2, dizin).readUInt16LE(0), a = oku(12 * n, dizin + 2), e = {};
    for (let i = 0; i < n; i++) e[a.readUInt16LE(12 * i)] = { tur: a.readUInt16LE(12 * i + 2), n: a.readUInt32LE(12 * i + 4), v: a.readUInt32LE(12 * i + 8) };
    const sayi = t => (e[t].tur === 3 ? e[t].v & 65535 : e[t].v), G = sayi(256), Y = sayi(257);
    if (sayi(259) !== 1 || sayi(277) !== 3 || sayi(284) !== 2 || sayi(278) !== 1 || e[273].tur !== 4 || e[273].n !== 3 * Y) throw new Error('beklenmeyen TIFF biçimi: ' + dosya);
    const yer = oku(12 * Y, e[273].v), cikti = Buffer.alloc(en * boy * 4, 255), satir = new Float64Array(en);
    for (let d = 0; d < 3; d++) {
      let onceki = -1;
      for (let y = 0; y < boy; y++) {
        const ust = y * Y / boy, alt = (y + 1) * Y / boy, top = new Float64Array(en);
        for (let r = Math.floor(ust); r < Math.min(Y, Math.ceil(alt)); r++) {
          if (r !== onceki) {
            const b = oku(G, yer.readUInt32LE(4 * (d * Y + r))); onceki = r;
            for (let x = 0; x < en; x++) { const sol = x * G / en, sag = (x + 1) * G / en; let t = 0; for (let i = Math.floor(sol); i < Math.min(G, Math.ceil(sag)); i++) t += b[i] * (Math.min(i + 1, sag) - Math.max(i, sol)); satir[x] = t / (sag - sol); }
          }
          const pay = Math.min(r + 1, alt) - Math.max(r, ust); for (let x = 0; x < en; x++) top[x] += satir[x] * pay;
        }
        for (let x = 0; x < en; x++) cikti[4 * (y * en + x) + d] = Math.round(top[x] / (alt - ust));
      }
    }
    return cikti;
  } finally { fs.closeSync(f); }
}
async function buyukHarita(dosya, k) {
  const kucuk = `${dosya}_${k.en}x${k.boy}.${k.bicim}`, ozet = async yol => { const h = crypto.createHash('sha256'); for await (const b of fs.createReadStream(yol)) h.update(b); return h.digest('hex'); };
  if (fs.existsSync(kucuk) && await ozet(kucuk) === k.kucuk) return fs.readFileSync(kucuk);
  const o = await ozet(dosya); if (o !== k.sha256) throw new Error(`harita özeti tutmuyor: ${dosya}\n  beklenen ${k.sha256}\n  bulunan  ${o}`);
  const ham = tifftenKucult(dosya, k.en, k.boy), b = crypto.createHash('sha256').update(ham).digest('hex');
  if (b !== k.kucuk) throw new Error(`küçültülmüş haritanın özeti tutmuyor: ${dosya}\n  beklenen ${k.kucuk}\n  bulunan  ${b}`);
  fs.writeFileSync(kucuk, ham); return ham;
}
async function dokuHazirla(klasor, k) {
  const dosya = path.join(klasor, path.basename(new URL(k.url).pathname));
  if (!fs.existsSync(dosya)) {
    console.log('indiriliyor:', k.url);
    const y = await fetch(k.url); if (!y.ok) throw new Error(`harita indirilemedi (${y.status}): ${k.url}`);
    fs.mkdirSync(klasor, { recursive: true }); await pipeline(Readable.fromWeb(y.body), fs.createWriteStream(dosya + '.yarim')); fs.renameSync(dosya + '.yarim', dosya);
  }
  if (k.kucuk) return buyukHarita(dosya, k);
  const veri = fs.readFileSync(dosya), ozet = crypto.createHash('sha256').update(veri).digest('hex');
  if (ozet !== k.sha256) throw new Error(`harita özeti tutmuyor: ${dosya}\n  beklenen ${k.sha256}\n  bulunan  ${ozet}`);
  const girdi = k.zipIci ? path.join(klasor, path.basename(k.zipIci)) : dosya; if (k.zipIci) fs.writeFileSync(girdi, zipten(veri, k.zipIci));
  const p = spawn(process.env.FFMPEG || 'ffmpeg', ['-v', 'error', '-i', girdi, '-s', `${k.en}x${k.boy}`, '-f', 'rawvideo', '-pix_fmt', k.bicim, '-sws_flags', 'area+bitexact+accurate_rnd', '-'], { stdio: ['ignore', 'pipe', 'inherit'] });
  const parca = []; p.stdout.on('data', b => parca.push(b));
  await new Promise((r, h) => { p.on('error', h); p.on('close', c => (c ? h(new Error('harita açılamadı: ' + dosya)) : r())); });
  const ham = Buffer.concat(parca), beklenen = k.en * k.boy * (k.bicim === 'rgba' ? 4 : 2);
  if (ham.length !== beklenen) throw new Error(`harita boyu ${ham.length}, beklenen ${beklenen}: ${dosya}`);
  return ham;
}
async function sahneAc(p, s, klasor) {
  const ham = {}; for (const [ad, k] of Object.entries(s.dokular || {})) ham[ad] = await dokuHazirla(klasor, k);
  /* Sayfa, haritalar ve uygulamanın dosyaları tek kaynaktan (aynı köken) verilir; depo dosyaları yalnız okunur */
  const tur = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
  ham['sahne.html'] = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="stil.css"><body>${(s.betikler || []).map(b => `<script src="${b}"></script>`).join('')}`;
  const sunucu = http.createServer((q, y) => {
    const ad = decodeURIComponent(q.url.slice(1).split('?')[0]), dosya = path.join(KOK, ad);
    const b = ham[ad] || (!path.relative(KOK, dosya).startsWith('..') && fs.existsSync(dosya) && fs.statSync(dosya).isFile() ? fs.readFileSync(dosya) : null);
    y.writeHead(b ? 200 : 404, { 'Content-Type': ad === 'sahne.html' ? 'text/html' : tur[path.extname(ad)] || 'application/octet-stream' }); y.end(b || '');
  });
  await new Promise(r => sunucu.listen(0, '127.0.0.1', r));
  await p.goto(`http://127.0.0.1:${sunucu.address().port}/sahne.html`); await p.addScriptTag({ path: path.join(__dirname, 'sahneler', s.sahne + '.js') });
  const dokular = Object.fromEntries(Object.entries(s.dokular || {}).map(([ad, k]) => [ad, { url: '/' + ad, en: k.en, boy: k.boy }]));
  await p.evaluate(async o => { window.__sahne = await window.sahneKur(o); }, { s, EN, BOY, dokular });
  return sunucu;
}
const saat = t => { const [a, b] = t.toFixed(1).split('.'); return String(Math.floor(a / 60)).padStart(2, '0') + ':' + String(a % 60).padStart(2, '0') + ',' + b; };

async function main() {
  const arg = process.argv.slice(2), sec = ad => { const i = arg.indexOf(ad); return i < 0 ? null : arg[i + 1]; };
  if (!arg[0] || arg[0].startsWith('--')) { console.error('Kullanım: node araclar/deney_video.js <senaryo> [--cikti klasör] [--ad ad] [--onizle sn,sn]'); process.exit(2); }
  const s = JSON.parse(fs.readFileSync(path.join(__dirname, 'senaryolar', arg[0] + '.json'), 'utf8'));
  s.etiketler = s.etiketler || []; s.tiklar = s.tiklar || []; s.ayarlar = s.ayarlar || [];
  denetle(s);
  const cikti = path.resolve(sec('--cikti') || path.join(KOK, '..', 'urania-videolar')), ad = path.join(cikti, sec('--ad') || arg[0]);
  if (!path.relative(KOK, cikti).startsWith('..') && !path.isAbsolute(path.relative(KOK, cikti))) throw new Error('çıktı klasörü depo içinde olamaz: ' + cikti);
  fs.mkdirSync(cikti, { recursive: true });
  const kare = Math.round(s.sure * FPS), onizle = sec('--onizle') && new Set(sec('--onizle').split(',').map(x => Math.min(kare - 1, Math.round(x * FPS))));

  const sunucu = await sunucuAc(); let tarayici, ff, sahneSunucu;
  try {
    tarayici = await chromium.launch({ args: ['--force-color-profile=srgb', ...(process.env.EKRAN_KARTI ? ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] : ['--disable-gpu', '--enable-unsafe-swiftshader'])] });
    const b = await tarayici.newContext({ viewport: { width: EN, height: BOY }, deviceScaleFactor: 1, serviceWorkers: 'block', locale: 'tr-TR', timezoneId: 'Europe/Istanbul', reducedMotion: 'no-preference', colorScheme: 'dark' });
    await b.route(u => u.hostname !== '127.0.0.1', r => r.abort());      // dış ağa istek yok (CelesTrak, hava durumu …)
    const p = await b.newPage(); const hatalar = [];
    p.on('pageerror', e => hatalar.push(String(e)));
    await p.addInitScript(sahteSaat, Date.UTC(2026, 0, 1, 9));
    if (s.sahne) sahneSunucu = await sahneAc(p, s, path.join(cikti, 'doku'));
    else {
      await p.addInitScript(kanvasKancasi, { sec: s.kanvas, olcek: s.olcek, yazi: s.kanvasYazisi !== false });
      await p.goto(`http://127.0.0.1:${PORT}/index.html#deney/${s.deney}`);
      /* Saat dururken yalnız gerçek yükleme beklenir: deneyin zamanı her koşuda aynı yerden başlar */
      for (let i = 0; !(await p.evaluate(k => !!document.querySelector(k), s.kanvas)); i++) { if (i > 150) throw new Error('deney kanvası açılmadı: ' + s.kanvas); await bekle(100); }
      await p.waitForLoadState('networkidle');
      await p.addStyleTag({ content: `*{transition:none!important;animation:none!important} ${s.kanvas}{width:${s.kanvasGenislik}px!important;max-width:none!important}` });
    }
    await p.evaluate(async () => {
      const abc = 'Ay\'ın ığüşöçİĞÜŞÖÇ 5°←→';
      await Promise.all(['600 60px Spectral', '500 48px Plex'].map(f => document.fonts.load(f, abc)));
      await Promise.all([...document.fonts].map(f => f.load()));   // deneyin kanvasında geçen öteki kesimler de
      window.dispatchEvent(new Event('resize'));                    // durağan çizimler yüklenen yazı tipiyle yeniden çizilsin
      ['600 60px Spectral', '500 48px Plex'].forEach(f => { if (!document.fonts.check(f, abc)) throw new Error('yazı tipi yüklenmedi: ' + f); });
    });
    await p.evaluate(kareKur, { s, EN, BOY, UST, ALT, KENAR, YAZI, ETIKET, SOLMA });

    if (!onizle) ff = ffmpegAc(ad + '.mp4', s.crf);
    const ozet = []; let tik = 0;
    const tiklar = s.tiklar.slice().sort((x, y) => x.t - y.t);
    for (let i = 0; i < kare; i++) {
      const t = i / FPS;
      while (tik < tiklar.length && tiklar[tik].t <= t + 1e-9) await p.evaluate(k => document.querySelector(k).click(), tiklar[tik++].sec);
      await p.evaluate(([x, ms]) => { window.__video.ayarla(x); window.__saat(ms); }, [t, (i + 1) * 1000 / FPS]);
      const al = !onizle || onizle.has(i);
      if (hatalar.length) throw new Error('sayfa hatası: ' + hatalar[0]);
      if (!al) continue;
      const png = await p.evaluate(x => { window.__video.ciz(x); return window.__video.png(); }, t);
      const buf = Buffer.from(png, 'base64');
      if (onizle) { fs.writeFileSync(`${ad}_${t.toFixed(2)}.png`, buf); continue; }
      ozet.push(crypto.createHash('sha256').update(buf).digest('hex') + '  ' + String(i).padStart(5, '0'));
      await ff.yaz(buf);
      if (i % 150 === 0) console.log(`kare ${i}/${kare}`);
    }
    if (onizle) { console.log('önizleme:', ad + '_*.png'); return; }
    await ff.son(); ff = null;
    fs.writeFileSync(ad + '_kareler.sha256', ozet.join('\n') + '\n');
    fs.writeFileSync(ad + '_seslendirme.txt', s.seslendirme.map(x => `${saat(x.bas)} – ${saat(x.son)}  ${x.metin}`).join('\n') + '\n');
    console.log(`${ad}.mp4 · ${kare} kare · ${s.sure} sn · kare özeti ${crypto.createHash('sha256').update(ozet.join('\n')).digest('hex').slice(0, 16)}`);
  } finally {
    if (ff) ff.oldur();
    if (tarayici) await tarayici.close();
    if (sahneSunucu) sahneSunucu.close();
    sunucu.kill();
  }
}
main().catch(e => { console.error(e.message || e); process.exit(1); });
