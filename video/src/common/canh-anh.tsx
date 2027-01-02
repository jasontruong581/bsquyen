/* Cảnh ảnh AI (khuôn lai bản 2): một ảnh phủ kín khung (cover) có chuyển động máy (đẩy vào, lia, xoay nhẹ) và hiệu ứng 2.5D (parallax theo bản độ sâu),
   lớp phát sáng đập nhịp, nhãn có đường vẽ dần + chấm đập nhịp, mũi tên chảy, thẻ "Ảnh minh họa". Chạy cho khung dọc 1080x1920 và ngang 1920x1080.
   Toạ độ điểm (x, y) là PHÂN SỐ của khung hình lúc máy chưa di chuyển (0..1, gốc ở góc trên trái); nhãn và chấm được tính lại theo máy
   nên vẫn trỏ đúng chỗ khi ảnh đẩy/lia/xoay. Mốc thời gian tính bằng giây.
   Ví dụ:
     <CanhAnh src={`${slug}/anh/01-mach-mau.png`} start={0} end={6}
       from={{scale: 1.05}} to={{scale: 1.25, x: -0.03, y: 0.02}}
       glow={{x: 0.55, y: 0.5, from: 2}}
       callouts={[{text: 'Cục máu đông', at: {x: 0.55, y: 0.5}, box: {x: 0.3, y: 0.2}, t: 2.5}]}
       flows={[{from: {x: 0.2, y: 0.5}, to: {x: 0.55, y: 0.5}, t: 3}]}>
       ...thẻ 2D, ruy băng, ... (children: nằm trên ảnh, tự mờ hết trước khi cảnh cắt)
     </CanhAnh>
   Toạ độ theo ẢNH GỐC: thêm coords="anh" thì `at` của nhãn, toạ độ `glow` và `flows` là phân số của file ảnh (0..1, đọc thẳng trên ảnh vẽ),
   tự quy đổi sang khung theo cách cover; `box` (chỗ đặt hộp nhãn) vẫn là phân số khung. `aspect` = rộng/cao của ảnh (mặc định 2/3 khung dọc, 3/2 khung ngang).
   `dim` (0..1) phủ tối và `blur` (px) làm mờ khi ảnh chỉ làm nền cho thẻ 2D; thẻ "Ảnh minh họa" vẫn hiện. Khung ngang: thẻ ở góc trên phải.
   Parallax: mặc định bật. Cần tệp `<tên ảnh>.sau.png` cạnh ảnh (scripts/tao-do-sau.py); không có thì tự lùi về ảnh phẳng như bản 1.
   `moDau`: mở video: 0,55 giây đầu khung cận (×1,9), cắt cứng sang khung rộng hơn rồi lùi ra trong ~1,5 giây; dùng cùng <MoDauManh>. */
