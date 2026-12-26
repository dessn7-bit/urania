/* sw.js — hızlı açılış ve çevrimdışı çalışma (v61).
   ASSETS'teki dosyalar ÖNBELLEK ÖNCE: sayfanın sürümünün önbelleğinden hemen verilir, ağ beklenmez. Yeni dosyalar yalnız
   yeni sürümün kurulumuyla gelir. Ötekiler (haber görselleri vb.) ağ önce; videolar kendi önbelleğinde.
   Sürümler karışmasın: yeni sürüm arkada kurulur ve BEKLER; açık sayfa eski sürümün önbelleğiyle çalışmayı sürdürür.
   Kullanıcı "Yenile"ye basınca (uygulama.js 'etkinles' iletisi) ya da bütün sayfalar kapanınca etkinleşir.
   Dosya eklenince ASSETS'e eklenmeli. ASSETS'teki bir dosya değişince: node araclar/surum.js (SURUM ve OZET). */
const SURUM = 'urania-v62';
const ASSETS = [
  './video/ay-evreleri.jpg', './video/ay-evreleri.vtt', './video/mars-geri.jpg', './video/mars-geri.vtt', './video/en-yakin-kis.jpg', './video/en-yakin-kis.vtt',
  './', './index.html', './stil.css', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './lib/astronomy.browser.min.js', './lib/geomag.min.js', './ar.js', './hava.js', './havakart.js', './defter.js', './gorevler.js', './haberler.js', './uydu.js', './lib/satellite.min.js', './tani.js', './ortme.js', './ortme_isci.js', './plan.js', './okunus.js', './ses.js', './kartlar.js', './gorunurluk.js', './degisen.js',
  './gok.js', './uygulama.js', './harita.js', './bulucu.js', './gozlem.js', './deneyler2.js', './simulasyon.js', './cizim.js', './cizim_gokyuzu.js', './cizim_gunes_sistemi.js', './cizim_yildizlar.js', './cizim_gezegen_yasam.js', './cizim_evren.js', './cizim_v3.js', './cizim_v4a.js', './cizim_v4b.js', './cizim_v4c.js', './cizim_v5a.js', './cizim_v5b.js', './cizim_v5c.js', './cizim_v5d.js', './cizim_v6.js', './cizim_v7.js', './sozluk.js', './dersler.js', './hesap.js', './baslat.js', './tema.js',
  './deney/mevsim.js', './deney/analemma.js', './deney/eratosthenes.js', './deney/paralaks.js', './deney/durbun.js', './deney/astrofoto.js', './deney/roket.js', './deney/hohmann.js', './deney/yasanabilir.js', './deney/ortme.js', './deney/gezegenyolu.js',
  './veri/deney/mevsim.json', './veri/deney/analemma.json', './veri/deney/eratosthenes.json', './veri/deney/paralaks.json', './veri/deney/durbun.json', './veri/deney/astrofoto.json', './veri/deney/roket.json', './veri/deney/hohmann.json', './veri/deney/yasanabilir.json', './veri/deney/ortme.json', './veri/deney/gezegenyolu.json',
  './veri/yildizlar.json', './veri/takimyildiz.json', './veri/hedefler.json', './veri/meteor.json',
  './veri/fizik.json', './veri/dersler.json', './veri/sozluk.json', './veri/ortme_yildiz.json', './veri/algol.json', './veri/deney_rehber.json', './veri/deney_veri.json', './veri/sinavlar.json', './veri/gorevler.json', './veri/haberler.json',
  './veri/hedef_boyut.json', './veri/sonuk_yildizlar.bin', './veri/durbun_degisenleri.json', './veri/gok_parlakligi.json', './veri/gok_parlakligi.u8.gz', './veri/kume_uyeleri.json', './veri/profil_m31.json',
  './ay.js', './apophis.js', './icerik.js', './video.js', './veri/videolar.json', './veri/mitler.json', './veri/turkce_gok_adlari.json', './veri/hedef_tarifleri.json', './veri/yildiz_bilgi.json', './veri/ay_yapilari.json', './veri/apophis2029.json', './img/ay/lroc_color_2k.jpg',
  './font/spectral-latin-400-normal.woff2', './font/spectral-latin-ext-400-normal.woff2',
  './font/spectral-latin-400-italic.woff2', './font/spectral-latin-ext-400-italic.woff2',
  './font/spectral-latin-600-normal.woff2', './font/spectral-latin-ext-600-normal.woff2',
  './font/ibm-plex-sans-latin-400-normal.woff2', './font/ibm-plex-sans-latin-ext-400-normal.woff2',
  './font/ibm-plex-sans-latin-500-normal.woff2', './font/ibm-plex-sans-latin-ext-500-normal.woff2',
  './font/ibm-plex-sans-latin-600-normal.woff2', './font/ibm-plex-sans-latin-ext-600-normal.woff2'
];

