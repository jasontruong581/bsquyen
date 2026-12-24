/* Cảnh ảnh AI: một ảnh phủ kín khung (cover) có chuyển động máy (đẩy vào, lia, xoay nhẹ), lớp phát sáng đỏ tuỳ chọn,
   nhãn có gạch nối nét đứt trỏ vào một điểm trên ảnh, và thẻ "Ảnh minh họa". Chạy cho cả khung dọc 1080x1920 và ngang 1920x1080.
   Toạ độ điểm (x, y) là PHÂN SỐ của khung hình lúc máy chưa di chuyển (0..1, gốc ở góc trên trái); nhãn và chấm đầu gạch nối
   được tính lại theo máy nên vẫn trỏ đúng chỗ khi ảnh đẩy/lia/xoay. Mốc thời gian tính bằng giây.
   Ví dụ:
     <CanhAnh src={`${slug}/anh/01-mach-mau.png`} start={0} end={6}
       from={{scale: 1.05}} to={{scale: 1.25, x: -0.03, y: 0.02}}
       glow={{x: 0.55, y: 0.5, from: 2}}
       callouts={[{text: 'Cục máu đông', at: {x: 0.55, y: 0.5}, box: {x: 0.3, y: 0.2}, t: 2.5}]} />
   Toạ độ theo ẢNH GỐC: thêm coords="anh" thì `at` của nhãn và toạ độ `glow` là phân số của file ảnh (0..1, đọc thẳng trên ảnh vẽ),
   tự quy đổi sang khung theo cách cover; `box` (chỗ đặt hộp nhãn) vẫn là phân số khung. `aspect` = rộng/cao của ảnh (mặc định 2/3 khung dọc, 3/2 khung ngang).
   `dim` (0..1) phủ tối và `blur` (px) làm mờ khi ảnh chỉ làm nền cho thẻ 2D; thẻ "Ảnh minh họa" vẫn hiện. Khung ngang: thẻ ở góc trên phải. */
import {Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FPS, P} from '../timeline';
import {FONT, NAVY} from './overlays';
import {SAFE} from './layout';

/** Một trạng thái máy: phóng (1 = vừa khung), dịch theo phân số bề rộng/cao khung, xoay theo độ */
export type CameraPose = {scale?: number; x?: number; y?: number; rot?: number; /** đưa điểm này (cùng hệ toạ độ với `at` của nhãn) vào chính giữa khung; thay cho x, y; tự giữ máy không lộ mép ảnh */ at?: Point};
export type Point = {x: number; y: number};
export type Glow = {x: number; y: number; /** bán kính theo phân số cạnh ngắn của khung */ radius?: number; color?: string; /** giây bắt đầu sáng */ from?: number; /** nhấp nháy theo nhịp */ pulse?: boolean};
export type Callout = {text: string; /** điểm trên ảnh nhãn trỏ vào */ at: Point; /** tâm hộp nhãn trên màn hình (phân số khung) */ box: Point; t: number; end?: number};

export type CanhAnhProps = {
  /** Đường dẫn tính từ video/public, ví dụ "hp-ben-trong/anh/01.png" */
  src: string;
  /** Khoảng thời gian máy di chuyển (giây, theo giờ của cảnh); ngoài khoảng thì giữ nguyên tư thế đầu/cuối */
  start?: number;
  end?: number;
  from?: CameraPose;
  to?: CameraPose;
  glow?: Glow;
  callouts?: Callout[];
  /** Giờ hiện tại (giây). Bỏ trống thì lấy theo khung hình của Sequence chứa nó. */
  t?: number;
  /** Ẩn thẻ "Ảnh minh họa" (mặc định hiện; chỉ tắt khi ảnh không phải do AI vẽ) */
  hideTag?: boolean;
  /** Hệ toạ độ của `at` (nhãn) và `glow`: "khung" (mặc định, phân số khung) hoặc "anh" (phân số file ảnh gốc) */
  coords?: 'khung' | 'anh';
  /** Rộng/cao của file ảnh, dùng khi coords="anh" (mặc định 2/3 cho khung dọc, 3/2 cho khung ngang) */
  aspect?: number;
  /** Độ tối phủ lên ảnh, 0..1 (ảnh làm nền cho thẻ 2D) */
  dim?: number;
  /** Làm mờ ảnh (px) */
  blur?: number;
};

type Cam = {scale: number; x: number; y: number; rot: number};
const clamp = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));

/** Điểm (phân số khung) sau khi máy phóng/xoay/dịch: cùng thứ tự CSS translate → rotate → scale quanh tâm khung */
export const project = (point: Point, cam: Cam, w: number, h: number): {x: number; y: number} => {
  const vx = (point.x - 0.5) * w * cam.scale;
  const vy = (point.y - 0.5) * h * cam.scale;
  const a = (cam.rot * Math.PI) / 180;
  return {
    x: w / 2 + cam.x * w + vx * Math.cos(a) - vy * Math.sin(a),
    y: h / 2 + cam.y * h + vx * Math.sin(a) + vy * Math.cos(a),
  };
};

