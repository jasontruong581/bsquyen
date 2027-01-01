/* Thẻ chữ và đồ hoạ 2D của V071. Mọi mốc là giây tuyệt đối (lấy theo lời đọc), không đặt số cứng theo giây của video. */
import type {ReactNode} from 'react';
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Hien, MAU, RuyBangChuong} from '../../src/common/khuon-lai';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {C, S} from './moc';

/** Vị trí khối thẻ một bên */
export const pn = (b: 'l' | 'r') => (b === 'l' ? {x: 60, w: 760} : {x: 1100, w: 760});

export type MucThe = {tu: number; den?: number; icon?: string; text: string; phu?: string; phuTu?: number; sang?: boolean; co?: number; gach?: boolean; do?: boolean; h?: number};

const uoc = (m: MucThe, w: number, co: number) => {
  const wChu = w - 60 - (m.icon ? co + 40 + 24 : 0);
  const dong = Math.max(1, Math.ceil((m.text.length * co * 0.56) / wChu));
  let h = dong * co * 1.2 + 44;
  if (m.phu) {
    const cp = Math.round(co * 0.74);
    h += Math.max(1, Math.ceil((m.phu.length * cp * 0.56) / wChu)) * cp * 1.2 + 6;
  }
  return Math.ceil(Math.max(h, m.icon ? co + 84 : 0));
};

/** Khối thẻ xếp dọc một bên: chỗ của mọi dòng được giữ sẵn nên dòng hiện sau không đẩy dòng trước */
export const Xep = ({t, b, y = 190, gap = 20, muc, co: co0 = 38, x, w}: {t: number; b: 'l' | 'r'; y?: number; gap?: number; muc: MucThe[]; co?: number; x?: number; w?: number}) => {
  const cc = useCoChu();
  const xx = x ?? pn(b).x;
  const ww = w ?? pn(b).w;
  let top = y;
  return (
    <>
      {muc.map((m, i) => {
        const co = cc(m.co ?? co0);
        const h = m.h ?? uoc(m, ww, co);
        const y0 = top;
        top += h + gap;
        if (t < m.tu || (m.den !== undefined && t > m.den)) return null;
        return (
          <Hien key={i} t={t} tu={m.tu} den={m.den} dy={0} style={{position: 'absolute', left: xx, top: y0, width: ww}}>
            <TheNhe sang={m.sang} style={{padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 24, borderColor: m.do ? MAU.do : undefined, background: m.sang ? 'rgba(54,12,22,0.88)' : 'rgba(26,5,10,0.82)'}}>
              {m.icon && (
                <div style={{position: 'relative', width: co + 40, height: co + 40, flexShrink: 0}}>
                  <BieuTuong ten={m.icon} size={co + 40} color={m.do ? MAU.do : MAU.ham} />
                  {m.gach && <GachCheo size={co + 40} />}
                </div>
              )}
              <div>
                <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{m.text}</Chu>
                {m.phu && (
                  <div style={{opacity: m.phuTu === undefined ? 1 : P(t, m.phuTu, 0.4)}}>
                    <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.74)), marginTop: 4, color: 'rgba(255,255,255,0.9)'}}>{m.phu}</Chu>
                  </div>
                )}
              </div>
            </TheNhe>
          </Hien>
        );
      })}
    </>
  );
};

export const TEN_CHUONG = ['Mở đầu', 'Hai điều cần biết', 'Mốc 30 tuổi', 'Mốc 40 tuổi', 'Mốc 50 tuổi', 'Mốc 60 tuổi và sau đó', 'Nguy cơ cao: đi sớm hơn', 'Nếu kết quả bất thường', 'Không nên dùng tràn lan', 'Lời kết'];
/** Ruy băng chương: từ chương 1 hiện cùng lúc hình đổi (trong quãng lặng), ở lại tới 1 giây sau khi lời bắt đầu */
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => {
  const text = `Chương ${so} · ${TEN_CHUONG[so]}`;
  const tu = C(id) + 0.2;
  return <RuyBangChuong t={t} tu={tu} dai={S(id) + 1 - tu} text={text} />;
};

