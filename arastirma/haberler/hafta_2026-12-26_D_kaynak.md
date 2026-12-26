# Grup D (26 Aralık 2026): kaynak notları

Üç haber: bir yeni "gorev" haberi (BepiColombo güneş kalkanı) ve geçen hafta askıya alınan iki "arastirma" haberi (DESI 1917, GWTC-6.0). İkisi için artık açılabilen bağımsız ikinci kaynak bulundu. Sayfalar curl ile indirildi (kullanıcı aracısı "urania-haber/1.0 (+https://github.com/dessn7-bit/urania)", e-posta yok). arXiv'e iki istek yapıldı (API ve PDF), arada en az 4 saniye vardı. Crossref'e iki istek yapıldı, aralarında en az 1 saniye vardı ve mailto kullanılmadı. 403 veren ya da bot denetimi olan hiçbir site zorlanmadı. iflscience.com RSS yine 403 verdi ve bırakıldı. celestrak.org'a bağlanılmadı; OpenStax / CK-12 kullanılmadı. Geçici dosyalar yalnızca /tmp/claude-0/yazar/D/ altında.

Okunuş kısaltma denetimi: testler/okunus_kisaltma.spec.js'in izin listesi ve kuralları üç habere ayrıca uygulandı (betik /tmp/claude-0/yazar/D/py/okk.js); sonuç "temiz". Bu yüzden metinde MOSIF, SIXS, ESOC kısaltmaları **kullanılmadı** (izin listesinde yoklar). Kalkan "güneş kalkanı", alet de "Güneş'ten gelen X-ışınlarını ve parçacıkları ölçen alet" diye anlatıldı.

## 1. 2026-12-18-bepicolombo-gunes-kalkani ("gorev", "ön sonuç" / "dogrulanmamis")

### Yinelenme kontrolü
veri/haberler.json'daki BepiColombo haberleri: 2026-09-03 (MTM ayrıldı), 2026-11-20 (MIXS ilk ışık), 2026-11-23 (yörüngeye giriş), 2026-12-10 (iki araç ayrıldı). Hiçbirinde kalkanın atılması ya da atılamaması anlatılmıyor; yalnızca "16 Aralık'ta bırakılacak" diye geçiyor. Yeni haber bunları tekrarlamıyor. Önceki iki olaya birer cümleyle değiniyor (Mio'nun 10 Aralık'ta ayrılması, 21 Kasım'daki yazılım hatası).

### Tarih
ESA'nın açıklaması canlı sayfada 18 Aralık 10.03 GMT damgalı (TSİ 13.03). Sayfanın kendi yayın tarihi 23 Aralık 2026 (son güncelleme). Aviation Week de 18 Aralık'ta "ESA said Dec. 18" diye yazıyor. Bu yüzden haberin tarihi ve id'si 2026-12-18. Sayfa ilk kaynak olarak 2026-12-23 tarihiyle anıldı.

### Kesinlik: "ön sonuç", kesinlik_neden "dogrulanmamis"
ESA'nın ifadesi şu: "the Mission Control Team received telemetry readings confirming successful sunshield (MOSIF) separation. However, in the following hours, the processing of additional indirect observables led the team to conclude that the sunshield is still attached … the team is continuing to analyse the available data to fully understand what happened … We will provide an update latest by mid-January."

Bu resmî bir ajans açıklaması ve kesin bir dille yazılmış ("conclude"). Yine de "kesin" seçilmedi, çünkü:
- doğrudan telemetri ve dolaylı ölçümler birbiriyle çelişiyor;
- sonuç yalnızca dolaylı ölçümlere dayanıyor ve ESA bu ölçümlerin ne olduğunu açıklamadı;
- ajans analizin sürdüğünü ve "ne olduğunu tam anlamaya" çalıştığını söylüyor;
- güncelleme Ocak ortasında gelecek.

Bu durum YÖNTEM'deki "dogrulanmamis" tanımına uyuyor: bildirilmiş ama henüz bağımsız bir denetimle doğrulanmamış bir durum. "aday" uymuyor, çünkü ESA "olabilir" demiyor. Metin bu yüzden "büyük olasılıkla hâlâ bağlı" ve "bağlı olduğu sonucuna vardı" diyor; "kesin olarak takıldı" demiyor. Kalkanın etkileri hakkında ESA hiçbir şey söylemedi. Etkiler Ars Technica'ya atfedilerek ayrı bir paragrafta verildi ("ESA bu konuda henüz bir şey söylemedi; aşağıdaki değerlendirme Ars Technica'nın haberine dayanıyor"). Doğrulayıcı ESA'nın açıklamasını tek başına "kesin" için yeterli görürse etiketi değiştirebilir. Metin her iki etikete de uyuyor.

