// Chạy: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { tinhGioDang } from "./gio-dang.mjs";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  HASHTAG_MAC_DINH,
  REEL_TOI_DA_GIAY,
  chonDuongDang,
  daHen,
  docThuMucVideo,
  khopReel,
  kiemTraPostReel,
  kiemTraDaHen,
  kiemTraNgayDang,
  laKhoaVideo,
  taoBinhLuan,
  tachVideoDaHen,
  taoCaptionReel,
  thoiLuongMp4TuBuffer,
  thoiLuongMp4TuFile,
  thuMucMoiTuDiff,
  timVideo,
  tinhGioDangReel,
} from "./reel-logic.mjs";

const vn = (s) => Date.parse(`${s}+07:00`);
const raVN = (unix) => new Date(unix * 1000 + 7 * 3600e3).toISOString().slice(0, 16).replace("T", " ");

const THU_MUC_1 = "V001 - 2026-11-25 - hp-va-da-day";
const THU_MUC_2 = "V002 - 2026-12-02 - ung-thu-vu";

test("thuMucMoiTuDiff: lấy thư mục có dấu cách từ video/<thư mục>/post.json, bỏ dòng khác", () => {
  const out = [
    `video/${THU_MUC_1}/post.json`,
    `video/${THU_MUC_2}/post.json`,
    `video/${THU_MUC_1}/script.json`,
    `video/${THU_MUC_1}/out/post.json`,
    "kien-thuc/bai.md",
    "",
  ].join("\0");
  assert.deepEqual(thuMucMoiTuDiff(out), [THU_MUC_1, THU_MUC_2]);
  assert.deepEqual(thuMucMoiTuDiff(`video/${THU_MUC_1}/post.json\n`), [THU_MUC_1]);
  assert.deepEqual(thuMucMoiTuDiff(""), []);
});

test("laKhoaVideo: nhận slug hoặc id Vnnn, chặn chuỗi lạ", () => {
  for (const k of ["hp-va-da-day", "V001", "V1234"]) assert.equal(laKhoaVideo(k), true, k);
  for (const k of ["", "V1", "V01", "../x", "a b", "V001 - 2026-11-25 - hp", "-x"]) assert.equal(laKhoaVideo(k), false, k);
});

const post1 = { id: "V001", slug: "hp-va-da-day", article: "vi-khuan-hp", caption: "Câu một." };
const post2 = { id: "V002", slug: "ung-thu-vu", article: "ung-thu-vu", caption: "Câu hai." };
const muc = [
  { thuMuc: THU_MUC_1, duongDan: `video/${THU_MUC_1}/post.json`, post: post1 },
  { thuMuc: THU_MUC_2, duongDan: `video/${THU_MUC_2}/post.json`, post: post2 },
  { thuMuc: "hong", duongDan: "video/hong/post.json", loi: "không đọc được JSON" },
];

test("timVideo: tra theo slug hoặc id trong post.json, không theo tên thư mục", () => {
  assert.equal(timVideo(muc, "hp-va-da-day").thuMuc, THU_MUC_1);
  assert.equal(timVideo(muc, "V001").thuMuc, THU_MUC_1);
  assert.equal(timVideo(muc, " V002 ").thuMuc, THU_MUC_2);
  assert.equal(timVideo(muc, "ung-thu-vu").post.id, "V002");
});

test("timVideo: không thấy thì undefined; trùng slug/id ở hai thư mục thì ném lỗi", () => {
  assert.equal(timVideo(muc, "V999"), undefined);
  assert.equal(timVideo(muc, "khong-co"), undefined);
  assert.equal(timVideo([], "V001"), undefined);
  assert.throws(() => timVideo([...muc, { thuMuc: "V001 - ban-sao", post: post1 }], "V001"), /trùng/);
});

test("docThuMucVideo: đọc post.json trong thư mục có dấu cách, báo JSON hỏng, bỏ thư mục không có post.json", () => {
  const goc = mkdtempSync(join(tmpdir(), "reel-test-"));
  try {
    mkdirSync(join(goc, THU_MUC_1));
    writeFileSync(join(goc, THU_MUC_1, "post.json"), JSON.stringify(post1));
    mkdirSync(join(goc, "hong"));
    writeFileSync(join(goc, "hong", "post.json"), "{ khong phai json");
    mkdirSync(join(goc, "out"));
    const kq = docThuMucVideo(goc);
    assert.equal(kq.length, 2);
    assert.equal(timVideo(kq, "V001").thuMuc, THU_MUC_1);
    assert.match(kq.find((m) => m.thuMuc === "hong").loi, /không đọc được JSON/);
    assert.deepEqual(docThuMucVideo(join(goc, "khong-co")), []);
  } finally {
    rmSync(goc, { recursive: true, force: true });
  }
});

