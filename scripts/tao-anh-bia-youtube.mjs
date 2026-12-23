#!/usr/bin/env node
// Tạo ảnh bìa YouTube (JPG) cho các video trong youtube/lich-dang.json: Shorts/Reels 1080x1920 (9:16), video dài 1280x720 (16:9).
//
//   node scripts/tao-anh-bia-youtube.mjs                     # mọi video có `bia`
//   node scripts/tao-anh-bia-youtube.mjs --slug=lap-gan,tu-kham-vu
//   node scripts/tao-anh-bia-youtube.mjs --len-release       # sau khi tạo, đẩy <slug>-poster.jpg lên Release video-<slug>
//
// Ảnh nền là một khung hình của chính video (tải từ Release `video-<slug>`, lấy 8 khung rồi xoá mp4), chữ lấy từ trường
// `bia` của bảng lịch: 1–3 dòng, in hoa, chữ to có viền, dòng cuối màu vàng. Shorts: chữ căn giữa ở trên, khung hình dọc
// nguyên vẹn trong thẻ 9:16 bên dưới; video dài: chữ ở trên, khung ngang trong thẻ nhỏ, nhãn "VIDEO ĐẦY ĐỦ". `bia_khung` (1–8) chọn khung hình khác nếu
// khung mặc định (số 3) bị mờ hoặc chuyển cảnh. Khung hình đã lấy được giữ ở youtube/anh-bia/khung/ để chỉnh nhanh.
// Ảnh ra ở youtube/anh-bia/<slug>-poster.jpg (git-ignore, tên trùng tên tài sản mà dang-youtube.mjs tìm trên Release).
// Font: Be Vietnam Pro nhúng trong .claude/skills/bai-kien-thuc/fonts, không dùng font hệ thống nên ảnh giống nhau trên mọi máy.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { fontOptions, loadResvg } from "../.claude/skills/bai-kien-thuc/scripts/svg-fonts.mjs";
import { docLich } from "./youtube-lich.mjs";

// Shorts/Reels là khung dọc 9:16 nên ảnh bìa cũng dọc; video dài là khung ngang 16:9.
export const KICH_THUOC = { shorts: { w: 1080, h: 1920 }, dai: { w: 1280, h: 720 } };
const NAVY = "#123b63";
const ORANGE = "#f26e21";
const VANG = "#FFC93C";
const KHUNG_MAC_DINH = 3;
const SO_KHUNG = 8;
const TOI_DA_BYTE = 2 * 1024 * 1024; // giới hạn ảnh bìa của YouTube
export const THU_MUC = "youtube/anh-bia";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const nhan = (a) => process.argv.slice(2).find((x) => x.startsWith(`--${a}=`))?.slice(a.length + 3);
const co = (a) => process.argv.slice(2).includes(`--${a}`);

