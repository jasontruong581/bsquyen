#!/usr/bin/env node
// Báo cáo tuần của kênh Hiểu Đúng Y Khoa: YouTube (Analytics + Data API) đặt cạnh Facebook (cùng một video), kèm điểm cần để ý
// và tiến độ tới điều kiện kiếm tiền. In Markdown ra stdout; workflow bao-cao-kenh.yml đưa nó vào một GitHub issue.
//
//   node scripts/bao-cao-kenh.mjs                          # tuần vừa xong (thứ Hai–Chủ nhật gần nhất)
//   node scripts/bao-cao-kenh.mjs --den-ngay=2027-01-03    # tuần kết thúc ngày này
//   node scripts/bao-cao-kenh.mjs --json                   # in dữ liệu thô để kiểm tra
//
// Cần: YOUTUBE_CLIENT_ID/SECRET/REFRESH_TOKEN (như dang-youtube.mjs); tuỳ chọn FB_PAGE_ID, FB_PAGE_ACCESS_TOKEN cho phần Facebook.
import { pathToFileURL } from "node:url";

import { layFacebookVideo } from "./thong-ke-facebook-video.mjs";
import { layDuLieuYoutube, XEM_TOI_THIEU } from "./thong-ke-youtube.mjs";
import { layAccessToken } from "./youtube-auth.mjs";
import { congNgay, docLich, homNayVN, tinhLich } from "./youtube-lich.mjs";

// Điều kiện kiếm tiền theo trang trợ giúp YouTube (đối chiếu mục Kiếm tiền trong Studio, mốc này đã đổi nhiều lần).
export const MOC_KIEM_TIEN = {
  som: { ten: "Mốc sớm (500 đăng ký)", dangKy: 500, taiLen90: 3, gioDai365: 3000, shorts90: 3_000_000 },
  day: { ten: "Mốc đầy đủ (1.000 đăng ký)", dangKy: 1000, taiLen90: 0, gioDai365: 4000, shorts90: 10_000_000 },
};

const TEN_NGUON = {
  SHORTS: "Khung Shorts",
  YT_SEARCH: "Tìm kiếm YouTube",
  SUGGESTED: "Video đề xuất",
  RELATED_VIDEO: "Video đề xuất",
  BROWSE: "Trang chủ / Duyệt",
  EXT_URL: "Bên ngoài YouTube",
  NOTIFICATION: "Thông báo",
  YT_CHANNEL: "Trang kênh",
  PLAYLIST: "Danh sách phát",
  NO_LINK_OTHER: "Khác (không rõ link)",
  NO_LINK_EMBEDDED: "Nhúng trên web",
  YT_OTHER_PAGE: "Trang YouTube khác",
  END_SCREEN: "Màn hình cuối",
};
const TEN_LOAI = { SHORTS: "Shorts", VIDEO_ON_DEMAND: "Video dài", LIVE_STREAM: "Phát trực tiếp", STORY: "Story" };
const TEN_THIET_BI = { MOBILE: "Điện thoại", DESKTOP: "Máy tính", TABLET: "Máy tính bảng", TV: "TV", GAME_CONSOLE: "Máy chơi game" };

const so = (v) => Number(v ?? 0) || 0;
const sn = (n, d = 0) => so(n).toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d });
const ddmm = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
const ddmmyyyy = (d) => `${ddmm(d)}/${d.slice(0, 4)}`;
const phanTram = (a, b) => (so(b) > 0 ? (100 * so(a)) / so(b) : null);
const pt = (n, d = 0) => (n === null || n === undefined ? "—" : `${sn(n, d)}%`);
const thayDoi = (nay, truoc) => (so(truoc) > 0 ? `${so(nay) >= so(truoc) ? "+" : "−"}${sn(Math.abs(100 * (so(nay) - so(truoc))) / so(truoc))}%` : so(nay) > 0 ? "mới" : "—");
const mdEsc = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const bang = (tieuDe, hang) => [`| ${tieuDe.join(" | ")} |`, `|${tieuDe.map(() => "---").join("|")}|`, ...hang.map((h) => `| ${h.join(" | ")} |`)];
const thuTu = (ngay) => new Date(`${ngay}T00:00:00Z`).getUTCDay(); // 0 = Chủ nhật

