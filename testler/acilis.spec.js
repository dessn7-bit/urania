'use strict';
/* v61 açılış ve sürüm geçişi. Gerçek sw.js çalışır; testin kendi küçük sunucusu depoyu sunar, dosyaları bellekte
   değiştirebilir ve susabilir (yanıt vermez). Süreyle değil istek sayısı ve davranışla sınanır: yük altında kararsız olmasın.
   Sayfa service worker'ı yalnız https'te kendisi kurar; burada aynı işlev (Urania._isciKur) elle çağrılır. */
const { test, expect } = require('@playwright/test');
const http = require('http');
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');
const { kok } = require('./yardim');
const { ozetler, varliklar, surumu } = require('../araclar/surum');

test.use({ serviceWorkers: 'allow' });
const TUR = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.vtt': 'text/vtt; charset=utf-8' };
const SW = fs.readFileSync(path.join(kok, 'sw.js'), 'utf8'), SURUM = surumu(SW), YENI = 'urania-test-yeni';

/* d.degis: yol → (metin → metin). d.sus: hiçbir isteğe yanıt verilmez. d.ls: gelen istekler. */
function sunucuKur() {
  const d = { degis: {}, sus: false, ls: [] };
  const s = http.createServer(async (req, res) => {
    d.ls.push(req.url);
    if (d.haberBekle && /haberler\.json/.test(req.url)) await d.haberBekle;
    if (d.sus) return;
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const dosya = path.join(kok, p);
    if (!dosya.startsWith(kok + path.sep)) { res.writeHead(403); return res.end(); }
    fs.readFile(dosya, (h, veri) => {
      if (h) { res.writeHead(404); return res.end('yok'); }
      if (/^(text|application\/json)/.test(TUR[path.extname(p)] || '')) veri = Buffer.from(veri.toString('utf8').replace(/\r\n/g, '\n'));   // yayındaki gibi LF
      if (d.degis[p]) veri = Buffer.from(d.degis[p](veri.toString('utf8')));
      res.writeHead(200, { 'Content-Type': TUR[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
      res.end(veri);
    });
  });
  return new Promise(coz => s.listen(0, '127.0.0.1', () => coz({ s, d, url: 'http://127.0.0.1:' + s.address().port + '/' })));
}

let S;
test.beforeEach(async ({ context }) => {
  test.setTimeout(90000);
  S = await sunucuKur();
  S.hatalar = [];
  context.on('page', p => p.on('pageerror', e => S.hatalar.push(String(e))));
  await context.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await context.addInitScript(() => { if (location.protocol === 'http:') localStorage.setItem('urania_konumOto', 'false'); });
});
test.afterEach(() => { S.s.closeAllConnections(); return new Promise(coz => S.s.close(() => coz())); });

async function ac(context, rota) {
  const p = await context.newPage();
  await p.goto(S.url + (rota || ''));
  await expect(p.locator('nav.alt-sekmeler')).toBeAttached();
  await p.evaluate(() => { Urania._isciKur(); });
  return p;
}
/* Uygulama bu sürümle kurulu */
async function kur(context) {
  const p = await ac(context);
  await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 45000 });
  await expect.poll(() => notlu(p), { timeout: 15000 }).toEqual([SURUM]);
  return p;
}
/* Etkinleşmiş sürüm önbellekleri */
const notlu = p => p.evaluate(async () => { const r = []; for (const k of await caches.keys()) if (await caches.match('./__etkin', { cacheName: k })) r.push(k); return r; });
const surumler = p => p.evaluate(async () => (await caches.keys()).filter(k => /^urania-(v|test)/.test(k)).sort());
/* Sunucuda yeni sürüm: hesap.js ve dersler açılınca yüklenen cizim.js değişti, SURUM arttı */
function yayinla() {
  const o = ozetler(SW), v = varliklar(SW);
  S.d.degis['/cizim.js'] = t => t + '\nwindow.__cizim = "yeni";\n';
  S.d.degis['/hesap.js'] = t => t + '\nwindow.__hesap = "yeni";\n';
  S.d.degis['/sw.js'] = t => { t = t.replace("'" + SURUM + "'", "'" + YENI + "'"); ['cizim.js', 'hesap.js'].forEach(u => {
    const yeni = S.d.degis['/' + u](fs.readFileSync(path.join(kok, u), 'utf8').replace(/\r\n/g, '\n'));
    t = t.replace(o[v.indexOf('./' + u)], crypto.createHash('sha256').update(yeni).digest('hex').slice(0, 16));
  }); return t; };
  S.d.ls.length = 0;
}
const ders = p => p.evaluate(async () => { location.hash = '#ders/d1'; }).then(() => expect(p.locator('#b-ders article.ders h1')).toBeVisible({ timeout: 20000 }));

test('index.html: gövdedeki bütün betikler defer, tema.js başlıkta ve defer\'siz; sıra korunur', () => {
  const html = fs.readFileSync(path.join(kok, 'index.html'), 'utf8'), i = html.indexOf('<body>');
  const etiket = t => t.match(/<script\b[^>]*>/g) || [];
  expect(etiket(html.slice(0, i))).toEqual(['<script src="./tema.js">']);
  const govde = etiket(html.slice(i));
  expect(govde.length).toBeGreaterThan(30);
  expect(govde.filter(t => !/^<script defer src="\.\/[\w./]+">$/.test(t)), 'defer\'siz betik öncekinin bitmesini bekler, açılışı yavaşlatır').toEqual([]);
  expect(govde[0]).toContain('tani.js');
  expect(govde[govde.length - 1]).toContain('baslat.js');
});

test('sw.js OZET listesi dosyalarla aynı (değilse: node araclar/surum.js)', () => {
  const yazili = SW.match(/const OZET = `([^`]*)`/)[1].trim().split(/\s+/), v = varliklar(SW);
  expect(yazili.length).toBe(v.length);
  const olmasi = ozetler(SW);
  expect(v.filter((u, i) => yazili[i] !== olmasi[i]), 'içeriği değişmiş dosyalar; düzeltmek için: node araclar/surum.js').toEqual([]);
  expect(yazili[v.indexOf('./veri/haberler.json')], 'haberler.json hep iner').toBe('-');
});

test('Kurulu uygulama, sunucu hiç yanıt vermezken Gökyüzü\'nü doldurur; açılışta sunucumuza en çok birkaç istek gider', async ({ context }) => {
  const p1 = await kur(context);
  await p1.close();
  S.d.sus = true; S.d.ls.length = 0;
  const p = await ac(context);
  await expect(p.locator('#gkOzet p').first()).toBeVisible({ timeout: 30000 });
  await expect(p.locator('#gkLevha')).toBeVisible();
  await p.waitForTimeout(3500);   // 2,5 sn'deki haber denetimi de sayılsın
  const ls = S.d.ls.filter(u => !/favicon/.test(u));
  expect(ls.filter(u => !['/sw.js', '/veri/haberler.json'].includes(u)), 'açılışta ağdan sorulan dosyalar').toEqual([]);
  expect(ls.length).toBeLessThanOrEqual(4);
  expect(S.hatalar).toEqual([]);
});

test('Yeni sürüm, sayfa açıkken: arkada kurulup bekler, şerit çıkar, yarım yazı durur, eski sayfa eski dosyalarla çalışır; "Yenile" geçirir', async ({ context }) => {
  const p = await kur(context);
  await p.evaluate(() => { window.__ayni = 1; location.hash = '#defter'; });
  await p.locator('#dfYeni').click();
  await p.locator('#dfNot').fill('yarım yazı');
  yayinla();
  await p.evaluate(() => navigator.serviceWorker.getRegistration().then(k => k.update()));
  await expect(p.locator('#surumSerit')).toBeVisible({ timeout: 45000 });
  /* Değişmeyen dosyalar inmedi: yalnız sw.js, değişen iki dosya ve haber listesi */
  expect([...new Set(S.d.ls.map(u => u.split('?')[0]))].sort()).toEqual(['/cizim.js', '/hesap.js', '/sw.js', '/veri/haberler.json']);
  expect(await surumler(p)).toEqual([SURUM, YENI].sort());
  expect(await notlu(p)).toEqual([SURUM]);
  await expect(p.locator('#dfNot')).toHaveValue('yarım yazı');
  await ders(p);
  expect(await p.evaluate(() => [window.__ayni, window.__cizim, window.__hesap])).toEqual([1, undefined, undefined]);
  /* İlk dokunuş yarım yazı için uyarır, ikincisi geçirir */
  await p.locator('#surumSerit [data-yenile]').click();
  expect(await p.evaluate(() => window.__ayni)).toBe(1);
  await p.locator('#surumSerit [data-yenile]').click();
  await p.waitForFunction(() => !window.__ayni && window.__hesap === 'yeni', null, { timeout: 20000 });
  await ders(p);
  expect(await p.evaluate(() => window.__cizim)).toBe('yeni');
  await p.reload();
  await expect.poll(() => surumler(p), { timeout: 15000 }).toEqual([YENI]);
  expect(S.hatalar).toEqual([]);
});

test('Yeni sürüm beklerken açılan sayfada "Yenile"ye hemen basılınca da ilk seferde geçer', async ({ context }) => {
  const p = await kur(context);
  yayinla();
  await p.evaluate(() => navigator.serviceWorker.getRegistration().then(k => k.update()));
  await expect(p.locator('#surumSerit')).toBeVisible({ timeout: 45000 });
  await p.reload();
  await p.evaluate(() => { window.__acilis = 0; Urania._isciKur(); });
  await p.locator('#surumSerit [data-yenile]').click({ timeout: 20000 });
  /* Geçiş işçi değişince olur, 15 sn'lik yedek yenilemeyle değil: ilk yeniden yüklenen sayfa yeni sürüm */
  await p.waitForFunction(() => window.__acilis === undefined && document.readyState === 'complete', null, { timeout: 30000 });
  expect(await p.evaluate(() => window.__hesap)).toBe('yeni');
  expect(S.hatalar).toEqual([]);
});

test('Yayın sürerken yeni sw.js eski bir dosyayla gelirse karışık sürüm kurulmaz; dosya da yenilenince kurulur', async ({ context }) => {
  const p = await kur(context);
  yayinla();
  const yeni = S.d.degis['/cizim.js'];
  delete S.d.degis['/cizim.js'];   // dağıtım ağında cizim.js hâlâ eski
  const dene = () => p.evaluate(async () => {
    const k = await navigator.serviceWorker.getRegistration(); await k.update();
    const w = k.installing || k.waiting; if (!w) return 'yok';
    while (w.state === 'installing') await new Promise(c => setTimeout(c, 50));
    return w.state;
  });
  S.d.degis['/sw.js'] = (asil => t => { S.d.degis['/cizim.js'] = yeni; const c = asil(t); if (S.d.eski) delete S.d.degis['/cizim.js']; return c; })(S.d.degis['/sw.js']);
  S.d.eski = true;
  expect(await dene()).toBe('redundant');
  expect(await surumler(p)).toEqual([SURUM]);
  await expect(p.locator('#surumSerit')).toHaveCount(0);
  S.d.eski = false;
  expect(await dene()).toBe('installed');
  expect(await surumler(p)).toEqual([SURUM, YENI].sort());
  expect(S.hatalar).toEqual([]);
});

test('Yeni sürüm, uygulama kapanıp açılınca kendiliğinden gelir (düğmeye basılmadan)', async ({ context }) => {
  const p = await kur(context);
  yayinla();
  await p.evaluate(() => navigator.serviceWorker.getRegistration().then(k => k.update()));
  await expect(p.locator('#surumSerit')).toBeVisible({ timeout: 45000 });
  await p.close();
  /* Tarayıcı bekleyen işçiyi son sayfa kapanınca etkinleştirir; hemen açılan ilk sayfa buna yetişmeyebilir */
  await expect(async () => {
    const y = await context.newPage();
    try { await y.goto(S.url); expect(await y.evaluate(() => window.__hesap)).toBe('yeni'); await expect(y.locator('#gkOzet p').first()).toBeVisible({ timeout: 20000 }); expect(await surumler(y)).toEqual([YENI]); }
    finally { await y.close(); }
  }).toPass({ timeout: 30000 });
  expect(S.hatalar).toEqual([]);
});

test('İki sekme: birinde "Yenile"ye basılınca öteki eski sürümün dosyalarıyla sürer; o kapanınca eski önbellek silinir', async ({ context }) => {
  const a = await kur(context), b = await ac(context);
  yayinla();
  await a.evaluate(() => navigator.serviceWorker.getRegistration().then(k => k.update()));
  await expect(a.locator('#surumSerit')).toBeVisible({ timeout: 45000 });
  await a.bringToFront();
  await a.locator('#surumSerit [data-yenile]').click();
  await a.waitForFunction(() => window.__hesap === 'yeni', null, { timeout: 20000 });
  await ders(b);
  expect(await b.evaluate(() => [window.__cizim, window.__hesap]), 'eski sayfa yeni dosya almadı').toEqual([undefined, undefined]);
  await ders(a);
  expect(await a.evaluate(() => window.__cizim)).toBe('yeni');
  await expect(b.locator('#surumSerit')).toBeVisible();
  await b.close();
  await a.reload();
  await a.evaluate(() => { Urania._isciKur(); });   // temizliği sayfa başlatır (5 ve 20 sn sonra)
  await expect.poll(() => surumler(a), { timeout: 40000 }).toEqual([YENI]);
  expect(S.hatalar).toEqual([]);
});

test('v60 ve öncesinden geçiş: eski işçi hemen yerini bırakır, değişmeyen dosyalar taşınır', async ({ context }) => {
  /* v60'ın davranışı kadar: kurulunca hemen etkinleşir, sürüm önbelleğine not yazmaz */
  const yeniSw = S.d.degis['/sw.js'];
  S.d.degis['/sw.js'] = t => `const A = ${JSON.stringify(varliklar(t))};
self.addEventListener('install', e => e.waitUntil(caches.open('urania-v60').then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (new URL(e.request.url).origin === location.origin) e.respondWith(fetch(e.request)); });`;
  const p = await ac(context);
  await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 45000 });
  expect(await surumler(p)).toEqual(['urania-v60']);
  await p.close();
  S.d.degis['/sw.js'] = yeniSw; S.d.ls.length = 0;
  const q = await ac(context);
  await expect.poll(() => notlu(q), { timeout: 45000 }).toEqual([SURUM]);
  await expect.poll(() => surumler(q), { timeout: 15000 }).toEqual([SURUM]);
  await q.close();
  S.d.sus = true;
  const r = await ac(context);
  await expect(r.locator('#gkOzet p').first()).toBeVisible({ timeout: 30000 });
  expect(S.hatalar).toEqual([]);
});

test('Yeni haber, uygulamanın sürümü artmadan görünür; okuyanın altından liste çekilmez; önbellekte eksik dosya ağdan gelir', async ({ context }) => {
  const p1 = await kur(context);
  await p1.evaluate(async () => { for (const k of await caches.keys()) await (await caches.open(k)).delete('./hesap.js'); Urania.yaz('haberSon', '2000-01-01'); });
  const ekle = (id, baslik) => t => { const j = JSON.parse(t); j.haberler.unshift(Object.assign({}, j.haberler[0], { id, baslik, tarih: '2099-01-01', eklenme: '2099-01-01', gorsel: undefined })); j.guncelleme = '2099-01-01'; return JSON.stringify(j); };
  S.d.degis['/veri/haberler.json'] = ekle('deneme-bir', 'Deneme haberi bir');
  await p1.close();
  S.d.ls.length = 0;
  const p = await ac(context, '#haber');
  await expect(p.locator('article.haber h2').first()).toHaveText('Deneme haberi bir', { timeout: 20000 });
  expect(S.d.ls.some(u => u.startsWith('/hesap.js')), 'eksik dosya ağdan istendi').toBe(true);
  await p.close();
  /* Taze liste saklandı: sunucu susunca da görünür */
  S.d.sus = true;
  const q = await ac(context, '#haber');
  await expect(q.locator('article.haber h2').first()).toHaveText('Deneme haberi bir', { timeout: 20000 });
  await q.close();
  /* Haber açıkken gelen liste önce düğme gösterir */
  S.d.sus = false; S.s.closeAllConnections();
  let birak; S.d.haberBekle = new Promise(c => { birak = c; });
  S.d.degis['/veri/haberler.json'] = ekle('deneme-iki', 'Deneme haberi iki');
  const w = await ac(context, '#haber');
  await w.locator('article.haber summary').first().click();
  await w.evaluate(() => window.scrollTo(0, 1500));
  birak();
  await expect(w.locator('.hb-taze button')).toBeInViewport({ timeout: 20000 });   // aşağı kaydırılmışken de görünür
  await expect(w.locator('article.haber details[open]')).toHaveCount(1);
  await w.locator('.hb-taze button').click();
  await expect(w.locator('article.haber h2').first()).toHaveText('Deneme haberi iki');
  await expect(w.locator('.hb-taze')).toHaveCount(0);
  expect(S.hatalar).toEqual([]);
});
