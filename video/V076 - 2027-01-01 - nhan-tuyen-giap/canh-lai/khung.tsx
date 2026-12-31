/* Khung dùng chung cho các cảnh ảnh: ảnh đẩy đều (không parallax, không xoay), chip nền đặc, thẻ ngang.
   Vùng an toàn: hình y 250–1150, phụ đề từ 1150; dòng nguồn ngay trên phụ đề nên thẻ có nguồn đặt không quá y 920. */
import type {ReactNode} from 'react';
import {CanhAnh, type Callout} from '../../src/common/canh-anh';
import {Cat, Hien, MAU, The} from '../../src/common/khuon-lai';
import {FONT} from '../../src/common/overlays';
import {anh} from './moc';

type Pose = {scale: number; at: {x: number; y: number}};

export const Anh = ({t, file, a, b, from, to, dim, callouts, moDau, children}: {t: number; file: string; a: number; b: number; from: Pose; to: Pose; dim?: number; callouts?: Callout[]; moDau?: boolean; children?: ReactNode}) => (
  <Cat t={t} tu={a} den={b}>
    <CanhAnh t={t} src={anh(file)} coords="anh" start={a} end={b} from={from} to={to} dim={dim} callouts={callouts} moDau={moDau} parallax={false} tuyenTinh sangDeu={1.25}>
      {children}
    </CanhAnh>
  </Cat>
);

/** Lưới chip hai cột (hoặc một cột khi `cot` = 1), chip đang nói viền vàng */
export const Chips = ({t, muc, y, cot = 2, co = 42}: {t: number; muc: {text: string; tu: number}[]; y: number; cot?: 1 | 2; co?: number}) => (
  <>
    {muc.map((m, i) => {
      const sang = t < (muc[i + 1]?.tu ?? Infinity);
      return (
        <Hien key={m.text} t={t} tu={m.tu - 0.05} dy={14} style={{position: 'absolute', left: cot === 1 ? 60 : 60 + (i % 2) * 440, top: y + Math.floor(i / cot) * 104, width: cot === 1 ? 860 : 420}}>
          <The sang={sang} style={{height: 88, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(26,5,10,0.94)', border: `3px solid ${sang ? MAU.vang : MAU.ham}`}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: co, color: '#fff', whiteSpace: 'nowrap'}}>{m.text}</div>
          </The>
        </Hien>
      );
    })}
  </>
);
