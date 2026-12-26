/* Nhịp cắt hình của V069 (bản 2): mỗi cảnh lời đọc là một danh sách cú cắt, mỗi cú một ảnh, cắt thẳng ở đầu chữ (`w`, lùi 0,12 giây).
   Chỉ là dữ liệu (không JSX) để kiểm tra độ dài từng cú bằng `node --import tsx`. Cú đầu của cảnh bắt đầu ở mốc cắt cảnh (C(id)); cú cuối chạy tới CE(id).
   k = 'in' đẩy vào / 'out' lùi ra (mặc định xen kẽ), x = đẩy ảnh sang phải (mặc định 0,17 với ảnh chủ thể ở giữa để chừa cột thẻ bên trái), b = cỡ phóng gốc, d = độ đẩy. */
import type {Callout, Glow} from '../../src/common/canh-anh';
import {W} from './moc';

/** Ảnh gốc 18 tấm: chủ thể nằm giữa khung, cần đẩy sang phải khi có thẻ bên trái */
export const IMG = {
  phoi: '01-phoi-trong-long-nguc.png',
  pheQuan: '02-cay-phe-quan.png',
  notPQ: '03-not-trong-phe-quan.png',
  teBao: '04-te-bao-bat-thuong.png',
  khoiThuoc: '05-khoi-thuoc-la.png',
  bepThan: '06-bep-than-nha-chat.png',
  thanhPho: '07-thanh-pho-suong-bui.png',
  nguoiHo: '08-nguoi-ho-dem.png',
  mayCT: '09-may-chup-ct.png',
  bsPhim: '10-bac-si-xem-phim-ct.png',
  noiSoi: '11-noi-soi-phe-quan.png',
  mauMo: '12-mau-mo-lam-kinh.png',
  thuocNT: '13-thuoc-nham-trung-dich.png',
  mienDich: '14-te-bao-mien-dich-nhan-ra.png',
  phongMo: '15-phong-mo-trong.png',
  xaTri: '16-may-xa-tri.png',
  tayNam: '17-tay-nam-tay-cham-soc.png',
  cuaSo: '18-cua-so-gat-tan-sach.png',
  // ảnh vẽ thêm cho nhịp nhanh (chủ thể lệch phải, trái để trống)
  tayBeThuoc: '19-hand-be-dieu-thuoc.png',
  nguoiBanCong: '20-nguoi-dung-ban-cong.png',
  moHinhPhoi: '21-mo-hinh-phoi-tren-ban.png',
  oongNghe: '22-ong-nghe-tren-ban.png',
  teBaoKhongNho: '23-te-bao-khong-nho.png',
  teBaoNho: '24-te-bao-nho-dac.png',
  teBaoTuyen: '25-te-bao-dang-tuyen.png',
  phuNuCongVien: '26-phu-nu-di-bo-cong-vien.png',
  traiDat: '27-trai-dat-ban-dem.png',
  dongNguoi: '28-dong-nguoi-nhin-tu-tren.png',
  hanhLang: '29-hanh-lang-benh-vien-vang.png',
  phoDem: '30-pho-xe-may-luc-hoang-hon.png',
  ghe: '31-day-ghe-cho-trong.png',
  nhaMy: '32-nha-ngoai-o-hoa-ky.png',
  vutBao: '33-tay-vut-bao-thuoc.png',
  tauThuoc: '34-gat-tan-day-dau-loc.png',
  khoiLo: '35-khoi-trong-lo-thuy-tinh.png',
  quanCaPhe: '36-goc-ca-phe-via-he.png',
  phongKhachKhoi: '37-phong-khach-do-choi-khoi.png',
  nenHam: '38-nen-ham-co-vet-nut.png',
  nhaMay: '39-xuong-bui-cong-nghiep.png',
  oongXa: '40-ong-xa-xe-tai-diesel.png',
  ongKhoi: '41-ong-khoi-nha-may-hoang-hon.png',
  tapChi: '42-ban-tap-chi-khoa-hoc.png',
  baGiaVuon: '43-ba-cu-tuoi-cay-tu-sau.png',
  phongKhachBT: '44-phong-khach-binh-yen.png',
  nguc: '45-nguc-dau-vung-dau-nhoi.png',
  cauThang: '46-nguoi-dung-nghi-tren-cau-thang.png',
  aoTreoGhe: '47-ao-rong-treo-tren-ghe.png',
  boXuong: '48-bo-xuong-song-lung.png',
  coHach: '49-tay-bac-si-so-co.png',
  cuaPhongKham: '50-cua-phong-kham-mo-he.png',
  bsBenhNhan: '51-bac-si-va-benh-nhan-ban-tu-van.png',
  capCuuDem: '52-loi-vao-cap-cuu-ban-dem.png',
  benhNhanCT: '53-benh-nhan-nam-tren-ban-ct.png',
  xQuang: '54-phim-x-quang-tren-hop-den.png',
  huongDan: '55-hai-cuon-huong-dan.png',
  capDoi: '56-cap-vo-chong-di-bo.png',
  khoLuuTru: '57-kho-ho-so-luu-tru.png',
  canThangBang: '58-can-dia-dong-thau.png',
  phoiNotNho: '59-phoi-co-not-nho-lanh-tinh.png',
  banTraTuVan: '60-ban-tu-van-hai-tach-tra.png',
  benhVienNgoai: '61-mat-ngoai-benh-vien-hien-dai.png',
  phimCTGio: '62-tay-cam-phim-chup-doi-sang.png',
  kimSinhThiet: '63-khay-kim-sinh-thiet.png',
  adn: '64-xoan-adn-phat-sang.png',
  layMau: '65-tay-lay-mau-xet-nghiem.png',
  petCT: '66-phong-may-pet-ct-sang.png',
  mri: '67-may-mri-trong-phong-toi.png',
  bacGiaiDoan: '68-bon-bac-thang-phat-sang.png',
  diCan: '69-te-bao-tach-khoi-khoi-u.png',
  mamNon: '70-mam-cay-tren-cua-so.png',
  nguoiCuaSo: '71-nguoi-dung-mot-minh-canh-cua-so.png',
  saGa: '72-dong-nguoi-tren-san-ga.png',
  banTron: '73-ban-tron-nhieu-ban-tay.png',
  phauThuat: '74-tay-bac-si-phau-thuat.png',
  truyenDich: '75-giot-dich-truyen.png',
  tebaoTSwarm: '76-te-bao-mien-dich-vay-khoi-u.png',
  benhNhanGiuong: '77-ba-cu-ngoi-canh-cua-so.png',
  tayGiaDinh: '78-tay-ca-nha-quanh-tach-tra.png',
  bsTrao: '79-tay-bac-si-dua-coc-nuoc.png',
  dienThoai: '80-tay-cam-dien-thoai-sang.png',
} as const;

