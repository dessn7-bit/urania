# "En yakınken neden kış?" videosu: kaynaklar ve seçimler

Araç: `araclar/deney_video.js en_yakin_kis` · sahne: `araclar/sahneler/kis.js` (ortak parçalar `ortak.js`) · senaryo: `araclar/senaryolar/en_yakin_kis.json`. Erişim tarihi: 23.12.2026.

## Haritalar (depoda yok; araç bir kez indirir, sha256 özetini denetler)

NASA Blue Marble: Next Generation, "Topography and Bathymetry", ocak ve temmuz, 21600×10800 JPEG; 8192×4096'ya küçültülür. Adresler ve özetler senaryodadır.

- Sayfa: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/
- İstenen atıf (https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/): "Anyone using or republishing Blue Marble: Next Generation please credit “NASA Earth Observatory.”"
- Kullanım (https://science.nasa.gov/earth/faq/): "Most materials published under science.nasa.gov/earth, including images, are freely available for re-publication or re-use, including commercial purposes, except for where copyright is indicated." Haritanın sayfasında telif uyarısı görülmedi. NASA'nın genel kuralı: https://www.nasa.gov/nasa-brand-center/images-and-media/
- İçerik: 2004'ün aylık bileşimleri, Terra / MODIS. Kar örtüsü gerçekten değişir: "advancing and retreating Northern Hemisphere snow cover".
- Sınırlar (teknik belge, https://assets.science.nasa.gov/content/dam/science/esd/eo/content-feature/bluemarble/bmng.pdf): kutup kışında ışık olmadığından kuzeyin karı sonbahar ile ilkbahar arasında ara değerdir ("Snow reflectances are linearly interpolated between autumn and spring values."); denizler mevsimle değişmez, deniz buzu haritada görülmüyor (belgede ayrıca yazmıyor, haritaya bakılarak); kabartma gölgesi veriden eklenmiştir.
- İzdüşüm eşit aralıklı, sol kenar 180° batı.

Bulut eklenmedi: videonun kanıtı olan kar örtüsünü örterdi.

## Sayılar (Astronomy Engine; USNO ve JPL Horizons ile karşılaştırıldı)

| Ne | Hesap | Kurum |
|---|---|---|
| En yakın | 3 Ocak 2027 02.08 UT, 147,104 milyon km | USNO 02.33 UT; Horizons 147,105 milyon km |
| En uzak | 5 Temmuz 2027 05.04 UT, 152,100 milyon km | USNO 05.06 UT; Horizons 152,100 milyon km |
| Fark | 4,996 milyon km: temmuzdakinin %3,28'i, ocaktakinin %3,40'ı | Horizons 4,996 milyon km |
| Güneş'in görünen çapı | 32,52′ ve 31,45′, oran 1,034 | |
| 3 Ocak, 41° K 29° D | 08.29–17.48 TSİ, 9 sa 19 dk; öğle 26,2° | USNO 08.29–17.48; 26,18° |
| 5 Temmuz, 41° K 29° D | 05.38–20.39 TSİ, 15 sa 2 dk; öğle 71,8° | USNO 05.38–20.39; 71,78° |
| Gündüz farkı | 5 sa 43 dk | USNO'nun dakikaya yuvarlı saatlerinden 5 sa 42 dk |
| Aynı demetin yayıldığı alan | sin 71,8° / sin 26,2° = 2,15 | |

USNO: https://aa.usno.navy.mil/api/seasons?year=2027 · https://aa.usno.navy.mil/api/rstt/oneday?date=2027-01-03&coords=41,29&tz=3 (temmuz için 2027-07-05) · https://aa.usno.navy.mil/api/celnav?date=2027-01-03&time=10:08:00&coords=41,29 (temmuz için 10:09:00). Horizons: https://ssd.jpl.nasa.gov/api/horizons.api , Güneş ile Dünya merkezleri arası.

Günberi anı iki hesapta 25 dakika ayrılır; uzaklık o saatlerde çok az değiştiği için sayı değişmez.

## Sahnelerde hesaptan gelenler

- Dünya'nın ekseni ve Güneş'in yönü her karede hesaptan; gece-gündüz sınırı, kutbun karanlıkta oluşu ve 41° çemberinin gündüz payı bunların sonucudur. Çemberin altın yarısı Güneş'in ufkun üstünde olduğu yerdir (doğuş ve batış −0,833°).
- İki Güneş'in çap oranı 3 Ocak ve 5 Temmuz uzaklıklarından.
- Demetler yerle 71,8° ve 26,2° yapar, ikisinin genişliği aynıdır; lekenin boyu 1/sin, aldığı ışık sin ile değişir. Ekrandaki parlaklık oranı, pus ve ton eğrisi yüzünden daha küçüktür.
- 3. sahnenin sonunda Dünya'ya düşen iki demetin genişliği aynıdır; "yatık" yazan 41° K'nin, "dik" yazan Güneş'in tam tepede olduğu enlemin (22,8° G) öğle yerine iner; izin içi eşit genişlikte ek ışık alır. Halkalar demetlerin küre üstündeki gerçek izleridir.
- Ufuktaki iki yay 41° K 29° D'de iki günün Güneş yoludur; iki Güneş aynı saatte yürür (öğleden uzaklık). Gündüzün uzunluğu Güneşlerin doğup battığı anlardan okunur; yayın eni süreyle orantılı değildir.
- Yörünge sahnesinde eksenin yönü değişmez; Güneş'e göre durumu yılla değişir.

## Seçimler (ölçüm değil)

- "Ölçekli değil" yazan sahnelerde Güneş, Dünya ve yörünge büyütülüp yaklaştırıldı. Yörünge yarıçapı 2,7, Güneş'in yarıçapı 0,8 Dünya yarıçapı çizilir; gerçekte Güneş'in çapı Dünya'nınkinin 109 katıdır.
- 1. ve 3. sahnede Güneş ile Dünya'nın ekrandaki yerleri kompozisyondur. Dünya'yı aydınlatan ışığın yönü o kamera için hesaplanan gerçek yöndür; kamera, ışık ekranda Güneş'in durduğu yandan gelecek biçimde seçildi (1. sahnede Güneş solda ve biraz arkada).
- Dünya'nın dönüşü hızlandırıldı; 7. sahnede dönüş, yılın geçişinden bağımsız ve yavaştır (gerçekte 183 kez döner, kare kare titrerdi).
- Kar yalnız iki haritadan gelir. Arada harita güneyden kuzeye doğru karıştırılır (geçiş şubat sonu ile haziran arasında); ara tarihlerdeki kar sınırı ölçüm değildir.
- Güneş'in yüzeyi (taneler, alevler) yordamsaldır, gerçek görüntü değildir. Demetler, çakıllı zemin ve ufuktaki sırtlar uydurmadır; gerçek bir yeri göstermez.
- 4. sahnede ikinci demet birinciden ayrılırken üst üste gelen yerde ışık toplanmaz; her an tek demetin parlaklığı çizilir.
- 5. sahnede düşey ölçek yatayın yaklaşık üç katıdır.
- Gece yüzü okunabilsin diye hafifçe aydınlatıldı.

## Cümleler

| Cümle | Dayanak |
|---|---|
| Üç Ocak'ta Güneş'e yılın en yakın noktasındayız. | USNO, yukarıda; 2027 için |
| Temmuza göre beş milyon kilometre daha yakınız. | https://science.nasa.gov/earth/earth-observatory/milutin-milankovitch/ : "the Earth is 5 million kilometers closer to Sun at perihelion than at aphelion." |
| Ama bu, uzaklığın yalnızca yüzde üçü. | https://aa.usno.navy.mil/faq/seasons_orbit : "the distance to the Sun at perihelion is only about 3% less than its distance at aphelion." |
| Asıl neden, Dünya'nın yan yatık dönmesi. | https://spaceplace.nasa.gov/seasons/en/ : "Earth's tilted axis causes the seasons." Eğiklik 23,4°: https://science.nasa.gov/earth/facts/ |
| Ocakta bizim yarım küremiz, Güneş'ten öteye bakıyor. | https://www.weather.gov/fsd/season : "The northern hemisphere is tipped away from the Sun, producing short days and a low sun angle."; 3 Ocak'ta Güneş'in dik açıklığı −22,8° |
| Işık yere yatık geliyor, aynı ışık daha geniş bir alana yayılıyor. | https://www.weather.gov/lmk/seasons : "When the sun is lower in the sky, the light gets more spread out over the surface of the earth" |
| Üstelik gündüz, altı saate yakın daha kısa. | 41° K için, 5 Temmuz'a göre 5 sa 43 dk; güneyde fark daha küçüktür |
| Aynı gün Avustralya'da, yazın ortası. | https://www.bom.gov.au/news-and-media/solstices-equinoxes-and-the-seasons : "summer – the warmest 3 months: December, January and February" |
| Yani mevsimi yapan uzaklık değil, eğiklik. | https://spaceplace.nasa.gov/seasons/en/ : "Earth's distance from the Sun is not the cause of the seasons." |
