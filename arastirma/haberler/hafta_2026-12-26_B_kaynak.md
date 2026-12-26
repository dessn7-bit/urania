# Grup B (26 Aralık 2026): kaynak notları

İki "gorev" haberi yazıldı: Voyager 1'in bilim verisine dönüşü ve Curiosity'nin Mars yüzeyindeki süre rekoru. Sayfalar curl ile ("urania-haber/1.0 (+https://github.com/dessn7-bit/urania)" kullanıcı aracısı, e-posta yok) indirildi. jpl.nasa.gov 403 verdi (www.jpl.nasa.gov/images/pia26844 ve JPL haber sayfası); aşılmaya çalışılmadı. celestrak.org'a bağlanılmadı, OpenStax / CK-12 kullanılmadı, arXiv/Crossref gerekmedi. Geçici dosyalar yalnızca /tmp/claude-0/yazar/B/ içinde. NASA metinleri çevrilmedi, kendi sözlerimle yazıldı; yalnızca kısa alıntılar (Badaruddin, Carsten) özetlenerek çevrildi ve kişiye/kaynağa atfedildi.

## 1. 2026-12-22-voyager-1-bilim-verisi ("gorev", kesinlik "kesin")

### Yinelenme kontrolü
veri/haberler.json'da Voyager için tek kayıt var: 2026-10-29-voyager-1-isik-gunu (bir ışık günü eşiği, Ekim'deki 48 saatlik kesinti, güç tasarrufu). O kaydın 21 Kasım güncellemesi yalnızca "14 Kasım'dan beri veri alınamıyor" diyor. Yeni haber kesintinin çözümünü (8 Aralık mühendislik verisi, 17/19 Aralık bilim verisi) anlatıyor; ışık günü ve Ekim kesintisi yalnızca bir cümleyle anılıp eski habere yönlendirildi. Aynı konuda başka kayıt yok.

### Kesinlik gerekçesi
NASA'nın resmî görev blogu bir olguyu bildiriyor (veri geldi, tarihler belli) → "kesin". Durum vektörlerinin neden bozulduğu bilinmiyor; metinde "hâlâ araştırılıyor" diye verildi. Saat uyumsuzluğu NASA'da "expect" (beklenti) olarak geçiyor; metinde "tahmin ediyor" dendi.

### Birincil kaynaklar (NASA Voyager blogu, science.nasa.gov/blogs/voyager/)
- 22 Ara 2026, "NASA's Voyager 1 Returns Science Data to Earth Again" (datePublished 2026-12-22T15:21-05:00). Kullanılanlar: bir aydan uzun aradan sonra ilk bilim verisi; komut 17 Aralık, ilk veri 19 Aralık'ta Derin Uzay Ağı'na; 14 Kasım'da bilim ve mühendislik verisi durdu, taşıyıcı sinyal sürdü; mühendislik verisi 8 Aralık'ta, uçuş verisi alt sisteminin normal ayarları geri getirilince; "45 yıl önceki benzer olayın belgeleri"; yalnızca mühendislik verisi gönderilen modda tutuldu; üç bilgisayardan ikisinin tam bellek dökümü, gelecek hafta incelenecek; üçüncüsü (computer command subsystem → "komutları yürüten bilgisayar") ardından; bu bilgisayarın saatinin uçuş verisi alt sistemiyle uyumsuz olması bekleniyor, düzeltme 2027 başı; Badaruddin alıntısı (zamanlama testi, kayıtlı yönelim dizisinin zamanlaması, yılın ilk haftaları) — özetlenerek çevrildi; anten yine yeterince doğru yöneltilebiliyor, ayarlar birkaç hafta süren gruplar hâlinde, inceltme birkaç ay; bir ışık günü ≈ 25,9 milyar km, bir gün gidiş bir gün dönüş; 61.155 km/sa ("yaklaşık 61.000"); 2012'de helyosferden çıkan ilk araç, Voyager 2 2018; helyosfer tanımı.
- 10 Ara 2026, "NASA's Voyager 1 Sending Data to Earth Again". Kullanılanlar: 8 Aralık; mühendislik verisi = sağlık bilgisi; uçuş verisi alt sistemi sıfırlandı ve "state vectors" (yanlış ayarlanmış ayar listesi) düzeltildi; nedeni hâlâ araştırılıyor; 1981 ve 2023'te benzer olay, her biri farklı nedenle; 1981 kayıtları yardımcı oldu; tam bellek dökümü planı.
- 18 Kas 2026, "Voyager 1 Engineers Analyze Data Issue, Ready to Confirm Light-day". Kullanılanlar: 14 Kasım, Canberra anteni kilitlendi, taşıyıcı sinyal var veri yok; taşıyıcı sinyal yönelim bilgisayarının, antenin ve vericinin çalıştığını gösteriyor; veri yokluğu veriyi toplayıp biçimlendiren bilgisayarı işaret ediyor; tanı "weeks or longer"; 1977 fırlatma.

