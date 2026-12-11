/* Nét mực của "bàn giấy": nét vẽ dần, vòng khoanh, chữ viết tay hiện từng ký tự, nhãn viết tay có đường dẫn gắn vào toạ độ thế giới, bút chì.
   Mọi thứ tính từ giây t (không giữ trạng thái giữa các khung). Đặt bên trong <svg width=1920 height=1080 viewBox="0 0 1920 1080"> (nhãn) hoặc trong một lớp thị sai (nét, vòng, bút chì). */
import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {toScreen, type Cam, type Pt} from '../the-gioi/the-gioi-math';
import {clamp01, diemVong, docKyTu, muot, rungKyTu, thoiGianViet, tien, vongMuc} from './giay-math';

export const MAU_GIAY = {
  muc: '#3b2a1e',
  son: '#c0392b',
  giay: '#f2e6cc',
  giayDam: '#e3cfa6',
  kem: '#fbf3e0',
  xanhBt: '#cfebdd',
  chuXanh: '#2e7d5b',
} as const;

/** Chữ viết tay: Ink Free (có đủ dấu tiếng Việt, đã thử), dự phòng Segoe Print rồi Be Vietnam Pro */
export const FONT_VIET = "'Ink Free','Segoe Print','Be Vietnam Pro',sans-serif";

/** Giữ khung hình lại tới khi ảnh (dùng trong <image> của SVG) đã tải xong */
export const TaiAnhTruoc = ({src}: {src: string[]}) => {
  const [handle] = useState(() => delayRender('tải ảnh bàn giấy'));
  useEffect(() => {
    Promise.all(
      src.map(
        (s) =>
          new Promise<void>((ok) => {
            const im = new Image();
            im.onload = () => ok();
            im.onerror = () => ok();
            im.src = s;
          }),
      ),
    ).then(() => continueRender(handle));
  }, [handle, src]);
  return null;
};

/** Nét mực vẽ dần theo p (0..1): dùng pathLength=1 nên p là tỉ lệ độ dài. p ≥ 1 thì vẽ trọn nét. */
export const NetMuc = ({d, p, mau = MAU_GIAY.muc, w = 4, fill = 'none', op = 1}: {d: string; p: number; mau?: string; w?: number; fill?: string; op?: number}) => {
  if (p <= 0) return null;
  return <path d={d} pathLength={1} fill={fill} stroke={mau} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={p >= 1 ? undefined : `${p} 2`} opacity={op} />;
};

/** Vòng khoanh bằng bút (son), vẽ dần bằng p; trả cả điểm đầu bút để vẽ bút chì */
export const VongMuc = ({cx, cy, rx, ry, seed = 1, p, mau = MAU_GIAY.son, w = 7, op = 1}: {cx: number; cy: number; rx: number; ry: number; seed?: number; p: number; mau?: string; w?: number; op?: number}) => {
  if (p <= 0) return null;
  const d = vongMuc(cx, cy, rx, ry, seed);
  return (
    <g opacity={op}>
      <NetMuc d={d} p={p} mau={mau} w={w * 2.2} op={0.16} />
      <NetMuc d={d} p={p} mau={mau} w={w} />
    </g>
  );
};

/** Đầu bút của vòng khoanh tại tiến độ p */
export const dauVong = (cx: number, cy: number, rx: number, ry: number, seed: number, p: number): Pt => diemVong(cx, cy, rx, ry, seed, clamp01(p));

