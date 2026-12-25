/* Phần dùng chung của các cảnh V050: <Phan> = một cảnh ảnh AI (CanhAnh theo mốc cắt của cảnh) kèm lớp phủ 2D, ruy băng chương.
   Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). Ảnh: 01 hai quả thận (nhìn từ sau lưng), 02 thận cắt dọc, 03 cầu thận, 04 thận khoẻ và thận tổn thương,
   05 mao mạch đường huyết cao, 06 mạch máu huyết áp cao, 07 albumin rò rỉ, 08 phù chân, 09 mẫu xét nghiệm, 10 đo huyết áp, 11 bữa ăn, 12 máy lọc máu, 13 bác sĩ tư vấn, 14 nước tiểu có bọt, 15 cửa cấp cứu bệnh viện, 16 hai bàn tay nâng quả thận, 17 thuốc và thực phẩm bổ sung. */
import type {ReactNode} from 'react';
import {CanhAnh, type CanhAnhProps} from '../../src/common/canh-anh';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Cat, Hien, MAU, RuyBangChuong} from '../../src/common/khuon-lai';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {anh, C, CE, S} from './moc';

export type PhanProps = Partial<Omit<CanhAnhProps, 'src' | 't'>> & {t: number; id: string; src: string; /** đến hết cảnh `denId` (mặc định cùng cảnh `id`) */ denId?: string; children?: ReactNode};

/** Kéo dãn đường chạy của máy quay quanh điểm giữa (hệ số `k`) cho cảnh có chuyển động chậm: khung giữa cảnh giữ nguyên, hai đầu rộng ra */
const nangMay = (from: PhanProps['from'], to: PhanProps['to'], k: number) => {
  if (!from || !to) return {from, to};
  const keo = (a: number, b: number, lo: number, hi: number) => {
    const m = (a + b) / 2;
    const c = (v: number) => Math.min(hi, Math.max(lo, v));
    return [c(m + (a - m) * k), c(m + (b - m) * k)] as const;
  };
  const [s0, s1] = keo(from.scale ?? 1, to.scale ?? 1, 1, 2);
  if (!from.at || !to.at) return {from: {...from, scale: s0}, to: {...to, scale: s1}};
  const [x0, x1] = keo(from.at.x, to.at.x, 0.1, 0.9);
  const [y0, y1] = keo(from.at.y, to.at.y, 0.1, 0.9);
  return {from: {...from, scale: s0, at: {x: x0, y: y0}}, to: {...to, scale: s1, at: {x: x1, y: y1}}};
};
/** Một cảnh ảnh AI: dựng trong [C(id), CE(denId ?? id)), máy chạy suốt khoảng đó, `children` là lớp phủ 2D vẽ trên ảnh */
export const Phan = ({t, id, src, denId, children, from, to, ...p}: PhanProps) => {
  const den = CE(denId ?? id);
  const may = p.moDau ? {from, to} : nangMay(from, to, 1.4);
  return (
    <Cat t={t} tu={C(id)} den={den}>
      <CanhAnh t={t} src={anh(src)} coords="anh" aspect={3 / 2} start={C(id)} end={den} from={may.from} to={may.to} {...p}>
        {children}
      </CanhAnh>
    </Cat>
  );
};

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'Thận làm gì, bệnh thận mạn là gì', 'Vì sao thận yếu dần', 'Dấu hiệu và biến chứng', 'Chẩn đoán: hai xét nghiệm', 'Điều trị và sống chung với bệnh', 'Khi nào đi khám, khi nào đi cấp cứu', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;

/** Tên tệp ảnh theo nội dung (trong public/benh-than-man/anh/) */
export const IMG = {
  haiThan: '01-hai-qua-than.png',
  thanCat: '02-than-cat-doc.png',
  cauThan: '03-cau-than-bo-loc.png',
  thanHaiBen: '04-than-khoe-va-than-yeu.png',
  duongHuyet: '05-duong-huyet-cao.png',
  machMau: '06-mach-mau-ap-luc-cao.png',
  albumin: '07-albumin-ro-ri.png',
  phuChan: '08-phu-chan.png',
  xetNghiem: '09-mau-xet-nghiem.png',
  doHuyetAp: '10-do-huyet-ap.png',
  buaAn: '11-bua-an-can-bang.png',
  mayLoc: '12-may-loc-mau.png',
  bacSi: '13-bac-si-tu-van.png',
  nuocTieuBot: '14-nuoc-tieu-co-bot.png',
  cuaCapCuu: '15-cua-cap-cuu-benh-vien.png',
  banTayThan: '16-ban-tay-nang-than.png',
  thuocBoSung: '17-thuoc-va-thuc-pham-bo-sung.png',
} as const;
/** Thẻ kính nhẹ một dòng: biểu tượng + chữ (+ dòng phụ), hiện lúc 	u. gach = gạch chéo đỏ lên biểu tượng (không nên làm). mau = MAU.do cho viền đỏ. */
export const TheChu = ({t, tu, x, y, w, icon, mau = MAU.ham, text, phu, co: co0 = 44, sang = false, gach = false}: {t: number; tu: number; x: number; y: number; w: number; icon: string; mau?: string; text: string; phu?: string; co?: number; sang?: boolean; gach?: boolean}) => {
  const cc = useCoChu();
  const co = cc(co0);
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
      <TheNhe sang={sang} style={{padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 24, borderColor: mau === MAU.do ? MAU.do : undefined}}>
        <div style={{position: 'relative', width: co + 40, height: co + 40, flexShrink: 0}}>
          <BieuTuong ten={icon} size={co + 40} color={mau} />
          {gach && <GachCheo size={co + 40} />}
        </div>
        <div>
          <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{text}</Chu>
          {phu && <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.7)), marginTop: 4, color: 'rgba(255,255,255,0.85)'}}>{phu}</Chu>}
        </div>
      </TheNhe>
    </Hien>
  );
};