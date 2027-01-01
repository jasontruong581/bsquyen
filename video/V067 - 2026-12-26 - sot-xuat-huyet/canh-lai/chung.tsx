/* Phần dùng chung của các cảnh V067 (bản 2, nhịp nhanh):
   <Anh> = một cảnh lời đọc gồm nhiều khung ảnh AI nối nhau bằng cắt thẳng (danh sách khung ở nhip.ts) và MỘT lớp thẻ chữ chung phủ lên cả cảnh;
   <Cot> + <The1> = cột thẻ chữ bên trái (chủ thể của ảnh lệch sang phải nên ảnh vẫn rõ), thẻ nào chưa đến lúc thì chưa chiếm chỗ;
   ruy băng chương. Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). */
import type {ReactNode} from 'react';
import {CanhAnh} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Cat, Hien, MAU, RuyBangChuong, The, type DongTick} from '../../src/common/khuon-lai';
import {P} from '../../src/timeline';
import {LopPhu} from '../../src/common/khuon-lai-dong';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {anh, C, CE, DAU_CHUONG, HOA_TAN, idSau, S} from './moc';
import {IMG, NHIP, type Khung} from './nhip';

export {IMG};

/** Cảnh NGHIÊM (số tử vong, cấp cứu): máy chạy chậm và nhẹ hơn */
const NGHIEM = new Set(['c0-1', 'c1-6', 'c1-7', 'c2-4', 'c3-4', 'c3-6', 'c5-4']);
const hatCanh = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 3);

/** Tư thế máy của một khung: đẩy vào hoặc lùi ra (xen kẽ theo khung), chủ thể lệch phải ('r') hoặc giữa ('c'), trôi nhẹ để ảnh luôn có chuyển động */
const tuThe = (kh: Khung, i: number, id: string, dai: number) => {
  const nghiem = NGHIEM.has(id);
  const bo = kh.bo ?? 'r';
  const h = hatCanh(id) + i;
  const x0 = kh.x ?? (bo === 'r' ? 0.4 : 0.5);
  const y0 = kh.y ?? 0.5;
  const co = bo === 'r' ? 1.2 : 1.12;
  // tốc độ đẩy/lùi khoảng 2,5 % mỗi giây, trần theo cảnh
  const d = Math.min(nghiem ? 0.1 : 0.14, 0.025 * dai);
  const ra = kh.ra ?? h % 3 === 1;
  const s0 = kh.s0 ?? (ra ? co + d : co);
  const s1 = kh.s1 ?? (ra ? co : co + d);
  const dx = (h % 2 ? 1 : -1) * 0.02;
  const dy = ((h >> 1) % 2 ? 1 : -1) * 0.03;
  return {from: {scale: s0, at: {x: x0, y: y0}}, to: {scale: s1, at: {x: kh.x1 ?? x0 + dx, y: kh.y1 ?? y0 + dy}}};
};

/** Một cảnh lời đọc [C(id), CE(id)): các khung ảnh trong NHIP[id] nối bằng cắt thẳng, `children` là lớp thẻ chữ chung (tự mờ trước khi cảnh cắt).
 *  `scrim` làm tối nhẹ mép trái ảnh (chỗ đặt cột thẻ), mặc định bật khi có thẻ. */
export const Anh = ({t, id, children, scrim = true}: {t: number; id: string; children?: ReactNode; scrim?: boolean}) => {
  const khung = NHIP[id];
  if (!khung) throw new Error(`Chưa có khung hình cho cảnh ${id}`);
  const tu0 = C(id);
  const den0 = CE(id);
  // cảnh mở chương hoà tan vào; cảnh cuối chương trước còn chạy thêm dưới lớp hoà tan
  const duoi = DAU_CHUONG.includes(idSau(id)) ? HOA_TAN : 0;
  const vaoChuong = DAU_CHUONG.includes(id);
  const nghiem = NGHIEM.has(id);
  return (
    <Cat t={t} tu={tu0} den={den0 + duoi}>
      <div style={{position: 'absolute', inset: 0, opacity: vaoChuong ? Math.max(0, Math.min(1, (t - tu0) / HOA_TAN)) : 1}}>
      {khung.map((kh, i) => {
        const a = i === 0 ? tu0 : (kh.tu as number);
        const b = i + 1 < khung.length ? (khung[i + 1].tu as number) : den0 + duoi;
        const p = tuThe(kh, i, id, b - a);
        return (
          <Cat key={i} t={t} tu={a} den={b}>
            <CanhAnh
              t={t}
              src={anh(IMG[kh.src])}
              coords="anh"
              aspect={3 / 2}
              start={a}
              end={b}
              from={p.from}
              to={p.to}
              parallax={false}
              tuyenTinh
              moDau={kh.moDau}
              callouts={kh.callout ? [kh.callout] : []}
            />
          </Cat>
        );
      })}
      {children && (
        <>
          {scrim && <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(18,3,7,0.55) 0%, rgba(18,3,7,0.32) 30%, rgba(18,3,7,0) 52%)'}} />}
          <LopPhu t={t} den={den0}>
            {children}
          </LopPhu>
        </>
      )}
      </div>
    </Cat>
  );
};