/* Değişmeyen dosyalar yeni sürüme eski önbellekten taşınır, yeniden inmez. OZET: ASSETS dosyalarının içerik özeti (SHA-256'nın
   ilk 16 hanesi), ASSETS sırasıyla; araclar/surum.js yazar, testler/acilis.spec.js dosyalarla karşılaştırır. Eski kopya ancak
   özeti buradakiyle aynıysa taşınır. (ETag işe yaramaz: GitHub Pages her yayında bütün dosyaların ETag'ini değiştirir.)
   '-': taşınmaz, hep iner (haberler.json: haftalık haber işi yalnız SURUM'u artırır). */
const OZET = `
  4b56b5dca2b80ec4 508e95398bf45d56 349c257402dfdd1b 6ed0bff93c5b82bb 1ff5da1182f69cb8 537ba2ec22a4e9c3 ef1d3ea989cc198b
  ef1d3ea989cc198b 9fffc0ec930a0ab6 718403ed721c8788 2df6bd21c0492455 e63df54cfd8c954f 7a8c58fae957af27 f41139a87941ea01
  4d039a77df596689 b39a706780870f5a 87c6b7bb3bf2b3f6 2700804cc7aed80b 8b0cb42d6da4e7d4 864cdcb0e6d1e72b 00cb907722b3f51e
  1f71d8a03b305e0a 14488fc910920924 25b649b33d97e294 0d7724a99672ada4 debebf442e8e771f 829b8caf0c8939b0 2aeec4bc0f24e30d
  d232c6e2b99f06f6 39226a3854ba785e cade74f93df66289 1408145d4d00357d ee5bfb9b2c309a54 cdd72ef0ebdf6d35 c88e27b2310945de
  761e9491b35275a4 8545fd3ca486880e 23c0eeb10879a182 bc2b20b8d4bdebfc 14117b625b53e115 49c0b23fa641a7cd 29c48a91f0997beb
  d788417c87672d66 1e676ada760733b2 9999226db1e5e818 3cdc0a7f4febd760 a939373a81a943cf ba1cecd9e403cbe6 6527883bf89cb30d
  9705d452efbd1882 f7244843377e136f 8032a224f013b7df 55f224a7e9d2a85b 121b6128c3cc4310 7795c6965686c855 da7c9cd379aa6485
  a2f098e46880daa0 50e7bccf109cb22b 6e7eb6fe4eebf57d ae33f74d8888930e 8ef933fd06f5500f 64f9d5921ab1f5d2 5c2725be0444aeb2
  2b46261cdafdb648 01bb0c6d17f09554 6006e4dc8fa10b2f 0ae4b0360e2c0907 4d1c40fc74cf2063 070bf7d01435bbe5 84f242ff300dd629
  92eecbc4cd867402 d24ea3107b076808 5f204bb681abcb72 b9fc5f8bfb64b4c9 cd9fa15fa075dec3 afcd3eee8c0a3785 3a74386d9c50d00d
  efa6a63d6a2ada73 281519973317f1c5 c2e6db921d82af12 9260149eba34f02b c254d7a388e0769c 53a8327bfe2103d6 f2e85ceb72095b53
  a33d218f2d3abc52 322b597b0628f87e 9f692592381b0744 9d59eea98dd9bb83 40673809d9c10101 0f074051f300f696 c65e602a9e669ef2
  42460b005e2de8ec 2f4026be4a83ad14 85984df225f18773 aa772ac2441f21af - 77ed17a345f82b12 36bf62fc88c1f50b
  bb00206451a4d363 beac0b356fcdde53 40681a4b7a090ee5 641e5cc75e8a6db5 09f8d4edf30c7d8e 721e3e544610d67e bfbd0f94714bae09
  935ab994b5459afa e02819ceefdaf6f3 7c44e422a85bf8d3 d4c874126721f23d 39790883f6e451c4 ca88fe2949f0953f a365a4031ffcb38b
  cebee90d4029f5f3 0747a914d255a5bd c66db6b0b4159b05 cf8daee3b83c1e66 fc4b2566ccd9714a db397149a9f73fd6 f554218b51a0eadc
  33faca8b5795a0de dea6bd9ca650814a 3b646991d30055a9 c93d2a12aaa280f6 0717336fb31fcdcd 2846035d85100f84 8960851d691c054e
  b25dfd4f979e442a
`.match(/-|[0-9a-f]{16}/g) || [];

