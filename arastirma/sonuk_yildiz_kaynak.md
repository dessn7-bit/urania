# 6–8 kadir yıldızlar: kaynak, tamlık, dönüşüm, eşleme (22 Aralık 2026)

Çıktı `veri/sonuk_yildizlar.bin` (+ açıklaması `veri/sonuk_yildizlar.json`); üreten `araclar/sonuk_yildiz.py`; okuyan yalnız `bulucu.js`.
Ham katalog depoda yok; betik verilen klasöre indirir.

## 1. Kaynak ve tamlık

| Ne | Kaynak | Alıntı |
|---|---|---|
| Ana katalog: Tycho-2, Høg E. ve ark. 2000, A&A 355, L27 (CDS I/259; tyc2 ana tablo + suppl_1 ek) | https://vizier.cfa.harvard.edu/ftp/cats/I/259/ReadMe | "Completeness to 99 per cent V ~ 11.0 mag"; "Completeness to 90 per cent V ~ 11.5 mag" |
| Neden Hipparcos değil | https://www.cosmos.esa.int/web/hipparcos/catalogue-summary | "Completeness Up to V = 7.3 - 9.0 mag (depending on sky position)" → 8 kadire kadar her yönde tam değil |
| Sayı karşılaştırması (kendi sayımımız) | iki katalog, VizieR CfA aynası | V ≤ 8: Tycho-2 45.630 (tyc2 45.470 + suppl_1 160); Hipparcos 41.411 |

Kendi denetimimiz: Hipparcos'un V ≤ 7,8 olan, konumu verilmiş 34.491 yıldızından 34.316'sı iki dosyanın (6 kadirlik + bu dosya) birinde 36″ içinde var. Kalan
175'inin hepsi Tycho-2'de var ama orada V > 8 (değişen yıldızlar, ör. HIP 13502; bileşenleri Tycho-2'de ayrı ölçülmüş çiftler).

## 2. Parlaklık ve renk

Tycho BT, VT → Johnson; kataloğun kendi belgesi (I/259 ReadMe, Note 7): "Approximate Johnson photometry may be obtained as:
V = VT -0.090*(BT-VT), B-V = 0.850*(BT-VT). Consult Sect 1.3 of Vol 1 of "The Hipparcos and Tycho Catalogues", ESA SP-1200, 1997, for details."
Dönüşüm yaklaşıktır; çok kırmızı yıldızlarda hata büyür. Hipparcos V ile fark: ortanca 0,01 kadir, %99'u 0,36 kadirin altında (V ≤ 7,8).
BT ya da VT'den biri yoksa renk boş bırakılır (dosyada 3 yıldız).

## 3. Konum ve biçim

- J2000 ortalama konumu (RAmdeg, DEmdeg). Bu alan boş olan satırlarda ("X": yalnız ~1991 gözlem konumu) Hipparcos'un öz hareketiyle J2000'e taşındı
  (ör. Groombridge 1830, HIP 57939, 7″/yıl); öz hareketi hiçbir katalogda bulunmayan 30 satır (VT < 8,8 listesinde) gözlem konumuyla kaldı.
- Küçük uçlu, sütun sütun: ra uint16, dec uint16, kadir uint8 (0,025 adım), B−V uint8 (0,02 adım; 255 bilinmiyor); kadire göre sıralı.
  40.362 yıldız × 6 bayt = 242.172 bayt. Biçimden gelen en büyük konum hatası 0,0031° (11″).

## 4. 6. kadir sınırı

- 6 kadirlik dosyadaki 5.044 yıldızın hepsi konumla Hipparcos'a, oradan Tycho-2'ye eşlendi; aynı HIP numaralı bütün bileşenler ve 5″ içindeki satırlar
  (toplam 5.268) yeni dosyaya alınmadı: 6 kadirlik dosya çiftleri birleşik ışığıyla tek yıldız olarak veriyor.
- V ≤ 6 olup 6 kadirlik dosyada bulunmayan 28 yıldız (ör. γ¹ Vel, α Cru C) yeni dosyada kaldı: arada yıldız kaybolmasın.
- Yakın çiftlerin ayrı ölçülmüş bileşenleri birleştirilmedi; ekranda üst üste binebilir.

## 5. Kullanım koşulları

- https://cds.unistra.fr/legals/ : "Reuse of the Datasets … must comply with the relevant licences"; "Datasets containing only Public Information are
  distributed under an Open Licence or ODbL … or CC-BY"; "Datasets subject to a specific licence … provided on the Dataset page".
- I/259 sayfasında ayrı bir lisans görülmedi; VizieR'in lisans sayfası (cds.unistra.fr/vizier-org/licences_vizier.html) bakıldığında 404 verdi. Askıda: katalogun
  lisans adı bu yüzden kesin yazılamıyor. Atıf uygulamada (Gökyüzü sekmesi kaynak satırı) ve README'de.

## 6. "Dürbünden bak" görünümü

- Çap 6,6°: Celestron Cometron 7×50 ürün sayfası, https://www.celestron.com/products/cometron-7x50 (6,6°; 1000 yd'de 344 ft). 22.12.2026'da sayfa doğrudan
  istekte 429 verdi (bot koruması atlatılmadı); değer arama motorunun aynı sayfadan verdiği özetle doğrulandı. Eski satıcı listelerinde 6,8° (357 ft) da geçiyor.
  Sağlama: 2·atan(344 / 2 / 3000) = 6,56°.
- M31'in elips yönü: OpenNGC PosAng 35° (kuzeyden doğuya). M42 ve M8'in yönü OpenNGC'de de, boyutun geldiği Lynds kataloğunda (VII/9, Diam1/Diam2) da yok:
  ekranda "yönü temsilî" yazıyor, büyük eksen kuzey–güney çiziliyor.
- "Bu gece" sınırı: gorunurluk.js `degerlendir` ile 0 kadirlik nokta kaynağın eşiğe uzaklığı (sönümleme ve kişisel ayar içinde). Güneş −18°'nin üstündeyse
  model alacakaranlığı içermediği için sınır verilmez.
