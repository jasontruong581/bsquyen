#!/usr/bin/env node
// Đăng video lên kênh YouTube @hieudungykhoa theo lịch youtube/lich-dang.json.
//
//   node scripts/dang-youtube.mjs --list                  # lịch đã tính, video nào đã có trên kênh
//   node scripts/dang-youtube.mjs --dry-run               # chọn video tới hạn hôm nay, in tiêu đề/mô tả/giờ, KHÔNG upload
//   node scripts/dang-youtube.mjs                         # upload video tới hạn (mặc định tối đa 1 mỗi lần chạy)
//   node scripts/dang-youtube.mjs --slug=lap-gan          # chỉ video này (vẫn đòi duoc_chay = true)
//   node scripts/dang-youtube.mjs --den-ngay=2027-01-05 --toi-da=2
//   node scripts/dang-youtube.mjs --dong-bo [--dry-run]   # cập nhật tiêu đề/mô tả/thẻ của video ĐÃ đăng cho khớp bảng lịch
//   node scripts/dang-youtube.mjs --anh-bia              # đặt ảnh bìa cho video ĐÃ đăng (dùng sau khi kênh được bật ảnh bìa riêng); thêm --slug=... để chọn một video
//
// Mỗi video được upload ở chế độ riêng tư kèm publishAt (giờ cố định của "ngày YouTube"), nên YouTube tự công khai đúng giờ.
// Không giữ sổ ghi nhớ: trước khi upload, đọc kênh và bỏ qua slug đã có (thẻ `bsq-<slug>` gắn trên mỗi video).
// Tệp video lấy từ GitHub Release `video-<slug>`: `<slug>.mp4`; video dài ưu tiên `<slug>-youtube.mp4` nếu có,
// kèm `<slug>-poster.jpg` (ảnh bìa) và `<slug>.srt` (phụ đề) nếu có.
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { SITE_URL } from "./caption-facebook.mjs";
import { layAccessToken } from "./youtube-auth.mjs";
import {
  chonCanUpload,
  dungMoTa,
  dungThe,
  docLich,
  gioCongKhai,
  hetLuotLaLoi,
  homNayVN,
  khacBiet,
  kiemTraLich,
  kiemTraVideo,
  thieuTaiSanLaLoi,
  nhanDien,
  tinhLich,
} from "./youtube-lich.mjs";

const API = "https://www.googleapis.com/youtube/v3";
const TOI_DA_MOI_LAN = 6; // 1.600 đơn vị mỗi video, hạn mức mặc định 10.000/ngày
const ANH_BIA_TOI_DA = 2 * 1024 * 1024;

const nhan = (a) => process.argv.slice(2).find((x) => x.startsWith(`--${a}=`))?.slice(a.length + 3);
const co = (a) => process.argv.slice(2).includes(`--${a}`);

