'use strict';
/* Seslendirilmiş bir dikey videoyu uygulamaya ekler ya da yeniler (v59).

   node araclar/video_ekle.js <seslendirilmiş mp4> <senaryo adı> --kimlik ay-evreleri --ders d10
     --bolum "Evreler: aydınlık yarının ne kadarını görüyoruz?" --paragraf 1 --deney evreler --kapak 9
     --baslik "…" --aciklama "Bir cümle." --kaynak "Ad|https://…" [--kaynak "Ad|https://…"] [--crf 28]

   Ne yapar: (1) videoyu 720×1280 H.264 + AAC 96k'ya küçültür (video/<kimlik>.<içerik özeti>.mp4); (2) kapak karesini alır
   (video/<kimlik>.jpg, --kapak saniyesi); (3) altyazıyı senaryonun "seslendirme" bölümünden yazar (video/<kimlik>.vtt);
   (4) kaydı veri/videolar.json'a yazar; (5) sw.js'te kapak ve altyazıyı ASSETS'e koyar (video girmez) ve SURUM
   yayındakiyle (origin/main) aynıysa ve bir şey değiştiyse bir artırır. Aynı kimlikle yeniden çalıştırınca yazılmayan seçenekler kayıttan alınır, eski
   video dosyası silinir. Önce her şey denetlenir; bir denetim düşerse depoda hiçbir dosya değişmez.
   --ders ile --deney'den en az biri gerekir. --bolum: bölüm başlığı ya da başlığın yalnız o bölümde geçen bir parçası.
   --paragraf: video bölümün kaçıncı paragrafından sonra dursun. ffmpeg ve ffprobe PATH'te olmalı. */
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { ozetYaz } = require('./surum');

const KOK = path.join(__dirname, '..');
const LISTE = path.join(KOK, 'veri', 'videolar.json');
const KLASOR = path.join(KOK, 'video');
const EN = 720, BOY = 1280;
const SINIR_VIDEO = 4 * 1024 * 1024, SINIR_KAPAK = 150 * 1024;   // testler/video.spec.js ile aynı
const SECENEK = ['kimlik', 'ders', 'bolum', 'paragraf', 'deney', 'kapak', 'baslik', 'aciklama', 'kaynak', 'crf'];

const dur = m => { throw new Error(m); };
const oku = f => fs.readFileSync(path.join(KOK, f), 'utf8');

function secenekler(argv) {
  const yer = [], s = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { yer.push(argv[i]); continue; }
    const ad = argv[i].slice(2), deger = argv[++i];
    if (!SECENEK.includes(ad)) dur('bilinmeyen seçenek: --' + ad);
    if (deger === undefined || deger.startsWith('--')) dur('--' + ad + ' değersiz');
    if (ad === 'kaynak') (s.kaynak = s.kaynak || []).push(deger); else s[ad] = deger;
  }
  return { mp4: yer[0], senaryo: yer[1], s };
}

/* WebVTT: 00:00:03.400 --> 00:00:05.600. line:1: altyazı üstteki boş şeritte durur (yüzde verilince Chrome satırı kırmıyor); altta videonun kendi yazılarına
   (gezegen adları, "Ölçekli değil") biniyordu. */
function zaman(sn) {
  const ms = Math.round(sn * 1000), p = (x, n) => String(x).padStart(n, '0');
  return p(Math.floor(ms / 3600000), 2) + ':' + p(Math.floor(ms / 60000) % 60, 2) + ':' + p(Math.floor(ms / 1000) % 60, 2) + '.' + p(ms % 1000, 3);
}
function vtt(seslendirme) {
  const kac = m => m.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return 'WEBVTT\n\n' + seslendirme.map((x, i) => `${i + 1}\n${zaman(x.bas)} --> ${zaman(x.son)} line:1\n${kac(x.metin)}\n`).join('\n');
}
function seslendirmeDenetle(ls, sure) {
  if (!Array.isArray(ls) || !ls.length) dur('senaryoda seslendirme yok');
  ls.forEach((x, i) => {
    if (!(x.bas >= 0 && x.son > x.bas) || !String(x.metin || '').trim()) dur(`seslendirme ${i + 1}: zaman ya da metin bozuk`);
    if (i && x.bas < ls[i - 1].son) dur(`seslendirme ${i + 1}: bir öncekiyle çakışıyor`);
    if (x.son > sure) dur(`seslendirme ${i + 1}: videonun sonunu aşıyor (${x.son} > ${sure})`);
  });
}

