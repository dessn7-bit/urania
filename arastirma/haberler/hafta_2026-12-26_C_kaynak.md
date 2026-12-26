# Grup C (26 Aralık 2026): kaynak notları

İki "gorev" haberi yazıldı: Roman koronagrafının 10 milyon kat hedefi ve Mars Odyssey'nin görev sonu. Sayfalar curl ile ("urania-haber/1.0 (+https://github.com/dessn7-bit/urania)" kullanıcı aracısı, e-posta yok) indirildi. iflscience.com 403 verdi (bot engeli), aşılmaya çalışılmadı. SIMBAD (cds.unistra.fr) TAP adresi 404 verdi; yıldız bilgisi için NASA Exoplanet Archive ve Urania'nın kendi yıldız verisi kullanıldı. celestrak.org'a bağlanılmadı, OpenStax / CK-12 kullanılmadı. Geçici dosyalar yalnızca /tmp/claude-0/yazar/C/ içinde.

## 1. 2026-12-22-roman-koronagraf-hedef ("gorev", kesinlik "kesin")

### Yinelenme kontrolü
veri/haberler.json'da "2026-12-07-roman-ilk-goruntuler" (ilk görüntüler; Beta Carinae koronagraf videosu bir paragraf) ve "2026-08-30-roman-firlatildi" var. Bu haber yeni olayı (22 Aralık: 10 milyon kat, 11 Ursae Minoris, eşik gereksinimi) anlatıyor; 7 Aralık haberine yalnızca ikinci paragrafta "Urania'da 7 Aralık'ta anlattığımız" diye gönderme yapıldı, Beta Carinae ayrıntıları (113 ışık yılı, ESA dedektörleri) yinelenmedi. 11 Ursae Minoris, koronagraf "dark hole", "10 milyon" için başka kayıt yok.

### Kesinlik gerekçesi
NASA'nın resmî açıklaması ("blocked the light from a star by a factor of more than 10 million. This surpasses the minimum level of achievement required"). Ajansın olgu bildirimi olduğu için "kesin". Hakemli makale yok, "makale" alanı yok.

### Birincil kaynak
- NASA Science Roman Blog, "NASA's Roman Coronagraph Achieves Key Goal", 22 Ara 2026 (NASA Science Editorial Team). Kullanılanlar: 10 milyon kattan fazla, en düşük başarı düzeyini aşıyor; 7 Aralık'ta Beta Carinae birkaç milyon kat; 10 kat daha + daha sönük başka bir yıldızda doğrulama; 11 Ursae Minoris 1–4 Aralık; Tom Luchik'in sözü (yalnızca ilk cümlesi dolaylı aktarıldı/çevrildi, unvanı "project manager for the Roman Coronagraph at JPL through design, construction, and delivery"); doğrudan ve dolaylı yöntemler, yansıyan ışık atmosfer bilgisi taşır; "digging the dark hole"; maske, Hubble ve Webb de yapabiliyor; iki esnek ayna, golf topundan biraz büyük, her birinin arkasında yaklaşık 1.600 piston; mikroskobik kusurlar kaçınılmaz, sıcaklık değişimi ve ağırlıksızlık, fırlatmadan sonra ayar; onlarca saatlik yineleme, JPL yazılımı, IPAC işletme ekibi yüklüyor; 11 UMi'de hemen azalma; açısal fark görüntülemesi (baş çevirme benzetmesi, objektif lekesi benzetmesi); devreye alma döneminde, takvimden önce; Jüpiter benzeri gezegenler "possible"; Hubble'dan yaklaşık 100 kat iyi; Dünya Güneş'ten 10 milyar kat sönük, 10 milyar kat bastırma gerekir; Habitable Worlds Observatory. Metin kendi sözlerimle yazıldı, çevrilmedi.
- NASA Exoplanet Archive TAP (ps tablosu, default_flag=1), 26 Ara 2026: 11 UMi b, keşif 2009, yöntem "Radial Velocity" (→ "yalpalama"), dönem 516,2 gün (metne konmadı), Msini 14,74 Jüpiter kütlesi (metne konmadı), uzaklık 125,321 pc → ×3,2616 = 408,7 ışık yılı → "yaklaşık 410"; V = 5,013; dek. +71°49′26″. Urania veri/yildiz_bilgi.json: 11 UMi ("Pherkad Minor") 411,5 ışık yılı, V 5,015 — tutarlı.

