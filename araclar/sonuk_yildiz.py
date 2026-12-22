"""6 ile 8. kadir arası (V ≤ 8) yıldızlar: Tycho-2'den küçük bir ikili dosya üretir. Yalnız bulma haritası ve
"Dürbünden bak" görünümü (bulucu.js) okur; 6 kadirlik veri/yildizlar.json'a dokunmaz.
Kaynak: Høg ve ark. 2000, A&A 355, L27 (CDS I/259: tyc2 + suppl_1), VizieR'in CfA aynası. Hipparcos (CDS I/239) yalnız
6 kadirlik dosyadaki yıldızların HIP numarasını ve öz hareketini, bir de J2000 konumu verilmemiş Tycho-2 satırlarının öz hareketini bulmak için kullanılır. Alıntılar: arastirma/sonuk_yildiz_kaynak.md
Kullanım: python3 araclar/sonuk_yildiz.py <indirme-klasörü>   (depo DIŞINDA bir klasör; ham katalog depoya girmez)
  Klasörde dosya varsa yeniden indirilmez. Çıktı: veri/sonuk_yildizlar.bin, veri/sonuk_yildizlar.json,
  testler/veri/sonuk_yildiz_ornek.json (testlerin beklenen değerleri: ham katalog satırları)."""
import json, math, os, sys, urllib.parse, urllib.request
from array import array
from collections import defaultdict
if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')   # Windows konsolu cp1254: "≤" yazılamıyor
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
AYNA = 'https://vizier.cfa.harvard.edu/viz-bin/asu-tsv'
SINIR = 8.0
D = math.pi / 180
# RA(ICRS)/DE(ICRS): gözlenen konum (dönem ~1991); RAmdeg/DEmdeg: J2000 ortalama konum, 'X' işaretli satırlarda boş
ISTEK = {
    'tyc2.tsv': ('I/259/tyc2', 'TYC1,TYC2,TYC3,pflag,RAmdeg,DEmdeg,RA(ICRS),DE(ICRS),BTmag,VTmag,HIP', 'VTmag', '<8.8'),
    'suppl_1.tsv': ('I/259/suppl_1', 'TYC1,TYC2,TYC3,flag,RA(ICRS),DE(ICRS),pmRA,pmDE,BTmag,VTmag,HIP', 'VTmag', '<8.8'),
    'hip.tsv': ('I/239/hip_main', 'HIP,RAICRS,DEICRS,Vmag,pmRA,pmDE', 'Vmag', '<9'),
}


def indir(kl):
    os.makedirs(kl, exist_ok=True)
    for ad, (tablo, sutun, suz, deger) in ISTEK.items():
        yol = os.path.join(kl, ad)
        if os.path.exists(yol): continue
        q = urllib.parse.urlencode({'-source': tablo, '-out': sutun, '-oc.form': 'dec', '-out.max': 'unlimited', suz: deger}, safe=',()/')
        r = urllib.request.Request(AYNA + '?' + q, headers={'User-Agent': 'Mozilla/5.0 (compatible; catalog-fetch)'})
        ham = urllib.request.urlopen(r, timeout=180).read()
        open(yol, 'wb').write(ham)
        print('indirildi', ad, len(ham))


def oku(yol):
    ls = [l.rstrip('\r\n') for l in open(yol, encoding='utf-8') if l.strip() and not l.startswith('#')]
    bas = ls[0].split('\t')
    i = next(k for k, l in enumerate(ls) if set(l) <= set('-\t') and '-' in l)
    return [dict(zip(bas, [x.strip() for x in l.split('\t')])) for l in ls[i + 1:]]


sayi = lambda x: float(x) if x else None


def johnson(bt, vt):
    """Tycho → Johnson, kataloğun kendi formülü (CDS I/259 ReadMe, Note 7; ayrıntı ESA SP-1200 Cilt 1, §1.3):
         V = VT - 0.090*(BT-VT)      B-V = 0.850*(BT-VT)
       BT yoksa renk bilinmez: V ≈ VT alınır, B-V boş kalır."""
    if bt is None: return vt, None
    return vt - 0.090 * (bt - vt), 0.850 * (bt - vt)


def vek(a, d): return (math.cos(d * D) * math.cos(a * D), math.cos(d * D) * math.sin(a * D), math.sin(d * D))


def ayrim(p, q): return 2 * math.asin(min(1, math.dist(p, q) / 2)) / D * 3600   # yay saniyesi


def tasi(a, d, pmra, pmde, yil): return (a + (pmra or 0) * yil / 3.6e6 / max(0.01, math.cos(d * D))) % 360, d + (pmde or 0) * yil / 3.6e6


