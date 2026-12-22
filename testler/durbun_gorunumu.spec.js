'use strict';
/* v58: 6–8 kadir yıldızlar (veri/sonuk_yildizlar.bin) ve bulma haritasındaki "Dürbünden bak" görünümü.
   Ağ yok. Beklenen yıldızlar Tycho-2 ham satırlarından (testler/veri/sonuk_yildiz_ornek.json; araclar/sonuk_yildiz.py üretir). */
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { celestrak, disAgiKes, kok } = require('./yardim');
const Bulucu = require('../bulucu.js');
const Gok = require('../gok.js');
const YILDIZ = require('../veri/yildizlar.json');
const HEDEF = require('../veri/hedefler.json').hedefler;
const BOYUT = require('../veri/hedef_boyut.json').hedefler;
const KUME = require('../veri/kume_uyeleri.json').kumeler;
const ORNEK = require('./veri/sonuk_yildiz_ornek.json');
const META = require('../veri/sonuk_yildizlar.json');

const ham = fs.readFileSync(path.join(kok, 'veri/sonuk_yildizlar.bin'));
const S = Bulucu.sonukCoz(ham.buffer.slice(ham.byteOffset, ham.byteOffset + ham.length));
const D = Math.PI / 180;
/* Açı, uygulamadan bağımsız: haversin (yay saniyesi) */
function ay(r1, d1, r2, d2) {
  const a = Math.sin((d2 - d1) * D / 2) ** 2 + Math.cos(d1 * D) * Math.cos(d2 * D) * Math.sin((r2 - r1) * D / 2) ** 2;
  return 2 * Math.asin(Math.sqrt(a)) / D * 3600;
}
/* Tycho-2 (CDS I/259 ReadMe Note 7): V = VT − 0,090 (BT − VT) */
const V = t => (t[3] == null ? t[4] : t[4] - 0.09 * (t[3] - t[4]));
const sonukYakin = (ra, dec, esik) => { const s = []; for (let i = 0; i < S.n; i++) if (Math.abs(S.dec[i] - dec) < esik / 3600 && ay(ra, dec, S.ra[i], S.dec[i]) < esik) s.push(i); return s; };
const parlakYakin = (ra, dec, esik) => YILDIZ.y.filter(y => Math.abs(y[1] - dec) < esik / 3600 && ay(ra, dec, y[0], y[1]) < esik);
const ESIT = 11.5;   // ″: dosyanın konum adımından doğan en büyük hata (0,0031°) + pay

