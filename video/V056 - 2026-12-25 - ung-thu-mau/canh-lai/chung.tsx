/* Phần dùng chung của các cảnh V056: <Phan> = một cảnh ảnh AI (CanhAnh theo mốc cắt của cảnh) kèm lớp phủ 2D; <PhanCheo> = hai ảnh chéo dần trong một cảnh;
   <Nen2D> = cảnh sơ đồ nền đỏ rượu không ảnh; ruy băng chương, thẻ chữ, khối ảnh cắt, ba thẻ lớn, bảng bốn loại bệnh bạch cầu.
   Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). Ảnh: xem IMG. */
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {P} from '../../src/timeline';
import {CanhAnh, type CameraPose, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Cat, Hien, MAU, RuyBangChuong} from '../../src/common/khuon-lai';
import {LopPhu} from '../../src/common/khuon-lai-dong';
import {Mini, TheNhe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {anh, C, CE, S} from './moc';

/* Máy chạy mạnh hơn: mỗi cảnh ảnh đẩy/lùi ít nhất 	oiThieu (đổi hướng nếu chạm trần/sàn) và lia ngang/dọc nhẹ theo mã cảnh;
   cảnh nghiêm (NGHIEM) chạy chậm hơn. Toạ độ nhãn tự theo máy nên vẫn trỏ đúng. */
const NGHIEM = new Set(['c0-1', 'c1-6', 'c2-2', 'c2-3', 'c5-5', 'c5-6', 'c5-8', 'c5-9']);
const hatCanh = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 3);
const kep = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const manhHoa = (id: string, from?: CameraPose, to?: CameraPose): {from?: CameraPose; to?: CameraPose; parallax: number} => {
  const nghiem = NGHIEM.has(id);
  const parallax = nghiem ? 0.08 : 0.12;
  if (!from) return {from, to, parallax};
  const toiThieu = nghiem ? 0.28 : 0.5;
  const h = hatCanh(id);
  const s0 = from.scale ?? 1;
  const doi = to ?? from;
  let s1 = doi.scale ?? s0;
  if (Math.abs(s1 - s0) < toiThieu) s1 = s1 >= s0 ? s0 + toiThieu : s0 - toiThieu;
  if (s1 > 1.75) s1 = s0 - toiThieu;
  if (s1 < 1.05) s1 = s0 + toiThieu;
  let at = doi.at;
  if (at && from.at && Math.abs(at.x - from.at.x) < 0.03 && Math.abs(at.y - from.at.y) < 0.03) {
    const dx = (h % 2 ? 1 : -1) * (nghiem ? 0.05 : 0.12);
    const dy = ((h >> 1) % 2 ? 1 : -1) * (nghiem ? 0.03 : 0.06);
    at = {x: kep(at.x + dx, 0.3, 0.7), y: kep(at.y + dy, 0.35, 0.65)};
  }
  return {from, to: {...doi, scale: s1, at}, parallax};
};

export type PhanProps = Partial<Omit<CanhAnhProps, 'src' | 't'>> & {t: number; id: string; src: string; /** đến hết cảnh `denId` (mặc định cùng cảnh `id`) */ denId?: string; children?: ReactNode};

/** Một cảnh ảnh AI: dựng trong [C(id), CE(denId ?? id)), máy chạy suốt khoảng đó, `children` là lớp phủ 2D vẽ trên ảnh (nằm trong CanhAnh nên tự mờ hết trước khi cảnh cắt) */
export const Phan = ({t, id, src, denId, children, from: f0, to: t0, parallax, ...p}: PhanProps) => {
  const den = CE(denId ?? id);
  const m = manhHoa(id, f0, t0);
  return (
    <Cat t={t} tu={C(id)} den={den}>
      <CanhAnh t={t} src={anh(src)} coords="anh" aspect={3 / 2} start={C(id)} end={den} from={m.from} to={m.to} parallax={parallax ?? m.parallax} {...p}>
        {children}
      </CanhAnh>
    </Cat>
  );
};

