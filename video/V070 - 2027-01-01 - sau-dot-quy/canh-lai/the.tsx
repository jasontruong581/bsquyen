/* Thẻ chữ và đồ hoạ 2D của V070. Mọi mốc là giây tuyệt đối (lấy theo lời đọc), không đặt số cứng theo giây của video. */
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

export const TEN_CHUONG = ['Mở đầu', 'Não học lại thế nào', 'Các mốc hồi phục', 'Tập phục hồi', 'Khi lời nói khó khăn', 'Phòng sặc', 'Phòng ngã', 'Tâm trạng và người chăm sóc', 'Phòng lần hai', 'Thuốc', 'Gọi 115 và lời kết'];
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
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 34, background: 'rgba(26,5,10,0.82)', border: '3px solid rgba(255,255,255,0.18)', boxShadow: '0 14px 40px rgba(0,0,0,0.45)'}}>{children}</div>
);

/** Đường cong hồi phục: dốc lúc đầu, thoải dần; không ghi số (chỉ minh hoạ hình dạng) */
export const DuongHoiPhuc = ({t, tu, tSom}: {t: number; tu: number; tSom: number}) => {
  if (t < tu) return null;
  const vao = P(t, tu, 0.4);
  const ve = P(t, tu + 0.2, 2.6);
  const x0 = 130;
  const y0 = 500;
  const rong = 1340;
  const cao = 360;
  const d = `M ${x0} ${y0} C ${x0 + 160} ${y0 - 260}, ${x0 + 360} ${y0 - 300}, ${x0 + 640} ${y0 - 316} S ${x0 + 1100} ${y0 - 340}, ${x0 + rong} ${y0 - cao}`;
  const som = P(t, tSom, 0.6);
  return (
    <div style={{opacity: vao}}>
      <Khung x={160} y={170} w={1600} h={680}>
        <svg width={1600} height={680} viewBox="0 0 1600 680" style={{position: 'absolute', left: -3, top: -3}}>
          <rect x={x0} y={y0 - cao - 30} width={430} height={cao + 30} rx={18} fill={MAU.ham} opacity={0.2 * som} />
          <path d={`M ${x0} ${y0 - cao - 40} V ${y0} H ${x0 + rong + 30}`} stroke="rgba(255,255,255,0.75)" strokeWidth={5} fill="none" />
          <path d={d} fill="none" stroke={MAU.ham} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ve} />
          <g fontFamily={FONT} fill="#fff" fontWeight={700} fontSize={34}>
            <text x={x0 + rong} y={y0 + 50} textAnchor="end">Thời gian</text>
            <text x={x0} y={y0 - cao - 60}>Khả năng lấy lại</text>
            <text x={x0 + 215} y={y0 + 50} textAnchor="middle" opacity={som} fill={MAU.ham} fontWeight={900}>Những ngày, tháng đầu</text>
            <text x={x0 + 900} y={y0 - 240} textAnchor="middle" opacity={som}>Sau đó chậm hơn</text>
          </g>
          <text x={800} y={640} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={600} fill="rgba(255,255,255,0.85)">Hình dạng minh hoạ, mỗi người một khác</text>
        </svg>
      </Khung>
    </div>
  );
};