// Tuần (thứ Hai–Chủ nhật) gần nhất đã kết thúc trước hôm nay.
export function tuanVuaXong(homNay) {
  const hom = congNgay(homNay, -1);
  const den = congNgay(hom, -thuTu(hom));
  return { tu: congNgay(den, -6), den };
}
const dauTuan = (ngay) => congNgay(ngay, -((thuTu(ngay) + 6) % 7));

// Nhóm để so sánh xu hướng: các loạt video có số lượng đủ lớn mới có ý nghĩa.
export function nhomVideo(m) {
  if (!m) return "Chưa có trong bảng lịch";
  if (m.loai === "dai") return "Video dài 16:9";
  return (m.the ?? []).includes("mô hình 3D") ? "Shorts: loạt lắp cơ quan 3D" : "Shorts: bài y khoa ngắn";
}

const cong = (hang, k) => hang.reduce((s, h) => s + so(h[k]), 0);
const trungBinhTheoXem = (hang, k) => (cong(hang, "views") > 0 ? hang.reduce((s, h) => s + so(h[k]) * so(h.views), 0) / cong(hang, "views") : null);

function tongTheoTuan(ngay, tu, den) {
  const hang = ngay.filter((h) => h.day >= tu && h.day <= den);
  return {
    views: cong(hang, "views"),
    phut: cong(hang, "estimatedMinutesWatched"),
    thoiLuongTB: trungBinhTheoXem(hang, "averageViewDuration"),
    phanTramTB: trungBinhTheoXem(hang, "averageViewPercentage"),
    dkMoi: cong(hang, "subscribersGained"),
    dkMat: cong(hang, "subscribersLost"),
    thich: cong(hang, "likes"),
    binhLuan: cong(hang, "comments"),
    chiaSe: cong(hang, "shares"),
  };
}

// Ghép số liệu Analytics theo video với danh sách video của kênh và bảng lịch.
export function ghepVideo(yt, lichTheoSlug) {
  const meta = new Map(yt.videoKenh.map((v) => [v.id, v]));
  const tuan = new Map(yt.videoTuan.map((v) => [v.video, so(v.views)]));
  return yt.video.map((v) => {
    const mt = meta.get(v.video) ?? {};
    const m = lichTheoSlug.get(mt.slug);
    const xem = so(v.views);
    const moi1000 = (k) => (xem > 0 ? (1000 * so(v[k])) / xem : null);
    return {
      id: v.video,
      slug: mt.slug ?? null,
      tieuDe: m?.tieu_de ?? mt.tieu_de ?? v.video,
      loai: m?.loai ?? null,
      nhom: nhomVideo(m),
      congKhai: mt.congKhaiLuc?.slice(0, 10) ?? null,
      views: xem,
      xemTuan: tuan.get(v.video) ?? 0,
      phut: so(v.estimatedMinutesWatched),
      tgXemTB: so(v.averageViewDuration),
      phanTramXem: so(v.averageViewPercentage),
      dkMoi: so(v.subscribersGained),
      thich1000: moi1000("likes"),
      binhLuan1000: moi1000("comments"),
      chiaSe1000: moi1000("shares"),
      dk1000: moi1000("subscribersGained"),
    };
  });
}

export function theoNhom(dong) {
  const nhom = new Map();
  for (const d of dong) nhom.set(d.nhom, [...(nhom.get(d.nhom) ?? []), d]);
  return [...nhom].map(([ten, ds]) => {
    const xem = cong(ds, "views");
    return {
      ten,
      soVideo: ds.length,
      views: xem,
      xemMoiVideo: xem / ds.length,
      phanTramXem: trungBinhTheoXem(ds, "phanTramXem"),
      dk1000: xem > 0 ? (1000 * cong(ds, "dkMoi")) / xem : null,
    };
  });
}

// Thế hệ video theo tuần công khai: video đăng tuần nào hiệu quả hơn (cần vài tuần mới có nghĩa).
export function theoTuanDang(dong) {
  const ds = new Map();
  for (const d of dong.filter((x) => x.congKhai)) ds.set(dauTuan(d.congKhai), [...(ds.get(dauTuan(d.congKhai)) ?? []), d]);
  return [...ds].sort(([a], [b]) => a.localeCompare(b)).map(([tuan, v]) => ({ tuan, soVideo: v.length, views: cong(v, "views"), xemMoiVideo: cong(v, "views") / v.length, phanTramXem: trungBinhTheoXem(v, "phanTramXem") }));
}

