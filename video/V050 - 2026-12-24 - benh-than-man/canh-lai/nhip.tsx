/* Nhịp cảnh bản 2 của V050: một cảnh lời đọc được cắt thành nhiều "ca" (shot) ngắn, mỗi ca một ảnh, đổi bằng cắt thẳng.
   Thẻ chữ nằm ở MỘT BÊN khung (bên `ben`), ảnh rõ chiếm bên kia: ảnh được lệch sang bên trống và có lớp tối dần chỉ ở phía thẻ.
   Thẻ đứng trong một lớp riêng (không đổi theo ca) nên giữ nguyên khi ảnh phía sau đổi. Mốc: moc.ts (không đặt số cứng theo giây). */
import type {ReactNode} from 'react';
import {CanhAnh, type CameraPose, type CanhAnhProps} from '../../src/common/canh-anh';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Cat, Hien, MAU} from '../../src/common/khuon-lai';
import {LopPhu} from '../../src/common/khuon-lai-dong';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {P} from '../../src/timeline';
import {KHUNG, type Khung} from './khung';
import {anh, C, CE, W} from './moc';

export type Ben = 'l' | 'r' | null;
/** Vị trí khối thẻ: bên trái hoặc bên phải khung 1920 (rộng 760 px, ảnh rõ chiếm phần còn lại) */
export const pn = (b: 'l' | 'r') => (b === 'l' ? {x: 60, w: 760} : {x: 1100, w: 760});

/** Mốc theo chữ trong cảnh, lùi `lui` giây để hình vào trước chữ một nhịp */
export const mw = (id: string, key: string, nth = 0, lui = 0.12) => W(id, key, nth) - lui;

/* Máy mỗi ca chỉ MỘT kiểu chuyển động, chạy đều (tuyến tính), không xoay, không parallax:
   - đẩy vào hoặc lùi ra 1,5–3 %/s (độ phóng tối đa 1,15);
   - lia ngang ≤2,5 % khung mỗi giây, tổng ≤0,06, luôn theo một chiều nên hai ca liền nhau không lia ngược chiều.
   Ca có thẻ thì ảnh dịch tối đa 0,04 sang bên trống, kèm độ phóng ≥1,08 để không lộ mép; ca có thẻ không lia. */
type Kieu = 'day' | 'lui' | 'lia';
const TRAN = 1.15;
const hat = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
const kep = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export const mayCa = (d: number, bn: Ben, kieu: Kieu): {from: CameraPose; to: CameraPose} => {
  const dich = bn === 'l' ? 0.04 : bn === 'r' ? -0.04 : 0;
  if (kieu === 'lia' && !bn) {
    const tong = Math.min(0.06, 0.025 * d);
    return {from: {scale: 1.08, x: tong / 2}, to: {scale: 1.08, x: -tong / 2}};
  }
  const s0 = bn ? 1.08 : 1.04;
  const nhanh = kep(0.1 / d, 0.015, 0.03);
  const s1 = Math.min(TRAN, s0 + nhanh * d, bn ? s0 + 0.07 : TRAN);
  const [a, b] = kieu === 'lui' ? [s1, s0] : [s0, s1];
  return {from: {scale: a, x: dich}, to: {scale: b, x: dich}};
};

/* Ảnh vẽ chủ thể lệch một phần ba trên nền trơn: phóng và đặt lại để chủ thể lớn hơn mà không bị cắt (khung.ts). */
const khungLai = (k: Khung, luc: number, d: number): CameraPose => {
  const nhanh = kep(0.08 / d, 0.012, 0.025);
  return {scale: k.s * (1 + Math.min(0.1, nhanh * luc)), x: k.x, y: k.y};
};

export type Ca = {
  /** giây bắt đầu ca (ca đầu bỏ trống = đầu cảnh) */
  tu?: number;
  anh: string;
  /** ghi đè bên có thẻ của ca này (null = ảnh toàn khung, không phủ tối) */
  ben?: Ben;
  /** lớp tối phía thẻ chỉ hiện từ mốc này (khi thẻ đến muộn trong một ca dài) */
  phuTu?: number;
  /** ca mở video: độ phóng 1,0 → 1,05, đẩy chậm */
  dau?: boolean;
  dim?: number;
  blur?: number;
  /** đưa điểm này của ảnh về giữa khung (trong giới hạn độ phóng), dùng khi một ảnh được cắt khung khác */
  at?: {x: number; y: number};
  glow?: CanhAnhProps['glow'];
  callouts?: CanhAnhProps['callouts'];
  flows?: CanhAnhProps['flows'];
  /** lớp phủ riêng của ca (tự mờ trước khi cắt) */
  k?: ReactNode;
};

/** Lớp tối phía thẻ: 0,78 ở mép, 0,55 ở 30 % khung, về 0 ở 45 % */
const Phu = ({b, tu, t, rong = false}: {b: 'l' | 'r'; tu?: number; t: number; /** sơ đồ rộng 2/3 khung */ rong?: boolean}) => {
  const hien = tu === undefined ? 1 : P(t, tu, 0.4);
  if (hien <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: hien,
        background: `linear-gradient(${b === 'l' ? 90 : 270}deg, ${rong ? 'rgba(20,4,9,0.85) 0%, rgba(20,4,9,0.7) 56%, rgba(20,4,9,0) 70%' : 'rgba(20,4,9,0.78) 0%, rgba(20,4,9,0.55) 30%, rgba(20,4,9,0) 45%'})`,
      }}
    />
  );
};

