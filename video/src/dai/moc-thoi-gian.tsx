/* Mốc thời gian trên trục gãy (đoạn cổ đại nén) với con trỏ chạy theo lời đọc. */
import {FONT} from '../common/overlays';
import {applyEase, clamp01} from './util';
import {popScale} from './flat-math';
import {CONTENT, MAU, SAFE_NGANG, W} from './layout-ngang';
import {envelope} from './photo-card-math';
import {makeTrucGay, namTaiThoiDiem, nhanNam, type DoanTruc} from './truc-gay';

export type Moc = {
  /** năm (TCN là số âm, vd -1550) */
  nam: number;
  /** tên sự kiện, ngắn (1-2 dòng, tối đa khoảng 30 ký tự), vd "Banting và Best" */
  nhan: string;
  /** đặt nhãn phía trên trục (true) hay dưới (false); bỏ trống thì xen kẽ */
  tren?: boolean;
  /** chữ lớn thay cho cách ghi năm, vd "11/01/1922" khi trục đo bằng ngày thay vì năm */
  nhanLon?: string;
};

export type MocThoiGianProps = {
  t: number;
  /** giây trục bắt đầu hiện */
  at: number;
  /** giây trục mờ ra (bỏ trống = ở lại) */
  den?: number;
  moc: Moc[];
  /** các đoạn của trục gãy theo thứ tự thời gian, vd [{tu: -1550, den: 200, rong: 1}, {tu: 1600, den: 2026, rong: 5}] */
  doan: DoanTruc[];
  /** mốc con trỏ theo giây: [{t: 12, nam: 1674}, {t: 20, nam: 1922}]; có thì con trỏ chạy, mốc hiện khi con trỏ đi qua. Bỏ trống: hiện mọi mốc ngay, không con trỏ */
  conTro?: {t: number; nam: number}[];
  /** tung độ đường trục (px), mặc định giữa vùng nội dung */
  y?: number;
  /** chữ trên con trỏ theo giá trị trục; mặc định ghi năm. Trả về chuỗi rỗng thì con trỏ không có chữ */
  dinhDangConTro?: (nam: number) => string;
};

const NHAN_W = 360;

export const MocThoiGian = ({t, at, den, moc, doan, conTro, y = CONTENT.y + 330, dinhDangConTro = (n) => nhanNam(Math.round(n))}: MocThoiGianProps) => {
  const a = envelope(t, at, den ?? at + 1e6, 0.5, den === undefined ? 0 : 0.5);
  if (a <= 0) return null;
  const x0 = CONTENT.x + 40;
  const trucW = CONTENT.w - 80;
  const truc = makeTrucGay(doan, x0, trucW);
  const namNay = conTro ? namTaiThoiDiem(t, conTro) : doan[doan.length - 1].den;
  const xNay = truc.xOf(namNay);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, opacity: a, fontFamily: FONT}}>
      {/* đường trục: mờ ở nền, đậm tới vị trí con trỏ */}
      {truc.doan.map((d, i) => (
        <div key={`n${i}`} style={{position: 'absolute', left: d.from, top: y - 4, width: d.width, height: 8, borderRadius: 4, background: MAU.vien}} />
      ))}
      {truc.doan.map((d, i) => {
        const dai = clamp01((xNay - d.from) / d.width) * d.width;
        return dai > 0 ? <div key={`d${i}`} style={{position: 'absolute', left: d.from, top: y - 4, width: dai, height: 8, borderRadius: 4, background: MAU.navy}} /> : null;
      })}
      {/* dấu gãy: hai nét chéo giữa hai đoạn */}
      {truc.gay.map((gx, i) => (
        <svg key={i} style={{position: 'absolute', left: gx - 20, top: y - 28}} width={40} height={56}>
          <path d="M8 52 L20 4 M22 52 L34 4" stroke={MAU.cam} strokeWidth={6} strokeLinecap="round" fill="none" />
        </svg>
      ))}
      {moc.map((m, i) => {
        const mx = truc.xOf(m.nam);
        // tiến độ hiện của mốc: theo vị trí con trỏ, hoặc lần lượt cách nhau 0,25 s khi không có con trỏ
        const p = conTro ? clamp01((xNay - mx + 12) / 60) : clamp01((t - at - i * 0.25) / 0.4);
        if (p <= 0) return null;
        const tren = m.tren ?? i % 2 === 0;
        const scale = 0.7 + 0.3 * Math.min(1.08, popScale(p * 0.45));
        const left = Math.min(W - SAFE_NGANG.sideMargin - NHAN_W, Math.max(SAFE_NGANG.sideMargin, mx - NHAN_W / 2));
        return (
          <div key={i} style={{opacity: applyEase('out', p)}}>
            <div style={{position: 'absolute', left: mx - 14, top: y - 14, width: 28, height: 28, borderRadius: 14, background: MAU.trang, border: `7px solid ${MAU.navy}`, boxSizing: 'border-box', transform: `scale(${scale})`}} />
            <div style={{position: 'absolute', left: mx - 2, top: tren ? y - 96 : y + 14, width: 4, height: 82, background: MAU.vien}} />
            <div
              style={{
                position: 'absolute',
                left,
                width: NHAN_W,
                textAlign: 'center',
                color: MAU.navy,
                ...(tren ? {bottom: 1080 - (y - 100)} : {top: y + 100}),
              }}
            >
              <div style={{fontWeight: 900, fontSize: 56, lineHeight: 1.1}}>{m.nhanLon ?? nhanNam(m.nam)}</div>
              <div style={{fontWeight: 700, fontSize: 34, lineHeight: 1.2, color: MAU.chuPhu, marginTop: 4}}>{m.nhan}</div>
            </div>
          </div>
        );
      })}
      {conTro && (
        <div style={{position: 'absolute', left: xNay - 60, top: y - 108, width: 120, textAlign: 'center'}}>
          <div style={{fontWeight: 900, fontSize: 40, color: MAU.cam, lineHeight: 1, minHeight: 40}}>{dinhDangConTro(namNay)}</div>
          <svg width={36} height={26} style={{marginTop: 4}}>
            <path d="M0 0 H36 L18 26 Z" fill={MAU.cam} />
          </svg>
        </div>
      )}
    </div>
  );
};
