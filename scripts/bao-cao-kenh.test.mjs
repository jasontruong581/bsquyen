import assert from "node:assert/strict";
import { test } from "node:test";

import { MOC_KIEM_TIEN, dauHieu, dungBaoCao, ghepVideo, giuChanTaiMoc, nhomVideo, theoNhom, theoTuanDang, tienDoKiemTien, tuanVuaXong } from "./bao-cao-kenh.mjs";
import { chuDauMoTa, layFacebookVideo } from "./thong-ke-facebook-video.mjs";
import { bangTuBaoCao, layDuLieuYoutube } from "./thong-ke-youtube.mjs";
import { docLich, tinhLich } from "./youtube-lich.mjs";

// Dữ liệu mẫu cho test: 3 Shorts bài y khoa, 3 Shorts loạt 3D, 1 video dài.
const M = (id, slug, loai, the = []) => ({ id, slug, loai, tieu_de: `Tiêu đề ${slug}`, the, mo_ta: `Mô tả riêng của video ${slug} dài đủ để ghép với caption trên Facebook.`, ngay_fb: "2027-01-01", duoc_chay: true, bia: ["A"] });
const lich = [M("V001", "a1", "shorts"), M("V002", "a2", "shorts"), M("V003", "a3", "shorts"), M("V011", "l1", "shorts", ["mô hình 3D"]), M("V012", "l2", "shorts", ["mô hình 3D"]), M("V013", "l3", "shorts", ["mô hình 3D"]), M("V022", "d1", "dai")];
const idCua = (slug) => `id-${slug}`;
const tuan = { tu: "2027-01-04", den: "2027-01-10" };

function ytMau() {
  const luot = { a1: 400, a2: 300, a3: 200, l1: 900, l2: 800, l3: 700, d1: 150 };
  return {
    tuan,
    batDau: "2026-12-26",
    kenh: { dangKy: 120, luotXem: 3450, soVideo: 7 },
    videoKenh: lich.map((m) => ({ id: idCua(m.slug), slug: m.slug, tieu_de: m.tieu_de, congKhaiLuc: m.id === "V022" ? "2027-01-02T10:30:00Z" : `2026-12-2${lich.indexOf(m) + 6}T10:30:00Z`, riengTu: "public" })),
    ngay: [
      { day: "2026-12-28", views: 100, estimatedMinutesWatched: 60, averageViewDuration: 20, averageViewPercentage: 50, subscribersGained: 2, subscribersLost: 0, likes: 5, comments: 1, shares: 1 },
      { day: "2027-01-05", views: 300, estimatedMinutesWatched: 240, averageViewDuration: 30, averageViewPercentage: 60, subscribersGained: 10, subscribersLost: 2, likes: 20, comments: 4, shares: 3 },
      { day: "2027-01-06", views: 100, estimatedMinutesWatched: 100, averageViewDuration: 30, averageViewPercentage: 80, subscribersGained: 4, subscribersLost: 0, likes: 9, comments: 0, shares: 1 },
    ],
    video: Object.entries(luot).map(([slug, views]) => ({ video: idCua(slug), views, estimatedMinutesWatched: views / 2, averageViewDuration: 25, averageViewPercentage: slug.startsWith("l") ? 70 : 45, likes: views / 20, comments: views / 100, shares: views / 50, subscribersGained: views / 50 })),
    videoTuan: Object.entries(luot).map(([slug, views]) => ({ video: idCua(slug), views: views / 4, estimatedMinutesWatched: 1 })),
    loaiNoiDung: [
      { creatorContentType: "SHORTS", views: 3300, estimatedMinutesWatched: 1650, averageViewPercentage: 58, subscribersGained: 66 },
      { creatorContentType: "VIDEO_ON_DEMAND", views: 150, estimatedMinutesWatched: 600, averageViewPercentage: 31, subscribersGained: 4 },
    ],
    nguon: [{ insightTrafficSourceType: "SHORTS", views: 2800, estimatedMinutesWatched: 1500 }, { insightTrafficSourceType: "YT_SEARCH", views: 400, estimatedMinutesWatched: 300 }, { insightTrafficSourceType: "EXT_URL", views: 250, estimatedMinutesWatched: 100 }],
    tuKhoa: [{ insightTrafficSourceDetail: "polyp đại tràng", views: 40 }],
    tuoiGioi: [{ ageGroup: "age25-34", gender: "female", viewerPercentage: 30 }, { ageGroup: "age25-34", gender: "male", viewerPercentage: 10 }],
    quocGia: [{ country: "VN", views: 3000 }, { country: "US", views: 450 }],
    thietBi: [{ deviceType: "MOBILE", views: 3300 }, { deviceType: "DESKTOP", views: 150 }],
    giuChan: { [idCua("l1")]: Array.from({ length: 101 }, (_, i) => ({ elapsedVideoTimeRatio: i / 100, audienceWatchRatio: Math.max(0.05, 1 - i / 100), relativeRetentionPerformance: 0.5 })), [idCua("a1")]: Array.from({ length: 101 }, (_, i) => ({ elapsedVideoTimeRatio: i / 100, audienceWatchRatio: i < 10 ? 1 - i * 0.05 : 0.4, relativeRetentionPerformance: 0.3 })) },
    ypp: { phutDai365: 600, luotShorts90: 3300 },
    ghiChu: [],
  };
}