/* Sürüm önbellekleri: haber görselleri, videolar ve son uydu görüntüsü (havakart.js) dışındaki 'urania-…' önbellekleri */
const surumMu = k => k.indexOf('urania-') === 0 && ![GORSEL, VIDEO, UYDU].includes(k);
const ETKIN = './__etkin', SEKMELER = './__sekmeler';   // sürüm önbelleğindeki iki not: "bu sürüm etkinleşti", "bu sürümde kalan sayfalar"
const eskiSurumler = () => caches.keys().then(ks => ks.filter(k => surumMu(k) && k !== SURUM));
const bekle = ms => new Promise(coz => setTimeout(coz, ms));

function ozetle(r) {
  return r.arrayBuffer().then(b => crypto.subtle.digest('SHA-256', b)).then(h => [...new Uint8Array(h, 0, 8)].map(x => x.toString(16).padStart(2, '0')).join(''));
}
/* Dosyanın değişmemiş eski kopyası; yoksa null */
function tasinan(u, ozet, eskiler) {
  if (!ozet || ozet === '-') return Promise.resolve(null);
  return eskiler.reduce((soz, ad) => soz.then(r => r || caches.match(u, { cacheName: ad }).then(k => (k ? ozetle(k.clone()).then(o => (o === ozet ? k : null)) : null))), Promise.resolve(null)).catch(() => null);
}
async function kur() {
  const eskiler = await eskiSurumler();
  const guncelleme = !!self.registration.active;
  /* Güncelleme açılışla yarışmasın: önce biraz beklenir, sonra dosyalar dörder dörder ve düşük öncelikle alınır */
  if (guncelleme) await bekle(4000);
  /* Aynı adla kullanımda olan önbellek ezilmez (SURUM artırılmamış; araclar/surum.js artırır) */
  if (guncelleme && await caches.match(ETKIN, { cacheName: SURUM })) throw new Error(SURUM + ' zaten kullanımda');
  await caches.delete(SURUM);   // yarım kalmış önceki kurulum
  const c = await caches.open(SURUM), sira = ASSETS.map((u, i) => [u, OZET[i]]);
  const isci = async () => {
    for (let x = sira.shift(); x; x = sira.shift()) {
      let r = await tasinan(x[0], x[1], eskiler);
      if (!r) {
        /* cache:'reload': GitHub Pages 10 dk'lık HTTP önbelleği verir; yeni sürüm önbelleğine eski dosyalar girmesin */
        r = await fetch(new Request(x[0], { cache: 'reload', priority: guncelleme ? 'low' : 'auto' }));
        if (!r.ok) throw new Error(x[0] + ' ' + r.status);
        /* Yayın sürerken dağıtım ağı yeni sw.js'in yanında bir dosyanın eskisini verebilir: karışık sürüm kurulmaz, sonra yeniden denenir */
        if (guncelleme && x[1] && x[1] !== '-' && await ozetle(r.clone()) !== x[1]) throw new Error(x[0] + ' bu sürümün dosyası değil');
      }
      await c.put(x[0], r);
    }
  };
  try { await Promise.all([isci(), isci(), isci(), isci()]); }
  catch (h) { sira.length = 0; await caches.delete(SURUM); throw h; }   // yarım sürüm kalmasın; sonraki açılışta yeniden denenir
  /* v60 ve öncesi beklemeyi bilmez (sayfası yalnız işçi değişince haber verir): oradan geçerken eskisi gibi hemen etkinleşir */
  if (guncelleme && !(await Promise.all(eskiler.map(ad => caches.match(ETKIN, { cacheName: ad })))).some(Boolean)) await self.skipWaiting();
}
self.addEventListener('install', e => { e.waitUntil(kur()); });
self.addEventListener('message', e => {
  if (e.data === 'etkinles') e.waitUntil(self.skipWaiting());
  /* Bekleyerek yapılan temizliği sayfa zamanlar (uygulama.js, haberler.js). İşçi kendi beklerse meşgul sayılır, "Yenile" o süre boyunca
     yeni sürüme geçemez (doğrulayıcı bulgusu). */
  if (e.data === 'temizle') e.waitUntil(supur().then(haberBuda).catch(() => { /* sonraki seferde */ }));
});

