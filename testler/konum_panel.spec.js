'use strict';
/* v60 Konum paneli: önce kayıt, sonra kapanış. Kayıt eskiden <dialog>'un 'close' olayındaydı; o olay kapanıştan sonra, ayrı bir
   görevde gelir: pencere kapalı ama konum yazılmamış bir aralık vardı (kod.spec.js'teki test yük altında oraya denk geliyordu).
   Burada süreye bağlı bekleme yok: "open" özniteliği silinince çalışan MutationObserver (mikro görev) depoyu 'close'
   olayından önce okur. Yazılamayan kayıtta pencere açık kalır, nedenini söyler, hiçbir ayar değişmez. Dış istek yok. */
const { test, expect } = require('@playwright/test');
const { celestrak } = require('./yardim');

test.use({ geolocation: { latitude: 39.92, longitude: 32.85, accuracy: 25 }, permissions: ['geolocation'] });
test.beforeEach(async ({ page }) => {
  page.hatalar = [];
  page.on('pageerror', e => page.hatalar.push(String(e)));
  await celestrak(page, { hata: 503 });
  await page.route('**/api.open-meteo.com/**', r => r.abort());
  await page.route('**/nominatim.openstreetmap.org/**', r => r.fulfill({ json: { address: {} } }));
  await page.clock.install({ time: new Date('2026-10-27T19:00:00+03:00') });
  await page.addInitScript(() => {
    if (localStorage.getItem('urania_konumOto') === null) localStorage.setItem('urania_konumOto', 'false');
    /* window.__dolu: bu anahtara yazılamaz (depo dolu) */
    const asil = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { if (window.__dolu && k === 'urania_' + window.__dolu) throw new DOMException('dolu', 'QuotaExceededError'); return asil.call(this, k, v); };
  });
  await page.goto('/index.html#gok');
});
test.afterEach(async ({ page }) => { expect(page.hatalar).toEqual([]); });

const panel = page => page.locator('#gkKonumPanel'), durum = page => page.locator('#gkKDurum'), hata = page => page.locator('#gkKHata');
const depo = (page, ad) => page.evaluate(a => JSON.parse(localStorage.getItem('urania_' + a)), ad);
async function ac(page) { await page.click('#gkKonumDegis'); await expect(panel(page)).toBeVisible(); }
const yaz = async (page, enlem, boylam) => { await page.fill('#gkKEnlem', enlem); await page.fill('#gkKBoylam', boylam); };
/* Kaydeder; pencerenin kapandığı andaki depoyu döner */
async function kapanisAni(page, kaydet) {
  await page.evaluate(() => {
    const p = document.querySelector('#gkKonumPanel');
    let kapandi = false;
    p.addEventListener('close', () => { kapandi = true; }, { once: true, capture: true });
    window.__kapanis = new Promise(coz => {
      const g = new MutationObserver(() => {
        if (p.hasAttribute('open')) return;
        g.disconnect();
        const al = a => JSON.parse(localStorage.getItem('urania_' + a));
        coz({ kapandi, konum: al('konum'), oto: al('konumOto'), sqm: al('sqmElle') });
      });
      g.observe(p, { attributes: true, attributeFilter: ['open'] });
    });
  });
  await kaydet();
  const s = await page.evaluate(() => window.__kapanis);
  expect(s.kapandi, "ölçüm 'close' olayından önce yapıldı").toBe(false);
  return s;
}

for (const [ad, kaydet] of [['Enter', page => page.locator('#gkKBoylam').press('Enter')], ['Kaydet düğmesi', page => page.click('#gkKKaydet')]]) {
  test(`Elle giriş (${ad}): pencere kapandığı anda konum yazılmış`, async ({ page }) => {
    await ac(page);
    await yaz(page, '35,68', '139,69');
    await page.fill('#gkSQM', '20,5');
    const s = await kapanisAni(page, () => kaydet(page));
    expect(s.konum).toMatchObject({ enlem: 35.68, boylam: 139.69, oto: false });
    expect([s.oto, s.sqm]).toEqual([false, 20.5]);
    await expect(page.locator('#gkKonum')).toContainText('35,68');
    await expect(page.locator('#gkKonum')).toContainText('elle seçildi');
  });
}

test('GPS\'le bir kez alınan konum: pencere kapandığı anda yazılmış', async ({ page }) => {
  await ac(page);
  await page.click('#gkGps');
  await expect(durum(page)).toContainText('Konum alındı');
  const s = await kapanisAni(page, () => page.click('#gkKKaydet'));
  expect(s.konum).toMatchObject({ ad: 'Bulunduğum yer', enlem: 39.92, boylam: 32.85, saatDilimi: 'Europe/Istanbul', oto: false });
  expect(s.oto).toBe(false);
  await expect(page.locator('#gkKonum')).toContainText('39,92');
});

