/* Phần dùng chung của các cảnh V069 (bản 2 nhịp nhanh):
   <Canh> = một cảnh lời đọc gồm nhiều cú cắt hình (danh sách trong nhip.ts), thẻ chữ nằm ở lớp riêng nên đứng yên khi hình đổi;
   <CotThe> = cột thẻ chữ bên trái xếp tự động; <TheChu> = một thẻ đặt tay; ruy băng chương.
   Bố cục: thẻ nằm cột trái (x 70, rộng 980), ảnh rõ chiếm bên phải. Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). */
import type {ReactNode} from 'react';
import {Fragment} from 'react';
import {AbsoluteFill} from 'remotion';
import {P} from '../../src/timeline';
import {CanhAnh, type CameraPose} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Cat, Hien, MAU, RuyBangChuong} from '../../src/common/khuon-lai';
import {LopPhu} from '../../src/common/khuon-lai-dong';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {anh, C, CE, S} from './moc';
import {NHIP, type Shot, TRUNG_TAM} from './nhip';

/** Đẩy/lùi tối đa 2,5% mỗi giây để hình không trôi nhanh */
const TOC_DO_MAY = 0.025;
/** Giây hoà tan hình khi sang chương */
const HOA_TAN = 0.7;
const dauChuong = (id: string) => /^c[1-7]-1$/.test(id);

/** Máy cho một cú cắt: đẩy vào hoặc lùi ra ~0,17, ảnh chính giữa được đẩy sang phải (x) để chừa cột thẻ bên trái */
export const may = (sh: Shot, i: number, giay: number): {from: CameraPose; to: CameraPose} => {
  const k = sh.k ?? (i % 2 === 0 ? 'in' : 'out');
  const x = sh.x ?? (TRUNG_TAM.has(sh.src) ? 0.17 : 0);
  const y = sh.y ?? 0;
  const b = sh.b ?? Math.max(1.04, (1 + 2 * (Math.abs(x) + 0.08)) / 1.09);
  const d = Math.min(sh.d ?? 0.17, TOC_DO_MAY * giay);
  const dx = sh.dx ?? 0;
  const dau = {scale: k === 'in' ? b : b + d, x: x - dx / 2, y};
  const cuoi = {scale: k === 'in' ? b + d : b, x: x + dx / 2, y};
  return {from: dau, to: cuoi};
};

/** Một cảnh lời đọc: các cú cắt hình theo `NHIP[id]` (mỗi cú một CanhAnh, cắt thẳng), `children` là lớp thẻ 2D phủ suốt cảnh và mờ hết trước khi cảnh cắt */
export const Canh = ({t, id, children}: {t: number; id: string; children?: ReactNode}) => {
  const ds = NHIP[id];
  if (!ds) throw new Error(`Chưa có nhịp cho cảnh ${id}`);
  const tu0 = C(id);
  const den = CE(id);
  const ids = Object.keys(NHIP);
  const keSau = ids[ids.indexOf(id) + 1];
  // cảnh cuối chương: hình cuối còn nằm dưới trong lúc hình chương mới hiện dần
  const duoi = keSau && dauChuong(keSau) ? HOA_TAN : 0;
  return (
    <>
      {ds.map((sh, i) => {
        const tu = i === 0 ? tu0 : sh.tu;
        const toi = i + 1 < ds.length ? ds[i + 1].tu : den;
        const het = i + 1 < ds.length ? toi : toi + duoi;
        const m = may(sh, i, het - tu);
        const hien = i === 0 && dauChuong(id) ? P(t, tu, HOA_TAN) : 1;
        return (
          <Cat key={i} t={t} tu={tu} den={het}>
            <AbsoluteFill style={{opacity: hien}}>
              <CanhAnh
                t={t}
                src={anh(sh.src)}
                coords="anh"
                aspect={3 / 2}
                start={tu}
                end={het}
                hetCanh={toi}
                from={m.from}
                to={m.to}
                parallax={false}
                tuyenTinh
                glow={sh.glow}
                callouts={sh.callouts}
                moDau={sh.moDau}
                dim={sh.dim}
                blur={sh.blur}
              />
            </AbsoluteFill>
          </Cat>
        );
      })}
      <Cat t={t} tu={tu0} den={den}>
        <LopPhu t={t} den={den}>
          {children}
        </LopPhu>
      </Cat>
    </>
  );
};

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'Ung thư phổi là gì, và con số', 'Nguyên nhân và yếu tố nguy cơ', 'Dấu hiệu cần để ý', 'Tầm soát bằng CT liều thấp', 'Chẩn đoán và giai đoạn', 'Điều trị ở mức tổng quát', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;

