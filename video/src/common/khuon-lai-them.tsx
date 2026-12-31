/* Thành phần thêm cho khuôn lai, dùng cho video dài (V050, V054): ô ảnh cắt (Mini), lưới ô ảnh có chữ (LuoiAnh), thẻ kính nhẹ (TheNhe),
   thước đo chia đoạn (ThuocDo), thẻ số lớn (SoLon), số đếm lên (dem). Mục đích: khung luôn có hình dày (ảnh AI cắt gần trong ô,
   không chỉ thẻ chữ trên nền tối). Mọi thành phần nhận `t` = GIÂY TUYỆT ĐỐI như khuon-lai.tsx. Ảnh nhận đường dẫn tính từ video/public (staticFile). */
import type {CSSProperties, ReactNode} from 'react';
import {Img, staticFile} from 'remotion';
import {P} from '../timeline';
import {BieuTuong} from './bieu-tuong';
import {Chu, useCoChu} from './chu-the';
import {Hien, MAU} from './khuon-lai';
import {FONT} from './overlays';

/** Số đếm từ 0 đến `den` trong `dai` giây kể từ `tu` (làm mượt), làm tròn `thapPhan` chữ số */
export const dem = (t: number, tu: number, dai: number, den: number, thapPhan = 0) => {
  const v = den * P(t, tu, dai);
  const k = Math.pow(10, thapPhan);
  return Math.round(v * k) / k;
};
/** Định dạng số kiểu Việt Nam (dấu phẩy thập phân) */
export const so = (v: number, thapPhan = 0) => v.toLocaleString('vi-VN', {minimumFractionDigits: thapPhan, maximumFractionDigits: thapPhan});

