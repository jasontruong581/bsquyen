/* KHE C của khung ghép toàn video V024: Chương 3 "Cơ chế", Chương 7 "Khi nào cần đi khám hoặc cấp cứu". Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ. Bảng từng cảnh ở ch-c-bang.tsx; bộ vật ở vat-c.tsx; chữ trên hình ở chu-c.ts; SFX ở ch-c-sfx.ts.
   Chương 3 có thêm một lớp CỐ ĐỊNH ngoài máy quay của bảng: thang bốn mức ở chân vùng hình (c3-1 … c3-7), mức đang nói được tô sáng,
   và ở c3-7 mũi tên xanh vòng từ mức 2 về mức 1. */
import {AbsoluteFill} from 'remotion';
import {BANG_C3, BANG_C7} from './ch-c-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {canh, tuKhoa} from './moc-day-du';
import {ThangMuc, X_MUC} from './vat-c';
import {ChuongBang, NenGiay, XANH_LA, hien, ve} from './ve-chung';

const batDau = (id: string) => canh.find((c) => c.id === id)!.batDau;

/** Độ tô sáng của bốn ô thang mức theo thời gian trong Chương 3 */
const sangThang = (t: number): number[] => {
  const b2 = batDau('c3-2');
  const b6 = batDau('c3-6');
  const b7 = batDau('c3-7');
  if (t < b2) return [1, 1, 1, 1];
  if (t >= b6 && t < b7) return [1, 1, 1, 1].map(() => hien(t, b6, 0.4));
  if (t >= b7) {
    const tVe = tuKhoa('c3-7', 'trở về');
    const u = hien(t, tVe, 0.5);
    return [u, 1 - u, 0, 0];
  }
  const moc = ['c3-2', 'c3-3', 'c3-4', 'c3-5', 'c3-6'].map(batDau);
  return [0, 1, 2, 3].map((i) => hien(t, moc[i], 0.4) * (1 - hien(t, moc[i + 1], 0.4)));
};

const LopChuong3 = ({t}: {t: number}) => {
  const vao = tuKhoa('c3-1', 'bốn');
  const ra = batDau('c3-8') - 0.3;
  const tVe = tuKhoa('c3-7', 'trở về');
  const p = ve(t, tVe - 0.1, 0.7);
  return (
    <>
      <ThangMuc t={t} at={vao} sang={sangThang(t)} ra={ra} />
      {p > 0 && t < ra + 0.4 && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: 1 - hien(t, ra, 0.4)}}>
          {(() => {
            const x1 = X_MUC[1];
            const x2 = X_MUC[0];
            const y = 800;
            const L = 560;
            return (
              <g>
                <path d={`M ${x1 - 40} ${y} C ${x1 - 120} ${y - 56}, ${x2 + 120} ${y - 56}, ${x2 + 40} ${y}`} fill="none" stroke="#fffdf8" strokeWidth={16} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
                <path d={`M ${x1 - 40} ${y} C ${x1 - 120} ${y - 56}, ${x2 + 120} ${y - 56}, ${x2 + 40} ${y}`} fill="none" stroke={XANH_LA} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
                {p > 0.92 && <path d={`M ${x2 + 30} ${y - 30} L ${x2 + 40} ${y} L ${x2 + 70} ${y - 10}`} fill="none" stroke={XANH_LA} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />}
              </g>
            );
          })()}
        </svg>
      )}
    </>
  );
};

export const PhanC = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 3)
    return (
      <AbsoluteFill>
        <ChuongBang frame={frame} chuong={3} cac={BANG_C3} nen={<NenGiay t={t} seed={3} mau="#fbefe4" dom={['#f6d6c4', '#ecdcc6']} />} />
        <LopChuong3 t={t} />
      </AbsoluteFill>
    );
  if (c === 7) return <ChuongBang frame={frame} chuong={7} cac={BANG_C7} nen={<NenGiay t={t} seed={7} />} />;
  return <KheGiuCho frame={frame} chuong={[3, 7]} />;
};