function olc(f) {
  const j = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,pix_fmt,duration', '-show_entries', 'format=duration', '-of', 'json', f], { encoding: 'utf8' }));
  return { v: j.streams.find(x => x.codec_type === 'video'), a: j.streams.find(x => x.codec_type === 'audio'), sure: Number((j.streams.find(x => x.codec_type === 'video') || j.format).duration) };
}

/* Ders bölümü: verilen metnin geçtiği tek başlık */
function bolumBul(ders, metin) {
  const d = JSON.parse(oku('veri/dersler.json')).dersler.find(x => x.id === ders) || dur('ders yok: ' + ders);
  const ls = d.bolumler.filter(b => b.baslik === metin);
  const uyan = ls.length ? ls : d.bolumler.filter(b => b.baslik.includes(metin));
  if (uyan.length !== 1) dur(`${ders} dersinde "${metin}" ${uyan.length ? 'birden çok bölümde geçiyor' : 'adlı bölüm yok'}. Bölümler:\n  ` + d.bolumler.map(b => b.baslik).join('\n  '));
  return uyan[0];
}
const deneyVarMi = id => oku('simulasyon.js').includes("{ id: '" + id + "', grup:");

/* sw.js'in yeni metni (yazmaz). Var olan satır sonu korunur (Windows'ta CRLF, Actions'ta LF). degisti: SURUM gerekirse artar */
function swHazirla(videolar, degisti, yeniler) {
  const f = path.join(KOK, 'sw.js'), ham = fs.readFileSync(f, 'utf8'), nl = ham.includes('\r\n') ? '\r\n' : '\n';
  let t = ham.replace(/\r\n/g, '\n').replace(/^ {2}'\.\/video\/.*\n/gm, '');
  const satir = "  './video/" + videolar.flatMap(v => [v.kapak, v.altyazi]).map(x => x.replace(/^video\//, '')).join("', './video/") + "',\n";
  t = t.replace("const ASSETS = [\n", m => m + satir);
  if (!t.includes(satir)) dur('sw.js: ASSETS listesi bulunamadı');
  const surum = t.match(/const SURUM = 'urania-v(\d+)'/) || dur('sw.js: SURUM bulunamadı');
  /* Yayındaki sürüm: gönderilmemiş yerel commit'ler sayılmaz (aynı sürüme birkaç video eklenebilir) */
  let yayindaki = null;
  for (const dal of ['origin/main', 'HEAD']) {
    try { yayindaki = execFileSync('git', ['show', dal + ':sw.js'], { cwd: KOK, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).match(/const SURUM = 'urania-v(\d+)'/)[1]; break; } catch (e) { /* bu dal yok: sıradaki */ }
  }
  if (!yayindaki) console.log('git okunamadı: SURUM elle artırılmalı');
  const yeni = degisti && yayindaki === surum[1] ? Number(surum[1]) + 1 : Number(surum[1]);
  t = t.replace(surum[0], "const SURUM = 'urania-v" + yeni + "'");
  /* İçerik özetleri (OZET): yeni kapak, altyazı ve liste henüz diskte değil, içerikleriyle verilir */
  return { metin: ozetYaz(t, yeniler).replace(/\n/g, nl), surum: 'urania-v' + yeni };
}

function calistir() {
  const { mp4, senaryo, s } = secenekler(process.argv.slice(2));
  if (!mp4 || !senaryo) dur('Kullanım: node araclar/video_ekle.js <seslendirilmiş mp4> <senaryo adı> --kimlik … (dosyanın başına bak)');
  if (!fs.existsSync(mp4)) dur('video yok: ' + mp4);
  const senaryoYol = path.join(__dirname, 'senaryolar', senaryo + '.json');
  if (!fs.existsSync(senaryoYol)) dur('senaryo yok: ' + senaryo);
  const liste = fs.existsSync(LISTE) ? JSON.parse(fs.readFileSync(LISTE, 'utf8')) : { aciklama: '', videolar: [] };
  liste.aciklama = 'Derslerdeki ve deney sayfalarındaki kısa videolar. araclar/video_ekle.js yazar; elle değiştirme. Video, dersin "bolum" başlıklı bölümünde "paragraf" sıralı paragraftan sonra ve "deney" sayfasında, deneyin altında durur.';
  const kimlik = s.kimlik || (liste.videolar.find(v => v.senaryo === senaryo) || {}).kimlik;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(kimlik || '')) dur('--kimlik gerekli: küçük harf, rakam ve tire (ör. ay-evreleri)');
  const eski = liste.videolar.find(v => v.kimlik === kimlik) || {};
  const al = ad => (s[ad] !== undefined ? s[ad] : eski[ad]);

  /* ---- Kayıt alanları ---- */
  const v = { kimlik, senaryo, baslik: al('baslik'), aciklama: al('aciklama') };
  if (!v.baslik || !v.aciklama) dur('--baslik ve --aciklama gerekli');
  v.kaynaklar = s.kaynak ? s.kaynak.map(x => { const [ad, url] = x.split('|'); if (!ad || !/^https:\/\/\S+$/.test(url || '')) dur('--kaynak "Ad|https://…" biçiminde olmalı: ' + x); return { ad, url }; }) : eski.kaynaklar;
  if (!v.kaynaklar || !v.kaynaklar.length) dur('en az bir --kaynak gerekli');
  const ders = al('ders'), deney = al('deney');
  if (!ders && !deney) dur('--ders ya da --deney gerekli');
  if (ders) {
    const b = bolumBul(ders, al('bolum') || dur('--bolum gerekli'));
    v.ders = ders; v.bolum = b.baslik; v.paragraf = Number(al('paragraf') || b.paragraflar.length);
    if (!(Number.isInteger(v.paragraf) && v.paragraf >= 1 && v.paragraf <= b.paragraflar.length)) dur(`--paragraf 1 ile ${b.paragraflar.length} arasında olmalı`);
  }
  if (deney) { if (!deneyVarMi(deney)) dur('deney yok: ' + deney); v.deney = deney; }

  /* ---- Kaynak video ve altyazı ---- */
  const k = olc(mp4);
  if (!k.v || !k.a) dur('videoda görüntü ya da ses yok (seslendirilmiş dosyayı ver)');
  if (k.v.width * 16 !== k.v.height * 9) dur(`video 9:16 değil: ${k.v.width}×${k.v.height}`);
  const sen = JSON.parse(fs.readFileSync(senaryoYol, 'utf8'));
  if (Math.abs(k.sure - sen.sure) > 0.5) dur(`süre senaryoyla uyuşmuyor: video ${k.sure}, senaryo ${sen.sure}`);
  seslendirmeDenetle(sen.seslendirme, k.sure);
  v.kapakAn = Number(al('kapak') !== undefined && s.kapak !== undefined ? s.kapak : eski.kapakAn);
  if (!(v.kapakAn >= 0 && v.kapakAn < k.sure)) dur('--kapak gerekli: kapak karesinin saniyesi (videonun içinde)');

  v.crf = Number(al('crf') || 28);
  if (!(Number.isInteger(v.crf) && v.crf >= 18 && v.crf <= 40)) dur('--crf 18 ile 40 arasında tam sayı olmalı');

  /* ---- Küçültme (geçici klasörde) ---- */
  const gecici = fs.mkdtempSync(path.join(os.tmpdir(), 'urania-video-'));
  try {
    const gv = path.join(gecici, 'v.mp4'), gk = path.join(gecici, 'k.jpg');
    const ff = a => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] });
    ff(['-i', mp4, '-map', '0:v:0', '-map', '0:a:0', '-map_metadata', '-1', '-vf', `scale=${EN}:${BOY}:flags=lanczos`,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', String(v.crf), '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k',
      '-metadata:s:a:0', 'language=tur', '-movflags', '+faststart', '-fflags', '+bitexact', '-flags:v', '+bitexact', '-flags:a', '+bitexact', gv]);
    ff(['-ss', String(v.kapakAn), '-i', mp4, '-frames:v', '1', '-vf', `scale=${EN}:${BOY}:flags=lanczos`, '-q:v', '4', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:v', '+bitexact', gk]);
    const veri = fs.readFileSync(gv), kapak = fs.readFileSync(gk), y = olc(gv);
    if (y.v.codec_name !== 'h264' || y.v.pix_fmt !== 'yuv420p' || y.v.width !== EN || y.v.height !== BOY || !y.a || y.a.codec_name !== 'aac') dur('küçültülen video beklenen biçimde değil');
    if (Math.abs(y.sure - k.sure) > 0.2) dur(`küçültülen videonun süresi değişti: ${y.sure}`);
    if (veri.length > SINIR_VIDEO) dur(`video ${(veri.length / 1048576).toFixed(2)} MB, sınır 4 MB: --crf ${v.crf + 2} ile dene`);
    if (kapak.length > SINIR_KAPAK) dur(`kapak ${Math.round(kapak.length / 1024)} KB, sınır 150 KB: başka bir --kapak anı seç`);

    /* ---- Yazma: bütün metinler önce hazırlanır ---- */
    const oz = crypto.createHash('sha256').update(veri).digest('hex').slice(0, 8);
    Object.assign(v, { sure: Math.round(y.sure * 10) / 10, en: EN, boy: BOY, bayt: veri.length, dosya: `video/${kimlik}.${oz}.mp4`, kapak: `video/${kimlik}.jpg`, altyazi: `video/${kimlik}.vtt` });
    const i = liste.videolar.findIndex(x => x.kimlik === kimlik);
    if (i < 0) liste.videolar.push(v); else liste.videolar[i] = v;
    const altyazi = vtt(sen.seslendirme), listeMetni = JSON.stringify(liste, null, 1) + '\n';
    const ayni = (f, m) => { try { return fs.readFileSync(path.join(KOK, f)).toString('latin1').replace(/\r\n/g, '\n') === Buffer.from(m).toString('latin1').replace(/\r\n/g, '\n'); } catch (e) { return false; } };
    const degisti = !(ayni(v.dosya, veri) && ayni(v.kapak, kapak) && ayni(v.altyazi, altyazi) && ayni('veri/videolar.json', listeMetni));
    const sw = swHazirla(liste.videolar, degisti, { [v.kapak]: kapak, [v.altyazi]: altyazi, 'veri/videolar.json': listeMetni });
    fs.mkdirSync(KLASOR, { recursive: true });
    fs.readdirSync(KLASOR).filter(f => new RegExp('^' + kimlik + '\\.[0-9a-f]{8}\\.mp4$').test(f)).forEach(f => fs.unlinkSync(path.join(KLASOR, f)));
    fs.writeFileSync(path.join(KOK, v.dosya), veri);
    fs.writeFileSync(path.join(KOK, v.kapak), kapak);
    fs.writeFileSync(path.join(KOK, v.altyazi), altyazi);
    fs.writeFileSync(LISTE, listeMetni);
    fs.writeFileSync(path.join(KOK, 'sw.js'), sw.metin);
    console.log(`${kimlik}: ${v.dosya} ${(veri.length / 1048576).toFixed(2)} MB (${y.sure.toFixed(1)} sn), kapak ${Math.round(kapak.length / 1024)} KB, ${sen.seslendirme.length} altyazı satırı`);
    console.log(`yer: ${[v.ders && `${v.ders} · ${v.bolum} · ${v.paragraf}. paragraftan sonra`, v.deney && `${v.deney} deneyi`].filter(Boolean).join(' | ')}`);
    console.log(`sw.js: ${sw.surum}. Sonraki adım: npx playwright test testler/video.spec.js --project=genel, sonra commit ve push.`);
  } finally { fs.rmSync(gecici, { recursive: true, force: true }); }
}

module.exports = { vtt, zaman, SINIR_VIDEO, SINIR_KAPAK, EN, BOY };
if (require.main === module) {
  try { calistir(); } catch (e) { console.error('HATA: ' + e.message); process.exit(1); }
}