test("kiemTraPostReel: hợp lệ thì không có lỗi", () => {
  assert.deepEqual(kiemTraPostReel(post1), []);
});

test("kiemTraPostReel: báo đủ lỗi id sai, slug sai, article sai, caption trống", () => {
  const loi = kiemTraPostReel({ id: "001", slug: "Sai Slug", article: "../x", caption: "  \n " });
  assert.equal(loi.length, 4);
  assert.match(loi[0], /id/);
  assert.match(loi[1], /slug/);
  assert.match(loi[2], /article/);
  assert.match(loi[3], /caption/);
  assert.deepEqual(kiemTraPostReel(null), ["post.json không phải object"]);
});

test("taoCaptionReel: chữ + hashtag, gộp dòng gãy, không có link", () => {
  const r = taoCaptionReel(
    { caption: "Câu một dài\nbị gãy dòng.\n\nĐoạn hai.", article: "bai" },
    ["Tầm soát", "Điều trị", "Tầm soát"]
  );
  assert.equal(r.caption, "Câu một dài bị gãy dòng.\n\nĐoạn hai.\n\n#TamSoatUngThu #DieuTriUngThu");
  assert.ok(!r.caption.includes("http"));
  assert.deepEqual(r.tagLa, []);
});

test("taoCaptionReel: tag lạ bị bỏ kèm trong tagLa; không có tag thì không thừa dòng trống", () => {
  const r = taoCaptionReel({ caption: "Chữ.", article: "bai" }, ["Tầm soát", "Lạ"]);
  assert.deepEqual(r.tagLa, ["Lạ"]);
  assert.equal(r.caption, "Chữ.\n\n#TamSoatUngThu");
  assert.equal(taoCaptionReel({ caption: "Chữ.", article: "bai" }, undefined).caption, "Chữ.");
});

test("taoCaptionReel: video không có article dùng hashtag mặc định #HieuDungYKhoa", () => {
  const r = taoCaptionReel({ caption: "Cơ thể lắp ráp thế nào." }, undefined);
  assert.equal(r.caption, "Cơ thể lắp ráp thế nào.\n\n#HieuDungYKhoa");
  assert.deepEqual(r.hashtags, [HASHTAG_MAC_DINH]);
  assert.deepEqual(r.tagLa, []);
});

test("kiemTraPostReel: article tùy chọn, có thì vẫn phải đúng dạng slug", () => {
  const khongBai = { id: "V012", slug: "lap-gan", caption: "Câu." };
  assert.deepEqual(kiemTraPostReel(khongBai), []);
  assert.deepEqual(kiemTraPostReel({ ...khongBai, article: null }), []);
  for (const sai of ["../x", "Sai Slug", "", 5]) {
    const loi = kiemTraPostReel({ ...khongBai, article: sai });
    assert.equal(loi.length, 1, JSON.stringify(sai));
    assert.match(loi[0], /article/);
  }
});

test("taoBinhLuan: không có article thì trỏ về trang Kiến thức chung, có UTM", () => {
  const url = "https://bsquyen.vercel.app";
  const chung = `Thêm kiến thức dễ hiểu về cơ thể: ${url}/kien-thuc/?utm_source=facebook&utm_medium=reel`;
  assert.equal(taoBinhLuan(undefined, url), chung);
  assert.equal(taoBinhLuan(null, url), chung);
});

/** Hộp mp4: size(4) + type(4) + payload. */
const hop = (loai, payload) => {
  const h = Buffer.alloc(8);
  h.writeUInt32BE(8 + payload.length, 0);
  h.write(loai, 4, "latin1");
  return Buffer.concat([h, payload]);
};
/** mvhd phiên bản 0 (4 byte duration) hoặc 1 (8 byte duration). */
const mvhd = (version, timescale, duration) => {
  const p = Buffer.alloc(version === 1 ? 112 : 100);
  p[0] = version;
  if (version === 1) {
    p.writeUInt32BE(timescale, 20);
    p.writeBigUInt64BE(BigInt(duration), 24);
  } else {
    p.writeUInt32BE(timescale, 12);
    p.writeUInt32BE(duration, 16);
  }
  return hop("mvhd", p);
};
const mp4Gia = (version, timescale, duration, { moovTruoc = false } = {}) => {
  const ftyp = hop("ftyp", Buffer.from("isom\0\0\0\0isom"));
  const moov = hop("moov", mvhd(version, timescale, duration));
  const mdat = hop("mdat", Buffer.alloc(64));
  return Buffer.concat(moovTruoc ? [ftyp, moov, mdat] : [ftyp, mdat, moov]);
};