/** Chữ viết tay: từng ký tự hiện dần theo p (0..1), rung nhẹ cho đỡ đều; (x, y) là đường cơ sở; viền giấy mỏng để đọc được trên ảnh */
export const ChuVietTay = ({x, y, text, p, size = 46, mau = MAU_GIAY.muc, seed = 1, anchor = 'start', vien = MAU_GIAY.kem}: {x: number; y: number; text: string; p: number; size?: number; mau?: string; seed?: number; anchor?: 'start' | 'middle' | 'end'; vien?: string | null}) => {
  if (p <= 0) return null;
  const chars = Array.from(text);
  const n = chars.length;
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT_VIET} fontSize={size} fontWeight={700} fill={mau} stroke={vien ?? 'none'} strokeWidth={vien ? size * 0.16 : 0} strokeLinejoin="round" paintOrder="stroke" style={{whiteSpace: 'pre'}}>
      {chars.map((c, i) => {
        const o = docKyTu(p, n, i);
        const j = rungKyTu(i, seed);
        const jp = i ? rungKyTu(i - 1, seed) : {dy: 0, rot: 0};
        return (
          <tspan key={i} dy={(j.dy - jp.dy).toFixed(2)} rotate={j.rot.toFixed(2)} opacity={o}>
            {c}
          </tspan>
        );
      })}
    </text>
  );
};

