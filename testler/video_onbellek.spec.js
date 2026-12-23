'use strict';
/* v59 videolar ve çevrimdışı: video dosyası kurulumda inmez, ilk oynatmada bütün olarak sürümden bağımsız 'urania-video'
   önbelleğine girer; sonra çevrimdışı baştan sona oynar ve sarılır (sw.js Range isteğine 206 döner). Hiç izlenmemiş video
   çevrimdışıyken anlaşılır bir not gösterir. Listeden çıkan video önbellekten silinir. Gerçek sw.js çalışır; sunucu testin
   kendi küçük sunucusudur (Range destekli, video isteklerini sayar; SURUM ve videolar.json bellekte değiştirilebilir). */
const { test, expect } = require('@playwright/test');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { kok } = require('./yardim');

test.use({ serviceWorkers: 'allow' });

const ONBELLEK = 'urania-video';
const TUR = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8' };
const LISTE = JSON.parse(fs.readFileSync(path.join(kok, 'veri/videolar.json'), 'utf8'));
const AY = LISTE.videolar.find(v => v.kimlik === 'ay-evreleri'), MARS = LISTE.videolar.find(v => v.kimlik === 'mars-geri');

function sunucuKur() {
  const d = { surum: null, liste: null, video: [], yavas: 0, kapali: false };
  const s = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const dosya = path.join(kok, p), uz = path.extname(dosya);
    if (!dosya.startsWith(kok + path.sep)) { res.writeHead(403); return res.end(); }
    if (d.kapali) return req.socket.destroy();
    fs.readFile(dosya, (h, veri) => {
      if (h) { res.writeHead(404); return res.end('yok'); }
      if (p === '/sw.js' && d.surum) veri = Buffer.from(veri.toString('utf8').replace(/const SURUM = '[^']+'/, "const SURUM = '" + d.surum + "'"));
      if (p === '/veri/videolar.json' && d.liste) veri = Buffer.from(JSON.stringify(d.liste));
      const bas = { 'Content-Type': TUR[uz] || 'application/octet-stream', 'Cache-Control': 'no-cache' };
      let kod = 200;
      if (uz === '.mp4') {
        const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || ''), n = veri.length;
        d.video.push(req.headers.range || 'bütün');
        if (m) { const son = m[2] ? Math.min(Number(m[2]), n - 1) : n - 1; kod = 206; bas['Content-Range'] = `bytes ${m[1]}-${son}/${n}`; veri = veri.subarray(Number(m[1]), son + 1); }
        bas['Accept-Ranges'] = 'bytes';
      }
      bas['Content-Length'] = veri.length;
      res.writeHead(kod, bas);
      if (uz !== '.mp4' || !d.yavas) return res.end(veri);
      /* Yavaş bağlantı: 32 parça, aralarında bekleme */
      const boy = Math.ceil(veri.length / 32); let i = 0;
      const gonder = () => { if (res.destroyed) return; if (i >= veri.length) return res.end(); res.write(veri.subarray(i, i += boy)); setTimeout(gonder, d.yavas); };
      gonder();
    });
  });
  return new Promise(coz => s.listen(0, '127.0.0.1', () => coz({ s, d, url: 'http://127.0.0.1:' + s.address().port })));
}

let S;
test.beforeEach(async ({ context, page }) => {
  S = await sunucuKur();
  page.hatalar = [];
  page.on('pageerror', e => page.hatalar.push(String(e)));
  await context.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
});
test.afterEach(async ({ page }) => {
  expect(page.hatalar).toEqual([]);
  S.s.closeAllConnections();
  await new Promise(coz => S.s.close(() => coz()));
});

async function swIleAc(page, hash) {
  await page.goto(S.url + '/index.html#' + hash);
  await page.evaluate(async () => { await navigator.serviceWorker.register('./sw.js'); await navigator.serviceWorker.ready; });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.reload();
  await expect(page.locator('.video-kart').first()).toBeVisible();
}
const videoOf = (page, v) => page.locator(`.bolum:not([hidden]) .video-kart[data-video="${v.kimlik}"] video`);
const saklanan = page => page.evaluate(async ad => ((await caches.has(ad)) ? (await (await caches.open(ad)).keys()).map(r => new URL(r.url).pathname.slice(1)).sort() : []), ONBELLEK);
const an = vd => vd.evaluate(x => x.currentTime);
async function izle(page, v) {
  const vd = videoOf(page, v);
  await vd.scrollIntoViewIfNeeded();
  await vd.evaluate(x => x.play());
  await expect.poll(() => an(vd), { timeout: 15000 }).toBeGreaterThan(0.3);
  await expect.poll(() => saklanan(page), { timeout: 15000 }).toContain(v.dosya);
  await vd.evaluate(x => x.pause());
}