/** Bốn chặng theo Bộ Y tế; `dang` = chặng đang nói */
export const MocThoiGian = ({t, moc, dang}: {t: number; moc: number[]; dang: number}) => {
  const cc = useCoChu();
  const o = [
    {t1: '0 – 24 giờ', t2: 'Tối cấp', t3: 'Lo cứu não'},
    {t1: '24 giờ – 3 tháng', t2: 'Phục hồi sớm', t3: ''},
    {t1: '3 – 6 tháng', t2: 'Phục hồi muộn', t3: ''},
    {t1: 'Sau 6 tháng', t2: 'Mạn tính', t3: ''},
  ];
  return (
    <>
      <div style={{position: 'absolute', left: 90, width: 1740, top: 588, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.35)'}} />
      <div style={{position: 'absolute', left: 90, width: 1740 * Math.min(1, moc.filter((m) => t >= m).length / 4), top: 588, height: 10, borderRadius: 5, background: MAU.ham}} />
      {o.map((m, i) => (
        <Hien key={i} t={t} tu={moc[i]} dy={18} style={{position: 'absolute', left: 90 + i * 444, top: 330, width: 408}}>
          <TheNhe sang={i === dang} style={{height: 220, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center', padding: '0 14px', background: i === dang ? 'rgba(54,12,22,0.92)' : 'rgba(26,5,10,0.82)'}}>
            <div style={{fontWeight: 900, fontSize: cc(40), color: i === dang ? MAU.ham : '#fff'}}>{m.t1}</div>
            <Chu style={{fontWeight: 800, fontSize: cc(36)}}>{m.t2}</Chu>
            {m.t3 ? <Chu style={{fontWeight: 600, fontSize: cc(30), color: 'rgba(255,255,255,0.88)'}}>{m.t3}</Chu> : null}
          </TheNhe>
        </Hien>
      ))}
    </>
  );
};

/** Lịch tuần: năm ngày được đánh dấu */
export const LichTuan = ({t, tu, tNgay, tSuc}: {t: number; tu: number; tNgay: number; tSuc: number}) => {
  const cc = useCoChu();
  const ngay = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  return (
    <>
      <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 60, top: 180, width: 900}}>
        <TheNhe sang style={{padding: '24px 30px', textAlign: 'center', background: 'rgba(26,5,10,0.86)'}}>
          <div style={{fontWeight: 900, fontSize: cc(88), lineHeight: 1.05, color: MAU.ham}}>45 – 60 phút</div>
          <Chu style={{fontWeight: 800, fontSize: cc(38), marginTop: 8}}>Ít nhất, mỗi ngày, cho mỗi loại trị liệu</Chu>
        </TheNhe>
      </Hien>
      <Hien t={t} tu={tNgay} dy={0} style={{position: 'absolute', left: 60, top: 420, width: 900}}>
        <TheNhe style={{padding: '22px 24px', textAlign: 'center', background: 'rgba(26,5,10,0.86)'}}>
          <Chu style={{fontWeight: 900, fontSize: cc(46), marginBottom: 16}}>Ít nhất 5 ngày một tuần</Chu>
          <div style={{display: 'flex', justifyContent: 'center', gap: 14}}>
            {ngay.map((n, i) => {
              const on = i < 5 && t >= tNgay + 0.25 + i * 0.22;
              return (
                <div key={n} style={{width: 106, height: 128, borderRadius: 18, border: `3px solid ${on ? MAU.ham : 'rgba(255,255,255,0.3)'}`, background: on ? 'rgba(255,179,71,0.22)' : 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
                  <div style={{fontWeight: 800, fontSize: cc(36)}}>{n}</div>
                  <div style={{width: 48, height: 48}}>{on ? <BieuTuong ten="tick" size={48} color={MAU.ham} width={6} /> : null}</div>
                </div>
              );
            })}
          </div>
          <div style={{opacity: P(t, tSuc, 0.4)}}>
            <Chu style={{fontWeight: 600, fontSize: cc(32), marginTop: 14}}>nếu người bệnh đủ sức</Chu>
          </div>
        </TheNhe>
      </Hien>
    </>
  );
};

/** 100 người, tô 11 rồi 39 */
export const TramNguoi = ({t, tu, t11, t39}: {t: number; tu: number; t11: number; t39: number}) => {
  const cc = useCoChu();
  const a = Math.round(11 * P(t, t11, 0.8));
  const b = Math.round(28 * P(t, t39, 1.2));
  return (
    <>
      <Hien t={t} tu={tu} dy={0}>
        <Khung x={70} y={180} w={1080} h={640}>
          <div style={{position: 'absolute', left: 30, top: 22, width: 1020, display: 'flex', flexWrap: 'wrap'}}>
            {Array.from({length: 100}, (_, i) => (
              <div key={i} style={{width: 51, height: 108, display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: i < a + b ? 1 : 0.34}}>
                <BieuTuong ten="nguoi" size={58} color={i < a ? MAU.ham : i < a + b ? MAU.do : '#fff'} width={i < a + b ? 5 : 3.5} />
              </div>
            ))}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: cc(30), color: '#fff'}}>Mỗi hình là 1 người trong 100 người đã đột quỵ</div>
        </Khung>
      </Hien>
      <Hien t={t} tu={t11} dy={20} style={{position: 'absolute', left: 1200, top: 200, width: 660}}>
        <TheNhe sang style={{padding: '22px 30px', textAlign: 'center', background: 'rgba(26,5,10,0.86)'}}>
          <div style={{fontWeight: 900, fontSize: 140, lineHeight: 1, color: MAU.ham}}>~11%</div>
          <Chu style={{fontWeight: 800, fontSize: cc(38), marginTop: 6}}>bị lại trong năm đầu</Chu>
        </TheNhe>
      </Hien>
      <Hien t={t} tu={t39} dy={20} style={{position: 'absolute', left: 1200, top: 510, width: 660}}>
        <TheNhe style={{padding: '22px 30px', textAlign: 'center', background: 'rgba(26,5,10,0.86)', borderColor: MAU.do}}>
          <div style={{fontWeight: 900, fontSize: 140, lineHeight: 1, color: MAU.do}}>~39%</div>
          <Chu style={{fontWeight: 800, fontSize: cc(38), marginTop: 6}}>sau mười năm</Chu>
        </TheNhe>
      </Hien>
    </>
  );
};

/** Tờ ghi chú bốn câu hỏi, đủ bốn dòng để chụp màn hình */
export const GhiChu = ({t, tu, moc}: {t: number; tu: number; moc: number[]}) => {
  const cau = ['Đột quỵ loại nào?', 'Nguyên nhân là gì?', 'Mục tiêu huyết áp, mỡ máu, đường huyết của riêng tôi?', 'Khi nào tái khám?'];
  return (
    <Hien t={t} tu={tu} dy={24} style={{position: 'absolute', left: 360, top: 165, width: 1200}}>
      <div style={{background: '#fbf1e1', borderRadius: 28, padding: '34px 50px 40px', boxShadow: '0 20px 60px rgba(0,0,0,0.55)', fontFamily: FONT, color: '#2a0810'}}>
        <div style={{fontWeight: 900, fontSize: 52, textAlign: 'center', marginBottom: 14}}>4 câu hỏi trước khi xuất viện</div>
        {cau.map((c, i) => {
          const on = P(t, moc[i], 0.35);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '18px 0', borderTop: '3px solid rgba(42,8,16,0.14)', opacity: 0.18 + 0.82 * on}}>
              <div style={{width: 70, height: 70, borderRadius: '50%', background: '#a3152f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 40, flexShrink: 0}}>{i + 1}</div>
              <Chu style={{fontWeight: 800, fontSize: 44, lineHeight: 1.2}}>{c}</Chu>
            </div>
          );
        })}
      </div>
    </Hien>
  );
};

