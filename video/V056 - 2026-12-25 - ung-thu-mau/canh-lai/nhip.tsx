/* Nhịp cảnh bản 2 của V056: một cảnh lời đọc được cắt thành nhiều "ca" (shot) ngắn, mỗi ca một ảnh, đổi bằng cắt thẳng.
   Thẻ chữ nằm ở MỘT BÊN khung (bên `ben`), ảnh rõ chiếm bên kia: ảnh được lệch sang bên trống và có lớp tối dần chỉ ở phía thẻ.
   Thẻ đứng trong một lớp riêng (không đổi theo ca) nên giữ nguyên khi ảnh phía sau đổi. Mốc: moc.ts (không đặt số cứng theo giây). */
import type {ReactNode} from 'react';
import {CanhAnh, type CameraPose, type CanhAnhProps} from '../../src/common/canh-anh';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Cat, Hien, MAU} from '../../src/common/khuon-lai';
import {LopPhu} from '../../src/common/khuon-lai-dong';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {anh, C, CE, W} from './moc';

export type Ben = 'l' | 'r' | null;
/** Vị trí khối thẻ: bên trái hoặc bên phải khung 1920 (rộng 760 px, ảnh rõ chiếm phần còn lại) */
export const pn = (b: 'l' | 'r') => (b === 'l' ? {x: 60, w: 760} : {x: 1100, w: 760});

/** Mốc theo chữ trong cảnh, lùi `lui` giây để hình vào trước chữ một nhịp */
export const mw = (id: string, key: string, nth = 0, lui = 0.12) => W(id, key, nth) - lui;

/* Mẫu máy: [phóng đầu, phóng cuối, x đầu, x cuối, y đầu, y cuối] (x, y theo phân số khung). Đổi mẫu theo vị trí ca để các ca liền nhau không cùng hướng. */
const MAU_MAY: [number, number, number, number, number, number][] = [
  [1.16, 1.4, 0, 0, 0, 0],
  [1.4, 1.16, 0, 0, 0, 0],
  [1.24, 1.3, -0.045, 0.045, 0, 0],
  [1.24, 1.3, 0.045, -0.045, 0, 0],
  [1.18, 1.38, 0, 0.02, -0.035, 0.035],
  [1.36, 1.18, 0, -0.02, 0.035, -0.035],
];
const hat = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);

export type Ca = {
  /** giây bắt đầu ca (ca đầu bỏ trống = đầu cảnh) */
  tu?: number;
  anh: string;
  /** chọn mẫu máy 0..5, mặc định theo vị trí */
  may?: number;
  from?: CameraPose;
  to?: CameraPose;
  /** ghi đè bên có thẻ của ca này (null = ảnh toàn khung, không phủ tối) */
  ben?: Ben;
  dim?: number;
  blur?: number;
  moDau?: boolean;
  glow?: CanhAnhProps['glow'];
  callouts?: CanhAnhProps['callouts'];
  flows?: CanhAnhProps['flows'];
  /** lớp phủ riêng của ca (tự mờ trước khi cắt) */
  k?: ReactNode;
};

const Phu = ({b}: {b: 'l' | 'r'}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background:
        b === 'l'
          ? 'linear-gradient(90deg, rgba(20,4,9,0.9) 0%, rgba(20,4,9,0.86) 37%, rgba(20,4,9,0.4) 47%, rgba(20,4,9,0) 58%)'
          : 'linear-gradient(270deg, rgba(20,4,9,0.9) 0%, rgba(20,4,9,0.86) 37%, rgba(20,4,9,0.4) 47%, rgba(20,4,9,0) 58%)',
    }}
  />
);

/** Chớp sáng ấm rất ngắn ngay sau mỗi lần cắt (≈0,2 giây) để lần đổi ảnh rõ ràng với người xem */
const Choang = ({t, a, cuong}: {t: number; a: number; cuong: number}) => {
  const o = Math.max(0, cuong * (1 - (t - a) / 0.2));
  if (o <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, background: 'rgb(255,238,214)', opacity: o}} />;
};

