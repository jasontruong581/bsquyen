/* Bộ vật riêng của khe C (Chương 3 "Cơ chế", Chương 7 "Khi nào cần đi khám hoặc cấp cứu").
   - KhungGan3D: gan 3D thật (gan-3d.tsx) trong một khung canvas riêng đặt ở (cx, cy), gan nằm giữa khung nên không bị nhìn xiên.
   - KinhLup: vòng phóng to tròn chứa cận cảnh mô gan 3D (mo-gan-3d.tsx) trong canvas vuông; chieuLup chiếu điểm của mô ra toạ độ màn hình để đặt chú thích.
   - DayPhongTo: chấm trên gan + hai đường tiếp tuyến tới vòng phóng to (cho thấy vòng là mô của chính lá gan bên trái).
   - ThangMuc: thang bốn mức ở chân vùng hình (dùng suốt Chương 3, mức đang nói được tô sáng).
   - ChuThich: chú thích có đường dẫn từ một điểm. GanMuc2D: gan 2D theo mức (thêm mảng viêm cho mức 2).
   - Biểu tượng nét (viewBox -50..50) cho thẻ thông tin của Chương 3 và 7. Không mặt, không mắt trên cơ quan, tế bào. */
import type {ReactNode} from 'react';
import * as THREE from 'three';
import {CanhBaChieu} from '../../src/dai/ba-chieu';
import {CHU_C as C} from './chu-c';
import {CanhGan, type TrangThaiGan} from './gan-3d';
import {MoGan3D, viTriMayMo, type MayMo} from './mo-gan-3d';
import {DUONG_GAN, GanVe} from './vat-gan-2d';
import {CAM, DO, FONT, NAVY, XANH_LA, hien, nay, ve} from './ve-chung';

/* ---------- bốn mức: màu và vị trí ---------- */
export const MAU_MUC = ['#e9b53f', '#e57a3f', '#b9603f', '#7e3b37'];
/** Tâm x của bốn ô thang mức (cũng là tâm bốn lá gan ở c3-1) */
export const X_MUC = [301, 740, 1180, 1619];
const W_O = 410;
const Y_THANG = 806;
const H_O = 76;

/* ---------- gan 3D trong khung riêng ---------- */
/** Gan 3D thật trong canvas rong x cao, tâm canvas ở (cx, cy). `d` khoảng cách máy quay (cm): 81 → gan rộng khoảng 520 px với cao 1080. */
export const KhungGan3D = ({t, tt, cx, cy, rong = 820, cao = 1080, d = 81, xoay = 0, nghieng = 0.12, sang = 0, op = 1, y = 6}: {t: number; tt: TrangThaiGan; cx: number; cy: number; rong?: number; cao?: number; d?: number; xoay?: number; nghieng?: number; sang?: number; op?: number; y?: number}) => {
  if (op <= 0.001) return null;
  // giữ cùng số px mỗi cm như khung cao 1080 với góc nhìn 30°: tan(fov/2) tỉ lệ theo chiều cao canvas
  const fov = (2 * Math.atan(Math.tan((15 * Math.PI) / 180) * (cao / 1080)) * 180) / Math.PI;
  return (
    <div style={{position: 'absolute', left: cx - rong / 2, top: cy - cao / 2, width: rong, height: cao, opacity: op}}>
      <CanhBaChieu rong={rong} cao={cao}>
        <CanhGan t={t} tt={tt} cam={{d, y, fov}} xoay={xoay} nghieng={nghieng} sang={sang} />
      </CanhBaChieu>
    </div>
  );
};

/* ---------- vòng phóng to mô gan ---------- */
const FOV_LUP = 34;
const camLup = new THREE.PerspectiveCamera(FOV_LUP, 1, 0.1, 2000);
/** Chiếu điểm (x, y, z) của mô ra toạ độ màn hình khi mô vẽ trong KinhLup tâm (cx, cy) bán kính r */
export const chieuLup = (cam: MayMo, p: [number, number, number], cx: number, cy: number, r: number): [number, number] => {
  const {mat, nhin} = viTriMayMo(cam);
  camLup.fov = cam.fov ?? FOV_LUP;
  camLup.aspect = 1;
  camLup.position.set(...mat);
  camLup.lookAt(...nhin);
  camLup.updateProjectionMatrix();
  camLup.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(camLup);
  return [cx + v.x * r, cy - v.y * r];
};

