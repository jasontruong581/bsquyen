import assert from "node:assert/strict";
import { test } from "node:test";

import {
  MIEN_TRU,
  chonCanUpload,
  congNgay,
  docLich,
  dungMoTa,
  dungThe,
  gioCongKhai,
  hetLuotLaLoi,
  homNayVN,
  khacBiet,
  kiemTraLich,
  kiemTraMuc,
  kiemTraVideo,
  nhanDien,
  thieuTaiSanLaLoi,
  thoiDiemCongKhai,
  tinhLich,
} from "./youtube-lich.mjs";

import { ThieuTaiSan, chonTep } from "./dang-youtube.mjs";

const SITE = "https://bsquyen.vercel.app";
const muc = (id, ngay_fb, extra = {}) => ({
  id,
  slug: `video-${id.toLowerCase()}`,
  ngay_fb,
  loai: "shorts",
  tieu_de: `Tiêu đề ${id}`,
  mo_ta: "Mô tả ngắn.",
  bia: ["DÒNG MỘT", "DÒNG HAI?"],
  duoc_chay: true,
  ...extra,
});

test("congNgay và homNayVN: qua ranh giới tháng, năm và múi giờ", () => {
  assert.equal(congNgay("2026-12-31", 1), "2027-01-01");
  assert.equal(congNgay("2026-12-26", -1), "2026-12-25");
  assert.equal(homNayVN(new Date("2026-12-22T17:30:00Z")), "2026-12-23"); // 00:30 giờ VN
  assert.equal(homNayVN(new Date("2026-12-22T16:30:00Z")), "2026-12-22");
});

test("thoiDiemCongKhai đổi giờ Việt Nam sang UTC", () => {
  assert.equal(thoiDiemCongKhai("2027-01-10", "17:30"), "2027-01-10T10:30:00.000Z");
});

test("tinhLich: mỗi ngày một video cho đến khi bắt kịp ngày Facebook, rồi trùng ngày Facebook", () => {
  const cfg = {
    bat_dau: "2026-12-26",
    video: [muc("V001", "2026-11-26"), muc("V002", "2026-11-29"), muc("V003", "2027-01-02"), muc("V004", "2027-01-05")],
  };
  const l = tinhLich(cfg);
  assert.deepEqual(l.map((m) => m.ngay_yt), ["2026-12-26", "2026-12-27", "2027-01-02", "2027-01-05"]);
});

test("tinhLich: hai video cùng ngày Facebook thì video sau lùi một ngày; không đảo thứ tự theo id", () => {
  const cfg = { bat_dau: "2026-12-01", video: [muc("V002", "2026-12-05"), muc("V001", "2026-12-05")] };
  const l = tinhLich(cfg);
  assert.deepEqual(l.map((m) => [m.id, m.ngay_yt]), [["V001", "2026-12-05"], ["V002", "2026-12-06"]]);
});

test("tinhLich: ngày bắt đầu muộn hơn ngày Facebook thì video đầu lên đúng ngày bắt đầu; ngay_yt ghi tay được giữ", () => {
  const cfg = { bat_dau: "2026-12-26", video: [muc("V001", "2026-11-26"), muc("V002", "2026-11-29", { ngay_yt: "2027-01-03" }), muc("V003", "2026-12-02")] };
  assert.deepEqual(tinhLich(cfg).map((m) => m.ngay_yt), ["2026-12-26", "2027-01-03", "2027-01-04"]);
});

test("tinhLich không đổi dữ liệu đầu vào", () => {
  const cfg = { bat_dau: "2026-12-26", video: [muc("V002", "2026-11-29"), muc("V001", "2026-11-26")] };
  tinhLich(cfg);
  assert.equal(cfg.video[0].id, "V002");
  assert.equal(cfg.video[0].ngay_yt, undefined);
});