test("tuanVuaXong: tuần thứ Hai–Chủ nhật gần nhất đã kết thúc, tính cả khi hôm nay là Chủ nhật hay thứ Hai", () => {
  assert.deepEqual(tuanVuaXong("2027-01-04"), { tu: "2026-12-28", den: "2027-01-03" }); // thứ Hai
  assert.deepEqual(tuanVuaXong("2027-01-03"), { tu: "2026-12-21", den: "2026-12-27" }); // Chủ nhật: tuần hôm nay chưa xong
  assert.deepEqual(tuanVuaXong("2027-01-06"), { tu: "2026-12-28", den: "2027-01-03" }); // giữa tuần
});

test("bangTuBaoCao: đổi cột và dòng của Analytics thành đối tượng, báo cáo rỗng ra mảng rỗng", () => {
  assert.deepEqual(bangTuBaoCao({ columnHeaders: [{ name: "day" }, { name: "views" }], rows: [["2027-01-04", 5]] }), [{ day: "2027-01-04", views: 5 }]);
  assert.deepEqual(bangTuBaoCao({ columnHeaders: [{ name: "views" }] }), []);
});

test("nhomVideo, ghepVideo, theoNhom: gom đúng loạt và tính trung bình theo lượt xem", () => {
  assert.equal(nhomVideo(lich[6]), "Video dài 16:9");
  assert.equal(nhomVideo(lich[3]), "Shorts: loạt lắp cơ quan 3D");
  assert.equal(nhomVideo(lich[0]), "Shorts: bài y khoa ngắn");
  assert.equal(nhomVideo(undefined), "Chưa có trong bảng lịch");
  const dong = ghepVideo(ytMau(), new Map(lich.map((m) => [m.slug, m])));
  assert.equal(dong.length, 7);
  const a1 = dong.find((d) => d.slug === "a1");
  assert.equal(a1.views, 400);
  assert.equal(a1.xemTuan, 100);
  assert.equal(a1.dk1000, 20); // 8 đăng ký / 400 lượt xem
  const nhom = theoNhom(dong);
  const g3d = nhom.find((g) => g.ten.includes("3D"));
  assert.equal(g3d.soVideo, 3);
  assert.equal(g3d.xemMoiVideo, 800);
  assert.equal(g3d.phanTramXem, 70);
  const yk = nhom.find((g) => g.ten.includes("y khoa"));
  assert.equal(yk.xemMoiVideo, 300);
});

test("theoTuanDang: gom video theo tuần công khai bắt đầu từ thứ Hai", () => {
  const dong = [
    { congKhai: "2026-12-28", views: 100, phanTramXem: 50 }, // thứ Hai
    { congKhai: "2027-01-03", views: 300, phanTramXem: 70 }, // Chủ nhật cùng tuần
    { congKhai: "2027-01-04", views: 50, phanTramXem: 40 }, // thứ Hai tuần sau
  ];
  const r = theoTuanDang(dong);
  assert.deepEqual(r.map((x) => [x.tuan, x.soVideo, x.views]), [["2026-12-28", 2, 400], ["2027-01-04", 1, 50]]);
  assert.equal(r[0].phanTramXem, 65); // (100*50 + 300*70) / 400
});

test("giuChanTaiMoc: lấy giá trị gần mốc nhất, rỗng thì null", () => {
  const duong = Array.from({ length: 101 }, (_, i) => ({ elapsedVideoTimeRatio: i / 100, audienceWatchRatio: 1 - i / 100 }));
  const r = giuChanTaiMoc(duong);
  assert.equal(r.find((x) => x.moc === 0.5).con, 50);
  assert.equal(r.find((x) => x.moc === 0.1).con, 90);
  assert.equal(giuChanTaiMoc([]), null);
  assert.equal(giuChanTaiMoc(undefined), null);
});