async function goi(token, duongDan) {
  const r = await fetch(`${API}/${duongDan}`, { headers: { authorization: `Bearer ${token}` } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`YouTube ${duongDan.split("?")[0]} lỗi HTTP ${r.status}: ${JSON.stringify(j.error?.errors?.[0] ?? j.error ?? j)}`);
  return j;
}

// Dừng nếu token không thuộc đúng kênh định đăng.
export async function kiemKenh(token, idMong) {
  const j = await goi(token, "channels?part=id,contentDetails&mine=true");
  const k = j.items?.[0];
  if (!k) throw new Error("Token không đọc được kênh nào.");
  if (idMong && k.id !== idMong) throw new Error(`Token thuộc kênh ${k.id}, không phải kênh định đăng ${idMong}. Dừng.`);
  return { id: k.id, uploads: k.contentDetails.relatedPlaylists.uploads };
}

// slug -> id video, cho mọi video đã có trên kênh (kể cả riêng tư/hẹn giờ) mang thẻ bsq-<slug>.
export async function layDaDang(token, uploads) {
  const ids = [];
  let trang = "";
  do {
    const j = await goi(token, `playlistItems?part=contentDetails&maxResults=50&playlistId=${uploads}${trang ? `&pageToken=${trang}` : ""}`);
    ids.push(...j.items.map((i) => i.contentDetails.videoId));
    trang = j.nextPageToken ?? "";
  } while (trang);
  const daCo = new Map();
  for (let i = 0; i < ids.length; i += 50) {
    const j = await goi(token, `videos?part=snippet&id=${ids.slice(i, i + 50).join(",")}`);
    for (const v of j.items ?? []) {
      for (const t of v.snippet.tags ?? []) if (t.startsWith("bsq-")) daCo.set(t.slice(4), v.id);
    }
  }
  return daCo;
}

export async function upload(token, tep, meta) {
  const size = statSync(tep).size;
  const auth = { authorization: `Bearer ${token}` };
  const mo = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json; charset=UTF-8", "x-upload-content-length": String(size), "x-upload-content-type": "video/mp4" },
    body: JSON.stringify(meta),
  });
  if (!mo.ok) throw new Error(`Mở phiên upload lỗi (HTTP ${mo.status}): ${await mo.text()}`);
  const url = mo.headers.get("location");
  if (!url) throw new Error("YouTube không trả địa chỉ upload.");
  const res = await fetch(url, { method: "PUT", headers: { "content-length": String(size), "content-type": "video/mp4" }, body: readFileSync(tep) });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.id) throw new Error(`Upload lỗi (HTTP ${res.status}): ${JSON.stringify(j.error ?? j)}`);
  return j.id;
}

