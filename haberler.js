/* haberler.js — "Haberler" bölümü: güncel astronomi haberleri, araştırmalar, uzay görevleri ve gökyüzü olayları.
   Veri: veri/haberler.json (her hafta güncellenir; yöntem arastirma/haberler/YONTEM.md). Her haber en az iki
   kaynakla doğrulanmış, sade Türkçeyle yazılmıştır. #haber/<kimlik> o haberi açar.
   Son ziyaretten sonra eklenen haberler "Yeni" rozeti alır; alt menüdeki Haberler sekmesinde de nokta görünür. */
(function () {
  'use strict';
  const U = window.Urania;
  let el = null, V = null;
  const TUR = {
    haber: { ad: 'Keşif', cogul: 'Keşifler' },
    arastirma: { ad: 'Araştırma', cogul: 'Araştırmalar' },
    gorev: { ad: 'Uzay görevi', cogul: 'Uzay görevleri' },
    gokyuzu: { ad: 'Gökyüzü', cogul: 'Gökyüzü' },
    gorsel: { ad: 'Haftanın görüntüsü', cogul: 'Görüntüler' },        // v48: APOD'dan, yalnız ajans kredili görseller
    etkinlik: { ad: 'Etkinlik', cogul: 'Etkinlikler' }               // v48: İstanbul'da halka açık gözlem etkinlikleri
  };
  const SIRA = ['hepsi', 'haber', 'arastirma', 'gorev', 'gokyuzu', 'gorsel', 'etkinlik'];
  const KESINLIK = { 'ön sonuç': 'Ön sonuç: henüz hakem değerlendirmesinden geçmedi ya da doğrulanmayı bekliyor', 'tartışmalı': 'Tartışmalı: bilim insanları bu sonuç üzerinde anlaşmış değil' };
  const AYLAR = new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const GUN = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const tarihAl = s => { const d = new Date(String(s || '') + 'T00:00:00Z'); return isNaN(d) ? null : d; };
  const gun = s => { const d = tarihAl(s); return d ? GUN.format(d) : ''; };
  const ayBasligi = s => { const d = tarihAl(s); if (!d) return ''; const t = AYLAR.format(d); return t.charAt(0).toLocaleUpperCase('tr-TR') + t.slice(1); };
  const kendi = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);

  function sonZiyaret() { return String(U.oku('haberSon', '') || ''); }
  function yeniMi(h, son) { return !!son && String(h.eklenme || '') > son; }

  /* Alt menüdeki sekmede nokta: son ziyaretten sonra eklenmiş haber var mı */
  function noktaGuncelle() {
    if (!V) return;
    const son = sonZiyaret();
    const var_ = !son ? false : V.haberler.some(h => yeniMi(h, son));
    document.querySelectorAll('[data-sekme="haber"]').forEach(a => a.classList.toggle('yeni-var', var_));
  }

  function linkler(ls) {
    return (ls || []).filter(k => k && k.url).map(k => `<a href="${U.guvenliUrl(k.url)}" target="_blank" rel="noopener">${U.kacis(k.ad)}</a>${k.tarih ? ` <span class="soluk">(${U.kacis(gun(k.tarih))})</span>` : ''}`).join(' · ');
  }
  function dersLinkleri(ls) {
    return (ls || []).filter(d => /^d\d{1,2}$/.test(d)).map(d => `<a href="#ders/${d}" data-ders="${d}">${U.kacis(dersAdlari[d] || ('Ders ' + d.slice(1)))}</a>`).join(' · ');
  }
  let dersAdlari = {};

  /* Görsel: yalnız serbest lisanslı resmî görseller, yerel kopya (img/haber/<kimlik>.jpg; CSP img-src 'self').
     Resim altında ne olduğu (gerçek gözlem mi, sanatçı çizimi mi) ve kredi/lisans yazar. Yüklenemezse figür gizlenir. */
  function gorselHtml(h) {
    const g = h.gorsel;
    if (!g || typeof g.dosya !== 'string' || !/^img\/haber\/[a-z0-9-]+\.jpg$/.test(g.dosya)) return '';
    return `<figure class="hb-gorsel"><img src="./${g.dosya}" alt="${U.kacis(g.alt || '')}" loading="lazy" decoding="async">
      <figcaption>${g.aciklama ? `<span class="okunur">${U.kacis(g.aciklama)}</span> ` : ''}<span class="hb-kredi">Görsel: ${g.kaynak_url ? `<a href="${U.guvenliUrl(g.kaynak_url)}" target="_blank" rel="noopener">${U.kacis(g.kredi || 'kaynak')}</a>` : U.kacis(g.kredi || '')}${g.lisans ? ' · ' + U.kacis(g.lisans) : ''}${g.apod && g.apod.url ? ` · <a href="${U.guvenliUrl(g.apod.url)}" target="_blank" rel="noopener">APOD, ${U.kacis(gun(g.apod.tarih))}</a>` : ''}</span></figcaption></figure>`;
  }
  /* Makale satırının eki: dergi, cilt ve sayfa, yayın tarihi, hakemli, lisans (Crossref'ten, haber_dogrula.py) */
  function makaleEk(mk) {
    const ls = [];
    if (mk.dergi) ls.push(U.kacis(mk.dergi) + (mk.cilt ? ' ' + U.kacis(mk.cilt) : '') + (mk.sayfa ? (mk.cilt ? ', ' : ' ') + U.kacis(mk.sayfa) : ''));
    /* yalnız ay biliniyorsa ay yazılır (gün uydurulmaz); yalnız basılı sayı tarihi varsa öyle belirtilir */
    if (mk.yayin_tarihi) ls.push(U.kacis(/^\d{4}-\d{2}$/.test(mk.yayin_tarihi) ? ayBasligi(mk.yayin_tarihi + '-01') : gun(mk.yayin_tarihi)) + (mk.yayin_tarihi_alan === 'published-print' ? ' (sayı tarihi)' : ''));
    if (mk.hakemli) ls.push('hakemli');
    if (mk.lisans && mk.lisans.ad) ls.push(mk.lisans.url ? `<a href="${U.guvenliUrl(mk.lisans.url)}" target="_blank" rel="noopener">${U.kacis(mk.lisans.ad)}</a>` : U.kacis(mk.lisans.ad));
    if (mk.doi) ls.push('DOI ' + U.kacis(mk.doi));
    return ls.length ? ` <span class="soluk">(${ls.join('; ')})</span>` : '';
  }
  /* Etkinlik bitti mi: bitiş günü (yoksa başlangıç) İstanbul saatiyle geçtiyse "Geçti" */
  function bugunIst() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  function gectiMi(h) { const e = h.etkinlik; if (!e) return false; const son = String(e.bitis || e.baslangic || '').slice(0, 10); return !!son && son < bugunIst(); }
  function etkinlikHtml(h) {
    const e = h.etkinlik; if (!e) return '';
    const tarih = gun(e.baslangic) + (e.bitis && String(e.bitis).slice(0, 10) !== String(e.baslangic).slice(0, 10) ? '–' + gun(e.bitis) : '');
    const satir = (ad, d) => d ? `<dt>${ad}</dt><dd>${d}</dd>` : '';
    return `<dl class="hb-etkinlik">${satir('Yer', U.kacis(e.yer || ''))}${satir('Tarih', U.kacis(tarih))}${satir('Saat', U.kacis(e.saat || ''))}${satir('Başvuru', U.kacis(e.basvuru || ''))}${satir('Ücret', U.kacis(e.ucret || ''))}${e.kaynak_url ? satir('Duyuru', `<a href="${U.guvenliUrl(e.kaynak_url)}" target="_blank" rel="noopener">${U.kacis(e.kaynak_ad || 'resmî sayfa')}</a>`) : ''}</dl>`;
  }
  function kartHtml(h, son) {
    const tur = TUR[h.tur] || TUR.haber;
    const p = Array.isArray(h.ozet) ? h.ozet : [String(h.ozet || '')];
    const kes = kendi(KESINLIK, h.kesinlik) ? `<span class="rozet uyari" title="${U.kacis(KESINLIK[h.kesinlik])}">${U.kacis(h.kesinlik === 'ön sonuç' ? 'Ön sonuç' : 'Tartışmalı')}</span>` : '';
    const m = h.makale && h.makale.url ? `<p class="hb-makale okunur"><b>Makale:</b> ${U.kacis(h.makale.yazarlar || '')}${h.makale.yazarlar ? ', ' : ''}<a href="${U.guvenliUrl(h.makale.url)}" target="_blank" rel="noopener">${U.kacis(h.makale.baslik || 'makale')}</a>${makaleEk(h.makale)}</p>` : '';
    /* v48: makale durumu güncellemesi (araclar/haber_dogrula.py) kartta görünür */
    const gn = (Array.isArray(h.guncellemeler) ? h.guncellemeler : []).filter(n => n && n.metin).map(n => `<p class="hb-guncelleme okunur">${U.kacis(n.metin)}</p>`).join('');
    const gecti = h.tur === 'etkinlik' && gectiMi(h);
    return `<article class="haber${gecti ? ' hb-gecti' : ''}" id="h-${U.kacis(h.id)}" data-id="${U.kacis(h.id)}" data-tur="${U.kacis(h.tur)}">
      <p class="hb-ust"><span class="rozet">${U.kacis(tur.ad)}</span>${kes}${gecti ? '<span class="rozet hb-gecti-rozet">Geçti</span>' : ''}${yeniMi(h, son) ? '<span class="rozet iyi">Yeni</span>' : ''}<time datetime="${U.kacis(h.tarih)}">${U.kacis(gun(h.tarih))}</time></p>
      <h2 class="okunur">${U.kacis(h.baslik)}</h2>
      ${gn}
      ${gorselHtml(h)}
      ${etkinlikHtml(h)}
      <p class="hb-giris okunur">${U.kacis(p[0] || '')}</p>
      <details class="hb-ac">
        <summary><span class="hb-ac-yazi">Devamını oku</span></summary>
        <div class="hb-ic">
          <div class="dinle hb-ses" role="group" aria-label="Haberi dinle"></div>
          ${p.slice(1).map(x => `<p class="okunur">${U.kacis(x)}</p>`).join('')}
          ${h.neden_onemli ? `<div class="hb-kutu okunur"><b>Neden önemli?</b> ${U.kacis(h.neden_onemli)}</div>` : ''}
          ${h.istanbul ? `<div class="hb-kutu hb-istanbul okunur"><b>İstanbul'dan:</b> ${U.kacis(h.istanbul)}</div>` : ''}
          ${m}
          ${h.ilgili_dersler && h.ilgili_dersler.length ? `<p class="hb-ders"><b>İlgili dersler:</b> ${dersLinkleri(h.ilgili_dersler)}</p>` : ''}
          <p class="kaynak">Kaynaklar: ${linkler(h.kaynaklar)}</p>
        </div>
      </details>
    </article>`;
  }

  function filtre() { const f = U.oku('haberFiltre', 'hepsi'); return f === 'hepsi' || kendi(TUR, f) ? f : 'hepsi'; }

  let oturumSon = null;    // bu oturumda bölüm ilk açıldığındaki son ziyaret: "Yeni" rozetleri oturum boyunca kalır
  function ciz() {
    const son = oturumSon;
    const f = filtre();
    const ls = V.haberler.filter(h => f === 'hepsi' || h.tur === f);
    const sayi = t => V.haberler.filter(h => t === 'hepsi' || h.tur === t).length;
    let ay = '', govde = '';
    ls.forEach(h => {
      const a = ayBasligi(h.tarih);
      if (a !== ay) { govde += `<h2 class="unite-bas hb-ay">${U.kacis(a)}</h2>`; ay = a; }
      govde += kartHtml(h, son);
    });
    el.innerHTML = `<h1>Haberler</h1>
      <p class="alt-baslik">Güncel astronomi haberleri ve araştırmalar, sade Türkçeyle. Her hafta güncellenir${V.guncelleme ? '; son güncelleme ' + U.kacis(gun(V.guncelleme)) : ''}.</p>
      <div class="cip-grup hb-filtre" role="group" aria-label="Haber türü">
        ${SIRA.filter(t => t === 'hepsi' || sayi(t)).map(t => `<button type="button" class="dugme" data-f="${t}" aria-pressed="${t === f}">${t === 'hepsi' ? 'Tümü' : TUR[t].cogul} <span class="soluk">${sayi(t)}</span></button>`).join('')}
      </div>
      <div class="hb-liste">${govde || '<p class="bos">Bu türde haber yok.</p>'}</div>
      <p class="kaynak hb-not">Her haber en az iki kaynakla doğrulanır. “Ön sonuç”: henüz hakem değerlendirmesinden geçmemiş makaleler (ön baskılar), yazarlarının aday ya da olası diye sunduğu bulgular, benzetime dayanan ya da bağımsız olarak doğrulanmamış sonuçlar. Makalelerin yayın durumu her hafta Crossref ve arXiv'den denetlenir. Altı noktalı çizili sözcüklere dokununca Astro sözlükteki tanımı açılır.</p>`;
  }

  /* Bir haber açılınca: sözlük işaretleri ve sesli okuma o habere bağlanır */
  function acildi(art) {
    const d = art.querySelector('details.hb-ac');
    const yazi = art.querySelector('.hb-ac-yazi');
    if (yazi) yazi.textContent = d.open ? 'Kapat' : 'Devamını oku';
    if (!d.open) return;
    if (!art.dataset.isaretli && window.Sozluk && typeof window.Sozluk.isaretle === 'function') {
      art.dataset.isaretli = '1';
      try { window.Sozluk.isaretle(art); } catch (e) { /* sözlük isteğe bağlı */ }
    }
    if (window.Ses && window.Ses.bagla) {
      const c = art.querySelector('.hb-ses');
      if (c) window.Ses.bagla(art, c, 'haber ' + art.dataset.id, { dugme: 'Haberi dinle' });
    }
  }

  function ac(id) {
    const art = el.querySelector(`article.haber[data-id="${CSS.escape(id)}"]`);
    if (!art) return false;
    const d = art.querySelector('details.hb-ac');
    if (!d.open) { d.open = true; acildi(art); }
    requestAnimationFrame(() => art.scrollIntoView({ block: 'start' }));
    return true;
  }

  /* v61: liste önbellekten hemen gösterilir, tazesi arkada ağdan sorulur (sw.js "?taze" isteğini hep ağa sorar ve saklar);
     böylece yeni haber, uygulamanın yeni sürümü beklenmeden görünür. Service worker yoksa liste zaten ağdan gelmiştir. */
  const sirala = v => { v.haberler.sort((a, b) => String(b.tarih).localeCompare(String(a.tarih)) || String(b.eklenme).localeCompare(String(a.eklenme))); return v; };
  let tazeSoz = null, tazeAn = 0, bekleyen = null;
  function tazeAl() {
    if (!navigator.serviceWorker || !navigator.serviceWorker.controller || navigator.onLine === false) return Promise.resolve(null);
    if (!tazeSoz || Date.now() - tazeAn > 5 * 60e3) {
      tazeAn = Date.now();
      tazeSoz = fetch('./veri/haberler.json?taze').then(r => (r.ok ? r.json() : null)).then(j => (j && Array.isArray(j.haberler) ? sirala(j) : null))
        .then(j => { setTimeout(() => { const c = navigator.serviceWorker.controller; if (c) c.postMessage('temizle'); }, 4000); return j; })   // eski listenin o sırada yüklenen görselleri de elensin
        .catch(() => { tazeSoz = null; return null; });   // bağlantı yok: eski liste durur, sonra yeniden denenir
    }
    return tazeSoz;
  }
  /* Okuyanın altından liste çekilmez: açık haber, aşağı kaydırılmış sayfa ya da listede odak varsa önce düğme çıkar */
  const okunuyor = () => !!el.querySelector('details.hb-ac[open]') || (!el.hidden && window.scrollY > 200) || (el.contains(document.activeElement) && document.activeElement.tagName !== 'H1');
  function tazeUygula() { V = bekleyen; bekleyen = null; ciz(); goster(el, location.hash.split('/').slice(1).join('/')); }
  function tazele() {
    tazeAl().then(y => {
      if (!y || !V || JSON.stringify(y) === JSON.stringify(V)) return;
      bekleyen = y;
      if (!okunuyor()) { tazeUygula(); return; }
      if (el.querySelector('.hb-taze')) return;
      el.querySelector('.hb-filtre').insertAdjacentHTML('beforebegin', '<p class="hb-taze" role="status"><button type="button" class="dugme dolu">Haber listesi yenilendi, göster</button></p>');
      el.querySelector('.hb-taze button').addEventListener('click', () => { tazeUygula(); window.scrollTo(0, 0); });
    });
  }

  async function ilk(kok) {
    el = kok;
    el.innerHTML = '<p class="bos">Haberler yükleniyor…</p>';
    try { V = await U.veri('haberler'); }
    catch (e) { el.innerHTML = '<div class="hata-kutu" role="alert">Haberler yüklenemedi: ' + U.kacis(e.message) + '. Başka bir sekmeye geçip dönünce yeniden denenir.</div>'; return false; }
    if (!Array.isArray(V.haberler)) V.haberler = [];
    if (oturumSon === null) oturumSon = sonZiyaret();
    sirala(V);
    U.veri('dersler').then(D => { (D.dersler || []).forEach(x => { dersAdlari[x.id] = x.baslik; }); el.querySelectorAll('.hb-ders a[data-ders]').forEach(a => { a.textContent = dersAdlari[a.dataset.ders] || a.textContent; }); }).catch(() => {});
    el.addEventListener('click', e => {
      const b = e.target.closest('.hb-filtre button'); if (!b) return;
      U.yaz('haberFiltre', b.dataset.f);
      if (bekleyen) { V = bekleyen; bekleyen = null; }
      ciz();
    });
    el.addEventListener('error', e => { const t = e.target; if (t && t.matches && t.matches('.hb-gorsel img')) t.closest('figure').hidden = true; }, true);   // çevrimdışı ya da eksik görsel
    el.addEventListener('toggle', e => { const art = e.target.closest && e.target.closest('article.haber'); if (art && e.target.matches('details.hb-ac')) acildi(art); }, true);
    ciz();
    goster(el, location.hash.split('/').slice(1).join('/'));
  }
  function goster(kok, param) {
    if (!V) return;
    if (el.hidden) { noktaGuncelle(); return; }   // taze liste, kullanıcı başka sekmedeyken geldi: görülmüş sayılmaz
    if (bekleyen && !okunuyor()) { tazeUygula(); return; }
    if (!bekleyen) tazele();
    /* Bozuk % dizisi (#haber/%E0%A4) bölümü hata kutusuna düşürmesin; haber açılmaz, liste görünür (A4-10) */
    if (param) { let id = null; try { id = decodeURIComponent(param); } catch (e) { id = null; } if (id) ac(id); }
    /* Bu ziyaret görüldü: "Yeni" rozetleri sayfada kalır, bir sonraki ziyarette kalkar; sekmedeki nokta hemen söner */
    if (V.guncelleme && sonZiyaret() !== V.guncelleme) U.yaz('haberSon', V.guncelleme);   // ilk ziyarette hiçbir şey "yeni" sayılmaz
    noktaGuncelle();
  }
  /* Açılıştan biraz sonra (ilk çizim bittikten) yeni haber var mı diye bakılır */
  setTimeout(() => {
    const isaretle = v => {
      const son = sonZiyaret();
      if (!son || !v) return;
      const var_ = (v.haberler || []).some(h => yeniMi(h, son));
      document.querySelectorAll('[data-sekme="haber"]').forEach(a => a.classList.toggle('yeni-var', var_));
    };
    U.veri('haberler').then(v => { isaretle(v); return tazeAl(); }).then(isaretle).catch(() => {});
  }, 2500);

  U.modul('haber', { ilk, goster });
})();