/** Hai ảnh trong một cảnh: ảnh `src` từ đầu cảnh, ảnh `src2` chéo dần (`dai` giây) từ mốc `tCheo`. Mỗi ảnh có máy, nhãn và lớp phủ riêng:
 *  nhãn/thẻ của ảnh đầu mờ hết trước khi chéo, của ảnh sau chỉ hiện sau khi chéo xong. Chỉ hai canvas WebGL cùng lúc trong `dai` giây. */
export const PhanCheo = ({t, id, src, src2, tCheo, dai = 1.5, p1 = {}, p2 = {}, kids1, kids2, denId}: {t: number; id: string; src: string; src2: string; tCheo: number; dai?: number; p1?: Partial<Omit<CanhAnhProps, 'src' | 't'>>; p2?: Partial<Omit<CanhAnhProps, 'src' | 't'>>; kids1?: ReactNode; kids2?: ReactNode; denId?: string}) => {
  const den = CE(denId ?? id);
  const vao = P(t, tCheo, dai);
  const m1 = manhHoa(id, p1.from, p1.to);
  const m2 = manhHoa(id, p2.from, p2.to);
  return (
    <>
      <Cat t={t} tu={C(id)} den={tCheo + dai + 0.05}>
        <CanhAnh t={t} src={anh(src)} coords="anh" aspect={3 / 2} start={C(id)} end={tCheo + dai} hetCanh={tCheo + 0.25} {...p1} from={m1.from} to={m1.to} parallax={p1.parallax ?? m1.parallax}>
          {kids1}
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={tCheo} den={den}>
        <div style={{position: 'absolute', inset: 0, opacity: vao}}>
          <CanhAnh t={t} src={anh(src2)} coords="anh" aspect={3 / 2} start={tCheo} end={den} {...p2} from={m2.from} to={m2.to} parallax={p2.parallax ?? m2.parallax}>
            {kids2}
          </CanhAnh>
        </div>
      </Cat>
    </>
  );
};