const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** Điểm (phân số file ảnh) → phân số khung khi ảnh phủ kín khung theo kiểu cover (cắt phần thừa đều hai bên) */
export const anhSangKhung = (p: Point, aspect: number, w: number, h: number): Point => {
  if (aspect < w / h) {
    const dispH = w / aspect;
    return {x: p.x, y: (p.y * dispH - (dispH - h) / 2) / h};
  }
  const dispW = h * aspect;
  return {x: (p.x * dispW - (dispW - w) / 2) / w, y: p.y};
};

export const CanhAnh = ({src, start = 0, end, from, to, glow: glowIn, callouts: calloutsIn = [], t, hideTag = false, coords = 'khung', aspect, dim = 0, blur = 0}: CanhAnhProps) => {
  const frame = useCurrentFrame();
  const {width: w, height: h, durationInFrames} = useVideoConfig();
  const asp = aspect ?? (h > w ? 2 / 3 : 3 / 2);
  const conv = (p: Point) => (coords === 'anh' ? anhSangKhung(p, asp, w, h) : p);
  const glow = glowIn && {...glowIn, ...conv(glowIn)};
  const callouts = calloutsIn.map((c) => ({...c, at: conv(c.at)}));
  const now = t ?? frame / FPS;
  const stop = end ?? durationInFrames / FPS;
  const p = easeInOut(interpolate(now, [start, Math.max(stop, start + 0.001)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const pose = (p?: CameraPose): Cam => {
    const q: Cam = {scale: p?.scale ?? 1, x: p?.x ?? 0, y: p?.y ?? 0, rot: p?.rot ?? 0};
    if (p?.at) {
      const c = conv(p.at);
      const lim = (q.scale - 1) / 2;
      q.x = clamp((0.5 - c.x) * q.scale, lim);
      q.y = clamp((0.5 - c.y) * q.scale, lim);
    }
    return q;
  };
  const a = pose(from);
  const b = pose(to ?? from);
  const cam: Cam = {
    scale: a.scale + (b.scale - a.scale) * p,
    x: a.x + (b.x - a.x) * p,
    y: a.y + (b.y - a.y) * p,
    rot: a.rot + (b.rot - a.rot) * p,
  };
  const vertical = h > w;
  const side = Math.min(w, h);

  const glowOpacity = glow ? P(now, glow.from ?? 0, 0.6) * (glow.pulse === false ? 0.85 : 0.7 + 0.3 * Math.sin((now - (glow.from ?? 0)) * Math.PI * 1.6)) : 0;

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#1a0508'}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 50%', transform: `translate(${cam.x * w}px, ${cam.y * h}px) rotate(${cam.rot}deg) scale(${cam.scale})`}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: blur ? `blur(${blur}px)` : undefined}} />
        {dim > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(18,3,7,${dim})`}} />}
        {glow && (
          <div
            style={{
              position: 'absolute',
              left: glow.x * w - side * (glow.radius ?? 0.28),
              top: glow.y * h - side * (glow.radius ?? 0.28),
              width: side * (glow.radius ?? 0.28) * 2,
              height: side * (glow.radius ?? 0.28) * 2,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${glow.color ?? 'rgba(255,40,40,0.75)'} 0%, rgba(255,40,40,0) 70%)`,
              mixBlendMode: 'screen',
              opacity: glowOpacity,
            }}
          />
        )}
      </div>

      {callouts.map((c, i) => {
        const endAt = c.end ?? Infinity;
        if (now < c.t - 0.05 || now > endAt) return null;
        const alpha = P(now, c.t, 0.3) * (Number.isFinite(endAt) ? 1 - P(now, endAt - 0.25, 0.25) : 1);
        const anchor = project(c.at, cam, w, h);
        const bx = c.box.x * w;
        const by = c.box.y * h;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: alpha}}>
            <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
              <line x1={bx} y1={by} x2={anchor.x} y2={anchor.y} stroke="#ffffff" strokeWidth={Math.max(3, side * 0.004)} strokeDasharray={`${side * 0.012} ${side * 0.009}`} strokeLinecap="round" />
              <circle cx={anchor.x} cy={anchor.y} r={Math.max(7, side * 0.008)} fill="#ffffff" stroke={NAVY} strokeWidth={3} />
            </svg>
            <div
              style={{
                position: 'absolute',
                left: bx,
                top: by,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(255,255,255,0.95)',
                color: NAVY,
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: vertical ? 46 : 40,
                lineHeight: 1.2,
                padding: vertical ? '12px 28px' : '10px 24px',
                borderRadius: 24,
                whiteSpace: 'nowrap',
                boxShadow: '0 8px 30px rgba(0,0,0,0.35)',
              }}
            >
              {c.text}
            </div>
          </div>
        );
      })}

      {!hideTag && (
        <div
          style={{
            position: 'absolute',
            // Khung dọc: dưới watermark, trong vùng an toàn Reels; khung ngang: góc trên phải (phụ đề chiếm dưới, ruy băng chương chiếm trên trái)
            ...(vertical ? {top: SAFE.watermarkTop + 70, left: 40} : {top: 34, right: 40}),
            background: 'rgba(0,0,0,0.55)',
            color: '#ffffff',
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: vertical ? 30 : 26,
            padding: '6px 18px',
            borderRadius: 999,
            letterSpacing: 0.5,
          }}
        >
          Ảnh minh họa
        </div>
      )}
    </div>
  );
};