test("tienDoKiemTien: tiến độ cắt ở 100% và mốc sớm khác mốc đầy đủ", () => {
  const [som, day] = tienDoKiemTien({ dangKy: 750, taiLen90: 5, gioDai365: 1500, luotShorts90: 12_000_000 });
  assert.equal(som.dangKy.pct, 100);
  assert.equal(day.dangKy.pct, 75);
  assert.equal(som.gio.pct, 50);
  assert.equal(day.gio.pct, 37.5);
  assert.equal(som.shorts.pct, 100);
  assert.equal(day.shorts.pct, 100); // 12 triệu vượt mốc 10 triệu
  assert.equal(MOC_KIEM_TIEN.som.dangKy, 500);
  assert.equal(MOC_KIEM_TIEN.day.dangKy, 1000);
});

test("dauHieu: mẫu nhỏ thì cảnh báo trước hết; đủ dữ liệu thì có so sánh nhóm, nguồn và mở đầu", () => {
  const yt = ytMau();
  const dong = ghepVideo(yt, new Map(lich.map((m) => [m.slug, m])));
  const tuanNay = { views: 400 };
  const tuanTruoc = { views: 100 };
  const du = dauHieu({ tuanNay, tuanTruoc, dong, nhom: theoNhom(dong), yt, fbVideo: {}, tuoiGioiQuocGia: { vn: 87 } });
  const chung = du.join("\n");
  assert.match(chung, /Mẫu còn nhỏ/); // 3.450 lượt xem nhưng chỉ 7 video có từ 10 lượt xem (dưới 10)
  assert.match(chung, /\+300%/); // 400 so với 100
  assert.match(chung, /Shorts so với video dài/);
  assert.match(chung, /Nhóm được xem nhiều nhất mỗi video: \*\*Shorts: loạt lắp cơ quan 3D\*\*/);
  assert.match(chung, /Nguồn lớn nhất: \*\*Khung Shorts\*\*/);
  assert.match(chung, /Mở đầu cần xem lại: "Tiêu đề a1"/); // a1 còn 55% ở mốc 10%
  assert.doesNotMatch(chung, /Việt Nam: kiểm tra/); // 87% từ VN nên không cảnh báo quốc gia
  const ngoai = dauHieu({ tuanNay, tuanTruoc, dong, nhom: theoNhom(dong), yt, fbVideo: {}, tuoiGioiQuocGia: { vn: 55 } }).join("\n");
  assert.match(ngoai, /Chỉ 55% lượt xem đến từ Việt Nam/);
});

test("dungBaoCao: đủ các phần, số đúng, không văng lỗi khi không có số liệu", () => {
  const fb = { video: { a1: { fbId: "1", loai: "Reel", luotXem: 9000, tongPhat: 11000, phatLai: 2000, thoiGianTB: 7000, tongThoiGian: 36_000_000, phanUng: 40, binhLuan: 3 } }, ghiChu: ["ví dụ ghi chú Facebook"] };
  const md = dungBaoCao({ tuan, yt: ytMau(), fb, lich, homNay: "2027-01-11" });
  for (const phan of ["# Báo cáo kênh tuần 04/01 – 10/01/2027", "## Điểm cần để ý", "## 1. Tổng quan kênh", "## 2. Từng video", "## 3. Shorts hay video dài", "## 4. Khán giả tìm đến từ đâu", "## 5. Khán giả là ai", "## 6. Giữ chân người xem", "## 7. YouTube và Facebook", "## 8. Nhịp đăng", "## 9. Tiến độ tới điều kiện kiếm tiền", "## Phần không lấy được"]) assert.ok(md.includes(phan), `thiếu phần: ${phan}`);
  assert.match(md, /\| Lượt xem \| 400 \| 100 \| \+300% \|/); // tuần 04–10/01: 300+100; tuần trước 28/12 chỉ 100
  assert.match(md, /Tiêu đề a1/);
  assert.match(md, /Khung Shorts/);
  assert.match(md, /polyp đại tràng/);
  assert.match(md, /7,0s/); // thời gian xem TB Facebook 7000ms → 7,0s
  assert.match(md, /\| 9\.000 \| 11\.000 \| 2\.000 \| 7,0s \| 10,0 \|/); // lượt xem, tổng phát, phát lại, TG xem TB, giờ xem (36 triệu ms = 10 giờ)
  assert.match(md, /ví dụ ghi chú Facebook/);
  assert.match(md, /Mốc sớm \(500 đăng ký\)/);
  assert.ok(!md.includes("NaN") && !md.includes("undefined"), "báo cáo không được có NaN hay undefined");
  assert.ok(md.length < 60000, "issue GitHub tối đa 65.536 ký tự");

  // Hoàn toàn trống: kênh chưa có video công khai
  const rong = { tuan, batDau: "2026-12-26", kenh: { dangKy: 0, luotXem: 0, soVideo: 0 }, videoKenh: [], ngay: [], video: [], videoTuan: [], loaiNoiDung: [], nguon: [], tuKhoa: [], tuoiGioi: [], quocGia: [], thietBi: [], giuChan: {}, ypp: { phutDai365: 0, luotShorts90: 0 }, ghiChu: ["Số liệu theo ngày: lỗi giả định"] };
  const mdRong = dungBaoCao({ tuan, yt: rong, fb: { video: {}, ghiChu: [] }, lich, homNay: "2027-01-11" });
  assert.match(mdRong, /Mẫu còn nhỏ/);
  assert.match(mdRong, /Số liệu theo ngày: lỗi giả định/);
  assert.ok(!mdRong.includes("NaN") && !mdRong.includes("undefined"));
});

