/* Phần dùng chung của các cảnh V068 (bản nhịp nhanh): hình là một CHUỖI KHUNG liên tục, mỗi khung = một ảnh AI + máy riêng, cắt thẳng sang khung kế.
   Khung nối nhau trên một trục giờ chung (không theo ranh giới cảnh lời đọc), mốc cắt lấy theo chữ trong timeline (`cut`).
   Bố cục: ảnh rõ nằm bên phải (máy đẩy chủ thể sang phải `lech`), thẻ chữ nằm cột trái (`Cot`, `Cs`). Thẻ thuộc khung nào thì tự mờ hết trước khi khung đó cắt.
   Toạ độ nhãn (callouts) theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). Ảnh: xem IMG. */
import type {ReactNode} from 'react';
import {Cat, Hien, MAU, RuyBangChuong} from '../../src/common/khuon-lai';
import {CanhAnh, type Callout, type CameraPose, type Glow} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {tl, W, S, C, anh} from './moc';

/** Mốc cắt theo chữ: giây của chữ `word` (lần thứ `nth`) trong cảnh `id`, sớm hơn `off` giây để hình đổi ngay trước khi chữ được đọc */
export const cut = (id: string, word: string, nth = 0, off = -0.12) => W(id, word, nth) + off;

/** Tên tệp ảnh (trong public/roi-loan-mo-mau/anh/) */
export const IMG = {
  machCat: '01-mach-mau-cat-ngang.png',
  xoVua: '02-mang-xo-vua.png',
  lipo: '03-hat-lipoprotein.png',
  chien: '04-thuc-an-chien-ran-mo.png',
  caRau: '05-ca-rau-hat-ngu-coc.png',
  ongMau: '06-ong-mau-xet-nghiem.png',
  giay: '07-giay-the-duc-buoi-sang.png',
  tim: '08-tim-dong-mach-vanh.png',
  nao: '09-mach-mau-nao.png',
  vienThuoc: '10-vien-thuoc-ly-nuoc.png',
  hopThuoc: '11-hop-chia-thuoc-tuan.png',
  buaCom: '12-bua-com-gia-dinh.png',
  thuocBe: '13-dieu-thuoc-gay-doi.png',
  can: '14-can-suc-khoe-thuoc-day.png',
  nuocNgot: '15-nuoc-ngot-duong.png',
  lyTam: '16-ong-mau-ly-tam.png',
  theHen: '17-the-hen-kham-ban-lam-viec.png',
  cuaSo: '18-cua-so-bang-trai-cay-sang.png',
  gioCat: '19-gio-cat.png',
  dauNoi: '20-dau-noi-tren-nuoc.png',
  ghe: '21-ghe-cho-kham.png',
  sachYk: '22-sach-y-khoa.png',
  diBo: '23-di-bo-nhanh.png',
  tra: '24-tach-tra-am.png',
  tinhThe: '25-tinh-the-giot-dau.png',
  ongDuc: '26-ong-huyet-tuong-duc.png',
  teBao: '27-te-bao.png',
  gan: '28-gan.png',
  trungThit: '29-trung-thit-pho-mai.png',
  com: '30-bat-com-nong.png',
  duongXe: '31-con-duong-hoang-hon.png',
  xeTai: '32-xe-tai-cho-thung.png',
  xeUn: '33-xe-un-u-ven-duong.png',
  xeThu: '34-xe-thu-gom.png',
  manhGhep: '35-manh-ghep.png',
  pipet: '36-pipet-xet-nghiem.png',
  tuongTrong: '37-ong-huyet-tuong-trong.png',
  tuongHoi: '38-ong-huyet-tuong-hoi-duc.png',
  toGiay: '39-tay-cam-to-giay.png',
  kinhLup: '40-kinh-lup-to-giay-trang.png',
  tayBs: '41-tay-bac-si.png',
  mayHa: '42-may-huyet-ap-may-duong.png',
  machHep: '43-mach-hep-vong-xo.png',
  adn: '44-chuoi-adn.png',
  quaDat: '45-qua-dia-cau.png',
  treEm: '46-tre-em-di-hoc.png',
  hocSinh: '47-hoc-sinh-ban-hoc.png',
  xeDap: '48-xe-dap-sang-som.png',
  gianCo: '49-gian-co-buoi-sang.png',
  mayPt: '50-may-phan-tich-mau.png',
  diaTrong: '51-dia-trong-nhin-an.png',
  soTay: '52-nam-cuon-so.png',
  capDoi: '53-cap-doi-cong-vien.png',
  mayDuong: '54-may-do-duong-huyet.png',
  ongTra: '55-ong-ngoi-ban-tra.png',
  baVuon: '56-ba-cham-vuon.png',
  pho: '57-pho-xe-may-hoang-hon.png',
  quanNuong: '58-quan-nuong-via-he.png',
  lyBia: '59-ly-bia-gat-tan.png',
  thanGan: '60-than-va-gan.png',
  olive: '61-dau-olive-bo.png',
  moHeo: '62-mo-heo-thit-ba-chi.png',
  caThu: '63-ca-thu-ca-hoi.png',
  duongSinh: '64-tap-duong-sinh.png',
  dauDau: '65-nguoi-dau-dau.png',
  dauGiuong: '66-dau-giuong-ban-dem.png',
  xoaBop: '67-xoa-bop-bap-chan.png',
  buoi: '68-buoi-nua-qua.png',
  duocSi: '69-tay-duoc-si.png',
  bau: '70-bung-bau-tay-om.png',
  loThuoc: '71-lo-thuoc-tron.png',
  tpcn: '72-ke-thuc-pham-chuc-nang.png',
  dienThoai: '73-chuyen-dien-thoai.png',
  ghiChep: '74-tay-bac-si-ghi-chep.png',
} as const;

