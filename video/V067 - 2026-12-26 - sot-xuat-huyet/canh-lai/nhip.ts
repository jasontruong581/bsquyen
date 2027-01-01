/* Nhịp hình của V067 bản 2: mỗi cảnh lời đọc (c0-1 … c7-3, giữ nguyên mốc giọng) được chia thành nhiều khung ảnh ngắn, mỗi khung một ảnh khớp ý đang nói.
   Chỉ có dữ liệu thuần (không React) để một script kiểm đếm được số khung, độ dài từng khung và thời lượng dùng mỗi ảnh. Mốc cắt tính theo chữ (W) lùi 0,15 giây
   để hình đổi ngay trước khi chữ đầu của ý mới được đọc. Khung đầu của cảnh luôn bắt đầu ở mốc cắt cảnh C(id), khung cuối chạy tới CE(id). */
import {C, CE, W} from './moc';

/** Tên tệp ảnh (trong public/sot-xuat-huyet/anh/) */
export const IMG = {
  muoi: '01-muoi-vang-tren-da.png',
  muoiHut: '02-muoi-hut-mau.png',
  langQuang: '03-lang-quang-trong-nuoc.png',
  chumVai: '04-chum-vai-nuoc-dong.png',
  virus: '05-virus-dengue.png',
  nguoiSot: '06-nguoi-sot-nam-man.png',
  machBt: '07-mach-mau-binh-thuong.png',
  roRi: '08-ro-ri-huyet-tuong.png',
  anBung: '09-tay-an-bung.png',
  chamXH: '10-cham-xuat-huyet-canh-tay.png',
  oresol: '11-ly-nuoc-oresol-vi-thuoc.png',
  truyenDich: '12-bo-truyen-dich.png',
  doHA: '13-do-huyet-ap.png',
  hanhLang: '14-hanh-lang-benh-vien-dem.png',
  sanNha: '15-san-nha-chau-cay-lop-xe.png',
  doNuoc: '16-tay-do-nuoc-dia-chau.png',
  giuongMan: '17-giuong-man-chong-muoi.png',
  vacXin: '18-vac-xin-ong-tiem.png',
  pho: '19-pho-sai-gon-chieu-mat.png',
  banTayThuoc: '20-ban-tay-hai-vien-thuoc.png',
  sach: '21-sach-mo-kinh-doc.png',
  phongSang: '22-phong-ngu-buoi-sang.png',
  ongMau: '23-ong-mau-xet-nghiem.png',
  tayNguoiNha: '24-tay-nguoi-nha-nam-tay-benh-nhan.png',
  lopXe: '25-lop-xe-chen-nuoc-bac-thang.png',
  nongNong: '26-nong-nong-mat-nuoc.png',
  khangThe: '27-khang-the-quanh-virus.png',
  dayGiuong: '28-day-giuong-benh-vien.png',
  diaCau: '29-qua-dia-cau-cham-sang.png',
  maiNha: '30-mai-nha-thanh-pho-nhin-tu-tren.png',
  binhMinh: '31-binh-minh-giuong-benh-vien-trong.png',
  ongNghe: '32-ong-nghe-ban-go.png',
  nhietKe: '33-nhiet-ke-khan-uot.png',
  omDau: '34-nguoi-om-dau-nhin-tu-sau.png',
  bopTay: '35-tay-bop-khuyu-tay-dau-nhuc.png',
  chao: '36-bat-chao-chua-an.png',
  dongHoHA: '37-dong-ho-huyet-ap-kim-tut.png',
  dongHoCat: '38-dong-ho-cat.png',
  batMach: '39-tay-bac-si-bat-mach.png',
  remNang: '40-cua-so-rem-mong-nang-som.png',
  phongKhach: '41-phong-khach-giay-the-thao.png',
  gan: '42-gan-trong-than-nguoi-trong-suot.png',
  chauNhua: '43-chau-nhua-canh-giuong.png',
  giayAn: '44-giay-an-ban-chai-chong-may-hong.png',
  cuaTam: '45-cua-phong-tam-do-den.png',
  tayLanh: '46-ban-tay-tai-lanh.png',
  cocTrong: '47-coc-nhua-trong.png',
  giuongDay: '48-giuong-day-hanh-lang.png',
  anhTrang: '49-cua-so-anh-trang-dem.png',
  dienThoai: '50-dien-thoai-ban-do-trong.png',
  xeCapCuu: '51-xe-cap-cuu-dem.png',
  cuaCapCuu: '52-cua-cap-cuu-binh-minh.png',
  phongAm: '53-phong-khach-am-cung-nguoi-benh-nhe.png',
  quayThuoc: '54-quay-thuoc-tui-giay.png',
  thuocDo: '55-nhieu-vien-thuoc-do-ra.png',
  haiThuoc: '56-hai-loai-vien-thuoc-nen-toi.png',
  keThuoc: '57-ke-thuoc-hop-trang.png',
  hopThuoc: '58-hop-thuoc-cam-cum-tren-tay.png',
  rotNuoc: '59-rot-nuoc-loc-vao-coc.png',
  nuocCam: '60-ly-nuoc-cam.png',
  giuongCot: '61-giuong-benh-cot-truyen.png',
  manHinh: '62-man-hinh-theo-doi-tim-mach.png',
  bungBau: '63-bung-bau.png',
  tayTreGia: '64-tay-tre-nho-tay-cu-gia.png',
  banDau: '65-ban-dau-giuong-may-do-duong-huyet.png',
  kyVB: '66-tay-ky-van-ban.png',
  tayCuGia: '67-tay-cu-gia-chong-gay.png',
  buongNho: '68-buong-nho-giot-day-truyen.png',
  hlSang: '69-hanh-lang-benh-vien-sang.png',
  luNuoc: '70-lu-nuoc-nap-day-chui-cha.png',
  xoUp: '71-xo-chau-up-san-nang.png',
  xitMuoi: '72-xit-chong-muoi-tay-ao-dai.png',
  luoiCuaSo: '73-lap-luoi-cua-so.png',
  bongCon: '74-bong-con-sat-trung-cho-mui-tiem.png',
  tuVan: '75-tay-bac-si-tu-van.png',
  chiaSe: '76-chia-se-tin-nhan-dien-thoai.png',
} as const;
export type KhoaAnh = keyof typeof IMG;

