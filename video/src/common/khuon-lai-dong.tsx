/* Lớp động trên ảnh AI (khuôn lai bản 2): chấm nhãn có vòng sáng đập nhịp, đường nhãn vẽ dần, mũi tên chảy, quầng sáng nhịp đập,
   mở đầu mạnh (chữ to câu hỏi), màn kết tông đỏ rượu, và quy tắc chữ (cỡ tối thiểu, cân dòng, không để một từ rơi xuống dòng riêng).
   Toạ độ (x, y) là PIXEL của khung video (như các thẻ trong khuon-lai.tsx); trong CanhAnh các điểm này đã được quy đổi theo máy.
   Mọi thành phần nhận `t` = giây tuyệt đối và tự ẩn ngoài [tu, den]. */
import type {ReactNode} from 'react';
import {spring, useVideoConfig} from 'remotion';
import {FPS, P} from '../timeline';
import {Chu} from './chu-the';
import {MAU} from './mau-khuon-lai';
import {SAFE} from './layout';
import {FONT, NAVY, ORANGE} from './overlays';

const mem = (p: number) => 1 - Math.pow(1 - p, 3);

/* ---------- chấm nhãn đập nhịp ---------- */
/** Chấm trắng viền navy, hai vòng sáng loang ra rồi tan theo nhịp ~1,1 giây (nhìn là biết "chỗ này") */
export const ChamNhan = ({t, tu, den = Infinity, x, y, mau = MAU.ham, r}: {t: number; tu: number; den?: number; x: number; y: number; mau?: string; r?: number}) => {
  const {width: w, height: h} = useVideoConfig();
  if (t < tu || t > den) return null;
  const side = Math.min(w, h);
  const r0 = r ?? Math.max(8, side * 0.009);
  const vao = mem(P(t, tu, 0.25));
  const ra = Number.isFinite(den) ? 1 - P(t, den - 0.25, 0.25) : 1;
  const nhip = 0.9;
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, opacity: ra, pointerEvents: 'none'}}>
      <circle cx={x} cy={y} r={r0 * 2.6} fill={mau} opacity={0.22 + 0.12 * Math.sin((t - tu) * nhip * Math.PI * 2)} />
      {[0, 0.5].map((k) => {
        const ph = (((t - tu) * nhip + k) % 1 + 1) % 1;
        return <circle key={k} cx={x} cy={y} r={r0 * (1.2 + 3.2 * ph)} fill="none" stroke={mau} strokeWidth={Math.max(3, r0 * 0.4)} opacity={(1 - ph) * 0.85 * vao} />;
      })}
      <circle cx={x} cy={y} r={r0 * vao * (1 + 0.12 * Math.sin((t - tu) * nhip * Math.PI * 2))} fill="#ffffff" stroke={NAVY} strokeWidth={3} />
    </svg>
  );
};

/* ---------- đường nhãn vẽ dần ---------- */
/** Đường thẳng từ (x1,y1) đến (x2,y2) mọc dần trong `dai` giây kể từ `tu`, có quầng sáng nhẹ */
export const DuongNhan = ({t, tu, den = Infinity, x1, y1, x2, y2, dai = 0.4, mau = '#ffffff'}: {t: number; tu: number; den?: number; x1: number; y1: number; x2: number; y2: number; dai?: number; mau?: string}) => {
  const {width: w, height: h} = useVideoConfig();
  if (t < tu || t > den) return null;
  const side = Math.min(w, h);
  const p = mem(P(t, tu, dai));
  const ra = Number.isFinite(den) ? 1 - P(t, den - 0.25, 0.25) : 1;
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, opacity: ra, pointerEvents: 'none', filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.55))'}}>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={mau} strokeWidth={Math.max(3, side * 0.0042)} strokeLinecap="round" />
    </svg>
  );
};

/* ---------- mũi tên / đường gạch chảy ---------- */
/** Đường cong từ (x1,y1) tới (x2,y2) (cong = độ lệch điểm uốn, phân số độ dài, âm = cong về bên kia), nét đứt chảy theo chiều mũi tên, đầu mũi tên hiện cuối.
 *  Vẽ dần trong `dai` giây; sau đó các đoạn gạch trôi liên tục (dùng cho dòng máu, đường lây, thứ tự các bước). */
