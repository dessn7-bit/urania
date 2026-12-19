# Bağımsız doğrulama: 19 Aralık 2026 haftası (A, B, C, D; 8 yeni haber)

Doğrulayıcı bu haberleri yazmadı. Kaynaklar 19 Aralık 2026'da curl ile yeniden indirildi. User-Agent "urania-haber/1.0 (+https://github.com/dessn7-bit/urania)" kullanıldı, başlıklarda e-posta yok. Yazarların kaynak notları yalnız ipucu olarak kullanıldı; her bilgi kaynağın kendisinde arandı. Geçici dosyalar /tmp/claude-0/dogrulayici/ içinde.

İndirilen siteler:
- **Hebe:** esawebb.org (weic2623 bülteni, weic2623a görsel sayfası); science.nasa.gov (aynı bülten); space.com (Robert Lea).
- **DESI 1917:** eso.org (eso2616 ve eso2616a, b, c, e görsel sayfaları); iac.es.
- **UMP-DLA-1:** noirlab.edu (noirlab2632 ve noirlab2632a); earth.com; phys.org (MPIA bülteni).
- **GWTC-6.0:** ego-gw.it; caltech.edu.
- **OSIRIS-APEX:** science.nasa.gov (bülten); nasa.gov (görsel sayfası); nature.com (makalenin tam metni, açık erişim); sciencealert.com.
- **Hera:** esa.int (17, 11 ve 9 Aralık yazıları; görsel künyeleri `esa.int/json/media/en/273425` ve `/403187`); media.esa.int (basın dosyası PDF); diyphotography.net; autoevolution.com.
- **Gliese 725A:** astron.nl; space.com.
- **Titan:** public.nrao.edu; space.com; science.nasa.gov (Dragonfly sayfası).
- **arXiv:** 2603.20362, 2603.20360, 2603.20363, 2604.19075, 2610.16509, 2611.08719 (abs + HTML); 2612.23563 ve 2611.19063 (abs + PDF). İstekler arasında en az 3 s beklendi.
- **Crossref `works/{doi}`:** 9 DOI (istekler arasında 1 s).
- **Web araması:** 1 kez (DESI 1917 için başka bir bağımsız haber; Aralık 2026 sonucu çıkmadı).

Erişilemeyenler: iflscience.com 403 verdi; www.astrospace.it'e bağlantı TLS el sıkışmasında koptu (vekil sunucu "ws_closed_mid_exchange"). İkisi de aşılmaya çalışılmadı; WebFetch kullanılmadı. iopscience.iop.org'a hiç gidilmedi (DESI ve Titan makaleleri için Crossref özeti ve arXiv PDF kullanıldı). Bot denetimi aşılmadı, celestrak.org'a bağlanılmadı. Altı görselin hepsi Read aracıyla açılıp bakıldı.

## Şema ve test denetimi (hepsi geçti)
| id | kelime | paragraf | başlık (karakter) | kesinlik / neden | kaynak | görsel |
|---|---|---|---|---|---|---|
| 2026-12-18-hebe-ilk-yildizlar | 630 | 7 | 77 | ön sonuç / aday | 7 | var |
| 2026-12-18-desi-1917-demirsiz-yildiz | 679 | 7 | 88 | kesin | 4 | var |
| 2026-12-17-hera-yakin-inceleme | 688 | 7 | 75 | kesin | 6 | var (25 Kasım haberindekiyle aynı dosya, md5 eşit) |
| 2026-12-16-ump-dla-1-el-degmemis-gokada | 569 | 7 | 68 | kesin | 4 | var |
| 2026-12-16-gwtc-6-490-kutlecekim-dalgasi | 666 | 7 | 78 | ön sonuç / hakem | 4 | yok |
| 2026-12-16-osiris-apex-okyanus-parilti | 655 | 7 | 67 | kesin | 4 | var |
| 2026-12-16-gliese-725a-radyo-sinyali | 661 | 7 | 89 | tartışmalı / tartisma | 4 | yok |
| 2026-12-14-titan-metanimin | 520 | 7 | 79 | kesin | 4 | var |

`npx playwright test testler/haberler.spec.js testler/okunus_kisaltma.spec.js`: 11/11 geçti (salt okuma; dosya değiştirilmedi).

**Yinelenme:** Eski 71 haberde titan, metanimin, gliese, lofar, ligo, gwtc, osiris/apophis, okyanus parıltısı, hebe, gn-z11, popülasyon iii, ump-dla, el değmemiş, didymos arandı. Aynı hikâye yok. Hera'nın önceki iki haberi (27 Ekim, 25 Kasım) başka olayları anlatıyor. Bennu fosfoester haberi OSIRIS-REx örnekleriyle ilgili, bu haberle çakışmıyor.