import {useCurrentFrame, useVideoConfig, Img, interpolate, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {FPS, P} from '../timeline';
import {FONT, NAVY} from './overlays';
import {ChamNhan, DuongNhan, MuiChay, QuangNhip, TheAnhMinhHoa} from './khuon-lai-dong';
import {LopSau, useAnhVaDoSau} from './lop-sau';

/** Một trạng thái máy: phóng (1 = vừa khung), dịch theo phân số bề rộng/cao khung, xoay theo độ */
export type CameraPose = {scale?: number; x?: number; y?: number; rot?: number; /** đưa điểm này (cùng hệ toạ độ với `at` của nhãn) vào chính giữa khung; thay cho x, y; tự giữ máy không lộ mép ảnh */ at?: Point};
export type Point = {x: number; y: number};
export type Glow = {x: number; y: number; /** bán kính theo phân số cạnh ngắn của khung */ radius?: number; color?: string; /** giây bắt đầu sáng */ from?: number; /** đập nhịp (mặc định có); false = sáng đều */ pulse?: boolean; end?: number};
export type Callout = {text: string; /** điểm trên ảnh nhãn trỏ vào */ at: Point; /** tâm hộp nhãn trên màn hình (phân số khung) */ box: Point; t: number; end?: number};
/** Mũi tên/đường gạch chảy từ điểm `from` tới điểm `to` (cùng hệ toạ độ với `at`), vẽ dần lúc `t` rồi gạch trôi liên tục */
export type Flow = {from: Point; to: Point; t: number; end?: number; color?: string; /** độ cong, mặc định 0,18; 0 = thẳng */ cong?: number; day?: number};

export type CanhAnhProps = {
  /** Đường dẫn tính từ video/public, ví dụ "hp-ben-trong/anh/01.png" */
  src: string;
  /** Khoảng thời gian máy di chuyển (giây, theo giờ của cảnh); ngoài khoảng thì giữ nguyên tư thế đầu/cuối */
  start?: number;
  end?: number;
  from?: CameraPose;
  to?: CameraPose;
  glow?: Glow | Glow[];
  callouts?: Callout[];
  flows?: Flow[];
  /** Giờ hiện tại (giây). Bỏ trống thì lấy theo khung hình của Sequence chứa nó. */
  t?: number;
  /** Ẩn thẻ "Ảnh minh họa" (mặc định hiện; chỉ tắt khi ảnh không phải do AI vẽ) */
  hideTag?: boolean;
  /** Hệ toạ độ của `at` (nhãn), `glow` và `flows`: "khung" (mặc định, phân số khung) hoặc "anh" (phân số file ảnh gốc) */
  coords?: 'khung' | 'anh';
  /** Rộng/cao của file ảnh, dùng khi coords="anh" (mặc định 2/3 cho khung dọc, 3/2 cho khung ngang) */
  aspect?: number;
  /** Độ tối phủ lên ảnh, 0..1 (ảnh làm nền cho thẻ 2D) */
  dim?: number;
  /** Làm mờ ảnh (px) */
  blur?: number;
  /** Parallax 2.5D theo bản độ sâu: mặc định bật. `false` tắt; số = biên độ (mặc định 0,03 = 3 % bề rộng ảnh ở độ sâu xa nhất/gần nhất) */
  parallax?: boolean | number;
  /** Sáng đều khi tắt parallax: thay đèn quét của lớp 2.5D bằng mức trung bình của nó, đứng yên, không "thở". 0 (mặc định) = không tăng; 1 = bằng trung bình của bản parallax */
  sangDeu?: number;
  /** Chỉ hiện một dải ngang của ảnh (phân số chiều cao ảnh), ví dụ một nửa của ảnh ghép hai khung: `tu` = [chỗ còn ẩn hẳn, chỗ hiện đủ] ở mép trên, `den` ở mép dưới; `nen` = màu nền phần ẩn. Chỉ dùng khi tắt parallax, ảnh dọc */
  dai?: {tu: [number, number]; den: [number, number]; nen: string};
  /** Cảnh mở video: khung cận 0,55 giây rồi cắt sang khung rộng và lùi ra (số = số giây lùi ra, mặc định 1,5) */
  moDau?: boolean | number;
  /** Máy chạy đều (tuyến tính) từ đầu tới cuối khoảng start..end, không tăng tốc giữa chừng. Mặc định false = easeInOut như cũ. */
  tuyenTinh?: boolean;
  /** Giây cuối cùng của cảnh (mặc định = `end`): nhãn, thẻ và chấm mờ hẳn trước mốc này 0,05 giây để không dính sang cảnh sau */
  hetCanh?: number;
  /** Lớp phủ 2D vẽ trên ảnh; tự mờ hết ở cuối cảnh cùng nhãn */
  children?: ReactNode;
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
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

/** Điểm (phân số file ảnh) → phân số khung khi ảnh phủ kín khung theo kiểu cover (cắt phần thừa đều hai bên) */
export const anhSangKhung = (p: Point, aspect: number, w: number, h: number): Point => {
  if (aspect < w / h) {
    const dispH = w / aspect;
    return {x: p.x, y: (p.y * dispH - (dispH - h) / 2) / h};
  }
  const dispW = h * aspect;
  return {x: (p.x * dispW - (dispW - w) / 2) / w, y: p.y};
};

const BIEN_DO_MAC_DINH = 0.055;
/** Phóng thêm khi dùng parallax để độ lệch không lộ mép ảnh */
const PHONG_THEM = 1.09;
/** Mở đầu: 0,55 giây đầu là khung CẬN (phóng ×1,9), cắt cứng sang khung rộng hơn rồi lùi dần về cỡ thường */
const CAN_MO_DAU = 0.55;
/** Bản đồ hệ số sáng = trung bình theo thời gian của đèn quét trong lop-sau.tsx, mã hoá thành lớp xám color-dodge (ra = vào / (1 − xám), đúng phép nhân) */
const boNhoSang = new Map<string, string>();
const lopSangDeu = (manh: number, tiLe: number) => {
  const khoa = `${manh}/${tiLe}`;
  let url = boNhoSang.get(khoa);
  if (!url) {
    const [cw, ch, n] = [36, 64, 48];
    const tb = (u: number, tam: number, bien: number, k: number) =>
      Array.from({length: n}, (_, i) => Math.exp(-(((u - tam - bien * Math.sin(((i + 0.5) / n) * 2 * Math.PI)) * k) ** 2) / 0.16)).reduce((a, b) => a + b) / n;
    const cv = document.createElement('canvas');
    cv.width = cw;
    cv.height = ch;
    const g = cv.getContext('2d')!;
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const gain = 1 + 0.5 * manh * tb((x + 0.5) / cw, 0.5, 0.38, tiLe) * tb((y + 0.5) / ch, 0.42, 0.26, 1);
        const v = Math.round(255 * (1 - 1 / gain));
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, y, 1, 1);
      }
    }
    url = cv.toDataURL();
    boNhoSang.set(khoa, url);
  }
  return url;
};
const bamChuoi = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);