test("chonCanUpload: chỉ video đã duyệt, chưa đăng, tới ngày; quá hạn vẫn được chọn; giới hạn số lượng", () => {
  const l = tinhLich({
    bat_dau: "2026-12-26",
    video: [muc("V001", "2026-11-26"), muc("V002", "2026-11-29", { duoc_chay: false }), muc("V003", "2026-12-02"), muc("V004", "2026-12-05")],
  });
  const slugs = (ds) => ds.map((m) => m.id);
  assert.deepEqual(slugs(chonCanUpload(l, new Set(), { denNgay: "2026-12-25" })), []);
  assert.deepEqual(slugs(chonCanUpload(l, new Set(), { denNgay: "2026-12-26" })), ["V001"]);
  assert.deepEqual(slugs(chonCanUpload(l, new Set(), { denNgay: "2026-12-28", toiDa: 5 })), ["V001", "V003"]); // V002 chưa duyệt
  assert.deepEqual(slugs(chonCanUpload(l, new Set(["video-v001"]), { denNgay: "2026-12-28" })), ["V003"]); // V001 đã có trên kênh
  assert.deepEqual(slugs(chonCanUpload(l, new Set(), { slug: "video-v004" })), ["V004"]);
  assert.deepEqual(slugs(chonCanUpload(l, new Set(), { slug: "video-v002" })), []); // chưa duyệt thì không ép được
});

test("hetLuotLaLoi: hết lượt upload chỉ là lỗi khi video đã tới hạn", () => {
  assert.equal(hetLuotLaLoi({ ngay_yt: "2027-01-05" }, "2027-01-05"), true); // hôm nay là ngày của nó
  assert.equal(hetLuotLaLoi({ ngay_yt: "2027-01-04" }, "2027-01-05"), true); // quá hạn
  assert.equal(hetLuotLaLoi({ ngay_yt: "2027-01-06" }, "2027-01-05"), false); // đăng sẵn cho ngày mai: chờ lần sau
});

test("gioCongKhai: giờ cố định của ngày YouTube; quá hạn thì sau 10 phút", () => {
  const m = { ngay_yt: "2027-01-10" };
  assert.equal(gioCongKhai(m, "17:30", new Date("2027-01-10T01:00:00Z")), "2027-01-10T10:30:00.000Z");
  assert.equal(gioCongKhai(m, "17:30", new Date("2027-01-10T12:00:00Z")), "2027-01-10T12:10:00.000Z");
});

test("dungMoTa: có link bài, câu miễn trừ, ghi công và hashtag Shorts; không chèn câu 'ở phần bình luận'", () => {
  const m = muc("V001", "2026-11-26", { bai: "vi-khuan-hp-va-ung-thu-da-day", ghi_cong: 'Nhạc: "Soaring" - Kevin MacLeod (CC BY 4.0)' });
  const s = dungMoTa(m, SITE);
  assert.match(s, /^Mô tả ngắn\./);
  assert.ok(s.includes(`${SITE}/kien-thuc/vi-khuan-hp-va-ung-thu-da-day/?utm_source=youtube&utm_medium=video&utm_campaign=video-v001`));
  assert.ok(s.includes(MIEN_TRU));
  assert.ok(s.includes("Kevin MacLeod (CC BY 4.0)"));
  assert.ok(s.trimEnd().endsWith("#Shorts #HieuDungYKhoa"));
  assert.ok(!s.includes("phần bình luận"));
  assert.ok(dungMoTa(muc("V022", "2027-01-21", { loai: "dai" }), SITE).trimEnd().endsWith("#HieuDungYKhoa"));
  assert.ok(dungMoTa(muc("V002", "2026-11-29"), SITE).includes(`${SITE}/kien-thuc/?utm_source=youtube&utm_medium=video&utm_campaign=video-v002`));
  // mọi link về website trong mô tả đều có mã theo dõi (kể cả khi mô tả có thêm link nguồn khác thì chỉ link của site được gắn)
  const moTa = dungMoTa(muc("V003", "2026-12-02", { bai: "thuoc-la-va-ung-thu" }), SITE);
  assert.ok((moTa.match(new RegExp(`${SITE.replaceAll(".", "\\.")}\\S*`, "g")) ?? []).every((u) => u.includes("utm_source=youtube")));
});

test("dungMoTa: mốc chương nằm sau phần mô tả", () => {
  const m = muc("V022", "2027-01-21", { loai: "dai", chuong: [["00:00", "Mở đầu"], ["01:10", "Insulin"], ["03:00", "Xét nghiệm"]] });
  assert.ok(dungMoTa(m, SITE).includes("Mô tả ngắn.\n\n00:00 Mở đầu\n01:10 Insulin\n03:00 Xét nghiệm"));
});