## Yazarların sorduğu konularda kararlar
- **Hebe "ön sonuç / aday": doğru.** ESA/Webb bülteni "may have provided the first look" ve "likely brimming" diyor. Maiolino vd. "the most plausible explanation" diyor. Jeon vd. "the most plausible power source" diyor. Bu, YÖNTEM'deki "may have" ölçütüne birebir uyuyor. Helyum çizgisinin varlığı ve metal çizgisinin yokluğu kesin. Popülasyon III yorumu ise yazarların kendi dilinde aday. Üç makale de hakemli olduğu için "hakem" gerekçesi yanlış olurdu; "aday" olarak kalmalı.
- **DESI 1917: yalnız özet okundu ve demir sınırı.** Crossref'teki dergi sürümü (VoR) özeti "[Fe/H] < −5.6" diyor. Bu, demirin Güneş'tekinin 10^−5,6 ≈ 1/400.000'inden az olduğu anlamına geliyor. ESO ("less than one-millionth of the Sun's iron"), eso2616c grafiği ("1 000 000 x less") ve IAC bülteni ise daha güçlü bir değer veriyor; bu değer [Fe/H] < −6'ya karşılık gelir. Makale bu değeri desteklemiyor. Metnin makale değerini verip ESO'nunkini parantezde anması doğru. Stronsiyum ve baryum için verilen değerler doğru: 10^2,56 ≈ 363 ("en az yaklaşık 360") ve 10^3,21 ≈ 1.622 ("en az yaklaşık 1.600"). Tam metin olmadan da kabul edilebilir: özet, sayıların hepsini ve 22–50 Güneş kütlesini, i-sürecini, iki senaryoyu ve Aurora'yı içeriyor.
- **DESI ikinci kaynağı IFLScience: doğrulanamadı.** Bana da 403 verdi; aşılmadı. İçeriği bağımsız olarak denetlenemedi. Bulgu 20'ye bakın.
- **GWTC tarihi 16 Aralık: doğru.** arXiv'e gönderim 15 Aralık 01.54 UTC; bu saatteki gönderim aynı akşamki duyuruda, yani 16 Aralık 01.00 UTC'de çıkar. EGO 16 Aralık'ta "released today" diyor.
- **GWTC'de "sekiz" mi, "yedi" mi?** Sekiz doğru. Makale: "GW250208_112702 is also one of eight signals that have sources with remnant mass Mf ≥ 100 M⊙ with a probability of more than 50% … the other seven are …". AstroSpace'in "yedi"si büyük olasılıkla bu "other seven" ifadesinden geliyor. EGO da "as many as eight" diyor.
- **GWTC `makale.ilk_yazar` "Abac": kabul.** Makale, işbirliğinin kendi eşlik makalelerini "Abac et al. 2026a/b/k" diye anıyor ("Abac, A. G., Abouelfettouh, I., Acernese, F., et al. 2026k"). Eşleştirme ipucu olarak doğru. Dergi sürümü çıkınca yine de elle bakılmalı.
- **GWTC ikinci kaynağı AstroSpace.it: doğrulanamadı.** Bağlantı koptu. Caltech, LIGO'yu işleten kurum olduğu için bağımsız sayılmaz. Bulgu 21'e bakın.
- **OSIRIS-APEX "gorev" / "kesin" ve uzaklık.** "kesin" doğru: Nature'da hakemli bir ölçüm. Parıltıya bağlamadaki temkin ("can be partially attributed", "highly suggestive") metinde ayrı bir paragrafta doğru anlatılmış. Uzaklıkta makale "around 17 million kilometres" diyor, NASA "about 10 million miles" (≈ 16,1 milyon km). Makale değerinin kullanılması doğru. Tür konusunda "arastirma" daha uygun (öneri 18).
- **Hera görseli (25 Kasım haberindekiyle aynı çizim).** Lisans uygun. ESA künyesinde Copyright "ESA-Science Office", Licence "CC BY-SA 3.0 IGO or ESA Standard Licence" yazıyor. Kredi satırı aynen alınmış. Açıklama görselin sanatçı çizimi olduğunu doğru söylüyor. 13 Aralık görüntüsünün (403187) lisansı gerçekten yalnızca "ESA Standard Licence". YÖNTEM aynı görseli iki haberde kullanmayı yasaklamıyor ve görsel haberin konusunu (Hera ile Dimorphos) gösteriyor. Bulgu yazmadım.
- **Gliese 725A "tartışmalı / tartisma" ve 16 Aralık: ikisi de doğru.** Makale "The available observations are not sufficient to identify the astrophysical origin" diyor ve üç senaryoyu eşit ağırlıkta tartışıyor. Bu, "authors present it as one of several interpretations" tanımına uyuyor. Crossref'e göre çevrimiçi yayın 16 Aralık; ASTRON da 16 Aralık'ta "published today" diyor. Space.com'un "Dec. 17" tarihi yanlış.
- **Titan görseli (ApJL Şekil 4): kullanılabilir.** Crossref'te "vor" lisansı CC BY 4.0. Şekil yazarların kendi ALMA verisi; altyazı başka bir kaynağa kredi vermiyor. Kredi satırı YÖNTEM biçiminde. "Kış kutbu" bilgisi makalede var ("Titan's winter pole (the South pole at the time of observations)"). Altyazıdaki iki küçük düzeltme için öneri 6'ya bakın.

## Doğrulanan başlıca olgular (sorunsuz)
- **Hebe:**
  - **Bülten:** 440 milyon yıl; gençlik tanrıçası; üç makale ve yazarları; ortalamada 100 Güneş kütlesinden ağır; iki küme, ikisinde de en az %50 Popülasyon III; Maiolino'nun "Most models predicted this…" ve "Hebe was completely undetectable before Webb" sözleri (çeviri kredili); Wolf-Rayet, küçük kara delik ve GN-z11 seçenekleri; %0,0001; JADES ve GA-NIFS.
  - **Maiolino vd.:** 38,8 saat; G235H; iki bileşen arası yaklaşık 120 km/s (126 ± 17); "more than two orders of magnitude"; 3 kpc; "HElium Balmer Emitter"; z = 2,04'teki ön plan gökadası (Şekil 3; turuncu leke yorumu doğru).
  - **Übler vd.:** Hγ; < 0,02 Güneş; "Is Hebe bound to GN-z11?".
  - **Rusta vd.:** > %50; tepeye ağır (top-heavy) dağılım; 2·10⁴ – 6·10⁵ Güneş kütlesi; dejenerelik.
  - **Jeon vd.:** "less natural fit", "at the limit of what is allowed".
  - **Crossref:** MNRAS 3 Aralık; A&A 716, L12, 18 Aralık; ApJL 1003, L14, 18 Mayıs; ApJ 1006, 27, 13 Temmuz.
  - **Görsel:** Kredi satırı weic2623a sayfasıyla harfi harfine aynı. Tür "Collage". Alt metin görüntüyle ve sayfadaki "Image description" ile uyumlu.
- **DESI 1917:**
  - **ESO:** 13,8 milyar yıl; Aguado'nun "13 milyar yıl" sözü; Primas alıntısı (CC BY, kredili); Koposov'un sözleri; 4MOST ve VISTA; ELT.
  - **ESO görsel sayfaları:** 14.000 ışık yılı (eso2616a), yaklaşık 6000 °C (eso2616b), Balıklar takımyıldızı (eso2616e).
  - **IAC:** önce GTC/OSIRIS ile doğrulama, ardından UVES ile ayrıntılı bileşim; DESI'nin karanlık enerji için yapıldığı; GTC 10,4 m; sönük süpernova; i-süreci.
  - **Görsel:** eso2616c, "Artwork", "ESO/M. Kornmesser", CC BY 4.0.