export const TRUNG_TAM = new Set<string>(Object.values(IMG).slice(0, 18));

export type Shot = {
  /** giây tuyệt đối bắt đầu cú (cú đầu của cảnh bỏ qua, lấy mốc cắt cảnh) */
  tu: number;
  src: string;
  k?: 'in' | 'out';
  x?: number;
  y?: number;
  b?: number;
  d?: number;
  dx?: number;
  glow?: Glow | Glow[];
  callouts?: Callout[];
  moDau?: boolean;
  dim?: number;
  blur?: number;
};

const sh = (tu: number, src: string, o: Partial<Shot> = {}): Shot => ({tu, src, ...o});
/** mốc cắt ở đầu chữ, lùi 0,12 giây */
const w = (id: string, pre: string, nth = 0) => W(id, pre, nth) - 0.12;
const d = (src: string, o: Partial<Shot> = {}) => sh(0, src, o);

export const NHIP: Record<string, Shot[]> = {
  /* ---------- chương 0 ---------- */
  'c0-1': [
    d(IMG.phoi, {moDau: true, x: 0, callouts: [{text: 'Phổi trong lồng ngực', at: {x: 0.5, y: 0.45}, box: {x: 0.78, y: 0.22}, t: Math.max(W('c0-1', 'ung'), 2.6)}]}),
    sh(w('c0-1', 'theo'), IMG.traiDat),
    sh(w('c0-1', 'nhưng'), IMG.cuaSo, {x: 0}),
    sh(w('c0-1', 'tránh'), IMG.tayBeThuoc),
    sh(w('c0-1', 'phát'), IMG.mayCT),
    sh(w('c0-1', 'và'), IMG.xaTri),
  ],
  'c0-2': [
    d(IMG.pheQuan),
    sh(w('c0-2', 'ai'), IMG.nguoiBanCong),
    sh(w('c0-2', 'dấu'), IMG.nguoiHo),
    sh(w('c0-2', 'ai', 1), IMG.mayCT),
    sh(w('c0-2', 'chẩn'), IMG.mauMo),
    sh(w('c0-2', 'video'), IMG.moHinhPhoi),
  ],
  'c0-3': [d(IMG.oongNghe), sh(w('c0-3', 'như'), IMG.nguoiHo), sh(w('c0-3', 'mục'), IMG.cuaSo)],
  /* ---------- chương 1 ---------- */
  'c1-1': [
    d(IMG.pheQuan, {callouts: [{text: 'Phế quản', at: {x: 0.5, y: 0.4}, box: {x: 0.78, y: 0.24}, t: W('c1-1', 'phế')}]}),
    sh(w('c1-1', 'nhân'), IMG.notPQ, {
      glow: {x: 0.5, y: 0.5, radius: 0.22, color: 'rgba(255,90,80,0.4)', from: W('c1-1', 'nhân') + 1, pulse: true},
      callouts: [{text: 'Khối u', at: {x: 0.5, y: 0.5}, box: {x: 0.78, y: 0.26}, t: W('c1-1', 'tạo')}],
    }),
  ],
  'c1-2': [d(IMG.teBaoKhongNho), sh(w('c1-2', 'và'), IMG.teBaoNho), sh(w('c1-2', 'loại'), IMG.teBaoTuyen), sh(w('c1-2', 'cũng'), IMG.phuNuCongVien)],
  'c1-4': [d(IMG.phoi), sh(w('c1-4', 'thế'), IMG.dongNguoi), sh(w('c1-4', 'và hơn'), IMG.hanhLang), sh(w('c1-4', 'cả'), IMG.traiDat)],
  'c1-5': [d(IMG.phoDem), sh(w('c1-5', 'có'), IMG.ghe), sh(w('c1-5', 'và khoảng'), IMG.hanhLang, {k: 'out'}), sh(w('c1-5', 'ở nam'), IMG.nguoiBanCong)],
  'c1-7': [d(IMG.cuaSo), sh(w('c1-7', 'theo'), IMG.nhaMy), sh(w('c1-7', 'nhờ'), IMG.vutBao), sh(w('c1-7', 'nhờ', 1), IMG.mayCT)],
  /* ---------- chương 2 ---------- */
  'c2-1': [d(IMG.khoiThuoc), sh(w('c2-1', 'khoảng'), IMG.tauThuoc), sh(w('c2-1', 'khói'), IMG.khoiLo)],
  'c2-2': [d(IMG.quanCaPhe), sh(w('c2-2', 'hơn'), IMG.khoiThuoc, {k: 'out'}), sh(w('c2-2', 'hít'), IMG.phongKhachKhoi)],
  'c2-3': [d(IMG.nenHam), sh(w('c2-3', 'là'), IMG.nhaMy), sh(w('c2-3', 'cùng'), IMG.nhaMay), sh(w('c2-3', 'khí thải'), IMG.oongXa)],
  'c2-4': [
    d(IMG.thanhPho),
    sh(w('c2-4', 'xếp'), IMG.ongKhoi),
    sh(w('c2-4', 'vì'), IMG.tapChi),
    sh(w('c2-4', 'khói'), IMG.bepThan),
    sh(w('c2-4', 'có yếu'), IMG.phongKhachBT),
    sh(w('c2-4', 'nhiều người'), IMG.baGiaVuon),
  ],
  'c2-6': [d(IMG.tayBeThuoc, {k: 'out'}), sh(w('c2-6', 'bỏ'), IMG.vutBao), sh(w('c2-6', 'tránh'), IMG.phongKhachKhoi), sh(w('c2-6', 'giữ'), IMG.cuaSo, {k: 'out'})],
  /* ---------- chương 3 ---------- */
  'c3-1': [d(IMG.notPQ), sh(w('c3-1', 'hầu'), IMG.phongKhachBT), sh(w('c3-1', 'đó'), IMG.bsPhim)],
  'c3-2': [d(IMG.nguoiHo), sh(w('c3-2', 'ho ra'), IMG.nguc), sh(w('c3-2', 'khàn'), IMG.cauThang)],
  'c3-3': [d(IMG.pheQuan), sh(w('c3-3', 'chán'), IMG.aoTreoGhe), sh(w('c3-3', 'khi'), IMG.boXuong), sh(w('c3-3', 'vàng'), IMG.coHach)],
  'c3-5': [d(IMG.nguoiHo, {k: 'out'}), sh(w('c3-5', 'như'), IMG.pheQuan), sh(w('c3-5', 'hoặc'), IMG.phoi)],
  'c3-6': [d(IMG.cuaPhongKham), sh(w('c3-6', 'hoặc'), IMG.bsBenhNhan), sh(w('c3-6', 'nhất'), IMG.tauThuoc), sh(w('c3-6', 'và hãy'), IMG.capCuuDem)],
  /* ---------- chương 4 ---------- */
  'c4-1': [
    d(IMG.phoi, {k: 'out'}),
    sh(w('c4-1', 'với'), IMG.mayCT, {callouts: [{text: 'CT ngực liều thấp', at: {x: 0.5, y: 0.45}, box: {x: 0.78, y: 0.24}, t: W('c4-1', 'chụp')}]}),
    sh(w('c4-1', 'và chỉ'), IMG.benhNhanCT),
    sh(w('c4-1', 'x-quang'), IMG.xQuang),
  ],
  'c4-2': [
    d(IMG.huongDan),
    sh(w('c4-2', 'nhóm'), IMG.capDoi),
    sh(w('c4-2', 'có tiền'), IMG.khoiThuoc, {k: 'out'}),
    sh(w('c4-2', 'gói-năm', 1), IMG.banTraTuVan),
    sh(w('c4-2', 'một bao'), IMG.tauThuoc, {k: 'out'}),
  ],
  'c4-3': [d(IMG.bsPhim), sh(w('c4-3', 'lực'), IMG.huongDan), sh(w('c4-3', 'còn'), IMG.tapChi), sh(w('c4-3', 'nên'), IMG.bsBenhNhan)],
  'c4-4': [d(IMG.mayCT), sh(w('c4-4', 'theo'), IMG.tayNam), sh(w('c4-4', 'khoảng'), IMG.khoLuuTru)],
  'c4-5': [
    d(IMG.canThangBang),
    sh(w('c4-5', 'chẩn'), IMG.teBao),
    sh(w('c4-5', 'tiếp'), IMG.mayCT, {k: 'out'}),
    sh(w('c4-5', 'nếu'), IMG.phoiNotNho),
    sh(w('c4-5', 'hãy'), IMG.banTraTuVan),
  ],
  'c4-7': [d(IMG.benhVienNgoai), sh(w('c4-7', 'chụp'), IMG.mayCT), sh(w('c4-7', 'nhưng'), IMG.ghe), sh(w('c4-7', 'hãy'), IMG.bsPhim, {k: 'out'})],
  /* ---------- chương 5 ---------- */
  'c5-1': [d(IMG.xQuang), sh(w('c5-1', 'rồi'), IMG.mayCT), sh(w('c5-1', 'nhưng'), IMG.phimCTGio), sh(w('c5-1', 'chẩn'), IMG.mauMo)],
  'c5-2': [d(IMG.kimSinhThiet), sh(w('c5-2', 'hoặc'), IMG.noiSoi), sh(w('c5-2', 'bác'), IMG.bsPhim)],
  'c5-3': [
    d(IMG.mauMo),
    sh(w('c5-3', 'gen'), IMG.adn),
    sh(w('c5-3', 'và'), IMG.thuocNT),
    sh(w('c5-3', 'hay'), IMG.mienDich),
    sh(w('c5-3', 'nếu'), IMG.layMau),
    sh(w('c5-3', 'có', 1), IMG.layMau, {b: 1.3, d: 0.2, y: 0.02}),
  ],
  'c5-4': [d(IMG.petCT), sh(w('c5-4', 'hoặc'), IMG.mri), sh(w('c5-4', 'từ đó'), IMG.bacGiaiDoan), sh(w('c5-4', 'cho'), IMG.diCan)],
  'c5-6': [d(IMG.cuaSo), sh(w('c5-6', 'theo'), IMG.tapChi, {k: 'out'}), sh(w('c5-6', 'khi'), IMG.notPQ), sh(w('c5-6', 'khoảng'), IMG.mamNon), sh(w('c5-6', 'khi đã'), IMG.diCan)],
  'c5-7': [d(IMG.notPQ, {k: 'out'}), sh(w('c5-7', 'và hơn'), IMG.diCan), sh(w('c5-7', 'đây'), IMG.dongNguoi), sh(w('c5-7', 'không'), IMG.nguoiCuaSo)],
  /* ---------- chương 6 ---------- */
  'c6-1': [d(IMG.cuaSo), sh(w('c6-1', 'mỗi'), IMG.saGa), sh(w('c6-1', 'quyết'), IMG.banTron), sh(w('c6-1', 'và không'), IMG.nguoiCuaSo)],
  'c6-2': [d(IMG.bacGiaiDoan, {k: 'out'}), sh(w('c6-2', 'loại'), IMG.teBao), sh(w('c6-2', 'thường'), IMG.xaTri)],
  'c6-3': [d(IMG.phongMo), sh(w('c6-3', 'do'), IMG.phauThuat), sh(w('c6-3', 'xạ'), IMG.xaTri), sh(w('c6-3', 'có thể'), IMG.xaTri, {k: 'in', b: 1.3, d: 0.2, y: -0.03})],
  'c6-4': [d(IMG.truyenDich), sh(w('c6-4', 'thuốc', 1), IMG.thuocNT), sh(w('c6-4', 'như'), IMG.adn), sh(w('c6-4', 'liệu'), IMG.mienDich), sh(w('c6-4', 'nhận'), IMG.tebaoTSwarm)],
  'c6-6': [
    d(IMG.tayNam),
    sh(w('c6-6', 'giúp'), IMG.benhNhanGiuong),
    sh(w('c6-6', 'và hỗ'), IMG.tayGiaDinh),
    sh(w('c6-6', 'trong'), IMG.cuaSo, {k: 'out'}),
    sh(w('c6-6', 'chất'), IMG.tayNam, {b: 1.3, d: 0.2}),
  ],
  'c6-7': [d(IMG.mamNon), sh(w('c6-7', 'với'), IMG.mienDich), sh(w('c6-7', 'nhưng'), IMG.tayNam, {k: 'out'}), sh(w('c6-7', 'chỉ'), IMG.bsPhim)],
  /* ---------- chương 7 ---------- */
  'c7-1': [d(IMG.phoi), sh(w('c7-1', 'thuốc'), IMG.khoiThuoc), sh(w('c7-1', 'và người'), IMG.phuNuCongVien)],
  'c7-2': [d(IMG.nguoiHo), sh(w('c7-2', 'sụt'), IMG.aoTreoGhe), sh(w('c7-2', 'với'), IMG.capDoi), sh(w('c7-2', 'hãy'), IMG.mayCT)],
  'c7-3': [
    d(IMG.vutBao),
    sh(w('c7-3', 'ở tuổi'), IMG.bsTrao),
    sh(w('c7-3', 'nếu', 1), IMG.tayNam),
    sh(w('c7-3', 'hãy'), IMG.dienThoai),
    sh(w('c7-3', 'thông'), IMG.oongNghe, {k: 'out'}),
    sh(w('c7-3', 'follow') - 0.18, IMG.tayNam, {dim: 0.35, blur: 3, x: 0}),
  ],
};