// Đo bề rộng một dòng chữ ở cỡ 100 (bề rộng tỉ lệ thuận với cỡ chữ).
async function doDong(Resvg, chu) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="400"><text x="0" y="250" font-family="Be Vietnam Pro" font-weight="800" font-size="100">${esc(chu)}</text></svg>`;
  return new Resvg(svg, { font: fontOptions() }).getBBox().width;
}

// Cỡ chữ lớn nhất (tối đa 150) để mọi dòng vừa bề rộng hộp và cả khối vừa chiều cao hộp.
export function chonCoChu(beRong100, hop, soDong, lineHeight = 1.14) {
  const theoRong = (hop.w / Math.max(...beRong100)) * 100;
  const theoCao = hop.h / (soDong * lineHeight);
  return Math.floor(Math.min(150, theoRong, theoCao));
}

// Vùng đặt chữ: Shorts (dọc) chữ căn giữa ở phần trên, khung hình trong thẻ lớn bên dưới; video dài chữ rộng ở trên, thẻ ngang ở dưới bên phải.
export const HOP_CHU = { shorts: { top: 140, h: 440, w: 952 }, dai: { top: 142, h: 246, w: 1152 } };
// Khoảng cách dòng đủ rộng để dấu nặng dưới chữ dòng trên không bị dòng dưới che.
export const GIAN_DONG = 1.22;

function dungSvg({ dong, coChu, khung, dai }) {
  const lh = GIAN_DONG;
  const { w: W, h: H } = dai ? KICH_THUOC.dai : KICH_THUOC.shorts;
  const chuY = dai ? 24 : 56; // nhãn thương hiệu ở video dài nhỏ và cao hơn để nhường chỗ cho chữ
  const hop = dai ? HOP_CHU.dai : HOP_CHU.shorts;
  const khoiCao = coChu * lh * dong.length;
  const y0 = hop.top + (hop.h - khoiCao) / 2 + coChu * 0.92; // căn giữa theo chiều dọc trong vùng chữ
  const stroke = Math.max(8, Math.round(coChu * 0.13));
  const chu = dong
    .map((d, i) => {
      const cuoi = i === dong.length - 1 && dong.length > 1;
      const vitri = dai ? `x="64"` : `x="${W / 2}" text-anchor="middle"`;
      return `<text ${vitri} y="${(y0 + i * coChu * lh).toFixed(1)}" font-family="Be Vietnam Pro" font-weight="800" font-size="${coChu}" fill="${cuoi ? VANG : "#ffffff"}" stroke="${NAVY}" stroke-width="${stroke}" stroke-linejoin="round" paint-order="stroke">${esc(d)}</text>`;
    })
    .join("");
  const anh = (duongDan) => `data:image/jpeg;base64,${readFileSync(duongDan).toString("base64")}`;
  const nen = dai
    ? `<rect width="${W}" height="${H}" fill="url(#nenNavy)"/>
       <circle cx="1040" cy="560" r="420" fill="${ORANGE}" opacity="0.16"/>
       <clipPath id="the"><rect x="682" y="404" width="528" height="297" rx="22"/></clipPath>
       <rect x="668" y="390" width="556" height="325" rx="32" fill="${ORANGE}"/>
       <image href="${anh(khung)}" x="682" y="404" width="528" height="297" preserveAspectRatio="xMidYMid slice" clip-path="url(#the)"/>
       <rect x="64" y="604" width="520" height="84" rx="42" fill="${VANG}"/>
       <polygon points="104,628 104,664 134,646" fill="${NAVY}"/>
       <text x="354" y="660" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="38" fill="${NAVY}" letter-spacing="1">VIDEO ĐẦY ĐỦ</text>`
    : `<rect width="${W}" height="${H}" fill="url(#nenNavy)"/>
       <circle cx="900" cy="1500" r="720" fill="${ORANGE}" opacity="0.14"/>
       <clipPath id="the"><rect x="200" y="620" width="680" height="1209" rx="36"/></clipPath>
       <rect x="186" y="606" width="708" height="1237" rx="48" fill="${ORANGE}"/>
       <image href="${anh(khung)}" x="200" y="620" width="680" height="1209" preserveAspectRatio="xMidYMid slice" clip-path="url(#the)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="nenNavy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a4f82"/><stop offset="1" stop-color="#0b2540"/></linearGradient>
  </defs>
  ${nen}
  <rect x="${dai ? 64 : (W - 400) / 2}" y="${chuY}" width="${dai ? 316 : 400}" height="${dai ? 52 : 66}" rx="${dai ? 26 : 33}" fill="${ORANGE}"/>
  <text x="${dai ? 222 : W / 2}" y="${chuY + (dai ? 36 : 46)}" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="${dai ? 25 : 32}" fill="#ffffff" letter-spacing="1">HIỂU ĐÚNG Y KHOA</text>
  ${chu}
</svg>`;
}

const chay = (lenh, args) => spawnSync(lenh, args, { encoding: "utf8" });
const ffmpeg = process.env.FFMPEG || "ffmpeg";
const ffprobe = process.env.FFPROBE || "ffprobe";

