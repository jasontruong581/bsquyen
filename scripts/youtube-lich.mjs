// Logic thuần cho lịch đăng YouTube (không gọi mạng, không đọc đĩa trừ docLich): tính ngày, kiểm quy tắc, dựng tiêu đề/mô tả/thẻ.
// Bảng nguồn: youtube/lich-dang.json. Quy tắc ngày: xem plans/261222-1700-dang-youtube/plan.md.
import { readFileSync } from "node:fs";

export const GIO_MAC_DINH = "17:30";
export const TIEU_DE_TOI_DA = 100; // giới hạn của YouTube (ký tự)
export const TIEU_DE_NEN = 70; // tiêu đề dài hơn bị cắt trên điện thoại; quy tắc của kênh
export const MO_TA_TOI_DA = 5000; // giới hạn của YouTube (byte UTF-8)
export const MO_TA_KY_TU_TOI_DA = 3000; // quy tắc của kênh: mô tả ngắn gọn
export const BIA_SO_DONG_TOI_DA = 3;
export const BIA_DONG_TOI_DA = 20; // ký tự mỗi dòng chữ trên ảnh bìa
export const THE_TOI_DA = 480; // ký tự (giới hạn của YouTube là 500, chừa lề)
export const SHORTS_TOI_DA_GIAY = 180;
export const MIEN_TRU = "Thông tin mang tính tham khảo, không thay thế tư vấn của bác sĩ.";
const THE_CO_BAN = ["Hiểu Đúng Y Khoa", "sức khỏe", "y khoa"];

const reNgay = /^\d{4}-\d{2}-\d{2}$/;
const reGio = /^([01]\d|2[0-3]):[0-5]\d$/;
const ngayHopLe = (s) => reNgay.test(s) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;

export const nhanDien = (slug) => `bsq-${slug}`;