### Kaynaklar ve kullanılanlar
- **Birincil: ESA canlı sayfa**, "Latest updates: BepiColombo's arrival at Mercury" (https://www.esa.int/articles/about-us/directorates/science/bepicolombo/latest-updates-bepicolombo-s-arrival-at-mercury, yayın tarihi 23 Ara 2026). Sayfanın hepsi okundu.
  - 16–18 Aralık bölümü:
    - 16 Ara 18.29 GMT: ESOC'ta son denetim tamamlandı ve kalkanın atılmasına onay verildi (TSİ 21.29).
    - 16 Ara 21.37 GMT: Malargüe istasyonu yaklaşık iki saatlik kesintiden sonra bağlantıyı yeniden kurdu. Kesinti beklenen bir durumdu, çünkü araç Merkür'ün arkasından geçiyordu. Saat TSİ 17 Ara 00.37'ye karşılık geliyor.
    - 17 Ara 00.31 GMT: New Norcia 3 anteni MPO'nun sinyalini aldı ve aracın "final configuration as a planetary orbiter" durumunda olduğunu doğruladı (TSİ 03.31). Ayrılmanın doğrulanması ertesi güne kaldı.
    - 18 Ara 10.03 GMT: telemetri ayrılmayı doğruladı, ama dolaylı ölçümler kalkanın bağlı olduğunu gösterdi. Araç güvende ve sıradaki adımlara (uzun tutulma dönemi ve Güneş kavuşumu) hazır. Analiz sürüyor; güncelleme en geç Ocak ortasında.
  - Diğer bölümler: 29 Ekim provası kalkanın ayrılmasını da kapsıyordu (kullanılmadı). 21 Kasım yazılım hatası (bir cümle).
  - GMT → TSİ dönüşümü: +3 saat.
- **ESA, "Mercury Magnetospheric Orbiter (Mio)"** (8 Haz 2017 tarihli sayfa, güncel). Kullanılanlar: Mio yolculukta MPO'nun üstünde ve dönemiyor; 1,8 × 3 m boyutlarındaki kalkan ve arayüz yapısı (MOSIF) ESA yapımı; ısıl koruma ile mekanik ve elektrik arayüzlerini sağlıyor; Merkür'e varıp araçlar ayrıldıktan sonra atılacak.
- **ESA, "Arrival: BepiColombo becomes first two-spacecraft mission at Mercury"** (10 Ara). Kullanılan: Mio kalkanın üstünden çıkınca ilk kez kendi elektriğini üretti; MPO 16 Aralık'ta kalkanı atmaya hazırlanıyordu.
- **ESA, "Training while flying"** (simülasyonlar). Kullanılan: kalkan Mio ayrıldıktan sonra MPO'ya bağlı kalacak ve 16 Aralık'ta bırakılacaktı.
- **ESA, "BepiColombo arrival at Mercury timeline"** (görsel sayfası, Ağustos 2026'da güncellendi). Kullanılanlar: 16 Aralık'ta kalkanın atılması ve ardından MPO'nun alçalması; 10 Mart 2027'de son yörünge; 6 Nisan 2027'de bilim. Grafikteki 480 × 1.500 km değeri 12-10 haberindeki değerle de aynı.
- **ESA bilgi kartı (factsheet)**. Kullanılan: MOSIF'i ESA sağlıyor. Ayrıca MPO'nun 1.230 kg olduğu okundu ama kullanılmadı (Ars Technica'nın "yaklaşık 1,5 ton" değeriyle karşılaştırılamıyor).
- **ESA Cosmos, SIXS sayfası**. Kullanılan: "Data provided by SIXS is mandatory for a valid fluorescence analysis of MIXS spectra." Metinde bu cümle "onun ölçümleri olmadan MIXS'in element haritası verileri doğru yorumlanamıyor" diye anlatıldı.
- **Bağımsız ikinci kaynak 1: Ars Technica**, Stephen Clark, "One of the most intricate planetary missions ever stung by its own complexity", 23 Ara 2026 (adres https://arstechnica.com/space/2026/12/europes-bepicolombo-spacecraft-finds-another-obstacle-on-rocky-ride-to-mercury/; curl ile 200 döndü, tamamı okundu). Kendi haberi: ESA açıklamasını aktarıyor ve kendi teknik değerlendirmesini ekliyor. Kullanılanlar, metinde hepsi Ars'a atfedildi:
  - kavuşum en yakın noktasına 1 Ocak'ta ulaşıyor; kesin yanıtlar birkaç hafta sürebilir;
  - Mio etkilenmiyor ve zaten bilim yörüngesinde;
  - MPO'nun aletlerinin çoğu, kameralar dahil, kalkanın öbür tarafında;
  - kalkan SIXS'in algılayıcılarını kısmen kapatıyor;
  - kalkanın metal yapısı manyetometreyi etkileyebilir;
  - yaklaşık 125 kg ek kütle, inişte ve bir yıllık görevde yörüngeyi korumak için daha fazla yakıt.
  - ESA sayfalarında bulunamayanlar: 125 kg ve aletlerin kalkana göre konumu. Bu yüzden metinde açıkça Ars'a atfedildi.
- **Bağımsız ikinci kaynak 2: Aviation Week**, Irene Klotz, "ESA Assessing BepiColombo Sunshield Release Failure", 18 Ara 2026 (curl ile 200 döndü, tamamı okundu). Kullanılanlar: kalkanı ESA için Airbus Defence and Space üretti; kalkan çok katlı yalıtımla kaplı metal bir destek yapısı; ESA açıklaması ve Ocak ortası güncellemesi teyit edildi. Kullanılmayanlar: "jeopardizing the mission" (abartılı; ESA böyle demiyor) ve fırlatma tarihi "Oct. 20" (UTC; konu dışı).

### Dışarıda bırakılanlar
- MOSIF, SIXS ve ESOC kısaltmaları (izin listesi nedeniyle).
- Ars'ın görev bedeli olarak verdiği "2 milyar dolar" (ESA kaynağında yok).
- Ars'ın Merkür'ün yoğunluğu ve 450 °C ile ilgili genel bilgileri (konu dışı).
- Aviation Week'in uçuş yolculuğu sayıları.
- hype.aero, mlq.ai, neoteo, hwbusters gibi derleme siteleri (kendi haberleri yok ya da yeniden yazım). Kullanılmadı.

### Görsel
- **Kaynak:** https://www.esa.int/media/bepicolombo-arrival-at-mercury-timeline ("BepiColombo arrival at Mercury timeline").
- **Künye:** Credits "ESA", Licence "CC BY-SA 3.0 IGO or ESA Standard Licence", Acknowledgements "ATG Europe". Kredi satırı önceki ESA haberlerindeki biçimle yazıldı: "ESA (Teşekkür: ATG Europe)".
- **İndirme:** ilk denenen …/17772652-1-eng-GB/…jpg (soru işaretsiz) 404 verdi. Kullanılan adres: https://media.esa.int/legacy/web/images/esa_multimedia/images/2018/10/bepicolombo_arrival_at_mercury_timeline/17772652-1-eng-GB/BepiColombo_arrival_at_Mercury_timeline.jpg?dl → img/haber/2026-12-18-bepicolombo-gunes-kalkani.jpg (1200×675, 64 KB).
- **İnceleme:** görsel açılıp bakıldı. Bilgi grafiği; 16 Aralık adımında MPO ve ondan uzaklaşan koni biçimli kalkan çizilmiş. İkinci adımdaki "674 x 178 000 km" değeri yazılım hatasından önceki plana ait, açıklamada belirtildi. Açıklama, grafiğin planı gösterdiğini ve dördüncü adımın gerçekleşmemiş göründüğünü söylüyor.
- **Elenen görseller:**
  - "Sunshield integration" fotoğrafları ve "BepiColombo exploded view": lisansları yalnızca "ESA Standard Licence".
  - Ars'taki ESA/Manuel Pedoussaut fotoğrafının ESA sayfasındaki lisansı bulunamadı.
  - Yörüngeye giriş sanatçı çizimi 11-23 haberinde zaten kullanılmıştı.

### Diğer
- ilgili_dersler: d35 (Merkür ve Venüs), d23 (Uzaya Çıkmak). "istanbul" alanı yok.
- Uzunluk: 537 kelime, 7 paragraf; başlık 79 karakter.
- "Tutulma dönemi" ESA'nın "long eclipse season" ifadesinin çevirisi. Metinde ayrıca tanımlanmadı, ama "kavuşum" tanımlandı.

## 2. 2026-12-18-desi-1917-demirsiz-yildiz (askıdan geri; "arastirma", "kesin")

- **Bağımsız ikinci kaynak: Universe Today**, Evan Gough, "An Ancient Star With Puzzling Chemical Fingerprints", 19 Ara 2026 (https://universetoday.com/articles/an-ancient-star-with-puzzling-chemical-fingerprints; curl ile 200 döndü, tamamı okundu).
  - Kendi yazısı: makalenin özetinden uzun alıntılar yapıyor, makale şekillerini anıyor ve kendi açıklamasını ekliyor.
  - Doğruladıkları: ApJL'de yayımlandı; ilk yazar Aguado (IAC); DESI ile keşif, GTC ve VLT ile takip; demir çizgisi yok, [Fe/H] < −5,6 (Universe Today bunu "en fazla milyonda 2,5" diye çeviriyor; bizim "yaklaşık 400 binde birinden az" ifademizle aynı değer); en uç karbon, azot ve oksijen fazlalıkları; sönük Popülasyon III süpernovaları; stronsiyum ve baryum modellerle açıklanamıyor; i-süreci; 22–50 Güneş kütlesi; proton yutulması ya da asimptotik dev kolu eşinden madde aktarımı; Aurora; yaklaşık 14.000 ışık yılı; 13 milyar yıl, Primas ve Koposov alıntıları; ELT.
  - Universe Today'in i-sürecini yalnızca eş yıldıza bağlayan cümlesi makale özetiyle tam örtüşmüyor (makale iki senaryo veriyor). Bu cümle kullanılmadı.
- **openaccessgovernment.org** okundu: ESO bülteninin yakın yeniden yazımı (aynı cümle yapısı, aynı alıntılar, aynı görsel altyazısı). Bağımsız sayılmadı ve kaynaklara konmadı.
- **Birincil yeniden denetim (26 Ara):**
  - ESO eso2616 yeniden indirildi. Yeniden doğrulananlar: "less than one-millionth"; 13 milyar ve 13,8 milyar; Primas, Allende Prieto ve Koposov alıntıları; UVES/VLT ve OSIRIS/GTC; 4MOST/VISTA; ELT; Mayall 4 m, Kitt Peak, Arizona.
  - ESO görsel sayfaları yeniden okundu: eso2616a "about 14000 light-years"; eso2616b "about 6000 ºC, somewhat hotter than the Sun"; eso2616c "Artwork", "ESO/M. Kornmesser"; eso2616e Balıklar takımyıldızı.
  - IAC bülteni yeniden okundu: GTC 10,4 m; sönük süpernova tanımı; i-süreci ("hydrogen enters very hot stellar layers"); iki senaryo; "additional measurements will be needed"; OSIRIS ölçümünün demir azlığını doğruladığı.
  - Crossref (works/10.3847/2041-8213/aec841) yeniden sorgulandı: journal-article, ApJL 1013, L48, published-online 2026-12-18, vor lisansı CC BY 4.0, 61 yazar, ilk üç yazar Aguado, Allende Prieto, Koposov. Özetteki sayılar metinle aynı. "kesin" etiketi korundu.
- **Metinde yapılan değişiklikler:**
  - IFLScience kaynaklardan çıkarıldı (403; içeriği hâlâ doğrulanamıyor).
  - Ona dayanan "yaşlanan dev yıldızlarda işleyen yavaş yol ve çok şiddetli patlamalarda işleyen hızlı yol" cümlesi şöyle değiştirildi: "Bilinen iki ana yolu var: yavaş (s-süreci) ve hızlı (r-süreci) nötron yakalama; ESO'ya göre nötron yakalama süpernova patlamalarında gerçekleşebiliyor." Bu cümlenin kaynağı ESO.
  - Universe Today kaynaklara üçüncü sırada eklendi. eklenme "2026-12-26"; tarih (2026-12-18) değişmedi.
- **Görsel:** arastirma/haberler/askida_gorsel/'den img/haber/2026-12-18-desi-1917-demirsiz-yildiz.jpg'ye kopyalandı (61.590 bayt, değişmedi). Kredi "ESO/M. Kornmesser", CC BY 4.0.
- **Uzunluk:** 683 kelime, 7 paragraf; başlık 88 karakter.

## 3. 2026-12-16-gwtc-6-490-kutlecekim-dalgasi (askıdan geri; "arastirma", "ön sonuç" / "hakem")

- **Bağımsız ikinci kaynak: Space.com**, Robert Lea, "100 new gravitational wave signals rang across the universe whispering the secrets of black holes", 23 Ara 2026 (curl ile 200 döndü, tamamı okundu). Space.com akışında bulundu.
  - Doğruladıkları: LIGO, Virgo ve KAGRA; 100 yeni sinyal, toplam 490; O4 Mayıs 2023 – Kasım 2025; GW250207 yaklaşık 650 milyon ışık yılı ve yaklaşık 35 ile 30 Güneş kütlesi; sekiz sinyalde 100 Güneş kütlesini aşan kara delik; yıldız kümesi gibi kalabalık ortam yorumu; GWTC-6.0; 2027'nin ilk yarısında ara gözlem dönemi.
  - Doğrulayıcı için not: Space.com yazısı belirgin biçimde Birmingham Üniversitesi bültenine dayanıyor (Schmidt ve Pratten alıntıları "said in a statement"), ama Space.com'un kendi metni ve YÖNTEM'in saydığı bağımsız sitelerden biri.
- **Taranan ama bulunamayanlar:**
  - phys.org "Gravitational wave discoveries reveal black hole mysteries": "Provided by University of Birmingham", yani işbirliği üyesi kurum; bağımsız değil.
  - Universe Today, ScienceAlert, New Scientist (uzay), Science News, Physics World, Quanta, Scientific American, EarthSky, Astronomy, Ars Technica ve Live Science akışlarında haber yok.
  - Sky at Night akışı 404 verdi.
  - AEI, IFAE ve LIGO Caltech sayfaları işbirliği kurumları; bağımsız değil.
  - Derleme siteleri (cosmicherald, orbital-wire vb.) kullanılmadı.
- **Birincil yeniden denetim (26 Ara):**
  - arXiv API (2612.23563): v1, 15 Ara 2026 01.54 UTC; journal_ref ve doi yok.
  - Crossref başlık araması: dergi kaydı yok. Hâlâ ön baskı; "ön sonuç" / "hakem" korundu. "henüz hakem değerlendirmesinden geçmedi" cümlesi doğru.
  - PDF (v1) yeniden indirildi. Doğrulananlar: O4c 28 Ocak 2025 17.00 – 18 Kasım 2025 16.00 UTC; 100 aday p_astro ≥ 0,5; 67 aday yanlış alarm oranı < 1/yıl; 7,2 (GW250911) – 81 (GW250711) Güneş kütlesi; hepsi ikili kara delik, yeni çift nötron yıldızı yok; GW250207 sinyal-gürültü oranı 68,9, yalnızca GW250114 (76,9) daha yüksek, en yakın aday, 0,20 (+0,14/−0,07) Gpc; GW250830 3 derece kare; sekiz aday Mf ≥ 100 Güneş kütlesi olasılığı %50'den fazla ("may thus potentially be intermediate-mass BHs"); GW250813 ve GW250818 eksi etkin dönüş; önceki toplam 390, yeni toplam 490.
  - EGO bülteni yeniden okundu. Doğrulananlar: "released today"; Mayıs kataloğu; ApJL'ye gönderim; O4'ün 18 Kasım 2025'te bitmesi; ara gözlem dönemi 2027'nin ilk yarısı ve altı ay; sekiz kalıntı; ters dönüş; sinyal-gürültü oranı 69; 650 milyon ışık yılı; nüfus eğilimleri ("still debating"); 115 uyarı ve Virgo'nun alanı yarıya indirmesi; makine öğrenmesi (gözlem sırasında evet, katalog aramalarında henüz değil; günler yerine dakikalar); KAGRA kolları 3 km.
  - Caltech yeniden okundu: Reitze ("executive director of the LIGO Laboratory at Caltech") ve "different flavors" alıntısı; LIGO 2015; tek yıldız çöküşüyle oluşamaz.
- **Kaynak değişiklikleri:** AstroSpace.it kaynaklardan çıkarıldı (geçen hafta bağlantı koptu, doğrulanamadı). Space.com üçüncü sıraya eklendi. eklenme "2026-12-26"; tarih (2026-12-16) değişmedi. Metin değişmedi; bütün olgular yukarıdaki birincil kaynaklarla yeniden eşleşti.
- **Görsel:** yok (geçen haftaki gerekçe geçerli; Space.com'daki NASA görseli genel bir kara delik çizimi olduğu için konu görseli sayılmadı).
- **Uzunluk:** 684 kelime, 7 paragraf; başlık 78 karakter.