/** Nền đỏ rượu cho cảnh sơ đồ (không ảnh AI): hai quầng sáng trôi chậm + chấm mờ, không đứng yên. Thẻ con tự mờ hết trước khi cảnh cắt (LopPhu). */
export const Nen2D = ({t, id, denId, children}: {t: number; id: string; denId?: string; children?: ReactNode}) => {
  const tu = C(id);
  const den = CE(denId ?? id);
  const a = 0.5 + 0.5 * Math.sin(t * 0.35);
  const b = 0.5 + 0.5 * Math.sin(t * 0.27 + 1.7);
  return (
    <Cat t={t} tu={tu} den={den}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${28 + 18 * a}% ${34 + 14 * b}%, #5a1630 0%, #2a0813 46%, #14040a 100%)`}}>
        <AbsoluteFill style={{background: `radial-gradient(circle at ${76 - 16 * b}% ${72 - 12 * a}%, rgba(214,92,64,0.16) 0%, rgba(214,92,64,0) 42%)`}} />
        {Array.from({length: 26}, (_, i) => {
          const x = (i * 331) % 1920;
          const y0 = (i * 197) % 1080;
          const y = (y0 - t * (6 + (i % 5) * 3) + 1080 * 4) % 1080;
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: 6 + (i % 4) * 3, height: 6 + (i % 4) * 3, borderRadius: '50%', background: 'rgba(255,196,150,0.10)'}} />;
        })}
        <LopPhu t={t} den={den}>
          {children}
        </LopPhu>
      </AbsoluteFill>
    </Cat>
  );
};

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'Ung thư máu là gì', 'Máu được tạo ra thế nào', 'Dấu hiệu cần để ý', 'Chẩn đoán', 'Điều trị ở mức tổng quát', 'Nguyên nhân và hiểu lầm', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => {
  const text = so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`;
  // Chương 0 hiện cùng lời đầu. Từ chương 1: ruy băng hiện cùng lúc hình đổi (trong quãng lặng) và ở lại tới 1 giây sau khi lời bắt đầu.
  if (so === 0) return <RuyBangChuong t={t} tu={S(id) + 0.2} text={text} />;
  const tu = C(id) + 0.2;
  return <RuyBangChuong t={t} tu={tu} dai={S(id) + 1 - tu} text={text} />;
};

/** Tên tệp ảnh (trong public/ung-thu-mau/anh/) */
export const IMG = {
  tuy: '01-tuy-xuong-mat-cat.png',
  chau: '02-xuong-chau-tuy.png',
  mau: '03-mau-binh-thuong.png',
  mauBenh: '04-mau-te-bao-non-chen-lan.png',
  phet: '05-phet-mau-kinh-hien-vi.png',
  bamTim: '06-bam-tim-canh-tay.png',
  chayMau: '07-chay-mau-chan-rang.png',
  metMoi: '08-nguoi-tre-met-moi.png',
  ongMau: '09-ong-mau-xet-nghiem.png',
  banKham: '10-ban-kham-huyet-hoc.png',
  chonHut: '11-chon-hut-tuy-xuong.png',
  diTruyen: '12-xet-nghiem-di-truyen.png',
  thuoc: '13-thuoc-uong-hang-ngay.png',
  hoaTri: '14-phong-hoa-tri.png',
  carT: '15-te-bao-t-car-t.png',
  tteGoc: '16-ghep-te-bao-goc.png',
  giaDinh: '17-gia-dinh-dong-hanh.png',
  binhMinh: '18-binh-minh-hy-vong.png',
} as const;

/** Thẻ kính nhẹ một dòng: biểu tượng + chữ (+ dòng phụ), hiện lúc `tu`. gach = gạch chéo lên biểu tượng. mau = MAU.do cho viền đỏ. */
export const TheChu = ({t, tu, den, x, y, w, icon, mau = MAU.ham, text, phu, co: co0 = 44, sang = false, gach = false, dac = true}: {t: number; tu: number; den?: number; x: number; y: number; w: number; icon?: string; mau?: string; text: string; phu?: string; co?: number; sang?: boolean; gach?: boolean; /** nền đặc hơn (khi đứng trên ảnh sáng hoặc cảnh sơ đồ) */ dac?: boolean}) => {
  const cc = useCoChu();
  const co = cc(co0);
  return (
    <Hien t={t} tu={tu} den={den} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
      <TheNhe sang={sang} style={{padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 24, borderColor: mau === MAU.do ? MAU.do : undefined, background: dac ? 'rgba(26,5,10,0.78)' : undefined}}>
        {icon && (
          <div style={{position: 'relative', width: co + 40, height: co + 40, flexShrink: 0}}>
            <BieuTuong ten={icon} size={co + 40} color={mau} />
            {gach && <GachCheo size={co + 40} />}
          </div>
        )}
        <div>
          <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{text}</Chu>
          {phu && <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.7)), marginTop: 4, color: 'rgba(255,255,255,0.88)'}}>{phu}</Chu>}
        </div>
      </TheNhe>
    </Hien>
  );
};

/** Khối ảnh cắt có băng chữ ở đáy, hiện lúc `tu` */
export const Khoi = ({t, tu, x, y, w, h, src, pos = '50% 50%', zoom = 1.4, nhan, icon, sang = false, co: co0 = 40}: {t: number; tu: number; x: number; y: number; w: number; h: number; src: string; pos?: string; zoom?: number; nhan: string; icon?: string; sang?: boolean; co?: number}) => {
  const co = useCoChu()(co0);
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <Mini src={src} pos={pos} zoom={zoom} t={t} tu={tu} troi={0.012} style={{width: '100%', height: '100%', borderRadius: 26, border: `4px solid ${sang ? MAU.ham : 'rgba(255,255,255,0.4)'}`, boxShadow: sang ? '0 0 34px rgba(255,179,71,0.35), 0 12px 34px rgba(0,0,0,0.5)' : '0 12px 34px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 16px', background: 'linear-gradient(to top, rgba(20,3,8,0.92) 55%, rgba(20,3,8,0))', color: '#fff', fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 14}}>
          {icon && <BieuTuong ten={icon} size={co + 18} color={sang ? MAU.ham : '#ffd9c2'} />}
          <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.15}}>{nhan}</Chu>
        </div>
      </Mini>
    </Hien>
  );
};

/** Mũi tên nối hai khối (hiện lúc `tu`) */
export const Mui = ({t, tu, x, y, size = 90}: {t: number; tu: number; x: number; y: number; size?: number}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y}}>
    <BieuTuong ten="nutChiSe" size={size} color="#fff" width={5} />
  </Hien>
);

/** Bước: thẻ cao có biểu tượng lớn, chữ và dòng phụ (chuỗi 3 bước) */
export const BuocThe = ({t, tu, x, y, w, icon, text, phu, sang = false, co: co0 = 38}: {t: number; tu: number; x: number; y: number; w: number; icon: string; text: string; phu?: string; sang?: boolean; co?: number}) => {
  const cc = useCoChu();
  const co = cc(co0);
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
      <TheNhe sang={sang} style={{padding: '22px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center', background: 'rgba(26,5,10,0.72)'}}>
        <BieuTuong ten={icon} size={96} color={MAU.ham} />
        <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{text}</Chu>
        {phu && <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.75)), color: 'rgba(255,255,255,0.88)'}}>{phu}</Chu>}
      </TheNhe>
    </Hien>
  );
};

/** Hàng thẻ lớn (2 đến 4 thẻ cạnh nhau): mỗi thẻ có biểu tượng, tiêu đề, dòng phụ hiện muộn hơn (`tPhu`). `tapTrung` = giây từ đó thẻ số 0 sáng, các thẻ khác mờ 40 %. */
export type TheLon = {icon: string; text: string; phu?: string; t: number; tPhu?: number};
export const HangTheLon = ({t, muc, x, y, w, h, tapTrung, co: co0 = 52}: {t: number; muc: TheLon[]; x: number; y: number; w: number; h: number; tapTrung?: number; co?: number}) => {
  const cc = useCoChu();
  const co = cc(co0);
  const gap = 40;
  const cw = (w - gap * (muc.length - 1)) / muc.length;
  const tt = tapTrung !== undefined && t >= tapTrung;
  return (
    <>
      {muc.map((m, i) => {
        const vao = P(t, m.t, 0.4);
        if (t < m.t) return null;
        const sang = tt ? i === 0 : t < (muc[i + 1]?.t ?? Infinity);
        const mo = tt && i > 0 ? 0.4 : 1;
        return (
          <div key={i} style={{position: 'absolute', left: x + i * (cw + gap), top: y, width: cw, height: h, opacity: vao * mo, transform: `translateY(${(1 - vao) * 26}px) scale(${sang ? 1.03 : 1})`}}>
            <TheNhe sang={sang} style={{height: '100%', boxSizing: 'border-box', padding: '0 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, textAlign: 'center', background: 'rgba(26,5,10,0.74)'}}>
              <BieuTuong ten={m.icon} size={112} color={sang ? MAU.ham : '#ffd9c2'} />
              <Chu style={{fontWeight: 900, fontSize: co, lineHeight: 1.15}}>{m.text}</Chu>
              {m.phu && m.tPhu !== undefined && (
                <div style={{opacity: P(t, m.tPhu, 0.4)}}>
                  <Chu style={{fontWeight: 600, fontSize: cc(Math.round(co * 0.6)), lineHeight: 1.25, color: 'rgba(255,255,255,0.9)'}}>{m.phu}</Chu>
                </div>
              )}
            </TheNhe>
          </div>
        );
      })}
    </>
  );
};