export const MuiChay = ({t, tu, den = Infinity, x1, y1, x2, y2, cong = 0.18, mau = MAU.ham, day = 12, dai = 0.7, toc = 150}: {t: number; tu: number; den?: number; x1: number; y1: number; x2: number; y2: number; cong?: number; mau?: string; day?: number; dai?: number; toc?: number}) => {
  const {width: w, height: h} = useVideoConfig();
  if (t < tu || t > den) return null;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / len) * len * cong;
  const cy = (y1 + y2) / 2 + (dx / len) * len * cong;
  const p = mem(P(t, tu, dai));
  const ra = Number.isFinite(den) ? 1 - P(t, den - 0.25, 0.25) : 1;
  // hướng tại đầu mũi tên (tiếp tuyến cuối của đường cong bậc hai)
  const ang = Math.atan2(y2 - cy, x2 - cx);
  const hd = day * 2.6;
  const id = `mt-${Math.round(x1)}-${Math.round(y1)}-${Math.round(x2)}-${Math.round(y2)}`;
  const d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, opacity: ra, pointerEvents: 'none', filter: `drop-shadow(0 0 10px ${mau})`}}>
      <defs>
        <mask id={id}>
          <path d={d} fill="none" stroke="#fff" strokeWidth={day * 3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="butt" />
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <path d={d} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={day + 6} strokeLinecap="round" />
        <path d={d} fill="none" stroke={mau} strokeWidth={day} strokeLinecap="round" strokeDasharray={`${day * 2.4} ${day * 1.8}`} strokeDashoffset={-(t - tu) * toc} />
      </g>
      {p > 0.96 && (
        <g transform={`translate(${x2} ${y2}) rotate(${(ang * 180) / Math.PI})`} opacity={P(t, tu + dai * 0.9, 0.2)}>
          <path d={`M ${-hd} ${-hd * 0.62} L 0 0 L ${-hd} ${hd * 0.62} Z`} fill={mau} stroke="rgba(0,0,0,0.35)" strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

/* ---------- quầng sáng nhịp đập ---------- */
/** Quầng sáng tròn phóng nhẹ theo nhịp tim (~1,1 giây) kèm một vòng loang; bán kính `r` tính bằng pixel */
export const QuangNhip = ({t, tu, den = Infinity, x, y, r, mau = 'rgba(255,60,50,0.7)', nhip = 0.9}: {t: number; tu: number; den?: number; x: number; y: number; r: number; mau?: string; nhip?: number}) => {
  if (t < tu || t > den) return null;
  const vao = P(t, tu, 0.5);
  const ra = Number.isFinite(den) ? 1 - P(t, den - 0.3, 0.3) : 1;
  const s = (t - tu) * nhip * Math.PI * 2;
  const phap = Math.pow(0.5 + 0.5 * Math.sin(s), 2); // đập nhanh rồi nghỉ
  const ph = (((t - tu) * nhip) % 1 + 1) % 1;
  const bk = r * (0.92 + 0.16 * phap);
  return (
    <>
      <div style={{position: 'absolute', left: x - bk, top: y - bk, width: bk * 2, height: bk * 2, borderRadius: '50%', background: `radial-gradient(circle, ${mau} 0%, rgba(255,40,40,0) 70%)`, mixBlendMode: 'screen', opacity: vao * ra * (0.55 + 0.45 * phap), pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: x - r * (0.5 + 0.9 * ph), top: y - r * (0.5 + 0.9 * ph), width: r * (1 + 1.8 * ph), height: r * (1 + 1.8 * ph), borderRadius: '50%', border: `4px solid ${mau}`, opacity: (1 - ph) * 0.7 * vao * ra, pointerEvents: 'none'}} />
    </>
  );
};

/* ---------- mở đầu mạnh ---------- */
/** 1,5 giây đầu: dòng chữ TO nêu câu hỏi/điều bất ngờ, bật lên bằng spring rồi mờ đi trước khi lời đọc vào nhịp.
 *  Kết hợp với `moDau` của CanhAnh (ảnh phóng mạnh rồi lùi ra). `text` ngắn (≤ 7 từ), không giật gân, không hứa hẹn kết quả. */
export const MoDauManh = ({t, tu = 0, dai = 1.9, text, phu, top}: {t: number; tu?: number; dai?: number; text: string; phu?: string; top?: number}) => {
  const {width: w, height: h} = useVideoConfig();
  const den = tu + dai;
  if (t < tu || t > den) return null;
  const vertical = h > w;
  const s = spring({frame: Math.round((t - tu) * FPS), fps: FPS, config: {damping: 12, stiffness: 170}});
  const ra = P(t, den - 0.35, 0.35);
  const co = vertical ? 92 : 100;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: top ?? (vertical ? 330 : 250), display: 'flex', justifyContent: 'center', opacity: 1 - ra, transform: `scale(${0.82 + 0.18 * s})`, pointerEvents: 'none'}}>
      <div style={{maxWidth: vertical ? 940 : 1500, textAlign: 'center', padding: vertical ? '26px 40px 30px' : '24px 56px 28px', borderRadius: 36, background: 'linear-gradient(180deg, rgba(26,5,10,0.82), rgba(74,13,28,0.78))', border: `4px solid ${MAU.ham}`, boxShadow: '0 0 60px rgba(255,179,71,0.28), 0 18px 50px rgba(0,0,0,0.55)', fontFamily: FONT, color: '#fff'}}>
        <Chu style={{fontWeight: 900, fontSize: co, lineHeight: 1.12, color: '#fff', textShadow: '0 4px 24px rgba(0,0,0,0.7)'}}>{text}</Chu>
        {phu && <Chu style={{fontWeight: 700, fontSize: Math.round(co * 0.4), lineHeight: 1.25, marginTop: 12, color: MAU.ham}}>{phu}</Chu>}
      </div>
    </div>
  );
};

