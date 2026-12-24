/* Bộ dựng dùng chung cho video "khuôn lai" (ảnh AI tả thực + đồ hoạ 2D). Cách dùng, quy ước và ví dụ: plans/reports/khuon-lai-cach-dung-261224.md
   Mọi thành phần nhận `t` = GIÂY TUYỆT ĐỐI trong video và tự ẩn ngoài khoảng của nó, nên một cảnh chỉ là một khối JSX đặt trong `<Cat tu den>`.
   Hình ảnh AI luôn đi qua CanhAnh (thẻ "Ảnh minh họa"). Ở đây chỉ có phần 2D: thẻ kính tối, lưới biểu tượng, danh sách tick, số liệu lớn,
   hàng người, ruy băng chương, màn kết ngang. Khung dọc dùng BigLabel/Captions của overlays.tsx, khung ngang dùng các thẻ này + Captions wide. */
import type {CSSProperties, ReactNode} from 'react';
import {spring, useVideoConfig} from 'remotion';
import {FPS, P} from '../timeline';
import {BieuTuong, GachCheo} from './bieu-tuong';
import {SAFE} from './layout';
import {BigLabel, FONT, NAVY, ORANGE} from './overlays';

export const MAU = {nen: '#1a0508', ruou: '#4a0d1c', ham: '#FFB347', do: '#ff5a4d', vang: '#FFC93C', trang: '#ffffff', kem: '#fbf1e1', xanh: '#7fd6ff', navy: NAVY, cam: ORANGE};

/** Ẩn/hiện theo khoảng [tu, den] (giây), mờ vào 0,35 giây và mờ ra 0,3 giây, trượt lên nhẹ lúc vào. Ngoài khoảng trả null (không tốn dựng). */
export const Hien = ({t, tu, den = Infinity, dy = 22, style, children}: {t: number; tu: number; den?: number; dy?: number; style?: CSSProperties; children: ReactNode}) => {
  if (t < tu || t > den) return null;
  const vao = P(t, tu, 0.35);
  const ra = Number.isFinite(den) ? P(t, den - 0.3, 0.3) : 0;
  return <div style={{opacity: vao * (1 - ra), transform: `translateY(${(1 - vao) * dy}px)`, ...style}}>{children}</div>;
};

/** Một cảnh: chỉ dựng trong [tu, den) giây. Dùng để bọc cả cảnh (ảnh + thẻ) cho chắc không dựng thừa. */
export const Cat = ({t, tu, den, children}: {t: number; tu: number; den: number; children: ReactNode}) => (t >= tu && t < den ? <>{children}</> : null);

/** Phủ kem/tối mờ ở ranh giữa hai cảnh để cắt không giật (`mo` giây ở mỗi phía của mốc `at`) */
export const MoCat = ({t, at, mo = 0.25, mau = '#1a0508'}: {t: number; at: number; mo?: number; mau?: string}) => {
  const a = t < at ? P(t, at - mo, mo) : 1 - P(t, at, mo);
  return a > 0 ? <div style={{position: 'absolute', inset: 0, background: mau, opacity: a * 0.85}} /> : null;
};

