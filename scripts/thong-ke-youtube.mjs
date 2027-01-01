// Lấy số liệu kênh YouTube cho báo cáo tuần (bao-cao-kenh.mjs): YouTube Analytics API (giữ chân, nguồn truy cập, khán giả,
// đăng ký mới) và Data API (danh sách video, số liệu cả kênh). Token cần youtube.readonly và yt-analytics.readonly.
// Phần nào không lấy được thì ghi vào `ghiChu` và đi tiếp: báo cáo luôn được tạo.
import { congNgay } from "./youtube-lich.mjs";

const ANALYTICS = "https://youtubeanalytics.googleapis.com/v2/reports";
const DATA = "https://www.googleapis.com/youtube/v3";
export const CHI_SO_VIDEO = "views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained";
export const CHI_SO_NGAY = "views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained,subscribersLost,likes,comments,shares";
// Số lượt xem tối thiểu để một video được tính vào nhóm "tốt nhất / kém nhất" và vẽ đường giữ chân.
export const XEM_TOI_THIEU = 10;

// Báo cáo Analytics trả { columnHeaders: [{name}], rows: [[...]] }: đổi thành mảng đối tượng.
export function bangTuBaoCao(j) {
  const cot = (j.columnHeaders ?? []).map((c) => c.name);
  return (j.rows ?? []).map((hang) => Object.fromEntries(cot.map((c, i) => [c, hang[i]])));
}

async function docJson(res, ten) {
  const text = await res.text();
  let j;
  try {
    j = JSON.parse(text);
  } catch {
    throw new Error(`${ten}: phản hồi không phải JSON (HTTP ${res.status})`);
  }
  if (!res.ok) throw new Error(`${ten}: HTTP ${res.status} ${j.error?.message ?? ""}`.trim());
  return j;
}

export async function truyVan(token, tham, fetchFn = fetch) {
  const q = new URLSearchParams({ ids: "channel==MINE", ...tham });
  const res = await fetchFn(`${ANALYTICS}?${q}`, { headers: { authorization: `Bearer ${token}` } });
  return bangTuBaoCao(await docJson(res, `Analytics ${tham.dimensions ?? "tổng"}`));
}

async function goiData(token, duongDan, fetchFn) {
  const res = await fetchFn(`${DATA}/${duongDan}`, { headers: { authorization: `Bearer ${token}` } });
  return docJson(res, `Data API ${duongDan.split("?")[0]}`);
}

// Mọi video của kênh (kể cả riêng tư/hẹn giờ) kèm slug (thẻ bsq-<slug>), ngày công khai và trạng thái.
export async function layVideoKenh(token, fetchFn = fetch) {
  const k = await goiData(token, "channels?part=statistics,contentDetails&mine=true", fetchFn);
  const kenh = k.items?.[0];
  if (!kenh) throw new Error("Token không đọc được kênh nào.");
  const ids = [];
  let trang = "";
  do {
    const j = await goiData(token, `playlistItems?part=contentDetails&maxResults=50&playlistId=${kenh.contentDetails.relatedPlaylists.uploads}${trang ? `&pageToken=${trang}` : ""}`, fetchFn);
    ids.push(...j.items.map((i) => i.contentDetails.videoId));
    trang = j.nextPageToken ?? "";
  } while (trang);
  const video = [];
  for (let i = 0; i < ids.length; i += 50) {
    const j = await goiData(token, `videos?part=snippet,status&id=${ids.slice(i, i + 50).join(",")}`, fetchFn);
    for (const v of j.items ?? []) {
      video.push({
        id: v.id,
        slug: (v.snippet.tags ?? []).find((t) => t.startsWith("bsq-"))?.slice(4) ?? null,
        tieu_de: v.snippet.title,
        congKhaiLuc: v.snippet.publishedAt,
        riengTu: v.status.privacyStatus,
      });
    }
  }
  const s = kenh.statistics ?? {};
  return { kenh: { dangKy: Number(s.subscriberCount ?? 0), luotXem: Number(s.viewCount ?? 0), soVideo: Number(s.videoCount ?? 0), idKenh: kenh.id }, video };
}

const so = (v) => Number(v ?? 0);

/**
 * Lấy toàn bộ số liệu. tuan = { tu, den } (YYYY-MM-DD, cả hai ngày đều tính); batDau = ngày video đầu tiên lên kênh.
 * Số liệu Analytics trễ 1–2 ngày: `den` nên là ngày hôm kia trở về trước.
 */
