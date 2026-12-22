"""Ders kaynaklarındaki Wikipedia KOPYASI adreslerini asıl Wikipedia adresine (yalnız en.wikipedia.org) çevirir:
IPFS yansıları, cavac.at, wikiwand.com, Kiwix aynaları ve Wikipedia'nın web arşivi anlık görüntüleri (UNT web arşivi,
web.archive.org). Kopyalar eski anlık görüntü olabilir ve bazılarında (cavac.at) sayfaya gizlenmiş talimatlar bulundu;
okura her zaman asıl kaynak gösterilir. Wikipedia DIŞI sitelerin arşiv kopyalarına dokunulmaz (asıl sayfa kalkmış olabilir).
Ayrıca kalkmış (404) ya da taşınmış sayfaların adresini TASINAN tablosundaki doğrulanmış yeni adrese çevirir.
Kullanım: python3 araclar/kaynak_url_duzelt.py   (arastirma/dersler_v2/*.json, *_kaynak.md, arastirma/*.md, cizim_*.js)
İki kez çalıştırılırsa ikincisi 0 değişiklik verir."""
import glob, os, re
K = os.path.join(os.path.dirname(__file__), '..')
WP = r'https://en.wikipedia.org/wiki/\1'
SON = r'([^"\'\s|]+?)(?=["\'\s|]|\)(?:["\'\s|,.;]|$)|$)'   # başlıkta ")" olabilir: "Meridian_(astronomy)"
DESEN = [
    (re.compile(r'https://[a-z0-9]+\.ipfs\.4everland\.io/wiki/' + r'([^"\'\s|]+?)\.html'), WP),
    (re.compile(r'https://ipfs\.ssi\.eecc\.de/ipns/en\.wikipedia-on-ipfs\.org/wiki/' + SON), WP),
    (re.compile(r'https://en\.wikipedia-on-ipfs\.org/wiki/' + SON), WP),
    (re.compile(r'https://cavac\.at/cavacopedia/' + SON), WP),
    # wikiwand.com/en/articles/X, wikiwand.com/en/X, wikiwand.com/EN/X (www. ile ya da değil)
    (re.compile(r'https?://(?:www\.)?wikiwand\.com/(?:en|EN)/(?:articles/)?' + SON), WP),
    # Wikipedia'nın web arşivi anlık görüntüleri: webarchive.library.unt.edu ve web.archive.org
    (re.compile(r'https?://(?:webarchive\.library\.unt\.edu|web\.archive\.org)/(?:web|eot\d+)/\d+[a-z_]*/https?:/{1,2}en\.wikipedia\.org/wiki/' + SON), WP),
    # Kiwix aynası (wiki.krisyotam.com/content/wikipedia_en_all_.../X)
    (re.compile(r'https?://wiki\.krisyotam\.com/content/wikipedia_en_[a-z_]+_\d{4}-\d{2}/' + SON), WP),
]
# Kopya sayfa adları asıl başlığa (Kiwix "1P/Halley" sayfası Wikipedia'da "Halley's Comet" maddesidir)
BASLIK = {'https://en.wikipedia.org/wiki/1P/Halley': "https://en.wikipedia.org/wiki/Halley%27s_Comet",
          'https://en.wikipedia.org/wiki/ocean': 'https://en.wikipedia.org/wiki/Ocean'}