- **UMP-DLA-1:**
  - **NOIRLab:** Bosman ve Davies'in kurumları; 1,1 milyar yıl; GHOSTLy; 10.000'den az yıldız; 100–400 milyar; 11.000 kat; 0,1 milyar yıl; Bosman alıntısı (çeviri, "NOIRLab" kredili); UMP ve DLA adlarının açılımı.
  - **Makale (arXiv v1, "Accepted in Nature"):** karbonda 4 kat, alfa elementlerinde 3 kattan fazla; 3,16 × 10⁻⁶; J1941−4500 z = 5,215, DLA z ≃ 5,14; 30 kuasar; X-Shooter; "first gas reservoir detected below the transition discriminant"; toz çekincesi; Popülasyon III ile Popülasyon II'nin ayrılamadığı; "z < 7 may be more fruitful".
  - **Earth.com:** dört gece, 5,8 saat; kendi metni.
  - **MPIA:** ELT.
  - **Görsel:** "Illustrations", kredi aynı; sayfa "positioned in front of a distant quasar" diyor.
  - **Crossref:** lisans yalnız Springer TDM → "açık lisans değil" doğru.
- **GWTC-6.0:**
  - **Makale:** O4c tarihleri; 100 aday, p_astro ≥ 0,5; 67 aday; hepsi ikili kara delik; 7,2–81 Güneş kütlesi; GW250207 SNR 68,9, GW250114 76,9; en yakın aday, 0,20 (+0,14/−0,07) Gpc; GW250830_102418 3 derece kare ("the three-detector network drastically improved…"); χeff < 0 olasılığı %90'dan büyük iki aday; 390 + 100 = 490.
  - **EGO:** Mayıs 2023 – 18 Kasım 2025; Mayıs kataloğu; 650 milyon ışık yılı; 115 uyarı; makine öğrenmesi; IR1, 2027'nin ilk yarısı; KAGRA 3 km; GWOSC.
  - **Caltech:** Reitze'nin sözü.
- **OSIRIS-APEX:**
  - **Makale:** 21 Ağustos – 18 Eylül 2025; 5°'lik adımlarla 90°'den 115°'ye; 17 → 3 milyon km; 2 saatte bir; 400–4.300 nm; H–G ve Lambert karşılaştırması; 1.500 nm üstü; ozon ve su buharı; NOAA-20 ve ERA5 denetimi; Titan gölleri; 2027 (ilkbahar), 2029 (kış).
  - **NASA:** Simon'ın sözü; Galileo ve Deep Impact; açı ve dalga boyu boşlukları.
  - **ScienceAlert:** 2029; "small tweaks"; 2040'lar.
  - **Görsel:** 23 Eylül 2025; yaklaşık 2.100 mil (≈ 3.380 km); Atlas Okyanusu; StowCam; "NASA/University of Arizona/Lockheed Martin". Görselde üçüncü taraf telif yok.
- **Hera:**
  - **ESA 17 Aralık:** 151 m, 730 m, yaklaşık 1 km; 13 Aralık; 17 km; 1,7 m/piksel; 2,2 saat; moloz yığını; ekvator sırtı; kutuplarda kayalar; krater ve "sausage"; 13–25 km; 12 cm/s; 3–4 günde bir ateşleme; papyon rotası; 13 km; Ocak'ta küp uydular.
  - **ESA 11 Aralık:** 7 Aralık, 27 km; "fishtail" ve Kueppers'in sözü.
  - **ESA 9 Aralık:** ilk Avrupa derin uzay görevi; Mueller; 25–30 km dikdörtgen yörünge; 90°'lik dönüş; 48 s; yıldız izleyici; lazer yükseklik ölçer; Gil Fernandez'in 8 km bilgisi; Şubat 2027; Carnelli.
  - **Basın dosyası:** Mars geçişi 12 Mart 2025; 2027 ortası; yazılım deneme alanı.
- **Gliese 725A:**
  - **ASTRON:** 11,5 ışık yılı; 42–50 MHz; maser; sakin yıldız; Dünya'nın yaklaşık 3 katı kütle; Merkür'den yaklaşık 6 kat yakın; bisiklet dinamosu; bir saatlik tek gözlem, üç gün sonra sinyal yok; de Gasperin; LOFAR 2.0 ve NenuFAR.
  - **Makale:** 74 ± 16 %; 7,9σ; 11 Aralık 2020; 50–66 MHz'te < 48 mJy, 12 MHz'te en az yaklaşık 3 kat düşüş; B ≈ 18 G; 0,33 Güneş kütlesi; 103 gün; < 0,013 parlama/gün; 9.000–29.000 gün; "exciting, albeit speculative"; evre 0,24 ± 0,05.
- **Titan:**
  - **Makale (arXiv PDF):** "definitive"; ilk kararlı imin; 0,1–1 ppb; yaklaşık 0,9–3 × 10¹³ cm⁻²; P1 ve P2 tarihleri; Yönetici takdir zamanı (DDT); 245,126 / 317,405 / 319,631 GHz; 300 km'nin altında duyarlılık yok; kozmik ışınlı modellerin kötü uyumu; kış kutbu; Şekil 4.
  - **NRAO:** Thelen Caltech'te; 2008 ve 2025; glisin ve adenin; Dragonfly "2030's".
  - **NASA Dragonfly sayfası:** "NET July 2028", "Late 2034".
  - **Space.com:** 14 Aralık; 2028/2034.

## Bulgular

### Düzeltilmeli

**1. 2026-12-16-gliese-725a-radyo-sinyali, neden_onemli, 2. cümle: düzeltilmeli (kaynaksız "ilk" iddiası)**
- Sorun: "Bu, böyle bir yayının bir yıldız sisteminden ilk açık algılanması…" Kaynakların hiçbiri "ilk" demiyor. Düşük frekanslı tutarlı (maser türü) radyo yayını kırmızı cücelerden daha önce de algılandı; haberin kendi metni de "düşük radyo frekanslarında görülenlerin çoğu sık sık parlayan… etkin yıldızlar" diyor. Kaynakların söylediği yalnızca iki şey var: "en düşük frekans" ve gezegeni bilinen bir sistem için "en açık örnek".
- Kanıt:
  - ASTRON: "the lowest-frequency confirmed detection of coherent radio emission … from a stellar system beyond our own".
  - Makale (arXiv 2611.08719): "our detection represents the clearest case of coherent sub-100 MHz emission from a system with a known planet to date".