/** Vị trí chủ thể chính trên ảnh gốc (phân số x, y): máy lấy điểm này làm tâm rồi đẩy sang phải để chừa cột chữ bên trái */
export const CHU_THE: Record<string, [number, number]> = {
  [IMG.machCat]: [0.62, 0.28],
  [IMG.xoVua]: [0.62, 0.3],
  [IMG.lipo]: [0.5, 0.25],
  [IMG.chien]: [0.5, 0.35],
  [IMG.caRau]: [0.5, 0.4],
  [IMG.ongMau]: [0.7, 0.35],
  [IMG.giay]: [0.55, 0.4],
  [IMG.tim]: [0.5, 0.4],
  [IMG.nao]: [0.5, 0.35],
  [IMG.vienThuoc]: [0.35, 0.3],
  [IMG.hopThuoc]: [0.5, 0.28],
  [IMG.buaCom]: [0.5, 0.25],
  [IMG.thuocBe]: [0.45, 0.4],
  [IMG.can]: [0.55, 0.4],
  [IMG.nuocNgot]: [0.55, 0.4],
  [IMG.lyTam]: [0.5, 0.4],
  [IMG.theHen]: [0.5, 0.4],
  [IMG.cuaSo]: [0.62, 0.3],
  [IMG.gioCat]: [0.74, 0.4],
  [IMG.dauNoi]: [0.74, 0.42],
  [IMG.ghe]: [0.74, 0.45],
  [IMG.sachYk]: [0.63, 0.4],
  [IMG.diBo]: [0.78, 0.36],
  [IMG.tra]: [0.74, 0.3],
  [IMG.tinhThe]: [0.7, 0.33],
  [IMG.ongDuc]: [0.75, 0.4],
  [IMG.teBao]: [0.68, 0.36],
  [IMG.gan]: [0.68, 0.38],
  [IMG.trungThit]: [0.68, 0.35],
  [IMG.com]: [0.72, 0.3],
  [IMG.duongXe]: [0.62, 0.4],
  [IMG.xeTai]: [0.72, 0.42],
  [IMG.xeUn]: [0.68, 0.35],
  [IMG.xeThu]: [0.58, 0.4],
  [IMG.manhGhep]: [0.68, 0.35],
  [IMG.pipet]: [0.72, 0.4],
  [IMG.tuongTrong]: [0.73, 0.42],
  [IMG.tuongHoi]: [0.74, 0.42],
  [IMG.toGiay]: [0.72, 0.35],
  [IMG.kinhLup]: [0.68, 0.45],
  [IMG.tayBs]: [0.68, 0.38],
  [IMG.mayHa]: [0.68, 0.35],
  [IMG.machHep]: [0.62, 0.37],
  [IMG.adn]: [0.68, 0.32],
  [IMG.quaDat]: [0.68, 0.36],
  [IMG.treEm]: [0.7, 0.4],
  [IMG.hocSinh]: [0.71, 0.4],
  [IMG.xeDap]: [0.78, 0.42],
  [IMG.gianCo]: [0.71, 0.4],
  [IMG.mayPt]: [0.72, 0.42],
  [IMG.diaTrong]: [0.68, 0.4],
  [IMG.soTay]: [0.69, 0.4],
  [IMG.capDoi]: [0.72, 0.42],
  [IMG.mayDuong]: [0.66, 0.42],
  [IMG.ongTra]: [0.7, 0.35],
  [IMG.baVuon]: [0.64, 0.38],
  [IMG.pho]: [0.7, 0.3],
  [IMG.quanNuong]: [0.62, 0.38],
  [IMG.lyBia]: [0.7, 0.38],
  [IMG.thanGan]: [0.68, 0.38],
  [IMG.olive]: [0.68, 0.38],
  [IMG.moHeo]: [0.68, 0.4],
  [IMG.caThu]: [0.62, 0.4],
  [IMG.duongSinh]: [0.62, 0.4],
  [IMG.dauDau]: [0.69, 0.4],
  [IMG.dauGiuong]: [0.65, 0.35],
  [IMG.xoaBop]: [0.6, 0.45],
  [IMG.buoi]: [0.65, 0.38],
  [IMG.duocSi]: [0.7, 0.4],
  [IMG.bau]: [0.7, 0.4],
  [IMG.loThuoc]: [0.67, 0.42],
  [IMG.tpcn]: [0.7, 0.4],
  [IMG.dienThoai]: [0.62, 0.4],
  [IMG.ghiChep]: [0.66, 0.4],
};