export async function layDuLieuYoutube({ token, tuan, batDau, fetchFn = fetch }) {
  const ghiChu = [];
  const thu = async (ten, fn, macDinh) => {
    try {
      return await fn();
    } catch (e) {
      ghiChu.push(`${ten}: ${e.message}`);
      return macDinh;
    }
  };
  const tuTruoc = congNgay(tuan.tu, -7);
  const denTruoc = congNgay(tuan.tu, -1);
  const tuDauKy = batDau < tuTruoc ? batDau : tuTruoc;
  const tv = (tham) => truyVan(token, tham, fetchFn);
  const mocCong = (tu) => (tu < batDau ? batDau : tu);

  const kenhVideo = await thu("Danh sách video của kênh", () => layVideoKenh(token, fetchFn), { kenh: { dangKy: 0, luotXem: 0, soVideo: 0 }, video: [] });

  const ngay = await thu("Số liệu theo ngày", () => tv({ startDate: tuDauKy, endDate: tuan.den, metrics: CHI_SO_NGAY, dimensions: "day", sort: "day" }), []);
  const video = await thu("Số liệu từng video (từ đầu)", () => tv({ startDate: batDau, endDate: tuan.den, metrics: CHI_SO_VIDEO, dimensions: "video", sort: "-views", maxResults: "200" }), []);
  const videoTuan = await thu("Số liệu từng video (tuần này)", () => tv({ startDate: mocCong(tuan.tu), endDate: tuan.den, metrics: "views,estimatedMinutesWatched", dimensions: "video", sort: "-views", maxResults: "200" }), []);
  const loaiNoiDung = await thu("Shorts so với video dài", () => tv({ startDate: batDau, endDate: tuan.den, metrics: "views,estimatedMinutesWatched,averageViewPercentage,subscribersGained", dimensions: "creatorContentType" }), []);
  const nguon = await thu("Nguồn truy cập", () => tv({ startDate: batDau, endDate: tuan.den, metrics: "views,estimatedMinutesWatched", dimensions: "insightTrafficSourceType", sort: "-views" }), []);
  const tuKhoa = await thu("Từ khoá tìm kiếm", () => tv({ startDate: batDau, endDate: tuan.den, metrics: "views", dimensions: "insightTrafficSourceDetail", filters: "insightTrafficSourceType==YT_SEARCH", sort: "-views", maxResults: "10" }), []);
  const tuoiGioi = await thu("Tuổi và giới tính", () => tv({ startDate: batDau, endDate: tuan.den, metrics: "viewerPercentage", dimensions: "ageGroup,gender" }), []);
  const quocGia = await thu("Quốc gia", () => tv({ startDate: batDau, endDate: tuan.den, metrics: "views", dimensions: "country", sort: "-views", maxResults: "8" }), []);
  const thietBi = await thu("Thiết bị", () => tv({ startDate: batDau, endDate: tuan.den, metrics: "views", dimensions: "deviceType", sort: "-views" }), []);

  // Điều kiện kiếm tiền: giờ xem video dài 365 ngày và lượt xem Shorts 90 ngày (chỉ tính video công khai, Shorts không tính giờ xem).
  const dai365 = await thu("Giờ xem video dài 365 ngày", () => tv({ startDate: mocCong(congNgay(tuan.den, -364)), endDate: tuan.den, metrics: "estimatedMinutesWatched", dimensions: "creatorContentType" }), []);
  const shorts90 = await thu("Lượt xem Shorts 90 ngày", () => tv({ startDate: mocCong(congNgay(tuan.den, -89)), endDate: tuan.den, metrics: "views", dimensions: "creatorContentType" }), []);
  const theoLoai = (hang, ten) => hang.find((h) => String(h.creatorContentType).toUpperCase() === ten);

  // Đường giữ chân của 3 video xem nhiều nhất và 3 video xem ít nhất (trong số video đủ XEM_TOI_THIEU lượt xem).
  const du = video.filter((v) => so(v.views) >= XEM_TOI_THIEU);
  const chon = [...du.slice(0, 3), ...du.slice(3).slice(-3)];
  const giuChan = {};
  for (const v of chon) {
    giuChan[v.video] = await thu(`Đường giữ chân ${v.video}`, () => tv({ startDate: batDau, endDate: tuan.den, metrics: "audienceWatchRatio,relativeRetentionPerformance", dimensions: "elapsedVideoTimeRatio", filters: `video==${v.video}` }), []);
  }

  return {
    tuan,
    batDau,
    kenh: kenhVideo.kenh,
    videoKenh: kenhVideo.video,
    ngay,
    video,
    videoTuan,
    loaiNoiDung,
    nguon,
    tuKhoa,
    tuoiGioi,
    quocGia,
    thietBi,
    giuChan,
    ypp: { phutDai365: so(theoLoai(dai365, "VIDEO_ON_DEMAND")?.estimatedMinutesWatched), luotShorts90: so(theoLoai(shorts90, "SHORTS")?.views) },
    ghiChu,
  };
}