- Düzeltme: "Gezegenlerin ve yıldızların manyetik alanları başka yöntemlerle çok zor ölçülüyor; çok düşük frekanslı radyo yayını bu bilgiyi taşıyor. Makaleye göre bu sinyal, gezegeni bilinen bir sistemden 100 megahertzin altında bugüne kadar yakalanmış en açık maser türü radyo yayını; gezegen kaynaklı olup olmadığı tekrar gözlemleriyle sınanabilecek."

**2. 2026-12-18-hebe-ilk-yildizlar, ozet[6], 1. cümle ve kaynaklar[5].ad: düzeltilmeli (bağımsızlık yanlış verilmiş)**
- Sorun: Metin "Bağımsız bir destek de var: Volker Bromm'un da yer aldığı ayrı bir ekip…" diyor; kaynak adında da "(bağımsız ekip…)" yazıyor. Oysa Volker Bromm, haberin ana makalesi Maiolino vd.'nin (MNRAS) ortak yazarlarından biri. Yazar notundaki "yazarlar üç makalenin hiçbirinde yok" ifadesi yanlış. Jeon vd. ayrı bir çalışma, ama tam bağımsız değil. Haberin bağımsız haber kaynağı yine de var: Space.com.
- Kanıt: https://arxiv.org/abs/2603.20362 yazar listesi: "… William M. Baker, Torsten Böker, Volker Bromm, Andrew J. Bunker …"; https://arxiv.org/abs/2604.19075: "Junehyoung Jeon, Tae Bong Jeong, Saiyang Zhang, Volker Bromm".
- Düzeltme (ozet[6], 1. cümle): "Ayrı bir çalışma da aynı yönü gösteriyor: Junehyoung Jeon'un önderliğinde, Maiolino'nun makalesinin ortak yazarlarından Volker Bromm'un da yer aldığı dört kişilik bir ekip, Temmuz 2026'da The Astrophysical Journal'da yayımlanan çalışmasında Hebe'yi en iyi açıklayanın büyük bir Popülasyon III yıldız kümesi olduğunu, bir kara deliğin verilere daha az doğal uyduğunu buldu; ancak gereken kütlenin standart ilk yıldız modellerinin sınırında olduğunu da not etti."
- Düzeltme (kaynaklar[5].ad): "Jeon, Jeong, Zhang, Bromm, The Astrophysical Journal 1006, 27 (ayrı çalışma; Bromm, Maiolino vd.'nin de ortak yazarı; arXiv:2604.19075)". Sayfa numarası Crossref'ten: 27.

**3. 2026-12-14-titan-metanimin, ozet[2], 2. cümle: düzeltilmeli (yanlış yöntem bilgisi, haberin kendi anlatımıyla çelişiyor)**
- Sorun: "…gözlenen tayfta … doğru yerde bir çizgi görmek, molekülü kesin olarak tanımlamaya yeter." Ekip tam tersini yaptı: ilk çizgiyi bulduktan sonra ek gözlem zamanı istedi ve "kesin" sonucu toplam üç geçişe dayandırdı. Hemen sonraki cümleler bunu anlatıyor; yani cümle paragrafın geri kalanıyla çelişiyor. Bir kanalda tek bir çizgi başka moleküllerin çizgileriyle karışabilir. Makaleye göre ikinci çizgi gerçekten propan (C3H8) bandıyla iç içe.
- Kanıt: makale (arXiv 2611.19063): "Following the detection of … 245.126 GHz in P1, follow-up ALMA observations were approved under the Cycle 12 Director's Discretionary Time"; Ek B.1: "the CH2NH J = 50,5 → 40,4 transition in P2/SPW0 sits atop, and is blended with, C3H8 transitions".
- Düzeltme: "Her molekül, kendi ekseni çevresinde dönerken yalnızca kendine özgü belirli frekanslarda radyo dalgası yayar; bu frekanslar laboratuvarda ölçülmüş olduğundan, gözlenen tayfta (spektrumda: ışığın frekanslarına ayrılmış hâli) beklenen frekansların birkaçında birden çizgi görmek, molekülü güvenle tanımlamayı sağlar. Tek bir çizgi başka bir molekülün çizgisiyle karışabileceği için ekip daha fazlasını aradı."

**4. 2026-12-14-titan-metanimin, ozet[4], son iki cümle: düzeltilmeli (makalenin mantığını tersine kuruyor)**
- Sorun: "Bu sınırlamanın da bir nedeni var: ALMA verisi yaklaşık 300 kilometrenin altındaki metanimin miktarını ölçecek kadar duyarlı değil." Bu cümle, kozmik ışınlı modellerin kötü uyumunu ALMA'nın duyarsızlığına bağlıyormuş gibi okunuyor. Makalenin söylediği başka: alçak katmanlar tek tek ölçülemese de, kozmik ışınlı modeller oralarda o kadar çok metanimin üretiyor ki beklenen sinyal ölçülenden belirgin biçimde güçlü çıkıyor. Kötü uyum bu yüzden. Ayrıca "bu sınırlama" ifadesinin neyi kastettiği belirsiz.
- Kanıt: makale §3: "At altitudes <300 km … our data are not sufficiently sensitive to changes in CH2NH to provide adequate constraints …; however, photochemical profiles … with the inclusion of GCR chemistry produce significantly greater radiances than the observed data due to a secondary, stratospheric CH2NH formation site resulting in unfavorable fits to the data."
- Düzeltme: "Bunun ilginç bir yanı var: ALMA verisi yaklaşık 300 kilometrenin altındaki metanimin miktarını tek tek ölçecek kadar duyarlı değil; ama kozmik ışınları hesaba katan modeller alçak katmanlarda o kadar çok metanimin üretiyor ki, bu modellerden beklenen sinyal ALMA'nın ölçtüğünden belirgin biçimde güçlü çıkıyor. Alt atmosferdeki gerçek miktar ise hâlâ bilinmiyor."

### Öneri

**5. 2026-12-14-titan-metanimin, ozet[3], 1. cümle: öneri (anlam belirsiz)**
- Şu anki metin: "…her milyar molekülde 0,1 ile 1 arasında bulunuyor; oranı yükseldikçe artıyor."
- Sorun: "Oranı yükseldikçe artıyor" kendi kendini tekrarlıyor. Makale, oranın yükseklik arttıkça arttığını söylüyor.
- Düzeltme: "…her milyar molekülde 0,1 ile 1 arasında bulunuyor; bu oran yükseklik arttıkça artıyor."