test('Kurulumda video inmiyor; ilk oynatmada bir kez, bütün olarak iniyor ve sürümsüz önbelleğe giriyor', async ({ page }) => {
  test.setTimeout(60000);
  await swIleAc(page, 'ders/d10');
  expect(S.d.video, 'kurulumda ve sayfa açılınca').toEqual([]);
  expect(await saklanan(page)).toEqual([]);
  await izle(page, AY);
  expect(S.d.video, 'tek ve bütün indirme').toEqual(['bütün']);
  const o = await page.evaluate(async ([ad, yol]) => {
    const r = await (await caches.open(ad)).match('./' + yol), k = (await caches.keys()).find(x => /^urania-v/.test(x));
    return { durum: r.status, boy: (await r.blob()).size, surumde: (await (await caches.open(k)).keys()).filter(x => /\.mp4/.test(x.url)).length };
  }, [ONBELLEK, AY.dosya]);
  expect(o).toEqual({ durum: 200, boy: AY.bayt, surumde: 0 });
});

test('İlk ziyarette service worker devralmadan izlenen video da sonradan önbelleğe giriyor', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto(S.url + '/index.html#ders/d10');
  const vd = videoOf(page, AY);
  await vd.evaluate(x => x.play());
  await expect.poll(() => an(vd), { timeout: 15000 }).toBeGreaterThan(0.3);
  expect(await page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(false);
  /* Durdurup yeniden oynatmak ikinci bir bütün indirme istetmez */
  await vd.evaluate(x => { x.pause(); return x.play(); });
  S.d.video.length = 0;
  await page.evaluate(() => navigator.serviceWorker.register('./sw.js').then(() => null));
  await expect.poll(() => saklanan(page), { timeout: 30000 }).toEqual([AY.dosya]);
  expect(S.d.video).toEqual(['bütün']);
});

for (const duraklat of [false, true]) test(`İlk ziyarette video inerken service worker devralırsa ileri sarma çalışıyor (${duraklat ? 'duraklatılmışken kendiliğinden başlamıyor' : 'oynarken sürüyor'})`, async ({ page }) => {
  test.setTimeout(120000);
  S.d.yavas = 1200;   // ~40 sn'de iner
  await page.goto(S.url + '/index.html#ders/d3');
  const vd = videoOf(page, MARS);
  await vd.evaluate(x => { x.play().catch(() => { /* yeniden kurulurken kesilir */ }); });
  await expect.poll(() => an(vd), { timeout: 30000 }).toBeGreaterThan(0.1);
  await page.evaluate(() => navigator.serviceWorker.register('./sw.js').then(() => null));
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30000 });
  S.d.yavas = 60;
  if (duraklat) {
    await vd.evaluate(x => { x.pause(); window.__basladi = 0; x.addEventListener('play', () => { window.__basladi++; }); window.__kuruldu = new Promise(c => x.addEventListener('emptied', c, { once: true })); x.currentTime = 33; });
    await page.evaluate(() => window.__kuruldu);   // hata oldu, oynatıcı yeniden kuruldu
    await page.waitForTimeout(2500);
    expect(await vd.evaluate(x => [x.paused, window.__basladi])).toEqual([true, 0]);
    await vd.evaluate(x => x.play());
  } else await vd.evaluate(x => { x.currentTime = 33; });
  await expect.poll(() => an(vd), { timeout: 40000 }).toBeGreaterThan(33.3);
  await expect(page.locator('.vd-not:visible')).toHaveCount(0);
});

test('Yatay telefonda çevrimdışı not çerçeveye sığıyor', async ({ page, context }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 844, height: 390 });
  await swIleAc(page, 'ders/d3');
  const cerceve = page.locator('.bolum:not([hidden]) .vd-cerceve'), once = await cerceve.boundingBox();
  await context.setOffline(true);
  const not = cerceve.locator('.vd-not');
  await expect(not).toBeVisible();
  expect(Math.abs((await cerceve.boundingBox()).height - once.height), 'boy değişmez').toBeLessThan(1);
  expect(await not.evaluate(e => e.scrollHeight - e.clientHeight), 'not taşmaz').toBeLessThanOrEqual(0);
  await context.setOffline(false);
});

