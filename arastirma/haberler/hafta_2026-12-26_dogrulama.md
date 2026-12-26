# Bağımsız doğrulama: 26 Aralık 2026 haftası (A, B, C, D; 9 haber)

Doğrulayıcı bu haberleri yazmadı. Kaynaklar 26 Aralık 2026'da curl ile yeniden indirildi. User-Agent "urania-haber/1.0 (+https://github.com/dessn7-bit/urania)" kullanıldı, başlıklarda e-posta yok. Yazarların kaynak notları yalnız ipucu olarak kullanıldı; her bilgi kaynağın kendisinde arandı. Geçici dosyalar /tmp/claude-0/dogrulayici/ içinde. Hiçbir depo dosyası değiştirilmedi (bu rapor dışında).

İndirilen siteler:
- **DS Tuc A b:** esahubble.org (heic2615 bülteni, heic2615a görsel sayfası); science.nasa.gov (bülten); arxiv.org (2612.37208 abs + HTML v1, tam metin); martincid.com; neoteo.com, beyondtmrw.org, merca2.es (daha iyi bağımsız kaynak aramak için).
- **Haumea:** science.nasa.gov (bülten ve görsel sayfası); arxiv.org (2609.36037 HTML v1, tam metin); sci.news; martincid.com; stsci.edu/copyright ve hubblesite.org/copyright (görsel lisansı için).
- **Voyager 1:** science.nasa.gov (22 Aralık, 10 Aralık, 18 Kasım blog yazıları); kesq.com (CNN Newsource metni).
- **Curiosity:** nasa.gov (bülten); science.nasa.gov (görev sayfası); popsci.com.
- **Roman:** science.nasa.gov (22 Aralık blogu); exoplanetarchive.ipac.caltech.edu (TAP sorgusu ve 11 UMi b sayfası); natureworldnews.com; telescopeadvisor.com; universetoday.com (8 Aralık yazısı).
- **Mars Odyssey:** science.nasa.gov (8 Aralık ve 19 Kasım blogları, görev sayfası); nasa.gov (21 Aralık bülteni ve PIA26845 bilgi grafiği); earthsky.org.
- **BepiColombo:** esa.int (canlı güncellemeler sayfası, Mio sayfası, zaman çizelgesi görsel sayfası); cosmos.esa.int (SIXS); arstechnica.com; aviationweek.com.
- **DESI 1917:** eso.org (eso2616); universetoday.com.
- **GWTC-6.0:** space.com; export.arxiv.org API (2612.23563).
- **Crossref `works/{doi}`:** 10.3847/2041-8213/aeace2 (ilk istek 429, 20 s beklenip yeniden denendi, 200) ve 10.1038/s41550-026-03038-7 (404, "Resource not found"). İstekler arasında en az 1 s; mailto yok.
- **arXiv:** 2612.37208 abs ve HTML, 2609.36037 HTML, API 2612.23563; istekler arasında en az 3 s.
- **Web araması:** 3 kez (DS Tuc ve Roman için daha iyi bağımsız kaynak; sonuç yok).

Erişilemeyenler: iflscience.com 403 verdi (DS Tuc yazısı); aşılmadı. nature.com bir kez denendi, 503 verdi; yeniden denenmedi. WebFetch kullanılmadı. Bot denetimi aşılmadı, celestrak.org'a bağlanılmadı, OpenStax / CK-12 kullanılmadı. Dokuz görselin hepsi ve Odyssey bilgi grafiği (PIA26845) Read aracıyla açılıp bakıldı.

## Şema ve test denetimi
| id | kelime | paragraf | başlık (karakter) | kesinlik / neden | kaynak | görsel |
|---|---|---|---|---|---|---|
| 2026-12-24-ds-tuc-ab-manyetik-sifon | 697 | 7 | 89 | tartışmalı / tartisma | 4 | var |
| 2026-12-21-haumea-kayalik-cekirdek | 617 | 8 | 87 | kesin | 4 | var |
| 2026-12-22-voyager-1-bilim-verisi | 515 | 8 | 72 | kesin | 4 | var |
| 2026-12-23-curiosity-en-uzun-gorev | 431 | 7 | 83 | kesin | 3 | var |
| 2026-12-22-roman-koronagraf-hedef | 545 | 8 | 87 | kesin | 5 | var |
| 2026-12-08-mars-odyssey-gorev-sonu | 539 | 8 | 82 | kesin | 5 | var |
| 2026-12-18-bepicolombo-gunes-kalkani | 537 | 7 | 79 | ön sonuç / dogrulanmamis | 6 | var |
| 2026-12-18-desi-1917-demirsiz-yildiz | 683 | 7 | 88 | kesin | 4 | var (askıdaki dosyayla md5 eşit) |
| 2026-12-16-gwtc-6-490-kutlecekim-dalgasi | 684 | 7 | 78 | ön sonuç / hakem | 4 | yok |

- Zorunlu alanların hepsi var. Dokuz id'nin hiçbiri veri/haberler.json'daki 77 haberde yok. ilgili_dersler'deki bütün kimlikler veri/dersler.json'da var. Görsellerin hepsi ≤ 1200 piksel ve ≤ 250 KB.
- **Yinelenme:** Eski haberlerde voyager, roman, curiosity, odyssey, bepi, haumea, desi, gwtc, tuc arandı. Aynı hikâye yok:
  - 2026-10-29 Voyager haberi ışık gününü anlatıyor.
  - 2026-12-07 Roman haberi ilk görüntüleri anlatıyor.
  - 2026-12-10 BepiColombo haberi iki aracın ayrılmasını anlatıyor.
  - DESI ve GWTC haberleri geçen hafta askıya alınıp veri/haberler.json'dan çıkarılmıştı. Askıdaki sürümlerle karşılaştırıldı. Değişenler yalnızca eklenme, kaynaklar ve DESI ozet[4]'teki bir cümle. Geçen haftanın 11–15 numaralı düzeltmeleri metinde duruyor.