/* Birden çok sekme açıkken birinde "Yenile"ye basılırsa ötekiler eski sürümde açık kalır; onların sonradan isteyeceği dosyalar
   da kendi sürümlerinden verilmeli. Etkinleşme anında açık olan sayfaların kimlikleri eski önbelleğe yazılır; o sayfalar
   kapanınca eski önbellek silinir. */
let sekmeSoz = null;   // Map: sayfa kimliği → eski sürümün önbellek adı
function sekmeler() {
  if (!sekmeSoz) sekmeSoz = eskiSurumler().then(ks => Promise.all(ks.map(ad => caches.match(SEKMELER, { cacheName: ad }).then(r => (r ? r.json() : [])).then(ids => ids.map(id => [id, ad]))))).then(ls => new Map(ls.flat())).catch(() => new Map());
  return sekmeSoz;
}
const acikSayfalar = () => self.clients.matchAll({ type: 'all' }).then(ls => ls.map(x => x.id));
async function devral() {
  const acik = new Set(await acikSayfalar()), bilinen = await sekmeler();
  for (const ad of await eskiSurumler()) {
    /* Notu olan ya da hiç etkinleşmemiş (yerini daha yenisi alan) sürümlere dokunulmaz: supur() bakar */
    if (await caches.match(SEKMELER, { cacheName: ad }) || !(await caches.match(ETKIN, { cacheName: ad }))) continue;
    const ids = [...acik].filter(id => !bilinen.has(id));
    await (await caches.open(ad)).put(SEKMELER, new Response(JSON.stringify(ids)));
  }
  sekmeSoz = null;
  await (await caches.open(SURUM)).put(ETKIN, new Response(SURUM));
}
/* Sayfası kalmayan eski sürümler silinir. hepsi: etkinleşirken notsuzlar da (v60 ve öncesi, hiç etkinleşmemiş sürümler);
   öbür zamanlarda notsuz önbellek kurulmakta ya da beklemekte olan yeni sürüm olabilir, dokunulmaz. */
async function supur(hepsi) {
  const acik = new Set(await acikSayfalar()), m = await sekmeler();
  const kalan = new Set([...m].filter(([id]) => acik.has(id)).map(x => x[1]));
  for (const ad of await eskiSurumler()) if (!kalan.has(ad) && (hepsi || await caches.match(SEKMELER, { cacheName: ad }))) await caches.delete(ad);
}

/* Haber görselleri (img/haber/*.jpg, ~1,8 MB) ASSETS'te değil: kurulumda hepsi indirilmesin diye görüntülendikçe
   önbelleğe girer. Sürümden BAĞIMSIZ ayrı önbellekte durur, sürüm değişince silinmez (yoksa her güncellemeden sonra
   çevrimdışı Haberler görselsiz kalırdı). Haberden çıkarılan görsel, haber listesine göre bu önbellekten de silinir. */
const GORSEL = 'urania-haber-gorsel', UYDU = 'urania-uydu-son';
const GORSEL_YOL = /\/img\/haber\/[a-z0-9-]+\.jpg$/;
function gorselMi(url) { try { return GORSEL_YOL.test(new URL(url).pathname); } catch (h) { return false; } }
/* Budama iki yerde: (1) ağdan taze veri/haberler.json gelince (tazeHaber); (2) activate'te yeni sürüm önbelleğindeki haberler.json'la
   (kurulumda cache:'reload' ile taze alındı). Liste okunamazsa (bozuk JSON, haberler dizisi yok) hiçbir şey silinmez. */