/** Một khung hình trong cảnh. `tu` = giây cắt vào (khung đầu bỏ trống = đầu cảnh).
 *  Máy: từ độ phóng `s0` tới `s1` quanh điểm (x, y) trên ảnh gốc (0..1) tới (x1, y1). Mặc định chủ thể lệch sang PHẢI (x = 0,36) để chừa cột thẻ chữ bên trái;
 *  bo 'c' = giữ giữa khung (cảnh không có cột thẻ). `ra` = lùi ra thay vì đẩy vào (mặc định đổi xen kẽ theo khung). */
export type Khung = {
  src: KhoaAnh;
  tu?: number;
  bo?: 'r' | 'c';
  s0?: number;
  s1?: number;
  x?: number;
  y?: number;
  x1?: number;
  y1?: number;
  ra?: boolean;
  /** cảnh mở video: khung cận rồi lùi ra */
  moDau?: boolean;
  callout?: {text: string; at: {x: number; y: number}; box: {x: number; y: number}; t: number};
};

/** Mốc cắt: trước chữ `p` (lần thứ n) 0,15 giây */
const w = (id: string, p: string, n = 0) => W(id, p, n) - 0.15;
const k = (src: KhoaAnh, tu?: number, o: Omit<Khung, 'src' | 'tu'> = {}): Khung => ({src, tu, ...o});

/** Màn kết bắt đầu ở câu "Follow ..."; phụ đề đốt tắt từ mốc này */
export const tKet = () => W('c7-3', 'follow') - 0.3;

