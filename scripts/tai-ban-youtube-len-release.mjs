#!/usr/bin/env node
// Máy render: đẩy bản YouTube của một video DÀI lên GitHub Release để job đăng YouTube lấy về.
//
//   node scripts/tai-ban-youtube-len-release.mjs <slug|V025> [--dry-run]
//
// Cần: video/<V025 - … - slug>/out/ có tệp bản YouTube 1440p không đốt phụ đề (`*youtube-1440p.mp4`) và phụ đề (`*youtube.srt`),
// đúng hai tệp mà docs/video-dai-render.md bảo tạo; Release `video-<slug>` đã có (đã chạy tai-video-len-release.mjs); `gh` đã đăng nhập.
// Đổi tên đúng chuẩn mà dang-youtube.mjs tìm: `<slug>-youtube.mp4` và `<slug>.srt`, rồi đẩy lên Release. Không đổi tệp nào của bản Facebook.
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { ffprobe } from "./dang-youtube.mjs";
import { docThuMucVideo, laKhoaVideo, timVideo } from "./reel-logic.mjs";
import { kiemTraVideo } from "./youtube-lich.mjs";

// Chọn hai tệp bản YouTube trong danh sách tên tệp của thư mục out/. Trả { mp4, srt, loi[] }.
export function chonTepYoutube(tenTep) {
  const mp4 = tenTep.filter((t) => /youtube-1440p\.mp4$/i.test(t));
  const srt = tenTep.filter((t) => /youtube\.srt$/i.test(t));
  const loi = [];
  const xet = (ds, ten, goiY) => {
    if (ds.length === 0) loi.push(`không thấy tệp ${ten} trong out/ (${goiY})`);
    else if (ds.length > 1) loi.push(`có ${ds.length} tệp ${ten} (${ds.join(", ")}): xoá bớt, chỉ giữ một`);
  };
  xet(mp4, "*youtube-1440p.mp4", "render bản YouTube trước, xem docs/video-dai-render.md");
  xet(srt, "*youtube.srt", "chạy `npm run srt -- Vxxx` rồi đổi tên, xem docs/video-dai-render.md");
  return { mp4: mp4.length === 1 ? mp4[0] : null, srt: srt.length === 1 ? srt[0] : null, loi };
}

// Phụ đề SRT hợp lệ: có ít nhất một dòng mốc thời gian dạng 00:00:01,000 --> 00:00:03,500.
export const laSrtHopLe = (noiDung) => /\d{2}:\d{2}:\d{2},\d{3}\s+-->\s+\d{2}:\d{2}:\d{2},\d{3}/.test(noiDung);

const goc = dirname(dirname(fileURLToPath(import.meta.url)));
const chet = (msg) => {
  console.error(`✖ ${msg}`);
  process.exit(1);
};
const gh = (args) => spawnSync("gh", args, { cwd: goc, encoding: "utf8" });

function main() {
  const khoa = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const dryRun = process.argv.includes("--dry-run");
  if (!khoa || !laKhoaVideo(khoa)) chet("Cách dùng: node scripts/tai-ban-youtube-len-release.mjs <slug|V025> [--dry-run]");

  let muc;
  try {
    muc = timVideo(docThuMucVideo(join(goc, "video")), khoa);
  } catch (e) {
    chet(e.message);
  }
  if (!muc) chet(`Không thấy video "${khoa}" trong video/*/post.json.`);
  if (muc.loi) chet(`${muc.thuMuc}/post.json: ${muc.loi}`);
  const slug = muc.post.slug;
  if (muc.post.khung !== "ngang") chet(`${muc.thuMuc} không phải video dài ("khung": "ngang" trong post.json). Video dọc dùng thẳng bản Facebook, không cần lệnh này.`);

  const out = join(goc, "video", muc.thuMuc, "out");
  if (!existsSync(out)) chet(`Thiếu thư mục ${out}: chưa render hoặc chưa chép out/ về máy này.`);
  const chon = chonTepYoutube(readdirSync(out));
  if (chon.loi.length) chet(`Chưa đủ tệp trong video/${muc.thuMuc}/out/:\n  - ${chon.loi.join("\n  - ")}`);

  const mp4 = join(out, chon.mp4);
  const srt = join(out, chon.srt);
  const thongSo = ffprobe(mp4);
  const loiVideo = kiemTraVideo(thongSo, "dai");
  if (thongSo.height < 1080) loiVideo.push(`bản YouTube phải từ 1080p trở lên, tệp là ${thongSo.width}x${thongSo.height}`);
  if (loiVideo.length) chet(`${chon.mp4}: ${loiVideo.join("; ")}`);
  const noiDungSrt = readFileSync(srt, "utf8");
  if (!laSrtHopLe(noiDungSrt)) chet(`${chon.srt} không có dòng mốc thời gian dạng 00:00:01,000 --> 00:00:03,500: không phải SRT hợp lệ.`);

  console.log(`Video ${slug} (${muc.thuMuc})`);
  console.log(`  ${chon.mp4}: ${thongSo.width}x${thongSo.height}, ${Math.round(thongSo.duration)} giây, ${(statSync(mp4).size / 1e6).toFixed(0)} MB  →  ${slug}-youtube.mp4`);
  console.log(`  ${chon.srt}: ${(noiDungSrt.match(/-->/g) ?? []).length} dòng phụ đề  →  ${slug}.srt`);
  if (dryRun) return console.log("\n(dry-run: chưa đẩy gì lên Release)");

  const tag = `video-${slug}`;
  const rel = gh(["release", "view", tag]);
  if (rel.error) chet("Không chạy được `gh`: cài GitHub CLI và đăng nhập (`gh auth login`).");
  if (rel.status !== 0) chet(`Chưa có Release ${tag}: chạy trước \`node scripts/tai-video-len-release.mjs ${slug}\`.`);

  const tmp = mkdtempSync(join(tmpdir(), "yt-ban-"));
  try {
    const dich = [join(tmp, `${slug}-youtube.mp4`), join(tmp, `${slug}.srt`)];
    copyFileSync(mp4, dich[0]);
    copyFileSync(srt, dich[1]);
    const r = spawnSync("gh", ["release", "upload", tag, ...dich, "--clobber"], { cwd: goc, stdio: ["ignore", "inherit", "inherit"] });
    if (r.status !== 0) chet("Không đẩy được lên Release (gh đã đăng nhập chưa, có quyền ghi repo chưa?).");
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  console.log(`\n✓ Đã đẩy bản YouTube của ${slug} lên Release ${tag}. Job đăng YouTube sẽ tự lấy khi video vào cửa sổ 17 ngày trước ngày đăng.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