/** Dấu tích vẽ tay (✓), vẽ dần theo p; (x, y) là góc dưới-trái của dấu */
export const DauTich = ({x, y, s = 1, p, mau = MAU_GIAY.chuXanh, w = 7}: {x: number; y: number; s?: number; p: number; mau?: string; w?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <NetMuc d="M 0 -16 L 14 0 L 42 -44" p={p} mau={mau} w={w} />
  </g>
);

export type DongNhan = {text: string; size?: number; mau?: string};

/**
 * Nhãn viết tay gắn vào toạ độ thế giới: một chấm ở vật, đường dẫn cong vẽ dần, rồi chữ viết từng ký tự (nhiều dòng thì dòng sau viết sau).
 * Sống trong [tu, den]; chữ không tràn khỏi vùng an toàn (đầu đường dẫn vẫn bám vật).
 */
export const NhanVietTay = ({
  t,
  cam,
  home,
  f = 1,
  mucTieu,
  lech,
  dong,
  tu,
  den,
  mau = MAU_GIAY.muc,
  tich = false,
  gach = false,
  khongDan = false,
  seed = 1,
  toiDaY = 880,
  yThapNhat = 190,
  canh,
}: {
  t: number;
  cam: Cam;
  home: Pt;
  f?: number;
  mucTieu: Pt | ((t: number) => Pt);
  /** vị trí chữ so với vật, px trên màn hình */
  lech: Pt;
  dong: DongNhan[];
  tu: number;
  den: number;
  mau?: string;
  /** dấu tích xanh đứng trước chữ */
  tich?: boolean;
  /** nét gạch chân vẽ sau khi viết xong */
  gach?: boolean;
  /** không vẽ đường dẫn và chấm đầu: chữ đứng tự do cạnh vật */
  khongDan?: boolean;
  seed?: number;
  toiDaY?: number;
  /** vị trí thấp nhất (gần mép trên màn hình nhất) của dòng chữ, px; mặc định 190 */
  yThapNhat?: number;
  /** căn chữ so với điểm đặt; mặc định theo dấu của lech.x (lech.x ≥ 0: chữ chạy sang phải) */
  canh?: 'start' | 'end';
}) => {
  if (t < tu || t > den) return null;
  const ra = 1 - muot(t, den - 0.35, 0.35);
  if (ra <= 0.001) return null;
  const mt = typeof mucTieu === 'function' ? mucTieu(t) : mucTieu;
  const s = toScreen(mt, cam, f, home);
  const anchor = canh ?? (lech.x >= 0 ? 'start' : 'end');
  // bề rộng ước của dòng dài nhất để chữ không tràn khỏi màn hình (đầu đường dẫn vẫn bám vật)
  const rong = Math.max(...dong.map((d, i) => Array.from(d.text).length * (d.size ?? (i === 0 ? 48 : 36)) * 0.5)) + (tich ? 60 : 0) + 20;
  const lo = anchor === 'start' ? 120 : 120 + rong;
  const hi = anchor === 'start' ? 1800 - rong : 1800;
  const lx = Math.max(lo, Math.min(hi, s.x + lech.x));
  const ly = Math.max(yThapNhat, Math.min(toiDaY, s.y + lech.y));
  const veDan = muot(t, tu, 0.42);
  const dau = anchor === 'start' ? -14 : 14;
  // đường dẫn cong nhẹ (bậc hai): đầu ở vật, cuối ở sát chữ
  const ex = lx + dau;
  const ey = ly - 12;
  const cx = (s.x + ex) / 2 + (ey - s.y) * 0.12;
  const cy = (s.y + ey) / 2 - (ex - s.x) * 0.12;
  const duong = `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  const t0 = tu + 0.3;
  let at = t0 + (tich ? 0.3 : 0);
  const tx = lx + (anchor === 'start' ? 6 : -6);
  let y = ly + 12;
  const phan = dong.map((d, i) => {
    const size = d.size ?? (i === 0 ? 48 : 36);
    const dur = thoiGianViet(Array.from(d.text).length);
    const el = {x: tx, y, text: d.text, size, mau: d.mau ?? mau, p: tien(t, at, dur), seed: seed + i * 5};
    at += dur + 0.1;
    y += size * 1.2;
    return el;
  });
  const cuoi = phan[phan.length - 1];
  return (
    <g opacity={ra}>
      {!khongDan && (
        <>
          <NetMuc d={duong} p={veDan} mau={MAU_GIAY.kem} w={9} />
          <NetMuc d={duong} p={veDan} mau={mau} w={3.6} />
          <circle cx={s.x} cy={s.y} r={11} fill={MAU_GIAY.kem} opacity={veDan > 0 ? 1 : 0} />
          <circle cx={s.x} cy={s.y} r={6} fill={mau} opacity={veDan > 0 ? 1 : 0} />
        </>
      )}
      {tich && <DauTich x={tx + (anchor === 'start' ? 0 : -dong[0].text.length * 24 - 56)} y={ly + 8} p={tien(t, t0, 0.3)} />}
      {phan.map((e, i) => (
        <ChuVietTay key={i} x={e.x + (tich && i === 0 && anchor === 'start' ? 56 : 0)} y={e.y} text={e.text} p={e.p} size={e.size} mau={e.mau} seed={e.seed} anchor={anchor} />
      ))}
      {gach && cuoi && (
        <NetMuc d={`M ${tx - (anchor === 'end' ? Array.from(dong[0].text).length * 22 : 0)} ${ly + 30} q ${Array.from(dong[0].text).length * 11} 6 ${Array.from(dong[0].text).length * 22} -2`} p={tien(t, at, 0.3)} mau={mau} w={3.2} op={0.7} />
      )}
    </g>
  );
};

/** Bút chì đỏ: đầu chì ở (x, y), thân vươn theo góc `goc` (độ, 0 = sang phải; thân chéo lên phải thì goc ≈ -38). Đầu nhọn, cuối phẳng. */
export const ButChi = ({x, y, goc = -38, s = 1, op = 1}: {x: number; y: number; goc?: number; s?: number; op?: number}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${goc}) scale(${s})`} opacity={op}>
    <ellipse cx={40} cy={16} rx={150} ry={12} fill="#3b2a1e" opacity={0.14} />
    <polygon points="0,0 52,-14 52,14" fill="#e8c79a" stroke={MAU_GIAY.muc} strokeWidth={3.5} strokeLinejoin="round" />
    <polygon points="0,0 14,-4.2 14,4.2" fill={MAU_GIAY.son} stroke={MAU_GIAY.muc} strokeWidth={2.5} strokeLinejoin="round" />
    <rect x={52} y={-14} width={230} height={28} fill="#d2503f" stroke={MAU_GIAY.muc} strokeWidth={3.5} />
    <line x1={52} y1={0} x2={282} y2={0} stroke="#f2a699" strokeWidth={3} opacity={0.7} />
    <rect x={282} y={-14} width={24} height={28} fill="#c9b27a" stroke={MAU_GIAY.muc} strokeWidth={3.5} />
    <rect x={306} y={-14} width={26} height={28} fill="#e9a9a0" stroke={MAU_GIAY.muc} strokeWidth={3.5} />
  </g>
);