**6. 2026-12-14-titan-metanimin, gorsel.aciklama: öneri (iki küçük doğruluk sorunu)**
- Sorun 1: "taralı elips … Titan'dan büyük olduğu için…" Görselde huzme (taralı elips) yalnızca A panelinde Titan'ın diskinden açıkça büyük. B, C ve D panellerinde yaklaşık 5.000 × 3.500 km, yani diskle aşağı yukarı aynı boyda.
- Sorun 2: Şekil açıklamasına göre B panelindeki ışımaya biraz propan da karışıyor; metin bunu söylemiyor.
- Kanıt: Şekil 4 açıklaması: "CH2NH emission in panel B includes some underlying emission from the C3H8 band".
- Düzeltme: "Sol alttaki taralı elips, ALMA'nın ayırt edebildiği en küçük ayrıntının boyutu: Titan'ın diskiyle aşağı yukarı aynı büyüklükte (A panelinde daha da büyük) olduğu için ışıma bulanık görünüyor ve metaniminin uydunun üzerinde nasıl dağıldığı ayrıntılı olarak haritalanamıyor." Ayrıca ikinci cümlenin sonuna şu eklensin: "(B panelindeki ışımaya makaleye göre biraz propan ışıması da karışıyor.)"

**7. 2026-12-16-osiris-apex-okyanus-parilti, ozet[5], 4. cümle: öneri (haber sitesinden çeviri)**
- Sorun: "Ayrıca parıltı tek başına yaşam belirtisi değil, hatta suyun kanıtı bile değil: Satürn'ün uydusu Titan'ın sıvı metan ve etan gölleri de parlıyor." Bu cümle ScienceAlert'in cümlesinin neredeyse birebir çevirisi. ScienceAlert CC BY değil; YÖNTEM haber sitelerinden çeviriyi yasaklıyor. Olgunun kendisi makalede de var.
- Kanıt: ScienceAlert: "It's not a biosignature in itself, nor even necessarily a sign of water – Titan's glint comes from its lakes and seas of liquid hydrocarbons." Makale: "liquid ethane or methane lake glints have been observed on Titan".
- Düzeltme: "Üstelik parıltı yalnızca pürüzsüz bir sıvı yüzeye işaret eder, o sıvının su olduğunu söylemez: makalenin hatırlattığı gibi Satürn'ün uydusu Titan'ın sıvı etan ve metan gölleri de parıltı veriyor. Okyanus parıltısı tek başına bir yaşam belirtisi de sayılmaz."

**8. 2026-12-17-hera-yakin-inceleme, ozet[2] 2. cümle ve ozet[4] 2., 3. ve 6. cümleler: öneri (ESA metninin yakın çevirisi)**
- Sorun: Bu cümleler ESA yazılarının neredeyse kelimesi kelimesine çevirisi. esa.int metinleri YÖNTEM'deki CC BY istisna listesinde yok. Geçen haftaki BepiColombo öneri 4'le aynı durum. Ayrıca ESA "routinely" diyor; metindeki "her gün" ise kaynakta yok.
- Kanıt: ESA 17 Aralık: "The top of the asteroid is covered in shadow here, making the crater's full structure difficult to discern, but the mysterious sausage-shaped object at its centre can be made out." ESA 9 Aralık: "Normally, ground control operators need to send carefully calculated commands for each step of a planned manoeuvre. This time, Hera did everything autonomously"; "A different aspect … is already being employed routinely".
- Düzeltme (ozet[2]): "Kraterin büyük kısmı asteroidin gölgede kalan üst yarısına düştüğü için tam biçimi seçilemiyor; yine de ortasındaki, sosise benzeyen gizemli cisim fark ediliyor."
- Düzeltme (ozet[4], 2. ve 3. cümleler): "Bu tür manevralarda her adımın komutları normalde yerdeki ekip tarafından hesaplanıp araca gönderilir; bu kez hesabı da uygulamayı da Hera'nın güdüm, seyir ve denetim sistemi tek başına yaptı."
- Düzeltme (ozet[4], 6. cümle): "Sistemin bir parçası zaten düzenli olarak çalışıyor: …" (cümlenin geri kalanı aynı kalabilir).

**9. 2026-12-16-gliese-725a-radyo-sinyali, ozet[2], 4. cümle: öneri (ASTRON metninin yakın çevirisi)**
- Sorun: "Başlangıçta sinyal gökteki hiçbir cisimle çakışmıyordu, çünkü Gliese 725A gökte alışılmadık hızla yer değiştiren bir yıldız." Bu cümle ASTRON'un cümlesinin yakın çevirisi. ASTRON metni CC BY değil.
- Kanıt: ASTRON: "The star GJ 725A moves unusually fast across the sky, such that at first, the radio signal did not line up with anything."
- Düzeltme: "Gliese 725A gökyüzünde konumunu hızla değiştiren bir yıldız olduğu için sinyal ilk başta bilinen hiçbir cisme denk gelmedi."

**10. 2026-12-16-gliese-725a-radyo-sinyali, ozet[0], 3. cümle: öneri (temkin kaybı)**
- Sorun: "…bugüne kadar doğrulanmış en düşük frekanslı radyo yayını…" Kaynak bunu yalnızca tutarlı (maser türü) radyo yayını için söylüyor. Yıldız sistemlerinden gelen her türlü radyo yayını için söylemiyor.
- Kanıt: ASTRON: "lowest-frequency confirmed detection of coherent radio emission".
- Düzeltme: "Ekip, bunun Güneş Sistemi dışındaki bir yıldız sisteminden bugüne kadar doğrulanmış, maser türünden (aşağıda anlatılıyor) en düşük frekanslı radyo yayını olduğunu söylüyor."

**11. 2026-12-18-desi-1917-demirsiz-yildiz, ozet[5], 3. cümle: öneri (yazım)**
- Şu anki metin: "…tamamen dışlanamadığını belirtiyor; Senaryoları ayırt etmek için yeni ölçümler gerekiyor."
- Düzeltme: "…tamamen dışlanamadığını belirtiyor; senaryoları ayırt etmek için yeni ölçümler gerekiyor."

