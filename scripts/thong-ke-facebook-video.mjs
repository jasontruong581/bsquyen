// Lấy số liệu từng Reel/video trên Facebook Page để đặt cạnh số liệu YouTube cùng một video (bao-cao-kenh.mjs).
// Ghép video với bảng lịch YouTube bằng phần đầu caption (cùng cách binh-luan-reel.mjs ghép Reel với post.json).
// Thiếu secret hoặc quyền thì trả `ghiChu` rõ lý do, không làm hỏng báo cáo.
import { khopReel } from "./reel-logic.mjs";

const TOI_DA_TRANG = 8;
const DO_DAI_KHOP = 80; // ký tự đầu của mô tả dùng để nhận diện video

// Meta đổi tên chỉ số khá thường xuyên (đã thay toàn bộ "impressions" bằng "views" từ 15/11/2025): thử lần lượt các tên,
// lấy tên đầu tiên Facebook còn nhận. Tên nào không có tên nào nhận thì cột để trống và báo trong ghi chú.
// Đo ngày 23/12/2026: Facebook trả cho video các chỉ số post_video_avg_time_watched, post_video_view_time, blue_reels_play_count,
// fb_reels_total_plays, fb_reels_replay_count, post_video_retention_graph, post_video_social_actions...; KHÔNG có chỉ số tiếp cận
// (người xem duy nhất) ở cấp từng Reel, nên báo cáo không có cột đó.
export const CHI_SO_FB = [
  { ten: "luotXem", nhan: "Lượt xem", ungVien: ["post_media_view", "blue_reels_play_count", "post_video_views"] },
  { ten: "tongPhat", nhan: "Tổng lượt phát (kể cả phát lại)", ungVien: ["fb_reels_total_plays"] },
  { ten: "phatLai", nhan: "Lượt phát lại", ungVien: ["fb_reels_replay_count"] },
  { ten: "thoiGianTB", nhan: "Thời gian xem TB", ungVien: ["post_video_avg_time_watched", "blue_reels_avg_watch_time"] },
  { ten: "tongThoiGian", nhan: "Tổng thời gian xem", ungVien: ["post_video_view_time"] },
];
const laLoiQuyen = (ma) => ma === 10 || ma === 190 || (ma >= 200 && ma < 300);

const gon = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
// Phần đầu mô tả của một mục trong bảng lịch YouTube, dùng làm khoá ghép với mô tả trên Facebook.
export const chuDauMoTa = (m) => gon(m.mo_ta).slice(0, DO_DAI_KHOP);

// Giá trị của một chỉ số: số, hoặc đối tượng (cộng các giá trị con).
function giaTri(v) {
  if (typeof v === "number") return v;
  if (v && typeof v === "object") return Object.values(v).reduce((s, x) => s + (Number(x) || 0), 0);
  return null;
}