const NHIP_GOC: Record<string, Khung[]> = {
  /* chương 0 */
  'c0-1': [
    k('muoi', undefined, {moDau: true, bo: 'c', s0: 1.2, s1: 1.5, x: 0.5, y: 0.48, callout: {text: 'Muỗi vằn Aedes', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.22}, t: Math.max(W('c0-1', 'muỗi'), 2.4)}}),
    k('pho', w('c0-1', 'trời')),
    k('sanNha', w('c0-1', 'và muỗi'), {y: 0.55}),
  ],
  'c0-2': [
    k('virus'),
    k('nguoiSot', w('c0-2', 'mỗi')),
    k('chamXH', w('c0-2', 'dấu')),
    k('banTayThuoc', w('c0-2', 'vì')),
    k('hanhLang', w('c0-2', 'khi')),
    k('sach', w('c0-2', 'video')),
  ],
  'c0-3': [k('phongSang'), k('nhietKe', w('c0-3', 'điều', 1)), k('giuongMan', w('c0-3', 'mục'))],
  /* chương 1 */
  'c1-1': [
    k('ongMau', undefined, {x: 0.45}),
    k('virus', w('c1-1', 'do'), {callout: {text: 'Virus dengue', at: {x: 0.5, y: 0.5}, box: {x: 0.8, y: 0.28}, t: W('c1-1', 'virus')}}),
    k('muoi', w('c1-1', 'virus này'), {callout: {text: 'Muỗi vằn Aedes', at: {x: 0.5, y: 0.5}, box: {x: 0.8, y: 0.22}, t: W('c1-1', 'tên khoa học')}}),
  ],
  'c1-2': [k('muoiHut'), k('tayNguoiNha', w('c1-2', 'bệnh lây')), k('giuongMan', w('c1-2', 'vì vậy'))],
  'c1-3': [
    k('langQuang'),
    k('chumVai', w('c1-3', 'như')),
    k('lopXe', w('c1-3', 'lốp')),
    k('nongNong', w('c1-3', 'từ')),
    k('anhTrang', w('c1-3', 'và chúng'), {x: 0.3, y: 0.45, s0: 1.6, s1: 1.75}),
  ],
  'c1-4': [k('virus'), k('khangThe', w('c1-4', 'mắc'), {x: 0.35, y: 0.5, s0: 1.85, s1: 2}), k('virus', w('c1-4', 'nhưng'), {x: 0.45, y: 0.5, s0: 1.12, s1: 1.28}), k('nguoiSot', w('c1-4', 'nên'), {x: 0.6, y: 0.45, s0: 1.5, s1: 1.6})],
  'c1-5': [k('diaCau', undefined, {x: 0.3, y: 0.4, s0: 0.95, s1: 1.05}), k('dayGiuong', w('c1-5', 'năm')), k('diaCau', w('c1-5', 'với'), {x: 0.3, y: 0.4, s0: 1.05, s1: 0.95})],
  'c1-6': [k('maiNha'), k('dayGiuong', w('c1-6', 'khu vực'), {x: 0.55}), k('hanhLang', w('c1-6', 'và ba')), k('giuongCot', w('c1-6', 'trong đó')), k('khangThe', w('c1-6', 'năm', 1), {x: 0.35, y: 0.5, s0: 1.7, s1: 1.55})],
  'c1-7': [k('binhMinh'), k('ongNghe', w('c1-7', 'thấp')), k('phongKhach', w('c1-7', 'nhưng'))],
  /* chương 2 */
  'c2-1': [k('nhietKe'), k('anBung', w('c2-1', 'giai đoạn nguy')), k('phongSang', w('c2-1', 'và giai đoạn')), k('nguoiSot', w('c2-1', 'nhớ'))],
  'c2-2': [k('nhietKe'), k('omDau', w('c2-2', 'người')), k('bopTay', w('c2-2', 'đau nhức')), k('chamXH', w('c2-2', 'và có')), k('chao', w('c2-2', 'cơ thể'))],
  'c2-3': [k('remNang'), k('nhietKe', w('c2-3', 'đây')), k('anBung', w('c2-3', 'nhưng'))],
  'c2-4': [
    k('machBt'),
    k('roRi', w('c2-4', 'thoát'), {callout: {text: 'Huyết tương thoát ra', at: {x: 0.55, y: 0.45}, box: {x: 0.8, y: 0.22}, t: W('c2-4', 'thoát') + 0.2}}),
    k('dongHoHA', w('c2-4', 'huyết áp')),
    k('dongHoCat', w('c2-4', 'giai đoạn này', 1)),
    k('truyenDich', w('c2-4', 'nhưng')),
  ],
  'c2-5': [k('batMach'), k('phongSang', w('c2-5', 'đa')), k('sach', w('c2-5', 'theo')), k('truyenDich', w('c2-5', 'truyền'))],
  'c2-6': [k('remNang'), k('roRi', w('c2-6', 'phần')), k('machBt', w('c2-6', 'bạch'), {x: 0.6, y: 0.5, s0: 1.95, s1: 1.75}), k('nguoiSot', w('c2-6', 'nên')), k('phongKhach', w('c2-6', 'hầu'))],
  /* chương 3 */
  'c3-1': [k('hanhLang'), k('dongHoCat', w('c3-1', 'theo')), k('nguoiSot', w('c3-1', 'nên'))],
  'c3-2': [
    k('anBung'),
    k('gan', w('c3-2', 'nhất'), {callout: {text: 'Đau bụng, nhất là bên phải dưới sườn', at: {x: 0.5, y: 0.5}, box: {x: 0.66, y: 0.22}, t: W('c3-2', 'nhất') + 0.2}}),
    k('chauNhua', w('c3-2', 'nôn')),
  ],
  'c3-3': [k('giayAn'), k('cuaTam', w('c3-3', 'nôn')), k('nguoiSot', w('c3-3', 'người'))],
  'c3-4': [k('tayLanh'), k('cocTrong', w('c3-4', 'tiểu')), k('giuongDay', w('c3-4', 'gặp'))],
  'c3-5': [k('anhTrang'), k('dienThoai', w('c3-5', 'hãy'), {x: 0.55, y: 0.55, s0: 1.6, s1: 1.45}), k('hanhLang', w('c3-5', 'đừng'), {x: 0.7, y: 0.5, s0: 1.6, s1: 1.45})],
  'c3-6': [k('xeCapCuu', undefined, {x: 0.7, y: 0.5, s0: 1.55, s1: 1.4}), k('cuaCapCuu', w('c3-6', 'nhưng'))],
  /* chương 4 */
  'c4-1': [k('phongAm'), k('doHA', w('c4-1', 'dưới')), k('oresol', w('c4-1', 'hiện')), k('rotNuoc', w('c4-1', 'bù'))],
  'c4-2': [k('banTayThuoc'), k('quayThuoc', w('c4-2', 'đúng')), k('thuocDo', w('c4-2', 'đừng')), k('gan', w('c4-2', 'vì'))],
  'c4-3': [k('haiThuoc'), k('keThuoc', w('c4-3', 'và các')), k('roRi', w('c4-3', 'các', 1), {x: 0.5, y: 0.5}), k('giuongMan', w('c4-3', 'trẻ'))],
  'c4-4': [k('hopThuoc'), k('oresol', w('c4-4', 'có sẵn'), {x: 0.62, y: 0.5}), k('hopThuoc', w('c4-4', 'hãy'), {x: 0.5, y: 0.45, s0: 1.5, s1: 1.8}), k('truyenDich', w('c4-4', 'và đừng'))],
  'c4-5': [k('rotNuoc'), k('oresol', w('c4-5', 'nước oresol'), {x: 0.45, y: 0.5}), k('nuocCam', w('c4-5', 'nước trái')), k('rotNuoc', w('c4-5', 'ở người'), {x: 0.55})],
  'c4-6': [k('giuongMan'), k('batMach', w('c4-6', 'và theo')), k('nguoiSot', w('c4-6', 'kèm'))],
  /* chương 5 */
  'c5-1': [k('giuongCot'), k('manHinh', w('c5-1', 'nếu bệnh')), k('bungBau', w('c5-1', 'phụ')), k('tayTreGia', w('c5-1', 'trẻ')), k('banDau', w('c5-1', 'người có'))],
  'c5-2': [k('kyVB'), k('tayCuGia', w('c5-2', 'nêu')), k('tayTreGia', w('c5-2', 'so với')), k('phongAm', w('c5-2', 'nếu')), k('doHA', w('c5-2', 'hãy'))],
  'c5-3': [
    k('truyenDich', undefined, {callout: {text: 'Bù dịch đúng lượng, đúng lúc', at: {x: 0.5, y: 0.4}, box: {x: 0.8, y: 0.22}, t: W('c5-3', 'bù')}}),
    k('chao', w('c5-3', 'nếu')),
    k('buongNho', w('c5-3', 'thì')),
    k('ongMau', w('c5-3', 'lượng', 1)),
  ],
  'c5-4': [k('manHinh'), k('giuongCot', w('c5-4', 'người bệnh')), k('batMach', w('c5-4', 'điều cốt')), k('dongHoCat', w('c5-4', 'vì'))],
  'c5-5': [k('hlSang'), k('truyenDich', w('c5-5', 'nhập'))],
  /* chương 6 */
  'c6-1': [k('giuongMan'), k('langQuang', w('c6-1', 'và diệt')), k('sanNha', w('c6-1', 'bộ'))],
  'c6-2': [k('luNuoc'), k('xoUp', w('c6-2', 'lật')), k('chumVai', w('c6-2', 'thau'), {x: 0.5, y: 0.5, s0: 1.9, s1: 1.7}), k('lopXe', w('c6-2', 'đổ'), {s0: 1.12, s1: 1.28})],
  'c6-3': [k('giuongMan'), k('xitMuoi', w('c6-3', 'mặc')), k('luoiCuaSo', w('c6-3', 'và lắp'))],
  'c6-4': [k('vacXin'), k('kyVB', w('c6-4', 'bộ')), k('tayTreGia', w('c6-4', 'dành')), k('bongCon', w('c6-4', 'tiêm')), k('kyVB', w('c6-4', 'hướng'), {x: 0.5, y: 0.45})],
  'c6-5': [k('vacXin'), k('sanNha', w('c6-5', 'là cách')), k('tuVan', w('c6-5', 'việc')), k('hlSang', w('c6-5', 'bác sĩ'))],
  'c6-6': [k('doNuoc'), k('nguoiSot', w('c6-6', 'và người'))],
  /* chương 7 */
  'c7-1': [k('virus'), k('muoiHut', w('c7-1', 'lây')), k('anBung', w('c7-1', 'nguy')), k('nguoiSot', w('c7-1', 'vì'))],
  'c7-2': [k('oresol'), k('banTayThuoc', w('c7-2', 'chỉ')), k('hanhLang', w('c7-2', 'biết')), k('doNuoc', w('c7-2', 'và mỗi'))],
  'c7-3': [k('nhietKe'), k('hlSang', w('c7-3', 'hãy đi')), k('chiaSe', w('c7-3', 'hãy chia')), k('sach', w('c7-3', 'thông tin')), k('muoi', tKet(), {bo: 'c'})],
};