**12. 2026-12-18-desi-1917-demirsiz-yildiz, gorsel.aciklama, son cümle: öneri (hangi değerin sınır olduğu belirsiz)**
- Sorun: "Makalede demir için yalnızca bir üst sınır verildiğinden bu oranlar en düşük değerlerdir." Bu cümle grafikteki üç satırın üçünü de kapsıyor gibi okunuyor. Oysa demir satırı en düşük değer değil, bir üst sınır. Üstelik grafikteki "bir milyon kat", makalenin sınırından (yaklaşık 400 bin kat) daha güçlü bir değer.
- Kanıt: Crossref özeti "[Fe/H] < −5.6"; eso2616c "1 000 000 x less Fe/H".
- Düzeltme: "Grafikteki “bir milyon kat” ESO'nun değeri; makaleye göre demir, Güneş'tekinin yaklaşık 400 binde birinden azdır ve bu yalnızca bir üst sınır. Demir miktarı üst sınır olduğundan stronsiyum ve baryumun demire oranları da en düşük değerlerdir; gerçek oranlar daha büyük olabilir."

**13. 2026-12-18-desi-1917-demirsiz-yildiz, ozet[0], 1. cümle: öneri (göreli bolluk mutlak bolluk gibi okunuyor)**
- Sorun: "…stronsiyum ve baryum açısından beklenmedik ölçüde zengin bir yıldız". Ölçülen şey stronsiyum ve baryumun demire oranı; mutlak miktarda yıldız Güneş'ten fakir. ESO "relatively high levels" diyor. Okur başlıktaki "baryumu bol" sözüyle birlikte, yıldızda Güneş'ten çok baryum olduğunu sanabilir.
- Kanıt: Crossref özeti "[Sr/Fe] > +2.56, [Ba/Fe] > +3.21"; ESO "relatively high levels of heavier elements".
- Düzeltme: "Gökbilimciler Samanyolu'nda, demiri neredeyse hiç olmayan ama demirine oranla, demirden ağır iki elementi, stronsiyum ve baryumu beklenmedik ölçüde fazla içeren bir yıldız buldu."

**14. 2026-12-16-gwtc-6-490-kutlecekim-dalgasi, ozet[2] 4. cümle ve ozet[4] 1. cümle: öneri (olasılık eşikleri)**
- Sorun: Listeye girme ölçütü p_astro ≥ 0,5, yani "en az yüzde 50"; metinde "yüzde 50'den yüksek" yazıyor. ozet[4]'teki "büyük olasılıkla" ise makalenin "probability of more than 50%" ifadesinden güçlü. Aynı haberin ozet[5]'i doğru ifadeyi kullanıyor ("olasılığı yüzde 50'yi aşan adaylar").
- Kanıt: makale özeti: "p_astro ≥ 0.5"; §4: "Mf ≥ 100 M⊙ with a probability of more than 50%".
- Düzeltme (ozet[2]): "…en az birinin onu en az yüzde 50 olasılıkla gerçek bir gök olayı sayması gerekiyor."
- Düzeltme (ozet[4]): "Sekiz sinyalde, birleşmeden geriye kalan kara deliğin kütlesi yüzde 50'yi aşan bir olasılıkla Güneş'in 100 katı ya da daha fazla."

**15. 2026-12-16-gwtc-6-490-kutlecekim-dalgasi, ozet[3], 5. cümle: öneri (tanımsız birim)**
- Sorun: "yalnızca yaklaşık 3 derece kare" ifadesindeki "derece kare" okura tanıtılmamış.
- Düzeltme: "…yalnızca yaklaşık 3 derece kare, yani dolunayın gökte kapladığı alanın 15 katı kadar." Hesap: dolunayın çapı yaklaşık 0,5° olduğundan alanı yaklaşık 0,2 derece kare.

**16. 2026-12-16-gliese-725a-radyo-sinyali, ozet[1] ve ozet[3]: öneri (tanımsız birimler)**
- Sorun: "megahertz" ve "gauss" ilk geçtikleri yerde tanımlanmamış.
- Düzeltme: ozet[1]'deki ilk geçişte "(42 ile 66 megahertz arası; megahertz, saniyede bir milyon titreşim demek)", ozet[3]'teki ilk geçişte "en fazla yaklaşık 18 gauss (gauss, manyetik alanın şiddet birimi)".

**17. 2026-12-18-hebe-ilk-yildizlar, ozet[2], 3. cümle: öneri (terim)**
- Şu anki metin: "Bu çizgiyi üretmek çok sert morötesi ışık gerektirir."
- Sorun: "Sert" sözcüğü fizik dışından okur için anlamsız.
- Düzeltme: "Bu çizgiyi üretmek çok yüksek enerjili morötesi ışık gerektirir."

**18. 2026-12-16-osiris-apex-okyanus-parilti, tur: öneri ("gorev" yerine "arastirma")**
- Sorun: Haberin bütün içeriği tek bir Nature makalesine dayanıyor: yöntem, sayılar, temkin paragrafı ve sonraki adımlar. YÖNTEM'e göre "arastirma: a specific paper"; "gorev: a space mission event (launch, arrival, result)". Kampanya bir görev etkinliği, ama haber bir makaleyi anlatıyor ve "makale" alanı da var. Yazar bu konuda doğrulayıcıya seçim bırakmıştı.
- Düzeltme: `"tur": "arastirma"`. Kesinlik değişmez.

**19. 2026-12-18-hebe-ilk-yildizlar ve 2026-12-16-gliese-725a-radyo-sinyali, makale.lisans: öneri (kurala aykırı lisans kaydı; araç davranışı)**
- Sorun: İki haberde de makale.lisans "CC BY 4.0" yazıyor. Crossref'te ise iki makale için de yalnız "am" (kabul edilmiş el yazması) sürümünün lisansı var; yayımlanmış sürümün ("vor") lisans kaydı yok. YÖNTEM, lisansın "vor" sürümünden alınmasını ve gerisinin "açık lisans değil (yayıncı koşulları)" yazılmasını istiyor. Kaydı `araclar/haber_dogrula.py` içindeki `lisans_cr()` yapıyor: "vor" kaydı yoksa herhangi bir creativecommons.org lisansına geri dönüyor (satır 226). Bu haftaki iki haberde makale şekli kullanılmadığı için şimdilik zararı yok. Ama aynı kayıt ileride bir "am"-yalnız makalenin şeklini test izin listesinden geçirebilir.
- Kanıt:
  - Crossref 10.1093/mnras/stag2336: `license: [{content-version: "am", URL: …/by/4.0/}]`.
  - Crossref 10.1051/0004-6361/202662585: aynısı.
  - Karşılaştırma için Titan (10.3847/2041-8213/aec21c) ve OSIRIS (10.1038/s41586-026-11395-6) makalelerinde "vor" CC BY kaydı var.
