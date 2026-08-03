// Sinh out/index.html để xem các clip cạnh nhau trong khung dọc.
//
// Mở bằng file:// được, không cần server. Mục đích duy nhất: so nhịp giữa các clip
// trong một lần nhìn — mở từng file MP4 riêng thì không thấy được clip này dài hơn
// clip kia, hay khung mở đầu ba clip trông giống nhau quá.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "out");

const clip = readdirSync(join(HERE, "scripts"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => basename(f, ".json"))
  .sort()
  .filter((id) => existsSync(join(OUT, `${id}.mp4`)))
  .map((id) => {
    const kb = JSON.parse(readFileSync(join(HERE, "scripts", `${id}.json`), "utf8"));
    const t = JSON.parse(readFileSync(join(HERE, "public", "audio", id, "timing.json"), "utf8"));
    return { id, tieuDe: kb.title, archetype: kb.archetype, giay: (t.durationMs / 1000).toFixed(1) };
  });

if (!clip.length) {
  console.error("Chưa có MP4 nào trong out/. Chạy: npm run render");
  process.exit(1);
}

const html = `<!doctype html>
<meta charset="utf-8">
<title>Xem lại video short — BS.CKI Hạnh Quyên</title>
<style>
  :root { color-scheme: light dark }
  body { margin:0; padding:40px; background:#1a1a1a; color:#f0ebe1;
         font:16px/1.5 system-ui, sans-serif }
  h1 { font-size:22px; font-weight:600; margin:0 0 6px }
  p.ghi-chu { color:#9a938a; margin:0 0 32px; max-width:60ch }
  .hang { display:flex; gap:32px; flex-wrap:wrap }
  .the { width:340px }
  video { width:340px; aspect-ratio:9/16; background:#000; border-radius:14px; display:block }
  .ten { margin-top:12px; font-weight:600 }
  .meta { color:#9a938a; font-size:14px; margin-top:2px }
</style>
<h1>Video short — bài Tầm soát ung thư gan</h1>
<p class="ghi-chu">Giọng đọc là giọng máy (bản nháp) — dùng để chốt phong cách hình và
nhịp trước khi nhờ bác sĩ thu giọng thật. Xem trên khung dọc đúng tỉ lệ điện thoại.</p>
<div class="hang">
${clip
  .map(
    (c) => `  <div class="the">
    <video src="${c.id}.mp4" controls preload="metadata"></video>
    <div class="ten">${c.tieuDe}</div>
    <div class="meta">${c.archetype} · ${c.giay}s</div>
  </div>`
  )
  .join("\n")}
</div>
`;

const dich = join(OUT, "index.html");
writeFileSync(dich, html, "utf8");
console.log(`✓ ${dich}  (${clip.length} clip)`);