### Bağımsız ikinci kaynaklar
- Nature World News, "Roman Space Telescope Dims a Star's Light Over 10 Million Times in Key Test for Finding Planets", 23 Ara 2026 (datePublished 2026-12-23T10:01). Kendi metni (bülten çevirisi değil): 22 Aralık duyurusu, 10 milyon, takvimden önce, 1.600 piston, Beta Carinae birkaç milyon → 10 kat daha, 11 UMi 1–4 Aralık, saatlerce süren onlarca tur, 11 UMi b'nin 2009'da bulunduğu ve sınama görüntülerinin onu göstermediği ("NASA does not claim that they show it"), dönme yöntemi, 10 milyar / bin kat fark. Bütün sayılar NASA ile tutarlı.
- Telescope Advisor (Editorial Team), "Roman's Coronagraph Passes Its Big Test: Starlight Cut 10 Million Times", 24 Ara 2026: 10 milyon, 1–4 Aralık, 100 kat Hubble, bin kat fark, 11 UMi ~5 kadir, Pherkad'dan 0,28°, 11 UMi b (2009, 516 gün), karanlık gökte çıplak göz / kentte dürbün (yalnızca bu son bilgi "istanbul" alanında Telescope Advisor'a atfedildi).
- Universe Today, Evan Gough, 8 Ara 2026 (Beta Carinae aşaması; ayrı kaynak): yalnızca Ilya Poberezhskiy'in "yaklaşık 10 pikometre, hidrojen atomu çapının onda biri" sözü (Universe Today'e atfedildi).
- Phys.org (23 Ara) NASA metninin aynen kopyası → bağımsız sayılmadı, listeye konmadı. astrobiology.com da NASA metni.

### "istanbul" alanı
Urania veri/yildizlar.json: Pherkad (230,1821; +71,834; 3,0 kadir), Pherkad Minor = 11 UMi (229,2745; +71,8239; 5,02). Açı hesabı: 0,283° → "0,3 derece kadar". Dolaykutupsallık: dek. +71,8° > 90° − 41,0° = 49° → İstanbul'dan hiç batmaz (hesap). Çıplak göz/dürbün yargısı Telescope Advisor'a atfedildi.

### Dışarıda bırakılanlar
11 UMi b'nin kütlesi ve dönemi; aynalardan birinin evre, diğerinin genlik hatasını düzelttiği (yalnızca Universe Today); Lyot ve koronagraf tarihi; Eric Cady ve Feng Zhao sözleri (Beta Carinae aşamasına ait); Nature World News'teki ateş böceği–far benzetmesi.

### Görsel
- NASA blog sayfasındaki ana görsel: https://assets.science.nasa.gov/content/dam/science/missions/rst/web-images/1-main-image.jpg → img/haber/2026-12-22-roman-koronagraf-hedef.jpg (1200×675, 41 KB, kalite 82). Kredi satırı aynen: "NASA/JPL-Caltech". Kamu malı (NASA görsel kullanım yönergeleri; sayfada üçüncü taraf telif notu yok).
- Görsele bakıldı: gri zeminde iki halka biçimli pikselli alan, solda açık mavi, sağda neredeyse siyah; ortada 12 köşeli gri yıldız simgesi, arada ok. Sayfa açıklaması: sol = maske sonrası, sağ = ek yıldız ışığı ayıklaması sonrası; 12 köşeli yıldız maske simgesi. Açıklamada "işlenmiş gözlem verisi" ve simgenin gerçek olmadığı yazıldı. "Koyu mavi = daha az ışık" yorumu iki panelin karşılaştırmasından çıkarıldı.

### Sözcük sayısı
8 paragraf, 545 sözcük; başlık 87 karakter.

## 2. 2026-12-08-mars-odyssey-gorev-sonu ("gorev", kesinlik "kesin")