/** Giây hoà tan khi vào chương mới (18 khung ở 30 fps) */
const HOA_TAN = 0.6;

/** Một chuỗi ca từ đầu cảnh `id` tới hết cảnh `denId` (mặc định cùng cảnh). `the` là lớp thẻ đứng yên qua các lần cắt.
 *  Trong chương: cắt thẳng. Vào chương mới: `vao` cho ca đầu hoà tan 18 khung lên trên ca cuối của chương trước, ca cuối đó khai `keo` để còn ở dưới 18 khung (hình đổi sau lời chương cũ 0,4 giây, xem moc.ts). */
export const Chuoi = ({t, id, denId, ca, ben = null, vao = false, keo = false, the, ruyBang, rong = false}: {rong?: boolean; t: number; id: string; denId?: string; ca: Ca[]; ben?: Ben; vao?: boolean; keo?: boolean; the?: ReactNode; /** ruy băng tên chương: vẽ trên cùng, không bị lớp tối phía thẻ che */ ruyBang?: ReactNode}) => {
  const tu0 = C(id);
  const den = CE(denId ?? id);
  const bien = ca.map((c, i) => (i === 0 ? tu0 : (c.tu as number)));
  return (
    <>
      {ca.map((c, i) => {
        const a = bien[i];
        const b = i + 1 < ca.length ? bien[i + 1] : den;
        const duoi = keo && i === ca.length - 1 ? HOA_TAN : 0;
        if (t < a || t >= b + duoi) return null;
        const bn = c.ben === undefined ? ben : c.ben;
        // ca cuối của chương cũ: máy vẫn chạy tiếp trong lúc hoà tan nên hình không đứng lại
        const d = b + duoi - a;
        const kieu: Kieu = bn ? ((i + hat(c.anh)) % 2 ? 'day' : 'lui') : (['day', 'lia', 'lui'] as const)[(i + hat(c.anh)) % 3];
        const m0 = c.dau ? {from: {scale: 1.0, x: 0}, to: {scale: 1.05, x: 0}} : mayCa(d, bn, c.at && kieu === 'lia' ? 'day' : kieu);
        const k = c.at ? undefined : KHUNG[c.anh];
        const m = c.at
          ? {from: {scale: m0.from.scale, at: c.at}, to: {scale: m0.to.scale, at: c.at}}
          : k
            ? {from: khungLai(k, kieu === 'lui' ? d : 0, d), to: khungLai(k, kieu === 'lui' ? 0 : d, d)}
            : m0;
        const mo = vao && i === 0 ? kep((t - a) / HOA_TAN, 0, 1) : 1;
        return (
          <Cat key={i} t={t} tu={a} den={b + duoi}>
            <div style={{position: 'absolute', inset: 0, opacity: mo}}>
              <CanhAnh t={t} src={anh(c.anh)} coords="anh" aspect={3 / 2} start={a} end={b + duoi} from={m.from} to={m.to} parallax={false} tuyenTinh dim={c.dim} blur={c.blur} glow={c.glow} callouts={c.callouts} flows={c.flows}>
                {c.k}
              </CanhAnh>
              {bn && <Phu b={bn} tu={c.phuTu} t={t} rong={rong} />}
            </div>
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
      {ruyBang && (
        <Cat t={t} tu={tu0} den={den}>
          {ruyBang}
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

/** Danh sách dài hơn 3 dòng: tối đa 3 dòng cùng lúc; khi dòng kế tiếp tới thì dòng cũ nhất mờ đi và cả khối trượt lên một bậc. */
export const Cuon = ({t, b, y, muc, den, co: co0 = 38, gap = 22, w: rong}: {t: number; b: 'l' | 'r'; y: number; muc: MucThe[]; den?: number; co?: number; gap?: number; w?: number}) => {
  const cc = useCoChu();
  if (den !== undefined && t > den) return null;
  const o = pn(b);
  const x = o.x;
  const w = rong ?? o.w;
  const cao = muc.map((m) => m.h ?? uoc(m, w, cc(m.co ?? co0)));
  const roi = muc.map((_, i) => (i + 3 < muc.length ? P(t, muc[i + 3].tu, 0.3) : 0));
  const cuon = muc.reduce((a, _, i) => a + (cao[i] + gap) * roi[i], 0);
  let top = y;
  return (
    <>
      {muc.map((m, i) => {
        const y0 = top;
        top += cao[i] + gap;
        if (t < m.tu || roi[i] >= 1) return null;
        return (
          <div key={i} style={{opacity: 1 - roi[i]}}>
            <Xep t={t} b={b} y={y0 - cuon} co={m.co ?? co0} x={x} w={w} muc={[{...m, h: cao[i], den: undefined}]} />
          </div>
        );
      })}
    </>
  );
};