test("thoiLuongMp4TuBuffer: đọc mvhd phiên bản 0 và 1, moov trước hoặc sau mdat", () => {
  assert.equal(thoiLuongMp4TuBuffer(mp4Gia(0, 1000, 81400)), 81.4);
  assert.equal(thoiLuongMp4TuBuffer(mp4Gia(0, 600, 54000, { moovTruoc: true })), 90);
  // v1: duration 64-bit, vượt 2^32 vẫn đúng
  assert.equal(thoiLuongMp4TuBuffer(mp4Gia(1, 1000, 120500)), 120.5);
  assert.equal(thoiLuongMp4TuBuffer(mp4Gia(1, 1000, 2 ** 33)), 2 ** 33 / 1000);
});

test("thoiLuongMp4TuBuffer: hộp largesize (size=1) và hộp cuối size=0 vẫn duyệt được", () => {
  const ftyp = hop("ftyp", Buffer.from("isom\0\0\0\0isom"));
  const lon = Buffer.alloc(16 + 10);
  lon.writeUInt32BE(1, 0);
  lon.write("free", 4, "latin1");
  lon.writeBigUInt64BE(26n, 8);
  const moov = hop("moov", mvhd(0, 1000, 95000));
  assert.equal(thoiLuongMp4TuBuffer(Buffer.concat([ftyp, lon, moov])), 95);
  const cuoi = Buffer.from(moov);
  cuoi.writeUInt32BE(0, 0); // size=0: tới hết file
  assert.equal(thoiLuongMp4TuBuffer(Buffer.concat([ftyp, cuoi])), 95);
});

test("thoiLuongMp4TuBuffer: file không có moov hoặc timescale 0 thì ném lỗi", () => {
  assert.throws(() => thoiLuongMp4TuBuffer(hop("ftyp", Buffer.alloc(8))), /moov/);
  assert.throws(() => thoiLuongMp4TuBuffer(Buffer.alloc(0)), /moov/);
  assert.throws(() => thoiLuongMp4TuBuffer(hop("moov", hop("trak", Buffer.alloc(8)))), /mvhd/);
  assert.throws(() => thoiLuongMp4TuBuffer(mp4Gia(0, 0, 1000)), /timescale/);
});

test("thoiLuongMp4TuFile: đọc từ đĩa giống đọc từ bộ nhớ", () => {
  const goc = mkdtempSync(join(tmpdir(), "mp4-test-"));
  try {
    const f = join(goc, "a.mp4");
    writeFileSync(f, mp4Gia(0, 1000, 100250));
    assert.equal(thoiLuongMp4TuFile(f), 100.25);
  } finally {
    rmSync(goc, { recursive: true, force: true });
  }
});

test("chonDuongDang: > 90.0 giây đăng qua /videos, còn lại giữ API Reels", () => {
  assert.equal(REEL_TOI_DA_GIAY, 90);
  for (const g of [3, 59.9, 81.4, 90]) assert.equal(chonDuongDang(g), "reel", String(g));
  for (const g of [90.001, 91, 120.5, 600]) assert.equal(chonDuongDang(g), "videos", String(g));
  assert.equal(chonDuongDang(thoiLuongMp4TuBuffer(mp4Gia(0, 1000, 90000))), "reel");
  assert.equal(chonDuongDang(thoiLuongMp4TuBuffer(mp4Gia(0, 1000, 90001))), "videos");
});

test("taoBinhLuan: link bài có UTM, không nêu tên bác sĩ", () => {
  const bl = taoBinhLuan("vi-khuan-hp", "https://bsquyen.vercel.app");
  assert.equal(bl, "Xem bài viết đầy đủ: https://bsquyen.vercel.app/kien-thuc/vi-khuan-hp/?utm_source=facebook&utm_medium=reel");
});

