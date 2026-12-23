'use strict';
/* v59 kısa videolar (video.js, veri/videolar.json, araclar/video_ekle.js): kayıt ve dosya sınırları, derslerde ve
   deneylerde yer, kendiliğinden inmeme, altyazı, gerçek oynatma, sesli okumayla sıra, taşma ve yer ayırma.
   Service worker önbelleği ve çevrimdışı oynatma: testler/video_onbellek.spec.js. Ağa çıkılmaz. */
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { disAgiKes, kok } = require('./yardim');
const { vtt, SINIR_VIDEO, SINIR_KAPAK } = require('../araclar/video_ekle.js');

const VIDEOLAR = require('../veri/videolar.json').videolar;
const DERSLER = require('../veri/dersler.json').dersler;
const oku = f => fs.readFileSync(path.join(kok, f), 'utf8').replace(/\r\n/g, '\n');

/* MP4 kutuları: faststart (moov, mdat'tan önce) ve kodek kimlikleri */
function mp4(b) {
  const sira = [];
  for (let i = 0; i + 8 <= b.length;) { const n = b.readUInt32BE(i); sira.push(b.toString('latin1', i + 4, i + 8)); if (n < 8) break; i += n; }
  const moov = b.subarray(0, b.indexOf('mdat')).toString('latin1');
  return { sira, h264: moov.includes('avc1'), aac: moov.includes('mp4a') };
}

test.beforeEach(async ({ page }) => {
  page.hatalar = []; page.medya = [];
  page.on('pageerror', e => page.hatalar.push(String(e)));
  page.on('request', r => { if (/\.(mp4|vtt)$/.test(new URL(r.url()).pathname)) page.medya.push(new URL(r.url()).pathname); });
  await disAgiKes(page);
  await page.addInitScript(() => localStorage.setItem('urania_konumOto', 'false'));
});
test.afterEach(async ({ page }) => { expect(page.hatalar).toEqual([]); });

