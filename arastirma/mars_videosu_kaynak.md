# "Mars neden geri gidiyor?" videosu: kaynaklar ve seçimler

Araç: `araclar/deney_video.js mars_geri` · sahne: `araclar/sahneler/mars.js` · senaryo: `araclar/senaryolar/mars_geri.json`. Erişim tarihi: 23.12.2026.

## Haritalar (depoda yok; araç bir kez indirir, sha256 özetini denetler)

| Ne | Dosya | Boy | Neden bu sürüm |
|---|---|---|---|
| Mars | `Mars_Viking_ClrMosaic_global_925m.tif` (USGS, "Mars Viking Global Color Mosaic 925m") | 23059×11530, 8192×4096'ya küçültülür | Açılışta Mars'ın çapı 1520 piksel. Kürenin ortasında 1 piksel = 1/760 radyan; bunun için çevrede 2π·760 ≈ 4775 piksel gerekir. 4096 yetmez, 8192 yeter. Aynı haritanın USGS sayfasındaki küçük kopyaları (1024×512 ve daha küçüğü) bu iş için yetersizdir; yeterli boyda küçük bir kopya bulunamadı (WMS'deki renkli harita başka bir üründür: MDIM 2.1). |
| Dünya (en çok yaklaşık 150 piksel) | `NE2_50M_SR_W.zip` (Natural Earth II) | 2048×1024'e küçültülür | Kamu malı, atıf istemez; ayrıntı `ay_videosu_kaynak.md`. |

- Mars haritası: https://astrogeology.usgs.gov/search/map/mars_viking_global_color_mosaic_925m . Sayfadaki kayıt: "Access Constraints: public domain", "Use Constraints: None" (sayfa bir denemede 403 verdi, sonra açıldı). USGS'nin genel kuralı (https://www.usgs.gov/information-policies-and-instructions/acknowledging-or-crediting-usgs): "Most U.S. Geological Survey (USGS) information resides in the Public Domain and may be used without restriction." ve "we ask that proper credit be given".
- Aynı renk mozaiğinin NASA sayfası (https://science.nasa.gov/resource/global-color-views-of-mars/): "About 1000 Viking Orbiter red- and violet-filter images have been processed to provide global color coverage of Mars at a scale of 1 km/pixel."; yeşil kanal kırmızı ile morun ortalamasından türetilmiştir; künyesi "NASA/JPL-Caltech/USGS". Kapanıştaki "NASA · USGS" bunun kısasıdır.
- Harita 0° boylam ortada, doğu sağda; USGS'nin aynı izdüşümdeki WMS haritasıyla yan yana bakıldı. Kutup takkeleri mozaiğin çekildiği mevsimdendir, 2026'nın mevsimi değildir.
- ffmpeg bu boydaki TIFF'i açmadığı için araç dosyayı satır satır okuyup alan ortalamasıyla küçültür (`tifftenKucult`).

## Konumlar

Her karede Astronomy Engine; gökteki Mars yer merkezli, ışık süresi ve sapınç düzeltmeli.

| Olay | Hesap |
|---|---|
| Durur (tutulum boylamı en büyük, 160,43°) | 10.01.2027 13.01 UT |
| Yeniden ilerler (tutulum boylamı en küçük, 140,93°) | 01.04.2027 14.11 UT |
| Süre / geri gidilen yol | 81,05 gün / 19,5° |
| Karşı konum | 19.02.2027 15.44 UT |
| En yakın | 20.02.2027, 0,678 AB |
| En parlak | −1,21 kadir, 19.02.2027 (Horizons −1,28) |
| Regulus'a uzaklık (19 Şubat 18.00 UT) | 4,03° |
| Takımyıldız | bütün geri hareket Aslan'da |

Durma günleri tutulum boylamına göredir; sağ açıklığa göre 11 Ocak ve 2 Nisan'dır.

JPL Horizons (https://ssd.jpl.nasa.gov/api/horizons.api , yer merkezli, astrometrik RA/Dec, 12.00 UT) ile fark: 14.11.2026 0,7″ · 15.12 0,9″ · 10.01.2027 1,8″ · 04.02 3,0″ · 19.02 2,9″ · 10.03 0,4″ · 01.04 2,4″ · 15.05 3,2″. Bu farklar iki tarafta da sapınçsız konumlar içindir; sahne sapınçlı (gökte görünen) konumu kullanır, onun farkı en çok 24″'dir. Ekranda bir piksel en az 64″'dir.

## Bakış çizgisi

Kamera tektir. Yıldızlar ve Mars'ın gökteki yeri sonsuz uzakta (yalnız yön), Güneş, Dünya ve Mars AB ölçeğindedir. Dünya'dan Mars'a giden doğrunun sonsuzdaki ucu ekranda, o yöndeki yıldızların bulunduğu noktaya düşer. Bu yüzden çizginin ucu ile Mars'ın gökteki yeri aynı hesaptan çıkar; ayrıca eşitlenmez. Ucun bıraktığı iz, 1.–2. sahnedeki izle aynı veridir. Gümüş rengi: tutulum boylamı artıyor (ileri). Turuncu: azalıyor (geri).

Gökte doğu soldadır (tutulum kuzeyi üstte). Güneş Sistemi'ne kuzeyden (tutulum düzleminin 78° üstünden) bakılır; iki gezegen de saat yönünün tersine döner. Kamera sonra Güneş'in arkasına iner ve Aslan'a bakar; orada da ileri hareket sola doğrudur.

## Seçimler (ölçüm değil)

- Mars'ın evresi ve eksen eğimi hesaptan (IAU kutbu); ekranda görünen boylam ve dönüş hızı seçimdir (gerçek hızda, günde bir dönüşle kare kare titrerdi). Işık Minnaert (k = 0,7); renk dengesi ve hafif kontrast görünüş içindir. Yörünge sahnelerinde kürelerin gece yüzü okunabilsin diye biraz aydınlatılmıştır.
- Yörünge uzaklıkları ve biçimleri gerçek; Dünya 0,17 AB yarıçapla çizilir (yaklaşık 4000 kat), Mars'ın Dünya'ya oranı gerçektir (0,532). Güneş de büyütülmüştür (yaklaşık 24 kat); çapı gerçekte Dünya'nınkinin 109 katıdır, burada küçük kalır. Güneş'in tanesi ve ışınları görünüş içindir.
- Gezegenlerin arkasındaki parlak kuyruk, son 48 günde geçtikleri yoldur.
- 1.–6. sahnelerde yalnız Mars izlenir. Aynı bölgedeki Jüpiter (Aslan'da; 18 Mart – 10 Mayıs 2027 arasında Yengeç'te) ve her ay geçen Ay bu sahnelerde çizilmez.
- Yıldızlar: uygulamanın `veri/yildizlar.json` ve `veri/sonuk_yildizlar.bin` dosyaları, gerçek konumlar. Aslan'ın çizgileri `veri/takimyildiz.json`.

## Şubat akşamı

Gün 23 Şubat 2027, 20.38–21.10 TSİ, 41° K 29° D (il düzeyi). 19 Şubat seçilmedi: o akşam %98 dolu Ay Mars'ın yalnız 17° uzağında ve gök aydınlık. 23 Şubat 21.00'de Ay ufkun 11° altında; Mars −1,18 kadir (en parlak hâlinden 0,03 kadir sönük), yönü 97°, yüksekliği 32,5°. Jüpiter (−2,5 kadir) Mars'tan parlaktır ve yaklaşık 9° sağ üstündedir; karışmasın diye ikisinin adı yazılır. Sırtlar uydurmadır, hiçbir gerçek yer değildir.

## Bilinen sadeleştirmeler

- Geri hareket, Dünya Mars'ı geçmeden yaklaşık 40 gün önce başlar ve 41 gün sonra biter; geçiş anı (karşı konum) videoda 23,4. saniyededir.
- "Şubat akşamları": Mars 41° K 29° D'de 1 Şubat'ta 20.10'da doğar, 10° yüksekliğe 21.07'de, 10 Şubat'ta 20.17'de ulaşır. Ay ilerledikçe daha erken görünür.
- 3. sahneden önce tarih 1 Nisan 2027'den Eylül 2026'ya geri sarılır (yanındaki çift ok). Gökteki Mars sarmadan önce söner, gezegenler sarma bitince kadraja girer.

## Cümleler

Her yazının kaynağı senaryo dosyasında, yazının yanındaki `kaynak` alanındadır.
