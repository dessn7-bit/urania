# Bağımsız doğrulama: 28 Kasım 2026 haftası (A, B, C; 7 haber)

Doğrulayıcı bu haberleri yazmadı. Kaynaklar 28 Kasım 2026'da curl ile yeniden indirildi (User-Agent "urania-haber/1.0 (+https://github.com/dessn7-bit/urania)"): science.nasa.gov (blog, geçiş sayfası, görev sayfası), newsweek.com, techtimes.com, esa.int (makaleler, görsel sayfaları ve `https://www.esa.int/json/media/en/<id>` künyeleri: 402726, 273425, 402420, 402769), cnn.com, theregister.com, europeanspaceflight.com, space.com (2 haber), arxiv.org (2611.31385 abs + HTML tam metin), api.crossref.org (iki DOI), universemagazine.com, eso.org (eso2614, eso2607, eso2607a), docs.fcc.gov (DA-26-1273A1.pdf, DOC-427572A1.txt), geekwire.com, esawebb.org (weic2624, weic2624a), iopscience.iop.org (Temim vd. tam metin), universetoday.com, sci.news (2), noirlab.edu (noirlab2629, noirlab2629a), dailygalaxy.com. Bot denetimi aşılmadı, celestrak.org'a bağlanılmadı. Yedi görselin hepsi açılıp bakıldı.

## Şema denetimi (hepsi geçti)
| id | kelime | paragraf | ders id'leri | veri/haberler.json'da var mı | görsel dosyası |
|---|---|---|---|---|---|
| 2026-11-25-europa-clipper-dunya-yakin-gecis | 538 | 7 | d40, d37, d23 (var) | yok | var, 66 KB |
| 2026-11-23-bepicolombo-merkur-yorungesinde | 613 | 7 | d35, d23, d3 (var) | yok | var, 56 KB |
| 2026-11-25-hera-dimorphos-krater | 556 | 7 | d19, d23 (var) | yok | var, 158 KB |
| 2026-11-24-euclid-en-uzak-kuasar | 601 | 7 | d48, d46, d8 (var) | yok | var, 212 KB |
| 2026-11-26-eso-milyon-uydu-veri-merkezi | 639 | 7 | d23, d12, d24 (var) | yok | var, 199 KB |
| 2026-11-23-cas-a-toz-kabuk-birlesmesi | 567 | 7 | d6, d5, d2 (var) | yok | var, 234 KB |
| 2026-11-23-betta-baligi-bulutsusu | 370 | 6 | d6, d45, d47 (var) | yok | var, 232 KB |

Zorunlu alanlar tam; her haberde en az 2 bağımsız kaynak var, birincil kaynak ilk sırada; "kesin" olmayan tek haberde (Cas A) kesinlik_neden dolu. Aynı hikâye başka başlıkla yok (önceki bölümler 2026-10-27-hera-iki-asteroit, 2026-11-20-bepicolombo-mixs-ilk-isik, 2026-09-28-juice-dunya-yakin-gecis bunların devamı olarak doğru bağlanmış).