/* ---------- thẻ kính tối ---------- */
export const The = ({children, style, sang = false, mo = 1, nhe = false}: {children: ReactNode; style?: CSSProperties; /** viền hổ phách, nổi bật */ sang?: boolean; /** độ mờ cả thẻ */ mo?: number; /** nền kính nhẹ (ảnh phía sau còn thấy chi tiết) */ nhe?: boolean}) => (
  <div
    style={{
      background: nhe ? (sang ? 'rgba(54,12,22,0.62)' : 'rgba(26,5,10,0.5)') : sang ? 'rgba(54,12,22,0.9)' : 'rgba(26,5,10,0.78)',
      border: `3px solid ${sang ? MAU.ham : 'rgba(255,255,255,0.16)'}`,
      borderRadius: 32,
      boxShadow: sang ? '0 0 38px rgba(255,179,71,0.35), 0 14px 40px rgba(0,0,0,0.45)' : '0 14px 40px rgba(0,0,0,0.45)',
      color: '#fff',
      fontFamily: FONT,
      opacity: mo,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Nhãn nhỏ dạng viên thuốc ở trên cùng (chặng, chương) */
export const Vien = ({text, so, style}: {text: string; /** số trong vòng tròn bên trái (không có thì bỏ vòng tròn) */ so?: string | number; style?: CSSProperties}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, background: 'rgba(26,5,10,0.82)', border: `3px solid ${MAU.ham}`, borderRadius: 999, padding: so === undefined ? '12px 36px' : '10px 40px 10px 12px', fontFamily: FONT, fontWeight: 800, fontSize: 46, color: '#fff', letterSpacing: 1, boxShadow: '0 10px 30px rgba(0,0,0,0.45)', ...style}}>
    {so !== undefined && <div style={{width: 64, height: 64, borderRadius: '50%', background: MAU.ham, color: '#3a0a12', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 900}}>{so}</div>}
    {text}
  </div>
);

/** Dòng nguồn nhỏ, góc dưới phải trên phụ đề (khung ngang) hoặc ngay trên phụ đề (khung dọc) */
export const Nguon = ({t, tu, den, text}: {t: number; tu: number; den?: number; text: string}) => {
  const {width: w, height: h} = useVideoConfig();
  const vertical = h > w;
  return (
    <Hien t={t} tu={tu} den={den} dy={8} style={vertical ? {position: 'absolute', left: 50, right: SAFE.rightMargin, top: SAFE.captionTop - 52, textAlign: 'center'} : {position: 'absolute', right: 56, bottom: 150, textAlign: 'right'}}>
      <span style={{fontFamily: FONT, fontWeight: 600, fontSize: vertical ? 28 : 26, color: 'rgba(255,255,255,0.78)', background: 'rgba(26,5,10,0.55)', padding: '4px 16px', borderRadius: 14}}>Nguồn: {text}</span>
    </Hien>
  );
};

/* ---------- lưới thẻ biểu tượng (khung ngang) ---------- */
export type MucLuoi = {bieuTuong: string; tieuDe: string; phu?: string; /** giây thẻ hiện và sáng lên */ t: number; mauBieuTuong?: string; gachCheo?: boolean};

/** Lưới thẻ biểu tượng: thẻ hiện lúc `t` của nó, thẻ đang nói sáng (viền hổ phách, phóng nhẹ), thẻ còn lại mờ 45 %.
 *  `hetLuc` = giây thẻ cuối hết sáng (mặc định sáng tới hết cảnh). `vung` = {x, y, w, h} vùng đặt lưới (mặc định giữa khung ngang, chừa phụ đề). */
export const LuoiThe = ({t, muc, cot, hetLuc = Infinity, vung = {x: 140, y: 150, w: 1640, h: 740}, cao, kieu = 'doc', co = 40, nhe = false}: {t: number; muc: MucLuoi[]; cot: number; nhe?: boolean; hetLuc?: number; vung?: {x: number; y: number; w: number; h: number}; cao?: number; /** doc: biểu tượng trên, chữ dưới; ngang: biểu tượng trái, chữ phải (cột hẹp) */ kieu?: 'doc' | 'ngang'; /** cỡ chữ tiêu đề */ co?: number}) => {
  const hang = Math.ceil(muc.length / cot);
  const gap = 34;
  const cw = (vung.w - gap * (cot - 1)) / cot;
  const ch = cao ?? (vung.h - gap * (hang - 1)) / hang;
  const dang = muc.reduce((k, m, i) => (t >= m.t ? i : k), -1);
  const ico = kieu === 'doc' ? 104 : 84;
  return (
    <>
      {muc.map((m, i) => {
        const r = Math.floor(i / cot);
        const c = i % cot;
        // hàng cuối ít thẻ hơn thì căn giữa
        const trongHang = Math.min(cot, muc.length - r * cot);
        const lech = ((cot - trongHang) * (cw + gap)) / 2;
        const hienRoi = t >= m.t;
        const laDang = i === dang && t < hetLuc;
        const vao = P(t, m.t, 0.4);
        if (!hienRoi) return null;
        return (
          <div key={i} style={{position: 'absolute', left: vung.x + lech + c * (cw + gap), top: vung.y + r * (ch + gap), width: cw, height: ch, opacity: (laDang ? 1 : 0.45) * vao, transform: `translateY(${(1 - vao) * 26}px) scale(${laDang ? 1.035 : 1})`}}>
            <The nhe={nhe} sang={laDang} style={{width: '100%', height: '100%', display: 'flex', flexDirection: kieu === 'doc' ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: kieu === 'doc' ? 14 : 28, padding: '0 28px', textAlign: kieu === 'doc' ? 'center' : 'left'}}>
              <div style={{position: 'relative', width: ico, height: ico, flexShrink: 0}}>
                <BieuTuong ten={m.bieuTuong} size={ico} color={m.mauBieuTuong ?? (laDang ? MAU.ham : '#ffd9c2')} />
                {m.gachCheo && <GachCheo size={ico} />}
              </div>
              <div>
                <div style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{m.tieuDe}</div>
                {m.phu && <div style={{fontWeight: 500, fontSize: Math.round(co * 0.7), lineHeight: 1.3, marginTop: 6, color: 'rgba(255,255,255,0.82)'}}>{m.phu}</div>}
              </div>
            </The>
          </div>
        );
      })}
    </>
  );
};

/* ---------- danh sách tick (khung ngang) ---------- */
export type DongTick = {text: string; t: number; bieuTuong?: string};
/** Thẻ lớn có tiêu đề và các dòng tick hiện lần lượt theo lời. `mau` = màu viền/tiêu đề ('ham' mặc định, 'do' cho cấp cứu). */
export const DanhSachTick = ({t, tieuDe, dong, x = 360, y = 160, w = 1200, mau = 'ham', co = 44, nhe = false}: {t: number; nhe?: boolean; tieuDe: string; dong: DongTick[]; x?: number; y?: number; w?: number; mau?: 'ham' | 'do'; co?: number}) => {
  const m = mau === 'do' ? MAU.do : MAU.ham;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      <The nhe={nhe} style={{padding: '30px 44px', borderColor: m}}>
        <div style={{fontWeight: 900, fontSize: co + 8, color: m, marginBottom: 18, lineHeight: 1.2}}>{tieuDe}</div>
        {dong.map((d, i) => {
          const hien = P(t, d.t, 0.35);
          const sang = t >= d.t && (i === dong.length - 1 || t < dong[i + 1].t);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '12px 0', opacity: hien * (sang ? 1 : 0.7), transform: `translateX(${(1 - hien) * 40}px)`, borderTop: i ? '2px solid rgba(255,255,255,0.1)' : 'none'}}>
              <div style={{width: 58, height: 58, borderRadius: '50%', border: `3px solid ${m}`, background: sang ? m : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                {d.bieuTuong ? <BieuTuong ten={d.bieuTuong} size={34} color={sang ? '#2a0810' : m} /> : <BieuTuong ten="tick" size={34} color={sang ? '#2a0810' : m} width={6} />}
              </div>
              <div style={{fontWeight: 700, fontSize: co, lineHeight: 1.25}}>{d.text}</div>
            </div>
          );
        })}
      </The>
    </div>
  );
};

