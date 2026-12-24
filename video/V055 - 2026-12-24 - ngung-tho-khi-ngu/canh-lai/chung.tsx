/* Phần dựng chung của các cảnh V055 (khuôn lai dọc 1080x1920): ảnh AI không tự vẽ thẻ "Ảnh minh họa" (thẻ vẽ một lần ở TheMinhHoa, phủ trên cả màn kết),
   biểu tượng (bộ chung + bộ riêng), hàng thẻ biểu tượng, huy hiệu. Vùng an toàn Reels: SAFE trong src/common/layout.ts. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {CanhAnh, type CanhAnhProps} from '../../src/common/canh-anh';
import {Hien, MAU, The} from '../../src/common/khuon-lai';
import {SAFE} from '../../src/common/layout';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {ICONS_THEM} from './bieu-tuong-them';

/** Ảnh AI không kèm thẻ (thẻ phủ riêng ở TheMinhHoa) */
export const CA = (props: CanhAnhProps) => <CanhAnh hideTag {...props} />;

/** Thẻ "Ảnh minh họa" cố định cả video, kể cả màn kết (đặt trên cùng trong video.tsx), cùng vị trí và kiểu với thẻ của CanhAnh */
export const TheMinhHoa = () => (
  <div style={{position: 'absolute', top: SAFE.watermarkTop + 70, left: 40, background: 'rgba(0,0,0,0.62)', color: '#ffffff', fontFamily: FONT, fontWeight: 700, fontSize: 30, padding: '6px 18px', borderRadius: 999, letterSpacing: 0.5, border: '1px solid rgba(255,255,255,0.35)'}}>Ảnh minh họa</div>
);

/** Biểu tượng: bộ riêng của video trước, rồi bộ chung */
export const Ico = ({ten, size = 64, color = '#ffffff', width = 3.5}: {ten: string; size?: number; color?: string; width?: number}) => {
  const body = ICONS_THEM[ten];
  if (!body) return <BieuTuong ten={ten} size={size} color={color} width={width} />;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" style={{color, display: 'block', overflow: 'visible'}}>
      {body}
    </svg>
  );
};

/** Huy hiệu nhỏ ở đầu khung, hiện trong [tu, den] */
export const Huy = ({t, tu, den, text, ico, mau = MAU.ham, top = SAFE.labelTop + 30}: {t: number; tu: number; den?: number; text: string; ico?: string; mau?: string; top?: number}) => (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, background: 'rgba(26,5,10,0.86)', border: `3px solid ${mau}`, borderRadius: 999, padding: ico ? '10px 38px 10px 20px' : '12px 38px', fontFamily: FONT, fontWeight: 800, fontSize: 44, color: '#fff', letterSpacing: 1, boxShadow: '0 10px 30px rgba(0,0,0,0.45)'}}>
      {ico && <Ico ten={ico} size={56} color={mau} />}
      {text}
    </div>
  </Hien>
);

export type Muc = {ico: string; /** số trong vòng tròn thay cho biểu tượng */ so?: number; tieuDe: string; phu?: string; /** giây thẻ hiện và sáng */ t: number; mau?: string; gach?: boolean};
/** Hàng/lưới thẻ biểu tượng, từng thẻ hiện đúng lúc nói; thẻ đang nói sáng viền, thẻ khác mờ 55 %. `kieu`: doc = biểu tượng trên chữ dưới; ngang = biểu tượng trái chữ phải */
export const LuoiChip = ({t, muc, cot, vung = {x: 40, y: 890, w: 880, h: 200}, kieu = 'doc', co = 34, hetLuc = Infinity}: {t: number; muc: Muc[]; cot: number; vung?: {x: number; y: number; w: number; h: number}; kieu?: 'doc' | 'ngang'; co?: number; hetLuc?: number}) => {
  const hang = Math.ceil(muc.length / cot);
  const gap = 20;
  const cw = (vung.w - gap * (cot - 1)) / cot;
  const ch = (vung.h - gap * (hang - 1)) / hang;
  const dang = muc.reduce((k, m, i) => (t >= m.t ? i : k), -1);
  const ico = kieu === 'doc' ? Math.min(84, ch * 0.42) : Math.min(76, ch * 0.62);
  return (
    <>
      {muc.map((m, i) => {
        if (t < m.t) return null;
        const r = Math.floor(i / cot);
        const c = i % cot;
        const trongHang = Math.min(cot, muc.length - r * cot);
        const lech = ((cot - trongHang) * (cw + gap)) / 2;
        const laDang = i === dang && t < hetLuc;
        const vao = P(t, m.t, 0.4);
        const mau = m.mau ?? MAU.ham;
        return (
          <div key={i} style={{position: 'absolute', left: vung.x + lech + c * (cw + gap), top: vung.y + r * (ch + gap), width: cw, height: ch, opacity: (laDang ? 1 : 0.6) * vao, transform: `translateY(${(1 - vao) * 26}px) scale(${laDang ? 1.03 : 1})`}}>
            <The sang={laDang} style={{width: '100%', height: '100%', display: 'flex', flexDirection: kieu === 'doc' ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: kieu === 'doc' ? 6 : 22, padding: '0 16px', textAlign: kieu === 'doc' ? 'center' : 'left', borderColor: laDang ? mau : 'rgba(255,255,255,0.16)'}}>
              <div style={{position: 'relative', width: ico, height: ico, flexShrink: 0}}>
                {m.so !== undefined ? (
                  <div style={{width: ico, height: ico, borderRadius: '50%', background: laDang ? mau : 'rgba(255,255,255,0.22)', color: '#3a0a12', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: ico * 0.62}}>{m.so}</div>
                ) : (
                  <Ico ten={m.ico} size={ico} color={laDang ? mau : '#ffd9c2'} />
                )}
                {m.gach && (
                  <svg width={ico} height={ico} viewBox="0 0 64 64" fill="none" stroke="#ff4d4d" strokeWidth={5} strokeLinecap="round" style={{position: 'absolute', inset: 0}}>
                    <circle cx="32" cy="32" r="28" />
                    <path d="M12 52 L52 12" />
                  </svg>
                )}
              </div>
              <div>
                <div style={{fontWeight: 800, fontSize: co, lineHeight: 1.15}}>{m.tieuDe}</div>
                {m.phu && <div style={{fontWeight: 500, fontSize: Math.round(co * 0.74), lineHeight: 1.25, marginTop: 4, color: 'rgba(255,255,255,0.85)'}}>{m.phu}</div>}
              </div>
            </The>
          </div>
        );
      })}
    </>
  );
};