export async function datAnhBia(token, videoId, tep) {
  if (statSync(tep).size > ANH_BIA_TOI_DA) throw new Error(`Ảnh bìa lớn hơn ${ANH_BIA_TOI_DA / 1024 / 1024} MB.`);
  const r = await fetch(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${videoId}&uploadType=media`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "image/jpeg" },
    body: readFileSync(tep),
  });
  if (!r.ok) throw new Error(`Đặt ảnh bìa lỗi (HTTP ${r.status}): ${await r.text()}`);
}

export async function taiPhuDe(token, videoId, tep) {
  const bien = `bsq${randomBytes(8).toString("hex")}`;
  const meta = JSON.stringify({ snippet: { videoId, language: "vi", name: "Tiếng Việt", isDraft: false } });
  const body = Buffer.concat([
    Buffer.from(`--${bien}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${bien}\r\nContent-Type: application/octet-stream\r\n\r\n`),
    readFileSync(tep),
    Buffer.from(`\r\n--${bien}--`),
  ]);
  const r = await fetch("https://www.googleapis.com/upload/youtube/v3/captions?uploadType=multipart&part=snippet", {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": `multipart/related; boundary=${bien}` },
    body,
  });
  if (!r.ok) throw new Error(`Tải phụ đề lỗi (HTTP ${r.status}): ${await r.text()}`);
}

const gh = (args) => spawnSync("gh", args, { encoding: "utf8" });

function taiSanRelease(slug) {
  const tag = `video-${slug}`;
  const r = gh(["release", "view", tag, "--json", "assets"]);
  if (r.status !== 0) throw new ThieuTaiSan(`Không thấy Release ${tag}: ${r.stderr?.trim() || "gh lỗi"}`);
  return new Set(JSON.parse(r.stdout).assets.map((a) => a.name));
}

// Video chưa đủ tệp trên Release: chưa đăng được nhưng không phải lỗi hệ thống (máy render chưa đẩy bản YouTube lên).
export class ThieuTaiSan extends Error {}

// Tệp sẽ dùng cho một video, theo các tài sản có trên Release.
// Shorts dùng thẳng bản Facebook. Video dài BẮT BUỘC có bản YouTube 1440p không đốt phụ đề (<slug>-youtube.mp4) cùng phụ đề
// (<slug>.srt): không rơi về bản Facebook vì bản đó đốt phụ đề và nhỏ hơn. Đẩy lên bằng scripts/tai-ban-youtube-len-release.mjs.
export function chonTep(m, tenTaiSan) {
  const co = (ten) => (tenTaiSan.has(ten) ? ten : null);
  const anhBia = co(`${m.slug}-poster.jpg`);
  if (m.loai !== "dai") {
    if (!tenTaiSan.has(`${m.slug}.mp4`)) throw new ThieuTaiSan(`Release video-${m.slug} thiếu ${m.slug}.mp4.`);
    return { chinh: `${m.slug}.mp4`, anhBia, phuDe: null };
  }
  const thieu = [`${m.slug}-youtube.mp4`, `${m.slug}.srt`].filter((t) => !tenTaiSan.has(t));
  if (thieu.length) {
    throw new ThieuTaiSan(`Video dài ${m.id} chưa đủ tệp YouTube trên Release video-${m.slug}: thiếu ${thieu.join(", ")}. Máy render chạy: node scripts/tai-ban-youtube-len-release.mjs ${m.slug}`);
  }
  return { chinh: `${m.slug}-youtube.mp4`, anhBia, phuDe: `${m.slug}.srt` };
}

export function ffprobe(tep) {
  const r = spawnSync(process.env.FFPROBE || "ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", tep], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`ffprobe lỗi: ${r.stderr?.trim() || r.error?.message}`);
  const j = JSON.parse(r.stdout);
  return { width: j.streams?.[0]?.width, height: j.streams?.[0]?.height, duration: Number(j.format?.duration) };
}

function dungMeta(m, gio, publishAt) {
  return {
    snippet: { title: m.tieu_de, description: dungMoTa(m, SITE_URL), tags: dungThe(m), categoryId: "27", defaultLanguage: "vi", defaultAudioLanguage: "vi" },
    status: { privacyStatus: "private", selfDeclaredMadeForKids: false, publishAt },
  };
}

async function dangMot(token, m, gio) {
  const tep = chonTep(m, taiSanRelease(m.slug));
  const tmp = mkdtempSync(join(tmpdir(), "yt-"));
  try {
    const tai = (ten) => {
      const r = gh(["release", "download", `video-${m.slug}`, "-p", ten, "-D", tmp, "--clobber"]);
      if (r.status !== 0) throw new Error(`Tải ${ten} lỗi: ${r.stderr?.trim()}`);
      return join(tmp, ten);
    };
    const duongDan = tai(tep.chinh);
    const loi = kiemTraVideo(ffprobe(duongDan), m.loai);
    if (loi.length) throw new Error(`${tep.chinh}: ${loi.join("; ")}`);
    const publishAt = gioCongKhai(m, gio);
    const id = await upload(token, duongDan, dungMeta(m, gio, publishAt));
    console.log(`  ✓ Đã upload ${tep.chinh}, hẹn công khai ${publishAt}: https://studio.youtube.com/video/${id}/edit`);
    // Phần phụ của video dài: lỗi ở đây không làm mất video đã upload, chỉ báo để làm tay trong Studio.
    let phuLoi = false;
    if (tep.anhBia) {
      await datAnhBia(token, id, tai(tep.anhBia)).then(
        () => console.log("  ✓ Đã đặt ảnh bìa"),
        (e) => {
          // 403: kênh chưa được bật ảnh bìa riêng. Dự kiến cho đến khi xác minh điện thoại, nên chỉ nhắc; đặt bù bằng --anh-bia.
          if (/HTTP 403/.test(e.message)) return console.warn("  ⚠ Kênh chưa được bật ảnh bìa riêng: bỏ qua, đặt bù sau bằng `--anh-bia`.");
          phuLoi = true;
          console.warn(`  ⚠ ${e.message}`);
        },
      );
    }
    if (tep.phuDe) await taiPhuDe(token, id, tai(tep.phuDe)).then(() => console.log("  ✓ Đã tải phụ đề"), (e) => ((phuLoi = true), console.warn(`  ⚠ ${e.message}`)));
    if (phuLoi) process.exitCode = 1;
    return id;
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

// Cập nhật tiêu đề, mô tả, thẻ của video ĐÃ có trên kênh cho khớp bảng lịch (vd sau khi sửa bảng hoặc đổi mã theo dõi).
// Chỉ đụng trường `snippet`: giờ hẹn công khai và quyền riêng tư giữ nguyên. Sửa tay trong Studio sẽ bị ghi đè.
async function dongBo(token, lich, daCo, slug, dryRun) {
  const ds = lich.filter((m) => m.duoc_chay && daCo.has(m.slug) && (!slug || m.slug === slug));
  if (!ds.length) return console.log("Không có video nào đã đăng cần đồng bộ.");
  let doi = 0;
  for (let i = 0; i < ds.length; i += 50) {
    const phan = ds.slice(i, i + 50);
    const j = await goi(token, `videos?part=snippet&id=${phan.map((m) => daCo.get(m.slug)).join(",")}`);
    for (const v of j.items ?? []) {
      const m = phan.find((x) => daCo.get(x.slug) === v.id);
      const kb = khacBiet(v.snippet, m, SITE_URL);
      if (!kb.length) continue;
      console.log(`${m.id} ${m.slug}: khác ở ${kb.join(", ")}${dryRun ? " (dry-run: không cập nhật)" : ""}`);
      if (dryRun) continue;
      const s = v.snippet;
      const snippet = { title: m.tieu_de, description: dungMoTa(m, SITE_URL), tags: dungThe(m), categoryId: s.categoryId, defaultLanguage: s.defaultLanguage, defaultAudioLanguage: s.defaultAudioLanguage };
      const r = await fetch(`${API}/videos?part=snippet`, { method: "PUT", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify({ id: v.id, snippet }) });
      if (!r.ok) throw new Error(`Cập nhật ${m.slug} lỗi (HTTP ${r.status}): ${(await r.text()).slice(0, 300)}`);
      console.log(`  ✓ đã cập nhật ${m.slug}`);
      doi++;
    }
  }
  console.log(`Đồng bộ xong: ${doi} video đã cập nhật${dryRun ? " (dry-run nên chưa đổi gì)" : ""}.`);
}

// Đặt ảnh bìa cho các video đã có trên kênh (vd video đăng lúc kênh chưa được bật ảnh bìa riêng). Gặp 403 thì dừng ngay.
async function boSungAnhBia(token, lich, daCo, slug) {
  const ds = lich.filter((m) => m.duoc_chay && daCo.has(m.slug) && (!slug || m.slug === slug));
  if (!ds.length) return console.log("Không có video nào đã đăng cần đặt ảnh bìa.");
  const tmp = mkdtempSync(join(tmpdir(), "yt-bia-"));
  try {
    for (const m of ds) {
      const ten = `${m.slug}-poster.jpg`;
      if (!taiSanRelease(m.slug).has(ten)) {
        console.warn(`⚠ ${m.id}: Release video-${m.slug} chưa có ${ten}`);
        process.exitCode = 1;
        continue;
      }
      const r = gh(["release", "download", `video-${m.slug}`, "-p", ten, "-D", tmp, "--clobber"]);
      if (r.status !== 0) throw new Error(`Tải ${ten} lỗi: ${r.stderr?.trim()}`);
      try {
        await datAnhBia(token, daCo.get(m.slug), join(tmp, ten));
        console.log(`✓ ${m.id} ${m.slug}: đã đặt ảnh bìa`);
      } catch (e) {
        console.error(`✖ ${m.id} ${m.slug}: ${e.message.split("\n")[0]}`);
        process.exitCode = 1;
        if (/HTTP 403/.test(e.message)) return console.error("Kênh chưa được bật ảnh bìa riêng: xác minh điện thoại trong YouTube Studio rồi chạy lại. Dừng.");
      }
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

async function main() {
  const cfg = docLich();
  const loi = kiemTraLich(cfg, SITE_URL);
  if (loi.length) throw new Error(`youtube/lich-dang.json chưa đạt:\n  - ${loi.join("\n  - ")}`);
  const lich = tinhLich(cfg);
  const homNay = homNayVN();
  const denNgay = nhan("den-ngay") ?? homNay;
  const toiDa = Math.min(Number(nhan("toi-da")) || 1, TOI_DA_MOI_LAN);
  const dryRun = co("dry-run");

  const token = await layAccessToken();
  const kenh = await kiemKenh(token, process.env.YOUTUBE_CHANNEL_ID);
  const daCo = await layDaDang(token, kenh.uploads);

  if (co("list")) {
    for (const m of lich) console.log(`${m.ngay_yt}  FB ${m.ngay_fb}  ${m.id}  ${m.loai.padEnd(6)}  ${m.duoc_chay ? "duyệt " : "CHƯA  "}  ${daCo.has(m.slug) ? `đã có ${daCo.get(m.slug)}` : "chưa đăng"}  ${m.tieu_de}`);
    return;
  }

  if (co("anh-bia")) return boSungAnhBia(token, lich, daCo, nhan("slug"));
  if (co("dong-bo")) return dongBo(token, lich, daCo, nhan("slug"), dryRun);

  // Video đã duyệt, chưa đăng mà ngày YouTube đã qua: lịch bị lỡ nhịp. Vẫn đăng (công khai sau 10 phút) nhưng báo lỗi để chủ kênh biết.
  const treHan = lich.filter((m) => m.duoc_chay && !daCo.has(m.slug) && m.ngay_yt < homNay);
  for (const m of treHan) {
    console.warn(`⚠ ${m.id} (${m.slug}) quá hạn: lịch ${m.ngay_yt}, nay ${homNay}.`);
    process.exitCode = 1;
  }

  const chon = chonCanUpload(lich, new Set(daCo.keys()), { denNgay, toiDa, slug: nhan("slug") });
  if (!chon.length) return console.log(`Không có video nào cần đăng tới ngày ${denNgay} (đã có trên kênh: ${daCo.size}).`);

  const gio = cfg.gio;
  for (const m of chon) {
    const publishAt = gioCongKhai(m, gio);
    const moTa = dungMoTa(m, SITE_URL);
    console.log(`\n${m.id} · ${m.slug} · ${m.loai} · ngày YouTube ${m.ngay_yt} (Facebook ${m.ngay_fb})`);
    console.log(`  Tiêu đề: ${m.tieu_de}`);
    console.log(`  Mô tả: ${moTa.length} ký tự, ${Buffer.byteLength(moTa, "utf8")} byte | thẻ: ${dungThe(m).join(", ")}`);
    console.log(`  Công khai lúc: ${publishAt}`);
    try {
      if (dryRun) {
        const t = chonTep(m, taiSanRelease(m.slug));
        console.log(`  Tệp: ${t.chinh}${t.anhBia ? ` + ${t.anhBia}` : ""}${t.phuDe ? ` + ${t.phuDe}` : ""} (dry-run: không tải, không upload)`);
        continue;
      }
      await dangMot(token, m, gio);
    } catch (e) {
      // Chưa đủ tệp trên Release: bỏ qua video này, làm tiếp các video khác. Chỉ báo lỗi khi sắp tới hạn (máy render còn kịp).
      if (e instanceof ThieuTaiSan) {
        console.warn(`⏸ ${m.id}: ${e.message}`);
        if (thieuTaiSanLaLoi(m, homNay)) {
          console.error(`✖ ${m.id} sắp tới hạn (${m.ngay_yt}) mà vẫn thiếu tệp.`);
          process.exitCode = 1;
        }
        continue;
      }
      // Hết lượt upload 24 giờ của YouTube (kênh mới ~6 video): dừng, các video còn lại để lần chạy sau.
      // Chỉ là lỗi khi chính video này đã tới hạn mà chưa lên; đăng sẵn trước ngày thì không cần báo lỗi.
      if (!/uploadLimitExceeded/.test(e.message)) throw e;
      console.warn(`⏸ ${m.id}: hết lượt upload 24 giờ của YouTube, dừng và thử lại lần chạy sau.`);
      if (hetLuotLaLoi(m, homNay)) throw new Error(`${m.id} đã tới hạn (${m.ngay_yt}) mà chưa upload được vì hết lượt upload.`);
      return;
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(`✖ ${e.message}`);
    process.exitCode = 1;
  });
}
