/* Dùng chung cho khung ghép toàn video V024 và bốn khe chương (ch-a, ch-b, ch-c, ch-d). Chỉ ĐỌC từ đây, đừng sửa.
   Khung tuyệt đối: mọi khe nhận `frame` (khung 30 fps trong cả video), tự tra chương/cảnh bằng các hàm dưới và trả null ngoài phạm vi của mình.
   Giây <-> khung: giay = frame / FPS; sangKhung(giay) ở moc-day-du.ts. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {MAU} from '../../src/dai/layout-ngang';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {RuyBangGiay} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-ban-giay';
import {canh, canhTai, chuongs, TONG_KHUNG, timelineDayDu} from './moc-day-du';

/** Chữ ký chung của mọi khe: `frame` tuyệt đối; hienPhuDe chỉ để biết (phụ đề do khung ghép vẽ, KHÔNG tự vẽ phụ đề trong khe) */
export type KheProps = {frame: number; hienPhuDe: boolean};

export const KEM = '#fbf1e1';
export const SO_CHUONG = chuongs.length; // 9: 0 Mở đầu … 8 Kết
/** Khung bắt đầu chương i (làm tròn như cách Mix đặt giọng của cảnh đầu chương) */
export const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * FPS);
/** Khung hết chương i (độc quyền): chương kế bắt đầu; chương cuối hết ở TONG_KHUNG */
export const khungHetChuong = (i: number) => (i + 1 < SO_CHUONG ? khungBatDauChuong(i + 1) : TONG_KHUNG);
/** Số chương (0..8) đang chạy ở khung `frame` */
export const chuongTaiKhung = (frame: number) => {
  for (let i = SO_CHUONG - 1; i >= 0; i--) if (frame >= khungBatDauChuong(i)) return i;
  return 0;
};
/** Cảnh đang nói (hoặc đang nghỉ sau cảnh) ở khung `frame` */
export const canhTaiKhung = (frame: number) => canhTai(frame / FPS);
/** Khung bắt đầu và hết (độc quyền) của một cảnh theo mã ("c5-2"): từ lúc lời cảnh bắt đầu tới lúc cảnh kế bắt đầu */
export const khungCanh = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return {tu: Math.round(c.batDau * FPS), den: Math.round(c.hetCanh * FPS)};
};
/** Lời đọc hiển thị của một cảnh (từ timeline, đã ghép chữ) */
export const loiCanh = (id: string) => (timelineDayDu.scenes.find((s) => s.id === id)?.words ?? []).map((w) => w.text).join(' ');

/* ---------- ruy băng chương ---------- */
/** Nhãn ruy băng của chương i: "Chương 3 · Cơ chế" (Chương 0 không có ruy băng) */
export const nhanChuong = (i: number) => `Chương ${i} · ${chuongs[i].ten}`;

/** Ruy băng kiểu 'pho' (dải navy): bề rộng tự theo độ dài nhãn, vì tên chương V024 dài hơn V022 ("Nguyên nhân và yếu tố nguy cơ", "Khi nào cần đi khám hoặc cấp cứu") */
const RuyBangPho = ({t, tu, den, text}: {t: number; tu: number; den: number; text: string}) => {
  if (t < tu || t > den) return null;
  const rong = Math.max(640, 36 + Math.ceil(text.length * 21.5) + 56);
  const vao = smooth(clamp01((t - tu) / 0.45));
  const ra = smooth(clamp01((t - (den - 0.4)) / 0.4));
  const dx = -rong * (1 - vao) - rong * ra;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${dx} 60)`}>
        <path d={`M 0 0 H ${rong} L ${rong - 28} 36 L ${rong} 72 H 0 Z`} fill={MAU.navy} />
        <path d="M 0 72 H 36 L 0 100 Z" fill="#0b2744" />
        <text x={36} y={50} fontFamily={FONT} fontWeight={700} fontSize={36} fill={KEM}>
          {text}
        </text>
      </g>
    </svg>
  );
};

/**
 * Ruy băng chương: dải nhỏ góc trên trái, trượt vào rồi ra, hiện 2,5 s từ 0,2 s sau `batDau` (khung chương bắt đầu).
 * `ten` là cả nhãn (vd nhanChuong(3)). `kieu`: 'pho' dải navy (thế giới Phố gan), 'giay' dải đỏ giấy (thế giới Bàn giấy).
 * Chương 0 không dùng ruy băng.
 */
export const RuyBangChuong = ({frame, ten, batDau, kieu = 'pho'}: {frame: number; ten: string; batDau: number; kieu?: 'pho' | 'giay'}) => {
  const t = frame / FPS;
  const tu = batDau / FPS + 0.2;
  const den = tu + 2.5;
  return kieu === 'giay' ? <RuyBangGiay t={t} tu={tu} den={den} text={ten} /> : <RuyBangPho t={t} tu={tu} den={den} text={ten} />;
};

/* ---------- khe giữ chỗ ---------- */
/**
 * Chỗ giữ cho cảnh chưa dựng: nền kem, dòng chữ lớn "[CHỖ GIỮ: Chương N, cảnh <id>]" và lời đọc của cảnh.
 * Trả null khi `frame` không thuộc các chương trong `chuong`. Builder thay nó bằng cảnh thật, dựng tới đâu thay tới đó.
 */
export const KheGiuCho = ({frame, chuong, ruyBang = true}: {frame: number; chuong: number | number[]; /** false: không vẽ ruy băng chương mặc định (khe tự vẽ ruy băng kiểu khác) */ ruyBang?: boolean}) => {
  const ds = Array.isArray(chuong) ? chuong : [chuong];
  const c = chuongTaiKhung(frame);
  if (!ds.includes(c)) return null;
  const canhHienTai = canhTaiKhung(frame);
  return (
    <AbsoluteFill style={{background: KEM, fontFamily: FONT, alignItems: 'center', justifyContent: 'center', padding: '0 160px'}}>
      <div style={{position: 'absolute', inset: 28, border: '6px dashed #d8c9a8', borderRadius: 28}} />
      <div style={{fontWeight: 900, fontSize: 76, lineHeight: 1.2, color: '#123b63', textAlign: 'center'}}>{`[CHỖ GIỮ: Chương ${c}, cảnh ${canhHienTai.id}]`}</div>
      <div style={{marginTop: 36, fontWeight: 600, fontSize: 36, lineHeight: 1.4, color: '#4a5b6e', textAlign: 'center', maxWidth: 1500}}>{loiCanh(canhHienTai.id)}</div>
      {c > 0 && ruyBang && <RuyBangChuong frame={frame} ten={nhanChuong(c)} batDau={khungBatDauChuong(c)} />}
    </AbsoluteFill>
  );
};