## Doğrulanan başlıca olgular (sorunsuz)
- Europa Clipper: 3 Aralık, 3.140–3.450 km, 15.14 EST = 20.14 UTC = 23.14 TSİ, 6.000 kg, Nisan 2030, Mars 884 km (1 Mart 2025), 14 Ekim 2024 / Kennedy, 2,9 milyar km, 30 m / basketbol sahası, 49 geçiş, "iki katından fazla" su, dokuz alet, E-THEMIS sekiz saatte bir, LRO/LAMP, Pappalardo/Leonard/Retherford sözleri: NASA blogu, geçiş ve görev sayfalarıyla birebir uyumlu. Görsel: "Credit: NASA/JPL-Caltech", blogda sanatçı çizimi olarak etiketli; görüntüde Güney Amerika var.
- BepiColombo: 16.51 / 18.24 UTC, 635 km, 37 dk, New Norcia, %77, 01.00 yerel (Darmstadt, CET) = 00.00 UTC = 03.00 TSİ, 75/58 saat, ek yanma yok, 9 (10) Aralık, MOSIF 16 Aralık, Mart/Nisan 2027, zayıf yakalanma ilki, Budnik/Tanco unvanları: ESA makalesiyle uyumlu. CNN'e atfedilen 28 dk, ~10.000 km, 1/6, ~20 dk, 27 Kasım (Cuma) basın toplantısı: CNN metninde var. Görsel künyesi (JSON 402726): creditsText "ESA", acknowledgementsText "ATG Europe", licenseText "CC BY-SA 3.0 IGO or ESA Standard Licence"; açıklamada "artist impression".
- Hera: 151 m / 730 m, 193,5 milyon km, stadyum büyüklüğünde krater, takla, yüzlerce kaya, Michel/Kueppers sözleri, 7 Kasım / 29 km / 2,7 m/piksel, puro biçimli yapı, Didymos'ta değişiklik yok, üç alet, 25–30 km, 12 cm/s, Aralık'ta ~13 km, Ocak 2027 küp uydular, 780 → 730 m düzeltmesi, tutulma görüntüsü: ESA sayfalarıyla uyumlu. Görsel künyesi (JSON 273425): copyrightText "ESA-Science Office", licenseText "CC BY-SA 3.0 IGO or ESA Standard Licence", yayın 11 Nisan 2024. Krater görüntülerinin (402769) künyesinde credits/licence alanları boş: kullanılmaması doğru karar.
- Euclid: z = 8,129 ± 0,005, 630 milyon yıl, ~39 milyon yıl / %6, 7,77 → ~660 milyon yıl (ESA Temmuz: 670), 18 Ocak (MOSFIRE), 12 Mayıs (HST), 15–16 Mayıs (LBT), 26 Haziran (NIRSpec), log M = 8,56 (≈363 milyon) ve 8,33–8,89 (≈214–776 milyon), Eddington oranı 0,12–0,44, merceklenme çekincesi, tohum yorumu, "daha parlak benzerleri bulunmayı bekliyor olabilir": arXiv HTML tam metniyle uyumlu. Crossref: journal-article, A&A 715, A356, published-online 2026-11-24, 198 yazar, lisans CC BY 4.0 ama content-version "am" (lisans alanını elle yazmamak doğru). "kesin" etiketi doğru (hakemli, yazarlar "unambiguously confirms" diyor). Görsel künyesi (JSON 402420): "ESA/Euclid/Euclid Consortium/NASA, Wolf et al. 2026", "CC BY-SA 3.0 IGO or ESA Standard Licence".
- ESO/FCC: DA 26-1273 (kabul ve yayım 25 Kasım), "GRANTED-IN-PART/DEFERRED-IN-PART – With Conditions", 500–1.002 km, 18,8–19,3 / 28,6–29,1 GHz, yalnız yedek ve acil TT&C, korumasız ve parazitsiz; kilometre taşları 2033/2035/2038/2040; 600 km üstü bertaraf muafiyeti ertelendi; 600 km altı uzay çöpü planı uygun; okyanus üzerine denetimli dönüş, tümüyle yanma; "kamu yararı", NSF eşgüdümü, atık ısı itirazı yetki dışı, atmosfer etkisi "speculative"; Kuiper (Amazon Leo), Viasat, AAS dilekçeleri DENIED; Carr'ın sözü; başka başvuruların incelenmesi; Space.com'da "third quarter of 2027": hepsi doğru. eso2614 (26 Kasım) Kaufer sözleri ve not [1], eso2607 (VLT, onlarca iz, %28, Rubin, 100.000, 7. kadir, not [4]) doğru. Görsel eso2607a: kredi "F. Kamphues, ESO/M. Kornmesser", 15 Ekim 2025, iki saat, ELT kubbesi, 22 km uzaktaki VLT lazerleri; ayrı lisans notu yok → ESO varsayılanı CC BY 4.0.
- Cas A: ApJL 1012(2) L26, 23 yazar, 23 Kasım, lisans (vor) CC BY 4.0; ~350 yaş, en genç Galaktik çekirdek çöküşü kalıntısı, MIRI MRS, GO 1947, Kasım 2022, P1 SiO2 (Ar), P3 karbon (Ne, CO), P2 Yeşil Canavar Mg2SiO4 (CSM), iki hilal, 13 M☉ dönen 1D modeller, yalnız kabuk birleşmeli modeller dört koşulu sağlıyor, 3D çekincesi: makale ve ESA/Webb ile uyumlu. 11.000 ışık yılı: Universe Today ve Sci.News'te var. Görsel weic2624a: kredi satırı birebir, tür "Observation", görüş alanı 5,38 × 4,91 yay dakikası. Kesinlik "ön sonuç / benzetim" tanıma uyuyor (ölçüm hakemli, ama başlıktaki sonuç Cas A için kurulmamış 1D modellerle nitel karşılaştırmaya dayanıyor; yazarlar 3D modellerle sınanması gerektiğini yazıyor). "kesin"e çevirmeyi önermiyorum.
- Betta: NOIRLab bülteni ve görsel sayfasıyla (Dec −52° 15′ 43,92″, 80,94 × 50,58 yay dakikası, g/N501/i/z = 473/501/784/926 nm, 570 MP, 1,4 M☉ / 20 km, ~6.800 ışık yılı, Karina–Yay kolu, Yerel Yıldızlararası Bulut, 2002 Gemini programı, DOE/Fermilab, kredi satırı) uyumlu. İstanbul hesabı doğru: 90 − 41 − 52,26 ≈ −3,3° (kırılma ~0,5° bunu değiştirmez); cisim İstanbul'dan doğmaz.