- Düzeltme: Ana oturum karar versin. (a) `lisans_cr()` yalnız "vor" kaydını kabul edecek biçimde düzeltilir; araç yeniden çalıştırılınca iki haberde de lisans "açık lisans değil (yayıncı koşulları)" olur. (b) Ya da YÖNTEM'e "vor yoksa am CC lisansı da kabul edilir; şekil istisnası için kabul edilmez" diye açık bir not eklenir. Elle düzeltme yapılmamalı: araç her koşuda bu alanı yeniden yazıyor.

**20. 2026-12-18-desi-1917-demirsiz-yildiz, kaynaklar[2] (IFLScience): öneri (ikinci kaynak doğrulanamadı)**
- Sorun: Haberdeki tek bağımsız haber kaynağı IFLScience. Site bana curl ile 403 verdi; engel aşılmadı. Yazar sayfayı WebFetch ile okumuş; içerik bu doğrulamada bağımsız olarak denetlenemedi. Diğer kaynaklar bağımsız değil: phys.org ESO metninin kopyası, IAC yazarların kurumu, ESO da bülteni yayımlayan kurum. Space.com'un 16 Aralık yazısı başka bir konu. Web aramasında Aralık 2026 tarihli başka bir haber çıkmadı.
- Düzeltme: Ana oturum IFLScience sayfasını izin verilen bir yoldan doğrulasın ya da yayımdan önce bağımsız başka bir haber eklesin. Hiçbiri olmazsa durum haftalık rapora "ikinci bağımsız kaynak yalnız IFLScience, doğrulayıcı erişemedi" diye yazılsın. Olguların kendisi ESO, IAC ve hakemli makalenin özetinde doğrulandı.

**21. 2026-12-16-gwtc-6-490-kutlecekim-dalgasi, kaynaklar[3] (AstroSpace.it): öneri (ikinci kaynak doğrulanamadı)**
- Sorun: Bağımsız ikinci kaynak olarak yalnız AstroSpace.it var. Bağlantı TLS el sıkışmasında koptu (iki deneme); içerik denetlenemedi. Caltech, LIGO'yu işleten kurum; EGO, Virgo'nun ev sahibi. İkisi de bağımsız değil. Yazara göre büyük haber siteleri 19 Aralık sabahı konuyu henüz yazmamıştı.
- Düzeltme: Ana oturum AstroSpace sayfasını yeniden açmayı denesin ya da çıkmışsa bağımsız İngilizce bir haber ekleyip (Space.com, Science News, New Scientist, Universe Today …) içeriğini denetlesin. Olmazsa durum haftalık rapora yazılsın. Sayıların hepsi arXiv makalesinde doğrulandı.

## Sayılar
- **Toplam bulgu: 21.** 4'ü "düzeltilmeli" (1–4), 17'si "öneri" (5–21).
- **Haber başına:**
  - Hebe: 3 (düzeltilmeli: 2; öneri: 17, 19).
  - DESI 1917: 4 (öneri: 11, 12, 13, 20).
  - Hera: 1 (öneri: 8).
  - UMP-DLA-1: 0.
  - GWTC-6.0: 3 (öneri: 14, 15, 21).
  - OSIRIS-APEX: 2 (öneri: 7, 18).
  - Gliese 725A: 5 (düzeltilmeli: 1; öneri: 9, 10, 16, 19).
  - Titan: 4 (düzeltilmeli: 3, 4; öneri: 5, 6).
  - Bulgu 19 iki habere birden ait; haber başına sayımda ikisinde de sayıldı.
- **Görsel lisansı ve kredi satırları:** 6 görselin 6'sı kendi resmî sayfasıyla uyumlu:
  - weic2623a, CC BY 4.0;
  - eso2616c, CC BY 4.0;
  - noirlab2632a, CC BY 4.0;
  - NASA görseli, kamu malı;
  - ESA 273425, CC BY-SA 3.0 IGO;
  - ApJL Şekil 4, vor CC BY 4.0, yazarların kendi verisi.

  Gerçek gözlem / sanatçı çizimi / bilimsel şekil ayrımı altısında da doğru yapılmış. GWTC ve Gliese haberlerinde görsel yok; gerekçe uygun: serbest lisanslı resmî görsel yok, Gliese makalesinin de vor lisansı yok.
- **Kesinlik etiketleri:** 8 haberin 8'i tanımlara uygun. Hebe "aday", GWTC "hakem", Gliese "tartisma" doğru seçilmiş. GWTC için makale dergide çıkınca haber_dogrula.py etiketi kendiliğinden değiştirecek; özet metnindeki "henüz hakem değerlendirmesinden geçmedi" cümlesini ise elle güncellemek gerekecek.
- **Çeviri kuralı:** CC BY kurumlarından yapılan çeviriler kredili: ESO (Primas), ESA/Webb (Maiolino), NOIRLab (Bosman). Kredisiz yakın çeviriler: ScienceAlert (öneri 7), ESA (öneri 8), ASTRON (öneri 9).

## Düzeltmeler (yazar dışı düzeltici)
Düzeltmeler 19 Aralık 2026'da veri/haberler.json'a bir Python betiğiyle işlendi (json.dumps, ensure_ascii=False, indent=1); yalnız aşağıdaki alanlar değişti.