/** Vòng phóng to tròn: viền trắng dày, bóng, bên trong là mô gan 3D theo `tt`. `s` 0..1 độ mở (phóng từ tâm). */
export const KinhLup = ({t, tt, cx, cy, r, cam, s = 1, op = 1}: {t: number; tt: TrangThaiGan; cx: number; cy: number; r: number; cam: MayMo; s?: number; op?: number}) => {
  if (s <= 0.001 || op <= 0.001) return null;
  const D = 2 * r;
  return (
    <div style={{position: 'absolute', left: cx - r, top: cy - r, width: D, height: D, opacity: op, transform: `scale(${s})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: -14, borderRadius: '50%', background: '#fffdf8', boxShadow: '0 24px 50px rgba(90,61,34,0.28)'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', background: '#f7e3d3'}}>
        <CanhBaChieu rong={D} cao={D}>
          <MoGan3D t={t} tt={tt} cam={{fov: FOV_LUP, ...cam}} />
        </CanhBaChieu>
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', boxShadow: 'inset 0 0 40px rgba(90,40,30,0.35)'}} />
      </div>
      <div style={{position: 'absolute', inset: -14, borderRadius: '50%', border: '5px solid #e7d6b8', pointerEvents: 'none'}} />
    </div>
  );
};

/** Chấm đánh dấu trên gan và hai đường tiếp tuyến tới vòng phóng to (SVG) */
export const DayPhongTo = ({t, at, x, y, r0 = 26, cx, cy, R}: {t: number; at: number; x: number; y: number; r0?: number; cx: number; cy: number; R: number}) => {
  const p = ve(t, at, 0.6);
  if (p <= 0) return null;
  const dx = cx - x;
  const dy = cy - y;
  const L = Math.hypot(dx, dy);
  const a = Math.atan2(dy, dx);
  // tiếp tuyến ngoài chung của hai đường tròn (gần đúng: lệch vuông góc theo bán kính)
  const b = Math.asin((R - r0) / L);
  const pts = [1, -1].map((sg) => {
    const g = a + sg * (Math.PI / 2 + b);
    return [x + r0 * Math.cos(g), y + r0 * Math.sin(g), cx + R * Math.cos(g), cy + R * Math.sin(g)];
  });
  return (
    <g opacity={p}>
      {pts.map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M ${x1} ${y1} L ${x1 + (x2 - x1) * p} ${y1 + (y2 - y1) * p}`} stroke="#fffdf8" strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" opacity={0.95} />
      ))}
      <circle cx={x} cy={y} r={r0} fill="#fff" fillOpacity={0.18} stroke="#fffdf8" strokeWidth={5} />
    </g>
  );
};

/* ---------- thang bốn mức ---------- */
/**
 * Thang bốn mức ở chân vùng hình (y 806-882). `sang[i]` 0..1 độ tô sáng ô i (1 = đang nói); ô không sáng mờ 0,5.
 * `at` lúc thang hiện (trượt lên). `ra` lúc ẩn (tuỳ chọn).
 */