test("khacBiet: so tiêu đề, mô tả, thẻ trên kênh với bảng lịch (bỏ qua khác biệt xuống dòng kiểu Windows)", () => {
  const m = muc("V001", "2026-11-26", { the: ["dạ dày"] });
  const giong = { title: m.tieu_de, description: dungMoTa(m, SITE), tags: dungThe(m) };
  assert.deepEqual(khacBiet(giong, m, SITE), []);
  assert.deepEqual(khacBiet({ ...giong, description: dungMoTa(m, SITE).replace(/\n/g, "\r\n") + "\n" }, m, SITE), []);
  assert.deepEqual(khacBiet({ ...giong, tags: [...dungThe(m)].sort().reverse() }, m, SITE), []); // YouTube trả thẻ theo chữ cái, không phải thứ tự đã gửi
  assert.deepEqual(khacBiet({ ...giong, description: "Mô tả cũ không có mã theo dõi" }, m, SITE), ["mo_ta"]);
  assert.deepEqual(khacBiet({ ...giong, title: "Tiêu đề cũ", tags: ["khác"] }, m, SITE), ["tieu_de", "the"]);
  assert.deepEqual(khacBiet({ title: m.tieu_de, description: dungMoTa(m, SITE) }, m, SITE), ["the"]); // video chưa có thẻ nào
});

test("dungThe: có thẻ cơ bản, không trùng (không phân biệt hoa thường) và có nhãn nhận diện slug", () => {
  const the = dungThe(muc("V001", "2026-11-26", { the: ["Sức khỏe", "dạ dày"] }));
  assert.ok(the.includes("Hiểu Đúng Y Khoa"));
  assert.equal(the.filter((t) => t.toLowerCase() === "sức khỏe").length, 1);
  assert.ok(the.includes(nhanDien("video-v001")));
});

test("kiemTraMuc: bắt tiêu đề quá dài, mô tả quá dài, ký tự cấm, mốc chương sai", () => {
  assert.deepEqual(kiemTraMuc(muc("V001", "2026-11-26"), SITE), []);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { tieu_de: "a".repeat(101) }), SITE).join("|"), /tieu_de dài 101/);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { tieu_de: "Tim < gan" }), SITE).join("|"), /tieu_de không được có/);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { mo_ta: "ạ".repeat(2000) }), SITE).join("|"), /mô tả dài \d+ byte/); // 2000 ký tự x 3 byte
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { loai: "reel" }), SITE).join("|"), /loai/);
  assert.match(kiemTraMuc(muc("V001", "2026-02-30"), SITE).join("|"), /ngay_fb/);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { duoc_chay: "true" }), SITE).join("|"), /duoc_chay/);
  assert.match(kiemTraMuc(muc("V022", "2027-01-21", { chuong: [["00:05", "a"], ["01:00", "b"], ["02:00", "c"]] }), SITE).join("|"), /00:00/);
  assert.match(kiemTraMuc(muc("V022", "2027-01-21", { chuong: [["00:00", "a"], ["00:05", "b"], ["02:00", "c"]] }), SITE).join("|"), /cách nhau/);
});

test("kiemTraMuc: tiêu đề phải ngắn đủ để không bị cắt trên điện thoại, mô tả dưới 3000 ký tự, ảnh bìa có chữ", () => {
  assert.deepEqual(kiemTraMuc(muc("V001", "2026-11-26", { tieu_de: "a".repeat(70) }), SITE), []);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { tieu_de: "a".repeat(71) }), SITE).join("|"), /bị cắt trên điện thoại/);
  // 2.900 ký tự ASCII (2.900 byte) cộng phần link/miễn trừ vượt 3.000 ký tự dù chưa tới giới hạn 5.000 byte của YouTube
  const dai = kiemTraMuc(muc("V001", "2026-11-26", { mo_ta: "a".repeat(2900) }), SITE).join("|");
  assert.match(dai, /phải dưới 3000/);
  assert.doesNotMatch(dai, /byte/);
  assert.deepEqual(kiemTraMuc(muc("V001", "2026-11-26", { mo_ta: "a".repeat(2500) }), SITE), []);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { bia: undefined }), SITE).join("|"), /bia/);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { bia: [] }), SITE).join("|"), /bia/);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { bia: ["a", "b", "c", "d"] }), SITE).join("|"), /bia/);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { bia: ["x".repeat(21)] }), SITE).join("|"), /bia/);
  assert.match(kiemTraMuc(muc("V001", "2026-11-26", { bia_khung: 9 }), SITE).join("|"), /bia_khung/);
});