test.describe('Sönük yıldız dosyası', () => {
  test('Boyut, sıra, sınır; konum hatası 0,01° altında', () => {
    expect(ham.length).toBeLessThan(400 * 1024);
    expect(S.n).toBe(META.adet);
    expect(S.n).toBeGreaterThan(40000);
    for (let i = 1; i < S.n; i++) if (S.kadir[i] < S.kadir[i - 1]) throw new Error('sıra bozuk: ' + i);
    expect(S.kadir[S.n - 1]).toBeLessThanOrEqual(8.0001);
    expect(META.enBuyukKonumHatasi_derece).toBeLessThan(0.01);
    /* Hızlı yıldız Groombridge 1830 (HIP 57939, 7″/yıl): Tycho-2 J2000 konumunu vermiyor; Hipparcos konumu (178,232568; +37,732808; J1991,25)
       ve öz hareketi (4003,69; −5813,00 mas/yıl) J2000'e taşınınca 178,24487; +37,71868 */
    expect(sonukYakin(178.24487, 37.71868, ESIT)).toHaveLength(1);
  });

  for (const [ad, sayi] of [['Ülker', 36], ['Arıkovanı', 25], ['Orionun kılıcı', 31]]) {
    test(ad + ': katalogdaki V ≤ 8 yıldızların hepsi bir kez var, fazlası yok', () => {
      const A = ORNEK.alanlar[ad];
      const bekle = A.yildizlar.filter(t => V(t) <= 8);
      expect(bekle).toHaveLength(sayi);
      const eslenen = new Set();
      bekle.forEach(t => {
        const s = sonukYakin(t[1], t[2], ESIT).filter(i => Math.abs(S.kadir[i] - V(t)) < 0.013);
        if (s.length) { expect(s, t[0]).toHaveLength(1); eslenen.add(s[0]); }
        else expect(parlakYakin(t[1], t[2], 13).length, t[0] + ' hiçbir dosyada yok').toBeGreaterThan(0);
        if (s.length) expect(parlakYakin(t[1], t[2], 3), t[0] + ' iki dosyada da var').toHaveLength(0);
      });
      /* Ters yön: dosyalarda olup katalogda olmayan yıldız yok (kenardaki yuvarlama payı dışında) */
      const ic = sonukYakin(A.ra, A.dec, A.yaricap * 3600 - 15);
      ic.forEach(i => expect(eslenen.has(i), 'fazla: ' + S.ra[i] + ' ' + S.dec[i]).toBe(true));
      parlakYakin(A.ra, A.dec, A.yaricap * 3600 - 15).forEach(y => expect(A.yildizlar.some(t => ay(t[1], t[2], y[0], y[1]) < 5), 'parlak ' + y).toBe(true));
    });
  }

  test('6. kadir sınırı (bütün gökte V 5,95–6,05): çift ya da eksik yıldız yok', () => {
    const ls = ORNEK.sinir.yildizlar;
    expect(ls.length).toBeGreaterThan(400);
    const eksik = [], cift = [];
    ls.forEach(t => {
      const s = sonukYakin(t[1], t[2], ESIT).filter(i => Math.abs(S.kadir[i] - V(t)) < 0.013), p = parlakYakin(t[1], t[2], 6);
      /* 13″: parlak dosyada tek yıldız olarak duran yakın çiftin öbür bileşeni (3 Cen, 7,8″) */
      if (!s.length && !parlakYakin(t[1], t[2], 13).length) eksik.push(t[0]);
      if (s.length > 1 || (s.length && p.length)) cift.push(t[0]);
    });
    expect(eksik).toEqual([]);
    expect(cift).toEqual([]);
  });
});

const ZAMAN = '2026-12-22T22:00:00+03:00';
const gzl = Gok.gozlemci(41.0, 29.1, 20);
const veri = { yildizlar: YILDIZ, sonuk: S, uyeler: KUME, boyut: BOYUT };
const hedef = id => HEDEF.find(h => h.id === id);