test('"Her zaman bulunduğum yer": ayar kapanırken yazılmış, konum GPS\'ten gelir', async ({ page }) => {
  await ac(page);
  await page.check('#gkKOto');
  const s = await kapanisAni(page, () => page.click('#gkKKaydet'));
  expect(s.oto).toBe(true);
  await expect(page.locator('#gkKonum')).toContainText('GPS, ±25 m');
  expect(await depo(page, 'konum')).toMatchObject({ enlem: 39.92, boylam: 32.85, oto: true });
});

test('Kaydettikten sonra yeniden açıp Esc ya da Vazgeç: hiçbir şey kaydedilmez', async ({ page }) => {
  for (const vazgec of [() => page.keyboard.press('Escape'), () => page.click('#gkKVazgec')]) {
    await ac(page);
    await yaz(page, '35,68', '139,69');
    await page.click('#gkKKaydet');
    await expect(page.locator('#gkKonum')).toContainText('35,68');
    await ac(page);
    await yaz(page, '10,5', '20,5');
    await page.evaluate(() => { window.__close = new Promise(c => document.querySelector('#gkKonumPanel').addEventListener('close', () => setTimeout(c, 0), { once: true })); });
    await vazgec();
    await page.evaluate(() => window.__close);
    expect((await depo(page, 'konum')).enlem).toBe(35.68);
    await expect(page.locator('#gkKonum')).toContainText('35,68');
  }
});

for (const [dolu, oto] of [['konum', false], ['konumOto', false], ['sqmElle', false], ['konumOto', true]]) {
  test(`Depoya yazılamıyor (${dolu}${oto ? ', her zaman bulunduğum yer' : ''}): pencere açık kalır, nedenini söyler, hiçbir şey değişmez; yer açılınca kaydeder`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 560 });
    await ac(page);
    await yaz(page, '41,02', '29,1'); await page.fill('#gkSQM', '19'); await page.fill('#gkGozBebegi', '5');
    await page.click('#gkKKaydet');
    await expect(panel(page)).toBeHidden();
    const al = () => page.evaluate(() => ({ depo: ['konum', 'konumOto', 'sqmElle', 'gozBebegi'].map(a => localStorage.getItem('urania_' + a)), gecerli: [Urania.konum().enlem, Urania.konum().boylam, Urania.otoAcik(), Urania.oku('sqmElle', null), Urania.oku('gozBebegi', null)], saat: Urania.saat(new Date('2026-10-27T18:00:00Z')) }));
    const once = await al();
    await ac(page);
    await yaz(page, '35,68', '139,69'); await page.selectOption('#gkKDilim', 'Asia/Tokyo'); await page.fill('#gkSQM', '21'); await page.fill('#gkGozBebegi', '7');
    if (oto) await page.check('#gkKOto');
    await page.evaluate(a => { window.__dolu = a; }, dolu);
    await page.click('#gkKKaydet');
    await expect(hata(page)).toContainText('Kaydedilemedi');
    await expect(hata(page)).toBeInViewport({ ratio: 0.95 });
    await expect(panel(page)).toBeVisible();
    expect(await al()).toEqual(once);
    if (!oto) {
      /* Sonraki geçersiz girişte yalnız o hatanın iletisi görünür */
      await page.fill('#gkKEnlem', 'abc'); await page.click('#gkKKaydet');
      await expect(durum(page)).toContainText('Enlem −90 ile 90');
      await expect(hata(page)).toBeHidden();
      await page.fill('#gkKEnlem', '35,68');
    }
    /* Girilenler duruyor; yer açılınca aynı pencereden kaydedilir */
    await page.evaluate(() => { window.__dolu = null; });
    expect(await page.inputValue('#gkSQM')).toBe('21');
    await page.click('#gkKKaydet');
    await expect(panel(page)).toBeHidden();
    await ac(page);
    await expect(hata(page)).toBeHidden();   // eski ileti yeni açılışta kalmaz
    await page.click('#gkKVazgec');
    expect(await depo(page, 'sqmElle')).toBe(21);
    if (oto) await expect(page.locator('#gkKonum')).toContainText('GPS, ±25 m');
    else expect(await depo(page, 'konum')).toMatchObject({ enlem: 35.68, boylam: 139.69, saatDilimi: 'Asia/Tokyo', dilimYaklasik: false });
  });
}