test('Service worker önbellekten doğru 206 dönüyor (baş, orta, son, sondan, sınır dışı)', async ({ page }) => {
  test.setTimeout(60000);
  await swIleAc(page, 'ders/d10');
  await izle(page, AY);
  const asil = fs.readFileSync(path.join(kok, AY.dosya)), n = asil.length;
  S.d.video.length = 0;
  const iste = aralik => page.evaluate(async ([u, a]) => {
    const r = await fetch(u, { headers: a ? { Range: a } : {} }), b = new Uint8Array(await r.arrayBuffer());
    return { durum: r.status, cr: r.headers.get('content-range'), cl: r.headers.get('content-length'), ar: r.headers.get('accept-ranges'), tur: r.headers.get('content-type'), boy: b.length, bas: [...b.slice(0, 8)], son: [...b.slice(-8)] };
  }, ['./' + AY.dosya, aralik]);
  for (const [aralik, a, b] of [['bytes=0-', 0, n - 1], ['bytes=0-1', 0, 1], ['bytes=1000000-1000999', 1000000, 1000999], ['bytes=1500000-', 1500000, n - 1], ['bytes=-500', n - 500, n - 1], [`bytes=${n - 10}-${n + 999}`, n - 10, n - 1]]) {
    const p = asil.subarray(a, b + 1);
    expect(await iste(aralik), aralik).toEqual({ durum: 206, cr: `bytes ${a}-${b}/${n}`, cl: String(p.length), ar: 'bytes', tur: 'video/mp4', boy: p.length, bas: [...p.subarray(0, 8)], son: [...p.subarray(-8)] });
  }
  expect(await iste(`bytes=${n}-`)).toMatchObject({ durum: 416, cr: `bytes */${n}`, boy: 0 });
  expect(await iste(null)).toMatchObject({ durum: 200, boy: n });
  expect(S.d.video, 'hepsi önbellekten').toEqual([]);
});

test('İzlenen video çevrimdışı baştan sona oynuyor, ileri ve geri sarılıyor, altyazısı açılıyor', async ({ page, context }) => {
  test.setTimeout(90000);
  await swIleAc(page, 'ders/d10');
  await izle(page, AY);
  await context.setOffline(true); S.d.kapali = true; S.d.video.length = 0;
  await page.reload();
  const vd = videoOf(page, AY);
  await vd.scrollIntoViewIfNeeded();
  await expect(page.locator('.vd-not:visible')).toHaveCount(0);
  /* Baştan sona, 4 kat hızda (34,6 sn → ~9 sn) */
  await vd.evaluate(x => { x.playbackRate = 4; x.textTracks[0].mode = 'showing'; return x.play(); });
  await expect.poll(() => vd.evaluate(x => x.ended), { timeout: 40000 }).toBe(true);
  const kare = await vd.evaluate(x => ({ kare: x.getVideoPlaybackQuality().totalVideoFrames, ses: x.webkitAudioDecodedByteCount, satir: x.textTracks[0].cues.length }));
  expect(kare.kare).toBeGreaterThan(100);
  expect(kare.ses).toBeGreaterThan(100000);
  expect(kare.satir).toBe(9);
  for (const sn of [30, 5, 20]) {
    await vd.evaluate((x, t) => new Promise((c, r) => { x.pause(); x.addEventListener('seeked', c, { once: true }); setTimeout(() => r(new Error('sarma bitmedi: ' + t)), 8000); x.currentTime = t; }), sn);
    expect(Math.abs(await an(vd) - sn)).toBeLessThan(0.1);
    expect(await vd.evaluate(x => x.readyState)).toBeGreaterThanOrEqual(2);
  }
  await vd.evaluate(x => { x.playbackRate = 1; return x.play(); });
  await expect.poll(() => an(vd)).toBeGreaterThan(20.3);
  expect(S.d.video).toEqual([]);
  await context.setOffline(false);
});