test.describe('Dürbün görünümü hesabı', () => {
  test('Çap 6,6°; hedef ortada; her yıldızın merkeze uzaklığı gerçek açısal ayrımla aynı; üst başucu, ters değil', () => {
    expect(Bulucu.GORUNUM_ALANI).toBe(6.6);
    expect(Bulucu.DURBUN_ALANI).toBe(6.4);
    for (const id of ['M45', 'M31', 'M42']) {
      const h = hedef(id), d = Bulucu.durbunHesapla(veri, h, new Date(ZAMAN), gzl, 500, 500, null);
      expect(2 * d.R / d.olcek).toBeCloseTo(6.6, 1);
      const m = Gok.ufukMatrisi(new Date(ZAMAN), gzl), hA = Gok.ufkaCevir(m, Gok.birimVektor(h.ra, h.dec));
      d.yildizlar.forEach(y => {
        const px = Math.hypot(y.x - d.x, y.y - d.y);
        const ra = Math.atan2(y.v[1], y.v[0]) / D, dec = Math.asin(y.v[2]) / D;
        expect(Math.abs(px / d.olcek - ay(h.ra, h.dec, ra, dec) / 3600)).toBeLessThan(0.005);
        expect(px).toBeLessThanOrEqual(d.R + 0.01);
        /* Yükseği yukarıda, azimutu büyük olan (daha sağdaki) sağda */
        const a = Gok.ufkaCevir(m, y.v), da = ((a.az - hA.az + 540) % 360 - 180) * Math.cos(hA.alt * D);
        if (Math.abs(a.alt - hA.alt) > 0.3) expect(Math.sign(d.y - y.y)).toBe(Math.sign(a.alt - hA.alt));
        if (Math.abs(da) > 0.3) expect(Math.sign(y.x - d.x)).toBe(Math.sign(da));
      });
    }
  });

  test('Alandaki yıldızlar iki dosyanın 3,3° içindeki yıldızları; küme üyeleri işaretli, ikinci kez çizilmiyor', () => {
    for (const id of ['M45', 'M44', 'M42', 'M36', 'M11']) {
      const h = hedef(id), d = Bulucu.durbunHesapla(veri, h, new Date(ZAMAN), gzl, 500, 500, null);
      const dosya = YILDIZ.y.filter(y => y[2] <= 6 && ay(h.ra, h.dec, y[0], y[1]) <= 3.3 * 3600).length + sonukYakin(h.ra, h.dec, 3.3 * 3600).length;
      const uye = KUME[id].uyeler.filter(u => Number.isFinite(u.dec));
      const cizilenUye = d.yildizlar.filter(y => y.uye);
      expect(cizilenUye, id).toHaveLength(uye.length);
      const ek = uye.filter(u => !sonukYakin(u.ra, u.dec, 12).length && !parlakYakin(u.ra, u.dec, 12).length).length;
      expect(d.yildizlar.length, id).toBeGreaterThanOrEqual(dosya + ek);
      expect(d.yildizlar.length - dosya, id).toBeLessThanOrEqual(uye.length);
      if (id === 'M45') expect(d.yildizlar).toHaveLength(dosya);
    }
  });

  test('Yaygın cisim gerçek boyutunda; M31\'in büyük ekseni kuzeyden doğuya 35°; nokta hedefte elips yok', () => {
    const d = Bulucu.durbunHesapla(veri, hedef('M31'), new Date(ZAMAN), gzl, 500, 500, null);
    expect(2 * d.cisim.rx / d.olcek * 60).toBeCloseTo(177.83, 1);
    expect(2 * d.cisim.ry / d.olcek * 60).toBeCloseTo(69.66, 1);
    /* Kuzeyden saat yönünün tersine (gökte doğu solda) 35° */
    const kuzey = Math.atan2(-d.kuzey.dy, d.kuzey.dx) / D;
    expect(((-d.cisim.aci - kuzey) % 180 + 180) % 180).toBeCloseTo(35, 0);
    expect(d.cisim.yonBelirsiz).toBe(false);
    expect(Bulucu.durbunHesapla(veri, hedef('M42'), new Date(ZAMAN), gzl, 500, 500, null).cisim.yonBelirsiz).toBe(true);
    expect(Bulucu.durbunHesapla(veri, hedef('Albireo'), new Date(ZAMAN), gzl, 500, 500, null).cisim).toBe(null);
  });

  test('Bulma haritası: atlama yolu sönük yıldızlardan etkilenmiyor; küçük ekranda sınır düşüyor', () => {
    const TY = require('../veri/takimyildiz.json');
    for (const h of HEDEF) {
      const eski = Bulucu.hesapla({ yildizlar: YILDIZ, takimyildizlar: TY }, h, new Date(ZAMAN), gzl, 500, 500);
      const yeni = Bulucu.hesapla({ yildizlar: YILDIZ, takimyildizlar: TY, sonuk: S }, h, new Date(ZAMAN), gzl, 500, 500);
      expect(yeni.yol, h.id).toEqual(eski.yol);
      expect(yeni.yildizlar, h.id).toEqual(eski.yildizlar);
      yeni.yol.filter(n => n.tur === 'durak').forEach(n => expect(YILDIZ.y[n.i][2]).toBeLessThanOrEqual(5));
      const enKucukParlak = 0.62 * 1.2 * 1.25;   // 6 kadirin yarıçapı (W = 500)
      yeni.sonuk.filter(y => y.kadir > 7).forEach(y => { if (y.r >= enKucukParlak) throw new Error('sönük yıldız iri: ' + y.r); });
      const dar = Bulucu.hesapla({ yildizlar: YILDIZ, takimyildizlar: TY, sonuk: S }, h, new Date(ZAMAN), gzl, 252, 252);
      expect(dar.sonukSinir).toBeLessThanOrEqual(yeni.sonukSinir);
      if (dar.sonukSinir > 6.5) expect(dar.sonuk.length).toBeLessThanOrEqual(252 * 252 / 220);
    }
    expect(Bulucu.hesapla({ yildizlar: YILDIZ, takimyildizlar: TY, sonuk: S }, hedef('M45'), new Date(ZAMAN), gzl, 252, 252).sonukSinir).toBeLessThan(8);
  });
});

