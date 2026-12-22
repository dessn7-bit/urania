# "Ay evreleri" videosu (v2): kaynaklar ve seçimler

Araç: `araclar/deney_video.js ay_evreleri_v2` · sahne: `araclar/sahneler/ay.js` · senaryo: `araclar/senaryolar/ay_evreleri_v2.json`. Erişim tarihi: 22–23.12.2026.

## Haritalar (depoda yok; araç bir kez indirir, sha256 özetini her koşuda denetler)

| Ne | Dosya | Boy | Neden bu sürüm |
|---|---|---|---|
| Ay'ın rengi | `lroc_color_16bit_srgb_8k.tif` (NASA SVS CGI Moon Kit, 2025 haritası) | 8192×4096 | Açılışta Ay'ın çapı 1480 piksel. Kürenin ortasında 1 piksel = 1/740 radyan; bunun için çevrede 2π·740 ≈ 4650 piksel gerekir. 4K (4096) yetmez, 8K yeter. |
| Ay'ın yüksekliği | `ldem_16_uint.tif` (aynı sayfa; LOLA) | 5760×2880 | Aynı hesapla 4650 piksel yeter; bir küçüğü (`ldem_4`, 1440) yetmez. Yarım metre birimli, 20 000 kaydırmalı, 1 737 400 m yarıçapa göre. |
| Dünya (şemada 140 piksel) | `NE2_50M_SR_W.zip` (Natural Earth II, 1:50m gölgeli yükselti ve su) | 10800×5400, 2048×1024'e küçültülür | Kamu malı, atıf istemez. Uydu fotoğrafı değil, idealleştirilmiş arazi örtüsüdür. Harita denizleri açık renk çizer; sahne denizi koyulaştırır (görünüş). |