test("chonTep: Shorts dùng bản Facebook; video dài BẮT BUỘC có bản YouTube và phụ đề, không rơi về bản Facebook đốt phụ đề", () => {
  const taiSan = (...ten) => new Set(ten);
  const shorts = muc("V001", "2026-11-26");
  assert.deepEqual(chonTep(shorts, taiSan("video-v001.mp4", "video-v001-poster.jpg", "video-v001.srt")), { chinh: "video-v001.mp4", anhBia: "video-v001-poster.jpg", phuDe: null });
  assert.throws(() => chonTep(shorts, taiSan("video-v001-poster.jpg")), ThieuTaiSan);
  const dai = muc("V022", "2027-01-21", { loai: "dai", slug: "benh" });
  assert.deepEqual(chonTep(dai, taiSan("benh.mp4", "benh-youtube.mp4", "benh.srt", "benh-poster.jpg")), { chinh: "benh-youtube.mp4", anhBia: "benh-poster.jpg", phuDe: "benh.srt" });
  assert.deepEqual(chonTep(dai, taiSan("benh-youtube.mp4", "benh.srt")), { chinh: "benh-youtube.mp4", anhBia: null, phuDe: "benh.srt" }); // ảnh bìa không bắt buộc
  // chỉ có bản Facebook đốt phụ đề: chưa đăng, nêu rõ thiếu gì và lệnh cho máy render
  assert.throws(() => chonTep(dai, taiSan("benh.mp4")), (e) => e instanceof ThieuTaiSan && /thiếu benh-youtube\.mp4, benh\.srt/.test(e.message) && /tai-ban-youtube-len-release\.mjs benh/.test(e.message));
  assert.throws(() => chonTep(dai, taiSan("benh.mp4", "benh-youtube.mp4")), (e) => e instanceof ThieuTaiSan && /thiếu benh\.srt/.test(e.message)); // thiếu phụ đề cũng chưa đăng
});

test("thieuTaiSanLaLoi: thiếu tệp chỉ là sự cố khi ngày YouTube còn tối đa 3 ngày", () => {
  assert.equal(thieuTaiSanLaLoi({ ngay_yt: "2027-01-21" }, "2027-01-04"), false); // còn 17 ngày: chờ máy render
  assert.equal(thieuTaiSanLaLoi({ ngay_yt: "2027-01-21" }, "2027-01-17"), false); // còn 4 ngày
  assert.equal(thieuTaiSanLaLoi({ ngay_yt: "2027-01-21" }, "2027-01-18"), true); // còn đúng 3 ngày
  assert.equal(thieuTaiSanLaLoi({ ngay_yt: "2027-01-21" }, "2027-01-25"), true); // đã quá hạn
});

test("kiemTraVideo: Shorts phải dọc và không quá 180 giây; video dài phải ngang", () => {
  assert.deepEqual(kiemTraVideo({ width: 1080, height: 1920, duration: 113 }, "shorts"), []);
  assert.match(kiemTraVideo({ width: 1080, height: 1920, duration: 200 }, "shorts").join("|"), /dài 200/);
  assert.match(kiemTraVideo({ width: 1920, height: 1080, duration: 60 }, "shorts").join("|"), /khung dọc/);
  assert.deepEqual(kiemTraVideo({ width: 1920, height: 1080, duration: 454 }, "dai"), []);
  assert.match(kiemTraVideo({ width: 1080, height: 1920, duration: 454 }, "dai").join("|"), /khung ngang/);
  assert.match(kiemTraVideo({ width: 0, height: 0, duration: 0 }, "dai").join("|"), /ffprobe/);
});

test("bảng youtube/lich-dang.json: hợp lệ, mỗi ngày một video, đuổi kịp rồi cùng ngày Facebook", () => {
  const cfg = docLich();
  assert.deepEqual(kiemTraLich(cfg, SITE), []);
  const l = tinhLich(cfg);
  // mỗi ngày tối đa một video và thứ tự ngày tăng chặt
  for (let i = 1; i < l.length; i++) assert.ok(l[i].ngay_yt > l[i - 1].ngay_yt, `${l[i].id} không sau ${l[i - 1].id}`);
  // YouTube không bao giờ lên trước Facebook
  for (const m of l) assert.ok(m.ngay_yt >= m.ngay_fb, `${m.id} lên YouTube trước Facebook`);
  // đuổi kịp: từ một điểm trở đi ngày YouTube trùng ngày Facebook
  const batKip = l.findIndex((m) => m.ngay_yt === m.ngay_fb);
  assert.ok(batKip > 0, "lịch phải có giai đoạn đuổi kịp rồi bắt kịp");
  assert.ok(l.slice(batKip).every((m) => m.ngay_yt === m.ngay_fb), "sau khi bắt kịp phải đăng cùng ngày Facebook");
});