/** Thẻ kính nhẹ: nền tối mờ 50 % nên ảnh phía sau vẫn thấy rõ chi tiết (khác `The` của khuon-lai.tsx, nền gần đặc) */
export const TheNhe = ({children, style, sang = false}: {children: ReactNode; style?: CSSProperties; sang?: boolean}) => (
  <div
    style={{
      background: sang ? 'rgba(54,12,22,0.62)' : 'rgba(26,5,10,0.5)',
      border: `3px solid ${sang ? MAU.ham : 'rgba(255,255,255,0.3)'}`,
      borderRadius: 28,
      boxShadow: sang ? '0 0 34px rgba(255,179,71,0.3), 0 10px 30px rgba(0,0,0,0.4)' : '0 10px 30px rgba(0,0,0,0.4)',
      color: '#fff',
      fontFamily: FONT,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Ảnh cắt gần trong một ô: `pos` = điểm giữa vùng cắt (phần trăm của ảnh gốc, "62% 45%"), `zoom` ≥ 1 phóng quanh điểm đó,
 *  `troi` > 0 thì ảnh chầm chậm phóng thêm theo thời gian (`t` tính từ `tu`) để ô không đứng yên */
export const Mini = ({src, pos = '50% 50%', zoom = 1.4, t = 0, tu = 0, troi = 0, style, children}: {src: string; pos?: string; zoom?: number; t?: number; tu?: number; troi?: number; style?: CSSProperties; children?: ReactNode}) => (
  <div style={{position: 'relative', overflow: 'hidden', ...style}}>
    <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transformOrigin: pos, transform: `scale(${zoom + troi * Math.max(0, t - tu)})`}} />
    {children}
  </div>
);

export type MucAnh = {src: string; pos?: string; zoom?: number; tieuDe: string; phu?: string; bieuTuong?: string; /** giây ô hiện và sáng lên */ t: number};
/** Lưới ô ảnh: mỗi ô là một ảnh cắt gần kèm băng chữ ở đáy; ô đang nói sáng viền hổ phách, ô trước mờ nhẹ. Ô hiện lúc `t` của nó. */
export const LuoiAnh = ({t, muc, cot, vung = {x: 90, y: 150, w: 1740, h: 760}, co = 38, hetLuc = Infinity}: {t: number; muc: MucAnh[]; cot: number; vung?: {x: number; y: number; w: number; h: number}; co?: number; hetLuc?: number}) => {
  const hang = Math.ceil(muc.length / cot);
  const gap = 26;
  const cw = (vung.w - gap * (cot - 1)) / cot;
  const ch = (vung.h - gap * (hang - 1)) / hang;
  const dang = muc.reduce((k, m, i) => (t >= m.t ? i : k), -1);
  const cc = useCoChu();
  co = cc(co);
  return (
    <>
      {muc.map((m, i) => {
        if (t < m.t) return null;
        const r = Math.floor(i / cot);
        const c = i % cot;
        const trongHang = Math.min(cot, muc.length - r * cot);
        const lech = ((cot - trongHang) * (cw + gap)) / 2;
        const vao = P(t, m.t, 0.45);
        const sang = i === dang && t < hetLuc;
        return (
          <div key={i} style={{position: 'absolute', left: vung.x + lech + c * (cw + gap), top: vung.y + r * (ch + gap), width: cw, height: ch, opacity: (sang ? 1 : 0.72) * vao, transform: `translateY(${(1 - vao) * 30}px) scale(${sang ? 1.025 : 1})`}}>
            <Mini src={m.src} pos={m.pos} zoom={m.zoom ?? 1.5} t={t} tu={m.t} troi={0.012} style={{width: '100%', height: '100%', borderRadius: 26, border: `4px solid ${sang ? MAU.ham : 'rgba(255,255,255,0.35)'}`, boxShadow: sang ? '0 0 34px rgba(255,179,71,0.35), 0 12px 34px rgba(0,0,0,0.5)' : '0 12px 34px rgba(0,0,0,0.5)'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 16px', background: 'linear-gradient(to top, rgba(20,3,8,0.92) 55%, rgba(20,3,8,0))', color: '#fff', fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 16}}>
                {m.bieuTuong && <BieuTuong ten={m.bieuTuong} size={co + 20} color={sang ? MAU.ham : '#ffd9c2'} />}
                <div>
                  <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.15}}>{m.tieuDe}</Chu>
                  {m.phu && <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.68)), lineHeight: 1.25, marginTop: 4, color: 'rgba(255,255,255,0.88)'}}>{m.phu}</Chu>}
                </div>
              </div>
            </Mini>
          </div>
        );
      })}
    </>
  );
};

export type DoanThuoc = {/** đầu và cuối đoạn, phân số chiều dài thước (0..1) */ tu: number; den: number; mau: string; nhan: string; phu?: string; /** giây đoạn hiện */ t: number};
export type MocThuoc = {v: number; nhan: string; t: number};
/** Thước đo ngang chia đoạn màu (ví dụ eGFR): đoạn hiện dần theo lời, mốc số phía trên, con trỏ trượt từ `tuV` đến `denV` (phân số) trong `dai` giây kể từ `t0`.
 *  Vị trí (x, y) là góc trái trên của thanh; chữ nhãn đặt dưới thanh. */