/* Biểu tượng nét riêng cho sáu dấu hiệu đột quỵ (khung 64x64) */
const DAU: Record<string, ReactNode> = {
  mieng: (<><circle cx="32" cy="32" r="25" /><path d="M21 25 h5 M38 25 h5" /><path d="M20 41 C27 38 34 40 45 49" /></>),
  tay: (<><circle cx="24" cy="12" r="7" /><path d="M24 20 V40 L17 57 M24 40 L31 57 M24 26 L11 34 M24 26 L40 34 L45 52" /></>),
  noi: (<><path d="M9 14 H55 V42 H32 L20 53 V42 H9 Z" /><path d="M17 28 q4 -7 8 0 t8 0 t8 0 t7 0" /></>),
  mat: (<><path d="M6 32 C16 16 48 16 58 32 C48 48 16 48 6 32 Z" /><circle cx="32" cy="32" r="8" /><path d="M12 54 L52 10" /></>),
  canBang: (<><circle cx="40" cy="12" r="7" /><path d="M37 20 L27 38 L14 53 M27 38 L38 56 M34 26 L18 24 M34 26 L52 36" /><path d="M8 60 H56" /></>),
  dau: (<><path d="M20 57 V46 C10 40 9 22 20 14 C32 6 50 12 51 28 L56 38 L50 40 V50 H40 V57" /><path d="M34 17 L26 31 H33 L28 43" /></>),
};