// Phần trăm người xem còn lại tại các mốc của video (đường giữ chân).
export function giuChanTaiMoc(duongCong, moc = [0.05, 0.1, 0.25, 0.5, 0.75, 0.95]) {
  if (!duongCong?.length) return null;
  return moc.map((m) => {
    const gan = duongCong.reduce((a, b) => (Math.abs(b.elapsedVideoTimeRatio - m) < Math.abs(a.elapsedVideoTimeRatio - m) ? b : a));
    return { moc: m, con: 100 * so(gan.audienceWatchRatio) };
  });
}

export function tienDoKiemTien({ dangKy, taiLen90, gioDai365, luotShorts90 }) {
  const tien = (v, ngưỡng) => (ngưỡng > 0 ? Math.min(100, (100 * v) / ngưỡng) : 100);
  return Object.values(MOC_KIEM_TIEN).map((m) => ({
    ten: m.ten,
    dangKy: { co: dangKy, can: m.dangKy, pct: tien(dangKy, m.dangKy) },
    taiLen: { co: taiLen90, can: m.taiLen90, pct: tien(taiLen90, m.taiLen90) },
    gio: { co: gioDai365, can: m.gioDai365, pct: tien(gioDai365, m.gioDai365) },
    shorts: { co: luotShorts90, can: m.shorts90, pct: tien(luotShorts90, m.shorts90) },
  }));
}

// Điểm cần để ý: chỉ nêu điều tính được từ số liệu, kèm cảnh báo khi mẫu còn nhỏ.
export function dauHieu({ tuanNay, tuanTruoc, dong, nhom, yt, fbVideo, tuoiGioiQuocGia }) {
  const ra = [];
  const tongXem = cong(dong, "views");
  const soVideoCoXem = dong.filter((d) => d.views >= XEM_TOI_THIEU).length;
  if (tongXem < 1000 || soVideoCoXem < 10) ra.push(`⚠ **Mẫu còn nhỏ** (${sn(tongXem)} lượt xem, ${soVideoCoXem} video có từ ${XEM_TOI_THIEU} lượt xem). Chưa nên đổi hướng chỉ vì số liệu tuần này: một video lên khung đề xuất đã đủ làm lệch mọi con số.`);
  if (so(tuanTruoc.views) > 0) ra.push(`Lượt xem tuần này ${thayDoi(tuanNay.views, tuanTruoc.views)} so với tuần trước (${sn(tuanNay.views)} so với ${sn(tuanTruoc.views)}).`);

  const loai = new Map(yt.loaiNoiDung.map((h) => [String(h.creatorContentType).toUpperCase(), h]));
  const sh = loai.get("SHORTS");
  const dai = loai.get("VIDEO_ON_DEMAND");
  if (sh && dai && so(sh.views) > 0 && so(dai.views) > 0) {
    ra.push(`Shorts so với video dài: người xem xem hết **${pt(so(sh.averageViewPercentage))}** video Shorts và **${pt(so(dai.averageViewPercentage))}** video dài; cứ 1.000 lượt xem kéo ${sn((1000 * so(sh.subscribersGained)) / so(sh.views), 1)} đăng ký (Shorts) và ${sn((1000 * so(dai.subscribersGained)) / so(dai.views), 1)} (video dài).`);
  }
  const nhomDu = nhom.filter((g) => g.soVideo >= 3 && g.views > 0);
  if (nhomDu.length >= 2) {
    const t = [...nhomDu].sort((a, b) => b.xemMoiVideo - a.xemMoiVideo);
    ra.push(`Nhóm được xem nhiều nhất mỗi video: **${t[0].ten}** (${sn(t[0].xemMoiVideo)} lượt/video), thấp nhất: ${t[t.length - 1].ten} (${sn(t[t.length - 1].xemMoiVideo)}).`);
  }
  const tongNguon = cong(yt.nguon, "views");
  if (tongNguon > 0) {
    const top = [...yt.nguon].sort((a, b) => so(b.views) - so(a.views))[0];
    const tenTop = TEN_NGUON[top.insightTrafficSourceType] ?? top.insightTrafficSourceType;
    const phan = phanTram(top.views, tongNguon);
    ra.push(`Nguồn lớn nhất: **${tenTop}** (${pt(phan)} lượt xem).${phan >= 70 ? " Phụ thuộc nhiều vào một nguồn: thuật toán đổi là số liệu đổi theo." : ""}`);
    const tim = phanTram(yt.nguon.find((h) => h.insightTrafficSourceType === "YT_SEARCH")?.views, tongNguon);
    ra.push(`Lượt xem từ tìm kiếm YouTube: ${pt(tim ?? 0)}. Đây là phần bền nhất lâu dài vì tiêu đề và mô tả còn được tìm thấy sau nhiều tháng.`);
  }
  const yeuDauVideo = Object.entries(yt.giuChan)
    .map(([id, duong]) => ({ id, con10: giuChanTaiMoc(duong)?.find((x) => x.moc === 0.1)?.con }))
    .filter((x) => x.con10 !== undefined && x.con10 < 60);
  if (yeuDauVideo.length) {
    const ten = (id) => dong.find((d) => d.id === id)?.tieuDe ?? id;
    ra.push(`Mở đầu cần xem lại: ${yeuDauVideo.map((x) => `"${ten(x.id)}" (còn ${sn(x.con10)}% người xem ở 10% đầu)`).join("; ")}.`);
  }
  if (tuoiGioiQuocGia.vn !== null && tuoiGioiQuocGia.vn < 80) ra.push(`Chỉ ${pt(tuoiGioiQuocGia.vn)} lượt xem đến từ Việt Nam: kiểm tra lại ngôn ngữ và chủ đề có đúng khán giả định hướng không.`);
  const cungHai = Object.entries(fbVideo).filter(([slug]) => dong.some((d) => d.slug === slug && d.views > 0));
  if (cungHai.length >= 3) ra.push(`Có ${cungHai.length} video đã có số liệu ở cả hai nền tảng: xem bảng so sánh bên dưới để biết nền tảng nào giữ người xem tốt hơn cho từng loại nội dung.`);
  return ra;
}