test("khopReel: ghép Reel với bài qua phần chữ caption, bất kể khoảng trắng", () => {
  const posts = [
    { slug: "a", chu: "Câu một.\n\nCâu hai." },
    { slug: "b", chu: "Chuyện khác hẳn." },
  ];
  assert.equal(khopReel("Câu một. Câu hai.\n\n#TamSoatUngThu", posts)?.slug, "a");
  assert.equal(khopReel("Chuyện khác hẳn.\n\n#DieuTriUngThu", posts)?.slug, "b");
  assert.equal(khopReel("Một Reel cũ không liên quan", posts), undefined);
  assert.equal(khopReel(undefined, posts), undefined);
});

test("giờ hẹn Reel: 19:30 giờ VN cùng ngày, merge sau 19:20 dời sang hôm sau", () => {
  const cfg = { gioCoDinh: "19:30", delayPhut: 120 };
  assert.equal(raVN(tinhGioDang(vn("2026-11-25T10:00:00"), cfg)), "2026-11-25 19:30");
  assert.equal(raVN(tinhGioDang(vn("2026-11-25T19:21:00"), cfg)), "2026-11-26 19:30");
  assert.equal(raVN(tinhGioDang(vn("2026-11-25T10:00:00"), { ...cfg, gioHen: "2026-12-01 19:30" })), "2026-12-01 19:30");
});

const LICH = { gioCoDinh: "19:30", delayPhut: 120 };
const BAY_GIO = vn("2026-11-25T10:00:00");

test("tinhGioDangReel: không có ngay_dang thì dùng quy tắc mặc định", () => {
  for (const v of [undefined, null]) {
    const kq = tinhGioDangReel(BAY_GIO, LICH, v);
    assert.equal(raVN(kq.gio), "2026-11-25 19:30");
    assert.equal(kq.nguon, "mac_dinh");
    assert.deepEqual(kq.canhBao, []);
  }
  // Merge sau 19:20 vẫn dời sang hôm sau như cũ
  assert.equal(raVN(tinhGioDangReel(vn("2026-11-25T19:21:00"), LICH).gio), "2026-11-26 19:30");
});

test("tinhGioDangReel: có ngay_dang thì hẹn 19:30 ngày đó, bất kể ngày merge", () => {
  const kq = tinhGioDangReel(BAY_GIO, LICH, "2026-12-01");
  assert.equal(raVN(kq.gio), "2026-12-01 19:30");
  assert.equal(kq.nguon, "ngay_dang");
  assert.deepEqual(kq.canhBao, []);
  // Ngày merge trùng ngay_dang và còn kịp → vẫn 19:30 hôm đó
  assert.equal(raVN(tinhGioDangReel(BAY_GIO, LICH, "2026-11-25").gio), "2026-11-25 19:30");
  // Theo GIO_DANG của workflow, không cứng 19:30
  assert.equal(raVN(tinhGioDangReel(BAY_GIO, { ...LICH, gioCoDinh: "20:15" }, "2026-12-01").gio), "2026-12-01 20:15");
});

test("tinhGioDangReel: gio_hen của workflow_dispatch thắng ngay_dang", () => {
  const kq = tinhGioDangReel(BAY_GIO, { ...LICH, gioHen: "2026-12-05 21:00" }, "2026-12-01");
  assert.equal(raVN(kq.gio), "2026-12-05 21:00");
  assert.equal(kq.nguon, "gio_hen");
  // gio_hen sai/đã qua vẫn báo lỗi như cũ, không rơi về ngay_dang
  assert.throws(() => tinhGioDangReel(BAY_GIO, { ...LICH, gioHen: "2026-11-24 19:30" }, "2026-12-01"), /GIO_HEN/);
});

test("tinhGioDangReel: ngay_dang sai định dạng hoặc không có thật thì ném lỗi", () => {
  for (const sai of ["1/12/2026", "2026-12-1", "2026-12-01 19:30", "2026-13-01", "2026-02-30", "", 20261201, "hôm nay"]) {
    assert.throws(() => tinhGioDangReel(BAY_GIO, LICH, sai), /ngay_dang/, `phải lỗi với ${JSON.stringify(sai)}`);
  }
});

test("tinhGioDangReel: ngày đã qua hoặc 19:30 còn dưới 10 phút thì dùng quy tắc mặc định kèm cảnh báo", () => {
  const qua = tinhGioDangReel(BAY_GIO, LICH, "2026-11-20");
  assert.equal(raVN(qua.gio), "2026-11-25 19:30");
  assert.equal(qua.nguon, "mac_dinh");
  assert.equal(qua.canhBao.length, 1);
  assert.match(qua.canhBao[0], /2026-11-20.*đã qua/);

  // 19:25 cùng ngày: còn 5 phút → dời như quy tắc cũ (hôm sau)
  const sat = tinhGioDangReel(vn("2026-11-25T19:25:00"), LICH, "2026-11-25");
  assert.equal(raVN(sat.gio), "2026-11-26 19:30");
  assert.equal(sat.nguon, "mac_dinh");
  assert.equal(sat.canhBao.length, 1);
});