export type Khung = {
  /** giây bắt đầu khung (khung kết thúc khi khung kế bắt đầu) */
  tu: number;
  src: string;
  /** phóng đầu, phóng cuối */
  z: [number, number];
  /** tâm ngắm đầu / cuối (phân số ảnh gốc); mặc định chủ thể của ảnh */
  a?: [number, number];
  b?: [number, number];
  /** mức đẩy chủ thể sang phải, phân số bề rộng khung (0 = giữa khung) */
  lech?: number;
  moDau?: boolean;
  callouts?: Callout[];
  glow?: Glow;
  /** lớp phủ 2D (thẻ chữ, nguồn, số liệu) của riêng khung này */
  ve?: (t: number) => ReactNode;
};

const poseTu = (s: number, p: [number, number], lech: number): CameraPose => ({scale: s, at: {x: p[0] - lech / s, y: p[1]}});

/** Cảnh đầu của các chương 1..7: hình hoà tan vào trong `HOA_TAN` giây (quãng lặng giữa chương đã có sẵn trong giọng) */
const DAU_CHUONG = ['c1-1', 'c2-1', 'c3-1', 'c4-1', 'c5-1', 'c6-1', 'c7-1'];
const HOA_TAN = 0.7;
/** Máy đẩy hoặc lùi tối đa bấy nhiêu mỗi giây */
const TOC_DO_MAY = 0.025;

/** Một khung [tu, den) giây; `duoi` = giây chạy thêm dưới khung mở chương kế (thẻ chữ vẫn tắt ở `den`) */
const MotKhung = ({t, k, den, duoi = 0}: {t: number; k: Khung; den: number; duoi?: number}) => {
  const p0 = k.a ?? CHU_THE[k.src] ?? [0.6, 0.35];
  const lech = k.lech ?? Math.max(0, Math.min(0.2, 0.66 - p0[0]));
  const p1 = k.b ?? p0;
  const tran = TOC_DO_MAY * (den - k.tu);
  const z1 = k.z[0] + Math.max(-tran, Math.min(tran, k.z[1] - k.z[0]));
  return (
    <CanhAnh
      t={t}
      src={anh(k.src)}
      coords="anh"
      aspect={3 / 2}
      start={k.tu}
      end={den + duoi}
      hetCanh={den}
      from={poseTu(k.z[0], p0, lech)}
      to={poseTu(z1, p1, lech)}
      parallax={false}
      tuyenTinh
      moDau={k.moDau}
      callouts={k.callouts}
      glow={k.glow}
    >
      {k.ve?.(t)}
    </CanhAnh>
  );
};