/* ---- Tarayıcı ---- */
async function kur(page, s) {
  s = s || {};
  page.hatalar = []; page.istekler = [];
  page.on('pageerror', e => page.hatalar.push(String(e)));
  page.on('request', r => page.istekler.push(r.url()));
  await disAgiKes(page);
  await celestrak(page);
  await page.route('**/api.open-meteo.com/**', r => r.fulfill({ json: { hourly: { time: [], cloud_cover: [], cloud_cover_low: [], cloud_cover_mid: [], cloud_cover_high: [], relative_humidity_2m: [], wind_speed_10m: [] } } }));
  await page.route('**/nominatim.openstreetmap.org/**', r => r.fulfill({ json: { address: {} } }));
  await page.clock.install({ time: new Date(ZAMAN) });
  await page.addInitScript(kir => {
    localStorage.setItem('urania_konumOto', 'false');
    localStorage.setItem('urania_konum', JSON.stringify({ ad: 'İstanbul', enlem: 41.0, boylam: 29.1, yukseklik: 20, oto: false, saatDilimi: 'Europe/Istanbul' }));
    if (kir) localStorage.setItem('urania_kirmizi', 'true');
  }, !!s.kirmizi);
  await page.goto('/index.html#hesap');
  await page.waitForFunction(() => window.Bulucu && window.Gorunurluk && window.Urania && window.Gok);
}
/* vzen: başucu gök parlaklığı (kadir/yay sn²); null: ortam verilmez */
async function ac(page, id, zaman, vzen, kayma) {
  await page.evaluate(async ([id, z, vzen, kayma]) => {
    const h = (await Urania.veri('hedefler')).hedefler.find(x => x.id === id), gzl = Gok.gozlemci(41.0, 29.1, 20);
    window.testOrtam = (t, alt, az) => Gorunurluk.ortamHazirla({ G: Gok, A: Gok.A, gzl, zaman: t, alt, az, Vzen: vzen, kaynak: 'elle', aod: null, yukseklik: 20, kayma });
    await Bulucu.ac(h, { zaman: new Date(z), gzl, ortam: vzen == null ? undefined : window.testOrtam });
  }, [id, zaman || ZAMAN, vzen === undefined ? 18.5 : vzen, kayma || 0]);
  await page.waitForSelector('#bulucuPanel[open] svg.bulucu-svg');
}
const cizilen = page => page.evaluate(() => [...document.querySelectorAll('#bulucuPanel svg.durbun-svg circle[data-kadir]')].map(c => Number(c.dataset.kadir)));

test.afterEach(async ({ page }) => { expect(page.hatalar || []).toEqual([]); });

test('Sönük yıldız dosyası açılışta okunmaz, harita açılınca okunur; gök levhası onu kullanmaz', async ({ page }) => {
  await kur(page);
  await page.evaluate(() => { location.hash = '#gokyuzu'; });
  await page.waitForSelector('#gkGokParlakligi');
  expect(page.istekler.filter(u => /sonuk_yildizlar/.test(u))).toEqual([]);
  await ac(page, 'M45');
  expect(page.istekler.filter(u => /sonuk_yildizlar\.bin/.test(u))).toHaveLength(1);
  expect(await page.locator('.bulucu-sonuklar').getAttribute('data-sinir')).toBe('8');
  await expect(page.locator('#bulucuNot')).toContainText('Yıldızlar 8 kadire kadar');
});

test('Gökyüzü sekmesindeki "Bul" düğmesi: "Bu gece" sınırı sekmenin kendi görünürlük ortamıyla hesaplanır', async ({ page }) => {
  await kur(page);
  await page.evaluate(() => { location.hash = '#gokyuzu'; });
  await page.locator('details.kat[data-kat="hedef"] > summary').click();
  await page.locator('#gkHedef button.bul[data-hedef="M45"]').click();
  await page.waitForSelector('#bulucuPanel[open] svg.bulucu-svg');
  await page.locator('#bulucuGorunum button[data-deger="durbun"]').click();
  await expect(page.locator('#bulucuAlan')).toContainText(/Bu gece dürbünle burada görülebilecek en sönük yıldız yaklaşık \d+,\d kadir/);
});