- Sayfalar: https://svs.gsfc.nasa.gov/4720/ (bugün https://science.nasa.gov/svs/cgi-moon-kit/ adresine yönleniyor) ; Natural Earth kullanım koşulu https://www.naturalearthdata.com/about/terms-of-use/ : "No permission is needed to use Natural Earth. Crediting the authors is unnecessary."
- İlk taslakta Dünya için NASA Blue Marble (SVS 2915) vardı; sayfası ayrıca Reto Stöckli atfı istediği ve bu ad kapanışa okunur boyda sığmadığı için bırakıldı.
- Atıf metni: yeni sayfada istenen atıf cümlesi artık yazmıyor, yalnız kişi adları var. Aynı sayfanın 2025 arşiv kopyasında (https://web.archive.org/web/2025/https://svs.gsfc.nasa.gov/4720/) yazan: "Please give credit for this item to: NASA's Scientific Visualization Studio". Videonun kapanışında bu ad eksiksiz durur.
- Kullanım koşulu (https://www.nasa.gov/nasa-brand-center/images-and-media/): "NASA content – images, audio, video, and media files used in the rendition of 3-dimensional models, such as texture maps and polygon data in any format – generally are not subject to copyright in the United States."

## Işık

- Evre: Güneş–Ay–gözlemci açısından, piksel piksel. Konumlar Astronomy Engine (yer merkezli); Ay'ın dönüklüğü ve librasyonu uygulamanın `ay.js`'inden (`AyRehber.govde`). Gök kuzeyi üstte.
- Yüzey: Lunar-Lambert (Lommel–Seeliger ile Lambert'in evreye bağlı karışımı), `2·L·μ₀/(μ₀+μ) + (1−L)·μ₀`, `L = 1 − 0,019·α + 0,000242·α² − 0,00000146·α³` (α derece; 0'ın altına düşünce 0). Kaynak: A. S. McEwen 1991, Icarus 92, 298–311; katsayılar USGS ISIS "LunarLambertMcEwen" kaynak kodundan (https://github.com/DOI-USGS/ISIS3 , isis/src/base/objs/LunarLambertMcEwen). Dolunayda α ≈ 0, L ≈ 1, μ₀ ≈ μ: sonuç her yerde aynıdır, kenar kararmaz.
- Kabartı: LOLA yüksekliğinden, abartısız (×1). Her pikselden Güneş'e doğru yürünür; arada yükselti varsa gölge düşer. Evre açısı 50°'den 8°'ye inerken düşen gölgeler bütün yüzeyde, eğim gölgelemesi yalnız kenarda yumuşakça söner: dolunayda gölgeler cisimlerin arkasında kalır; kenardaki örnekleme de siyah çentik üretiyordu. Son görüntüye hafif bir kontrast eğrisi uygulanır (karşılaştırma bu eğriyle yapıldı).
- Dünya ışığı: karanlık tarafta albedo × 0,03 × (Ay'dan görülen Dünya'nın aydınlık kesri). Dolunayda 0. Oran görünüş için seçildi, ölçüm değildir.
- Pozlama: her evrede ve tutulmada görünüş için ayrı seçildi (fotoğraf makinesindeki poz gibi). Tutulan Ay gerçekte dolunaydan çok daha sönüktür.

## Tutulma: 31 Aralık 2028, tam Ay tutulması (İstanbul'dan görülür)

Dünya'nın tam gölgesi ve yarı gölgesi, Güneş–Dünya–Ay konumlarından her kare için hesaplanır (Güneş yarıçapı 695 700 km; Dünya 6459 km = Astronomy Engine'in hava payı eklenmiş tutulma yarıçapı). Yarı gölgede Güneş'in görünen kesri kullanılır.

| | Bu hesap | NASA (Espenak ve Meeus, Five Millennium Catalog, no 09715) |
|---|---|---|
| En büyük tutulma | 16:52:01,9 UT (uygulamanın ΔT'si 69,6 sn) | 16:53:15 TD; NASA'nın ΔT'si 77 sn ile 16:51:58 UT |
| Gama | 0,3257 | 0,3258 |
| Tam gölge büyüklüğü | 1,2518 | 1,2463 |
| Yarı gölge büyüklüğü | 2,2796 | 2,2742 |
| Yarı gölge / parçalı / tam süre | 336,9 / 209,5 / 72,3 dk | 336,2 / 208,8 / 71,3 dk |
| Tam gölgenin yarıçapı (Ay'ın uzaklığında) | 4690 km (0,71°; Ay'ın 2,7 katı) | büyüklük ve gamadan ≈ 4671 km |

Saat TD'de karşılaştırılınca fark 3,5 sn'dir (bizde 16:53:11,5); UT'deki farkta ΔT'nin iki yerde ayrı tahmin edilmesi de var. Büyüklük ve süre farkları gölgeye hava için eklenen payın iki hesapta ayrı alınmasıyla uyumludur. NASA çizelgesi: https://eclipse.gsfc.nasa.gov/LEcat5/LE2001-2100.html .
İstanbul'da (41° K, 29° D) Ay'ın yüksekliği: parçalı başlangıçta (18.07 TSİ) 4,5°, tam tutulmanın başında (19.16) 16°, en büyük anda (19.52) 22°.

Renk: "the Moon appears orangish or reddish during a lunar eclipse" (https://science.nasa.gov/moon/eclipses/). Tonun kendisi (ortada koyu, kenara doğru turuncu) görünüş seçimidir, ışınım hesabı değildir.

## Şema ve gök

- Şema: Ay'ın yörüngesine kuzeyden bakış; Güneş sağda, Ay gerçek uzanım açısında. Boylar, uzaklıklar ve eğiklik ölçekli değildir (ekranda yazar). Dünya'nın dönüşü yavaşlatılmıştır. Pirinç renkli koni Dünya'dan Ay'a bakıştır.
- "5° eğik" bölümünde bakış yörüngenin yanına iner. Ay'ın ve gölgenin yeri yine hesaptan gelir: 2 Kasım 2028 dolunayında Ay tutulum düzleminin 4,59° (31 900 km) kuzeyindedir ve yarıçapı yaklaşık 4600 km olan tam gölgeyi ıskalar. Ardından görüntü bir saniyede 31 Aralık 2028 dolunayına geçer (iki kare üst üste; aradaki iki ay gösterilmez): Ay 0,32° ile gölgenin içine girer, şemadaki küçük Ay ve büyük Ay aynı anda, aynı hesapla kararır. Dikey sapma yatay uzaklığa göre yaklaşık 5,5 kat, Dünya ve gölgenin kalınlığı ondan da çok (yaklaşık 12 kat) büyütülmüştür; bu yüzden çizimdeki eğim gözle 5°'den büyük görünür (ekranda "Ölçekli değil" yazar).
- Tepeden bakışta yörünge çizgisinin iki ucu (13,7 gün öncesi ve sonrası) birkaç piksel kaydırılıp birleştirilir.
- Yıldızlar: uygulamanın `veri/yildizlar.json` ve `veri/sonuk_yildizlar.bin` dosyalarından, o an Ay'ın arkasındaki gök, gerçek konumlar. Kare 46° göğü gösterir; Ay bu ölçeğe göre çok büyük çizilmiştir. Dolunayda silikleşir, eğiklik bölümünde görünmez, tam tutulmada geri gelir (saydamlık seçimdir).

## Cümleler

Her yazının kaynağı senaryo dosyasında, yazının yanındaki `kaynak` alanındadır.

## NASA evre görselleriyle karşılaştırma

"Moon Phase and Libration, 2026" (https://svs.gsfc.nasa.gov/5587/ , `phases_2026_plain_1080p30.mp4`, yer merkezli, gök kuzeyi üstte) ile aynı üç an çizilip aynı boya getirildi. Parlaklık bağıntısı: 13.12.2026 18:00 UT hilal 0,98 · 17.12.2026 06:00 UT ilk dördün 0,995 · 24.12.2026 01:00 UT dolunay 0,86; ±2° dönme ve ±2 piksel kayma (250 piksellik kopyada) denendi, en iyi değer üçünde de 0 / 0. Dolunaydaki düşük değerin görünen nedenleri: NASA'nın çizimi denizleri daha koyu, kenarı kabartılı gösterir; burada dolunayda kenar kararması ve kabartı yoktur.

## Tekrarlanabilirlik

Aynı bilgisayarda `EKRAN_KARTI=1` ile art arda iki koşunun 1038 karesi de aynı çıktı (sha256, 23.12.2026). Başka ekran kartında ya da yazılım çizimiyle kareler birkaç ton farklı olabilir; bu sınanmadı.