// Lấy 8 khung hình cách đều từ mp4 của Release (nếu chưa có), rồi xoá mp4.
function layKhung(m) {
  const thuMuc = join(THU_MUC, "khung");
  mkdirSync(thuMuc, { recursive: true });
  const ten = (i) => join(thuMuc, `${m.slug}-${i}.jpg`);
  if (Array.from({ length: SO_KHUNG }, (_, i) => ten(i + 1)).every(existsSync)) return;
  const tmp = mkdtempSync(join(tmpdir(), "bia-"));
  try {
    const r = chay("gh", ["release", "download", `video-${m.slug}`, "-p", `${m.slug}.mp4`, "-D", tmp, "--clobber"]);
    if (r.status !== 0) throw new Error(`Không tải được video-${m.slug}: ${r.stderr?.trim()}`);
    const mp4 = join(tmp, `${m.slug}.mp4`);
    const p = chay(ffprobe, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4]);
    const giay = Number(p.stdout);
    if (!(giay > 0)) throw new Error(`ffprobe không đọc được độ dài ${m.slug}`);
    for (let i = 1; i <= SO_KHUNG; i++) {
      const t = ((giay * i) / (SO_KHUNG + 1)).toFixed(2);
      // Video dài (16:9) có phụ đề đốt ở đáy và watermark ở góc trên: cắt lấy vùng giữa (76% chiều cao, đúng 16:9) để khung trong thẻ sạch chữ.
      const loc = m.loai === "dai" ? ["-vf", "crop=iw*0.76:ih*0.76:iw*0.12:ih*0.1"] : [];
      const f = chay(ffmpeg, ["-y", "-hide_banner", "-loglevel", "error", "-ss", t, "-i", mp4, ...loc, "-frames:v", "1", "-q:v", "2", ten(i)]);
      if (f.status !== 0) throw new Error(`ffmpeg lỗi ở ${m.slug} giây ${t}: ${f.stderr?.trim()}`);
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

async function taoMot(Resvg, m) {
  layKhung(m);
  const khung = join(THU_MUC, "khung", `${m.slug}-${m.bia_khung ?? KHUNG_MAC_DINH}.jpg`);
  const dong = m.bia.map((d) => d.toUpperCase());
  const dai = m.loai === "dai";
  const hop = dai ? HOP_CHU.dai : HOP_CHU.shorts;
  const beRong = await Promise.all(dong.map((d) => doDong(Resvg, d)));
  const coChu = chonCoChu(beRong, hop, dong.length, GIAN_DONG);
  const png = new Resvg(dungSvg({ dong, coChu, khung, dai }), { font: fontOptions() }).render().asPng();
  const tmpPng = join(THU_MUC, `${m.slug}.tmp.png`);
  const ra = join(THU_MUC, `${m.slug}-poster.jpg`);
  writeFileSync(tmpPng, png);
  const f = chay(ffmpeg, ["-y", "-hide_banner", "-loglevel", "error", "-i", tmpPng, "-q:v", "2", ra]);
  rmSync(tmpPng, { force: true });
  if (f.status !== 0) throw new Error(`ffmpeg đổi sang JPG lỗi: ${f.stderr?.trim()}`);
  const byte = statSync(ra).size;
  if (byte > TOI_DA_BYTE) throw new Error(`${ra} nặng ${(byte / 1024 / 1024).toFixed(1)} MB, quá giới hạn 2 MB của YouTube`);
  console.log(`✓ ${ra} (${Math.round(byte / 1024)} KB, chữ ${coChu}px)`);
  return ra;
}

async function main() {
  const cfg = docLich();
  const chi = nhan("slug")?.split(",");
  const ds = cfg.video.filter((m) => m.bia && (!chi || chi.includes(m.slug)));
  if (!ds.length) throw new Error("Không có video nào khớp.");
  mkdirSync(THU_MUC, { recursive: true });
  const Resvg = await loadResvg();
  let loi = 0;
  for (const m of ds) {
    try {
      const ra = await taoMot(Resvg, m);
      if (co("len-release")) {
        const r = chay("gh", ["release", "upload", `video-${m.slug}`, ra, "--clobber"]);
        if (r.status !== 0) throw new Error(`Đẩy lên Release lỗi: ${r.stderr?.trim()}`);
        console.log(`  ↑ đã đẩy lên video-${m.slug}`);
      }
    } catch (e) {
      loi++;
      console.error(`✖ ${m.id} ${m.slug}: ${e.message}`);
    }
  }
  if (loi) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(`✖ ${e.message}`);
    process.exitCode = 1;
  });
}
