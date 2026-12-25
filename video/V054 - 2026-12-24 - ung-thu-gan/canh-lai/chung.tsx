/* Phần dùng chung của các cảnh V054: <Phan> = một cảnh ảnh AI (CanhAnh theo mốc cắt của cảnh) kèm lớp phủ 2D, ruy băng chương, thẻ chữ, khối ảnh cắt, bước + mũi tên.
   Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). Ảnh: 01 gan khoẻ, 02 gan trong thân, 03 tiểu thuỳ gan, 04 tế bào bất thường, 05 xơ gan,
   06 virus viêm gan, 07 gan nhiễm mỡ, 08 ngũ cốc mốc, 09 siêu âm, 10 xét nghiệm máu, 11 máy MRI, 12 gan có khối u, 13 đội ngũ y tế, 14 tiêm vắc xin, 15 gan trong bóng tối (thùy phải ở nửa TRÁI ảnh), 16 bàn khám + mô hình gan (bên trái), 17 hành lang cấp cứu, 18 trái đất đêm (bên phải). */
import type {ReactNode} from 'react';
import {CanhAnh, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Cat, Hien, MAU, RuyBangChuong} from '../../src/common/khuon-lai';
import {Mini, TheNhe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {anh, C, CE, S} from './moc';

export type PhanProps = Partial<Omit<CanhAnhProps, 'src' | 't'>> & {t: number; id: string; src: string; /** đến hết cảnh `denId` (mặc định cùng cảnh `id`) */ denId?: string; children?: ReactNode};

/** Một cảnh ảnh AI: dựng trong [C(id), CE(denId ?? id)), máy chạy suốt khoảng đó, `children` là lớp phủ 2D vẽ trên ảnh (nằm trong CanhAnh nên tự mờ hết trước khi cảnh cắt) */
export const Phan = ({t, id, src, denId, children, ...p}: PhanProps) => {
  const den = CE(denId ?? id);
  return (
    <Cat t={t} tu={C(id)} den={den}>
      <CanhAnh t={t} src={anh(src)} coords="anh" aspect={3 / 2} start={C(id)} end={den} {...p}>
        {children}
      </CanhAnh>
    </Cat>
  );
};

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'Gan và ung thư gan là gì', 'Ai có nguy cơ cao hơn', 'Dấu hiệu cần để ý', 'Tầm soát và chẩn đoán', 'Điều trị ở mức tổng quát', 'Giữ gan khoẻ và khi nào đi khám', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;

/** Tên tệp ảnh theo nội dung (trong public/ung-thu-gan/anh/) */
export const IMG = {
  gan: '01-gan-binh-thuong.png',
  viTri: '02-gan-vi-tri.png',
  tieuThuy: '03-tieu-thuy-gan.png',
  teBao: '04-te-bao-bat-thuong.png',
  xoGan: '05-xo-gan.png',
  virus: '06-virus-viem-gan.png',
  nhiemMo: '07-gan-nhiem-mo.png',
  nguCoc: '08-ngu-coc-moc.png',
  sieuAm: '09-sieu-am-gan.png',
  xetNghiem: '10-xet-nghiem-mau.png',
  mri: '11-may-chup-mri.png',
  khoiU: '12-gan-co-khoi-u.png',
  doiNgu: '13-doi-ngu-y-te.png',
  vacXin: '14-tiem-vac-xin.png',
  ganImLang: '15-gan-im-lang.png',
  banKham: '16-ban-kham-bac-si.png',
  hanhLang: '17-hanh-lang-cap-cuu.png',
  traiDat: '18-trai-dat-dem-ca-moi.png',
} as const;

/** Thẻ kính nhẹ một dòng: biểu tượng + chữ (+ dòng phụ), hiện lúc `tu`. gach = gạch chéo lên biểu tượng. mau = MAU.do cho viền đỏ. */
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
        {phu && <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.7)), marginTop: 4, color: 'rgba(255,255,255,0.88)'}}>{phu}</Chu>}
      </div>
    </TheNhe>
  </Hien>
  );
};

/** Khối ảnh cắt có băng chữ ở đáy (một mắt xích trong chuỗi), hiện lúc `tu` */
export const Khoi = ({t, tu, x, y, w, h, src, pos = '50% 50%', zoom = 1.4, nhan, icon, sang = false, co: co0 = 40}: {t: number; tu: number; x: number; y: number; w: number; h: number; src: string; pos?: string; zoom?: number; nhan: string; icon?: string; sang?: boolean; co?: number}) => {
  const co = useCoChu()(co0);
  return (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <Mini src={src} pos={pos} zoom={zoom} t={t} tu={tu} troi={0.012} style={{width: '100%', height: '100%', borderRadius: 26, border: `4px solid ${sang ? MAU.ham : 'rgba(255,255,255,0.4)'}`, boxShadow: sang ? '0 0 34px rgba(255,179,71,0.35), 0 12px 34px rgba(0,0,0,0.5)' : '0 12px 34px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 16px', background: 'linear-gradient(to top, rgba(20,3,8,0.92) 55%, rgba(20,3,8,0))', color: '#fff', fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 14}}>
        {icon && <BieuTuong ten={icon} size={co + 18} color={sang ? MAU.ham : '#ffd9c2'} />}
        <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.15}}>{nhan}</Chu>
      </div>
    </Mini>
  </Hien>
  );
};

/** Mũi tên nối hai khối (hiện lúc `tu`) */
export const Mui = ({t, tu, x, y, size = 90}: {t: number; tu: number; x: number; y: number; size?: number}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y}}>
    <BieuTuong ten="nutChiSe" size={size} color="#fff" width={5} />
  </Hien>
);

/** Bước: thẻ cao có biểu tượng lớn, chữ và dòng phụ (dùng cho chuỗi 3 bước) */
export const BuocThe = ({t, tu, x, y, w, icon, text, phu, sang = false}: {t: number; tu: number; x: number; y: number; w: number; icon: string; text: string; phu?: string; sang?: boolean}) => {
  const cc = useCoChu();
  return (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
    <TheNhe sang={sang} style={{padding: '26px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center'}}>
      <BieuTuong ten={icon} size={110} color={MAU.ham} />
      <Chu style={{fontWeight: 800, fontSize: 42, lineHeight: 1.2}}>{text}</Chu>
      {phu && <Chu style={{fontWeight: 500, fontSize: cc(30), color: 'rgba(255,255,255,0.88)'}}>{phu}</Chu>}
    </TheNhe>
  </Hien>
  );
};