/* ---------- số liệu lớn (khung ngang) ---------- */
export const TheSo = ({t, tu, den, so, donVi, moTa, phu, mauSo = MAU.ham, trai = 0, top = 190}: {t: number; tu: number; den?: number; so: string; donVi?: string; moTa: string; phu?: string; mauSo?: string; /** dịch tâm thẻ sang trái (px) */ trai?: number; /** mép trên (px) */ top?: number}) => (
  <Hien t={t} tu={tu} den={den} dy={30} style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', transform: `translateX(${-trai}px)`}}>
    <The style={{padding: '40px 80px', textAlign: 'center', minWidth: 1100}}>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 24}}>
        <span style={{fontWeight: 900, fontSize: 230, lineHeight: 1, color: mauSo}}>{so}</span>
        {donVi && <span style={{fontWeight: 800, fontSize: 80, color: '#fff'}}>{donVi}</span>}
      </div>
      <div style={{fontWeight: 800, fontSize: 52, lineHeight: 1.25, marginTop: 14}}>{moTa}</div>
      {phu && <div style={{fontWeight: 500, fontSize: 32, lineHeight: 1.3, marginTop: 14, color: 'rgba(255,255,255,0.8)'}}>{phu}</div>}
    </The>
  </Hien>
);

/* ---------- hàng người ---------- */
export type NguoiTrangThai = 'thuong' | 'khoi' | 'sang' | 'mo' | 'hoi';
/** Hàng `n` biểu tượng người. `trangThai(i, t)` quyết định từng người: thuong = trắng, khoi = xám khói (từng hút), sang = hổ phách, mo = rất mờ, hoi = mờ kèm dấu hỏi. */
export const HangNguoi = ({t, tu, den, n, trangThai, y = 400, co = 150, khoang = 60, cx = 960}: {t: number; tu: number; den?: number; n: number; trangThai: (i: number, t: number) => NguoiTrangThai; y?: number; co?: number; khoang?: number; /** tâm hàng theo x (px) */ cx?: number}) => (
  <Hien t={t} tu={tu} den={den} dy={20} style={{position: 'absolute', left: cx - 1000, width: 2000, top: y, display: 'flex', justifyContent: 'center', gap: khoang}}>
    {Array.from({length: n}, (_, i) => {
      const s = trangThai(i, t);
      const mau = {thuong: '#ffffff', khoi: '#a9a29c', sang: MAU.ham, mo: '#ffffff', hoi: '#ffffff'}[s];
      const mo = {thuong: 1, khoi: 1, sang: 1, mo: 0.25, hoi: 0.35}[s];
      return (
        <div key={i} style={{position: 'relative', width: co, height: co, opacity: mo}}>
          <BieuTuong ten="nguoi" size={co} color={mau} width={s === 'sang' ? 4.5 : 3.5} />
          {s === 'khoi' && (
            <div style={{position: 'absolute', left: co * 0.1, top: -co * 0.22, width: co * 0.8}}>
              <BieuTuong ten="khoi" size={co * 0.8} color="#cfc8c2" width={3} />
            </div>
          )}
          {s === 'hoi' && (
            <div style={{position: 'absolute', left: co * 0.3, top: co * 0.34, width: co * 0.4}}>
              <BieuTuong ten="dauHoi" size={co * 0.4} color={MAU.ham} width={5} />
            </div>
          )}
        </div>
      );
    })}
  </Hien>
);