function gorselBuda(j) {
  if (!j || !Array.isArray(j.haberler)) return Promise.resolve();
  const kalsin = new Set();
  j.haberler.forEach(h => { const d = h && h.gorsel && h.gorsel.dosya; if (typeof d === 'string') kalsin.add(d.replace(/^\.?\//, '')); });
  return caches.open(GORSEL).then(c => c.keys().then(ks => Promise.all(ks.map(r => {
    let yol = '';
    try { yol = new URL(r.url).pathname.replace(/^.*?(img\/haber\/)/, '$1'); } catch (h) { /* geçersiz: sil */ }
    return kalsin.has(yol) ? null : c.delete(r);
  })))).catch(() => { /* önbellek açılamadı: sorun değil */ });
}
/* Bu sürümün saklanan haber listesiyle budama */
const haberBuda = () => caches.match('./veri/haberler.json', { cacheName: SURUM }).then(r => (r ? r.json() : null)).then(gorselBuda).catch(() => { /* liste yok ya da bozuk: budama yok */ });

/* Ders ve deney videoları (video/*.mp4, veri/videolar.json) ASSETS'te değil: ilk oynatmada iner ve sürümden BAĞIMSIZ kendi
   önbelleğinde durur (kapak ve altyazı küçük, onlar ASSETS'te). Dosya adında içerik özeti vardır: aynı ad hep aynı içeriktir,
   önbellekte varsa ağa sorulmaz; değiştirilen video yeni adla gelir, eskisi listeden düştüğü için silinir.
   Oynatıcı parça parça (Range) ister ve 206 bekler; 206 önbelleğe yazılamaz. Bu yüzden dosya bütün olarak indirilip hem
   oynatıcıya 206 diye akıtılır hem saklanır; sonraki parçalar saklanan bütünden kesilir. */
const VIDEO = 'urania-video';
const VIDEO_YOL = /\/video\/[a-z0-9-]+\.[0-9a-f]{8}\.mp4$/;
function videoMu(url) { try { return VIDEO_YOL.test(new URL(url).pathname); } catch (h) { return false; } }
/* gorselBuda ile aynı kural: listede olmayan silinir, liste okunamazsa hiçbir şey silinmez */
function videoBuda(j) {
  if (!j || !Array.isArray(j.videolar)) return Promise.resolve();
  const kalsin = new Set(j.videolar.map(v => v && v.dosya));
  /* Hiç video izlenmediyse boş önbellek açılmaz */
  return caches.has(VIDEO).then(izlendi => (izlendi ? caches.open(VIDEO).then(c => c.keys().then(ks => Promise.all(ks.map(r => (
    kalsin.has(new URL(r.url).pathname.replace(/^.*\/(video\/)/, '$1')) ? null : c.delete(r)))))) : null)).catch(() => { /* önbellek açılamadı: sorun değil */ });
}
/* Bütün yanıttan istenen parça: "bytes=a-b", "bytes=a-", "bytes=-n" → 206; dosyanın dışı → 416; aralık yoksa 200 */
function videoDilim(r, aralik) {
  return r.blob().then(b => {
    const n = b.size, m = /^bytes=(\d*)-(\d*)$/.exec(aralik || '');
    const bas = new Headers({ 'Accept-Ranges': 'bytes', 'Content-Type': r.headers.get('content-type') || 'video/mp4' });
    ['etag', 'last-modified'].forEach(h => { if (r.headers.get(h)) bas.set(h, r.headers.get(h)); });
    if (!m || (!m[1] && !m[2])) { bas.set('Content-Length', n); return new Response(b, { status: 200, headers: bas }); }
    const ilk = m[1] ? Number(m[1]) : Math.max(0, n - Number(m[2])), son = m[1] && m[2] ? Math.min(Number(m[2]), n - 1) : n - 1;
    if (ilk > son) { bas.set('Content-Range', 'bytes */' + n); return new Response(null, { status: 416, headers: bas }); }
    bas.set('Content-Range', 'bytes ' + ilk + '-' + son + '/' + n); bas.set('Content-Length', son - ilk + 1);
    return new Response(b.slice(ilk, son + 1), { status: 206, statusText: 'Partial Content', headers: bas });
  });
}
const videoInen = new Map();   // süren tam indirmeler: adres → söz (aynı video iki kez inmesin)
/* Bütün dosyayı indirir ve saklar. Yarıda kesilen indirme saklanmaz (cache.put reddeder). → { res, yazildi } */
function videoIndir(url) {
  const soz = fetch(url).then(res => {
    const tam = res.status === 200 && /^video\//.test(res.headers.get('content-type') || '');
    const kopya = tam ? res.clone() : null;   // gövde okunmaya başlamadan
    const yazildi = tam ? caches.open(VIDEO).then(c => c.put(url, kopya)).catch(() => { /* kota dolu ya da bağlantı koptu */ }) : Promise.resolve();
    return { res, yazildi };
  });
  videoInen.set(url, soz);
  const cikar = () => { videoInen.delete(url); };
  soz.then(x => x.yazildi).then(cikar, cikar);
  return soz;
}
/* Chrome aynı videoda service worker'ın kurduğu yanıtla olduğu gibi geçirilen ağ yanıtını karıştırmaz (kökeni farklı sayar,
   sarma takılır): ağdan gelen parça da yeniden sarılır */
function videoAgdan(istek) {
  return fetch(istek).then(r => (r.status === 206 ? new Response(r.body, { status: 206, statusText: r.statusText, headers: r.headers }) : r));
}
function videoYanit(e) {
  const url = e.request.url.split(/[?#]/)[0], aralik = e.request.headers.get('range');
  return caches.open(VIDEO).then(c => c.match(url)).catch(() => null).then(k => {
    if (k) return videoDilim(k, aralik);
    /* Doğrudan ağdan: indirme sürerken ileri sarılan parça ve Safari'nin iki baytlık yoklaması (ardından bütünü ister) */
    if (videoInen.has(url) || aralik === 'bytes=0-1') return videoAgdan(e.request);
    const soz = videoIndir(url);
    e.waitUntil(soz.then(x => x.yazildi).catch(() => { /* ağ yok: yanıt aşağıda */ }));
    /* İlk istek bir ara parçaysa parça ağdan gelir, bütünü arkada iner */
    if (aralik && !/^bytes=0-/.test(aralik)) { soz.then(x => x.res.body && x.res.body.cancel()).catch(() => { /* ağ yok */ }); return videoAgdan(e.request); }
    return soz.then(({ res }) => {
      const n = Number(res.headers.get('content-length'));
      if (!aralik || res.status !== 200 || !n) return res;
      const son = aralik.slice(8);
      if (son && Number(son) < n - 1) return videoDilim(res, aralik);
      const bas = new Headers(res.headers);
      bas.set('Accept-Ranges', 'bytes'); bas.set('Content-Range', 'bytes 0-' + (n - 1) + '/' + n);
      return new Response(res.body, { status: 206, statusText: 'Partial Content', headers: bas });
    });
  });
}

self.addEventListener('activate', e => {
  e.waitUntil(
    devral().catch(() => { /* not yazılamadı (kota): eski sayfalar yeni sürümden beslenir */ })
      .then(() => caches.keys()).then(keys => Promise.all(keys.filter(k => k === UYDU).map(k => caches.delete(k))))   // uydu görüntüsü sürüm değişince tutulmaz
      .then(() => (self.registration.installing ? null : supur(true)))
      .then(haberBuda)
      .then(() => caches.open(SURUM).then(c => c.match('./veri/videolar.json')).then(r => (r ? r.json() : null)).then(videoBuda).catch(() => { /* liste yok ya da bozuk: budama yok */ }))
      .then(() => self.clients.claim())
  );
});

const VARLIK = new Set(ASSETS.map(u => new URL(u, self.location).pathname));
const HABERLER = new URL('./veri/haberler.json', self.location).pathname;
const agdan = url => fetch(new Request(url, { cache: 'no-cache', credentials: 'same-origin' }));
/* ASSETS dosyası: isteyen sayfanın sürümünden. Önbellekte eksikse (tarayıcı silmiş olabilir) ağdan gelir ve yerine konur. */
async function varlik(e, yol) {
  const gezinme = e.request.mode === 'navigate', m = await sekmeler();
  if (gezinme) m.delete(e.resultingClientId);   // yeni açılan sayfa hep bu sürümden
  const ad = (!gezinme && m.get(e.clientId)) || SURUM;
  if (ad !== SURUM && e.resultingClientId) m.set(e.resultingClientId, ad);   // eski sayfanın başlattığı işçi (ortme_isci.js) da eski sürümden
  const r = await caches.match(yol, { cacheName: ad });
  if (r) return r;
  const yedek = () => caches.match(yol).then(k => k || (gezinme ? caches.match('./index.html') : null));
  try {
    const n = await agdan(yol);
    if (!n.ok) return (await yedek()) || n;
    const kopya = n.clone();
    e.waitUntil(caches.open(ad).then(c => c.put(yol, kopya)).catch(() => { /* kota dolu: yanıtı etkilemez */ }));
    return n;
  } catch (h) { return (await yedek()) || Response.error(); }
}
/* haberler.js'in "?taze" isteği: yeni haber yeni sürümü beklemeden gelir. Hep ağdan; gelen liste sayfanın sürümüne yazılır. */
async function tazeHaber(e) {
  const r = await agdan(HABERLER);
  if (!r.ok) return r;
  const kopya = r.clone();
  e.waitUntil(kopya.json().then(async j => {
    if (!j || !Array.isArray(j.haberler)) return;   // bozuk liste sağlamın yerine geçmesin
    const c = await caches.open((await sekmeler()).get(e.clientId) || SURUM);
    await c.put(HABERLER, new Response(JSON.stringify(j), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }));
    await gorselBuda(j);
  }).catch(() => { /* bozuk liste ya da kota: eskisi kalır */ }));
  return r;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  let ayni = false;
  try { ayni = new URL(e.request.url).origin === self.location.origin; } catch (h) { /* geçersiz URL: dokunma */ }
  /* Başka kökenler (hava servisleri, EUMETSAT uydu görüntüleri) işçiden geçmez ve önbelleğe girmez: EUMETView görüntüleri
     7 günlük önbellek başlığıyla gelir, ama her görüntü zamanı yeni bir adrestir; eskilerini tutmak yalnız yer kaplar.
     Uygulama son görüntüyü kendisi (havakart.js, urania-uydu-son, katman başına bir tane, 24 saat) tutar. */
  if (!ayni) return;
  if (videoMu(e.request.url)) { e.respondWith(videoYanit(e)); return; }
  const adres = new URL(e.request.url);
  if (adres.pathname === HABERLER && adres.search === '?taze') { e.respondWith(tazeHaber(e)); return; }
  if (VARLIK.has(adres.pathname)) { e.respondWith(varlik(e, adres.pathname)); return; }
  /* Önbelleğe yazma bitene kadar işçi durdurulmasın; yanıt zaten verildiyse (3 sn yedeği) waitUntil hata atabilir */
  const uzat = p => { try { e.waitUntil(p); } catch (h) { /* olay bitti: yazma yine sürer */ } };
  const onbellek = () => caches.match(e.request, { ignoreSearch: true }).then(r => {
    if (r) return r;
    /* index.html yedeği yalnız sayfa gezinmesi için; JSON isteğine HTML dönmesin */
    if (e.request.mode === 'navigate') return caches.match('./index.html');
    return Response.error();
  });
  /* Ağ önce, ama en çok 3 sn: karanlık bir yerde zayıf çekimde önbelleğe hızla düş.
     no-cache: tarayıcının HTTP önbelleği yerine sunucuya sorulur (ETag ile değişmediyse 304, ucuz).
     Sunucu hata dönerse (404/5xx) önbellekteki sağlam kopya kullanılır. */
  let istek = e.request;
  try { istek = e.request.mode === 'navigate' ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : new Request(e.request, { cache: 'no-cache' }); } catch (h) { /* kurulamazsa olduğu gibi */ }
  const ag = fetch(istek).then(res => {
    if (res.ok) {
      const kopya = res.clone();
      const gorsel = gorselMi(e.request.url);
      /* Görsel sürümsüz önbelleğe; ötekiler sürüm önbelleğine. Arama dizesi atılır (aynı görsel iki kez girmesin). */
      const yaz = caches.open(gorsel ? GORSEL : SURUM).then(c => c.put(gorsel ? e.request.url.split(/[?#]/)[0] : e.request, kopya)).catch(() => { /* kota dolu: yanıtı etkilemez */ });
      uzat(yaz);
      return res;
    }
    return onbellek().then(r => (r && r.type !== 'error' ? r : res));
  });
  e.respondWith(new Promise(coz => {
    let bitti = false;
    const sure = setTimeout(() => {
      onbellek().then(r => { if (!bitti && r && r.type !== 'error') { bitti = true; coz(r); } });
    }, 3000);
    ag.then(r => { if (!bitti) { bitti = true; clearTimeout(sure); coz(r); } })
      .catch(() => { clearTimeout(sure); onbellek().then(r => { if (!bitti) { bitti = true; coz(r); } }); });
  }));
});