ETIKET = [  # kaynak adındaki kopya notu
    (re.compile(r' \((?:Wikiwand|IPFS kopyası|IPFS yansısı|UNT web arşivi, \d{4})\)'), ''),
    (re.compile(r'Wikipedia \((?:Wikiwand|IPFS kopyası)\)'), 'Wikipedia'),
    (re.compile(r'Cavacopedia \(Wikipedia kopyası\) – '), 'Wikipedia: '),
]
# Kalkmış ya da taşınmış sayfalar (22.12.2026 denetimi, kayıt #2): eski tam adres → (yeni adres, varsa yeni kaynak adı (eski ad, yeni ad)).
# Her yeni sayfa açıldı ve derste dayanılan bilgi içinde bulundu. Önce aynı kurumun güncel sayfası, yoksa web arşivi kopyası.
WA = 'https://web.archive.org/web/'
# IMO takvimi (d19) burada yok: değerler iki ayrı sayfaya bölündü, kaynakta tek tek düzeltildi; d22_kaynak.md'deki eski kayıt yerinde kalır.
TASINAN = {
    'https://apex.asteroidmission.org/preview/About/About_Apophis.html': ('https://science.nasa.gov/solar-system/asteroids/apophis-facts/', ('OSIRIS-APEX (Arizona Üniv./NASA) – About Apophis', 'NASA – Apophis Facts')),
    'https://m.esa.int/Newsroom/Press_Releases/ESA_s_Euclid_lifts_off_on_quest_to_unravel_the_cosmic_mystery_of_dark_matter_and_dark_energy': ('https://www.esa.int/Newsroom/Press_Releases/ESA_s_Euclid_lifts_off_on_quest_to_unravel_the_cosmic_mystery_of_dark_matter_and_dark_energy', None),
    'https://exploration.jsc.nasa.gov/interaction/lmdp/documents/Comets_Lithograph_h.pdf': ('https://www.nasa.gov/wp-content/uploads/2009/12/comets_lithograph.pdf', None),
    'https://repository.ias.ac.in/55225': ('https://arxiv.org/abs/0804.0116', None),
    'https://www.iaa.es/node/12759': ('https://archive.iaa.csic.es/en/node/12759', None),
    'https://www.aavso.org/index.php/node/74419': (WA + '20230801174008/https://www.aavso.org/node/74419', None),
    'https://grahamfarmelo.com/?p=1293': (WA + '20160103184751/http://grahamfarmelo.com:80/why-trust-a-theory/', None),
    'https://iau.org/news/pressreleases/detail/iau1812': ('https://www.iau.org/Iau/News/PR2018/hubble-lemaitre-law-renamed.aspx', None),
    'https://home.cern/news/series/cern70/cern70-announcing-higgs-boson-discovery': (WA + '20260501091556/https://home.cern/news/series/cern70/cern70-announcing-higgs-boson-discovery', None),
    'https://dunlap.utoronto.ca/coolcosmos/bigbang.php': (WA + '20241205153804/https://www.dunlap.utoronto.ca/coolcosmos/bigbang.php', None),
    'https://newatlas.com/space/reservoir-salty-water-found-ceres-dwarf-planet': ('https://www.nasa.gov/missions/dawn/mystery-solved-bright-areas-on-ceres-come-from-salty-water-below/', None),
    'https://slittlefair.staff.shef.ac.uk/teaching/phy241/lectures/l03': (WA + '20240908043045/https://slittlefair.staff.shef.ac.uk/teaching/phy241/lectures/l03/', None),
    'https://www.lickobservatory.org/explore/historical-resources/the-lick-observatory-eclipse-expeditions-general-relativity-and-the-bending-of-starlight/': (WA + '20231202044817/https://www.lickobservatory.org/explore/historical-resources/the-lick-observatory-eclipse-expeditions-general-relativity-and-the-bending-of-starlight/', None),
    'https://digfir-published.macmillanusa.com/universe10e/universe10e_ch24_2.html': ('https://imagine.gsfc.nasa.gov/science/objects/active_galaxies2.html', ('Freedman ve Kaufmann, Universe 10. baskı, 24-1 Quasars', 'NASA Imagine the Universe – Active Galaxies as X-ray and Gamma-ray Sources')),
}
dosyalar = (glob.glob(os.path.join(K, 'arastirma/dersler_v2/d*.json')) + glob.glob(os.path.join(K, 'arastirma/dersler_v2/d*_kaynak.md'))
            + glob.glob(os.path.join(K, 'arastirma/*.md')) + glob.glob(os.path.join(K, 'cizim_*.js')))
toplam = etiket = 0
for yol in dosyalar:
    s = open(yol, encoding='utf-8', newline='').read(); s0 = s
    for d, y in DESEN: s, n = d.subn(y, s); toplam += n
    for a, b in BASLIK.items():
        s, n = re.subn(re.escape(a) + r'(?=["\'\s|)]|$)', b, s); toplam += n
    for a, (b, ad) in TASINAN.items():   # arşiv adresinin içinde geçen eski adres yeniden çevrilmez (önünde "/" var)
        s, n = re.subn(r'(?<!/)' + re.escape(a) + r'(?=["\'\s|)]|$)', lambda _: b, s); toplam += n
        if n and ad: s = s.replace(ad[0], ad[1])
    for d, y in ETIKET: s, n = d.subn(y, s); etiket += n
    if s != s0: open(yol, 'w', encoding='utf-8', newline='').write(s)
print('çevrilen adres:', toplam, '· temizlenen kopya etiketi:', etiket)