test('Dosya okunamazsa harita 6 kadirle çizilir', async ({ page }) => {
  await kur(page);
  await page.route('**/sonuk_yildizlar.bin', r => r.abort());
  await ac(page, 'M45');
  await expect(page.locator('#bulucuNot')).toContainText('Yıldızlar 6 kadire kadar');
});

test('Klavyeyle geçiş; daire 6,6°; ekran okuyucu metninde sayı ve en parlak yıldız; not cümlesi', async ({ page }) => {
  await kur(page);
  await ac(page, 'M45');
  await expect(page.locator('#bulucuGok')).toBeHidden();
  await page.locator('#bulucuGorunum button[data-deger="yol"]').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#bulucuGorunum button[data-deger="durbun"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#bulucuGok button[data-deger="gece"]')).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => document.activeElement.dataset.deger)).toBe('durbun');
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Space');
  await expect(page.locator('#bulucuGok button[data-deger="karanlik"]')).toHaveAttribute('aria-pressed', 'true');
  const s = await page.evaluate(() => {
    const svg = document.querySelector('svg.durbun-svg');
    return { olcek: Number(svg.dataset.olcek), r: Number(svg.querySelector('.durbun-gok').getAttribute('r')), etiket: svg.getAttribute('aria-label'), alan: document.getElementById('bulucuAlan').textContent, not: document.getElementById('bulucuNot').textContent };
  });
  expect(Math.abs(2 * s.r / s.olcek - 6.6)).toBeLessThan(0.02);
  const n = (await cizilen(page)).length;
  for (const m of [s.etiket, s.alan]) { expect(m).toContain('Alanda ' + n + ' yıldız var; en parlağı Alcyone (2,9 kadir).'); }
  expect(s.not).toContain('Çizim yıldızların yerini gösterir; bulutsu ve galaksiler gözle bu kadar belirgin görünmez.');
  await page.locator('#bulucuGorunum button[data-deger="yol"]').click();
  await expect(page.locator('svg.durbun-svg')).toHaveCount(0);
  await expect(page.locator('#bulucuTarif')).toContainText('Aldebaran');
});

test('"Bu gece": görünürlük modelinin sınırından sönük yıldız çizilmez; "Karanlık gökte" hepsi', async ({ page }) => {
  await kur(page);
  for (const id of ['M45', 'M42']) {
    await ac(page, id, ZAMAN, 18.5, -1);   // kişisel ayar −1 kadir: sınır 8 kadirin belirgin altında
    await page.locator('#bulucuGorunum button[data-deger="durbun"]').click();
    const gece = await cizilen(page);
    /* Sınır, modelin kendi yolundan: bu kadirde bir yıldızın eşiğe uzaklığı 0 */
    const m = await page.evaluate(([ra, dec, z]) => {
      const t = new Date(z), a = Gok.sabitAltAz(ra, dec, t, Gok.gozlemci(41.0, 29.1, 20)), s = Number(document.querySelector('svg.durbun-svg').dataset.sinir);
      return { s, fark: Gorunurluk.degerlendir({ kadir: s, nokta: true }, window.testOrtam(t, a.alt, a.az)).fark };
    }, [hedef(id).ra, hedef(id).dec, ZAMAN]);
    expect(Math.abs(m.fark)).toBeLessThan(0.002);
    expect(m.s).toBeLessThan(8);
    expect(Math.max(...gece)).toBeLessThanOrEqual(m.s + 0.005);
    await page.locator('#bulucuGok button[data-deger="karanlik"]').click();
    const hepsi = await cizilen(page);
    expect(hepsi.length).toBeGreaterThan(gece.length);
    expect(hepsi.filter(k => k <= m.s - 0.01).length).toBeLessThanOrEqual(gece.length);
    await page.keyboard.press('Escape');
  }
});