/** Một chuỗi ca từ đầu cảnh `id` tới hết cảnh `denId` (mặc định cùng cảnh). `the` là lớp thẻ đứng yên qua các lần cắt. */
export const Chuoi = ({t, id, denId, ca, ben = null, nghiem = false, the}: {t: number; id: string; denId?: string; ca: Ca[]; ben?: Ben; nghiem?: boolean; the?: ReactNode}) => {
  const tu0 = C(id);
  const den = CE(denId ?? id);
  const bien = ca.map((c, i) => (i === 0 ? tu0 : (c.tu as number)));
  return (
    <>
      {ca.map((c, i) => {
        const a = bien[i];
        const b = i + 1 < ca.length ? bien[i + 1] : den;
        if (t < a || t >= b) return null;
        const bn = c.ben === undefined ? ben : c.ben;
        const m = MAU_MAY[c.may ?? (i + hat(c.anh)) % MAU_MAY.length];
        const he = nghiem ? 0.5 : 1;
        const dich = bn === 'l' ? 0.1 : bn === 'r' ? -0.1 : 0;
        const s0 = 1 + (m[0] - 1) * he;
        const s1 = 1 + (m[1] - 1) * he;
        const sMin = Math.max(Math.min(s0, s1), bn ? 1.2 : 1.1);
        const k = sMin / Math.min(s0, s1);
        const from: CameraPose = c.from ?? {scale: s0 * k, x: m[2] * he + dich, y: m[4] * he};
        const to: CameraPose = c.to ?? {scale: s1 * k, x: m[3] * he + dich, y: m[5] * he};
        return (
          <Cat key={i} t={t} tu={a} den={b}>
            <CanhAnh t={t} src={anh(c.anh)} coords="anh" aspect={3 / 2} start={a} end={b} from={from} to={to} parallax={nghiem ? 0.07 : 0.1} dim={c.dim} blur={c.blur} moDau={c.moDau} glow={c.glow} callouts={c.callouts} flows={c.flows}>
              {c.k}
            </CanhAnh>
            {bn && <Phu b={bn} />}
            <Choang t={t} a={a} cuong={nghiem ? 0.2 : 0.3} />
          </Cat>
        );
      })}
      {the && (
        <Cat t={t} tu={tu0} den={den}>
          <LopPhu t={t} den={den}>
            {the}
          </LopPhu>
        </Cat>
      )}
    </>
  );
};

/* ---------- thẻ trong khối thẻ một bên ---------- */
export type MucThe = {
  tu: number;
  den?: number;
  icon?: string;
  text: string;
  phu?: string;
  /** giây dòng phụ hiện (mặc định cùng thẻ) */
  phuTu?: number;
  sang?: boolean;
  /** độ mờ thẻ (dùng khi chỉ một thẻ được nhấn) */
  mo?: number;
  co?: number;
  gach?: boolean;
  /** màu viền đỏ */
  do?: boolean;
  /** chiều cao tự ước; đặt tay khi cần */
  h?: number;
  /** nền đặc */
  dac?: boolean;
};

const uoc = (m: MucThe, w: number, co: number) => {
  const wChu = w - 60 - (m.icon ? co + 40 + 24 : 0);
  const dong = Math.max(1, Math.ceil((m.text.length * co * 0.56) / wChu));
  let h = dong * co * 1.2 + 44;
  if (m.phu) {
    const cp = Math.round(co * 0.7);
    h += Math.max(1, Math.ceil((m.phu.length * cp * 0.56) / wChu)) * cp * 1.2 + 6;
  }
  return Math.ceil(Math.max(h, m.icon ? co + 84 : 0));
};

/** Khối thẻ xếp dọc một bên: chỗ của mọi thẻ đã được giữ sẵn nên thẻ hiện sau không đẩy thẻ trước. */
export const Xep = ({t, b, y = 190, gap = 22, muc, co: co0 = 38, x: xRieng, w: wRieng}: {t: number; b: 'l' | 'r'; y?: number; gap?: number; muc: MucThe[]; co?: number; /** đặt tay vị trí khi cần chia hai cột */ x?: number; w?: number}) => {
  const cc = useCoChu();
  const {x, w} = {x: xRieng ?? pn(b).x, w: wRieng ?? pn(b).w};
  let top = y;
  return (
    <>
      {muc.map((m, i) => {
        const co = cc(m.co ?? co0);
        const h = m.h ?? uoc(m, w, co);
        const y0 = top;
        top += h + gap;
        if (t < m.tu || (m.den !== undefined && t > m.den)) return null;
        return (
          <Hien key={i} t={t} tu={m.tu} den={m.den} dy={0} style={{position: 'absolute', left: x, top: y0, width: w}}>
            <div style={{opacity: m.mo ?? 1}}>
              <TheNhe sang={m.sang} style={{padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 24, borderColor: m.do ? MAU.do : undefined, background: m.sang ? 'rgba(54,12,22,0.86)' : 'rgba(26,5,10,0.8)'}}>
                {m.icon && (
                  <div style={{position: 'relative', width: co + 40, height: co + 40, flexShrink: 0}}>
                    <BieuTuong ten={m.icon} size={co + 40} color={m.do ? MAU.do : MAU.ham} />
                    {m.gach && <GachCheo size={co + 40} />}
                  </div>
                )}
                <div>
                  <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{m.text}</Chu>
                  {m.phu && (
                    <div style={{opacity: m.phuTu === undefined ? 1 : Math.max(0, Math.min(1, (t - m.phuTu) / 0.4))}}>
                      <Chu style={{fontWeight: 500, fontSize: Math.round(co * 0.7), marginTop: 4, color: 'rgba(255,255,255,0.88)'}}>{m.phu}</Chu>
                    </div>
                  )}
                </div>
              </TheNhe>
            </div>
          </Hien>
        );
      })}
    </>
  );
};
