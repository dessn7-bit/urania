# Bağımsız doğrulama: 12 Aralık 2026 haftası (A, B, C, D; 8 yeni haber)

Doğrulayıcı bu haberleri yazmadı. Kaynaklar 12 Aralık 2026'da curl ile yeniden indirildi. User-Agent "urania-haber/1.0 (+https://github.com/dessn7-bit/urania)" kullanıldı, başlıklarda e-posta yok. Yazarların kaynak notları yalnız ipucu olarak kullanıldı; her bilgi kaynağın kendisinde arandı.

İndirilen siteler:
- **NASA ve Roman:** nasa.gov (Roman bülteni 26-101); science.nasa.gov (Roman galaksi merkezi yazısı, görsel sayfası `asset/roman/galactic-center`, Chandra MG B2016+112 bülteni, IMAP yazısı); space.com (Roman); phys.org (Universe Today'in Roman, Asteroit Enstitüsü ve IMAP yazıları).
- **ESA ve BepiColombo:** esa.int (Roman yazısı; BepiColombo varış yazısı, canlı güncellemeler, 4 Aralık ön haberi, SIMBIO-SYS görsel sayfası); isas.jaxa.jp; dlr.de; devdiscourse.com (Reuters metni); earthsky.org.
- **Rubin:** noirlab.edu (noirlab2631 bülteni ve noirlab2631o görsel sayfası); slac.stanford.edu; cooperativa.cl; pauta.cl; b612foundation.org.
- **RUBIES:** eso.org (eso2615 ve eso2615b); diyphotography.net; eurekalert.org (DTU bülteni).
- **MG B2016+112:** chandra.harvard.edu (doubleagn görsel sayfası, image_use.html); cp24.com (CNN metni).
- **IMAP:** svs.gsfc.nasa.gov (15125, 5693); universetoday.com; universemagazine.com.
- **3I/ATLAS ve STORM 58:** frontiersin.org (3I/ATLAS makalesinin tam metni); eurekalert.org (CSIC ve CfA bültenleri); sci.news; popsci.com; sciencealert.com.
- **arXiv:** 2606.21361 abs + HTML, 2409.03829 abs, 2609.38590 abs + HTML, 2609.31826 abs + HTML (v2), 2612.13875 abs + HTML. İstekler arasında en az 3 s beklendi.
- **Crossref `works/{doi}`:** 5 DOI.
- **Web araması:** 3 kez yapıldı (Rubin'in "50.000" sayısı, RUBIES ikinci kaynağı, DIYPhotography metninin kökeni).

Erişilemeyen ve kullanılmayanlar: iopscience.iop.org (MUSE makalesinin dergi sayfası) 403 verdi; engel aşılmaya çalışılmadı. Onun yerine Crossref'teki dergi sürümü (VoR) özeti kullanıldı. Bot denetimi aşılmadı, celestrak.org'a bağlanılmadı. Sekiz görselin hepsi Read aracıyla açılıp bakıldı.

## Şema denetimi (hepsi geçti)
| id | kelime | paragraf | başlık (karakter) | ders id'leri | kaynak | veri/haberler.json'da var mı | görsel dosyası |
|---|---|---|---|---|---|---|---|
| 2026-12-07-roman-ilk-goruntuler | 648 | 7 | 84 | d12, d47, d13 (var) | 5 | yok | var, 215 KB |
| 2026-12-11-rubin-acilis-toreni | 566 | 7 | 86 | d12, d19, d50 (var) | 6 | yok | var, 202 KB |
| 2026-12-10-rubies-olu-gokada-gaz | 590 | 7 | 80 | d7, d8, d46 (var) | 5 | yok | var, 26 KB |
| 2026-12-09-mg-b2016-kara-delik-cifti | 596 | 7 | 77 | d46, d48, d16 (var) | 5 | yok | var, 101 KB |
| 2026-12-10-bepicolombo-iki-arac-ayrildi | 648 | 7 | 78 | d35, d23 (var) | 7 | yok | var, 7 KB (683×384, kaynak dosya bu boyutta) |
| 2026-12-08-imap-helyosfer-yeni-yapilar | 692 | 7 | 80 | d4, d14 (var) | 6 | yok | var, 99 KB |
| 2026-12-09-storm-58-aday-dis-aylar | 546 | 6 | 84 | d13, d40, d14 (var) | 4 | yok | var, 70 KB |
| 2026-12-10-3i-atlas-karbonlu-kondrit | 582 | 7 | 79 | d42, d43, d2 (var) | 4 | yok | var, 211 KB |

Zorunlu alanların hepsi var. Şemada olmayan alan yok. "kesin" olmayan üç haberin üçünde de kesinlik_neden dolu.

Aynı hikâye başka bir başlıkla da yayımlanmamış. veri/haberler.json'da "roman", "rubin", "mio", "3i/atlas" araması yapıldı. Çıkan haberler başka olayları anlatıyor: Roman'ın fırlatılışı, Rubin'in cüce gezegen adayı, BepiColombo'nun MTM ayrılması, MIXS ve yörüngeye giriş, JUICE'taki yan cümle. Metindeki iç göndermeler de gerçekten var olan haberlere gidiyor (2026 ED138, BepiColombo'nun önceki adımları).

IMAP haberi (692 kelime) üst sınıra çok yakın. Bir ekleme yapılırsa 700 sınırı aşılabilir.

## Yazarların sorduğu konularda kararlar
- **Rubin "yaklaşık 50.000 asteroit".** Bu sayı yalnızca gözlemevi tarafındaki kaynaklarda var: NOIRLab bülteni, noirlab2631o görsel sayfası ("As of 8 December 2026, Rubin's asteroid discoveries have reached almost 50,000") ve SLAC'ın aynı bülteni. Web aramasında bağımsız bir kaynak bulunamadı. Üstelik bülten aynı cümlede "hundreds of thousands of main-belt asteroids" diyerek kendi toplamıyla çelişiyor. Resmî kurum açıklaması olduğu ve metinde "gözlemevine göre" diye atfedildiği için metinde kalabilir. YÖNTEM'e göre birincil kaynak yeterli; ikinci kaynak şartı haberin bütünü için aranıyor. Yine de başlığa taşınmamalı (öneri 5).
- **BepiColombo'nun ayrılma yüksekliği.** ESA'nın varış yazısında 8.847 km yazıyor; Reuters da ESA'ya atfederek 5.497 mil (8.847 km) veriyor. DLR ise "approximately 11,640 kilometres" diyor. Metin değeri "ESA'ya göre" diye veriyor ve ESA görevin yürütücü ajansı. Bu yüzden ESA değerini kabul ediyorum. DLR sayısı büyük olasılıkla başka bir yörünge değeri; bulgu yazmadım.
- **IMAP'in etiketi ve veri süresi.** Sonuçlar AGU toplantısında sunuldu. Universe Magazine "have not yet undergone peer review" diyor. YÖNTEM'deki "hakem" tanımı konferans sunumunu da kapsıyor ("conference abstract"); dolayısıyla "ön sonuç / hakem" doğru. "makale" alanı yok, bu yüzden haber_dogrula.py etiketi kendiliğinden değiştirmeyecek. Makaleler çıkınca etiket elle değiştirilmeli; bunu haftalık rapora not olarak yazın. Veri süresi konusunda çelişki yok: NASA "Results from the first six months" diyor. Universe Today'in "working for about 12 months" ifadesi aracın ne kadar süredir çalıştığını anlatıyor. Metin birincil kaynağı izliyor, doğru.
- **MG B2016+112'nin kara delik kütleleri.** Dergi sayfası 403 verdi. Crossref'teki dergi sürümü (VoR) özetinde değerler arXiv v2 ile aynı: "≳5.5 × 10^6, ≳6.3 × 10^6, ≳4.8 × 10^6 M⊙". NASA'nın "at least ten million" ifadesi makaleyle uyuşmuyor. Metnin makaleyi izlemesi ve farkı açıkça söylemesi doğru. Ufak bir netleştirme öneriyorum (öneri 13).
- **Chandra görselinin lisansı.** chandra.harvard.edu/photo/image_use.html şöyle diyor: "For Chandra content, no claim to copyright is being asserted … may be used in accordance with NASA guidelines". Telif uyarısı yalnız "non-NASA data" içeren görseller için. Bu görseldeki kızılötesi veri Hubble'ın: "NASA/ESA/STScI/Univ. of Arizona". Hubble, NASA ile ESA'nın ortak görevi. ESA/Hubble malzemesi zaten CC BY 4.0, yani her durumda serbest. Telif sahibi olarak üçüncü bir kişi ya da kurum yazılmamış. Kredi satırı görsel sayfasındaki ve NASA bültenindeki satırla harfi harfine aynı. Bulgu yok.
- **3I/ATLAS: "aday" mı, "tartışma" mı?** Kaynağın kendi dili olasılık bildiriyor: özette "may be similar, but not identical", sonuçta "our preliminary approach", ayrıca "even a perfect match … does not allow us to draw a conclusion on the composition". Bu, YÖNTEM'deki "possible / may" ölçütüne uyuyor. Metal tanelerinin dışarıdan eklenmiş olabileceği fikri ise benzerliğin varlığına değil, nedenine dair bir seçenek. Yazarlar arasında açık bir anlaşmazlık da yok. Bu yüzden "aday" doğru; "tartisma" gerekmez.
- **STORM 58'de tek kaynaklı ayrıntılar.** "Yaklaşık yüzde 30 daha sığ" bilgisi makalenin özetinde var. "En az üç geçiş" bilgisi yalnız CfA bülteninde var; metinde "Ekibin duyurusuna göre" diye atfedilmiş. A ile D'nin aynı adayın iki geçişi olduğu, 3/5/7 Dünya yarıçaplık "most probable" değerler, 0,82/1,5/3 günlük dönemler, 0,5–10 Dünya kütlesi ve 1.100 au'luk izdüşüm uzaklığı makalede birebir var. ScienceAlert de 3/5/7, 0,8/1,5/3 gün, yarım–10 Dünya kütlesi ve toz topaklarının asimetrik olması bilgilerini bağımsız olarak veriyor. Hepsi kabul edilebilir.

## Doğrulanan başlıca olgular (sorunsuz)
- **Roman.**
  - **NASA bülteni:** Yedi görünüm, 7 Aralık'ta AGU'da tanıtıldı. Fırlatma 30 Ağustos. En büyük görüntü 10 milyar pikselden fazla. Karina görüntüsü milyar pikseli aşıyor, 9 saatte çekildi; önceki teleskoplarla bir aydan uzun sürerdi; yaklaşık 19.000 ışık yılı kare. Büyük Macellan Bulutu kalibrasyon için hedeflendi: yaklaşık 28 saat, sekiz filtrenin hepsi, 2,5 TB, 10–15 milyon yıldız. Beta Car (Miaplacidus) 113 ışık yılı uzakta, çıplak gözle görülüyor; "lacks bright planets or a dusty disk" olduğu için seçildi. Fornax A 65 milyon ışık yılı uzakta; kabuklar tek tek yıldızlardan oluşuyor; birleşme yaklaşık 3 milyar yıl önce başlamış. Abell 3128 800 milyon ışık yılı uzakta ve tayf içeren tek görüntü. Samanyolu merkezi 28 görüş alanından birleştirildi, 300 milyon yıldız içeriyor. Orion sekiz görüş alanı, 10 saat. Tam bilim gözlemleri "by Friday, Jan. 1, 2027". Yer istasyonları New Mexico, Avustralya ve Japonya'da; günde 1,4 TB.
  - **NASA galaksi merkezi yazısı:** McEnery'nin "under a day" ve odak ayarı sözleri. Galaksi merkezi başlangıçta devreye alma planında yoktu. Tarama 438 gün sürecek, 12 dakikada bir görüntü. Mars–Jüpiter kütle aralığı, Venüs–Neptün uzaklık aralığı, serseri gezegenler, 100.000 geçiş gezegeni. Herbig-Haro cismi "a newborn star ejecting jets".
  - **Space.com:** Isaacman'ın "at least 100 times" sözü, 300 megapiksel, dolunaydan geniş alan, devreye alma süreci, 22 yıllık yakıt.
  - **ESA:** Bethan James'in "count individual photons" sözü ve dedektörlerin ESA'dan geldiği.
  - **Görsel:** Kredi satırı görsel sayfasındaki satırla aynı. Görüntüde kenarlarda basamaklı mozaik sınırları, ortada turuncu çekirdek ve koyu toz var; alt metin ve açıklama görüntüyle uyumlu.
- **Rubin.**
  - **NOIRLab bülteni:** 11 Aralık; NSF ve DOE ortak duyurusu; 8,4 m teleskop ve 3,2 gigapiksel kamera; LSST Haziran 2026'da başladı; her gece milyonlarca uyarı; NOIRLab ve SLAC işletiyor. Blum: fikir Cerro Tololo'da doğdu. Sarrao: "one year of commissioning". Euclid Derin Alanı Güney yaklaşık 200 pozdan oluşuyor ve Skyviewer'a eklendi. Asteroit keşiflerinin binlercesi Neptün ötesi cisimler ve Truva asteroitleri. Vera Rubin karanlık madde için ilk ikna edici kanıtı bulmuştu.
  - **Cooperativa:** Kast, Lincolao, Judd ve Isaacman törendeydi; yaklaşık 800 milyon dolar; aynı bölgeler üç günde bir görüntüleniyor; ALeRCE yapay zekâyla uyarı sınıflandırıyor.
  - **Pauta:** Kast'ın "fotoğraf / film" sözleri.
  - **B612:** Yaklaşık 6.200 yeni cisim; 12.000–13.000 cisim daha önce bulunmuştu; olağan yöntem aynı gecede iki tespit gerektiriyor; 2025 OD743 250 m ve 4,5 milyon km; en az bir yüzyıl çarpma riski yok; 2025 NQ585 iç Oort Bulutu'ndan geliyor gibi.
  - **Universe Today:** Veri Temmuz 2025'te toplandı. 4.825 cisim MPC tarafından doğrulandı.
  - **Görsel:** Tür "Artwork". Kredi "NSF–DOE Vera C. Rubin Observatory/NOIRLab/SLAC/AURA". Ayrıca bir lisans notu yok, bu yüzden NOIRLab'ın genel CC BY 4.0 kuralı geçerli. Renk açıklaması (turkuaz yeni, koyu mavi bilinen) ve balıkgözü bakış sayfayla uyumlu.
- **RUBIES-UDS-QG-z7.**
  - **Makale (arXiv özeti ve tam metni):** z = 7,27; [CII] 158 µm; gözlenen dalga boyu 1,3 mm; [CII] gaz yarıçapı 8 ± 3 kpc, yıldız yarıçapı 209 pc; ışığın yaklaşık %70'i haleden geliyor; toz algılanmadı; log Mmol = 9,53 (yaklaşık 3,4 milyar Güneş kütlesi), f ≈ %20; yaklaşık 10 kat gaz-fakir; hale gökadanın yaklaşık iki katı gaz taşıyor; yaklaşık −100 km/s maviye kayma; Mg II dışa akışı "tentative"; "no clear signs of ongoing strong nuclear activity"; birleşme izi yok; gaz "unlikely to escape"; yaklaşık 100 milyon yıllık zaman ölçeği.
  - **ESO bülteni:** 700 milyon yıl, %5, 2024'te keşfedildi, yıldızlardan yaklaşık 40 kat uzağa yayılan gaz, Pensabene ve Valentino'nun sözleri. Alıntıların çevirisi CC BY kuralına uygun ve "kaynak: ESO" yazılmış. ESO bülteni "accepted for publication" diyor; Crossref'e göre makale 10 Aralık 2026'da çevrimiçi yayımlandı (journal-article, lisans yalnız "am"). "kesin" etiketi uygun.
  - **Görsel:** Kredi ESO görsel sayfasındaki satırla aynı (CC BY 4.0).
- **MG B2016+112.**
  - **NASA bülteni:** 570 ışık yılı; evren yaklaşık 2 milyar yaşında; iki makale; Schwartz (CfA); 2021 sonucu; jet olasılığı; "not bound … yet".
  - **Chandra makalesi:** 175 ks, arşivdeki 7,8 ks'lik gözlemin 22 katı; 10 gözlem, Aralık 2023 – Mart 2025; 24 foton; μ ≈ 350 ve ≈ 2; NH > 4×10²² cm⁻² (3σ); soğurma kaynağı 10 pc'nin içinde, 175 pc ötedeki kaynaktan gelemez; Hubble için yaklaşık 400 pc sınırı; "definitive", "unambiguously".
  - **Chandra görsel sayfası:** 46 saat; üç kaynak iki kara delikten geliyor; mercek gökadası görüntünün ortasında; büyük resim sanatçı çizimi.
  - **CNN:** Koss'un sözleri; UGC 4211'deki çiftin arası yaklaşık 750 ışık yılı.
  - **Crossref:** İki makale de 9 Aralık'ta yayımlandı; ApJ 1013, 132 ve ApJL 1013, L8; lisans CC BY 4.0 (vor).
- **BepiColombo.**
  - **ESA varış yazısı:** 23.47 CET (= TSİ 01.47); 21.17 CET onay; iki buçuk saat; Doppler sinyalinde "bump"; Mio'dan ilk sinyal 00.37 CET, Usuda'da; MPO'dan ilk sinyal 01.36 CET, New Norcia'da; telemetri ve sağlık denetimi; ilk iki araçlı görev; 200 milyon km; 16 Aralık'ta MOSIF bırakılacak; 480 × 1500 km yörünge; Mart 2027; ilk "spin-stabilised" araç; sekiz yüzde güneş panelleri; Mundell'in sözü; Merkür çevresinde yörüngeye giren ikinci görev.
  - **ESA canlı güncellemeler:** "autonomously"; basın toplantısı.
  - **DLR:** Mio bilim yörüngesine ulaştı, "further out"; bilim aşaması Nisan 2027'de başlayacak.
  - **Reuters:** Aschbacher'in "Now, actually, the work really starts" sözü; Mundell'in "first time … separated into two at another planet" sözü; "higher elliptical orbit".
  - **JAXA:** 07.47 JST; Ogawa'nın "nearly 26 years" ve "first cry" sözleri.
  - **Görsel:** ESA görsel sayfasında Credits "ESA & JAXA/BepiColombo/SIMBIO-SYS", Licence "CC BY-SA 3.0 IGO or ESA Standard Licence"; 18 Ekim 2026; 200.000 km; piksel başına 21 km; "lit from below, north points to the right". Görüntü bu tanımla uyumlu.
- **IMAP.**
  - **NASA yazısı:** İlk altı ay; filament; kuyruk; kuşak; şerit; iki bulut; AGU, 7–8 Aralık; L1, bir milyon mil; IBEX; enerji aralığı 15 kat, duyarlılık ve çözünürlük 100 kata kadar; McComas ve Reisenfeld'in sözleri; IBEX 2013'te dört lob gösterdi; yüzlerce ile yüz milyonlarca yıllık zaman ölçeği; Princeton ve APL.
  - **Universe Today:** Voyager iki noktada ölçüm yaptı; IBEX 2008'de fırlatıldı; McComas'ın "even bigger discovery" sözü.
  - **Universe Magazine:** Sonuçlar hakemden geçmedi.
  - **Görsel:** SVS 5693'ün kredisi "NASA Scientific Visualization Studio". Görsel bir benzetim ("Type: Model", MS-FLUKSS); açıklama bunu doğru söylüyor.
- **STORM 58.**
  - **Makale (arXiv HTML; Crossref ApJL 1013, L14, CC BY 4.0 vor):** GO 8155; Eylül 2025; 36 saat; 1,6 ve 2,5 µm; 8,5 Jüpiter kütlesi; 0,1–3 milyon yıl; 2.251 K; dört çukur; A ile D neredeyse özdeş; "most probable radii … about 3, 5 … 7 R⊕"; 0,82, ~1,5, ~3 gün; 0,5–10 Dünya kütlesi; H/He zarfları; yaklaşık %30 daha sığ; iç disk ya da halka; Galileo uydularının bebek benzeri; "tentative", "if confirmed"; toz topakları dışlanamıyor.
  - **CfA bülteni:** Yaklaşık 6.500 ötegezegen; 1.500 ışık yılı; yaklaşık 40 cisim; "big and puffy"; en az üç geçiş.
  - **ScienceAlert:** Limbach 2021; yaklaşık 1.980 °C.
  - **Görsel:** Şekil 1 yazarların kendi verisi; başka kuruma kredi verilmemiş. Panel ve sigma değerleri açıklamayla uyumlu.
- **3I/ATLAS.**
  - **Makale (frontiersin.org tam metni; Crossref CC BY 4.0 vor; telif notu CC BY):** Keşif 1 Temmuz 2025; ilk gözlemde Güneş'e uzaklık 4,448 au; 2,53 au'da yaklaşık 2 kadirlik sıçrama, "over a few days", "global activation"; CO2/H2O = 7,6; Yang vd.'nin tayfı; NASA'nın Antarktika koleksiyonu; CR kondritleriyle "reasonable similitude"; LAP 02342'yle 700–1.000 nm'de eşleşme; albedo < %5; tayf eğimi "clearly higher"; koma saçılması; "perfect match … does not allow"; "preliminary approach"; metal tanelerinin dışarıdan eklenmiş (implantation) olabileceği; Comet Interceptor.
  - **CSIC bülteni:** 3–11 milyar yıl yaş; Gritsevich'in sözü.
  - **Sci.News:** 4,4 au, 2,5 au, iki kadir, LAP 02342, %5.
  - **Görsel:** Şekil 4, yazarların TJO teleskobuyla çektiği kendi görüntüsü. Açıklamadaki bilgiler (13 Kasım 2025, 6,5 dakika, Larson-Sekanina filtresi, kırmızı artı, güney yukarıda) şekil açıklamasıyla birebir uyumlu.

## Bulgular

### Düzeltilmeli

**1. 2026-12-11-rubin-acilis-toreni, neden_onemli: düzeltilmeli (kaynaksız "ilk" iddiası)**
- Sorun: "Rubin, gökyüzünü tek tek fotoğraflar yerine sürekli bir kayıt olarak izleyen ilk büyük gözlemevi". Kaynakların hiçbiri "ilk" demiyor. NOIRLab yalnızca "time-lapse record" diyor. Kast'ın "ilk film" sözü bir benzetme. Gökyüzünü tekrar tekrar tarayan başka araştırmalar daha önce de vardı. Cümlenin sonundaki "önümüzdeki on yılın keşiflerinin önemli bir bölümü buradan gelecek" kısmı da kaynaksız bir öngörü.
- Kanıt: https://noirlab.edu/public/news/noirlab2631/ : "repeatedly imaging the southern sky and building a deep, dynamic time-lapse record of the cosmos"; "Rubin is repeatedly scanning the sky for 10 years to create an ultra-wide, ultra-high-definition, time-lapse record of our Universe".
- Düzeltme: "Rubin, güney gökyüzünü on yıl boyunca birkaç gecede bir yeniden görüntüleyerek gökyüzünün ayrıntılı bir zaman kaydını çıkaracak; açık verileri daha ilk aylarda on binlerce yeni asteroidin bulunmasını sağladı."

**2. 2026-12-09-mg-b2016-kara-delik-cifti, ozet[1], son cümle: düzeltilmeli (birincil kaynaklardan biriyle çelişiyor)**
- Sorun: "Şimdiye kadar doğrulanmış uzak çiftlerin arası birkaç kiloparsek ya da daha fazlaydı." Bu cümle yalnız Chandra makalesine dayanıyor. Aynı habere kaynak olan MUSE makalesi ise z > 1'de arası 1 kiloparsekten az olan birkaç doğrulanmış çift bulunduğunu yazıyor. Cümle olduğu gibi kalırsa, okur 175 parseklik çiftten önce 1 kiloparsekten yakın hiçbir uzak çift bilinmediğini düşünür.
- Kanıt: Chandra makalesi (arXiv 2609.38590): "confirmed pairs limited to separations of several kiloparsecs or more". MUSE makalesi (Crossref'teki dergi sürümü özeti, 10.3847/2041-8213/aec41d): "only a few dual AGN with projected separations ≲1 kpc at redshifts z > 1 have been confirmed to date".
- Düzeltme: "Uzak evrende doğrulanmış çiftlerin çoğunun arası birkaç kiloparsek ya da daha fazla; 1 kiloparsekten yakın olanların sayısı yalnızca birkaç tane."

**3. 2026-12-10-3i-atlas-karbonlu-kondrit, ozet[1], son cümle: düzeltilmeli (yanlış genelleme, kaynakta olmayan neden)**
- Sorun: "Yeryüzünden ancak yaklaşık dört ay, Temmuz–Kasım 2025 arasında gözlenebildi; sonra gökyüzünde Güneş'e çok yakın göründüğü için gözlemler durdu." İki sorun var:
  - Makale Temmuz–Kasım aralığını kendi fotometrisinin kapsadığı dönem olarak veriyor. Aynı makale başka ekiplerin Güneş'e en yakın noktadan (29 Ekim) sonra da gözlem yaptığını yazıyor. Haberin görseli de 13 Kasım'da, Güneş'e en yakın noktadan sonra çekilmiş.
  - "Güneş'e çok yakın göründüğü için" nedeni kaynaklarda yok. CSIC bülteni yalnızca cismin ekibin gözlemevleri için "unfavorable" bir konuma geçtiğini söylüyor. "Dört ay" ifadesi bültenden ve Popular Science'tan geliyor, ama makaleyle uyuşmuyor.
- Kanıt: makale: "our manuscript contains photometric observations of the first months: July to November 2025"; "subsequent post-perihelion observations revealed an outburst and provided evidence for probable fragmentation or splitting of the nucleus (Jewitt et al.)"; "On the perihelion on Oct. 29th". CSIC (https://www.eurekalert.org/news-releases/1155203): "observations made by the Joan Oró telescope … and the Montseny Observatory … up until November 2025, when it reached a position unfavorable for carrying on ground-based observations".
- Düzeltme: "Ekip onu Temmuz–Kasım 2025 arasında, Güneş'e en yakın noktasına (29 Ekim) yaklaşırken ve hemen sonrasında izledi; Kasım'da cisim, ekibin kullandığı İspanya'daki teleskoplar için gözleme elverişsiz bir konuma geçti. Başka ekipler Güneş'e en yakın noktadan sonra da gözlem yaptı."

### Öneri

**4. 2026-12-10-bepicolombo-iki-arac-ayrildi, ozet[2] 4. cümle ve ozet[5] ilk iki cümle: öneri (çeviri kuralı)**
- Sorun: Bu cümleler ESA'nın varış yazısındaki cümlelerin neredeyse kelimesi kelimesine çevirisi. esa.int metinleri YÖNTEM'deki CC BY istisna listesinde yok. Olgular doğru. Geçen haftaki uygulamaya göre tek tük cümleler "öneri" sayılıyor; bu yüzden düzeltilmeli demedim.
- Kanıt: ESA: "Two-and-a-half hours later, the power and data links between the two spacecraft disconnected, a blade cut the wire holding them together, and a spring mechanism pushed MPO and Mio apart." ve "MPO will use its suite of cameras and spectrometers to make a detailed map of the surface, investigate what it is made of and how it formed, and search for water ice in craters at the planet's poles. With its accelerometer and radio experiment it will also investigate Mercury's internal structure and gravitational field."
- Şu anki metin (ozet[2]): "İki buçuk saat sonra iki araç arasındaki elektrik ve veri bağlantıları kesildi, bir bıçak onları bir arada tutan teli kesti ve bir yay düzeneği MPO ile Mio'yu birbirinden itti."
- Düzeltme: "Ayrılma, onaydan yaklaşık iki buçuk saat sonra geldi: iki aracı birbirine bağlayan elektrik ve veri hatları ayrıldı, onları bir arada tutan tel kesildi ve bir yay araçları birbirinden uzaklaştırdı."
- Şu anki metin (ozet[5]): "MPO, kameraları ve ışığı renklerine ayıran tayfölçerleriyle yüzeyin ayrıntılı haritasını çıkaracak, kayaların neyden yapıldığını ve nasıl oluştuğunu inceleyecek, kutuplardaki kraterlerde su buzu arayacak; ivmeölçeri ve radyo deneyiyle de gezegenin iç yapısını ve kütleçekim alanını ölçecek."
- Düzeltme: "MPO gezegenin kendisiyle ilgilenecek: yüzeyin ayrıntılı haritası, kayaların bileşimi ve kökeni ile kutup kraterlerindeki olası su buzu onun işi; kameralarının ve ışığı renklerine ayıran tayfölçerlerinin yanında taşıdığı ivmeölçer ve radyo deneyi, gezegenin içini ve kütleçekimini ölçmeye yarayacak."

**5. 2026-12-11-rubin-acilis-toreni, baslik: öneri**
- Sorun: Başlıktaki "yaklaşık 50.000" sayısı yalnızca gözlemevinin kendi kaynaklarında var. Bülten aynı cümlede bu toplamla çelişen "hundreds of thousands of main-belt asteroids" ifadesini de kullanıyor. Bağımsız bir kaynak bulunamadı. Sayı metinde "gözlemevine göre" atfıyla kalabilir, ama başlıkta öne çıkarılmamalı.
- Kanıt: https://noirlab.edu/public/news/noirlab2631/ : "totalling almost 50,000. This includes thousands of trans-Neptunian objects and Jupiter Trojans, and hundreds of thousands of main-belt asteroids."
- Şu anki metin: "Rubin Gözlemevi resmen açıldı: gözlemevine göre şimdiden yaklaşık 50.000 yeni asteroit"
- Düzeltme: "Rubin Gözlemevi resmen açıldı: güney gökyüzünün on yıllık “filmi” sürüyor"

**6. 2026-12-10-bepicolombo-iki-arac-ayrildi, ozet[0], 3. cümle: öneri (saat)**
- Sorun: Metin "TSİ 12.10'daki basın toplantısında" diyor. Oysa 09.10 GMT (= TSİ 12.10), canlı güncellemelerdeki duyuru girdisinin saati. Basın toplantısı ön habere göre 10.00 CET'de (TSİ 12.00) başlamıştı.
- Kanıt: ESA ön haberi: "press briefing on 10 December at 10:00 CET"; canlı güncellemeler: "09:10 GMT / 10:10 CET … jointly announced the good news at a media briefing".
- Düzeltme: "Gece boyunca yapılan denetimlerden sonra iki ajans, aynı gün öğle saatlerinde Darmstadt'taki basın toplantısında ayrılmanın başarılı olduğunu duyurdu."

**7. 2026-12-10-bepicolombo-iki-arac-ayrildi, gorsel.kredi ve gorsel.aciklama: öneri (biçim birliği)**
- Sorun: ESA sayfasındaki "Acknowledgements" satırı, geçen haftaki öneri 12'den farklı olarak açıklamaya ("Görüntü işleme: …") yazılmış. Kredi satırının kendisi doğru.
- Düzeltme: kredi "ESA & JAXA/BepiColombo/SIMBIO-SYS (Teşekkür: görüntü işleme E. Simioni ve A. Tullo)" olsun ve açıklamanın son cümlesi silinsin.

**8. 2026-12-08-imap-helyosfer-yeni-yapilar, ozet[4], son cümle: öneri (temkin kaybı)**
- Sorun: Metin "NASA'ya göre bu, helyosferin rüzgâr tulumu gibi uzun olduğu görüşünü destekliyor" diyor. NASA'nın ifadesi "likely supports".
- Kanıt: NASA: "The absence of a belt likely supports the leading theory that the heliosphere is elongated, like a windsock."
- Düzeltme: "NASA'ya göre bu, helyosferin rüzgâr tulumu gibi uzun olduğu görüşünü büyük olasılıkla destekliyor."

**9. 2026-12-08-imap-helyosfer-yeni-yapilar, gorsel.aciklama, 2. ve 3. cümleler: öneri**
- Sorun: Metin pembe bölgeleri "hızlı ve yavaş Güneş rüzgârının etkileşmesiyle oluşan sıcak plazma kütleleri" olarak anlatıyor. SVS'ye göre bu kütleler, Güneş rüzgârının sonlanma şokunda yavaşlayıp ısınmasıyla oluşuyor. Hızlı ve yavaş rüzgârın etkileşimi ise kenardaki kıvrımları (girdapları) üretiyor. Ayrıca "ince halkalar gezegenlerin yörüngeleri" bilgisi SVS'de yazmıyor; görüntüden çıkarılmış bir yorum.
- Kanıt: https://svs.gsfc.nasa.gov/5693/ : "the mostly-spherical termination shock … where the supersonic solar wind … is slowed, compressed and heated, creating large hot parcels of plasma shown in pink"; NASA yazısı: "the interaction of the fast and slow solar wind … form vortices that curl outward".
- Düzeltme: "Renkler plazmanın sıcaklığını gösteriyor: pembe bölgeler, Güneş rüzgârının yavaşlayıp ısındığı sınırda oluşan sıcak plazma kütleleri; kenardaki kıvrımlar, hızlı ve yavaş Güneş rüzgârının etkileşmesiyle oluşan girdaplar. Ortadaki parlak nokta Güneş; çevresindeki ince halkalar gezegen yörüngelerini temsil ediyor gibi görünüyor."

**10. 2026-12-10-rubies-olu-gokada-gaz, ozet[1] ve ozet[3]: öneri (terim ve kesinlik)**
- Sorun 1: ozet[1]'de "yıldızlarının çoğu da yaklaşık 700 ışık yılı yarıçaplı küçük bir bölgede toplanmış" deniyor. Makaledeki değer etkin yarıçap (R_eff), yani ışığın yarısını içine alan yarıçap.
- Sorun 2: ozet[3]'te "8 kiloparseklik" ifadesi okura tanıtılmamış bir birim.
- Düzeltme (ozet[1]): "… yıldızlarının ışığının yarısı da yalnızca yaklaşık 700 ışık yılı yarıçaplı küçük bir bölgeden geliyor."
- Düzeltme (ozet[3]): "… yaklaşık 26 bin ışık yılı yarıçaplı bir bölgeye, yani yıldızlı bölgenin yaklaşık 40 katı uzağa yayılıyor."

**11. 2026-12-10-rubies-olu-gokada-gaz, kaynaklar[2] (DIYPhotography): öneri (bağımsızlık)**
- Sorun: DIYPhotography yazısı birinci çoğul şahısla yazılmış ("We have found an example of this puzzle in the early Universe"). Bu, yazının yazarların kendi metninin bir kopyası olabileceğini düşündürüyor; kaynağı bulunamadı. Yazıdaki sayılar da makaleden biraz farklı: 8,7 kpc ve 28.000 ışık yılı. DTU ise yazarların kurumu. Bu durumda haberin gerçekten bağımsız ikinci kaynağı zayıf. Bilgiler ESO'da ve hakemli makalede doğrulandığı için düzeltilmeli demedim. Varsa bağımsız bir haber sitesi (Space.com, Universe Today vb.) eklenmeli; yoksa bu durum haftalık raporda not edilmeli.

**12. 2026-12-09-mg-b2016-kara-delik-cifti, ozet[1], 5. cümle: öneri (birim)**
- Şu anki metin: "Hubble Uzay Teleskobu bile bu uzaklıkta yaklaşık 400 parsekten yakın iki noktayı ayırt edemiyor."
- Düzeltme: "Hubble Uzay Teleskobu bile bu uzaklıkta birbirine yaklaşık 1.300 ışık yılından (400 parsek) yakın iki noktayı ayırt etmekte zorlanıyor." Makalenin ifadesi "struggles"; "ayırt edemiyor" demekten daha temkinli.

**13. 2026-12-09-mg-b2016-kara-delik-cifti, ozet[5], 3. cümle: öneri (sayıların netliği)**
- Sorun: "her biri en az yaklaşık 5 ila 6 milyon Güneş kütlesi" ifadesi 4,8 milyonluk alt sınırı yuvarlayarak gizliyor. Ayrıca A ve B görüntülerinin aynı kara deliğe ait olduğu söylenmiyor.
- Kanıt: Crossref'teki dergi sürümü özeti: "≳5.5 × 10^6, ≳6.3 × 10^6, ≳4.8 × 10^6 M⊙".
- Düzeltme: "Gazın hızını gösteren çizgi genişliklerinden kara delik kütleleri için alt sınırlar çıkardı: üç görüntü için en az 4,8 ile 6,3 milyon Güneş kütlesi; yani iki kara deliğin her biri en az yaklaşık 5 milyon Güneş kütlesinde."

**14. 2026-12-10-3i-atlas-karbonlu-kondrit, ozet[2], 8. cümle: öneri (tanım kendi içinde çelişkili)**
- Şu anki metin: "… buzların hızla süblimleşmeye (eriyip sıvı olmadan doğrudan gaza dönüşmeye) başladığını gösteriyor." "Eriyip" sözcüğü, tanımlanan şeyin tam tersini söylüyor.
- Düzeltme: "… buzların hızla süblimleşmeye (erimeden, yani sıvı hâle geçmeden doğrudan gaza dönüşmeye) başladığını gösteriyor."

**15. 2026-12-10-3i-atlas-karbonlu-kondrit, neden_onemli: öneri (kaynaksız karşılaştırma)**
- Sorun: "… gezegen sistemlerinin yapı taşlarının galakside sanıldığından daha benzer olabileceğine işaret ediyor." Kaynaklar "sanıldığından" diye bir karşılaştırma yapmıyor. CSIC yalnızca "apparent similarity of the formative materials in the galaxy" diyor.
- Düzeltme: "… doğruysa, farklı yıldızların çevresinde oluşan gezegen sistemlerinin yapı taşlarının birbirine benzeyebileceğine işaret ediyor."

**16. 2026-12-09-storm-58-aday-dis-aylar, ozet[4], son cümle: öneri**
- Sorun: Metin "bir gezegenin çevresinde ayların ne kadar hızlı oluşabildiğine dair ilk doğrudan gözlem olacak" diyor. Makale ise oluşum hızından değil, uydu oluşumuna ilk bakıştan söz ediyor.
- Kanıt: makale özeti (https://arxiv.org/abs/2612.13875): "if confirmed — would provide a first glimpse at satellite formation beyond the solar system".
- Düzeltme: "Doğrulanırsa, Güneş Sistemi dışında ayların oluşumuna ilk kez doğrudan bakmamızı sağlayacak."

## Sayılar
- **Toplam bulgu:** 16. Bunların 3'ü "düzeltilmeli" (1–3), 13'ü "öneri" (4–16).
- **Haber başına:**
  - Roman: 0.
  - Rubin: 2 (düzeltilmeli: 1; öneri: 5).
  - RUBIES: 2 (öneri: 10, 11).
  - MG B2016+112: 3 (düzeltilmeli: 2; öneri: 12, 13).
  - BepiColombo: 3 (öneri: 4, 6, 7).
  - IMAP: 2 (öneri: 8, 9).
  - STORM 58: 1 (öneri: 16).
  - 3I/ATLAS: 3 (düzeltilmeli: 3; öneri: 14, 15).
- **Görsel lisansı ve kredi satırları:** 8 görselin 8'i kendi resmî sayfasıyla uyumlu. İki makale şekli (STORM 58 Şekil 1, 3I/ATLAS Şekil 4) CC BY 4.0 (vor) lisanslı ve yazarların kendi verisi. Gerçek gözlem / işlenmiş veri / benzetim / görselleştirme / sanatçı çizimi ayrımı 8 görselin 8'inde doğru yapılmış.
- **Kesinlik etiketleri:** 8 haberin 8'i tanımlara uygun. IMAP için "hakem" seçimi doğru, ancak "makale" alanı olmadığı için etiket elle izlenmeli.
- **Çeviri kuralı:** BepiColombo'da ESA cümlelerinin yakın çevirisi var (öneri 4). RUBIES'teki ESO alıntıları CC BY kuralına uygun ve kaynak gösterilmiş.

## Ana oturumun uygulaması (12 Aralık 2026)
- 16 bulgunun 16'sı uygulandı (3 düzeltilmeli, 13 öneri). Öneri 11 için RUBIES haberinde DIYPhotography yerine bağımsız ikinci kaynak olarak Space.com (Robert Lea, 10 Aralık 2026) konuldu; sayfa curl ile indirildi: "discovered in 2024", "around 700 million years after the Big Bang", ALMA, "extends 40 times farther than the stars", Pensabene alıntısı, "published on Thursday (Dec. 10) in the journal Astronomy & Astrophysics".
- MG B2016+112 görselinin kaynak_url'si chandra.harvard.edu görsel sayfasından aynı görseli aynı kredi satırıyla taşıyan NASA bülten sayfasına (science.nasa.gov) çevrildi (test izin listesi).
- haber_dogrula.py: Teghaza 001 (Science) basılı sayıya girdi: yayin_tarihi 2026-10-29 → 2026-12-10 (published-online → published-print; Crossref published-online alanını kaldırdı), sayfa eadz5646 → 1232-1237, cilt → 394. Yeni 5 makalenin künyesi dolduruldu (RUBIES A&A; 3I/ATLAS Frontiers; MG B2016 ApJ; STORM 58 ApJL). Yayımlanmamış: Gaia uyuyan kara delikler, β Pic b radyo (arXiv: "Submitted"), Unite süpernova (arXiv: "Submitted to PASA"). 3 İNCELE satırı (Unite, aynı soyadlı ilgisiz yazarlar: eğitim oyunları, tarih, yönetim) ilgisiz.