export const CanhAnh = ({src, start = 0, end, from, to, glow: glowIn, callouts: calloutsIn = [], flows: flowsIn = [], t, hideTag = false, coords = 'khung', aspect, dim = 0, blur = 0, parallax = true, sangDeu = 0, dai, moDau = false, tuyenTinh = false, hetCanh, children}: CanhAnhProps) => {
  const frame = useCurrentFrame();
  const {width: w, height: h, durationInFrames} = useVideoConfig();
  const asp = aspect ?? (h > w ? 2 / 3 : 3 / 2);
  const conv = (p: Point) => (coords === 'anh' ? anhSangKhung(p, asp, w, h) : p);
  const glows = (Array.isArray(glowIn) ? glowIn : glowIn ? [glowIn] : []).map((g) => ({...g, ...conv(g)}));
  const callouts = calloutsIn.map((c) => ({...c, at: conv(c.at)}));
  const flows = flowsIn.map((f) => ({...f, from: conv(f.from), to: conv(f.to)}));
  const now = t ?? frame / FPS;
  const stop = end ?? durationInFrames / FPS;
  const ketThuc = hetCanh ?? stop;
  const tho = interpolate(now, [start, Math.max(stop, start + 0.001)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const p = tuyenTinh ? tho : easeInOut(tho);

  const bat = parallax !== false;
  const kq = useAnhVaDoSau(src, bat);
  const dungSau = bat && !!kq?.sau;
  const bienDo = typeof parallax === 'number' ? parallax : BIEN_DO_MAC_DINH;
  const them = dungSau ? PHONG_THEM : 1;

  const pose = (q0?: CameraPose): Cam => {
    const q: Cam = {scale: (q0?.scale ?? 1) * them, x: q0?.x ?? 0, y: q0?.y ?? 0, rot: q0?.rot ?? 0};
    if (q0?.at) {
      const c = conv(q0.at);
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
  // Mở đầu mạnh: phóng thêm rồi lùi ra, điểm đang nhìn giữ nguyên ở giữa khung
  const daiMoDau = moDau === true ? 1.5 : moDau || 0;
  if (daiMoDau > 0) {
    const dt = now - start;
    const can = dt < CAN_MO_DAU;
    const boost = can ? 2.1 - 0.15 * (dt / CAN_MO_DAU) : 1 + 0.35 * (1 - easeOut(Math.min(1, Math.max(0, (dt - CAN_MO_DAU) / daiMoDau))));
    cam.scale *= boost;
    // khung cận nhìn lệch sang một vùng khác của ảnh (điểm cắt thành một lần đổi hình thật)
    cam.x = cam.x * boost + (can ? -0.16 : 0);
    cam.y = cam.y * boost + (can ? 0.08 : 0);
  }

  const hat = bamChuoi(src);
  if (dungSau) {
    // máy "thở" và lắc rất nhẹ như cầm tay: ảnh luôn có chuyển động nhỏ dù máy đẩy chậm
    cam.scale *= 1 + 0.014 * Math.sin(now * 2.1 + hat);
    cam.x += 0.006 * Math.sin(now * 1.9 + 2 * hat);
    cam.y += 0.0045 * Math.sin(now * 1.5 + 3 * hat);
  }

  const vertical = h > w;
  const side = Math.min(w, h);
  const mo = 1 - P(now, ketThuc - 0.35, 0.3); // lớp phủ mờ hết trước khi cảnh cắt
  // chỉ hiện một dải ngang của ảnh, hai mép tan dần vào nền
  const pt = (v: number) => `${(v * 100).toFixed(3)}%`;
  const matNa = dai ? `linear-gradient(to bottom, transparent ${pt(dai.tu[0])}, #000 ${pt(dai.tu[1])}, #000 ${pt(dai.den[0])}, transparent ${pt(dai.den[1])})` : undefined;

  // Parallax: máy trôi chậm quanh vị trí giữa; đẩy vào thì vật gần phóng nhanh hơn vật xa
  const manh = 1 + (daiMoDau > 0 ? 1.2 * (1 - easeOut(Math.min(1, Math.max(0, (now - start) / (daiMoDau + CAN_MO_DAU))))) : 0);
  const lech = {x: bienDo * manh * Math.sin(now * 1.7 + hat), y: bienDo * 0.6 * manh * Math.sin(now * 1.2 + 1.7 + hat)};
  const huongDay = Math.sign((to?.scale ?? from?.scale ?? 1) - (from?.scale ?? 1)) || 1;
  const tiaz = 0.08 * (p - 0.5) * huongDay * (bienDo / BIEN_DO_MAC_DINH);

  const sang = {x: 0.5 + 0.38 * Math.sin(now * 0.95 + hat), y: 0.42 + 0.26 * Math.sin(now * 0.7 + 2 * hat), manh: 0.5, tho: 0.07 * Math.sin(now * 2.4 + hat)};

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: dai?.nen ?? '#1a0508'}}>
      {dungSau && kq?.sau ? (
        <LopSau anh={kq.anh} sau={kq.sau} width={w} height={h} may={cam} aspect={asp} lech={lech} tiaz={tiaz} sang={sang} blur={blur} />
      ) : (
        <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 50%', transform: `translate(${cam.x * w}px, ${cam.y * h}px) rotate(${cam.rot}deg) scale(${cam.scale})`}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: blur ? `blur(${blur}px)` : undefined, maskImage: matNa, WebkitMaskImage: matNa}} />
        </div>
      )}
      {!dungSau && sangDeu > 0 && <div style={{position: 'absolute', inset: 0, backgroundImage: `url(${lopSangDeu(sangDeu, w / h)})`, backgroundSize: '100% 100%', mixBlendMode: 'color-dodge'}} />}
      {dim > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(18,3,7,${dim})`}} />}

      <div style={{position: 'absolute', inset: 0, opacity: mo}}>
        {glows.map((g, i) => {
          const c = project(g, cam, w, h);
          const r = side * (g.radius ?? 0.28) * cam.scale;
          const tu = g.from ?? 0;
          if (g.pulse === false) {
            return <div key={i} style={{position: 'absolute', left: c.x - r, top: c.y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${g.color ?? 'rgba(255,40,40,0.75)'} 0%, rgba(255,40,40,0) 70%)`, mixBlendMode: 'screen', opacity: 0.85 * P(now, tu, 0.6)}} />;
          }
          return <QuangNhip key={i} t={now} tu={tu} den={g.end} x={c.x} y={c.y} r={r} mau={g.color ?? 'rgba(255,40,40,0.75)'} />;
        })}

        {flows.map((f, i) => {
          const p1 = project(f.from, cam, w, h);
          const p2 = project(f.to, cam, w, h);
          return <MuiChay key={i} t={now} tu={f.t} den={f.end} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} cong={f.cong} mau={f.color} day={f.day ?? Math.max(10, side * 0.011)} />;
        })}

        {callouts.map((c, i) => {
          const endAt = c.end ?? Infinity;
          if (now < c.t - 0.05 || now > endAt) return null;
          const anchor = project(c.at, cam, w, h);
          const bx = c.box.x * w;
          const by = c.box.y * h;
          const hop = P(now, c.t + 0.18, 0.3) * (Number.isFinite(endAt) ? 1 - P(now, endAt - 0.25, 0.25) : 1);
          return (
            <div key={i}>
              <DuongNhan t={now} tu={c.t} den={endAt} x1={anchor.x} y1={anchor.y} x2={bx} y2={by} />
              <ChamNhan t={now} tu={c.t} den={endAt} x={anchor.x} y={anchor.y} />
              <div
                style={{
                  position: 'absolute',
                  left: bx,
                  top: by,
                  transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * hop})`,
                  opacity: hop,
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

        {children}
      </div>

      {!hideTag && <TheAnhMinhHoa />}
    </div>
  );
};