export const ThangMuc = ({t, at, sang = [1, 1, 1, 1], ra, y = Y_THANG, docLap = false}: {t: number; at: number; sang?: number[]; ra?: number; y?: number; docLap?: boolean}) => {
  const p = hien(t, at, 0.5) * (ra !== undefined ? 1 - hien(t, ra, 0.4) : 1);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 1920, height: H_O, opacity: p, transform: `translateY(${24 * (1 - p)}px)`, fontFamily: FONT}}>
      {/* trục nhẹ → nặng chạy sau các ô */}
      <div style={{position: 'absolute', left: X_MUC[0], width: X_MUC[3] - X_MUC[0], top: H_O / 2 - 5, height: 10, borderRadius: 5, background: `linear-gradient(90deg, ${MAU_MUC.join(', ')})`, opacity: 0.5}} />
      {X_MUC.map((x, i) => {
        const s = sang[i] ?? 0;
        const delay = docLap ? 0 : i * 0.12;
        const q = hien(t, at + delay, 0.4);
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: x - W_O / 2, top: 0, width: W_O, height: H_O, borderRadius: 999, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px 0 10px', boxSizing: 'border-box',
              background: s > 0.5 ? MAU_MUC[i] : '#fffaf2', border: `4px solid ${MAU_MUC[i]}`, opacity: q * (0.5 + 0.5 * s), transform: `scale(${(0.9 + 0.1 * q) * (1 + 0.05 * s)})`,
              boxShadow: s > 0.5 ? `0 10px 24px ${MAU_MUC[i]}66` : '0 4px 10px rgba(90,61,34,0.10)',
            }}
          >
            <div style={{flex: 'none', width: 56, height: 56, borderRadius: 999, background: s > 0.5 ? '#fffaf2' : MAU_MUC[i], color: s > 0.5 ? MAU_MUC[i] : '#fff', fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {C.c_soMuc[i]}
            </div>
            <div style={{fontWeight: 800, fontSize: 25, lineHeight: 1.05, color: s > 0.5 ? '#fff' : NAVY, whiteSpace: 'nowrap'}}>{C.c_tenMuc[i]}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- chú thích ---------- */
/** Chú thích: chấm tại (px, py), đường gấp khúc tới nhãn tại (lx, ly) (tâm trái/phải của nhãn theo `ben`) */
export const ChuThich = ({t, at, px, py, lx, ly, text, mau = NAVY, ben = 'phai', an: anLuc}: {t: number; at: number; px: number; py: number; lx: number; ly: number; text: string; mau?: string; ben?: 'trai' | 'phai'; an?: number}) => {
  const p = ve(t, at, 0.5);
  const q = hien(t, at + 0.25, 0.35) * (anLuc !== undefined ? 1 - hien(t, anLuc, 0.35) : 1);
  if (p <= 0) return null;
  const op = anLuc !== undefined ? 1 - hien(t, anLuc, 0.35) : 1;
  return (
    <>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: op}}>
        <circle cx={px} cy={py} r={11} fill="#fff" stroke={mau} strokeWidth={5} />
        <path d={`M ${px} ${py} L ${px + (lx - px) * p} ${py + (ly - py) * p}`} stroke="#fffdf8" strokeWidth={9} strokeLinecap="round" />
        <path d={`M ${px} ${py} L ${px + (lx - px) * p} ${py + (ly - py) * p}`} stroke={mau} strokeWidth={4} strokeLinecap="round" />
      </svg>
      {q > 0 && (
        <div
          style={{
            position: 'absolute', top: ly, left: lx, transform: `translate(${ben === 'phai' ? '0' : '-100%'}, -50%) scale(${0.85 + 0.15 * nay(t, at + 0.25, 0.4)})`, transformOrigin: ben === 'phai' ? '0 50%' : '100% 50%',
            opacity: q, background: '#fffdf8', border: `4px solid ${mau}`, borderRadius: 18, padding: '8px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: mau, whiteSpace: 'nowrap', boxShadow: '0 8px 18px rgba(90,61,34,0.16)',
          }}
        >
          {text}
        </div>
      )}
    </>
  );
};

/* ---------- chú giải vòng phóng to ---------- */
const ICON_CG = {
  teBao: (
    <g>
      <rect x={-30} y={-26} width={60} height={52} rx={14} fill="#d99a86" stroke="#b9715e" strokeWidth={3} />
      <circle cx={-6} cy={0} r={10} fill="#7a4a8c" />
    </g>
  ),
  mo: (
    <g>
      <circle r={26} fill="#f2cf5b" stroke="#c99a2a" strokeWidth={3} />
      <ellipse cx={-8} cy={-9} rx={8} ry={5} fill="#fff8d8" opacity={0.9} />
    </g>
  ),
  viem: <path d="M 0 -28 L 24 -14 L 26 12 L 6 28 L -20 22 L -28 -2 L -16 -24 Z" fill="#8d7cc9" stroke="#6f5fb0" strokeWidth={3} strokeLinejoin="round" />,
  xo: (
    <g fill="none" stroke="#c9b9a0" strokeWidth={4} strokeLinecap="round">
      <path d="M -30 -10 Q -15 -20 0 -10 T 30 -10" />
      <path d="M -30 0 Q -15 10 0 0 T 30 0" stroke="#efe6d6" />
      <path d="M -30 10 Q -15 0 0 10 T 30 10" />
    </g>
  ),
};

/**
 * Chú giải nhỏ "Trong vòng phóng to" (2 x 2): tế bào gan, giọt mỡ, tế bào viêm, sợi xơ. Mỗi ô sáng lên khi thứ đó có mặt (`co`: giây bắt đầu có, null = chưa có),
 * ô chưa có mờ. Đặt góc trên trái tại (x, y), rộng w.
 */
export const ChuGiaiLup = ({t, at, x, y, w = 550, co, het = {}}: {t: number; at: number; x: number; y: number; w?: number; co: {mo: number | null; viem: number | null; xo: number | null}; /** giây thứ đó rút đi (ô mờ lại) */ het?: {viem?: number}}) => {
  const p = hien(t, at, 0.4);
  if (p <= 0) return null;
  const o = [
    {ic: ICON_CG.teBao, text: C.c_cgTeBao, tu: at as number | null},
    {ic: ICON_CG.mo, text: C.c_cgMo, tu: co.mo},
    {ic: ICON_CG.viem, text: C.c_cgViem, tu: co.viem, het: het.viem},
    {ic: ICON_CG.xo, text: C.c_cgXo, tu: co.xo},
  ];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${12 * (1 - p)}px)`, background: 'rgba(255,253,248,0.9)', border: '3px solid #efe2cb', borderRadius: 24, padding: '12px 18px 14px', boxSizing: 'border-box', fontFamily: FONT, boxShadow: '0 10px 22px rgba(90,61,34,0.10)'}}>
      <div style={{fontWeight: 800, fontSize: 26, color: '#5b6b7e', marginBottom: 6}}>{C.c_chuGiai}</div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 6, columnGap: 10}}>
        {o.map((r, i) => {
          const s = (r.tu === null ? 0 : hien(t, r.tu, 0.4)) * ('het' in r && r.het !== undefined ? 1 - hien(t, r.het, 0.6) : 1);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: 0.35 + 0.65 * s}}>
              <svg width={44} height={44} viewBox="-34 -34 68 68" style={{flex: 'none'}}>
                {r.ic}
              </svg>
              <div style={{fontWeight: 800, fontSize: 28, color: NAVY, whiteSpace: 'nowrap'}}>{r.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- gan 2D theo mức ---------- */
/** Gan 2D cho mức 0..4 (0 khoẻ): mức 1 mỡ, mức 2 mỡ + mảng viêm đỏ cam, mức 3 lưới xơ, mức 4 xơ dày, gan teo, bờ gồ */
export const GanMuc2D = ({muc, s = 1, t = 0, op = 1}: {muc: number; s?: number; t?: number; op?: number}) => {
  const mo = muc === 0 ? 0 : muc === 4 ? 0.55 : muc === 3 ? 0.8 : 1;
  const xo = muc >= 3 ? (muc === 4 ? 1 : 0.75) : 0;
  return (
    <g opacity={op} transform={`scale(${s * (muc === 4 ? 0.9 : 1)})`}>
      <GanVe mo={mo} xo={xo} />
      {muc === 2 && (
        <g opacity={0.55 + 0.15 * Math.sin(t * 3)}>
          <clipPath id="gm2d-c">
            <path d={DUONG_GAN} />
          </clipPath>
          <g clipPath="url(#gm2d-c)" fill="#e5533a">
            <ellipse cx={-120} cy={-40} rx={46} ry={30} opacity={0.55} />
            <ellipse cx={20} cy={-70} rx={40} ry={24} opacity={0.5} />
            <ellipse cx={-60} cy={50} rx={36} ry={24} opacity={0.5} />
            <ellipse cx={110} cy={-60} rx={30} ry={18} opacity={0.45} />
          </g>
        </g>
      )}
      {muc === 4 && (
        <g fill="none" stroke="#7a4a2a" strokeWidth={3} opacity={0.5}>
          {[[-150, -70], [-100, -20], [-40, -90], [20, -40], [90, -80], [-140, 30], [-70, 60], [40, 0]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={20} />
          ))}
        </g>
      )}
    </g>
  );
};

/* ---------- biểu tượng (viewBox -50..50) ---------- */
export const BieuTuong = {
  tieuDuong: (
    <g>
      <rect x={-22} y={-34} width={44} height={66} rx={10} fill="#dfe9f5" stroke={NAVY} strokeWidth={5} />
      <rect x={-14} y={-24} width={28} height={20} rx={4} fill="#9fd2ae" />
      <path d="M 0 10 C -8 20 -8 26 0 28 C 8 26 8 20 0 10 Z" fill={DO} />
    </g>
  ),
  huyetAp: (
    <g>
      <path d="M -34 14 A 34 34 0 1 1 34 14" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
      <path d="M -26 8 A 26 26 0 0 1 -6 -24" fill="none" stroke={XANH_LA} strokeWidth={8} />
      <path d="M -6 -24 A 26 26 0 0 1 22 -10" fill="none" stroke="#e9b53f" strokeWidth={8} />
      <path d="M 22 -10 A 26 26 0 0 1 26 8" fill="none" stroke={DO} strokeWidth={8} />
      <path d="M 0 10 L 20 -16" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
      <circle cx={0} cy={10} r={7} fill={NAVY} />
    </g>
  ),
  moMau: (
    <g>
      <path d="M -40 -6 H 40 V 14 H -40 Z" fill="#f2c7c0" stroke={DO} strokeWidth={4} />
      <circle cx={-18} cy={4} r={8} fill="#f2cf5b" stroke="#c99a2a" strokeWidth={2} />
      <circle cx={6} cy={3} r={6} fill="#f2cf5b" stroke="#c99a2a" strokeWidth={2} />
      <circle cx={24} cy={5} r={7} fill="#f2cf5b" stroke="#c99a2a" strokeWidth={2} />
      <path d="M -40 -22 C -20 -30 20 -30 40 -22 M -40 30 C -20 38 20 38 40 30" fill="none" stroke={DO} strokeWidth={4} opacity={0.5} />
    </g>
  ),
  timMach: (
    <g>
      <path d="M 0 34 C -40 6 -40 -30 -18 -32 C -8 -33 -2 -26 0 -20 C 2 -26 8 -33 18 -32 C 40 -30 40 6 0 34 Z" fill="#e5786b" stroke={DO} strokeWidth={4} />
      <path d="M -34 0 H -14 L -8 -12 L 0 14 L 8 -4 L 12 0 H 34" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  lich: (
    <g>
      <rect x={-34} y={-28} width={68} height={62} rx={8} fill="#fff" stroke={NAVY} strokeWidth={5} />
      <rect x={-34} y={-28} width={68} height={18} rx={6} fill={CAM} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-26 + c * 14} y={-2 + r * 12} width={9} height={8} rx={2} fill={r === 1 && c === 2 ? XANH_LA : '#cfd8e3'} />))}
      <path d="M -18 -36 V -22 M 18 -36 V -22" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
    </g>
  ),
  sieuAm: (
    <g>
      <path d="M -14 -36 H 14 L 18 6 C 18 18 -18 18 -18 6 Z" fill="#dfe9f5" stroke={NAVY} strokeWidth={5} />
      <path d="M -20 18 Q 0 30 20 18" fill="none" stroke={NAVY} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-20 - i * 8} ${28 + i * 8} Q 0 ${42 + i * 10} ${20 + i * 8} ${28 + i * 8}`} fill="none" stroke={CAM} strokeWidth={4} opacity={0.8 - i * 0.2} />
      ))}
    </g>
  ),
  dongHoCat: (
    <g>
      <path d="M -24 -36 H 24 M -24 36 H 24" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
      <path d="M -18 -36 C -18 -10 -4 -6 -4 0 C -4 6 -18 10 -18 36 H 18 C 18 10 4 6 4 0 C 4 -6 18 -10 18 -36 Z" fill="#fff6e3" stroke={NAVY} strokeWidth={4} />
      <path d="M -12 -24 H 12 L 2 -4 H -2 Z" fill="#e9b53f" />
      <path d="M -14 34 C -10 20 10 20 14 34 Z" fill="#e9b53f" />
    </g>
  ),
  vangDa: (
    <g>
      <ellipse cx={0} cy={0} rx={38} ry={22} fill="#fff6c8" stroke={NAVY} strokeWidth={4} />
      <circle cx={0} cy={0} r={14} fill="#8a6a3a" />
      <circle cx={0} cy={0} r={6} fill="#2e2119" />
      <ellipse cx={-24} cy={2} rx={7} ry={9} fill="#f2d84a" opacity={0.8} />
      <ellipse cx={24} cy={2} rx={7} ry={9} fill="#f2d84a" opacity={0.8} />
    </g>
  ),
  bungChuong: (
    <g>
      <path d="M -20 -38 C -24 -10 -36 6 -30 26 C -24 40 24 40 30 26 C 36 6 24 -10 20 -38" fill="#bcd7ee" stroke={NAVY} strokeWidth={4} />
      <ellipse cx={0} cy={14} rx={26} ry={20} fill="#dbe9f6" stroke={NAVY} strokeWidth={3} />
      <path d="M -42 6 L -34 6 M 34 6 L 42 6 M -40 -2 L -46 -8 M 40 -2 L 46 -8" stroke={CAM} strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  luLan: (
    <g>
      <circle cx={-4} cy={6} r={28} fill="#e8e2f5" stroke={NAVY} strokeWidth={4} />
      <path d="M -16 6 C -16 -8 8 -8 8 4 C 8 14 -6 14 -6 6" fill="none" stroke="#7d6bb5" strokeWidth={4} strokeLinecap="round" />
      <text x={22} y={-18} fontFamily={FONT} fontWeight={900} fontSize={22} fill={NAVY}>z</text>
      <text x={32} y={-32} fontFamily={FONT} fontWeight={900} fontSize={16} fill={NAVY}>z</text>
    </g>
  ),
  nonMau: (
    <g>
      <path d="M -30 2 H 30 C 30 24 18 34 0 34 C -18 34 -30 24 -30 2 Z" fill="#dfe9f5" stroke={NAVY} strokeWidth={4} />
      <path d="M 0 -36 C -10 -22 -12 -14 0 -10 C 12 -14 10 -22 0 -36 Z" fill={DO} />
      <ellipse cx={0} cy={8} rx={20} ry={5} fill={DO} opacity={0.6} />
    </g>
  ),
  phanDen: (
    <g>
      <circle r={34} fill="#fff" stroke={NAVY} strokeWidth={4} />
      <path d="M -14 -8 C -22 6 -20 22 0 24 C 20 22 22 6 14 -8 C 8 -20 -8 -20 -14 -8 Z" fill="#2b2420" />
      <path d="M -6 -4 Q 0 -10 6 -4" stroke="#6a5a50" strokeWidth={3} fill="none" />
    </g>
  ),
  chuThap: (
    <g>
      <circle r={38} fill="#fff" stroke={DO} strokeWidth={5} />
      <path d="M -9 -26 H 9 V -9 H 26 V 9 H 9 V 26 H -9 V 9 H -26 V -9 H -9 Z" fill={DO} />
    </g>
  ),
  dienThoai: (
    <g>
      <rect x={-20} y={-38} width={40} height={76} rx={9} fill={NAVY} />
      <rect x={-15} y={-30} width={30} height={54} rx={4} fill="#e7f1fb" />
      <circle cx={0} cy={31} r={3.5} fill="#fff" />
      <path d="M 26 -24 Q 36 -12 26 0 M 32 -32 Q 46 -12 32 8" fill="none" stroke={DO} strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  ongNghiem: (
    <g>
      <path d="M -10 -38 H 10 V 24 C 10 34 -10 34 -10 24 Z" fill="#fff" stroke={NAVY} strokeWidth={4} />
      <path d="M -10 2 H 10 V 24 C 10 34 -10 34 -10 24 Z" fill="#e9b53f" />
      <path d="M -16 -38 H 16" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
    </g>
  ),
  bacSi: (
    <g>
      <circle cx={0} cy={-16} r={16} fill="#f4cfae" stroke="#5a3d2b" strokeWidth={3} />
      <path d="M -30 38 C -30 6 30 6 30 38 Z" fill="#fff" stroke={NAVY} strokeWidth={4} />
      <path d="M -10 12 C -14 24 -2 30 4 22" fill="none" stroke={NAVY} strokeWidth={4} />
      <circle cx={5} cy={20} r={4} fill={NAVY} />
    </g>
  ),
  tinTot: (
    <g>
      <circle r={36} fill="#e3f2e3" stroke={XANH_LA} strokeWidth={5} />
      <path d="M -16 0 L -4 12 L 18 -12" fill="none" stroke={XANH_LA} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  ganNho: (
    <g transform="scale(0.2)">
      <GanVe mo={0.6} />
    </g>
  ),
  nguoiCanh: (
    <g>
      <circle cx={0} cy={-26} r={12} fill="#f4cfae" stroke="#5a3d2b" strokeWidth={3} />
      <path d="M -16 -6 H 16 L 12 20 H -12 Z" fill="#7fa7d4" />
      <path d="M -8 20 L -14 40 M 8 20 L 16 38" stroke="#4f5d75" strokeWidth={7} strokeLinecap="round" />
      <path d="M -16 -2 L -28 12 M 16 -2 L 26 -16" stroke="#7fa7d4" strokeWidth={7} strokeLinecap="round" />
    </g>
  ),
} satisfies Record<string, ReactNode>;