test('İzlenmemiş video çevrimdışıyken not gösteriyor, bozuk oynatıcı kalmıyor; bağlantı gelince oynuyor', async ({ page, context }) => {
  test.setTimeout(60000);
  await swIleAc(page, 'ders/d3');
  await context.setOffline(true); S.d.kapali = true;
  await page.reload();
  const kart = page.locator('.bolum:not([hidden]) .video-kart'), not = kart.locator('.vd-not'), vd = videoOf(page, MARS);
  await expect(not).toBeVisible();
  await expect(not).toContainText('henüz inmediği için');
  await expect(vd).toBeHidden();
  const kutu = await kart.locator('.vd-cerceve').boundingBox();
  /* Hâlâ bağlantı yokken yeniden denemek yine nota döner */
  await not.locator('button').click();
  await expect(not).toBeVisible({ timeout: 10000 });
  await expect(vd).toBeHidden();
  expect(await kart.locator('.vd-cerceve').boundingBox()).toMatchObject({ width: kutu.width, height: kutu.height });
  /* Bağlantı gelince video istenmeden inmez. Sunucu bilerek hâlâ kapalı: oynatıcı kendiliğinden istek yaparsa hata olur ve
     not geri gelir (v60'tan önce böyleydi; test ancak sunucu olaydan hemen sonra açılırsa geçiyordu). networkState 1: boşta. */
  await vd.evaluate(x => { window.__hata = 0; x.addEventListener('error', () => { window.__hata++; }); });
  S.d.video.length = 0;
  await context.setOffline(false);
  await expect.poll(() => vd.evaluate(x => [x.networkState, x.error && x.error.code, window.__hata])).toEqual([1, null, 0]);
  await expect(vd).toBeVisible();
  await expect(not).toBeHidden();
  S.d.kapali = false;
  await izle(page, MARS);
  expect(S.d.video, 'yalnız oynatınca, bir kez iner').toEqual(['bütün']);
});

test('Bağlantı var görünürken sunucuya ulaşılamazsa da not çıkıyor ve "Yeniden dene" çalışıyor', async ({ page }) => {
  test.setTimeout(60000);
  await swIleAc(page, 'ders/d3');
  S.d.kapali = true;
  const vd = videoOf(page, MARS), not = page.locator('.bolum:not([hidden]) .vd-not');
  await vd.evaluate(x => { x.play().catch(() => { /* beklenen */ }); });
  await expect(not).toContainText('Video açılamadı', { timeout: 10000 });
  await expect(vd).toBeHidden();
  S.d.kapali = false;
  await not.locator('button').click();
  await expect(vd).toBeVisible();
  await expect.poll(() => an(vd), { timeout: 15000 }).toBeGreaterThan(0.3);
});

test('Yavaş bağlantıda inerken ileri sarılabiliyor; bütünü yine önbelleğe giriyor', async ({ page }) => {
  test.setTimeout(60000);
  await swIleAc(page, 'ders/d3');
  S.d.yavas = 150;   // ~5 sn'de iner
  const vd = videoOf(page, MARS);
  await vd.evaluate(x => x.play());
  await expect.poll(() => an(vd), { timeout: 15000 }).toBeGreaterThan(0.1);
  await vd.evaluate(x => { x.currentTime = 33; });
  await expect.poll(() => an(vd), { timeout: 20000 }).toBeGreaterThan(33.3);
  await expect.poll(() => saklanan(page), { timeout: 20000 }).toEqual([MARS.dosya]);
  expect(S.d.video.filter(x => x === 'bütün').length, 'bütün dosya bir kez').toBe(1);
});

test('Sürüm değişince video önbelleği kalıyor; listeden çıkan video siliniyor, bozuk liste hiçbir şey silmiyor', async ({ page }) => {
  test.setTimeout(150000);
  await swIleAc(page, 'ders/d10');
  await izle(page, AY);
  await page.goto(S.url + '/index.html#ders/d3');
  await izle(page, MARS);
  const surum = async yeni => {
    S.d.surum = yeni;
    await page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update(); });
    await expect.poll(() => page.evaluate(() => caches.keys().then(ks => ks.filter(k => /^urania-(v\d|t-)/.test(k)))), { timeout: 45000 }).toEqual([yeni]);
  };
  await surum('urania-t-bir');
  expect(await saklanan(page)).toEqual([AY.dosya, MARS.dosya]);
  /* Bozuk liste: silme yok */
  S.d.liste = { videolar: 'bozuk' };
  await page.reload();
  await page.waitForTimeout(800);
  expect(await saklanan(page)).toEqual([AY.dosya, MARS.dosya]);
  /* Liste sayfa açılırken yenilenince */
  S.d.liste = { videolar: [MARS] };
  await page.reload();
  await expect.poll(() => saklanan(page), { timeout: 10000 }).toEqual([MARS.dosya]);
  /* Yeni sürüm kurulunca (activate) */
  S.d.liste = { videolar: [] };
  await surum('urania-t-iki');
  await expect.poll(() => saklanan(page), { timeout: 10000 }).toEqual([]);
});