- **Kısaltma testi (testler/okunus_kisaltma.spec.js mantığı):** Test, bir Node betiğiyle (okunus.js + spec'teki izin listesi) dokuz haberin okunan alanlarına uygulandı. Sonuç: tek bilinmeyen "DS", 6 yerde, hepsi DS Tuc haberinde (ozet[0], ozet[1] …). Başka kısaltma, birim, sembol ya da harf bulgusu yok. MIXS, MPO, JAXA, IPAC, STScI, UVES, DESI, GWTC, KAGRA, CNN, EarthSky izin listesinde. Hiʻiaka'daki ʻ izinli bir harf. Bulgu 8'e bakın.

## Yazarların sorduğu konularda kararlar
- **DS Tuc "tartışmalı / tartisma": kabul.** Ölçüm sağlam: Lyman alfa kırmızı kanadında %16 ± 3, %17 ± 2 ve %18 ± 2; hız +100…+400 km/s. Yorum ise yazarların kendi dilinde bir hipotez. Makale "we suggest", "we propose that a more compelling hypothesis … involves magnetic interaction" ve "we hypothesize" diyor. Sonuç bölümünde de "we also encourage the theoretical investigation of other physical processes … such as coronal mass ejections and circumstellar debris structure unrelated to the planet" diyor. Bu, "authors present it as one of several interpretations" tanımına yeterince uyuyor. "aday" da savunulabilirdi, ama değiştirmeyi gerektirmiyor.
- **DS Tuc yayın durumu:** Crossref 26 Aralık'ta da 404 verdi. Yayın bilgisi yalnızca ESA/Hubble'ın "published today in Nature Astronomy" ifadesine ve arXiv'deki "Related DOI" alanına dayanıyor. Etiket "hakem" olmadığından haber_dogrula.py etiketi değiştirmeyecek; makale alanlarını dolduracak. Not: makalede 15 yazar var ("Dos Santos and 14 other authors"); yazar notu 16 diyor, ama metinde sayı geçmediği için bulgu değil.
- **Haumea görselinin lisansı ("Artwork: NASA, ESA, CSA, Ralf Crawford (STScI)"): "Kamu malı (NASA)" kabul.** Görsel sayfasında telif ya da lisans ibaresi yok. stsci.edu/copyright şöyle diyor: "Material on this site produced by STScI was created, authored, and/or prepared for NASA under Contracts … no claim to copyright is being asserted by STScI and material on this site may be freely used as in the public domain in accordance with NASA's contract." Kredi satırındaki ESA ve CSA görev ortaklığı kredisi; bir telif sahibi notu değil. NASA yönergesi de üçüncü taraf görsellerinin telif sahibinin adıyla işaretleneceğini söylüyor; bu sayfada böyle bir işaret yok. Kredi satırı aynen alınmış.
  - Karşılaştırma için: DS Tuc görseli de bir Crawford çizimi. O görsel ESA/Hubble sayfasından alındığı için CC BY 4.0 ve "NASA, ESA, R. Crawford (STScI)" satırı doğru. heic2615a sayfasının satırı harfi harfine aynı; sayfa "Crediting this image with the full credit line … is MANDATORY" diyor.
- **BepiColombo görseli:** Lisans uygun. Künyede Credits "ESA", Licence "CC BY-SA 3.0 IGO or ESA Standard Licence", Acknowledgements "ATG Europe" yazıyor. Görselde 16 Aralık adımı, 10 Mart 2027 (480 × 1500 km) ve 6 Nisan 2027 tarihleri açıklamayla uyumlu.
- **BepiColombo "ön sonuç / dogrulanmamis": kabul.** ESA'nın 18 Aralık açıklaması "conclude that the sunshield is still attached" diyor, ama telemetrinin ayrılmayı doğruladığını da yazıyor ve analiz sürüyor ("to fully understand what happened"). Doğrudan ve dolaylı veri çelişiyor, ESA hangi ölçümlere baktığını açıklamadı; bu tanıma uyuyor. Metnin "büyük olasılıkla" ve "görünüyor" ifadeleri bu durumla uyumlu.
- **Odyssey görselindeki beyaz leke:** Bültene göre iki kraterli kareden birinde "bright white patch of sand dunes" var. Görselde belirgin beyaz leke yalnızca sağdaki kraterde. Yorum doğru.
- **Curiosity Photojournal sayfası:** Bulunamadı. Bültendeki dosya adı "1-pia26844-curiosity-selfie-.jpg" ve kredi "NASA/JPL-Caltech/MSSS". Bülteni kaynak_url olarak kullanmak uygun.
- **DESI 1917, ozet[4]'teki yeni cümle: doğru.** ESO: "This process, known as neutron capture, can occur in supernova explosions." "s-süreci" ve "r-süreci" adları makale özetinde geçiyor ("slow and rapid (s- and r-process)"). Universe Today'in yeni bağımsız kaynak olması kabul. Yazı makale özetinden ve ESO alıntılarından uzun parçalar aktarıyor, ama kendi açıklamasını da ekliyor. Universe Today'in iki hatası metne geçmemiş: görsel kredisini "DESI" diye vermesi ve nötron yakalamanın yalnızca süpernovalarda olduğunu söylemesi.
- **GWTC-6.0, Space.com: kabul, ama not.** Yazı açıkça Birmingham Üniversitesi'nin açıklamasına dayanıyor ("said in a statement"); Birmingham işbirliği üyesi bir kurum. Yine de Space.com'un kendi metni ve YÖNTEM'in saydığı sitelerden biri. Sayılar makaleyle uyumlu: 490, 100 sinyal, GW250207 için yaklaşık 650 milyon ışık yılı, 100 Güneş kütlesini aşan sekiz kalıntı, ara gözlem dönemi 2027'nin ilk yarısı. arXiv API 26 Aralık'ta journal_ref ya da doi vermiyor; "hakem" doğru.

## Doğrulanan başlıca olgular (sorunsuz)
- **DS Tuc:**
  - **ESA/Hubble ve NASA:** 140 ışık yılı; 8 gün; 13 milyon km'den yakın; TESS 2019; 100–400 km/s; "never-before-seen example of magnetic siphoning"; Presa (Leiden); dos Santos alıntısı (çeviri kredili); Loyd (Eureka Scientific); "more than four Earth masses per 1 billion years".
  - **NASA resim altı:** "falls inward and then splits, flowing toward the star's magnetic poles".
  - **Makale:** 45 milyon yıl; R = 5,70 Dünya yarıçapı; M < 14,4 Dünya kütlesi; gözlem tarihleri 17 Temmuz 2020, 13 Ağustos 2022 ve 13 Mart 2023; %16/%17/%18; 2020'de iz yok; X ışını akısı 8 ayda 1,8 kat değişiyor; Hill yarıçapının ötesinde; rüzgâr ve ışınım basıncı yetmiyor; P_rot 2,85 gün; "not aware of simulation work"; manyetik yeniden birleşme; XUV'de "three orders of magnitude"; ATES ile 4,9 ve 4,6 Dünya kütlesi/milyar yıl; "likely an upper limit"; koronal kütle atımı (CME) ve gezegenle ilgisiz enkaz seçenekleri.
  - **Görsel:** sanatçı çizimi; alt metin görüntüyle uyumlu.
- **Haumea:**
  - **NASA:** 3,9 saat; 20 yıl; Proudfoot (UCF, Orlando); Ragozzine (BYU) ve Charon sözü; 100 mil (≈ 160 km) buz.
  - **Makale:** Tablo 1'de M = 3904·10¹⁸ kg, J2 = 0,143 (+0,025/−0,024), Namaka için a = 25.365 km ve e = 0,220, Hiʻiaka için a = 49.186 km; dönemler 18,3 ve 49,5 gün; homojen J2 = 0,218 (Ortiz vd. biçimiyle 0,260); yarı eksenler 1061/844/514 km; çekirdek 2.500–3.500 kg/m³ ve sulu kayaç; iki ya da üç katman ayırt edilemiyor; donmuş biçime "slight preference"; "could not maintain a subsurface ocean to the present day"; Mayıs 2026 örtülmesi "forthcoming"; "most 1000+ km TNOs differentiated"; "first conclusive dynamical confirmation".
  - **Crossref:** ApJL 1014, L1, 21 Aralık 2026; vor lisansı CC BY 4.0; 5 yazar.
  - **Sci.News:** su buzu, halka, 2.500–3.500 kg/m³, okyanus çekincesi.
- **Voyager 1:**
  - **NASA blogları:** 17 ve 19 Aralık; 14 Kasım; Canberra; taşıyıcı sinyalin anlamı; 8 Aralık; durum vektörleri ve nedeninin araştırılması; 1981 ve 2023; üç bilgisayardan ikisinin dökümü; saat uyumsuzluğu "expect"; Badaruddin'in sözleri; 2027 başı; anten ayarları birkaç hafta, inceltme birkaç ay; 25,9 milyar km; 61.155 km/sa; 2012 ve 2018.
  - **CNN:** Badaruddin'in CNN'e sözü; mühendislik verisinin içeriği. CNN'in "17 Kasım" tarihi yanlış; metin NASA'nın 14 Kasım tarihini kullanıyor (doğru).
- **Curiosity:**
  - **Bülten:** 23 Aralık; sol 5.112; Opportunity'den bir gün fazla; 24 saat 39 dakika; 11 ve 17 Aralık (sol 5.101 ve 5.106); Valle Grande ve Cordillera; pirinç tanesi büyüklüğünde pulcuklar; 5 km; 26 Ağustos 2026'da 1 km; 2,5 m kol; 57 kare; frenler; beş yıl; Carsten; MSSS.
  - **Görev sayfası:** 26 Kasım 2011 ve 6 Ağustos 2012; mikrop sorusu.
  - **PopSci:** kendi metni.
- **Roman:**
  - **NASA blogu:** 10 milyon; en düşük başarı düzeyi; 7 Aralık'ta "several million"; 10 kat daha; 1–4 Aralık; golf topu; yaklaşık 1.600 piston; IPAC; açısal fark görüntülemesi; devreye alma; Hubble'dan yaklaşık 100 kat iyi; 10 milyar; HWO; Luchik'in sözü.
  - **Exoplanet Archive:** 11 UMi b, 2009, Radial Velocity, 125,321 pc (≈ 409 ışık yılı), V = 5,013.
  - **Universe Today:** Poberezhskiy'in 10 pm sözü.
- **Odyssey:**
  - **NASA blogları ve bülten:** tekerlek arızası 2013 ve Kasım 2026; en az üç tekerlek; 225,3 kg hidrazin; yakıt göstergesi yok; 1–2 ay; 6 ve 7 Aralık; 2,5 yıldan biraz uzun; üst 1 m; Phoenix, Spirit, Opportunity, Curiosity; THEMIS ve ısıl eylemsizlik; ters çevrilme; Arsia Mons, Olympus Mons, Phobos; JPL ve Lockheed Martin.
  - **Görev sayfası:** 7 Nisan 2001; Delta II 7925; Cape Canaveral, Florida; 24 Ekim 2001; Şubat 2002 – Ağustos 2004; "22+ years"; "longest continually active mission in orbit around a planet other than Earth"; "Curiosity … now takes the baton".
  - **PIA26845:** 110.816 tur, 1,5 milyon görüntü, 20,07 Tb, 1,45 Tb, 6 görev.
  - **EarthSky:** "silently orbit".
- **BepiColombo:**
  - **ESA canlı sayfa:** 18.29, 21.37 ve 00.31 GMT (TSİ dönüşümü +3 saat, doğru); "almost two hours"; Malargüe; New Norcia 3; 18 Aralık 10.03 GMT açıklaması; Ocak ortası; Mio ayrılması 9 Aralık 22.47 GMT (TSİ 10 Aralık 01.47; "10 Aralık" doğru).
  - **ESA Mio sayfası:** 1,8 × 3 m; dönemiyor; ESA yapımı; ısıl, mekanik ve elektrik arayüz.
  - **SIXS sayfası:** "mandatory for a valid fluorescence analysis of MIXS spectra".
  - **Ars Technica:** 1 Ocak; Mio etkilenmiyor; aletler kalkanın öbür tarafında; SIXS kısmen kapalı; manyetometre; 125 kg; 480 × 1.500 km.
  - **Aviation Week:** Airbus; metal destek yapısı ve çok katlı yalıtım; 21 Kasım'da yazılım hatası, %77'de kesildi.

## Bulgular

### Düzeltilmeli

**1. 2026-12-22-roman-koronagraf-hedef, istanbul (son cümle) ve kaynaklar[3]: düzeltilmeli (kaynakta olmayan bilgi kaynağa atfedilmiş)**
- Sorun: "Telescope Advisor'a göre karanlık gökte çıplak gözle görülebilir, kent ışığında dürbün gerekir." Telescope Advisor yazısında bu bilgi yok; "naked", "city" ya da "light pollution" hiç geçmiyor. Yazı yalnızca "Binoculars show the two together" diyor ve okura Pherkad'a bir kasabadan, sonra karanlık bir yerden bakmayı öneriyor. Ayrıca sayfa "Research and drafting assisted by AI" diyor. Bu cümle çıkınca haberde Telescope Advisor'a dayanan bir bilgi kalmıyor.
- Kanıt: https://www.telescopeadvisor.com/roman-coronagraph-11-ursae-minoris-2026/ : "It is about magnitude 5 and sits 0.28 degrees from Pherkad in the bowl of the Little Dipper. Binoculars show the two together."
- Düzeltme (istanbul alanının tamamı): "11 Ursae Minoris, Küçük Ayı takımyıldızında, Pherkad yıldızının yalnızca 0,3 derece kadar yanında. Urania'nın yıldız verisine göre parlaklığı 5,0 kadir ve İstanbul'dan hiç batmayan (yıl boyu ufkun üstünde kalan) bir yıldız; 7×50 dürbünü Pherkad'a çevirdiğinizde aynı görüş alanında, hemen yanında görünen sönük yıldız odur."
- Eylem: kaynaklar[3] (Telescope Advisor) silinsin.

**2. 2026-12-24-ds-tuc-ab-manyetik-sifon, ozet[3] 2.–5. cümleler ve ozet[5] 2. cümle: düzeltilmeli (haber sitesinden yakın çeviri)**
- Sorun: Bu cümleler Martin Cid Magazine yazısının sırasını, benzetmesini ve cümle yapısını izleyen yakın bir çeviri. YÖNTEM haber sitelerinden çeviriyi yasaklıyor. Olgular makalede var; yalnızca anlatım değişmeli.
  - Martin Cid: "Escaping atmospheres usually show up in the blue, because the star's wind blows them outward and toward the telescope. Here the strongest signal was red, which means gas moving away from us and toward the star. The timing was odd too. In one transit, the hydrogen dimmed the red side of the signal by 18% about four hours before … As the planet moved off the disk, the light dropped again, by 16% in one transit and 17% in another."
  - Martin Cid: "A field turning that fast should fling the gas outward."
- Kanıt (olguların makaledeki karşılığı): makale §2.1: "stellar wind, interactions with energetic neutral atoms and radiation pressure tend to produce highly blueshifted absorption"; "egress … Visits C (16% ± 3%) and D (17% ± 2%), as well as a pre-transit absorption of 18% ± 2% in Visit D". Visit C 13 Ağustos 2022'de, D 13 Mart 2023'te yapıldı. §2.2: "to have a scenario where magnetically braked material can fall towards the star, we require any stellar field line to rotate slower than the planet".
- Düzeltme (ozet[3], "…üç geçiş gözledi." cümlesinden sonraki dört cümlenin yerine): "Makaleye göre yıldız rüzgârı (yıldızdan sürekli akan yüklü parçacıklar) ve ışık basıncı kaçan gazı bize doğru ittiği için kaçan gazın izi genellikle mavi yanda görülür. Burada soğurma kırmızı yandaydı: gaz yıldıza doğru gidiyordu. 2023 geçişinde, gezegen diskin ortasına varmadan yaklaşık dört saat önce soğurma yüzde 18'e ulaştı; 2022 ve 2023'te gezegen diskten çıkarken de yüzde 16 ve 17 ölçüldü."
- Ayrıca ozet[3]'ün son cümlesi silinsin: "2020'deki ilk gözlemde ise bu iz hiç görülmedi." Aynı bilgi ozet[4]'te var ("Ekip, 2020'de iz görülmemesini…"). Silmek kelime sınırı için de gerekli.
- Düzeltme (ozet[5], 2. cümle): "Yıldız kendi çevresinde 2,85 günde dönüyor, gezegen ise 8 günde dolanıyor; gazın düşmesi için onu taşıyan alan çizgisinin gezegenden yavaş dönmesi gerekir, oysa yıldıza bağlı çizgiler daha hızlı döner."
- Kelime sınırı: Bulgu 2, 4 ve 10 birlikte uygulanınca özet 697'den yaklaşık 684 kelimeye iner (betikle sayıldı). Sınır 700.

**3. 2026-12-21-haumea-kayalik-cekirdek, ozet[2] 2.–3. cümleler ve ozet[4]: düzeltilmeli (haber sitesinden yakın çeviri; iki temkin kaybı)**
- Sorun 1: Bu cümleler Martin Cid'in Haumea yazısının yakın çevirisi. Martin Cid: "A perfectly round planet pulls on a moon as if all its mass sat at a single point. A flattened one tugs unevenly, and its moons' orbits drift and swivel over the years." Ve: "If Haumea were the same material all the way through, its shape would give a flattening value of about 0.22. The moons report 0.14. More of the mass must sit near the center than the outline suggests."
- Sorun 2: "İki katmanlı modellerin hepsinde" ifadesi makaleden güçlü. Makale yalnızca verilere uyan modeller için konuşuyor: "fits to both the occultation chords and J2 have core densities between 2500–3500 kg m⁻³". Martin Cid'de "Every two-layer model that fits" yazıyor; çeviride "that fits" düşmüş.
- Sorun 3: "Buzun yoğunluğu … 920" ölçülmüş bir değer gibi okunuyor. Makalede bu bir varsayım: "assuming a crust density of 921 kg m⁻³".
- Sorun 4: "3 sigmadan büyük" ifadesi tanımlanmamış. Ayrıca asıl test sonucu biçim modeline göre 2,1 ile 4,2σ arasında değişiyor: "rejecting the homogeneous density models at 2.1–4.2σ, depending on the shape model used". ">3σ" yalnızca sonuç bölümündeki özet.
- Düzeltme (ozet[2], 2. ve 3. cümleler): "Kütleçekimi açısından küre biçimli bir cisim, bütün kütlesi tek bir noktada toplanmış gibi davranır. Haumea gibi basık bir cismin çekimi ise her yönde aynı değildir; bu yüzden uyduların yörüngeleri yıllar içinde yavaş yavaş yön değiştirir."
- Düzeltme (ozet[4], tamamı): "Asıl sonuç bir karşılaştırmadan geliyor. Makaleye göre örtülmelerden çıkarılan biçim, Haumea'nın her yerinin aynı yoğunlukta olduğu varsayılırsa J2 için yaklaşık 0,22 verir; uyduların yörüngelerinden ölçülen değer ise yaklaşık 0,14. Ölçülen değerin küçük olması, kütlenin merkeze doğru toplandığını gösteriyor. Bu fark, kullanılan biçim modeline göre 2,1 ile 4,2 sigma arasında bir güvenle tek tip iç yapıyı dışlıyor; yazarlar sonuç bölümünde bunu “3 sigmadan büyük” diye özetliyor (sigma, bir farkın rastlantıyla açıklanamayacağına duyulan güvenin istatistik ölçüsü; sayı büyüdükçe güven artar). Verilere uyan iki katmanlı modellerde çekirdeğin yoğunluğu metreküp başına 2.500 ile 3.500 kilogram arasında; bu, suyla tepkimeye girip suyu yapısına bağlamış kayalarla (sulu kayaçlarla) uyumlu. Bu modellerde buzca zengin örtünün yoğunluğu metreküp başına 921 kilogram alındı. NASA'nın duyurusuna göre buz katmanı yaklaşık 160 kilometre kalınlığında olabilir."
- Uzunluk: Özet 617 kelimeden yaklaşık 646'ya çıkar (betikle sayıldı); sınırın içinde.

**4. 2026-12-24-ds-tuc-ab-manyetik-sifon, ozet[4], 64 gauss cümlesi: düzeltilmeli (makalenin mantığı yanlış aktarılmış)**
- Sorun: "Makaleye göre bunun mümkün olması için yıldızın yüzeyindeki manyetik alanın daha önce ölçülen yaklaşık 64 gauss … değerinin bazı bölgelerde zayıflaması gerekiyor." Bu cümlede iki sorun var:
  - Makale alanın zayıflaması gerektiğini söylemiyor. Haritada alanın doğal olarak zayıf olduğu bölgeler (akım tabakası yakını) bulunduğunu, gazın oralardan içeri sızabileceğini söylüyor.
  - 64 G değerini veren harita "daha önce" değil, 2025'te yapıldı; yani 2022–2023 algılamalarından sonra. Makale bunu bir belirsizlik olarak anıyor.
- Kanıt: makale §2.2: "Based on the large-scale surface field strength inferred from Zeeman-Doppler imaging … (B⋆ = 64 G) … But the field strength may be substantially weaker at some stellar longitudes, for instance near the current sheet … In those regions … the material can be channeled toward the star". Methods: "the adopted stellar wind model is based on a 2025 spectropolarimetric campaign, while the atmospheric escape detections were obtained in 2022 and 2023."
- Düzeltme: "2025 ölçümlerine dayanan haritaya göre yıldızın yüzeyindeki manyetik alan ortalama 64 gauss (manyetik alan şiddeti birimi); bu alan gazı çoğu yerde geri iter, ama alanın zayıf olduğu bazı bölgelerde gaz içeri sızabilir."

**5. 2026-12-21-haumea-kayalik-cekirdek, neden_onemli: düzeltilmeli (abartılı "ilk")**
- Sorun: "Haumea, içinin katmanlara ayrıldığı ölçümle gösterilen ilk büyük cisim." Cümle kayıtsız şartsız "ilk büyük cisim" diyor. Makalenin iddiası Neptün ötesiyle sınırlı. Ozet[0] bunu doğru söylüyor; neden_onemli söylemiyor.
- Kanıt: makale: "the first conclusive dynamical confirmation of differentiation of a large trans-Neptunian object".
- Düzeltme: "Neptün'ün ötesindeki buzlu cüce gezegenlerin iç yapısı bugüne kadar büyük ölçüde kurama dayanıyordu; Haumea, Neptün'ün ötesinde içinin katmanlara ayrıldığı uydularının hareketinden gösterilen ilk büyük cisim ve bu, bu uzak dünyaların bir zamanlar içlerinde sıvı su barındırmış olabileceğini düşündürüyor."

**6. 2026-12-21-haumea-kayalik-cekirdek, ozet[3], 1. cümle: düzeltilmeli (program sayısı)**
- Sorun: "Hubble'ın 2006'dan beri yedi ayrı gözlem programıyla çektiği görüntüleri, 2026 baharında bu çalışma için yapılan üç yeni gözlemle birlikte inceledi." Cümle yedi programa ek olarak yeni bir program varmış gibi okunuyor. Oysa 2026 gözlemlerini yapan program 18002, yedi programın biri.
- Kanıt: makale: "seven HST programs imaging the system since early 2006"; teşekkür bölümü: "programs 10545, 10860, 11169, 11518, 12243, 13873, and 18002"; "three new epochs of imaging in 2026 taken as part of Cycle 33 program 18002". Gözlem tarihleri JD 2461110, 2461136 ve 2461148, yani 10 Mart, 5 Nisan ve 17 Nisan 2026.
- Düzeltme: "Orlando'daki Central Florida Üniversitesi'nden Benjamin Proudfoot'un önderliğindeki beş kişilik ekip, Hubble'ın 2006'dan beri yedi gözlem programında çektiği görüntüleri inceledi; bunların sonuncusu, bu çalışma için 2026'nın Mart ve Nisan aylarında yapılan üç yeni gözlem."

**7. 2026-12-22-roman-koronagraf-hedef, ozet[5], son cümle: düzeltilmeli (gezegen bulunmuş gibi okunuyor)**
- Sorun: "Yazılım bu benekleri ayıklıyor ve geride gerçekten gezegen olan benekler kalıyor." Bu paragraf 11 UMi gözlemini anlatıyor; cümle o görüntülerde gezegen kalmış gibi okunuyor. NASA yöntemi genel olarak anlatıyor. Nature World News ise "No new planet was found, and none was photographed" diyor.
- Düzeltme: "Yazılım bu benekleri ayıklar; geride, varsa, gerçekten gezegen olan benekler kalır."

**8. 2026-12-24-ds-tuc-ab-manyetik-sifon, ozet[0] ve ozet[1]: düzeltilmeli (kısaltma testi kırmızı olur)**
- Sorun: Okunuşta "DS" kalıyor (6 yer: "DS Tucanae A", "DS Tuc A b" …) ve izin listesinde yok. testler/okunus_kisaltma.spec.js'in "Okunuşta izin listesi dışında kısaltma … kalmaz" testi kırmızıya döner.
- Eylem: Yıldızın adı özel ad, kaçınılamaz. OZEL_AD listesine şu satır eklensin: `'DS', // 2026-12-26: DS Tucanae A (yıldız adı)`. Başka bilinmeyen yok.

### Öneri

**9. 2026-12-24-ds-tuc-ab-manyetik-sifon ve 2026-12-22-roman-koronagraf-hedef: bağımsız ikinci kaynak zayıf (öneri; ana oturum karar versin)**
- **DS Tuc: tek bağımsız kaynak Martin Cid Magazine.** Sayfa açıldı (200). Kendi metni var ve makaleden çıkarılmış ayrıntıları doğru: %7'lik yörünge payı, haritanın algılamalardan sonra yapılması, 1,8 kat, CME ve enkaz seçenekleri. Bunların hepsi makalede bulundu. Ama site genel bir magazin; YÖNTEM'deki bilim yayınlarından değil.
  - Daha iyisi arandı, bulunamadı. iflscience.com 403 verdi (aşılmadı).
  - neoteo.com NASA bülteninin yeniden yazımı.
  - beyondtmrw.org kendini "AI desk … Not reviewed by a human editor" diye tanımlıyor.
  - merca2.es (İspanyolca bir ekonomi sitesi) NASA bülteninin yeniden yazımı.
  - phys.org "by NASA", yani bültenin kopyası.
  - Space.com, Universe Today, ScienceAlert ve New Scientist için web aramasında sonuç çıkmadı.
- **Roman: 22 Aralık olayı için bağımsız kaynak Nature World News.** Telescope Advisor Bulgu 1 ile çıkıyor; Universe Today ise 8 Aralık aşamasını anlatıyor. Nature World News'in kendi metni var ve NASA'yla tutarlı: 1–4 Aralık, saatler süren onlarca tur, 1.600 piston, 11 UMi b'nin 2009'da bulunması ve "NASA does not claim that they show it", bin kat fark. Ama sitenin güvenilirliği zayıf. Web aramasında başka bir yazı çıkmadı; astrobiology.com ve lifeboat.com NASA metnini aynen veriyor.
- Değerlendirme: İki haber de "açılabilen, kendi metni olan bağımsız kaynak" koşulunu harfiyen karşılıyor; geçen haftaki DESI ve GWTC durumundan farklı. Bu yüzden "askıya al" demiyorum. Ana oturum bu iki siteyi yeterli bulmazsa ikisi de askıya alınmalı. Her durumda haftalık rapora "ikinci bağımsız kaynak zayıf: Martin Cid / Nature World News" diye yazılmalı. İki haberin olguları da birincil kaynaklarda doğrulandı (makale, ESA/Hubble, NASA).

**10. 2026-12-24-ds-tuc-ab-manyetik-sifon, ozet[2], son cümle: öneri (kaynaksız; kelime sınırı)**
- Sorun: "Dünya'nın atmosferi bu ışığı geçirmediği için ölçüm ancak uzaydan yapılabiliyor." Bu bilgi kaynakların hiçbirinde yok. Bülten yalnızca "Hubble's ability to observe ultraviolet light … were critical" diyor.
- Düzeltme: Cümle silinsin. Silmek Bulgu 2 ve 4'ten sonra kelime sınırının altında kalmak için de gerekli.

**11. 2026-12-22-roman-koronagraf-hedef, gorsel.aciklama, 3. cümle: öneri (görsel açıklaması kaynaktan ayrıntılı)**
- Sorun: Metin "Solda yalnızca maske kullanıldıktan sonraki hâli, sağda biçim değiştiren aynalarla ve görüntü işlemeyle …" diyor. NASA'nın resim altı yalnızca şunu söylüyor: "after the star is blocked by a mask … At right, the same area is seen after additional starlight-removal by the instrument and the instrument team." Ayrıca blog, aynaların 11 UMi'ye dönülmeden önce zaten ayarlandığını yazıyor ("With the deformable mirrors already adjusted"). Yani soldaki görüntü de büyük olasılıkla ayarlı aynalarla çekildi; "yalnızca maske" yanlış olabilir.
- Düzeltme: "Solda yıldız maskeyle örtüldükten sonraki görüntü, sağda aynı alan, alet ve ekip kalan yıldız ışığını da ayıkladıktan sonra görülüyor; mavi ne kadar koyuysa o bölgede o kadar az yıldız ışığı kalmış demek."

**12. NASA metinlerinden yakın aktarılan benzetme ve cümleler (2026-12-22-roman-koronagraf-hedef ozet[5]; 2026-12-23-curiosity-en-uzun-gorev ozet[3]; 2026-12-22-voyager-1-bilim-verisi ozet[4]): öneri (kendi sözlerimizle yazma kuralı)**
- Sorun: NASA'nın benzetmeleri ve bazı cümleleri, kaynağı belirtilmeden neredeyse aynen çevrilmiş. NASA metni kamu malı, ama YÖNTEM basın bülteni cümlelerinin çevrilmemesini istiyor; NASA CC BY istisna listesinde değil.
  - Roman: "insanın başını hafifçe çevirmesi gibi"; "objektifteki bir leke gibi". NASA: "the way someone might turn their head"; "like a smudge on a camera lens".
  - Curiosity: "Kol bir tür özçekim çubuğu gibi çalışıyor, ama … onlarca kez yer değiştirmesi gerekiyor". NASA: "Think of it as a selfie stick, albeit one that requires dozens of positions".
  - Voyager: "Ekip iki olayın belgelerini de inceledi; sonunda yardımı 1981 kayıtları sağladı, çünkü o kayıtlarda bozuk durum vektörlerinin haberleşmeyi nasıl kestiği anlatılıyordu." NASA: "consulted documentation from both previous instances and were ultimately assisted by records from 1981 documenting how misconfigured state vectors had caused a communications interruption".
- Düzeltme: Benzetmeler kaynağa bağlansın. Roman: "Teleskop, NASA'nın benzetmesiyle, insanın başını hafifçe çevirmesi gibi…" ve "…NASA'nın deyişiyle objektifteki bir leke gibi…". Curiosity: "NASA'nın benzetmesiyle kol bir özçekim çubuğu gibi çalışıyor…". Voyager için yeni cümle: "Ekip 1981 ve 2023 olaylarının kayıtlarını karşılaştırdı; çözüme götüren 1981 kayıtları oldu, çünkü o zamanki kesintinin nedeni de yanlış ayarlanmış durum vektörleriydi."

**13. 2026-12-18-bepicolombo-gunes-kalkani, ozet[3], "uzun bir tutulma dönemi": öneri (tanımsız terim)**
- Sorun: "Kavuşum" tanımlanmış, "tutulma dönemi" tanımlanmamış. Fizik bilmeyen okur burada Güneş tutulmasını anlayabilir.
- Düzeltme: "…varış sürecinin sıradaki adımlarına hazır: uzun bir tutulma dönemi (aracın yörüngesinde Merkür'ün gölgesinden geçtiği bir dönem) ve Güneş kavuşumu." ESA bu terimi sayfada açıklamıyor; tanım genel anlamıdır. Ana oturum istemezse parantezsiz kalabilir.

**14. 2026-12-23-curiosity-en-uzun-gorev, neden_onemli: öneri (kaynaksız ifade)**
- Sorun: "gezegenin iklim geçmişini katman katman … izleyebildiğini" ifadesi kaynaklarda yok. Görev sayfası şunu diyor: "continues to explore the rock record from a time when Mars could have been home to microbial life".
- Düzeltme: "Mars yüzeyinde 14 yılı aşan bir çalışma, tek bir aracın gezegenin bir zamanlar canlılara uygun olup olmadığını kaya katmanlarında uzun süre izleyebildiğini gösteriyor; aşınmayı azaltan yöntemler görevin daha da uzamasına yardım ediyor."

**15. 2026-12-22-voyager-1-bilim-verisi, gorsel.aciklama, 2. cümle: öneri (kaynaksız ayrıntı)**
- Sorun: "uzun kollar bilim cihazlarını ve güç üreteçlerini taşıyor" bilgisi görselin sayfasında ve blogda yok. Resim altı yalnızca "This artist's concept depicts one of the twin Voyager probes speeding away" diyor.
- Düzeltme: "Büyük çanak, Dünya ile haberleşen anten." (kollarla ilgili kısım silinsin).

**16. 2026-12-08-mars-odyssey-gorev-sonu, ozet[1], 4. cümle: öneri (güvenli kip tarihleri)**
- Sorun: "araç 4–6 Kasım arasında 'güvenli kip'e geçti". İki NASA kaynağı birbirini tutmuyor:
  - 19 Kasım blogu: "Between Nov. 4 and 6, the orbiter was in safe mode".
  - 21 Aralık bülteni: "before it entered safe mode on Nov. 6".
  - "Arasında … geçti" ifadesi ikisini birleştiriyor ve dilce de tutarsız.
- Düzeltme: "…ve NASA'nın 19 Kasım açıklamasına göre araç 4–6 Kasım arasında “güvenli kip”te kaldı: …"

**17. Eski haberler 2026-12-10-bepicolombo-iki-arac-ayrildi ve 2026-10-29-voyager-1-isik-gunu: öneri (güncelleme notu)**
- Sorun: İki eski kart da artık eksik ya da eskimiş bilgi veriyor.
  - BepiColombo kartı kalkanın 16 Aralık'ta atılacağını söylüyor.
  - Voyager kartının 21 Kasım güncellemesi "14 Kasım'dan beri veri alınamıyor" diyor.
- Düzeltme: guncellemeler alanına birer not eklensin.
  - BepiColombo: "Güncelleme (26 Aralık 2026): ESA'ya göre güneş kalkanı 16 Aralık'ta ayrılmamış görünüyor; ayrıntılar 18 Aralık tarihli haberde."
  - Voyager: "Güncelleme (26 Aralık 2026): Voyager 1, 19 Aralık'ta yeniden bilim verisi göndermeye başladı; ayrıntılar 22 Aralık tarihli haberde."

**18. 2026-12-24-ds-tuc-ab-manyetik-sifon, makale: öneri (araç denetimi)**
- Sorun: Crossref'te kayıt hâlâ yok (404). Makale alanlarında yayin_tarihi, hakemli ve lisans yok. Kesinlik "tartışmalı" olduğu için araç etiketi değiştirmeyecek. Ama makale.baslik arXiv başlığı; dergi başlığı farklı çıkabilir.
- Eylem: Gelecek haftaki koşuda haber_dogrula.py çıktısında bu haberin "İNCELE" satırlarına bakılsın. Nature Astronomy sayfası açılırsa başlık ve yayın tarihi elle karşılaştırılsın.

## Sayılar
- **Toplam bulgu: 18.** 8'i "düzeltilmeli" (1–8), 10'u "öneri" (9–18).
- **Haber başına:**
  - DS Tuc A b: 6 (düzeltilmeli: 2, 4, 8; öneri: 9, 10, 18).
  - Haumea: 3 (düzeltilmeli: 3, 5, 6).
  - Roman: 5 (düzeltilmeli: 1, 7; öneri: 9, 11, 12).
  - Voyager 1: 3 (öneri: 12, 15, 17).
  - Curiosity: 2 (öneri: 12, 14).
  - Mars Odyssey: 1 (öneri: 16).
  - BepiColombo: 2 (öneri: 13, 17).
  - DESI 1917: 0.
  - GWTC-6.0: 0.
  - Bulgu 9 ve 12 birden fazla habere ait; haber başına sayımda her habere ayrı sayıldı. Bulgu 17 eski kartlarla ilgili; ilgili yeni habere sayıldı.
- **Görsel lisansı ve kredi satırları:** 9 görselin 9'u kendi resmî sayfasıyla uyumlu.
  - heic2615a: CC BY 4.0.
  - Haumea: NASA/STScI, kamu malı.
  - Voyager, Curiosity, Roman, Odyssey: NASA, kamu malı.
  - BepiColombo: ESA, CC BY-SA 3.0 IGO.
  - eso2616c: CC BY 4.0.
  - "Sanatçı çizimi / gerçek gözlem / bilgi grafiği" ayrımı dokuzunda da doğru yapılmış. GWTC'de görsel yok; geçen haftaki gerekçe geçerli.
- **Kesinlik etiketleri:** 9 haberin 9'u tanımlara uygun. DS Tuc "tartisma", BepiColombo "dogrulanmamis", GWTC "hakem" doğru seçilmiş.
- **Bağımsız ikinci kaynak:**
  - Açılıp içeriği denetlenen kaynaklar: Haumea (Sci.News; Martin Cid de), Voyager (CNN), Curiosity (PopSci), Odyssey (EarthSky), BepiColombo (Ars Technica, Aviation Week), DESI (Universe Today), GWTC (Space.com; Birmingham açıklamasına dayanıyor).
  - Zayıf kaynaklar: DS Tuc (Martin Cid) ve Roman (Nature World News); Bulgu 9'a bakın.
- **Askıya alınması önerilen haber:** Yok. Koşullu olarak DS Tuc ve Roman: ana oturum Bulgu 9'daki kaynakları yetersiz bulursa askıya alınmalı.