test("tinhGioDangReel: ngày quá xa giới hạn hẹn giờ của Facebook thì ném lỗi", () => {
  // 25/11 10:00 + 28 ngày = 23/12 10:00 → 19:30 ngày 22/12 còn trong hạn, 19:30 ngày 23/12 thì quá
  assert.equal(raVN(tinhGioDangReel(BAY_GIO, LICH, "2026-12-22").gio), "2026-12-22 19:30");
  assert.throws(() => tinhGioDangReel(BAY_GIO, LICH, "2026-12-23"), /xa quá 28 ngày/);
  assert.throws(() => tinhGioDangReel(BAY_GIO, LICH, "2027-06-01"), /xa quá 28 ngày/);
});

test("tinhGioDangReel: GIO_DANG trống hoặc sai thì báo lỗi rõ khi có ngay_dang", () => {
  assert.throws(() => tinhGioDangReel(BAY_GIO, { gioCoDinh: "", delayPhut: 120 }, "2026-12-01"), /GIO_DANG/);
  assert.throws(() => tinhGioDangReel(BAY_GIO, { gioCoDinh: "25:99", delayPhut: 120 }, "2026-12-01"), /GIO_DANG/);
});

test("kiemTraNgayDang và kiemTraPostReel: ngay_dang tùy chọn, có thì phải đúng dạng", () => {
  assert.equal(kiemTraNgayDang(undefined), null);
  assert.equal(kiemTraNgayDang("2026-12-01"), null);
  assert.match(kiemTraNgayDang("2026-02-30"), /không phải ngày có thật/);
  const post = { id: "V001", slug: "hp", article: "bai", caption: "Câu." };
  assert.deepEqual(kiemTraPostReel(post), []);
  assert.deepEqual(kiemTraPostReel({ ...post, ngay_dang: "2026-12-01" }), []);
  assert.equal(kiemTraPostReel({ ...post, ngay_dang: "01/12/2026" }).length, 1);
});

test("kiemTraDaHen và kiemTraPostReel: da_hen tùy chọn, nhận id video Facebook hoặc true", () => {
  for (const ok of [undefined, null, false, true, "1488415630056871"]) assert.equal(kiemTraDaHen(ok), null, JSON.stringify(ok));
  for (const sai of ["", "abc", "12a", 1488415630056871, "true", {}, []]) assert.match(kiemTraDaHen(sai) ?? "", /da_hen/, JSON.stringify(sai));
  const post = { id: "V001", slug: "hp-va-da-day", caption: "Câu." };
  assert.deepEqual(kiemTraPostReel({ ...post, da_hen: "2362186181233391" }), []);
  assert.deepEqual(kiemTraPostReel({ ...post, da_hen: true }), []);
  assert.equal(kiemTraPostReel({ ...post, da_hen: "Reel 123" }).length, 1);
});

test("daHen: chỉ cờ hợp lệ mới tính là đã hẹn", () => {
  assert.equal(daHen({ da_hen: "123" }), true);
  assert.equal(daHen({ da_hen: true }), true);
  for (const p of [{}, { da_hen: false }, { da_hen: null }, { da_hen: "" }, { da_hen: "abc" }, null, undefined]) {
    assert.equal(daHen(p), false, JSON.stringify(p));
  }
});

test("tachVideoDaHen: video đã hẹn tay tách riêng; JSON hỏng và da_hen sai dạng vẫn đi tiếp để báo lỗi", () => {
  const daHenTay = { thuMuc: "V017", duongDan: "video/V017/post.json", post: { ...post1, id: "V017", da_hen: "2362186181233391" } };
  const daHenSai = { thuMuc: "V018", duongDan: "video/V018/post.json", post: { ...post1, id: "V018", da_hen: "Reel 1" } };
  const { canDang, daHenRoi } = tachVideoDaHen([...muc, daHenTay, daHenSai]);
  assert.deepEqual(daHenRoi, [daHenTay]);
  assert.deepEqual(canDang, [...muc, daHenSai]);
  assert.deepEqual(tachVideoDaHen([]), { canDang: [], daHenRoi: [] });
});