/* ---------- ruy băng chương (khung ngang) ---------- */
/** Dải navy trượt vào từ trái ở góc trên trái, hiện 2,6 giây kể từ `tu` */
export const RuyBangChuong = ({t, tu, text, dai = 2.6}: {t: number; tu: number; text: string; dai?: number}) => {
  const den = tu + dai;
  if (t < tu || t > den) return null;
  const rong = Math.max(560, 90 + Math.ceil(text.length * 22));
  const vao = P(t, tu, 0.45);
  const ra = P(t, den - 0.4, 0.4);
  return (
    <svg width={1920} height={140} viewBox="0 0 1920 140" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${-rong * (1 - vao) - rong * ra} 40)`}>
        <path d={`M 0 0 H ${rong} L ${rong - 28} 36 L ${rong} 72 H 0 Z`} fill={MAU.navy} />
        <path d="M 0 72 H 36 L 0 100 Z" fill="#0b2744" />
        <text x={36} y={50} fontFamily={FONT} fontWeight={700} fontSize={36} fill={MAU.kem}>
          {text}
        </text>
      </g>
    </svg>
  );
};

/** Dấu thương hiệu nhỏ góc dưới phải khung ngang (ẩn khi `den`) */
export const DauThuongHieu = ({t, den}: {t: number; den: number}) =>
  t >= den ? null : (
    <div style={{position: 'absolute', right: 44, bottom: 22, fontFamily: FONT, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: '#fff', opacity: 0.55 * (1 - P(t, den - 0.4, 0.4))}}>HIỂU ĐÚNG Y KHOA</div>
  );

/** Màn kết khung ngang: nền kem phủ gần kín (ảnh phía sau còn lờ mờ, nội dung trôi chậm để màn không đứng yên), thương hiệu, câu follow, lời miễn trừ */
export const ManKetNgang = ({t, tu}: {t: number; tu: number}) => {
  const p = P(t, tu, 0.6);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, background: `rgba(255,249,244,${0.88 * p})`, opacity: p, fontFamily: FONT, color: NAVY, textAlign: 'center'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
        <div style={{fontWeight: 900, fontSize: 110, transform: `translateY(${(1 - p) * 40}px)`}}>Hiểu Đúng Y Khoa</div>
        <div style={{width: 160, height: 10, borderRadius: 5, background: ORANGE}} />
        <div style={{fontWeight: 700, fontSize: 52}}>Follow để hiểu rõ hơn về cơ thể mình nhé!</div>
      </div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 760, fontWeight: 600, fontSize: 34, color: '#5b6b7b', lineHeight: 1.4}}>Thông tin chỉ để tham khảo, không thay thế tư vấn của bác sĩ.</div>
    </div>
  );
};

/** Thẻ chữ lớn vàng viền xanh (BigLabel) hiện bằng spring trong [tu, den] giây; khung dọc */
export const TheChu = ({t, tu, den, text, size}: {t: number; tu: number; den: number; text: string; size?: number}) => {
  if (t < tu - 0.05 || t > den) return null;
  const s = spring({frame: Math.round((t - tu) * FPS), fps: FPS, config: {damping: 11, stiffness: 160}});
  const out = P(t, den - 0.25, 0.25);
  return <BigLabel text={text} scale={s * (1 - out)} opacity={1 - out} size={size} />;
};
