/* Nhịp cảnh của V070 (khuôn V056): một cảnh lời đọc cắt thành nhiều "ca" ngắn, đổi bằng cắt thẳng; vào chương mới hoà tan 0,6 s.
   Ca là ảnh AI (đẩy/lùi/lia đều, không xoay, không parallax) hoặc một lớp 3D (`ve`). Thẻ chữ ở một bên, đứng yên qua các lần cắt.
   Khác V056: lớp tối phía thẻ nhẹ hơn nhiều (thẻ đã có nền riêng) để bối cảnh ảnh vẫn đọc được. */
import type {ReactNode} from 'react';
import {CanhAnh, type CameraPose} from '../../src/common/canh-anh';
import {Cat} from '../../src/common/khuon-lai';
import {LopPhu, TheAnhMinhHoa} from '../../src/common/khuon-lai-dong';
import danhSach from '../anh.json';
import {anh, C, CE, DAU_CHUONG, tl} from './moc';

/* Ảnh tra theo tên không số. Đa số ảnh vẽ chủ thể bên phải; `TRAI` là ảnh chủ thể bên trái, `GIUA` chủ thể ở giữa (không lật).
   Khi thẻ nằm cùng bên với chủ thể, ảnh được lật ngang (ảnh không có chữ, không có mặt số đồng hồ). */
const TRAI = new Set(['thanh-song-song', 'bang-bai-tap', 'tat-tivi', 'nha-tam-tay-vin', 'nhin-tu-cua', 'cong-cap-cuu', 'tram-y-te', 'lich-treo-tuong', 'bac-si-xem-ket-qua', 'duoc-si-giai-thich', 'xe-cap-cuu']);
const GIUA = new Set(['ve-nha', 'bua-com', 'hoat-dong-tri-lieu', 'phong-tap', 'ca-nha-hoi-y', 'can-sut-can', 'den-ngu-loi-di', 'com-nhieu-rau', 'dong-ho-treo-tuong']);
export const tep = (ten: string) => {
  const m = (danhSach.items as {file: string}[]).find((x) => x.file.slice(3, -4) === ten);
  if (!m) throw new Error(`Không có ảnh ${ten}`);
  return m.file;
};
const lat = (ten: string, b: Ben) => !!b && !GIUA.has(ten) && (TRAI.has(ten) ? b === 'l' : b === 'r');

export type Ben = 'l' | 'r' | null;
type Kieu = 'day' | 'lui' | 'lia';
const TRAN = 1.15;
const hat = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
const kep = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export const mayCa = (d: number, bn: Ben, kieu: Kieu): {from: CameraPose; to: CameraPose} => {
  const dich = bn === 'l' ? 0.03 : bn === 'r' ? -0.03 : 0;
  if (kieu === 'lia' && !bn) {
    const tong = Math.min(0.06, 0.025 * d);
    return {from: {scale: 1.08, x: tong / 2}, to: {scale: 1.08, x: -tong / 2}};
  }
  const s0 = bn ? 1.07 : 1.03;
  const nhanh = kep(0.1 / d, 0.015, 0.03);
  const s1 = Math.min(TRAN, s0 + nhanh * d, bn ? s0 + 0.07 : TRAN);
  const [a, b] = kieu === 'lui' ? [s1, s0] : [s0, s1];
  return {from: {scale: a, x: dich}, to: {scale: b, x: dich}};
};

export type Ca = {
  /** giây bắt đầu ca (ca đầu bỏ trống = đầu cảnh) */
  tu?: number;
  /** tên ảnh (không kèm đường dẫn) */
  anh?: string;
  /** lớp hình tự vẽ (3D, đồ hoạ nền); p = 0..1 tiến độ trong ca. `minhHoa` = nhãn góc phải */
  ve?: (p: number) => ReactNode;
  /** ghi đè bên có thẻ của ca (null = không phủ tối) */
  ben?: Ben;
  /** cắt khung quanh điểm này của ảnh (phân số ảnh) và phóng thêm `z` */
  at?: {x: number; y: number};
  z?: number;
  dim?: number;
  blur?: number;
  /** lớp phủ riêng của ca */
  k?: ReactNode;
};

