/* Phần dựng riêng của V062 dùng lại nhiều lần trong canh.tsx: biểu tượng thêm (ngoài bộ chung), thẻ ngang biểu tượng + chữ,
   thẻ "Ảnh minh họa" vẽ lại phía trên màn kết, chip "BƯỚC n". Bộ chung ở src/common/khuon-lai.tsx và bieu-tuong.tsx không sửa. */
import type {ReactNode} from 'react';
import {BieuTuong} from '../../src/common/bieu-tuong';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Hien, MAU, The, Vien} from '../../src/common/khuon-lai';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';

const RIENG: Record<string, ReactNode> = {
  giot: <path d="M32 6 C32 6 14 28 14 40 A18 18 0 0 0 50 40 C50 28 32 6 32 6 Z M24 42 A9 9 0 0 0 32 50" />,
  giotDac: <path d="M32 6 C32 6 14 28 14 40 A18 18 0 0 0 50 40 C50 28 32 6 32 6 Z" fill="currentColor" />,
  muoi: (
    <>
      <path d="M22 20 H42 L46 30 V54 H18 V30 Z M22 20 L24 12 H40 L42 20" />
      <circle cx="26" cy="38" r="1.8" fill="currentColor" />
      <circle cx="34" cy="38" r="1.8" fill="currentColor" />
      <circle cx="30" cy="46" r="1.8" fill="currentColor" />
      <circle cx="38" cy="46" r="1.8" fill="currentColor" />
    </>
  ),
  thit: (
    <>
      <path d="M10 36 C10 20 26 12 40 16 C54 20 58 36 48 46 C38 56 22 54 14 48 C10 44 10 40 10 36 Z" />
      <circle cx="36" cy="34" r="6" />
    </>
  ),
  nhietKe: (
    <>
      <path d="M26 8 H38 V36 A12 12 0 1 1 26 36 Z" />
      <path d="M32 22 V44" />
      <circle cx="32" cy="46" r="3" fill="currentColor" />
    </>
  ),
  matNon: (
    <>
      <circle cx="32" cy="32" r="22" />
      <path d="M22 26 L28 28 M42 26 L36 28 M22 44 Q27 38 32 44 T42 44" />
    </>
  ),
  tiaChop: <path d="M36 6 L16 36 H30 L26 58 L48 26 H34 Z" />,
  vienSoi: <path d="M14 40 L20 22 L34 14 L50 22 L54 38 L42 52 L24 52 Z M24 28 L32 36 L44 30" />,
  binhThi: <path d="M26 8 H38 M28 8 V28 L12 54 H52 L36 28 V8 M20 44 H44" />,
  tinhThe: <path d="M32 6 L54 19 V45 L32 58 L10 45 V19 Z M32 6 V32 M10 19 L32 32 L54 19" />,
  kimCuong: <path d="M16 12 H48 L58 26 L32 58 L6 26 Z M6 26 H58 M24 12 L20 26 L32 58 M40 12 L44 26 L32 58" />,
  mui: <path d="M10 32 H48 M36 18 L50 32 L36 46" />,
  khien: <path d="M32 6 L54 14 V32 Q54 48 32 58 Q10 48 10 32 V14 Z M22 32 L30 40 L44 24" />,
  thanKhoe: <path d="M30 8 C16 8 10 20 10 34 C10 48 20 56 30 56 C34 56 36 52 36 48 C36 44 32 44 32 38 C32 32 40 34 46 28 C54 20 46 8 30 8 Z" />,
  mayMoc: <path d="M8 46 Q8 36 18 36 Q18 24 30 24 Q36 14 46 20 Q58 20 56 34 Q60 46 48 46 Z" />,
  mat: (
    <>
      <path d="M4 32 Q32 8 60 32 Q32 56 4 32 Z" />
      <circle cx="32" cy="32" r="9" />
    </>
  ),
  tuyenGiap: (
    <>
      <path d="M30 14 C16 10 8 22 12 40 C14 48 24 50 28 42 C30 36 30 22 30 14 Z" />
      <path d="M34 14 C48 10 56 22 52 40 C50 48 40 50 36 42 C34 36 34 22 34 14 Z" />
      <path d="M28 32 H36" />
    </>
  ),
  tim: <path d="M32 56 C10 40 8 22 20 14 C27 10 32 16 32 20 C32 16 37 10 44 14 C56 22 54 40 32 56 Z" />,
  pin: <path d="M6 20 H48 V44 H6 Z M48 28 H58 V36 H48 M14 28 V36 M22 28 V36" />,
  canThang: <path d="M32 10 V52 M18 52 H46 M10 24 H54 M10 24 L4 38 H16 Z M54 24 L48 38 H60 Z" />,
  bangTuyet: <path d="M32 6 V58 M10 19 L54 45 M54 19 L10 45 M26 10 L32 16 L38 10 M26 54 L32 48 L38 54" />,
  daKho: <path d="M10 14 H54 V50 H10 Z M10 28 L26 24 L32 34 L46 28 L54 34 M26 24 L24 14 M32 34 L36 50" />,
  vien: <path d="M14 40 L40 14 A10 10 0 0 1 54 28 L28 54 A10 10 0 0 1 14 40 Z M27 27 L41 41" />,
  manhVo: <path d="M10 14 L30 26 L22 6 M54 18 L38 30 L52 46 M14 50 L30 38 L26 58 M48 58 L40 44" />,
  bongDen: (
    <>
      <path d="M22 40 C14 32 16 14 32 12 C48 14 50 32 42 40 C40 44 40 46 40 50 H24 C24 46 24 44 22 40 Z" />
      <path d="M26 56 H38" />
    </>
  ),
};