/** Sáu dấu hiệu đột quỵ và số cấp cứu */
export const DauHieu115 = ({t, moc, t115}: {t: number; moc: number[]; t115: number}) => {
  const cc = useCoChu();
  const muc = [
    {icon: 'mieng', ten: 'Méo miệng'},
    {icon: 'tay', ten: 'Yếu, tê một bên tay chân'},
    {icon: 'noi', ten: 'Nói ngọng'},
    {icon: 'mat', ten: 'Nhìn mờ'},
    {icon: 'canBang', ten: 'Mất thăng bằng'},
    {icon: 'dau', ten: 'Đau đầu dữ dội'},
  ];
  return (
    <>
      {muc.map((m, i) => (
        <Hien key={i} t={t} tu={moc[i]} dy={18} style={{position: 'absolute', left: 70 + (i % 2) * 560, top: 180 + Math.floor(i / 2) * 222, width: 530}}>
          <TheNhe sang={t < (moc[i + 1] ?? t115)} style={{height: 196, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', background: 'rgba(26,5,10,0.86)'}}>
            <div style={{width: 96, height: 96, flexShrink: 0}}>
              <svg width={96} height={96} viewBox="0 0 64 64" fill="none" stroke={MAU.ham} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round">{DAU[m.icon]}</svg>
            </div>
            <Chu style={{fontWeight: 800, fontSize: cc(40), lineHeight: 1.2}}>{m.ten}</Chu>
          </TheNhe>
        </Hien>
      ))}
      <Hien t={t} tu={t115} dy={20} style={{position: 'absolute', left: 1220, top: 270, width: 630}}>
        <div style={{background: 'rgba(150,14,30,0.94)', border: '6px solid #fff', borderRadius: 40, padding: '34px 20px 40px', textAlign: 'center', fontFamily: FONT, color: '#fff', boxShadow: '0 0 60px rgba(255,90,77,0.55)', transform: `scale(${1 + 0.025 * Math.sin((t - t115) * 4)})`}}>
          <div style={{fontWeight: 900, fontSize: 56}}>GỌI NGAY</div>
          <div style={{fontWeight: 900, fontSize: 250, lineHeight: 1}}>115</div>
        </div>
      </Hien>
    </>
  );
};

/** Dải điện tim vẽ dần với nhịp không đều (minh hoạ rung nhĩ) */
export const DaiDienTim = ({t, tu, x, y, w}: {t: number; tu: number; x: number; y: number; w: number}) => {
  if (t < tu) return null;
  const cach = [118, 76, 172, 92, 210, 80, 134, 66, 160, 98, 122, 84];
  let d = 'M 0 90';
  let cx = 0;
  for (let i = 0; cx < w - 60; i++) {
    const k = cach[i % cach.length];
    for (let j = 8; j < k - 36; j += 9) d += ` L ${cx + j} ${90 + 7 * Math.sin((cx + j) * 0.21) * Math.cos((cx + j) * 0.57)}`;
    cx += k;
    d += ` L ${cx - 30} 90 L ${cx - 20} 104 L ${cx - 10} 12 L ${cx} 128 L ${cx + 10} 90`;
  }
  const ve = P(t, tu + 0.1, 2.8);
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
      <div style={{background: 'rgba(12,2,5,0.86)', border: '3px solid rgba(255,255,255,0.2)', borderRadius: 24, padding: '14px 0 8px'}}>
        <svg width={w} height={150} viewBox={`0 0 ${w} 150`}>
          <path d={d} fill="none" stroke="#7fe0a0" strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ve} />
        </svg>
        <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: '#fff'}}>Minh hoạ nhịp tim không đều</div>
      </div>
    </Hien>
  );
};