/** Lớp tối phía thẻ: 0,62 ở mép, 0,38 ở 30 %, về 0 ở 46 % */
const Phu = ({b}: {b: 'l' | 'r'}) => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${b === 'l' ? 90 : 270}deg, rgba(24,10,8,0.62) 0%, rgba(24,10,8,0.38) 30%, rgba(24,10,8,0) 46%)`}} />
);

/** Nhãn cho hình vẽ 3D */
export const TheMinhHoa3D = () => (
  <div style={{position: 'absolute', top: 34, right: 40, background: 'rgba(0,0,0,0.62)', color: '#fff', fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 700, fontSize: 26, padding: '6px 18px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.35)'}}>Hình minh hoạ</div>
);

export const HOA_TAN = 0.6;

/** Một cảnh: chuỗi ca từ C(id) tới CE(id). `vao`: ca đầu hoà tan lên ca cuối chương trước; `keo`: ca cuối còn ở dưới thêm 0,6 s. */
export const Chuoi = ({t, id, ca, ben = null, vao = false, keo = false, the}: {t: number; id: string; ca: Ca[]; ben?: Ben; vao?: boolean; keo?: boolean; the?: ReactNode}) => {
  const tu0 = C(id);
  const den = CE(id);
  // cảnh cuối chương luôn còn ở dưới trong lúc chương sau hoà tan vào, để không có khung đen ở chỗ sang chương
  const ke = tl.scenes[tl.scenes.findIndex((s) => s.id === id) + 1]?.id;
  const giu = keo || (ke !== undefined && DAU_CHUONG.includes(ke));
  const bien = ca.map((c, i) => (i === 0 ? tu0 : (c.tu as number)));
  return (
    <>
      {ca.map((c, i) => {
        const a = bien[i];
        const b = i + 1 < ca.length ? bien[i + 1] : den;
        const duoi = giu && i === ca.length - 1 ? HOA_TAN : 0;
        if (t < a || t >= b + duoi) return null;
        const bn = c.ben === undefined ? ben : c.ben;
        const d = b + duoi - a;
        const mo = vao && i === 0 ? kep((t - a) / HOA_TAN, 0, 1) : 1;
        const p = kep((t - a) / d, 0, 1);
        const ten = c.anh ?? '';
        const kieu: Kieu = bn || c.at ? ((i + hat(ten)) % 2 ? 'day' : 'lui') : (['day', 'lia', 'lui'] as const)[(i + hat(ten)) % 3];
        const m0 = mayCa(d, c.at ? null : bn, kieu);
        const z = c.z ?? 1;
        const m = c.at ? {from: {scale: (m0.from.scale ?? 1) * z, at: c.at}, to: {scale: (m0.to.scale ?? 1) * z, at: c.at}} : m0;
        return (
          <Cat key={i} t={t} tu={a} den={b + duoi}>
            <div style={{position: 'absolute', inset: 0, opacity: mo}}>
              {c.ve ? (
                <>
                  {c.ve(p)}
                  {c.k}
                  <TheMinhHoa3D />
                </>
              ) : (
                <div style={{position: 'absolute', inset: 0, transform: lat(ten, bn) ? 'scaleX(-1)' : undefined}}>
                  <CanhAnh t={t} src={anh(tep(ten))} coords="anh" aspect={3 / 2} start={a} end={b + duoi} from={{...m.from, x: lat(ten, bn) ? -(m.from.x ?? 0) : m.from.x}} to={{...m.to, x: lat(ten, bn) ? -(m.to.x ?? 0) : m.to.x}} parallax={false} tuyenTinh dim={c.dim} blur={c.blur} hideTag>
                    {c.k}
                  </CanhAnh>
                </div>
              )}
              {bn && <Phu b={bn} />}
              {!c.ve && <TheAnhMinhHoa />}
            </div>
          </Cat>
        );
      })}
      {the && (
        <Cat t={t} tu={tu0} den={den}>
          <LopPhu t={t} den={den}>
            {the}
          </LopPhu>
        </Cat>
      )}
    </>
  );
};