export const Bt = ({ten, size = 64, color = '#ffffff', width = 3.5}: {ten: string; size?: number; color?: string; width?: number}) => {
  const body = RIENG[ten];
  if (!body) return <BieuTuong ten={ten} size={size} color={color} width={width} />;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" style={{color, display: 'block', overflow: 'visible'}}>
      {body}
    </svg>
  );
};

/** Thẻ ngang: vòng tròn biểu tượng bên trái, chữ bên phải. Đặt tại (x, y) với chiều rộng w; `phu` là dòng chữ nhỏ dưới tiêu đề. */
export const TheNgang = ({t, tu, den, y, x = 70, w = 880, bieuTuong, text, phu, mau = MAU.ham, sang = true, co = 56, cao = 150, mo = 1, dem = 0}: {t: number; tu: number; den?: number; y: number; x?: number; w?: number; bieuTuong: string; text: string; phu?: string; mau?: string; sang?: boolean; co?: number; cao?: number; mo?: number; /** lề trên, dưới trong thẻ */ dem?: number}) => {
  // chữ vừa một dòng nếu được (không nhỏ hơn 38 px), không thì xuống hai dòng và thẻ cao thêm
  const cc = useCoChu();
  const rong = w - 68 - (cao - 40) - 28 - 10;
  const size = Math.max(38, Math.min(co, Math.floor(rong / (0.72 * text.length))));
  return (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: x, top: y, width: w}}>
    <The sang={sang} mo={mo} style={{minHeight: cao, display: 'flex', alignItems: 'center', gap: 28, padding: `${dem}px 34px`, borderColor: sang ? mau : 'rgba(255,255,255,0.2)'}}>
      <div style={{width: cao - 40, height: cao - 40, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: `3px solid ${mau}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <Bt ten={bieuTuong} size={cao - 80} color={mau} />
      </div>
      <div style={{flex: 1}}>
        <Chu style={{fontWeight: 900, fontSize: size, lineHeight: 1.12}}>{text}</Chu>
        {phu && <Chu style={{fontWeight: 600, fontSize: cc(Math.round(Math.min(co, size + 8) * 0.58)), marginTop: 6, color: 'rgba(255,255,255,0.85)', lineHeight: 1.2}}>{phu}</Chu>}
      </div>
    </The>
  </Hien>
  );
};

/** Thẻ vuông biểu tượng trên, chữ dưới (lưới 2x2) */
export const TheVuong = ({t, tu, den, x, y, w = 410, cao = 300, bieuTuong, text, phu, mau = MAU.ham, sang = false, co = 46}: {t: number; tu: number; den?: number; x: number; y: number; w?: number; cao?: number; bieuTuong: string; text: string; phu?: string; mau?: string; sang?: boolean; co?: number}) => {
  const cc = useCoChu();
  return (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: x, top: y, width: w}}>
    <The sang={sang} style={{height: cao, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, textAlign: 'center', padding: '0 14px', borderColor: sang ? mau : 'rgba(255,255,255,0.2)'}}>
      <Bt ten={bieuTuong} size={110} color={mau} />
      <Chu style={{fontWeight: 900, fontSize: cc(co), lineHeight: 1.12}}>{text}</Chu>
      {phu && <Chu style={{fontWeight: 600, fontSize: cc(Math.round(co * 0.6)), color: 'rgba(255,255,255,0.85)'}}>{phu}</Chu>}
    </The>
  </Hien>
  );
};

/** Chip "BƯỚC n" (hoặc tên chặng) ở đầu khung, giữ trong [tu, den] */
export const Chip = ({t, tu, den, so, text}: {t: number; tu: number; den: number; so?: number | string; text: string}) => (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: 0, right: 0, top: SAFE.labelTop + 30, display: 'flex', justifyContent: 'center'}}>
    <Vien so={so} text={text} style={text.length > 24 ? {fontSize: 36, padding: '12px 28px'} : undefined} />
  </Hien>
);

/** Thẻ "Ảnh minh họa" vẽ lại cho màn kết (màn kết kem phủ gần kín nên thẻ của CanhAnh bị che) */
export const TheAnhMinhHoa = () => (
  <div style={{position: 'absolute', top: SAFE.watermarkTop + 70, left: 40, background: 'rgba(0,0,0,0.6)', color: '#ffffff', fontFamily: FONT, fontWeight: 700, fontSize: 30, padding: '6px 18px', borderRadius: 999, letterSpacing: 0.5}}>Ảnh minh họa</div>
);

/** Chuỗi chip nằm ngang, mỗi chip hiện đúng lúc nói, nối bằng mũi tên (vd. Methanol › Formaldehyde › Axit formic). Chữ ≥ 34 px, vừa trong 860 px. */
export const ChuoiChip = ({t, y, den, muc, x = 60, co = 34, mui = true}: {t: number; y: number; den: number; mui?: boolean; muc: {text: string; tu: number; mau?: string}[]; x?: number; co?: number}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 860, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
    {muc.map((m, i) => (
      <div key={m.text} style={{display: 'flex', alignItems: 'center', gap: 10}}>
        {mui && i > 0 && (
          <Hien t={t} tu={m.tu - 0.1} den={den} dy={0}>
            <Chu style={{fontWeight: 900, fontSize: co + 4, color: MAU.ham, whiteSpace: 'nowrap'}}>›</Chu>
          </Hien>
        )}
        <Hien t={t} tu={m.tu} den={den} dy={14}>
          <The sang={t >= m.tu && (i === muc.length - 1 || t < muc[i + 1].tu)} style={{padding: '12px 18px', borderColor: m.mau ?? MAU.ham}}>
            <Chu style={{fontWeight: 900, fontSize: co, whiteSpace: 'nowrap', color: '#fff', lineHeight: 1.1}}>{m.text}</Chu>
          </The>
        </Hien>
      </div>
    ))}
  </div>
);