/* ---------- thẻ "Ảnh minh họa" ---------- */
/** Thẻ "Ảnh minh họa" (khung dọc: dưới dấu thương hiệu; khung ngang: góc trên phải), dùng chung với CanhAnh và màn kết */
export const TheAnhMinhHoa = () => {
  const {width: w, height: h} = useVideoConfig();
  const vertical = h > w;
  return (
    <div style={{position: 'absolute', ...(vertical ? {top: SAFE.watermarkTop + 70, left: 40} : {top: 34, right: 40}), background: 'rgba(0,0,0,0.62)', color: '#ffffff', fontFamily: FONT, fontWeight: 700, fontSize: vertical ? 30 : 26, padding: '6px 18px', borderRadius: 999, letterSpacing: 0.5, border: '1px solid rgba(255,255,255,0.35)'}}>Ảnh minh họa</div>
  );
};

/* ---------- màn kết tông đỏ rượu ---------- */
/** Màn kết đỏ rượu (cùng tông nền của video, thay màn kem): thương hiệu, câu follow, lời miễn trừ. Phủ gần kín, ảnh phía sau còn lờ mờ, kèm thẻ "Ảnh minh họa" trên cùng.
 *  Khung dọc và ngang đều dùng được; `note` là dòng thêm trên câu follow (khung dọc). */
export const ManKetRuou = ({t, tu, note, hienThe = true}: {t: number; tu: number; note?: string; hienThe?: boolean}) => {
  const {width: w, height: h} = useVideoConfig();
  const p = P(t, tu, 0.6);
  if (p <= 0) return null;
  const vertical = h > w;
  const nhip = 0.5 + 0.5 * Math.sin(t * 1.6);
  return (
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at ${50 + 14 * Math.sin(t * 0.9)}% ${42 + 8 * Math.sin(t * 0.7)}%, rgba(96,20,40,${0.96 * p}) 0%, rgba(26,5,10,${0.97 * p}) 72%)`, opacity: p, fontFamily: FONT, color: '#fff', textAlign: 'center'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: vertical ? 560 : 250, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: vertical ? 30 : 28}}>
        <div style={{fontWeight: 900, fontSize: vertical ? 92 : 110, transform: `translateY(${(1 - p) * 40}px)`, textShadow: '0 4px 30px rgba(255,179,71,0.25)'}}>Hiểu Đúng Y Khoa</div>
        <div style={{width: 140 + 30 * nhip, height: 10, borderRadius: 5, background: ORANGE, boxShadow: '0 0 24px rgba(255,138,48,0.6)'}} />
        <div style={{fontWeight: 700, fontSize: vertical ? 46 : 52, lineHeight: 1.35, color: '#ffe9cf', padding: '0 60px'}}>
          {note && (
            <>
              {note}
              <br />
            </>
          )}
          Follow để hiểu rõ hơn về cơ thể mình{vertical ? '' : ' nhé!'}
        </div>
      </div>
      <div style={{position: 'absolute', left: vertical ? 80 : 120, right: vertical ? 80 : 120, top: vertical ? 1180 : 760, fontWeight: 600, fontSize: vertical ? 34 : 34, color: 'rgba(255,255,255,0.78)', lineHeight: 1.4}}>Thông tin chỉ để tham khảo, không thay thế tư vấn của bác sĩ.</div>
      {hienThe && <TheAnhMinhHoa />}
    </div>
  );
};


/* ---------- lớp phủ tự mờ khi hết cảnh ---------- */
/** Bọc các thẻ/nhãn của một cảnh không đi qua CanhAnh (ví dụ thẻ trải qua hai CanhAnh liền nhau): mờ hết trước `den` 0,05 giây để không dính sang cảnh sau */
export const LopPhu = ({t, den, children}: {t: number; den: number; children: ReactNode}) => <div style={{position: 'absolute', inset: 0, opacity: 1 - P(t, den - 0.35, 0.3)}}>{children}</div>;