### Bağımsız ikinci kaynak
- CNN, Jacopo Prisco, "Voyager 1 comes back to life thanks to a 45-year-old fix", 23 Ara 2026. cnn.com yerine CNN Newsource üzerinden yayımlayan KESQ sayfası açıldı (https://kesq.com/cnn-other/2026/12/23/...; aynı metin 10news, scrippsnews vb.'de de var). Kendi haberi: Badaruddin'in CNN'e özel sözleri ("remarkably similar to the 1981 problem", 1981 belgeleri bir hipotez ve bir yöntem verdi) — özetlenerek çevrildi, CNN'e atfedildi; mühendislik verisinin içeriği (sıcaklık, güç düzeyi, bilgisayarların durumu) — "CNN'in aktardığına göre" diye kullanıldı; 49 yaşındaki araç (neden_onemli'de "neredeyse 50 yaşındaki").
- FARK: CNN verinin "17 Kasım"da durduğunu yazıyor; NASA'nın iki blog yazısı 14 Kasım diyor. NASA'nın tarihi kullanıldı, CNN'in tarihi metne konmadı.
- popsci.com/science/voyager-1-fixed/ arama sonucunda çıktı ama 2024 tarihli (eski olay); kullanılmadı.

### Dışarıda bırakılanlar
Ekim'deki 48 saatlik kesintiyle bağlantı araştırması (18 Kasım blogu; sonuç bildirilmedi). Işık günü doğrulamasının ayrıntısı (eski haberde var). Kilometre/mil çevirileri dışında sayı yok.

### Görsel
- Blog yazısının kendi görseli: https://assets.science.nasa.gov/dynamicimage/assets/science/missions/voyager/images/1_Voyager_artist_concept.jpg?w=1600 → img/haber/2026-12-22-voyager-1-bilim-verisi.jpg (1200×675, 150 KB). Sayfadaki resim altı: "This artist's concept depicts one of the twin Voyager probes speeding away. Credit: NASA/JPL-Caltech". Kamu malı (NASA). Görsele bakıldı: mor-turkuaz yıldızlı zemin önünde siluet hâlinde Voyager, açık renkli çanak anten, solda uzun kol. "Sanatçı çizimi" olarak belirtildi. Eski Voyager haberinin görseli (PIA17049) farklı bir çizim.

### Sözcük sayısı
8 paragraf, 515 sözcük; başlık 72 karakter.

## 2. 2026-12-23-curiosity-en-uzun-gorev ("gorev", kesinlik "kesin")

### Yinelenme kontrolü
veri/haberler.json'da Curiosity, Opportunity, "özçekim", "Valle Grande" için kayıt yok (Mars konulu kayıtlar: Alba Mons, ESCAPADE, MMX, Teghaza 001 — farklı konular).

### Kesinlik gerekçesi
NASA/JPL'nin resmî bülteni bir olguyu (görev süresi rekoru, sol sayısı) bildiriyor → "kesin".

### Birincil kaynaklar
- NASA/JPL bülteni 2026-102, "NASA's Curiosity Mars Rover Becomes Longest-Operating Surface Mission", 23 Ara 2026 (datePublished 2026-12-23T11:02-05:00). Kullanılanlar: rekor 23 Aralık (Çarşamba), sol 5.112, Opportunity'den bir fazla; 2012'de Gale Krateri'ne iniş; sol = 24 saat 39 dakika; özçekim 11 ve 17 Aralık (sol 5.101 ve 5.106); Valle Grande vadisi, arkada "Cordillera" tepesi (butte); kuzey krater kenarı puslu ufukta; yakın zamanda delme, kristalleşmiş tortudan pirinç tanesi büyüklüğünde pulcuklar; inişten iki yıl sonra Sharp Dağı'na tırmanış, dağ 5 km; 26 Ağustos 2026'da 1 km yükselme rekoru; özçekimler yakın çekim kamerası (MAHLI; metinde kısaltma kullanılmadı) ile 2,5 m kolun ucunda; onlarca konum; 57 kare, her biri bir kol hareketi, Dünya'da birleştirme; Mastcam (metinde "direkteki ana kamera") 17 Aralık'ta üst manzarayı tamamladı; renkler Dünya ışığına göre ayarlandı; fren aşınması, kol hareketleri çoğunlukla bilime ayrılıyor; beş yıldır ilk özçekim; Joseph Carsten 2012'deki ilk özçekimi tasarladı, yöntemi frenlere binen yükü sıradan bir bilim gününe yakın düzeye indirecek biçimde uyarladı; Carsten alıntısı (özetlenerek çevrildi, "NASA bülteninden" diye kredilendi); JPL yapıp yönetiyor, Malin Space Science Systems iki kamerayı yaptı ve işletiyor.
- NASA görev sayfası https://science.nasa.gov/mission/msl-curiosity/ : fırlatma 26 Kas 2011, iniş 6 Ağu 2012; ana soru mikroplara uygun koşullar; görevin başında geçmişte yaşanabilir ortamlara dair kimyasal ve mineral kanıt; "continues to explore the rock record from a time when Mars could have been home to microbial life"; 23 Aralık 2026 itibarıyla en uzun Mars yüzey görevi.
- Curiosity blogları (sol 5097–5103 ve 5104–5110) yalnızca bağlam için okundu (Valle Grande'ye tırmanış, Cordillera tepesinin tabanının görüntülenmesi, Mars'ta kış). Metne bir şey alınmadı.

### Bağımsız ikinci kaynak
- Popular Science, Andrew Paul, "NASA's Curiosity rover sets Martian record", 23 Ara 2026 (datePublished 2026-12-23T15:00-05:00). Kendi metni: 5.112 Mars günü, 23 Aralık, Opportunity'nin 2018'deki rekorunu geçti, Valle Grande, Cordillera, 6 Ağustos 2012 iniş, 1 km yükselme, MAHLI + Mastcam, 57 kare, 11 ve 17 Aralık, son özçekim 2021, Carsten alıntısı. Hepsi bültenle tutarlı.
- PopSci'deki "orijinalde iki yıllık görev", "yaklaşık 24 mil yol", "neredeyse 15 yıl" bilgileri NASA kaynağında doğrulanmadığı (ya da yuvarlama tartışmalı olduğu) için kullanılmadı.

### Dışarıda bırakılanlar
Kol hareketlerini gösteren video, Perseverance'a uyarlanan yöntem, Mars Odyssey'e veda (blog), Opportunity'nin görev bitiş ayrıntıları (bültende yok).

### Görsel
- Bültenin kapak görseli: https://www.nasa.gov/wp-content/uploads/2026/12/1-pia26844-curiosity-selfie-.jpg?w=1638 → img/haber/2026-12-23-curiosity-en-uzun-gorev.jpg (960×1200, 213 KB). Dosya adına göre Photojournal numarası PIA26844. Kredi satırı bültende aynen "NASA/JPL-Caltech/MSSS"; kamu malı (NASA görsel kullanım yönergeleri; MSSS NASA ile birlikte).
- Photojournal sayfası BULUNAMADI: images-api.nasa.gov'da PIA26844 sonuç vermedi, science.nasa.gov/photojournal/ son kayıtlarında ve WordPress aramasında yok, photojournal.jpl.nasa.gov/catalog/PIA26844 ana sayfaya yönleniyor, jpl.nasa.gov/images/pia26844 403. Bu yüzden kaynak_url olarak resmî NASA bülteni verildi. Doğrulayıcı daha sonra Photojournal sayfası çıkarsa kaynak_url'yi değiştirebilir.
- Görsele bakıldı: tozlu kahverengi zeminde düz, açık renkli kaya plakaları arasında Curiosity; direk ve kamera başı solda, arkada alçak tepeler, pembemsi puslu gökyüzü. Kolun görünüp görünmediği hakkında bültende bilgi olmadığı için metne bir şey yazılmadı. "Gerçek fotoğraf (birleştirilmiş)" olarak belirtildi.

### Sözcük sayısı
7 paragraf, yaklaşık 430 sözcük; başlık 83 karakter.

## Kısaltma kontrolü
Okunan alanlarda kalan büyük harf dizgileri: NASA, JPL, CNN (hepsi testin izin listesinde). MAHLI, MSSS, FDS, DSN metinde kullanılmadı (MSSS yalnızca okunmayan "kredi" alanında).

## Doğrulayıcı için şüpheler
1. CNN'in "17 Kasım" tarihi NASA'nın 14 Kasım'ıyla çelişiyor; NASA'nınki kullanıldı.
2. Curiosity görselinin Photojournal sayfası bulunamadı; kaynak_url bülten.
3. "Valle Grande (Büyük Vadi)" çevirisi bizim.