test('Kayıt: üç video var; dosyalar sınırların içinde, klasörde fazlalık yok', () => {
  expect(VIDEOLAR.map(v => v.kimlik)).toEqual(expect.arrayContaining(['ay-evreleri', 'mars-geri', 'en-yakin-kis']));
  expect(new Set(VIDEOLAR.map(v => v.kimlik)).size).toBe(VIDEOLAR.length);
  expect(SINIR_VIDEO).toBe(4 * 1024 * 1024);
  for (const v of VIDEOLAR) {
    const b = fs.readFileSync(path.join(kok, v.dosya)), k = fs.readFileSync(path.join(kok, v.kapak));
    expect(b.length, v.dosya).toBeLessThanOrEqual(SINIR_VIDEO);
    expect(b.length, v.dosya + ' kayıttaki boy').toBe(v.bayt);
    expect(k.length, v.kapak).toBeLessThanOrEqual(SINIR_KAPAK);
    const oz = require('crypto').createHash('sha256').update(b).digest('hex').slice(0, 8);
    expect(v.dosya, 'dosya adı içeriğin özetini taşır').toBe(`video/${v.kimlik}.${oz}.mp4`);
    const m = mp4(b);
    expect(m.h264 && m.aac, v.dosya + ' H.264 + AAC').toBe(true);
    expect(m.sira.indexOf('moov'), 'faststart').toBeLessThan(m.sira.indexOf('mdat'));
    expect([v.en, v.boy]).toEqual([720, 1280]);
    for (const x of ['baslik', 'aciklama', 'senaryo']) expect(v[x], v.kimlik + ' ' + x).toBeTruthy();
    expect(v.kaynaklar.length).toBeGreaterThan(0);
    v.kaynaklar.forEach(x => { expect(x.ad).toBeTruthy(); expect(x.url).toMatch(/^https:\/\//); });
  }
  const beklenen = VIDEOLAR.flatMap(v => [v.dosya, v.kapak, v.altyazi].map(f => path.basename(f))).sort();
  expect(fs.readdirSync(path.join(kok, 'video')).sort()).toEqual(beklenen);
});

test('Kayıttaki ders, bölüm, paragraf ve deney gerçekten var', async ({ page }) => {
  await page.goto('/index.html#deney');
  await expect(page.locator('#b-deney h1')).toBeVisible();
  const deneyler = await page.evaluate(() => window.UraniaDeney.liste().map(d => d.id));
  for (const v of VIDEOLAR) {
    expect(v.ders || v.deney, v.kimlik + ' bir yerde görünmeli').toBeTruthy();
    if (v.ders) {
      const b = (DERSLER.find(d => d.id === v.ders) || { bolumler: [] }).bolumler.filter(x => x.baslik === v.bolum);
      expect(b.length, `${v.ders} · ${v.bolum}`).toBe(1);
      expect(v.paragraf).toBeGreaterThanOrEqual(1);
      expect(v.paragraf).toBeLessThanOrEqual(b[0].paragraflar.length);
    }
    if (v.deney) expect(deneyler).toContain(v.deney);
  }
});

test('Altyazı dosyası senaryodaki seslendirmeyle aynı metin ve zamanda', () => {
  for (const v of VIDEOLAR) {
    const s = JSON.parse(oku(`araclar/senaryolar/${v.senaryo}.json`)).seslendirme;
    expect(oku(v.altyazi)).toBe(vtt(s));
    s.forEach((x, i) => { expect(x.son).toBeGreaterThan(x.bas); expect(x.son).toBeLessThanOrEqual(v.sure); if (i) expect(x.bas).toBeGreaterThanOrEqual(s[i - 1].son); });
  }
});

for (const v of VIDEOLAR) {
  test(`${v.kimlik}: derste doğru bölümde ve paragrafta, sayfa açılınca video inmiyor`, async ({ page }) => {
    await page.goto('/index.html#ders/' + v.ders);
    const kart = page.locator(`article.ders .video-kart[data-video="${v.kimlik}"]`);
    await expect(kart).toHaveCount(1);
    const yer = await kart.evaluate(e => {
      let p = 0, x = e.previousElementSibling;
      for (; x && x.tagName !== 'H2'; x = x.previousElementSibling) if (x.matches('p.okunur')) p++;
      return { bolum: x && x.textContent, p, onceki: e.previousElementSibling.tagName };
    });
    expect(yer).toEqual({ bolum: v.bolum, p: v.paragraf, onceki: 'P' });
    const vd = kart.locator('video');
    await kart.scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    expect(await vd.evaluate(x => ({ preload: x.preload, autoplay: x.autoplay, controls: x.controls, inline: x.playsInline, paused: x.paused, hazir: x.readyState, altyazi: [...x.textTracks].map(t => t.mode + ' ' + t.language + ' ' + t.kind) })))
      .toEqual({ preload: 'none', autoplay: false, controls: true, inline: true, paused: true, hazir: 0, altyazi: ['disabled tr captions'] });
    expect(page.medya, 'sayfa açılınca video ve altyazı istenmez').toEqual([]);
    /* Kapak gerçekten yüklenebiliyor */
    expect(await vd.evaluate(x => new Promise(c => { const i = new Image(); i.onload = () => c([i.naturalWidth, i.naturalHeight]); i.onerror = () => c(null); i.src = x.poster; }))).toEqual([720, 1280]);
    await expect(kart).toContainText(v.baslik);
    await expect(kart).toContainText(Math.round(v.sure) + ' sn');
    await expect(kart).toContainText(v.aciklama);
  });

  test(`${v.kimlik}: deney sayfasında deneyin altında, video inmiyor`, async ({ page }) => {
    await page.goto('/index.html#deney/' + v.deney);
    const kart = page.locator(`#b-deney .video-kart[data-video="${v.kimlik}"]`);
    await expect(kart).toHaveCount(1);
    await expect(page.locator('#deneyKap canvas').first()).toBeVisible();
    expect(await kart.evaluate(e => !!(document.getElementById('deneyKap').compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
    await kart.scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    expect(page.medya).toEqual([]);
  });

  test(`${v.kimlik}: gerçekten oynuyor (görüntü ve ses çözülüyor), sona sarılıyor, altyazısı yükleniyor`, async ({ page }) => {
    await page.goto('/index.html#ders/' + v.ders);
    const vd = page.locator(`.video-kart[data-video="${v.kimlik}"] video`);
    await vd.scrollIntoViewIfNeeded();
    await vd.focus();
    await page.keyboard.press('Space');   // klavyeyle başlatma
    await expect.poll(() => vd.evaluate(x => x.currentTime), { timeout: 15000 }).toBeGreaterThan(1);
    const d = await vd.evaluate(x => ({ en: x.videoWidth, boy: x.videoHeight, sure: x.duration, kare: x.getVideoPlaybackQuality().totalVideoFrames, ses: x.webkitAudioDecodedByteCount, sessiz: x.muted }));
    expect([d.en, d.boy]).toEqual([720, 1280]);
    expect(Math.abs(d.sure - v.sure)).toBeLessThan(0.2);
    expect(d.kare).toBeGreaterThan(5);
    expect(d.ses).toBeGreaterThan(1000);
    expect(d.sessiz).toBe(false);
    /* Altyazı açılınca bütün satırlar gelir */
    await vd.evaluate(x => { x.textTracks[0].mode = 'showing'; });
    const s = JSON.parse(oku(`araclar/senaryolar/${v.senaryo}.json`)).seslendirme;
    await expect.poll(() => vd.evaluate(x => [...(x.textTracks[0].cues || [])].map(c => c.text))).toEqual(s.map(x => x.metin));
    /* Son sahneye sarma, bitiş */
    await vd.evaluate(x => { x.currentTime = x.duration - 0.8; });
    await expect.poll(() => vd.evaluate(x => x.ended), { timeout: 15000 }).toBe(true);
  });
}

test('Ders içindeki mini deney açılınca video ikinci kez gelmiyor', async ({ page }) => {
  await page.goto('/index.html#ders/d10');
  await page.locator('article.ders .mini-deney button').first().click();
  await expect(page.locator('article.ders .mini-kap canvas').first()).toBeVisible();
  await expect(page.locator('article.ders .video-kart')).toHaveCount(1);
});

test('Sesli okuma ile video aynı anda çalmıyor: biri başlayınca öteki duruyor', async ({ page }) => {
  await page.addInitScript(() => {
    let aktif = null;
    function Utt(t) { this.text = String(t); }
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: Utt, configurable: true, writable: true });
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
      get speaking() { return !!aktif; }, get pending() { return false; }, paused: false,
      getVoices() { return [{ name: 'Sahte Türkçe', lang: 'tr-TR', localService: true, default: true }]; },
      speak(u) { aktif = u; setTimeout(() => { if (aktif === u && u.onstart) u.onstart({}); }, 0); },
      cancel() { const a = aktif; aktif = null; if (a && a.onerror) setTimeout(() => a.onerror({ error: 'interrupted' }), 0); },
      pause() {}, resume() {}, addEventListener() {}
    } });
  });
  await page.goto('/index.html#ders/d10');
  const vd = page.locator('.video-kart video');
  const oynuyor = () => vd.evaluate(x => !x.paused);
  await page.locator('#dsSes [data-so=dinle]').click();
  await expect.poll(() => page.evaluate(() => speechSynthesis.speaking)).toBe(true);
  /* Video başlar → okuma durur (duraklar; kaldığı yerden sürebilir) */
  await vd.evaluate(x => x.play());
  await expect.poll(() => page.evaluate(() => speechSynthesis.speaking)).toBe(false);
  expect(await page.evaluate(() => Ses.durum().durum)).toBe('duraklatildi');
  await expect.poll(oynuyor).toBe(true);
  /* Okuma sürdürülür → video durur */
  await page.evaluate(() => Ses.devam());
  await expect.poll(oynuyor).toBe(false);
  expect(await page.evaluate(() => speechSynthesis.speaking)).toBe(true);
  /* Kısa konuşma (kartlar, deney) da videoyu durdurur; video da kısa konuşmayı susturur */
  await vd.evaluate(x => x.play());
  await expect.poll(oynuyor).toBe(true);
  await page.evaluate(() => { Ses.soyle('Deneme'); });
  await expect.poll(oynuyor).toBe(false);
  await vd.evaluate(x => x.play());
  await expect.poll(() => page.evaluate(() => speechSynthesis.speaking)).toBe(false);
  await expect.poll(oynuyor).toBe(true);
  /* Başka sayfaya geçince video susar */
  await page.evaluate(() => { location.hash = '#gok'; });
  await expect.poll(() => page.evaluate(() => [...document.querySelectorAll('video')].every(x => x.paused))).toBe(true);
});

test('Video listesi okunamazsa ders ve deney videosuz açılıyor', async ({ page }) => {
  await page.route('**/veri/videolar.json', r => r.fulfill({ status: 500, body: '' }));
  await page.goto('/index.html#ders/d10');
  await expect(page.locator('article.ders h1')).toBeVisible();
  await expect(page.locator('.video-kart')).toHaveCount(0);
  await page.goto('/index.html#deney/evreler');
  await expect(page.locator('#deneyKap canvas').first()).toBeVisible();
});

for (const [ad, en, boy] of [['dar telefon', 320, 640], ['telefon', 390, 844], ['yatay telefon', 844, 390], ['kısa yatay telefon', 800, 360], ['en kısa yatay telefon', 740, 320], ['tablet', 820, 1180], ['geniş ekran', 1440, 900]]) {
  test(`Yer: ${ad} (${en}×${boy}) — taşma yok, ekranı kaplamıyor, oynatınca sayfa zıplamıyor`, async ({ page }) => {
    await page.setViewportSize({ width: en, height: boy });
    for (const v of VIDEOLAR) for (const r of ['ders/' + v.ders, 'deney/' + v.deney]) {
      await page.goto('/index.html#' + r);
      const kart = page.locator(`.bolum:not([hidden]) .video-kart[data-video="${v.kimlik}"]`);
      await expect(kart).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      const o = await kart.evaluate(e => {
        const vw = document.documentElement.clientWidth, c = e.querySelector('.vd-cerceve').getBoundingClientRect();
        return { yatay: document.scrollingElement.scrollWidth - vw, tasan: [e, ...e.querySelectorAll('*')].filter(x => x.getBoundingClientRect().right > vw + 0.5).length, oran: c.width / c.height, en: c.width, boy: c.height };
      });
      expect([o.yatay, o.tasan], r).toEqual([0, 0]);
      expect(Math.abs(o.oran - 9 / 16)).toBeLessThan(0.01);
      expect(o.en, 'Chrome 120 px ve altında oynatma düğmesini kaldırıyor').toBeGreaterThanOrEqual(126);
      if (boy >= 360) expect(o.boy, 'üst ve alt çubuk arasına sığar').toBeLessThanOrEqual(boy - 118);
      expect(o.en).toBeLessThanOrEqual(271);
      if (boy > en) expect(o.boy, 'telefonda ekranı kaplamaz').toBeLessThan(boy * 0.65);
    }
    const vd = page.locator('.bolum:not([hidden]) .video-kart video');
    const once = await vd.evaluate(x => { const r = x.closest('.video-kart').getBoundingClientRect(); return [r.height, document.documentElement.scrollHeight]; });
    await vd.evaluate(x => x.play());
    await expect.poll(() => vd.evaluate(x => x.currentTime), { timeout: 15000 }).toBeGreaterThan(0.2);
    expect(await vd.evaluate(x => { const r = x.closest('.video-kart').getBoundingClientRect(); return [r.height, document.documentElement.scrollHeight]; })).toEqual(once);
  });
}

test('Kırmızı modda kapak yalnız kırmızı ve kısık', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('urania_kirmizi', 'true'));
  await page.goto('/index.html#ders/d10');
  const vd = page.locator('.video-kart video');
  await vd.scrollIntoViewIfNeeded();
  await vd.evaluate(x => new Promise(c => { const i = new Image(); i.onload = c; i.src = x.poster; }));
  await page.waitForTimeout(300);
  const png = (await page.locator('.vd-cerceve').screenshot()).toString('base64');
  const o = await page.evaluate(async b64 => {
    const b = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: 'image/png' }));
    const k = new OffscreenCanvas(b.width, b.height).getContext('2d'); k.drawImage(b, 0, 0);
    /* üst yarı: Ay'ın diski; oynatma denetimleri altta */
    const d = k.getImageData(0, 0, b.width, Math.floor(b.height * 0.55)).data;
    let kir = 0, diger = 0;
    for (let i = 0; i < d.length; i += 4) { kir = Math.max(kir, d[i]); diger = Math.max(diger, d[i + 1], d[i + 2]); }
    return { kir, diger };
  }, png);
  expect(o.kir, 'kapak görünüyor').toBeGreaterThan(60);
  expect(o.kir, 'kısık').toBeLessThan(215);
  expect(o.diger, 'yeşil ya da mavi sızıntı').toBeLessThanOrEqual(o.kir * 0.45);
});