export function congNgay(ngay, n) {
  const d = new Date(`${ngay}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// Ngày theo giờ Việt Nam (UTC+7) của một thời điểm.
export const homNayVN = (now = new Date()) => new Date(now.getTime() + 7 * 36e5).toISOString().slice(0, 10);

// "2027-01-10" + "17:30" (giờ VN) -> ISO UTC.
export const thoiDiemCongKhai = (ngay, gio) => new Date(`${ngay}T${gio}:00+07:00`).toISOString();

// ngay_yt(k) = max(ngay_fb(k), ngay_yt(k-1) + 1 ngày), xếp theo ngày Facebook rồi theo id.
// Mục có sẵn `ngay_yt` thì dùng nguyên giá trị đó (ghi đè tay khi lịch lỡ nhịp).
export function tinhLich(cfg) {
  const ds = [...cfg.video].sort((a, b) => a.ngay_fb.localeCompare(b.ngay_fb) || a.id.localeCompare(b.id));
  let truoc = congNgay(cfg.bat_dau, -1);
  return ds.map((m) => {
    const tuTinh = m.ngay_fb > congNgay(truoc, 1) ? m.ngay_fb : congNgay(truoc, 1);
    const ngay = m.ngay_yt ?? tuTinh;
    truoc = ngay;
    return { ...m, ngay_yt: ngay };
  });
}

// Mã theo dõi gắn vào link về website: Umami tự ghi utm_source/utm_campaign nên biết khách đến từ video nào.
// Không chứa dữ liệu cá nhân, và thẻ canonical của trang bài không có query nên Google không coi là trang trùng.
export const maTheoDoi = (m) => `?utm_source=youtube&utm_medium=video&utm_campaign=${m.slug}`;

export function dungMoTa(m, siteUrl) {
  const phan = [m.mo_ta.trim()];
  if (m.chuong?.length) phan.push(m.chuong.map(([moc, ten]) => `${moc} ${ten}`).join("\n"));
  const utm = maTheoDoi(m);
  phan.push(m.bai ? `Đọc bài đầy đủ trên website: ${siteUrl}/kien-thuc/${m.bai}/${utm}` : `Kiến thức y khoa dễ hiểu: ${siteUrl}/kien-thuc/${utm}`);
  phan.push(MIEN_TRU);
  if (m.ghi_cong) phan.push(m.ghi_cong.trim());
  phan.push(m.loai === "shorts" ? "#Shorts #HieuDungYKhoa" : "#HieuDungYKhoa");
  return phan.join("\n\n");
}

// So tiêu đề, mô tả, thẻ đang có trên YouTube (snippet của videos.list) với bảng lịch; trả về tên các trường khác nhau.
const gonMd = (s) => String(s ?? "").replace(/\r\n/g, "\n").trim();
export function khacBiet(snippet, m, siteUrl) {
  const kq = [];
  if (gonMd(snippet.title) !== gonMd(m.tieu_de)) kq.push("tieu_de");
  if (gonMd(snippet.description) !== gonMd(dungMoTa(m, siteUrl))) kq.push("mo_ta");
  // YouTube trả thẻ theo thứ tự chữ cái chứ không theo thứ tự đã gửi, nên so sánh theo tập hợp.
  const the = new Set(dungThe(m));
  const co = new Set(snippet.tags ?? []);
  if (the.size !== co.size || [...the].some((t) => !co.has(t))) kq.push("the");
  return kq;
}

export function dungThe(m) {
  const daThay = new Set();
  return [...THE_CO_BAN, ...(m.the ?? []), nhanDien(m.slug)].filter((t) => {
    const k = t.toLowerCase();
    if (daThay.has(k)) return false;
    daThay.add(k);
    return true;
  });
}

// YouTube tính thẻ có khoảng trắng kèm dấu ngoặc kép và phân cách bằng dấu phẩy.
export const doDaiThe = (the) => the.reduce((s, t) => s + t.length + (/\s/.test(t) ? 2 : 0), 0) + Math.max(0, the.length - 1);

const mocGiay = (s) => {
  const [p, g] = s.split(":").map(Number);
  return p * 60 + g;
};

export function kiemTraMuc(m, siteUrl = "https://example.invalid") {
  const loi = [];
  if (!/^V\d{3}$/.test(m.id ?? "")) loi.push(`id "${m.id}" phải dạng V001`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(m.slug ?? "")) loi.push(`slug "${m.slug}" không hợp lệ`);
  if (!ngayHopLe(m.ngay_fb ?? "")) loi.push(`ngay_fb "${m.ngay_fb}" phải dạng YYYY-MM-DD hợp lệ`);
  if (m.ngay_yt !== undefined && !ngayHopLe(m.ngay_yt)) loi.push(`ngay_yt "${m.ngay_yt}" không hợp lệ`);
  if (!["shorts", "dai"].includes(m.loai)) loi.push(`loai "${m.loai}" phải là shorts hoặc dai`);
  if (typeof m.duoc_chay !== "boolean") loi.push("duoc_chay phải là true hoặc false");
  if (!m.tieu_de?.trim()) loi.push("thiếu tieu_de");
  else {
    const n = [...m.tieu_de].length;
    if (n > TIEU_DE_TOI_DA) loi.push(`tieu_de dài ${n} ký tự (tối đa ${TIEU_DE_TOI_DA})`);
    else if (n > TIEU_DE_NEN) loi.push(`tieu_de dài ${n} ký tự: dài hơn ${TIEU_DE_NEN} thì bị cắt trên điện thoại`);
    if (/[<>]/.test(m.tieu_de)) loi.push("tieu_de không được có < hoặc >");
  }
  const bia = m.bia;
  if (!Array.isArray(bia) || bia.length < 1 || bia.length > BIA_SO_DONG_TOI_DA || bia.some((d) => typeof d !== "string" || !d.trim() || [...d].length > BIA_DONG_TOI_DA)) {
    loi.push(`bia (chữ trên ảnh bìa) phải là 1–${BIA_SO_DONG_TOI_DA} dòng, mỗi dòng 1–${BIA_DONG_TOI_DA} ký tự`);
  }
  if (m.bia_khung !== undefined && !(Number.isInteger(m.bia_khung) && m.bia_khung >= 1 && m.bia_khung <= 8)) loi.push("bia_khung phải là số nguyên từ 1 đến 8");
  if (!m.mo_ta?.trim()) loi.push("thiếu mo_ta");
  else {
    const mota = dungMoTa(m, siteUrl);
    const byte = Buffer.byteLength(mota, "utf8");
    const kyTu = [...mota].length;
    if (kyTu >= MO_TA_KY_TU_TOI_DA) loi.push(`mô tả dài ${kyTu} ký tự (phải dưới ${MO_TA_KY_TU_TOI_DA})`);
    if (byte > MO_TA_TOI_DA) loi.push(`mô tả dài ${byte} byte (tối đa ${MO_TA_TOI_DA})`);
    if (/[<>]/.test(mota)) loi.push("mô tả không được có < hoặc >");
  }
  if (!Array.isArray(m.the ?? [])) loi.push("the phải là mảng");
  else if (doDaiThe(dungThe(m)) > THE_TOI_DA) loi.push(`thẻ quá dài (${doDaiThe(dungThe(m))} > ${THE_TOI_DA})`);
  if (m.chuong !== undefined) {
    const c = m.chuong;
    if (!Array.isArray(c) || c.length < 3) loi.push("chuong cần ít nhất 3 mốc");
    else if (c[0][0] !== "00:00") loi.push('mốc chương đầu tiên phải là "00:00"');
    else if (c.some(([g], i) => !/^\d{1,2}:\d{2}$/.test(g) || (i > 0 && mocGiay(g) - mocGiay(c[i - 1][0]) < 10))) loi.push("mốc chương phải tăng dần, cách nhau ít nhất 10 giây");
  }
  return loi;
}

export function kiemTraLich(cfg, siteUrl) {
  const loi = [];
  if (!ngayHopLe(cfg.bat_dau ?? "")) loi.push(`bat_dau "${cfg.bat_dau}" không hợp lệ`);
  if (!reGio.test(cfg.gio ?? "")) loi.push(`gio "${cfg.gio}" phải dạng HH:MM`);
  if (!Array.isArray(cfg.video) || !cfg.video.length) return [...loi, "thiếu mảng video"];
  const id = new Set();
  const slug = new Set();
  for (const m of cfg.video) {
    if (id.has(m.id)) loi.push(`${m.id}: trùng id`);
    if (slug.has(m.slug)) loi.push(`${m.id}: trùng slug ${m.slug}`);
    id.add(m.id);
    slug.add(m.slug);
    for (const e of kiemTraMuc(m, siteUrl)) loi.push(`${m.id}: ${e}`);
  }
  return loi;
}

export function docLich(duongDan = "youtube/lich-dang.json") {
  return JSON.parse(readFileSync(duongDan, "utf8"));
}

// Chọn video cần upload: đã duyệt, chưa có trên kênh, ngày YouTube đã tới (hoặc quá hạn), sớm nhất trước.
export function chonCanUpload(lich, daCo, { denNgay, toiDa = 1, slug } = {}) {
  const dk = (m) => m.duoc_chay && !daCo.has(m.slug) && (slug ? m.slug === slug : m.ngay_yt <= denNgay);
  return lich.filter(dk).sort((a, b) => a.ngay_yt.localeCompare(b.ngay_yt) || a.id.localeCompare(b.id)).slice(0, toiDa);
}

// Hết lượt upload 24 giờ: chỉ là sự cố khi video này đã tới hạn (ngày YouTube là hôm nay hoặc đã qua);
// video đăng sẵn cho ngày sau thì để lần chạy sau, không báo lỗi.
export const hetLuotLaLoi = (m, homNay) => m.ngay_yt <= homNay;

// Thiếu tệp trên Release (video dài chưa có bản YouTube): đăng sẵn 17 ngày nên còn nhiều thời gian chờ máy render.
// Chỉ coi là sự cố khi ngày YouTube chỉ còn tối đa 3 ngày nữa (hoặc đã qua).
export const thieuTaiSanLaLoi = (m, homNay) => m.ngay_yt <= congNgay(homNay, 3);

// Giờ công khai: giờ cố định của ngày YouTube; quá hạn thì công khai sau 10 phút nữa (YouTube cần thời gian xử lý).
export function gioCongKhai(m, gio, now = new Date()) {
  const dich = new Date(thoiDiemCongKhai(m.ngay_yt, gio));
  const somNhat = new Date(now.getTime() + 10 * 60 * 1000);
  return (dich > somNhat ? dich : somNhat).toISOString();
}

// Khớp khuôn hình và độ dài thật với `loai` đã khai: Shorts là dọc và không quá 180 giây, video dài là ngang.
export function kiemTraVideo({ width, height, duration }, loai) {
  const loi = [];
  if (!(width > 0 && height > 0 && duration > 0)) return ["ffprobe không đọc được kích thước hoặc độ dài"];
  if (loai === "shorts") {
    if (height <= width) loi.push(`Shorts phải là khung dọc, tệp là ${width}x${height}`);
    if (duration > SHORTS_TOI_DA_GIAY + 0.5) loi.push(`Shorts dài ${duration.toFixed(1)} giây (tối đa ${SHORTS_TOI_DA_GIAY})`);
  } else if (width <= height) loi.push(`video dài phải là khung ngang, tệp là ${width}x${height}`);
  return loi;
}