/** Dựng khung đang chạy ở giây `t` trong dãy `ds` (đã xếp theo `tu` tăng dần). Mỗi lần một khung, riêng lúc sang chương khung cũ còn nằm dưới khung mới. */
export const Chuoi = ({t, ds}: {t: number; ds: Khung[]}) => {
  let i = -1;
  for (let k = 0; k < ds.length; k++) if (ds[k].tu <= t) i = k;
  if (i < 0) return null;
  const k = ds[i];
  const den = ds[i + 1]?.tu ?? tl.total;
  const hoaTan = i > 0 && t < k.tu + HOA_TAN && DAU_CHUONG.some((id) => Math.abs(C(id) - k.tu) < 0.01);
  return (
    <Cat t={t} tu={k.tu} den={den}>
      {hoaTan && <MotKhung key={i - 1} t={t} k={ds[i - 1]} den={k.tu} duoi={HOA_TAN} />}
      <div key={i} style={{position: 'absolute', inset: 0, opacity: hoaTan ? (t - k.tu) / HOA_TAN : 1}}>
        <MotKhung t={t} k={k} den={den} />
      </div>
    </Cat>
  );
};

/** Kiểm tra dãy khung: đúng thứ tự thời gian (gọi một lần khi nạp) */
export const xepKhung = (ds: Khung[]): Khung[] => {
  for (let i = 1; i < ds.length; i++) if (!(ds[i].tu > ds[i - 1].tu)) throw new Error(`Khung ${i} (${ds[i].src}) bắt đầu ${ds[i].tu.toFixed(2)} không sau khung trước ${ds[i - 1].tu.toFixed(2)}`);
  return ds;
};

/* ---------- thẻ chữ cột trái ---------- */

/** Cột thẻ xếp dọc tự giãn: thẻ hiện lần lượt theo lời, thẻ sau nằm dưới thẻ trước (không cần toạ độ riêng) */
export const Cot = ({x = 60, y = 160, w = 800, children}: {x?: number; y?: number; w?: number; children: ReactNode}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap: 18}}>{children}</div>
);

export type ChOpt = {mau?: string; phu?: string; co?: number; sang?: boolean; gach?: boolean; /** giây mờ hẳn (mặc định tới hết khung) */ den?: number};
/** Thẻ kính một mục: biểu tượng + chữ (+ dòng phụ). Đặt trong <Cot>. */
export const Ch = ({t, tu, icon, text, mau = MAU.ham, phu, co: co0 = 40, sang = false, gach = false, den}: {t: number; tu: number; icon?: string; text: string} & ChOpt) => {
  const cc = useCoChu();
  const co = cc(co0);
  return (
    <Hien t={t} tu={tu} den={den} dy={0}>
      <TheNhe sang={sang} style={{padding: '18px 26px', display: 'flex', alignItems: 'center', gap: 22, borderColor: mau === MAU.do ? MAU.do : undefined, background: 'rgba(26,5,10,0.8)'}}>
        {icon && (
          <div style={{position: 'relative', width: co + 34, height: co + 34, flexShrink: 0}}>
            <BieuTuong ten={icon} size={co + 34} color={mau} />
            {gach && <GachCheo size={co + 34} />}
          </div>
        )}
        <div>
          <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{text}</Chu>
          {phu && <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.72)), marginTop: 4, color: 'rgba(255,255,255,0.88)'}}>{phu}</Chu>}
        </div>
      </TheNhe>
    </Hien>
  );
};

/** Mục rút gọn: [giây hiện, biểu tượng, chữ, tuỳ chọn] */
export type ChMuc = [number, string, string, ChOpt?];
/** Cột thẻ từ danh sách mục: các thẻ hiện lần lượt theo giây của từng mục */
export const Cs = ({t, m, x, y, w}: {t: number; m: ChMuc[]; x?: number; y?: number; w?: number}) => (
  <Cot x={x} y={y} w={w}>
    {m.map(([tu, icon, text, o], i) => (
      <Ch key={i} t={t} tu={tu} icon={icon} text={text} {...o} />
    ))}
  </Cot>
);

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'Mỡ máu là gì', 'LDL, HDL và triglyceride', 'Mỡ máu và xơ vữa động mạch', 'Khi nào cần xét nghiệm', 'Vì sao mỡ máu tăng', 'Thuốc statin', 'Lời kết'];
/** Ruy băng chương: vẽ ở lớp ngoài chuỗi khung nên không bị cắt khi khung đổi */
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;