### Yinelenme kontrolü
veri/haberler.json'da ve arastirma/haberler/ dosyalarında "Odyssey" geçmiyor. 19 Kasım arıza duyurusu da işlenmemiş.

### Tarih seçimi
Görevin sonu NASA tarafından ayrıca duyuruldu: NASA Science Mars Blog, 8 Aralık 2026 ("NASA's 2001 Mars Odyssey Ceases Operations, Perseverance Returns to Science"). Bu yüzden tarih = 2026-12-08, id 2026-12-08-…; 21 Aralık son görüntüler bülteni aynı haberin içinde anlatıldı.

### Kesinlik gerekçesi
Ajansın olgu bildirimi (görev sonu, sayılar). "kesin".

### Birincil kaynaklar
- NASA Science Mars Blog, 8 Ara 2026: tepki tekerleği Kasım başında arızalandı ve artık kullanılamaz; dört tekerlek, biri 2013'te bozuldu, ikisi çalışıyor, en az üç gerekli; iticilerle sürdürme umudu; fırlatmada 225,3 kg hidrazin; yakıt göstergesi yok; 1–2 aylık tahmin, belirsiz, her an bitebilirdi; 6 Aralık basınç düşüşü; bir iki günlük yakıt; 7 Aralık görev sonu komut dizisi.
- NASA Science Mars Blog, 19 Kas 2026: tepki tekerleği tanımı; 4–6 Kasım güvenli kip, tanımı; tekerlek dönmeyi bırakmıştı; görev 2,5 yıldan biraz uzun planlanmıştı; ilk küresel bileşim haritaları; iniş yeri tehlikeleri; üst 1 metrede su molekülleri, astronotlara yararlı gömülü buz; Phoenix, Spirit, Opportunity, Curiosity'nin inişten sonraki ilk görüntüleri; JPL yönetiyor, Lockheed Martin yaptı ve işletiyor.
- NASA/JPL bülteni 2026-099, "NASA Odyssey's Final Images of Mars Show Cratered Landscape", 21 Ara 2026: 25 yıl buz, kimya ve element haritası, bugün iniş yeri aramada kullanılıyor; 7 Aralık'ta yakıt neredeyse bitmişti; son siyah-beyaz görüntüler: Sharp Dağı ve Gale Krateri (Curiosity'nin konumu görüntüde yok), iki kraterli arazi, biri parlak beyaz kum tepeleri; ısıya duyarlı kamera (THEMIS) görünür + kızılötesi, ilk ısı görüşü, ısıl eylemsizlik (kavram anlatıldı, terim kullanılmadı); aracı ters çevirip ufka bakma, bulutlar, Arsia Mons, Olympus Mons, Phobos; THEMIS Arizona State University'nin. Görsel alt yazısı: son görüntüler 6 Kasım güvenli kipinden önce çekildi.
- NASA görev sayfası science.nasa.gov/mission/odyssey (21 Ara güncel): başka bir gezegen yörüngesinde kesintisiz çalışan en uzun görev rekoru; 7 Nisan 2001 fırlatma, Delta II 7925, Cape Canaveral, Florida; 24 Ekim 2001 yörüngeye giriş; asıl görev Şubat 2002 – Ağustos 2004, sonra 22+ yıl; ilk küresel su buzu/element/mineral haritası; altı göreve aktarma; Curiosity artık en uzun süreli Mars kâşifi.
- Görev sonu bilgi grafiği PIA26845 ("Mars Odyssey Orbiter by the Numbers", Updated December 2026, bültende): 25 yıl, 110.816 tur, 20,07 terabit veri gönderildi, 1,5 milyon görüntü, 1,45 terabit yüzey görevlerinden aktarılan veri, 6 göreve aktarma desteği.

### Kaynaklar arası farklar
- Tur sayısı: görev sayfası bir yerde "more than 110,000", başka yerde "more than 100,000"; bilgi grafiği 110.816 → 110.816 kullanıldı.
- Görüntü sayısı: görev sayfası "more than 1.5 million images" ve THEMIS için "more than 1.4 million"; bilgi grafiği 1,5 milyon → 1,5 milyon (aracın toplamı olarak).
- Güvenli kip: 19 Kasım blogu "4–6 Kasım arası güvenli kip"; 21 Aralık bülteni "6 Kasım'da güvenli kipe girmeden önce". Metinde "4–6 Kasım arasında güvenli kip" ve görsel açıklamasında "Kasım başındaki güvenli kipten önce" yazıldı (ikisiyle de çelişmiyor). Doğrulayıcı bakmalı.