for (const en of [390, 412]) {
  test(`Telefonda (${en}): kayıt reddedilince ileti ekranda; aynı noktaya ikinci dokunuş yazılanları silmez`, async ({ page }) => {
    await page.setViewportSize({ width: en, height: en === 390 ? 844 : 915 });
    await ac(page);
    const alanlar = () => page.evaluate(() => ['gkKAd', 'gkKEnlem', 'gkKBoylam', 'gkKadir'].map(i => document.getElementById(i).value));
    const ikiKez = async oran => {
      await panel(page).evaluate(p => { p.scrollTop = p.scrollHeight; });
      const k = await page.locator('#gkKKaydet').boundingBox(), x = k.x + k.width / 2, y = k.y + k.height * oran;
      const once = await alanlar();
      await page.mouse.click(x, y);
      await page.waitForTimeout(500);   // hızlı ikinci dokunuş
      await page.mouse.click(x, y);
      expect(await alanlar()).toEqual(once);
      await expect(panel(page)).toBeVisible();
      await expect(page.locator('#gkKonumForm')).toHaveCSS('pointer-events', 'auto');   // panel yeniden dokunuş alır
    };
    await page.fill('#gkKAd', 'Yayla');
    for (const oran of [0.1, 0.5, 0.9]) {
      await yaz(page, '95', '30,75');
      await ikiKez(oran);
      await expect(durum(page)).toBeInViewport({ ratio: 0.95 });
      await expect(page.locator('#gkKEnlem')).toBeInViewport({ ratio: 0.95 });
    }
    await page.fill('#gkKEnlem', '36,85');
    await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException('dolu', 'QuotaExceededError'); }; });
    for (const oran of [0.1, 0.5, 0.9]) {
      await ikiKez(oran);
      await expect(hata(page)).toBeInViewport({ ratio: 0.95 });
    }
  });
}

test('Depo tam sınırdayken yarıda kalan kayıt eski SQM\'yi silmez; Vazgeç\'ten sonra panel eski değerlerle açılır', async ({ page }) => {
  await ac(page);
  await yaz(page, '41,02', '29,1'); await page.fill('#gkSQM', '20,5');
  await page.click('#gkKKaydet');
  await expect(panel(page)).toBeHidden();
  const dort = () => page.evaluate(() => ['konum', 'konumOto', 'sqmElle', 'gozBebegi'].map(a => localStorage.getItem('urania_' + a)));
  const once = await dort();
  /* Bu dört anahtara toplam 5 karakterlik yer kaldı */
  await page.evaluate(() => {
    const ANAHTAR = ['konum', 'konumOto', 'sqmElle', 'gozBebegi'].map(a => 'urania_' + a), asil = Storage.prototype.setItem;
    const boy = (haric) => ANAHTAR.filter(k => k !== haric && localStorage.getItem(k) !== null).reduce((t, k) => t + k.length + localStorage.getItem(k).length, 0);
    const sinir = boy() + 5;
    Storage.prototype.setItem = function (k, v) { if (ANAHTAR.includes(k) && boy(k) + k.length + String(v).length > sinir) throw new DOMException('dolu', 'QuotaExceededError'); return asil.call(this, k, v); };
  });
  await ac(page);
  await page.fill('#gkSQM', ''); await page.fill('#gkGozBebegi', '6'); await page.fill('#gkKAd', 'Adı öncekinden epeyce uzun bir gözlem yeri');
  await page.click('#gkKKaydet');
  await expect(hata(page)).toContainText('Kaydedilemedi');
  expect(await dort()).toEqual(once);
  await page.click('#gkKVazgec');
  await expect(panel(page)).toBeHidden();
  await ac(page);
  expect([await page.inputValue('#gkSQM'), await page.inputValue('#gkGozBebegi')]).toEqual(['20,5', '']);
});

test('İlk kayıt yazılamazsa Vazgeç\'ten sonra varsayılan yer geçerli kalır', async ({ page }) => {
  await ac(page);
  await yaz(page, '35,68', '139,69');
  await page.evaluate(() => { window.__dolu = 'konum'; });
  await page.click('#gkKKaydet');
  await expect(hata(page)).toContainText('Kaydedilemedi');
  await page.click('#gkKVazgec');
  await expect(panel(page)).toBeHidden();
  expect(await page.evaluate(() => [Urania.konum() === Urania.VARSAYILAN_KONUM, localStorage.getItem('urania_konum')])).toEqual([true, null]);
});