/** Nhãn lớn một dòng giữa khung (tiêu đề đồ hoạ) */
export const TieuDeThe = ({t, tu, den, text, phu, x, y, w}: {t: number; tu: number; den?: number; text: string; phu?: string; x: number; y: number; w: number}) => {
  const cc = useCoChu();
  return (
    <Hien t={t} tu={tu} den={den} dy={0} style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: FONT, color: '#fff', textShadow: '0 3px 14px #000'}}>
      <Chu style={{fontWeight: 900, fontSize: cc(56), lineHeight: 1.15}}>{text}</Chu>
      {phu && <Chu style={{fontWeight: 600, fontSize: cc(32), marginTop: 8, color: 'rgba(255,255,255,0.9)'}}>{phu}</Chu>}
    </Hien>
  );
};

const Khung = ({x, y, w, h, children}: {x: number; y: number; w: number; h: number; children?: ReactNode}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 34, background: 'rgba(26,5,10,0.86)', border: '3px solid rgba(255,255,255,0.18)', boxShadow: '0 14px 40px rgba(0,0,0,0.45)', fontFamily: FONT, color: '#fff'}}>{children}</div>
);

/** Con đường bốn cột mốc tuổi; `dang` = mốc đang sáng (-1 = chưa) */
export const MocTuoi = ({t, moc, y = 380}: {t: number; moc: number[]; y?: number}) => {
  const cc = useCoChu();
  const tuoi = ['30', '40', '50', '60'];
  const dang = moc.filter((m) => t >= m).length - 1;
  return (
    <>
      <div style={{position: 'absolute', left: 200, width: 1520, top: y + 118, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.35)'}} />
      <div style={{position: 'absolute', left: 200, width: (1520 * Math.max(0, dang)) / 3, top: y + 118, height: 14, borderRadius: 7, background: MAU.ham}} />
      {tuoi.map((n, i) => (
        <Hien key={n} t={t} tu={moc[i]} dy={20} style={{position: 'absolute', left: 200 + (i * 1520) / 3 - 125, top: y, width: 250}}>
          <div style={{width: 250, height: 250, borderRadius: '50%', background: i === dang ? 'rgba(120,34,20,0.95)' : 'rgba(26,5,10,0.9)', border: `7px solid ${i === dang ? MAU.ham : 'rgba(255,255,255,0.5)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: '#fff'}}>
            <div style={{fontWeight: 900, fontSize: cc(96), lineHeight: 1}}>{n}</div>
            <div style={{fontWeight: 700, fontSize: cc(34)}}>tuổi</div>
          </div>
        </Hien>
      ))}
    </>
  );
};

export type DongTuoi = {nhan: string; tu: number; den: number; chu: string; t: number; mau?: string};
/** Thanh tuổi: mỗi dòng một đoạn tuổi trên cùng một trục, có nhãn và nguồn */
export const ThanhTuoi = ({t, tu, tu0, den0, moc, dong, tieuDe, x = 110, y = 150, w = 1700}: {t: number; tu: number; tu0: number; den0: number; moc: number[]; dong: DongTuoi[]; tieuDe: string; x?: number; y?: number; w?: number}) => {
  const cc = useCoChu();
  const le = 60;
  const rong = w - le * 2;
  const vt = (a: number) => le + ((a - tu0) / (den0 - tu0)) * rong;
  const cao = 150 + dong.length * 150 + 60;
  return (
    <Hien t={t} tu={tu} dy={0}>
      <Khung x={x} y={y} w={w} h={cao}>
        <div style={{position: 'absolute', left: le, right: le, top: 26, textAlign: 'center', fontWeight: 900, fontSize: cc(46)}}>{tieuDe}</div>
        {dong.map((d, i) => {
          const p = P(t, d.t, 0.8);
          const trai = vt(d.tu);
          const dai = (vt(d.den) - trai) * p;
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: 110 + i * 150, opacity: p > 0 ? 1 : 0}}>
              <div style={{position: 'absolute', left: le, top: 0, width: rong, fontWeight: 800, fontSize: cc(34), whiteSpace: 'nowrap'}}>{d.nhan}</div>
              <div style={{position: 'absolute', left: le, top: 66, width: rong, height: 60, borderRadius: 14, background: 'rgba(255,255,255,0.12)'}} />
              <div style={{position: 'absolute', left: trai, top: 66, width: dai, height: 60, borderRadius: 14, background: d.mau ?? MAU.ham}} />
              <div style={{position: 'absolute', left: trai + 18, top: 75, fontWeight: 900, fontSize: cc(32), color: '#2a0810', whiteSpace: 'nowrap', opacity: P(t, d.t + 0.5, 0.3)}}>{d.chu}</div>
            </div>
          );
        })}
        {moc.map((m) => (
          <div key={m} style={{position: 'absolute', left: vt(m) - 60, width: 120, top: 110 + dong.length * 150 + 2, textAlign: 'center', fontWeight: 800, fontSize: cc(32), color: 'rgba(255,255,255,0.9)'}}>
            <div style={{width: 4, height: 14, background: 'rgba(255,255,255,0.7)', margin: '0 auto 4px'}} />
            {m}
          </div>
        ))}
      </Khung>
    </Hien>
  );
};

/** 20 gói-năm: hai cách tính ra cùng một con số */
export const GoiNam = ({t, t20, t10}: {t: number; t20: number; t10: number}) => {
  const cc = useCoChu();
  const hang = [
    {tu: t20, goi: 1, nam: 20},
    {tu: t10, goi: 2, nam: 10},
  ];
  return (
    <>
      {hang.map((h, i) => (
        <Hien key={i} t={t} tu={h.tu} dy={20} style={{position: 'absolute', left: 150, top: 190 + i * 300, width: 1620}}>
          <Khung x={0} y={0} w={1620} h={250}>
            <div style={{position: 'absolute', left: 60, top: 54, display: 'flex', gap: 20}}>
              {Array.from({length: h.goi}, (_, k) => (
                <div key={k} style={{width: 96, height: 142, borderRadius: 12, background: MAU.kem, border: `6px solid ${MAU.do}`, position: 'relative'}}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 30, height: 22, background: MAU.do}} />
                </div>
              ))}
            </div>
            <div style={{position: 'absolute', left: 380, top: 50, fontWeight: 900, fontSize: cc(52)}}>{h.goi} gói mỗi ngày × {h.nam} năm</div>
            <div style={{position: 'absolute', left: 380, top: 140, fontWeight: 700, fontSize: cc(34), color: 'rgba(255,255,255,0.85)'}}>suốt {h.nam} năm liền</div>
            <div style={{position: 'absolute', right: 60, top: 55, textAlign: 'center', color: MAU.ham, fontWeight: 900}}>
              <div style={{fontSize: cc(90), lineHeight: 1}}>20</div>
              <div style={{fontSize: cc(34)}}>gói-năm</div>
            </div>
          </Khung>
        </Hien>
      ))}
    </>
  );
};

export type HangBang = {tuoi: string; viec: string; nguon: string; t: number};
/** Bảng tóm tắt theo tuổi, để chụp màn hình */
export const BangTomTat = ({t, tu, hang}: {t: number; tu: number; hang: HangBang[]}) => {
  const cc = useCoChu();
  return (
    <Hien t={t} tu={tu} dy={16} style={{position: 'absolute', left: 90, top: 70, width: 1740}}>
      <div style={{background: '#fbf1e1', borderRadius: 30, padding: '24px 40px 22px', boxShadow: '0 20px 60px rgba(0,0,0,0.55)', fontFamily: FONT, color: '#2a0810'}}>
        <div style={{fontWeight: 900, fontSize: cc(46), textAlign: 'center', marginBottom: 10}}>Tầm soát theo tuổi (người nguy cơ trung bình)</div>
        {hang.map((h, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '13px 0', borderTop: '3px solid rgba(42,8,16,0.14)', opacity: 0.16 + 0.84 * P(t, h.t, 0.35)}}>
            <div style={{width: 210, flexShrink: 0, borderRadius: 16, background: '#a3152f', color: '#fff', textAlign: 'center', fontWeight: 900, fontSize: cc(34), padding: '10px 0'}}>{h.tuoi}</div>
            <Chu style={{fontWeight: 800, fontSize: cc(32), lineHeight: 1.25, width: 1150}}>{h.viec}</Chu>
            <div style={{flex: 1, textAlign: 'right', fontWeight: 700, fontSize: cc(24), color: '#6b2a34'}}>{h.nguon}</div>
          </div>
        ))}
        <div style={{textAlign: 'center', fontWeight: 700, fontSize: cc(26), marginTop: 8, color: '#6b2a34'}}>Thông tin tham khảo, không thay tư vấn của bác sĩ</div>
      </div>
    </Hien>
  );
};