export function dungBaoCao({ tuan, yt, fb, lich, homNay }) {
  const lichTheoSlug = new Map(lich.map((m) => [m.slug, m]));
  const dong = ghepVideo(yt, lichTheoSlug);
  const nhom = theoNhom(dong.filter((d) => d.views > 0));
  const tuTruoc = congNgay(tuan.tu, -7);
  const nay = tongTheoTuan(yt.ngay, tuan.tu, tuan.den);
  const truoc = tongTheoTuan(yt.ngay, tuTruoc, congNgay(tuan.tu, -1));
  const tongView = cong(yt.video, "views");
  const congKhai = yt.videoKenh.filter((v) => v.riengTu === "public");
  const vn = phanTram(yt.quocGia.find((h) => h.country === "VN")?.views, cong(yt.quocGia, "views"));
  const o = [];

  o.push(`# Báo cáo kênh tuần ${ddmm(tuan.tu)} – ${ddmmyyyy(tuan.den)}`, "");
  o.push(`Kênh **Hiểu Đúng Y Khoa** (YouTube @hieudungykhoa + Facebook Page). Tạo tự động ngày ${ddmmyyyy(homNay)}. Số liệu YouTube trễ 1–2 ngày nên ngày cuối tuần có thể còn tăng nhẹ.`, "");

  o.push("## Điểm cần để ý", "");
  const dh = dauHieu({ tuanNay: nay, tuanTruoc: truoc, dong, nhom, yt, fbVideo: fb.video ?? {}, tuoiGioiQuocGia: { vn } });
  o.push(...(dh.length ? dh.map((d) => `- ${d}`) : ["- Chưa có số liệu để nhận xét."]), "");

  o.push("## 1. Tổng quan kênh", "");
  const dkRong = (t) => t.dkMoi - t.dkMat;
  o.push(...bang(["Chỉ số", "Tuần này", "Tuần trước", "Đổi", "Từ đầu"], [
    ["Lượt xem", sn(nay.views), sn(truoc.views), thayDoi(nay.views, truoc.views), sn(tongView)],
    ["Giờ xem", sn(nay.phut / 60, 1), sn(truoc.phut / 60, 1), thayDoi(nay.phut, truoc.phut), sn(cong(yt.video, "estimatedMinutesWatched") / 60, 1)],
    ["Thời gian xem trung bình (giây)", sn(nay.thoiLuongTB ?? 0), sn(truoc.thoiLuongTB ?? 0), thayDoi(nay.thoiLuongTB, truoc.thoiLuongTB), "—"],
    ["% video được xem (trung bình)", pt(nay.phanTramTB), pt(truoc.phanTramTB), "—", pt(trungBinhTheoXem(yt.video, "averageViewPercentage"))],
    ["Đăng ký mới (ròng)", sn(dkRong(nay)), sn(dkRong(truoc)), "—", sn(yt.kenh.dangKy)],
    ["Thích", sn(nay.thich), sn(truoc.thich), thayDoi(nay.thich, truoc.thich), sn(cong(yt.video, "likes"))],
    ["Bình luận", sn(nay.binhLuan), sn(truoc.binhLuan), thayDoi(nay.binhLuan, truoc.binhLuan), sn(cong(yt.video, "comments"))],
    ["Chia sẻ", sn(nay.chiaSe), sn(truoc.chiaSe), thayDoi(nay.chiaSe, truoc.chiaSe), sn(cong(yt.video, "shares"))],
  ]), "");
  o.push(`Video công khai: **${congKhai.length}** (đã đăng/hẹn trên kênh: ${yt.videoKenh.length}). Cột "Từ đầu" tính từ ${ddmmyyyy(yt.batDau)}.`, "");

  o.push("## 2. Từng video", "");
  if (!dong.length) o.push("Chưa có số liệu video.", "");
  else {
    const hang = (d) => [mdEsc(d.tieuDe).slice(0, 60), d.loai === "dai" ? "Dài" : d.loai === "shorts" ? "Shorts" : "—", d.congKhai ? ddmm(d.congKhai) : "—", sn(d.views), sn(d.xemTuan), pt(d.phanTramXem), `${sn(d.tgXemTB)}s`, sn(d.dkMoi), sn(d.thich1000 ?? 0, 1), sn(d.binhLuan1000 ?? 0, 1), sn(d.chiaSe1000 ?? 0, 1)];
    const td = ["Video", "Loại", "Đăng", "Xem", "Xem tuần", "% xem", "TG xem TB", "ĐK mới", "Thích/1.000", "BL/1.000", "Chia sẻ/1.000"];
    const xep = [...dong].sort((a, b) => b.views - a.views);
    o.push("**Xem nhiều nhất**", "", ...bang(td, xep.slice(0, 10).map(hang)), "");
    const kem = xep.filter((d) => d.views >= XEM_TOI_THIEU).slice(10).slice(-5);
    if (kem.length) o.push(`**Xem ít nhất** (trong video có từ ${XEM_TOI_THIEU} lượt xem)`, "", ...bang(td, kem.reverse().map(hang)), "");
    if (xep.length > 10) o.push(`…và ${xep.length - 10} video khác.`, "");
  }

  o.push("## 3. Shorts hay video dài, loạt nào hiệu quả hơn", "");
  if (yt.loaiNoiDung.length) {
    o.push(...bang(["Loại", "Xem", "Giờ xem", "% xem TB", "Đăng ký mới", "Đăng ký/1.000 xem"], yt.loaiNoiDung.map((h) => [TEN_LOAI[String(h.creatorContentType).toUpperCase()] ?? h.creatorContentType, sn(h.views), sn(so(h.estimatedMinutesWatched) / 60, 1), pt(so(h.averageViewPercentage)), sn(h.subscribersGained), so(h.views) > 0 ? sn((1000 * so(h.subscribersGained)) / so(h.views), 1) : "—"])), "");
  }
  if (nhom.length) {
    o.push(...bang(["Nhóm nội dung", "Số video", "Xem", "Xem/video", "% xem TB", "Đăng ký/1.000 xem"], nhom.sort((a, b) => b.xemMoiVideo - a.xemMoiVideo).map((g) => [g.ten, g.soVideo, sn(g.views), sn(g.xemMoiVideo), pt(g.phanTramXem), g.dk1000 === null ? "—" : sn(g.dk1000, 1)])), "");
  } else if (!yt.loaiNoiDung.length) o.push("Chưa có số liệu.", "");

  o.push("## 4. Khán giả tìm đến từ đâu", "");
  const tongNguon = cong(yt.nguon, "views");
  if (tongNguon > 0) o.push(...bang(["Nguồn", "Xem", "Tỉ lệ", "Giờ xem"], yt.nguon.map((h) => [TEN_NGUON[h.insightTrafficSourceType] ?? h.insightTrafficSourceType, sn(h.views), pt(phanTram(h.views, tongNguon)), sn(so(h.estimatedMinutesWatched) / 60, 1)])), "");
  else o.push("Chưa có số liệu nguồn truy cập.", "");
  if (yt.tuKhoa.length) o.push("**Từ khoá tìm kiếm mang người xem tới** (gợi ý chủ đề và cách đặt tiêu đề)", "", ...bang(["Từ khoá", "Xem"], yt.tuKhoa.map((h) => [mdEsc(h.insightTrafficSourceDetail), sn(h.views)])), "");

  o.push("## 5. Khán giả là ai", "");
  if (yt.tuoiGioi.length) {
    const tuoi = [...new Set(yt.tuoiGioi.map((h) => h.ageGroup))].sort();
    o.push(...bang(["Độ tuổi", "Nữ", "Nam"], tuoi.map((t) => [String(t).replace("age", "").replace("-", "–"), pt(so(yt.tuoiGioi.find((h) => h.ageGroup === t && h.gender === "female")?.viewerPercentage), 1), pt(so(yt.tuoiGioi.find((h) => h.ageGroup === t && h.gender === "male")?.viewerPercentage), 1)])), "");
  } else o.push("Chưa đủ lượt xem để YouTube cung cấp tuổi và giới tính (cần số lượng người xem tối thiểu).", "");
  if (yt.quocGia.length) {
    const tq = cong(yt.quocGia, "views");
    o.push("**Quốc gia:** " + yt.quocGia.map((h) => `${h.country} ${pt(phanTram(h.views, tq))}`).join(" · "), "");
  }
  if (yt.thietBi.length) {
    const tt = cong(yt.thietBi, "views");
    o.push("**Thiết bị:** " + yt.thietBi.map((h) => `${TEN_THIET_BI[h.deviceType] ?? h.deviceType} ${pt(phanTram(h.views, tt))}`).join(" · "), "");
  }

  o.push("## 6. Giữ chân người xem", "");
  const idGiuChan = Object.keys(yt.giuChan).filter((id) => yt.giuChan[id]?.length);
  if (idGiuChan.length) {
    o.push("Phần trăm người xem còn lại ở từng mốc của video. Giảm mạnh ở 5–10% đầu nghĩa là phần mở đầu chưa đủ giữ người xem.", "");
    o.push(...bang(["Video", "5%", "10%", "25%", "50%", "75%", "95%"], idGiuChan.map((id) => [mdEsc(dong.find((d) => d.id === id)?.tieuDe ?? id).slice(0, 50), ...giuChanTaiMoc(yt.giuChan[id]).map((x) => pt(x.con))])), "");
  } else o.push(`Chưa có video nào đủ ${XEM_TOI_THIEU} lượt xem để vẽ đường giữ chân.`, "");

  o.push("## 7. YouTube và Facebook, cùng một video", "");
  const fbv = fb.video ?? {};
  const cungHang = dong.filter((d) => d.slug && fbv[d.slug]);
  if (cungHang.length) {
    const co = (v, dinhDang) => (v === undefined || v === null ? "—" : dinhDang(v));
    // Facebook tính thời gian xem bằng mili giây.
    const giay = (ms) => `${sn(ms / 1000, 1)}s`;
    o.push(...bang(["Video", "YT xem", "YT % xem", "FB loại", "FB lượt xem", "FB tổng phát", "FB phát lại", "FB TG xem TB", "FB giờ xem", "FB phản ứng", "FB bình luận"], cungHang.sort((a, b) => b.views - a.views).slice(0, 15).map((d) => {
      const f = fbv[d.slug];
      return [mdEsc(d.tieuDe).slice(0, 45), sn(d.views), pt(d.phanTramXem), f.loai, co(f.luotXem, sn), co(f.tongPhat, sn), co(f.phatLai, sn), co(f.thoiGianTB, giay), co(f.tongThoiGian, (ms) => sn(ms / 3.6e6, 1)), f.phanUng ?? "—", f.binhLuan ?? "—"];
    })), "");
  } else o.push("Chưa ghép được video nào giữa hai nền tảng.", "");
  o.push(`Facebook: ${Object.keys(fbv).length} video ghép được với bảng lịch.`, "");

  o.push("## 8. Nhịp đăng: mỗi tuần đăng bao nhiêu video thì hiệu quả", "");
  const chu = theoTuanDang(dong);
  if (chu.length) o.push(...bang(["Tuần đăng (từ thứ Hai)", "Số video", "Xem", "Xem/video", "% xem TB"], chu.map((c) => [ddmm(c.tuan), c.soVideo, sn(c.views), sn(c.xemMoiVideo), pt(c.phanTramXem)])), "", "Video mới đăng chưa đủ thời gian tích luỹ lượt xem; so sánh các tuần cũ với nhau cho công bằng.", "");
  else o.push("Chưa có video công khai.", "");

  o.push("## 9. Tiến độ tới điều kiện kiếm tiền (YouTube Partner Program)", "");
  const taiLen90 = congKhai.filter((v) => v.congKhaiLuc && v.congKhaiLuc.slice(0, 10) >= congNgay(tuan.den, -89)).length;
  const td = tienDoKiemTien({ dangKy: yt.kenh.dangKy, taiLen90, gioDai365: yt.ypp.phutDai365 / 60, luotShorts90: yt.ypp.luotShorts90 });
  o.push(...bang(["Mốc", "Đăng ký", "Video công khai 90 ngày", "Giờ xem video dài (365 ngày)", "hoặc Lượt xem Shorts (90 ngày)"], td.map((m) => [m.ten, `${sn(m.dangKy.co)} / ${sn(m.dangKy.can)} (${pt(m.dangKy.pct)})`, m.taiLen.can ? `${sn(m.taiLen.co)} / ${m.taiLen.can}` : "—", `${sn(m.gio.co, 1)} / ${sn(m.gio.can)} (${pt(m.gio.pct)})`, `${sn(m.shorts.co)} / ${sn(m.shorts.can)} (${pt(m.shorts.pct)})`])), "");
  o.push("Cần đủ đăng ký **và** một trong hai: giờ xem video dài, hoặc lượt xem Shorts. Giờ xem của Shorts không tính vào giờ xem video dài. Mốc điều kiện đã đổi nhiều lần: đối chiếu mục *Kiếm tiền* trong YouTube Studio. Nội dung sức khỏe có thể bị giới hạn quảng cáo, nên kiếm tiền chỉ là một trong nhiều đường (xem `docs/bao-cao-kenh.md`).", "");

  const ghiChu = [...yt.ghiChu, ...(fb.ghiChu ?? [])];
  if (ghiChu.length) o.push("## Phần không lấy được", "", ...ghiChu.map((g) => `- ${g}`), "");
  return o.join("\n");
}

const nhan = (a) => process.argv.slice(2).find((x) => x.startsWith(`--${a}=`))?.slice(a.length + 3);

async function main() {
  const cfg = docLich();
  const lich = tinhLich(cfg);
  const homNay = nhan("hom-nay") ?? homNayVN();
  const den = nhan("den-ngay");
  const tuan = den ? { tu: congNgay(den, -6), den } : tuanVuaXong(homNay);
  const batDau = cfg.bat_dau < tuan.tu ? cfg.bat_dau : tuan.tu;
  const token = await layAccessToken();
  const yt = await layDuLieuYoutube({ token, tuan, batDau });
  const fb = await layFacebookVideo(lich);
  if (process.argv.includes("--json")) return console.log(JSON.stringify({ tuan, yt, fb }, null, 2));
  console.log(dungBaoCao({ tuan, yt, fb, lich, homNay }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(`✖ ${e.message}`);
    process.exitCode = 1;
  });
}