/** Gộp khung quá ngắn: giữ khung đầu, khung có nhãn chỉ, khung giữa màn; khung khác chỉ giữ khi khung trước đã đứng đủ 3 giây và nó còn ít nhất 2 giây */
export const NHIP: Record<string, Khung[]> = Object.fromEntries(
  Object.entries(NHIP_GOC).map(([id, ks]) => {
    const giu: Khung[] = [ks[0]];
    let cuoi = C(id);
    for (const kh of ks.slice(1)) {
      const tu = kh.tu as number;
      if (kh.callout || kh.bo === 'c' || (tu - cuoi >= 3 && CE(id) - tu >= 2)) {
        giu.push(kh);
        cuoi = tu;
      }
    }
    return [id, giu];
  }),
);

/** Mọi cảnh có đủ khung và mốc tăng dần; trả danh sách {id, src, tu, den} phẳng theo thời gian */
export const danhSachKhung = (): {id: string; src: KhoaAnh; tu: number; den: number}[] => {
  const ra: {id: string; src: KhoaAnh; tu: number; den: number}[] = [];
  for (const [id, ks] of Object.entries(NHIP)) {
    ks.forEach((kh, i) => {
      const tu = i === 0 ? C(id) : (kh.tu as number);
      const den = i + 1 < ks.length ? (ks[i + 1].tu as number) : CE(id);
      ra.push({id, src: kh.src, tu, den});
    });
  }
  return ra;
};