// --- lấy số liệu: dùng fetch giả để kiểm tham số gửi đi và cách xử lý lỗi ---
const json = (obj, status = 200) => ({ ok: status < 400, status, text: async () => JSON.stringify(obj), json: async () => obj });

test("layDuLieuYoutube: gọi đúng truy vấn, ghép kết quả, và một truy vấn lỗi chỉ thành ghi chú", async () => {
  const goi = [];
  const fetchFn = async (url) => {
    const u = new URL(url);
    if (u.hostname === "youtubeanalytics.googleapis.com") {
      const d = u.searchParams.get("dimensions");
      goi.push({ d, filters: u.searchParams.get("filters"), start: u.searchParams.get("startDate"), end: u.searchParams.get("endDate") });
      if (d === "country") return json({ error: { message: "quá tải giả định" } }, 500);
      if (d === "video") return json({ columnHeaders: [{ name: "video" }, { name: "views" }], rows: [["vid1", 50], ["vid2", 5]] });
      if (d === "creatorContentType") return json({ columnHeaders: [{ name: "creatorContentType" }, { name: "estimatedMinutesWatched" }, { name: "views" }], rows: [["VIDEO_ON_DEMAND", 120, 3], ["SHORTS", 10, 700]] });
      if (d === "elapsedVideoTimeRatio") return json({ columnHeaders: [{ name: "elapsedVideoTimeRatio" }, { name: "audienceWatchRatio" }], rows: [[0.1, 0.9]] });
      return json({ columnHeaders: [], rows: [] });
    }
    if (u.pathname.endsWith("/channels")) return json({ items: [{ id: "UC1", statistics: { subscriberCount: "12", viewCount: "55", videoCount: "2" }, contentDetails: { relatedPlaylists: { uploads: "UU1" } } }] });
    if (u.pathname.endsWith("/playlistItems")) return json({ items: [{ contentDetails: { videoId: "vid1" } }] });
    if (u.pathname.endsWith("/videos")) return json({ items: [{ id: "vid1", snippet: { title: "T", publishedAt: "2026-12-26T10:30:00Z", tags: ["x", "bsq-hp-va-da-day"] }, status: { privacyStatus: "public" } }] });
    throw new Error(`URL không mong đợi: ${url}`);
  };
  const r = await layDuLieuYoutube({ token: "t", tuan, batDau: "2026-12-26", fetchFn });
  assert.equal(r.kenh.dangKy, 12);
  assert.equal(r.videoKenh[0].slug, "hp-va-da-day");
  assert.equal(r.video.length, 2);
  assert.deepEqual(r.quocGia, []);
  assert.match(r.ghiChu.join("|"), /Quốc gia: .*HTTP 500.*quá tải giả định/);
  assert.equal(r.ypp.phutDai365, 120);
  assert.equal(r.ypp.luotShorts90, 700);
  // đường giữ chân chỉ vẽ cho video đủ 10 lượt xem (vid1: 50 lượt), không vẽ cho vid2 (5 lượt)
  assert.deepEqual(Object.keys(r.giuChan), ["vid1"]);
  assert.equal(goi.find((g) => g.d === "elapsedVideoTimeRatio").filters, "video==vid1");
  assert.equal(goi.find((g) => g.d === "insightTrafficSourceDetail").filters, "insightTrafficSourceType==YT_SEARCH");
  // khoảng ngày: cả tuần trước lẫn tuần này cho số liệu theo ngày; số liệu từ đầu bắt đầu từ batDau
  assert.deepEqual(goi.find((g) => g.d === "day"), { d: "day", filters: null, start: "2026-12-26", end: "2027-01-10" });
});

