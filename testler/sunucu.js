'use strict';
/* Testler için en küçük statik sunucu (bağımlılıksız). */
const http = require('http'), fs = require('fs'), path = require('path');
const KOK = path.join(__dirname, '..');
const TUR = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8' };
http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(req.url.split('?')[0]); }
  catch (e) { res.writeHead(400); return res.end('bozuk adres'); }   // ör. "/%E0%A4%A": URIError süreci öldürmesin
  if (p.endsWith('/')) p += 'index.html';
  const dosya = path.join(KOK, p);
  // "KOK" ile başlayan kardeş klasör (ör. /home/claude/urania-yedek) içeri sızmasın: ayırıcıyla birlikte denetle
  if (dosya !== KOK && !dosya.startsWith(KOK + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(dosya, (h, veri) => {
    if (h) { res.writeHead(404); return res.end('yok'); }
    const bas = { 'Content-Type': TUR[path.extname(dosya)] || 'application/octet-stream' };
    /* Video parça parça istenir (GitHub Pages de 206 döner); tek aralık yeter */
    const m = path.extname(dosya) === '.mp4' && /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    if (m && Number(m[1]) < veri.length) {
      const ilk = Number(m[1]), son = m[2] ? Math.min(Number(m[2]), veri.length - 1) : veri.length - 1;
      res.writeHead(206, { ...bas, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${ilk}-${son}/${veri.length}`, 'Content-Length': son - ilk + 1 });
      return res.end(veri.subarray(ilk, son + 1));
    }
    res.writeHead(200, { ...bas, 'Content-Length': veri.length });
    res.end(veri);
  });
}).listen(Number(process.env.PORT) || 8131, '127.0.0.1');