test('Sınır metni: 8 kadirden sönük küme üyesi çiziliyorsa söylenir, çizilmiyorsa söylenmez', async ({ page }) => {
  await kur(page);
  for (const [id, uyeVar] of [['M11', true], ['M37', true], ['M45', false], ['M31', false]]) {
    await ac(page, id);
    await page.locator('#bulucuGorunum button[data-deger="durbun"]').click();
    await page.locator('#bulucuGok button[data-deger="karanlik"]').click();
    expect((await cizilen(page)).some(k => k > 8.0001), id).toBe(uyeVar);
    const bekle = 'Karanlık gökte: 8 kadire kadar bütün yıldızlar' + (uyeVar ? ' ve kümenin daha sönük birkaç üyesi' : '') + '. Alanda';
    await expect(page.locator('#bulucuAlan')).toContainText(bekle);
    expect(await page.locator('svg.durbun-svg').getAttribute('aria-label')).toContain(bekle);
    await page.keyboard.press('Escape');
  }
});

test('Sınır hesaplanamıyorsa nedeni yazılır ve 8 kadire kadar gösterilir', async ({ page }) => {
  await kur(page);
  for (const [id, z, vzen, neden] of [['M42', '2026-10-28T21:00:00+03:00', 18.5, 'M42 ufkun altında'], ['M45', '2026-12-22T17:55:00+03:00', 18.5, 'alacakaranlığı hesaba katmıyor'], ['M45', ZAMAN, null, 'görünürlük modeli yüklü değil']]) {
    await ac(page, id, z, vzen);
    await page.locator('#bulucuGorunum button[data-deger="durbun"]').click();
    await expect(page.locator('#bulucuAlan')).toContainText('hesaplanamıyor (');
    await expect(page.locator('#bulucuAlan')).toContainText(neden);
    await expect(page.locator('#bulucuAlan')).toContainText('8 kadire kadar');
    const a = (await cizilen(page)).length;
    await page.locator('#bulucuGok button[data-deger="karanlik"]').click();
    expect((await cizilen(page)).length).toBe(a);
    await page.keyboard.press('Escape');
  }
});

for (const kirmizi of [false, true]) {
  test('320 px' + (kirmizi ? ', kırmızı mod: yalnız kırmızı/siyah' : '') + ': dürbün görünümü taşmaz, düğmeler 44 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await kur(page, { kirmizi });
    for (const id of ['M45', 'M31', 'M42', 'M11']) {
      await ac(page, id);
      await page.locator('#bulucuGorunum button[data-deger="durbun"]').click();
      const s = await page.evaluate(() => {
        const svg = document.querySelector('svg.durbun-svg'), vb = svg.viewBox.baseVal, panel = document.getElementById('bulucuPanel'), renkli = [];
        [panel, ...panel.querySelectorAll('*')].forEach(el => {
          const st = getComputedStyle(el);
          ['fill', 'stroke', 'color', 'stopColor', 'backgroundColor', 'borderTopColor', 'outlineColor'].forEach(o => (st[o].match(/rgba?\([^)]*\)/g) || []).forEach(r => {
            const [R, Gr, B, A] = r.replace(/rgba?\(|\)/g, '').split(',').map(Number);
            if (A !== 0 && Math.max(Gr, B) > 0.31 * R + 2) renkli.push((el.getAttribute('class') || el.tagName) + ' ' + o + ' ' + r);
          }));
        });
        return { sag: svg.getBoundingClientRect().right, kaydirma: document.documentElement.scrollWidth, panelTasma: panel.scrollWidth - panel.clientWidth, renkli,
          dugme: [...document.querySelectorAll('.bulucu-secim button')].filter(d => d.offsetParent).map(d => d.getBoundingClientRect().height),
          tasan: [...svg.querySelectorAll('text')].filter(t => { const k = t.getBBox(); return k.x < 0 || k.y < 0 || k.x + k.width > vb.width || k.y + k.height > vb.height; }).map(t => t.textContent) };
      });
      expect(s.sag).toBeLessThanOrEqual(320);
      expect(s.kaydirma).toBeLessThanOrEqual(320);
      expect(s.panelTasma).toBeLessThanOrEqual(0);
      expect(s.tasan).toEqual([]);
      expect(s.dugme).toHaveLength(4);
      expect(Math.min(...s.dugme)).toBeGreaterThanOrEqual(44);
      if (kirmizi) expect(s.renkli).toEqual([]);
      await page.keyboard.press('Escape');
    }
  });
}