/** Tên tệp ảnh (trong public/ung-thu-phoi/anh/) */
export {IMG} from './nhip';

/** Nội dung một thẻ: biểu tượng + chữ (+ dòng phụ) */
const NoiDung = ({icon, mau, text, phu, co, sang, gach, tuPhu, t}: {icon?: string; mau?: string; text: string; phu?: string; co: number; sang?: boolean; gach?: boolean; tuPhu?: number; t: number}) => {
  const cc = useCoChu();
  const c = cc(co);
  const mauBt = mau ?? MAU.ham;
  return (
    <TheNhe sang={sang} style={{padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 22, borderColor: mau === MAU.do ? MAU.do : undefined, background: 'rgba(26,5,10,0.78)'}}>
      {icon && (
        <div style={{position: 'relative', width: c + 36, height: c + 36, flexShrink: 0}}>
          <BieuTuong ten={icon} size={c + 36} color={mauBt} />
          {gach && <GachCheo size={c + 36} />}
        </div>
      )}
      <div>
        <Chu style={{fontWeight: 800, fontSize: c, lineHeight: 1.2}}>{text}</Chu>
        {phu && (
          <div style={{opacity: tuPhu === undefined ? 1 : P(t, tuPhu, 0.4)}}>
            <Chu style={{fontWeight: 500, fontSize: cc(Math.round(c * 0.72)), marginTop: 4, color: 'rgba(255,255,255,0.9)'}}>{phu}</Chu>
          </div>
        )}
      </div>
    </TheNhe>
  );
};

/** Thẻ kính nhẹ một dòng đặt tay (x, y, w theo pixel khung 1920x1080), hiện lúc `tu` */
export const TheChu = ({t, tu, den, x = 70, y, w = 980, icon, mau, text, phu, co = 40, sang = false, gach = false}: {t: number; tu: number; den?: number; x?: number; y: number; w?: number; icon?: string; mau?: string; text: string; phu?: string; co?: number; sang?: boolean; gach?: boolean; dac?: boolean}) => (
  <Hien t={t} tu={tu} den={den} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
    <NoiDung icon={icon} mau={mau} text={text} phu={phu} co={co} sang={sang} gach={gach} t={t} />
  </Hien>
);

export type MucThe = {tu: number; text: string; icon?: string; mau?: string; phu?: string; tuPhu?: number; sang?: boolean; gach?: boolean; co?: number};
/** Cột thẻ xếp từ trên xuống: thẻ hiện lúc `tu` (theo thứ tự thời gian), các thẻ trước không bị đẩy */
export const CotThe = ({t, x = 70, y = 150, w = 980, muc, co = 38, gap = 18}: {t: number; x?: number; y?: number; w?: number; muc: MucThe[]; co?: number; gap?: number}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>
    {muc.map((m, i) =>
      t >= m.tu ? (
        <Fragment key={i}>
          <Hien t={t} tu={m.tu} dy={0}>
            <NoiDung icon={m.icon} mau={m.mau} text={m.text} phu={m.phu} tuPhu={m.tuPhu} co={m.co ?? co} sang={m.sang} gach={m.gach} t={t} />
          </Hien>
        </Fragment>
      ) : null,
    )}
  </div>
);