/** Cột thẻ bên trái: thẻ xếp từ trên xuống theo thứ tự hiện, không chồng nhau */
export const Cot = ({x = 70, y = 170, w = 820, gap = 16, children}: {x?: number; y?: number; w?: number; gap?: number; children: ReactNode}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap}}>{children}</div>
);

/** Thẻ kính một dòng trong cột: biểu tượng + chữ (+ dòng phụ), hiện lúc `tu`. gach = gạch chéo lên biểu tượng. mau = MAU.do cho viền đỏ. */
export const The1 = ({t, tu, den, icon, mau = MAU.ham, text, phu, co: co0 = 40, sang = false, gach = false}: {t: number; tu: number; den?: number; icon?: string; mau?: string; text: string; phu?: string; co?: number; sang?: boolean; gach?: boolean}) => {
  const cc = useCoChu();
  const co = cc(co0);
  return (
    <Hien t={t} tu={tu} den={den} dy={0} style={{maxWidth: '100%'}}>
      <TheNhe sang={sang} style={{padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 22, borderColor: mau === MAU.do ? MAU.do : undefined, background: 'rgba(26,5,10,0.8)'}}>
        {icon && (
          <div style={{position: 'relative', width: co + 30, height: co + 30, flexShrink: 0}}>
            <BieuTuong ten={icon} size={co + 30} color={mau} />
            {gach && <GachCheo size={co + 30} />}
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

/** Mũi tên chỉ xuống giữa hai thẻ trong cột (hiện lúc `tu`) */
export const MuiXuong = ({t, tu, den, size = 56}: {t: number; tu: number; den?: number; size?: number}) => (
  <Hien t={t} tu={tu} den={den} dy={0} style={{marginLeft: 40}}>
    <div style={{transform: 'rotate(90deg)', width: size, height: size}}>
      <BieuTuong ten="nutChiSe" size={size} color="#fff" width={5} />
    </div>
  </Hien>
);

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'Sốt xuất huyết là gì', 'Ba giai đoạn của bệnh', 'Dấu hiệu cảnh báo', 'Chăm sóc tại nhà', 'Khi nào cần vào viện', 'Vắc-xin và phòng bệnh', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;

/** Thẻ danh sách của V067: thẻ chỉ hiện cùng mục đầu tiên và chỉ vẽ các mục đã được đọc, nên khung cao dần theo số mục
 *  (không bao giờ có khung lớn mà bên trong trống). Cùng dáng với DanhSachTick của khuon-lai. */
export const DanhSachTick = ({t, tieuDe, dong, x = 70, y = 170, w = 860, mau = 'ham', co = 38, nhe = false}: {t: number; nhe?: boolean; tieuDe: string; dong: DongTick[]; x?: number; y?: number; w?: number; mau?: 'ham' | 'do'; co?: number}) => {
  const m = mau === 'do' ? MAU.do : MAU.ham;
  const cc = useCoChu();
  const c = cc(co);
  const tu = dong[0].t;
  if (t < tu) return null;
  const vao = P(t, tu, 0.35);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: vao, transform: `translateY(${(1 - vao) * 24}px)`}}>
      <The nhe={nhe} style={{padding: '30px 44px', borderColor: m}}>
        <Chu style={{fontWeight: 900, fontSize: c + 8, color: m, marginBottom: 18, lineHeight: 1.2}}>{tieuDe}</Chu>
        {dong.map((d, i) => {
          if (t < d.t) return null;
          const hien = P(t, d.t, 0.35);
          const sang = i === dong.length - 1 || t < dong[i + 1].t;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '12px 0', opacity: hien * (sang ? 1 : 0.7), transform: `translateX(${(1 - hien) * 40}px)`, borderTop: i ? '2px solid rgba(255,255,255,0.1)' : 'none'}}>
              <div style={{width: 58, height: 58, borderRadius: '50%', border: `3px solid ${m}`, background: sang ? m : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                <BieuTuong ten={d.bieuTuong ?? 'tick'} size={34} color={sang ? '#2a0810' : m} width={d.bieuTuong ? undefined : 6} />
              </div>
              <Chu style={{fontWeight: 700, fontSize: c, lineHeight: 1.25}}>{d.text}</Chu>
            </div>
          );
        })}
      </The>
    </div>
  );
};