- **1 (Gliese, neden_onemli):** Kaynaksız "ilk açık algılanma" cümlesi çıkarıldı; doğrulayıcının metni kondu ("…gezegeni bilinen bir sistemden 100 megahertzin altında bugüne kadar yakalanmış en açık maser türü radyo yayını…").
- **2 (Hebe, ozet[6] 1. cümle; kaynaklar[5].ad):** "Bağımsız bir destek" yerine doğrulayıcının metni (Jeon önderliğinde, Maiolino vd.'nin ortak yazarı Bromm'un da yer aldığı dört kişilik ekip). Kaynak adı: "Jeon, Jeong, Zhang, Bromm, The Astrophysical Journal 1006, 27 (ayrı çalışma; Bromm, Maiolino vd.'nin de ortak yazarı; arXiv:2604.19075)".
- **3 (Titan, ozet[2] 2. cümle):** "Tek çizgi yeter" cümlesi doğrulayıcının iki cümlesiyle değiştirildi (birkaç beklenen frekansta çizgi; tek çizgi karışabilir).
- **4 (Titan, ozet[4]):** "Bu sınırlamanın da bir nedeni var…" cümlesi doğrulayıcının metniyle değiştirildi (ALMA 300 km altını tek tek ölçemiyor, ama kozmik ışınlı modellerin beklenen sinyali ölçülenden belirgin biçimde güçlü; alt atmosferdeki gerçek miktar bilinmiyor). Önceki "Yazarlara göre bu, alt atmosferdeki kimyanın … düzeltilmesi gerektiğini gösteriyor." cümlesi korundu.
- **5 (Titan, ozet[3]):** "oranı yükseldikçe artıyor" → "bu oran yükseklik arttıkça artıyor".
- **6 (Titan, gorsel.aciklama):** Elips cümlesi doğrulayıcının metniyle değiştirildi ("Titan'ın diskiyle aşağı yukarı aynı büyüklükte (A panelinde daha da büyük)…"). İkinci cümleye propan notu eklendi; "B panelindeki" ifadesi anlaşılsın diye panel harfleri (A ve B, C, D; görselde yazılı) parantez içinde eklendi.
- **7 (OSIRIS-APEX, ozet[5] 4. cümle):** ScienceAlert'ten yakın çeviri cümle doğrulayıcının metniyle değiştirildi (makaleye dayandırıldı).
- **8 (Hera, ozet[2] ve ozet[4]):** ozet[2] 2. cümle, ozet[4] 2.–3. cümleler (tek cümlede birleşti) doğrulayıcının metinleriyle değiştirildi; ozet[4]'te "her gün" → "düzenli olarak".
- **9 (Gliese, ozet[2] 4. cümle):** ASTRON'dan yakın çeviri cümle doğrulayıcının metniyle değiştirildi.
- **10 (Gliese, ozet[0] 3. cümle):** "maser türünden (aşağıda anlatılıyor)" nitelemesi eklendi.
- **11 (DESI 1917, ozet[5]):** "Senaryoları" → "senaryoları".
- **12 (DESI 1917, gorsel.aciklama son cümle):** Doğrulayıcının iki cümlesi kondu (bir milyon kat ESO'nun değeri; makalenin üst sınırı yaklaşık 400 binde bir; Sr ve Ba oranları en düşük değerler).
- **13 (DESI 1917, ozet[0] 1. cümle):** Doğrulayıcının metni kondu ("demirine oranla … beklenmedik ölçüde fazla içeren").
- **14 (GWTC-6.0, ozet[2] ve ozet[4]):** "yüzde 50'den yüksek" → "en az yüzde 50"; "büyük olasılıkla" → "yüzde 50'yi aşan bir olasılıkla".
- **15 (GWTC-6.0, ozet[3]):** "3 derece kare" sonrasına "(derece kare, gökyüzündeki alanların ölçü birimi), yani dolunayın gökte kapladığı alanın 15 katı kadar" eklendi (dolunay ≈ 0,2 derece kare).
- **16 (Gliese, ozet[1] ve ozet[3]):** "megahertz, saniyede bir milyon titreşim demek" ve "gauss, manyetik alanın şiddet birimi" tanımları ilk geçişlere eklendi.
- **17 (Hebe, ozet[2]):** "çok sert morötesi ışık" → "çok yüksek enerjili morötesi ışık".
- **18 (OSIRIS-APEX, tur):** "gorev" → "arastirma". Kesinlik değişmedi.
- **19 (araç):** `araclar/haber_dogrula.py` içindeki `lisans_cr()` düzeltildi: yalnız content-version "vor" kaydı lisans sayılıyor (birden fazla vor varsa Creative Commons olan seçiliyor). Lisans listesi olup da vor kaydı yoksa (yalnız "am", "tdm" vb.) "açık lisans değil (yayıncı koşulları)" yazılıyor, bağlantı verilmiyor; lisans listesi hiç yoksa alan eskisi gibi kaldırılıyor. Araç `--yaz` ile yeniden çalıştırıldı (44 makale denetlendi, 4 değişiklik, hata yok):
  - 2026-12-18-hebe-ilk-yildizlar: CC BY 4.0 → açık lisans değil (yayıncı koşulları)
  - 2026-12-16-gliese-725a-radyo-sinyali: CC BY 4.0 → açık lisans değil (yayıncı koşulları)
  - 2026-11-24-euclid-en-uzak-kuasar: CC BY 4.0 → açık lisans değil (yayıncı koşulları)
  - 2026-12-10-rubies-olu-gokada-gaz: (lisans yok) → açık lisans değil (yayıncı koşulları)

  Makale şekli kullanan haberlerin hepsi ("Şekil: …" kredili: Titan, 3I/ATLAS, STORM 58, CW-LRD-z10, Fermi kafes pulsar, β Pictoris kedi kuyruğu) CC BY 4.0 vor lisansını korudu. Euclid ve RUBIES haberlerinin görselleri kurum görseli (ESA, ALMA/NASA/ESA/CSA), makale şekli değil; görsel lisansları değişmedi.
- **20, 21:** Bu düzeltmenin kapsamı dışında; ana oturuma bırakıldı.

Sonrasında bütün özetler 350–700 kelime ve 7 paragraf aralığında kaldı (en uzunu Hera, 697). `npx playwright test testler/haberler.spec.js testler/haber_dogrula.spec.js testler/okunus_kisaltma.spec.js`: 22/22 geçti; kısaltma izin listesi değiştirilmedi.

## Bulgu 20 ve 21: karar (ana oturum, 19 Aralık 2026)
DESI 1917 (IFLScience 403) ve GWTC-6.0 (AstroSpace.it bağlantı kesildi) haberlerinin tek bağımsız ikinci kaynağı doğrulayıcı tarafından yeniden açılamadı. Space.com, Universe Today, ScienceAlert, EarthSky, New Scientist, Science News ve Sky & Telescope akışlarında (7–19 Aralık) ve web aramasında başka bağımsız haber bulunamadı. Açık bulguyla yayımlanmaz kuralı gereği iki haber **askıya alındı**: veri/haberler.json'dan çıkarıldı, metinleri arastirma/haberler/hafta_2026-12-19_askida.json'da, DESI görseli arastirma/haberler/askida_gorsel/ altında duruyor. Bağımsız bir kaynak doğrulanırsa sonraki hafta eklenebilir.