## Bulgular

### Düzeltilmeli

**1. 2026-11-24-euclid-en-uzak-kuasar, ozet[3] (4. paragraf), ilk cümle — düzeltilmeli**
- Sorun: Paragraf "Başlıktaki \"40 milyon yıl\" ne demek?" diye başlıyor, ama haberin kendi başlığında "40 milyon yıl" yok ("Euclid kendi rekorunu kırdı: Büyük Patlama'dan 630 milyon yıl sonrasından bir kuasar"). "40 milyon yıl" ESA bülteninin başlığında ("Euclid breaks own quasar record by 40 million years"). Okur bu başlığı görmüyor.
- Kanıt: haberin "baslik" alanı; https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-breaks-own-quasar-record-by-40-million-years (başlık).
- Düzeltme: "ESA'nın duyurusundaki \"40 milyon yıl daha eskiye\" ifadesi ne demek?"

**2. 2026-11-24-euclid-en-uzak-kuasar, gorsel.aciklama ve gorsel.alt — düzeltilmeli**
- Sorun: Kuasarın yeri yanlış veriliyor: "Ortanın biraz solundaki kırmızı nokta" (aciklama), "ortanın biraz solunda küçük, belirgin kırmızı bir nokta" (alt). İndirilen 1200×1200 görüntüde kırmızı nokta tam ortada (yaklaşık x = 600, y = 598). Sağ üstte daha büyük, kırmızı ikinci bir leke daha var; yanlış tarif okuru ona yönlendirebilir.
- Kanıt: ESA bülteni: "is the red dot in the centre of the image"; ESA görsel künyesi (JSON 402420) "Near the centre is a small but distinct red dot, marking the farthest quasar"; makale Şekil 1: kesit "centred on the quasar".
- Düzeltme: aciklama: "… Tam ortadaki küçük kırmızı nokta, kuasar J1504+6252 (Dún Aonghasa). …"; alt: "… tam ortada küçük, belirgin kırmızı bir nokta."