export async function layFacebookVideo(lich, { env = process.env, fetchFn = fetch } = {}) {
  const { FB_PAGE_ID: pageId, FB_PAGE_ACCESS_TOKEN: token } = env;
  if (!pageId || !token) return { video: {}, ghiChu: ["Chưa có secret FB_PAGE_ID / FB_PAGE_ACCESS_TOKEN: bỏ qua phần Facebook."] };
  const api = `https://graph.facebook.com/${env.FB_API_VERSION || "v26.0"}`;
  const ghiChu = [];

  async function goi(duongDan, tham = {}) {
    const q = new URLSearchParams({ ...tham, access_token: token });
    const res = await fetchFn(`${api}/${duongDan}?${q}`);
    const text = await res.text();
    let j;
    try {
      j = JSON.parse(text);
    } catch {
      throw new Error(`phản hồi không phải JSON (HTTP ${res.status})`);
    }
    return j;
  }
  const loiMa = (j) => (j.error ? Number(j.error.code) : null);

  // Reel và video thường (> 90 giây) nằm ở hai danh sách khác nhau.
  const moi = new Map();
  for (const canh of ["video_reels", "videos"]) {
    let url = null;
    for (let trang = 0; trang < TOI_DA_TRANG; trang++) {
      const j = url
        ? await (await fetchFn(url)).json()
        : await goi(`${pageId}/${canh}`, { fields: "id,created_time,description,published,length", limit: "50" });
      if (j.error) {
        ghiChu.push(`Danh sách ${canh}: ${j.error.message}`);
        break;
      }
      for (const v of j.data ?? []) if (v.published !== false) moi.set(v.id, { ...v, canh });
      url = j.paging?.next ?? null;
      if (!url) break;
    }
  }

  const posts = lich.map((m) => ({ slug: m.slug, chu: chuDauMoTa(m) }));
  const video = {};
  const trangThai = CHI_SO_FB.map((c) => ({ ...c, chon: null, boQua: new Set(), thieuQuyen: false }));
  for (const v of moi.values()) {
    const p = khopReel(v.description, posts);
    if (!p || video[p.slug]) continue;
    const ra = { fbId: v.id, ngay: v.created_time?.slice(0, 10), loai: v.canh === "video_reels" ? "Reel" : "Video", doDai: v.length ?? null };
    for (const c of trangThai) {
      if (c.thieuQuyen) continue;
      for (const ten of c.ungVien.filter((t) => !c.boQua.has(t))) {
        const j = await goi(`${v.id}/video_insights`, { metric: ten });
        if (j.error) {
          const ma = loiMa(j);
          if (laLoiQuyen(ma)) {
            c.thieuQuyen = true;
            break;
          }
          if (ma === 100) c.boQua.add(ten); // tên chỉ số không còn hợp lệ: lần sau không thử lại
          continue;
        }
        const g = giaTri(j.data?.[0]?.values?.[0]?.value);
        if (g !== null) {
          c.chon = ten;
          ra[c.ten] = g;
          break;
        }
      }
    }
    // Phản ứng và bình luận: số công khai của chính video.
    const t = await goi(v.id, { fields: "reactions.summary(total_count).limit(0),comments.summary(total_count).limit(0)" });
    if (!t.error) {
      ra.phanUng = t.reactions?.summary?.total_count ?? null;
      ra.binhLuan = t.comments?.summary?.total_count ?? null;
    }
    video[p.slug] = ra;
  }

  // Khi có cột thiếu vì tên chỉ số không còn hợp lệ, hỏi Facebook xem video này đang trả những chỉ số nào để chọn tên đúng.
  const idMau = Object.values(video)[0]?.fbId;
  let dangTra = "";
  if (idMau && trangThai.some((c) => !c.chon && !c.thieuQuyen)) {
    const j = await goi(`${idMau}/video_insights`);
    const ten = (j.data ?? []).map((x) => x.name).filter(Boolean);
    dangTra = ten.length ? ` Facebook đang trả cho video các chỉ số: ${ten.join(", ")}.` : "";
  }
  for (const c of trangThai) {
    if (c.thieuQuyen) ghiChu.push(`Thiếu cột "${c.nhan}": token chưa có quyền read_insights (chạy lại scripts/lay-token-facebook.mjs với quyền này).`);
    else if (!c.chon && Object.keys(video).length) ghiChu.push(`Thiếu cột "${c.nhan}": Facebook không nhận các tên chỉ số ${c.ungVien.join(", ")}. Meta có thể đã đổi tên: cập nhật CHI_SO_FB trong scripts/thong-ke-facebook-video.mjs.${dangTra}`);
  }
  if (!Object.keys(video).length) ghiChu.push(`Không ghép được Reel/video Facebook nào với bảng lịch (quét ${moi.size} video công khai trên Page).`);
  return { video, ghiChu, chiSoDung: Object.fromEntries(trangThai.map((c) => [c.ten, c.chon])) };
}