/* ---- v61: dört küçük kusur ---- */
test('Geç gelen GPS yanıtı elle yazılan enlemi, boylamı ve adı ezmez; yeniden istenince alınır', async ({ page }) => {
  await page.evaluate(() => { window.__gps = []; navigator.geolocation.getCurrentPosition = (iyi, kotu) => { window.__gps.push({ iyi, kotu }); }; });
  const yanit = i => page.evaluate(n => window.__gps[n].iyi({ coords: { latitude: 39.92, longitude: 32.85, accuracy: 25 } }), i);
  await ac(page);
  await page.click('#gkGps');
  await expect(durum(page)).toContainText('Konum alınıyor');
  await yaz(page, '35,68', '139,69');
  await expect(durum(page)).toContainText('Elle yazdığın geçerli');
  await yanit(0);
  expect([await page.inputValue('#gkKEnlem'), await page.inputValue('#gkKBoylam')]).toEqual(['35,68', '139,69']);
  /* Geç gelen hata da elle yazılanın yanına uyarı koymaz */
  await page.evaluate(() => window.__gps[0].kotu({ code: 1 }));
  await expect(durum(page)).toContainText('Elle yazdığın geçerli');
  /* Yeniden istenirse gelir; bu arada yazılan ad kalır */
  await page.click('#gkGps');
  await page.fill('#gkKAd', 'Yayla');
  await yanit(1);
  expect([await page.inputValue('#gkKAd'), await page.inputValue('#gkKEnlem')]).toEqual(['Yayla', '39,920']);
  /* "Varsayılana dön" ve paneli kapatıp açmak da bekleyen yanıtı düşürür */
  await page.click('#gkGps');
  await page.click('#gkKSifirla');
  await yanit(2);
  expect(await page.inputValue('#gkKEnlem')).toBe('41');
  await page.click('#gkGps');
  await page.click('#gkKVazgec');
  await ac(page);
  await yanit(3);
  expect(await page.inputValue('#gkKEnlem')).toBe('41');
});

test('"Varsayılana dön" elle seçilen saat dilimini de geri alır', async ({ page }) => {
  await ac(page);
  await yaz(page, '35,68', '139,69'); await page.selectOption('#gkKDilim', 'Asia/Tokyo');
  await page.click('#gkKSifirla');
  expect(await page.inputValue('#gkKDilim')).toBe('Europe/Istanbul');
  await page.click('#gkKKaydet');
  await expect(panel(page)).toBeHidden();
  expect(await depo(page, 'konum')).toMatchObject({ enlem: 41, boylam: 29.1, saatDilimi: 'Europe/Istanbul', dilimYaklasik: false });
});

for (const oto of [false, true]) test(`Aralık dışı gök parlaklığı ve göz bebeği uyarısız silinmez${oto ? ' (her zaman bulunduğum yer)' : ''}`, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ac(page);
  if (oto) await page.check('#gkKOto');
  const uyari = page.locator('#gkKAyarHata');
  for (const [alan, deger, metin] of [['#gkSQM', '30', '15 ile 22,5'], ['#gkSQM', 'abc', '15 ile 22,5'], ['#gkGozBebegi', '12', '2 ile 9 mm']]) {
    await page.fill(alan, deger);
    await page.click('#gkKKaydet');
    await expect(uyari).toContainText(metin);
    await expect(uyari).toBeInViewport({ ratio: 0.95 });
    await expect(page.locator(alan)).toHaveAttribute('aria-invalid', 'true');
    expect(await page.inputValue(alan)).toBe(deger);
    await expect(panel(page)).toBeVisible();
    await expect(page.locator('#gkKonumForm')).toHaveCSS('pointer-events', 'auto');
    await page.fill(alan, '');
  }
  await page.fill('#gkSQM', '20,5');
  await page.click('#gkKKaydet');
  await expect(panel(page)).toBeHidden();
  expect([await depo(page, 'sqmElle'), await depo(page, 'gozBebegi')]).toEqual([20.5, null]);
});

test('"Her zaman bulunduğum yer" açıkken konum yazılamazsa uyarı çıkar; yer açılınca yazılır ve uyarı kalkar', async ({ page }) => {
  await page.evaluate(() => { window.__dolu = 'konum'; });
  await ac(page);
  await page.check('#gkKOto');
  await page.click('#gkKKaydet');
  const serit = page.locator('#gkKonum');
  await expect(serit).toContainText('GPS, ±25 m');
  await expect(serit).toContainText('Konum kaydedilemedi');
  expect(await depo(page, 'konum')).toBeNull();
  await page.evaluate(() => { window.__dolu = null; return Urania.konumuBul(true); });
  await expect(serit).not.toContainText('Konum kaydedilemedi');
  expect(await depo(page, 'konum')).toMatchObject({ enlem: 39.92, boylam: 32.85, oto: true });
});