export const ThuocDo = ({t, x, y, w, h = 96, doan, moc = [], con, co = 40}: {t: number; x: number; y: number; w: number; h?: number; doan: DoanThuoc[]; moc?: MocThuoc[]; con?: {tuV: number; denV: number; t0: number; dai: number}; co?: number}) => {
  const cp = con ? con.tuV + (con.denV - con.tuV) * P(t, con.t0, con.dai) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <div style={{position: 'absolute', inset: -14, borderRadius: 34, background: 'rgba(26,5,10,0.5)', border: '3px solid rgba(255,255,255,0.25)'}} />
      {doan.map((d, i) => {
        const vao = P(t, d.t, 0.45);
        if (vao <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: d.tu * w, width: (d.den - d.tu) * w, top: 0, height: h, opacity: vao}}>
            <div style={{position: 'absolute', inset: '0 2px', background: d.mau, borderRadius: i === 0 ? '24px 6px 6px 24px' : i === doan.length - 1 ? '6px 24px 24px 6px' : 6, transform: `scaleX(${vao})`, transformOrigin: 'left', boxShadow: `0 0 26px ${d.mau}66`}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: h + 26, textAlign: 'center', fontFamily: FONT, color: '#fff', textShadow: '0 2px 10px #000'}}>
              <div style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{d.nhan}</div>
              {d.phu && <div style={{fontWeight: 600, fontSize: Math.max(30, Math.round(co * 0.72)), color: 'rgba(255,255,255,0.88)', marginTop: 4}}>{d.phu}</div>}
            </div>
          </div>
        );
      })}
      {moc.map((m, i) => {
        const vao = P(t, m.t, 0.4);
        if (vao <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: m.v * w - 60, width: 120, top: -78, textAlign: 'center', opacity: vao, fontFamily: FONT, color: '#fff', fontWeight: 900, fontSize: co + 14, textShadow: '0 2px 10px #000'}}>
            {m.nhan}
            <div style={{position: 'absolute', left: 58, top: co + 28, width: 4, height: 62, background: '#fff', borderRadius: 2}} />
          </div>
        );
      })}
      {con && t >= con.t0 - 0.2 && (
        <div style={{position: 'absolute', left: cp * w - 34, top: -30, width: 68, opacity: P(t, con.t0 - 0.2, 0.3)}}>
          <svg width={68} height={h + 40} viewBox={`0 0 68 ${h + 40}`}>
            <path d="M8 4 H60 L34 38 Z" fill="#fff" stroke={MAU.ham} strokeWidth={4} strokeLinejoin="round" />
            <rect x={30} y={30} width={8} height={h + 10} rx={4} fill="#fff" />
          </svg>
        </div>
      )}
    </div>
  );
};

/** Thẻ số lớn đặt ở vị trí tuỳ ý (nửa khung), nền kính nhẹ để ảnh phía sau vẫn thấy; `so` là chuỗi đã định dạng (xem `dem`, `so`) */
export const SoLon = ({t, tu, den, so: soText, donVi, moTa, phu, x = 900, y = 190, w = 960, mauSo = MAU.ham, co = 190}: {t: number; tu: number; den?: number; so: string; donVi?: string; moTa: string; phu?: string; x?: number; y?: number; w?: number; mauSo?: string; co?: number}) => (
  <Hien t={t} tu={tu} den={den} dy={30} style={{position: 'absolute', left: x, top: y, width: w}}>
    <TheNhe sang style={{padding: '30px 40px', textAlign: 'center'}}>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 20}}>
        <span style={{fontWeight: 900, fontSize: co, lineHeight: 1, color: mauSo, textShadow: '0 4px 20px rgba(0,0,0,0.6)'}}>{soText}</span>
        {donVi && <span style={{fontWeight: 800, fontSize: Math.round(co * 0.36), color: '#fff'}}>{donVi}</span>}
      </div>
      <Chu style={{fontWeight: 800, fontSize: 46, lineHeight: 1.25, marginTop: 12}}>{moTa}</Chu>
      {phu && <Chu style={{fontWeight: 500, fontSize: 32, lineHeight: 1.3, marginTop: 10, color: 'rgba(255,255,255,0.88)'}}>{phu}</Chu>}
    </TheNhe>
  </Hien>
);

/** Chữ lớn trên ảnh (tiêu đề cảnh) có bóng đậm cho dễ đọc, hiện lúc 	u */
export const TieuDe = ({t, tu, den, text, top = 150, co = 56, color = '#fff', style}: {t: number; tu: number; den?: number; text: string; top?: number; co?: number; color?: string; style?: CSSProperties}) => (
  <Hien t={t} tu={tu} den={den} dy={0} style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: FONT, color, fontWeight: 900, fontSize: co, textShadow: '0 3px 14px #000, 0 0 30px rgba(0,0,0,0.8)', ...style}}>
    {text}
  </Hien>
);