**3. 2026-11-23-cas-a-toz-kabuk-birlesmesi, ozet[5] (6. paragraf), 2. cümle — düzeltilmeli**
- Sorun: "Karbon tozu ise oksijenin karbon monoksite bağlanmasından sonra karbon arttığını gösteriyor." Bu cümle yanlış anlaşılıyor: karbon sonradan "artmıyor". Makaledeki koşul karbonun oksijenden bol olması (C/O > 1): oksijenin tamamı karbon monoksitte bağlandıktan sonra bile toz yapacak kadar karbon arta kalıyor.
- Kanıt: Temim vd. 2026, ApJL 1012, L26 (https://doi.org/10.3847/2041-8213/aea901), Tablo 3 notu: "C/O > 1 as a condition favorable to carbon dust formation after the available oxygen is locked up in CO"; Bölüm 5: "carbon-rich ejecta conditions with C/O > 1".
- Düzeltme: "Karbon tozu ise orada karbonun oksijenden bol olduğunu gösteriyor: Oksijenin tamamı karbonla birleşip karbon monoksite dönüştükten sonra bile geriye toz oluşturacak kadar karbon kalmış."

**4. 2026-11-26-eso-milyon-uydu-veri-merkezi, neden_onemli — düzeltilmeli**
- Sorun: "ESO'ya göre Temmuz 2026'da yörüngede çalışan uydu sayısı 14.000'in biraz üzerindeydi; izin verilen ağ bunun 70 katından fazla." ESO yalnızca "over 14 000" diyor. "Biraz" eklemesi kaynakta yok, "70 katından fazla" ise sayının 14.286'nın altında olmasını gerektiriyor ve kaynaktan doğrulanamıyor. ESO'nun dipnotu yalnızca ölü uydular ve çöple sayının 32.000'e çıktığını söylüyor; "çalışan" demiyor.
- Kanıt: https://www.eso.org/public/news/eso2607/ : "to over 14 000 today [1]"; dipnot [1]: "The number of satellites currently in orbit rises to 32 000 if dead satellites and debris are included."
- Düzeltme: "ESO'ya göre Temmuz 2026'da yörüngede (ölü uydular ve uzay çöpü sayılmadan) 14.000'den fazla uydu vardı; izin verilen ağ bunun yaklaşık 70 katı. Yerdeki teleskopların gelecekte ne kadar temiz görüntü alabileceği, bu ve benzeri kararlara bağlı."

**5. 2026-11-26-eso-milyon-uydu-veri-merkezi, ozet[0], 1. cümle — düzeltilmeli**
- Sorun: "(gökbilimcilerin deyişiyle \"takımyıldız\")". "Constellation" bir gökbilim terimi değil, uydu sektörünün ve düzenleyicilerin terimi (FCC: "NGSO constellation"). Ayrıca okur bunu gökteki takımyıldızlarla karıştırabilir; ders içerikleri "takımyıldız"ı yalnızca gökteki anlamıyla kullanıyor.
- Kanıt: FCC DA 26-1273 (https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf), "Non-geostationary satellite orbit (NGSO) constellation of 1,000,000 satellites"; ESO eso2614 "a constellation of one million satellites" (ESO bu kullanımı gökbilim terimi diye sunmuyor).
- Düzeltme: "… en çok bir milyon uydudan oluşacak bir uydu ağı (uzay sektöründe böyle ağlara İngilizce \"constellation\", yani \"takımyıldız\" deniyor; gökteki takımyıldızlarla ilgisi yok) için izin verdi." Bir başka seçenek, parantezi tümüyle kaldırmak.

**6. 2026-11-26-eso-milyon-uydu-veri-merkezi, ozet[2], 4. cümle — düzeltilmeli**
- Sorun: "Amazon'un Kuiper şirketi, Viasat ve Amerikan Astronomi Derneği'nin (AAS) iptal dilekçeleri reddedildi." Belgedeki dilekçeler "petition to deny", yani başvurunun reddedilmesi talebi. Henüz verilmiş bir izin olmadığı için ortada iptal edilecek bir şey yoktu; "iptal dilekçesi" hukuken yanlış.
- Kanıt: FCC DA 26-1273, Order para. 2: "petitions to deny filed by Kuiper Systems LLC (Amazon Leo), Viasat Inc. (Viasat), and the American Astronomical Society (AAS)"; sonuç: "… are DENIED."
- Düzeltme: "Amazon'un Kuiper şirketi, Viasat ve Amerikan Astronomi Derneği'nin (AAS) başvurunun reddedilmesini isteyen dilekçeleri kabul edilmedi."

**7. 2026-11-25-europa-clipper-dunya-yakin-gecis, ozet[4] (5. paragraf), 2. cümle — düzeltilmeli**
- Sorun: "jeokorona denen seyrek hidrojen örtüsüne". Jeokoronanın hidrojenden oluştuğu bilgisi gösterilen kaynakların hiçbirinde yok. NASA yalnızca "the outermost part of the atmosphere" diyor; hidrojen yalnızca Europa'nın koronası için geçiyor. Bilgi doğru olsa da kaynaksız. Yöntemdeki kural: "If you cannot confirm something, leave it out."
- Kanıt: NASA blogu (https://science.nasa.gov/blogs/europa-clipper/2026/11/25/nasas-europa-clipper-zooming-by-earth-on-way-to-jupiters-icy-moon/): "to study our planet's geocorona, the outermost part of the atmosphere, to better understand how atoms are escaping that region"; hidrojen yalnızca Retherford'un Europa sözünde geçiyor.
- Düzeltme: "… aynı anda Dünya atmosferinin en dış katmanına, jeokorona denen bölgeye bakacak; amaç atomların buradan uzaya nasıl kaçtığını anlamak."

**8. 2026-11-25-europa-clipper-dunya-yakin-gecis, ozet[5] (6. paragraf), 3. cümle — düzeltilmeli (Türkçe açıklık)**
- Sorun: "NASA'nın sözünü ettiği araç dürbün değil, görece büyük teleskop". Haber boyunca "araç" sözcüğü uzay aracı (Europa Clipper) anlamında kullanılıyor. Cümle ilk okumada "sözü edilen uzay aracı dürbün değil" gibi anlaşılıyor.
- Kanıt: Aynı paragrafın ilk cümlesi "Araç gökyüzünde görülebilecek mi?"; NASA blogu: "observable with relatively large hobby telescopes".
- Düzeltme: "NASA dürbünden değil, görece büyük amatör teleskoplardan söz ediyor; ajans bir parlaklık tahmini ya da gözlem saatleri de yayımlamadı."

### Öneri

**9. 2026-11-25-europa-clipper-dunya-yakin-gecis, neden_onemli — öneri**
- Sorun: "… gereken son hız artışı." Mars geçişi aracı hızlandırmadı, frenledi (haber bunu kendisi anlatıyor). Bu yüzden Dünya geçişi "son hız artışı" değil, tek hız artışı ve son kütleçekim yardımı. "Son" sözcüğünün kaynağı yalnızca Tech Times ("second and final gravity assist").
- Kanıt: NASA geçiş sayfası (https://science.nasa.gov/mission/europa-clipper/earth-flyby/): "Together, these two flybys give the spacecraft the energy it needs to arrive in 2030"; NASA blogu: Mars geçişi "pump the brakes".
- Düzeltme: "Bu geçiş, Europa Clipper'ın Jüpiter'e varmadan önceki son kütleçekim yardımı; NASA'ya göre Mars ve Dünya geçişleri birlikte aracın 2030'da varması için gereken enerjiyi sağlıyor. Dünya'da yapılan ayar ölçümleri, …" (ikinci cümle aynı kalabilir).

**10. 2026-11-23-bepicolombo-merkur-yorungesinde, ozet[3] (4. paragraf), 2–3. cümleler — öneri**
- Sorun: "olası olmayan bir zamanlama uyuşmazlığı" Türkçede "imkânsız" gibi okunuyor. Hemen ardından gelen "olasılığını sonradan altıda bir olarak hesapladı" cümlesiyle de çelişkili görünüyor (1/6 düşük bir olasılık değil).
- Kanıt: CNN (https://www.cnn.com/2026/11/27/science/bepicolombo-esa-jaxa-mercury): "an unlikely timing mismatch … It was only later that the ESA calculated a 1 in 6 chance of the glitch occurring."
- Düzeltme: "CNN'in aktardığı ayrıntılara göre bu iki parça arasında beklenmeyen bir zamanlama uyuşmazlığı, manevrayı kesen olağandışı güçlü bir komut üretti. Bu senaryo benzetimlerde vardı ama provalarda kullanılmamıştı; ESA bu hatanın çıkma olasılığını sonradan altıda bir olarak hesapladı."

**11. 2026-11-23-bepicolombo-merkur-yorungesinde, gorsel.kredi — öneri (biçim birliği)**
- Sorun: "ESA (Acknowledgements: ATG Europe)" ifadesi künyeyle uyumlu, ama yarı İngilizce. Aynı künye biçimindeki Plasma Observatory görselinde yalnızca "ESA" yazılmış. Yazarlar bu kararı doğrulayıcıya bıraktı.
- Kanıt: https://www.esa.int/json/media/en/402726 : creditsText "ESA", acknowledgementsText "ATG Europe".
- Düzeltme: CC BY-SA 3.0 IGO için zorunlu atıf "ESA". Teşekkür satırını da korumak için önerim "ESA (Teşekkür: ATG Europe)". Bu biçim, JUICE haberindeki "ESA/Juice/JMC (Teşekkür: Simeon Schmauß)" ile de tutarlı.

**12. 2026-11-23-bepicolombo-merkur-yorungesinde, ozet[1] ve ozet[5]; 2026-11-25-europa-clipper-dunya-yakin-gecis, ozet[3] — öneri (çeviri kuralı)**
- Sorun: Bazı cümleler basın metninin neredeyse birebir çevirisi. ESA'nın esa.int metinleri CC BY değil, NASA metinleri de yöntemdeki CC BY istisna listesinde yok. Örnekler: "Güvenli kip, beklenmedik bir durumla karşılaşan aracın kendini korumak için zorunlu olmayan bütün işleri durdurduğu bekleme hâlidir" (ESA: "a protective state designed to keep the spacecraft safe by ceasing all non-essential activities when it encounters unexpected conditions"); "Bu alet Europa'da sıcak bölgeleri izleyerek suyun yüzeye en yakın olduğu, hatta yüzeye fışkırmış olabileceği yerleri arayacak" (NASA: "track the moon's warm regions to determine where water is closest to — or may even have erupted onto — its surface"). Olgular doğru; sorun yalnızca anlatım.
- Düzeltme örneği: "Güvenli kip, bir sorun sezen aracın yalnızca hayati sistemlerini açık bırakıp yerden talimat beklediği koruma durumudur." ve "Bu alet Europa'da yüzeyin daha sıcak olduğu yerleri arayacak; bunlar, buzun altındaki suyun yüzeye en çok yaklaştığı, belki de yüzeye çıktığı noktaları gösterebilir."

**13. 2026-11-25-hera-dimorphos-krater ozet[0] ve 2026-11-24-euclid-en-uzak-kuasar ozet[0] — öneri (yazım)**
- Sorun: "Avrupa Uzay Ajansının (ESA)". Kurum özel adına gelen ek kesme işaretiyle ayrılır. Urania'nın önceki haberleri de bu biçimi kullanıyor (ör. 2026-11-19-plasma-observatory-secildi: "Avrupa Uzay Ajansı'na").
- Düzeltme: "Avrupa Uzay Ajansı'nın (ESA)".

**14. 2026-11-25-hera-dimorphos-krater, ozet[1], son cümle — öneri**
- Sorun: "Ekim sonunda iki asteroidi ilk kez ayrı ayrı görmüştü". Görüntü 18 Ekim'de çekildi, 27 Ekim'de yayımlandı (önceki haberimiz 2026-10-27-hera-iki-asteroit). "Ekim sonunda" yalnızca yayım tarihi için doğru.
- Düzeltme: "Hera Ekim'de iki asteroidi ilk kez ayrı ayrı görmüştü; şimdi ise ilk yakın görüntüler geldi."

**15. 2026-11-23-cas-a-toz-kabuk-birlesmesi, ozet[5] (6. paragraf), 4. cümle — öneri (açıklık)**
- Sorun: "gözlenen dört koşulun hepsini birden sağladı". Metin yalnızca iki koşulu anlatıyor (silisyumun magnezyumdan, karbonun oksijenden bol olması). Okur "dört koşul"un ne olduğunu bilmiyor.
- Kanıt: Temim vd., Tablo 3 ve Bölüm 5: SiO2 için Si/Mg > 1, argonca zenginlik, karbon tozu için C/O > 1, görece yüksek neon.
- Düzeltme: "Yalnızca kabuk birleşmesi geçirmiş modeller, gözlenen koşulların dördünü birden sağladı: bir bölgede silisyumun magnezyumdan bol olması ve argonun fazlalığı, öbüründe karbonun oksijenden bol olması ve neonun fazlalığı."

**16. 2026-11-23-cas-a-toz-kabuk-birlesmesi ozet[2] ve 2026-11-23-betta-baligi-bulutsusu ozet[1–3] — öneri (CC BY çevirisi ve atıf)**
- Sorun: Cas A haberinin 3. paragrafındaki yıldız evrimi anlatımı ("Bu yakıt bitince merkez büzülüp ısınır … Bu döngü merkezde demire kadar sürerken, dıştaki kabuklarda daha hafif elementler yanmaya devam eder. Her kabuğun bileşimi, yıldızın geçmişinin bir kaydıdır") ESA/Webb weic2624 metninin neredeyse birebir çevirisi. Betta haberinin 2–4. paragraflarının bir kısmı da NOIRLab bülteninin çevirisi (ör. bulutsu tanımı, Yerel Yıldızlararası Bulut cümlesi). İkisi de CC BY 4.0 olduğu için çeviri serbest, ama kaynak notlarında "çeviri yapılmadı" yazıyor. Cas A özetinde "ESA/Webb" atfı da yalnızca kaynak listesinde geçiyor (Betta'da "NOIRLab'ın anlatımına göre" var).
- Kanıt: https://esawebb.org/news/weic2624/ : "As hydrogen in the core runs out, the core contracts and heats until helium begins to fuse into heavier elements. This process repeats … (eventually stopping at iron) and lighter elements fusing in surrounding layers. This leads to multiple shells of elements that provide a record of a star's evolutionary history."; https://noirlab.edu/public/news/noirlab2629/ .
- Düzeltme: Cas A 3. paragrafa "ESA/Webb'in anlatımıyla," gibi açık bir atıf eklensin ya da paragraf kendi sözlerimizle yeniden yazılsın. Kaynak notlarındaki "çeviri yapılmadı" ifadesi düzeltilsin.

**17. 2026-11-23-cas-a-toz-kabuk-birlesmesi, ozet[0], 1. cümle — öneri (terim birliği)**
- Sorun: "Kassiopeia takımyıldızındaki". Urania'nın dersleri bu takımyıldıza "Kraliçe" diyor (veri/dersler.json: "Kraliçe takımyıldızı", "Yıl boyu batmayanlar: Büyük Ayı, Küçük Ayı ve Kraliçe"). Aynı cümlede "Kassiopeia" ile "Cassiopeia A" yan yana gelince karışıyor.
- Düzeltme: "… Kraliçe (Cassiopeia) takımyıldızındaki süpernova kalıntısı Cassiopeia A'nın (kısaca Cas A) …". Bir ek öneri: Cas A İstanbul'dan hiç batmaz (dik açıklık +58,8°), ama dürbünle görünürlüğü kaynaksız olduğu için "istanbul" alanının boş bırakılması doğru.

**18. 2026-11-23-cas-a-toz-kabuk-birlesmesi, baslik — öneri**
- Sorun: Başlık 93 karakter; yöntem "en çok ~90" diyor.
- Düzeltme: "Webb, Cassiopeia A'nın tozunda yıldız katmanlarının karıştığına dair iz buldu" (77 karakter) ya da "Cassiopeia A'nın tozu, patlayan yıldızın katmanlarının son anda karıştığına işaret ediyor".

**19. 2026-11-23-cas-a-toz-kabuk-birlesmesi, ozet[3] ve ozet[4] — öneri (Türkçe)**
- "Emekliye ayrılan Spitzer Uzay Teleskobu" yerine: "Görevi 2020'de sona eren Spitzer Uzay Teleskobu". Ancak 2020 yılı gösterilen kaynaklarda yok; ESA/Webb yalnızca "retired" diyor. Bu yüzden yılsız "Görevi sona ermiş Spitzer Uzay Teleskobu" daha güvenli.
- "İlk iki hedef \"ters şok\" bölgesinde." Bu ifade bir sıra varmış gibi okunuyor; makalede bu hedefler P1 ve P3. Düzeltme: "Hedeflerden ikisi \"ters şok\" bölgesinde."

**20. 2026-11-26-eso-milyon-uydu-veri-merkezi, ozet[5], son cümle — öneri**
- Sorun: Tırnak içindeki "kör etmez" ESO'dan alıntı gibi duruyor, ama ESO "does not saturate the detector" diyor.
- Kanıt: eso2607 not [4]: "A satellite below visual magnitude 7 ensures it does not saturate the detector of cameras like that of the Rubin Observatory."
- Düzeltme: "ESO'ya göre 7. kadirden sönük bir uydu, Rubin'inki gibi kameraların algılayıcısını aşırı ışıkla doyurmaz ve en karanlık gökte bile çıplak gözle görülmez."

**21. 2026-11-26-eso-milyon-uydu-veri-merkezi, ozet[1], 2. cümle — öneri (açıklık)**
- Sorun: "yörünge kabukları" tanımsız.
- Düzeltme: "Uydular, 500 ile 1.002 kilometre arasındaki yüksekliklerde, her biri 50 km kalınlığında katmanlara (\"yörünge kabukları\") yerleşecek; …" (FCC: "orbital shells each spanning 50 km at altitudes from 500 to 1,002 km").

**22. 2026-11-23-betta-baligi-bulutsusu, gorsel.alt — öneri**
- Sorun: "… kabaca halka biçimli geniş bir bulutsu". İndirilen görüntüde mavi iplikler iki ayrı öbek hâlinde görünüyor: solda ve sağda. Görme engelli bir okur için "halka" tarifi görüntüdekini doğru anlatmıyor.
- Düzeltme: "Sık yıldızlı bir arka plan önünde, solda ve sağda, yüzgeç gibi dalgalanan ince mavi gaz iplikleri; arka planda yer yer turuncu yıldızlar ve kahverengi puslu lekeler."

## Sayılar
- Toplam bulgu: 22. Bunların 8'i "düzeltilmeli" (1–8), 14'ü "öneri" (9–22).
- Görsel lisansı ve kredi satırları: 7 görselin 7'si künyeleriyle uyumlu; sanatçı çizimi ya da gerçek gözlem ayrımı 7 görselin 7'sinde doğru yapılmış. Euclid görselindeki yer tarifi yanlış (bulgu 2).
- Kesinlik etiketleri: 7 haberin 7'si tanımlara uygun.