test("layFacebookVideo: ghép video bằng phần đầu mô tả, thử tên chỉ số dự phòng, thiếu quyền thì ghi chú", async () => {
  const env = { FB_PAGE_ID: "P", FB_PAGE_ACCESS_TOKEN: "tok" };
  const lichFb = [M("V001", "a1", "shorts"), M("V002", "a2", "shorts")];
  const moTaFb = `${chuDauMoTa(lichFb[0])} Bài đầy đủ ở phần bình luận.`;
  const dung = (traVeChoTongPhat) => async (url) => {
    const u = new URL(url);
    const p = u.pathname;
    if (p.endsWith("/video_reels")) return json({ data: [{ id: "R1", created_time: "2027-01-02T10:00:00+0000", description: moTaFb, published: true, length: 40 }, { id: "R2", created_time: "2027-01-03T10:00:00+0000", description: "Reel khác không có trong lịch", published: true }] });
    if (p.endsWith("/videos")) return json({ data: [] });
    if (p.endsWith("/R1/video_insights")) {
      const m = u.searchParams.get("metric");
      if (!m) return json({ data: [{ name: "post_video_avg_time_watched" }, { name: "post_video_total_view_time" }] });
      if (m === "fb_reels_total_plays") return traVeChoTongPhat ?? json({ data: [{ values: [{ value: 4100 }] }] });
      if (m === "fb_reels_replay_count") return json({ data: [{ values: [{ value: 700 }] }] });
      if (m === "post_media_view") return json({ error: { code: 100, message: "invalid metric" } });
      if (m === "blue_reels_play_count") return json({ data: [{ values: [{ value: 3400 }] }] });
      if (m === "post_video_avg_time_watched") return json({ data: [{ values: [{ value: 8500 }] }] });
      if (m === "post_video_view_time") return json({ data: [{ values: [{ value: 36_000_000 }] }] });
      return json({ error: { code: 100, message: "invalid metric" } });
    }
    if (p.endsWith("/R1")) return json({ reactions: { summary: { total_count: 25 } }, comments: { summary: { total_count: 4 } } });
    throw new Error(`URL không mong đợi: ${url}`);
  };
  const r = await layFacebookVideo(lichFb, { env, fetchFn: dung() });
  assert.deepEqual(Object.keys(r.video), ["a1"]); // R2 không khớp video nào
  assert.deepEqual(r.video.a1, { fbId: "R1", ngay: "2027-01-02", loai: "Reel", doDai: 40, luotXem: 3400, tongPhat: 4100, phatLai: 700, thoiGianTB: 8500, tongThoiGian: 36_000_000, phanUng: 25, binhLuan: 4 });
  assert.equal(r.chiSoDung.luotXem, "blue_reels_play_count"); // tên đầu tiên bị từ chối, dùng tên dự phòng

  // Cột nào Facebook từ chối mọi tên dự phòng thì ghi chú nêu luôn các chỉ số Facebook đang trả để chọn tên đúng.
  const tenMoi = await layFacebookVideo(lichFb, { env, fetchFn: dung(json({ error: { code: 100, message: "invalid metric" } })) });
  assert.match(tenMoi.ghiChu.join("|"), /Thiếu cột "Tổng lượt phát.*Facebook đang trả cho video các chỉ số: post_video_avg_time_watched, post_video_total_view_time/);

  const thieuQuyen = await layFacebookVideo(lichFb, { env, fetchFn: dung(json({ error: { code: 10, message: "permission" } })) });
  assert.match(thieuQuyen.ghiChu.join("|"), /Thiếu cột "Tổng lượt phát.*": token chưa có quyền read_insights/);
  assert.equal(thieuQuyen.video.a1.tongPhat, undefined);

  const khongSecret = await layFacebookVideo(lichFb, { env: {}, fetchFn: dung() });
  assert.deepEqual(khongSecret.video, {});
  assert.match(khongSecret.ghiChu[0], /Chưa có secret FB_PAGE_ID/);
});

test("chuDauMoTa: phần đầu mô tả của mọi video trong bảng lịch là duy nhất (nếu trùng sẽ ghép nhầm video Facebook)", () => {
  const ds = tinhLich(docLich());
  const khoa = ds.map(chuDauMoTa);
  assert.equal(new Set(khoa).size, khoa.length);
  assert.ok(khoa.every((k) => k.length >= 40), "phần đầu mô tả quá ngắn để nhận diện");
});