### Bağımsız ikinci kaynak
- EarthSky, Kelly Kizer Whitt, "NASA's Mars Odyssey mission ends after 25 years", 11 Ara 2026 (datePublished 2026-12-11T06:21-06:00). Kendi metni: 8 Aralık duyurusu, 7 Aralık komutu, dört tekerlek / 2013 / Kasım 2026, yakıt göstergesi yok, 6 Aralık basınç düşüşü, görünür + kızılötesi kamera, aktarma. Yalnızca "araç sessizce yörüngede kalacak" bilgisi EarthSky'dan alındı ve ona atfedildi.
- IFLScience 403 (denenmedi). Diğer arama sonuçları (sciencetimes, natureworldnews, ibtimes …) açılmadı; gerek kalmadı.

### Dışarıda bırakılanlar
EarthSky'daki "Mars çevresinde 8 yörünge aracı, 6'sı çalışıyor, MAVEN geçen Aralık kaybedildi", kutuplardaki buz ve Phoenix'in 2008 doğrulaması, ışınım ölçümleri (NASA kaynaklarında bu sayfalarda doğrulanmadı). Perseverance telsiz sorunu (aynı blogda, ayrı konu). Aracın boyutları, kütlesi (725 kg), bilgisayarı. 20 yıl ve 100.000 tur eski haberleri.

### Görsel
- Bültendeki ilk görsel: https://www.nasa.gov/wp-content/uploads/2026/12/1-odyssey-triptych-1.jpg?w=2048 → img/haber/2026-12-08-mars-odyssey-gorev-sonu.jpg (1200×602, 99 KB, kalite 82). Kredi satırı aynen: "NASA/JPL-Caltech/ASU" (bülten ve görev sayfası). Kamu malı (NASA; ASU, NASA çekirdek öğesiyle birlikte NASA görev ekibi).
- Görsele bakıldı: üç eğik siyah-beyaz şerit; solda üstte büyük krater, ortada altta açık renkli dalgalı yamaç (Sharp Dağı) ve üstte engebeli kenar (Gale'in kenarı, bülten açıklamasına göre), sağda içinde parlak beyaz leke olan krater (bültendeki "bright white patch of sand dunes" bu olmalı — hangi karede olduğunu bülten söylemiyor; görsele bakarak sağdaki kare olarak yorumlandı, doğrulayıcı bakmalı). Şeritlerin eğikliği için kaynakta açıklama olmadığından açıklamaya bir şey yazılmadı.

### Sözcük sayısı
8 paragraf, 539 sözcük; başlık 82 karakter.

## Kısaltma denetimi
okunus.js ile kendi kontrolüm: okunuşta kalan büyük harf dizgileri yalnızca NASA, JPL, IPAC, EarthSky (hepsi izin listesinde). "THEMIS", "UHF", "UMi", "ASU" metinde yok (ASU yalnızca okunmayan "kredi" alanında). "225,3 kg" → "kilogram", "Delta II" → "Delta iki", "1–4 Aralık" → "1 ile 4 Aralık". Test dosyası düzenlenmedi.

## Doğrulayıcı için şüpheler
1. Odyssey görselinde beyaz kum tepeleri lekesinin sağdaki karede olduğu görsele bakılarak çıkarıldı.
2. Güvenli kip tarihleri (4–6 Kasım ve "6 Kasım'da girdi") kaynaklar arasında farklı.
3. Roman: 11 UMi'nin İstanbul'dan görünürlüğü hesap + Urania verisi; çıplak göz yargısı Telescope Advisor'a atfedildi.
4. Roman için bağımsız kaynak olarak Nature World News ve Telescope Advisor kullanıldı (Space.com / Universe Today'de 22 Aralık olayıyla ilgili yazı bulunamadı); Universe Today yalnızca 8 Aralık aşaması için.