class Izgara:
    def __init__(self, vs):
        self.g = defaultdict(list)
        for i, v in enumerate(vs): self.g[self.h(v)].append((v, i))
    @staticmethod
    def h(v): return tuple(int(math.floor(c * 100)) for c in v)
    def yakin(self, v, sn):   # sn ≤ 2000 yay saniyesi
        k = self.h(v)
        return sorted((s, i) for x in (-1, 0, 1) for y in (-1, 0, 1) for z in (-1, 0, 1)
                      for q, i in self.g.get((k[0] + x, k[1] + y, k[2] + z), ()) for s in [ayrim(v, q)] if s <= sn)


def main(kl):
    indir(kl)
    H = [h for h in oku(os.path.join(kl, 'hip.tsv')) if h['RAICRS']]
    # Hipparcos J1991,25 → J2000
    hipKayit = {h['HIP']: h for h in H}
    HJ = {h['HIP']: tasi(float(h['RAICRS']), float(h['DEICRS']), sayi(h['pmRA']), sayi(h['pmDE']), 8.75) for h in H}
    katalog, tasinmayan = [], 0
    for r in oku(os.path.join(kl, 'tyc2.tsv')):
        if r['RAmdeg']: a, d = float(r['RAmdeg']), float(r['DEmdeg'])
        elif r['HIP'] in HJ:
            # 'X' satırı: J2000 konumu yok, yalnız ~1991 gözlemi. Hipparcos'un öz hareketi kadar taşınır (çiftte bileşen farkı korunur)
            h = hipKayit[r['HIP']]
            a, d = tasi(float(r['RA(ICRS)']), float(r['DE(ICRS)']), sayi(h['pmRA']), sayi(h['pmDE']), 8.75)
        else: a, d = float(r['RA(ICRS)']), float(r['DE(ICRS)']); tasinmayan += 1
        katalog.append((r, a, d))
    print("J2000'e taşınamayan 'X' satırı (öz hareketi bilinmiyor):", tasinmayan)
    for r in oku(os.path.join(kl, 'suppl_1.tsv')):   # dönem J1991.25 → J2000 (öz hareket yalnız Hipparcos satırlarında)
        a, d = tasi(float(r['RA(ICRS)']), float(r['DE(ICRS)']), sayi(r['pmRA']), sayi(r['pmDE']), 8.75)
        katalog.append((r, a, d))
    T = []
    for r, a, d in katalog:
        V, bv = johnson(sayi(r['BTmag']), sayi(r['VTmag']))
        T.append({'tyc': '-'.join((r['TYC1'], r['TYC2'], r['TYC3'])), 'ra': a, 'dec': d, 'BT': sayi(r['BTmag']), 'VT': sayi(r['VTmag']), 'V': V, 'bv': bv, 'hip': r['HIP'], 'v': vek(a, d)})

    # 6 kadirlik dosyadaki her yıldızın Tycho-2 karşılığı: (1) aynı HIP numarası (o HIP kaydının bütün bileşenleri; dosyadaki
    # kadir birleşik ışıktır), (2) HIP numarasız ya da başka numaralı ama J2000'de 5″ içinde olan bileşenler.
    parlak = json.load(open(os.path.join(K, 'veri/yildizlar.json'), encoding='utf-8'))['y']
    # 6 kadirlik dosyanın konumları J2000 (Sirius 101,2872 / -16,7161); Hipparcos J1991,25 → J2000 taşınarak eşlenir
    H2 = [vek(*HJ[h['HIP']]) for h in H]
    hg = Izgara(H2)
    tg = Izgara([t['v'] for t in T])
    hipte = defaultdict(list)
    for i, t in enumerate(T):
        if t['hip']: hipte[t['hip']].append(i)
    var, karsiliksiz = set(), []
    for y in parlak:
        o = hg.yakin(vek(y[0], y[1]), 5)
        if o:
            j = min(o, key=lambda t: t[0] + 5 * abs(float(H[t[1]]['Vmag']) - y[2]))[1]
            bul = set(hipte.get(H[j]['HIP'], [])) | {i for _, i in tg.yakin(H2[j], 5)}
        else:   # Hipparcos'ta konumu boş üç çoklu yıldız (HIP 55203 ξ UMa, 78727 ξ Sco, 115125 94 Aqr): konumla
            bul = {i for _, i in tg.yakin(vek(y[0], y[1]), 10)}
        if not bul: karsiliksiz.append(y)
        var |= bul
    print('6 kadirlik dosyada', len(parlak), '· Tycho-2 karşılığı bulunamayan', len(karsiliksiz), karsiliksiz)
    if karsiliksiz: sys.exit('eşlenmeyen parlak yıldız var: çift çizim riski')

    S = sorted((t for i, t in enumerate(T) if t['V'] <= SINIR and i not in var), key=lambda t: (round((t['V'] - 2) / 0.025), t['ra']))
    n = len(S)
    ra = array('H', [round(t['ra'] / 360 * 65536) % 65536 for t in S])
    dec = array('H', [round((t['dec'] + 90) / 180 * 65535) for t in S])
    kad = array('B', [round((t['V'] - 2) / 0.025) for t in S])
    bv = array('B', [255 if t['bv'] is None else max(0, min(254, round((t['bv'] + 0.5) / 0.02))) for t in S])
    if sys.byteorder == 'big': ra.byteswap(); dec.byteswap()
    ham = ra.tobytes() + dec.tobytes() + kad.tobytes() + bv.tobytes()
    if sys.byteorder == 'big': ra.byteswap(); dec.byteswap()
    open(os.path.join(K, 'veri/sonuk_yildizlar.bin'), 'wb').write(ham)
    hata = max(ayrim(t['v'], vek(ra[i] * 360 / 65536, dec[i] * 180 / 65535 - 90)) for i, t in enumerate(S)) / 3600
    meta = {'kaynak': 'Tycho-2 (Høg ve ark. 2000, A&A 355, L27; CDS I/259 tyc2 + suppl_1), VizieR CfA aynası https://vizier.cfa.harvard.edu, 22.12.2026; üreten araclar/sonuk_yildiz.py, ayrıntı arastirma/sonuk_yildiz_kaynak.md',
            'adet': n, 'sinir': SINIR, 'donem': 'J2000 (ICRS)', 'enBuyukKonumHatasi_derece': round(hata, 5),
            'bicim': 'küçük uçlu, sütun sütun: ra uint16[n], dec uint16[n], kadir uint8[n], bv uint8[n]; kadire göre sıralı; 6 kadirlik yildizlar.json içindeki yıldızlar yok',
            'ra': 'kod*360/65536', 'dec': 'kod*180/65535-90', 'kadir': '2+kod*0.025', 'bv': 'kod*0.02-0.5 (255: bilinmiyor)'}
    with open(os.path.join(K, 'veri/sonuk_yildizlar.json'), 'w', encoding='utf-8', newline='\n') as f: json.dump(meta, f, ensure_ascii=False, indent=1); f.write('\n')
    print('V ≤ 8 Tycho-2 toplam', sum(t['V'] <= SINIR for t in T), '· 6 kadirlik dosyada olduğu için çıkan', sum(1 for i in var if T[i]['V'] <= SINIR),
          '· yazılan', n, '(V ≤ 6:', sum(t['V'] <= 6 for t in S), ') ·', len(ham), 'bayt · en büyük konum hatası', round(hata, 5), '°')

    # Test örnekleri: üç alanda ham katalog satırları (seçim ve dönüşüm test tarafında yeniden yapılır)
    ALAN = {'Ülker': (56.60, 24.114, 1.0), 'Arıkovanı': (130.054, 19.621, 1.0), 'Orionun kılıcı': (83.82, -5.39, 1.0)}
    out = {'aciklama': 'Tycho-2 (CDS I/259 tyc2 + suppl_1) ham satırları: [TYC, RA J2000, Dec J2000, BT, VT, HIP]. Üreten: araclar/sonuk_yildiz.py. VT < 8,8.', 'alanlar': {}}
    for ad, (a, d, r) in ALAN.items():
        c = vek(a, d)
        out['alanlar'][ad] = {'ra': a, 'dec': d, 'yaricap': r, 'yildizlar': [[t['tyc'], round(t['ra'], 5), round(t['dec'], 5), t['BT'], t['VT'], t['hip']] for t in T if ayrim(c, t['v']) <= r * 3600]}
    # 6. kadir sınırı: bütün gökte V 5,95–6,05 (dönüşümden sonra)
    out['sinir'] = {'v': [5.95, 6.05], 'yildizlar': [[t['tyc'], round(t['ra'], 5), round(t['dec'], 5), t['BT'], t['VT'], t['hip']] for t in T if 5.95 <= johnson(t['BT'], t['VT'])[0] <= 6.05]}
    with open(os.path.join(K, 'testler/veri/sonuk_yildiz_ornek.json'), 'w', encoding='utf-8', newline='\n') as f: json.dump(out, f, ensure_ascii=False, separators=(',', ':')); f.write('\n')
    print({k: len(v['yildizlar']) for k, v in out['alanlar'].items()})


if __name__ == '__main__':
    if len(sys.argv) != 2: print(__doc__); sys.exit(2)
    main(sys.argv[1])
