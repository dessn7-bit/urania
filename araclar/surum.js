'use strict';
/* node araclar/surum.js — sw.js'i yayına hazırlar: ASSETS dosyalarının içerik özetlerini (OZET) yeniden yazar; uygulamanın
   sunduğu bir dosya yayındakinden farklıysa ve SURUM hâlâ yayındakiyle aynıysa SURUM'u bir artırır.
   ASSETS'teki bir dosyayı değiştiren her iş commit'ten önce bunu çalıştırır. Yalnız veri/haberler.json değiştiyse gerekmez:
   SURUM'u artırmak yeter (o dosyanın özeti tutulmaz, her sürümde yeniden iner). testler/acilis.spec.js denetler. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { execFileSync } = require('child_process');
const KOK = path.join(__dirname, '..');
const METIN = /\.(html|js|css|json|vtt)$/;
/* Yayındaki dosyalar LF'dir; Windows'taki çalışma kopyası CRLF olabilir: özet LF'li içerikten alınır */
const lf = (ad, b) => (METIN.test(ad) ? Buffer.from(b.toString('latin1').replace(/\r\n/g, '\n'), 'latin1') : b);
const dosyaAdi = u => u.replace(/^\.\//, '') || 'index.html';
const varliklar = sw => sw.match(/const ASSETS = \[([\s\S]*?)\];/)[1].match(/'([^']+)'/g).map(s => s.slice(1, -1));
const surumu = sw => (sw.match(/const SURUM = '([^']+)'/) || [])[1];
const oku = ad => lf(ad, fs.readFileSync(path.join(KOK, ad)));

/* ek: henüz yazılmamış dosyalar (ad → içerik) */
function ozetler(sw, ek) {
  return varliklar(sw).map(u => {
    const ad = dosyaAdi(u);
    if (ad === 'veri/haberler.json') return '-';
    return crypto.createHash('sha256').update(ek && ek[ad] ? lf(ad, Buffer.from(ek[ad])) : oku(ad)).digest('hex').slice(0, 16);
  });
}
/* sw.js metninin OZET bölümünü yazar; satır sonu korunur */
function ozetYaz(sw, ek) {
  const nl = sw.includes('\r\n') ? '\r\n' : '\n', o = ozetler(sw, ek), satir = [];
  for (let i = 0; i < o.length; i += 7) satir.push('  ' + o.slice(i, i + 7).join(' '));
  if (!/const OZET = `[^`]*`/.test(sw)) throw new Error('sw.js: OZET bulunamadı');
  return sw.replace(/const OZET = `[^`]*`/, () => 'const OZET = `' + nl + satir.join(nl) + nl + '`');
}
function yayindaki(ad) {
  for (const dal of ['origin/gh-pages', 'origin/main']) {
    try { return execFileSync('git', ['show', dal + ':' + ad], { cwd: KOK, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64e6 }); } catch (e) { /* bu dalda yok: sıradaki */ }
  }
  return null;
}
module.exports = { ozetler, ozetYaz, varliklar, dosyaAdi, surumu };

if (require.main === module) {
  const f = path.join(KOK, 'sw.js');
  let sw = ozetYaz(fs.readFileSync(f, 'utf8'));
  const eski = yayindaki('sw.js'), s = surumu(sw);
  if (!eski) console.log('git okunamadı: SURUM elle artırılmalı');
  else {
    const degisen = [...new Set(varliklar(sw).map(dosyaAdi)), 'sw.js'].filter(ad => { const y = yayindaki(ad); return !y || !y.equals(ad === 'sw.js' ? lf(ad, Buffer.from(sw)) : oku(ad)); });
    if (degisen.length && surumu(eski.toString('utf8')) === s) sw = sw.replace("const SURUM = '" + s + "'", "const SURUM = 'urania-v" + (Number(s.replace(/\D/g, '')) + 1) + "'");
    console.log('yayındakinden farklı: ' + (degisen.join(', ') || 'yok'));
    /* --denetle: yazmaz, yalnız bakar. SURUM artmadan yayınlanan değişiklik kurulu uygulamalara hiç ulaşmazdı.
       Yalnız haberler.json değiştiyse geçer: haber listesi sürümü beklemeden gelir. */
    if (process.argv.includes('--denetle')) {
      const sorun = surumu(eski.toString('utf8')) === s && degisen.some(ad => ad !== 'veri/haberler.json');
      console.log(sorun ? 'SURUM (' + s + ') yayındakiyle aynı ama dosyalar değişmiş: node araclar/surum.js çalıştırıp yeniden gönder' : 'SURUM ' + s + ': tamam');
      process.exit(sorun ? 1 : 0);
    }
  }
  if (process.argv.includes('--denetle')) { console.log('yayındaki sw.js okunamadı'); process.exit(1); }
  fs.writeFileSync(f, sw);
  console.log('sw.js: ' + surumu(sw) + ', ' + varliklar(sw).length + ' dosyanın özeti yazıldı');
}
