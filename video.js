/* video.js — Derslerdeki ve deney sayfalarındaki kısa, seslendirilmiş dikey videolar (v59).
   Liste veri/videolar.json'dadır; kaydı ve dosyaları araclar/video_ekle.js yazar, ders metni (dersler.json) değişmez.
   · Kendiliğinden oynamaz; sayfa açılınca yalnız kapak karesi gelir (preload="none"). Yer önceden ayrılır (stil.css).
   · Video oynayınca sesli okuma (ses.js) duraklar; sesli okuma ya da kısa konuşma başlayınca video duraklar.
   · Video dosyası ilk oynatmada iner; sw.js onu sürümden bağımsız 'urania-video' önbelleğine koyar. İnmemiş video
     bağlantı yokken oynatıcının yerinde bir notla gösterilir. */
(function () {
  'use strict';
  const U = window.Urania;
  const ONBELLEK = 'urania-video';                   // sw.js VIDEO ile aynı
  const YOL = /^video\/[a-z0-9.-]+$/;                // kayıttaki dosya adları yalnız kendi klasörümüzden
  let V = [], soz = null;

  /* Liste okunamazsa sayfalar videosuz açılır; söz hiç reddedilmez, sonra yeniden denenebilir */
  function yukle() {
    if (!soz) soz = U.veri('videolar').then(j => { V = (j && Array.isArray(j.videolar) ? j.videolar : []).filter(v => v && YOL.test(v.dosya) && YOL.test(v.kapak) && YOL.test(v.altyazi)); })
      .catch(e => { soz = null; console.warn('Videolar yüklenemedi: ' + e.message); });
    return soz;
  }

  function html(v) {
    const k = U.kacis, sn = Math.round(v.sure);
    const kaynak = (v.kaynaklar || []).filter(x => x && x.url);
    return `<figure class="video-kart" data-video="${k(v.kimlik)}">
      <div class="vd-cerceve"><video controls playsinline preload="none" width="${Number(v.en)}" height="${Number(v.boy)}" poster="./${k(v.kapak)}" src="./${k(v.dosya)}" aria-label="${k('Video: ' + v.baslik + ' ' + sn + ' saniye, sesli; Türkçe altyazısı oynatıcının menüsünde')}"><track kind="captions" srclang="tr" label="Türkçe" src="./${k(v.altyazi)}"></video>
        <div class="vd-not" role="status" hidden></div></div>
      <figcaption><b>${k(v.baslik)}</b> <span class="vd-sure">Video · ${sn} sn</span><span class="vd-acik">${k(v.aciklama)}</span>${kaynak.length ? `<span class="kucuk soluk">Kaynak: ${kaynak.map(x => `<a href="${U.guvenliUrl(x.url)}" target="_blank" rel="noopener">${k(x.ad)}</a>`).join(', ')}</span>` : ''}</figcaption></figure>`;
  }
  /* Dersin bölümü başlığıyla bulunur (araya bölüm eklenince video kaymasın). sira: bölümün kaçıncı paragrafından sonra
     (1'den); bölümde o kadar paragraf kalmadıysa son paragraftan sonra. */
  function dersHtml(ders, bolum, sira, toplam) {
    return V.filter(v => v.ders === ders && v.bolum === bolum && Math.min(v.paragraf, toplam) === sira).map(html).join('');
  }
  function deneyHtml(id) {
    const ls = V.filter(v => v.deney === id);
    return ls.length ? `<section class="dn-video" aria-labelledby="dnVideoBas"><h2 class="dn-bas" id="dnVideoBas">Videosu</h2>${ls.map(html).join('')}</section>` : '';
  }

  /* ---- Bağlantı yoksa: bozuk oynatıcı yerine not ---- */
  const CEVRIMDISI = 'Bağlantı yok. Bu video bu cihaza henüz inmediği için şimdi açılamıyor. Bağlantı varken bir kez izlersen sonra çevrimdışı da oynar.';
  function notGoster(v, metin) {
    const not = v.parentElement && v.parentElement.querySelector('.vd-not');
    if (!not) return;
    const odakta = document.activeElement === v;
    if (document.fullscreenElement === v) document.exitFullscreen().catch(() => { /* zaten çıktı */ });
    v.hidden = true;
    not.innerHTML = `<p>${U.kacis(metin)}</p><button type="button" class="dugme vd-yeniden">Yeniden dene</button>`;
    not.hidden = false;
    if (odakta) not.querySelector('button').focus({ preventScroll: true });
  }
  function notKaldir(v) {
    const not = v.parentElement.querySelector('.vd-not');
    if (not.hidden) return;
    not.hidden = true; not.innerHTML = '';
    v.hidden = false;
    delete v.dataset.yeniden;
    /* Hatalı oynatıcı baştan kurulur. load() değil: Chrome load()'da preload="none"a bakmadan indirmeye başlıyor; bağlantı
       dönünce video istenmeden iniyor, sunucuya o an ulaşılamazsa not geri gelip kalıyordu (v60). */
    v.setAttribute('src', v.getAttribute('src'));
  }
  function inmisMi(v) {
    if (!window.caches) return Promise.resolve(false);
    return caches.open(ONBELLEK).then(c => c.match(v.src)).then(r => !!r).catch(() => false);
  }
  const hepsi = () => [...document.querySelectorAll('.video-kart video')];
  /* Bağlantı yokken inmemiş ve başlamamış videoların yerine not konur (dokunup beklemek gerekmesin) */
  function bagla() {
    if (navigator.onLine !== false) return;
    hepsi().filter(v => !v.hidden && v.paused && !v.currentTime).forEach(v => inmisMi(v).then(inmis => {
      if (!inmis && navigator.onLine === false && v.isConnected && v.paused && !v.currentTime) notGoster(v, CEVRIMDISI);
    }));
  }

  const beklenen = new Set();   // service worker devralınca istenecek videolar (her biri bir kez)
  function durdur(haric) { hepsi().forEach(v => { if (v !== haric && !v.paused) v.pause(); }); }
  const bizimMi = e => !!(e.target && e.target.matches && e.target.matches('.video-kart video'));
  /* Ortam olayları kabarcıklanmaz: yakalama aşamasında tek dinleyici, sayfa yeniden çizilince de geçerli */
  document.addEventListener('play', e => {
    if (!bizimMi(e)) return;
    durdur(e.target);
    if (window.Ses) { Ses.duraklat(); Ses.sus(); }
    /* İlk ziyarette service worker sayfayı devralmadan başlayan video önbelleğe girmez: devralınca bir kez istenir */
    const sw = navigator.serviceWorker, adres = e.target.src;
    if (sw && !sw.controller && !beklenen.has(adres)) {
      beklenen.add(adres);
      sw.addEventListener('controllerchange', () => { fetch(adres).then(r => r.blob()).catch(() => { /* bağlantı koptu: sonraki izlemede iner */ }); }, { once: true });
    }
  }, true);
  document.addEventListener('error', e => {
    if (!bizimMi(e)) return;
    /* Ortada kopan oynatma (ör. service worker tam o sırada devraldı) bir kez kaldığı yerden yeniden kurulur;
       duraklatılmışsa duraklatılmış kalır */
    const v = e.target, t = v.currentTime, oynuyordu = !v.paused;
    if (t > 0 && navigator.onLine !== false && !v.dataset.yeniden) {
      v.dataset.yeniden = '1';
      v.load(); v.currentTime = t;
      const p = oynuyordu && v.play(); if (p) p.catch(() => { /* error olayı notu gösterir */ });
      return;
    }
    notGoster(v, navigator.onLine === false ? CEVRIMDISI : 'Video açılamadı. Bağlantını denetleyip yeniden dene.');
  }, true);
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.vd-yeniden'); if (!b) return;
    const v = b.closest('.vd-cerceve').querySelector('video');
    notKaldir(v); v.focus({ preventScroll: true });
    const p = v.play(); if (p) p.catch(() => { /* error olayı notu gösterir */ });
  });
  document.addEventListener('urania:ses', () => durdur());   // ses.js: okuma ya da kısa konuşma başladı
  window.addEventListener('hashchange', () => durdur());     // gizlenen bölümde ses sürmesin
  window.addEventListener('offline', bagla);
  window.addEventListener('online', () => hepsi().forEach(notKaldir));

  window.UraniaVideo = { yukle, dersHtml, deneyHtml, bagla };
})();
