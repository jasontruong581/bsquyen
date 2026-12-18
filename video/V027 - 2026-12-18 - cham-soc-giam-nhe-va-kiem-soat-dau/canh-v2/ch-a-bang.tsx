/* Bảng cảnh của khe A: Chương 0 "Mở đầu", Chương 1 "Chăm sóc giảm nhẹ là gì", Chương 8 "Kết" (màn kết). Mốc theo lời bằng k('cụm').
   Giọng hình: ấm, chậm; người vẽ đơn giản, không mặt đau đớn. Không nhân vật vui quanh chữ "ung thư". */
import type {ReactNode} from 'react';
import {ManKetNgang} from '../../src/dai';
import {CHU_A as C} from './chu-a';
import {BacSi, HaiBanTay, HaiDai, LuoiNguoi, NhaHospice, NhietKe, TraiTim, VienThuoc} from './vat-gn';
import {CAM, Chu, CHU_PHU, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, an, hien, type Bang} from './ve-chung';

/** Biểu tượng nhỏ trong thẻ (svg riêng, tâm ở giữa) */
const IconThe = ({w = 220, h = 180, children}: {w?: number; h?: number; children: ReactNode}) => (
  <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} style={{overflow: 'visible'}}>
    {children}
  </svg>
);

/* ---------------- Chương 0 ---------------- */
const c01: Bang = ({t, b, k}) => {
  const may = hien(t, k('lặng'), 1.2);
  return (
    <>
      <Svg>
        <g opacity={may}>
          {[
            [820, 300, 90],
            [920, 270, 110],
            [1030, 300, 90],
            [930, 330, 100],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x + 6 * Math.sin(t * 0.4 + i)} cy={y} r={r} fill="#d5d9de" />
          ))}
        </g>
        <NhomNay t={t} at={b + 0.1} cx={930} cy={640}>
          <Nguoi x={800} y={560} s={1.25} mau="#8fb3d9" />
          <Nguoi x={930} y={540} s={1.4} mau="#c9a27e" />
          <Nguoi x={1060} y={600} s={1.1} mau="#a6c48a" nho />
        </NhomNay>
      </Svg>
      <The t={t} at={k('vậy là')} x={1180} y={420} w={620} h={170} nen="#ffffff" vien="#d5d9de" xoay={-2}>
        <Chu text={C.a_hetCach} co={46} mau={NAVY} />
      </The>
    </>
  );
};

const c02: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <HaiDai
        y={520}
        pDuoi={hien(t, k('bắt đầu'), 2.2)}
        pTren={hien(t, k('đi cùng'), 1.6)}
        dieuTri={C.a_dieuTri}
        csgn={C.a_csgn}
        mocChanDoan={C.a_chanDoan}
        opMoc={hien(t, k('chẩn đoán'), 0.5)}
      />
    </Svg>
    <Nhan t={t} at={k('hoá trị') + 0.2} x={960} y={790} text={C.a_diCung} nen={XANH_LA} co={36} />
  </>
);

const c03: Bang = ({t, b, k}) => {
  const tSau = k('Phía sau');
  return (
    <>
      <The t={t} at={k('177.000')} x={460} y={170} w={1000} h={330} nen="#ffffff" vien="#c7dcee">
        <div style={{fontSize: 120, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.a_soCa}</div>
        <Chu text={C.a_soCaNhan} co={44} dam={700} mau={CHU_PHU} mt={18} />
        <Chu text={C.a_soCaNam} co={34} dam={700} mau={CHU_PHU} mt={6} />
      </The>
      <Nguon t={t} at={k('177.000') + 0.4} text={C.a_globocan} y={520} />
      <Svg>
        <NhomNay t={t} at={tSau} cx={960} cy={680}>
          <Nguoi x={900} y={600} s={1} mau="#8fb3d9" />
          <Nguoi x={1020} y={600} s={1} mau="#c9a27e" />
        </NhomNay>
        <NhomNay t={t} at={k('gia đình')} cx={960} cy={680}>
          <Nguoi x={780} y={630} s={0.85} mau="#a6c48a" />
          <Nguoi x={1140} y={630} s={0.85} mau="#e9a07a" />
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('gia đình') + 0.2} x={960} y={820} text={C.a_phiaSau} nen={CAM} co={36} />
    </>
  );
};

const c04: Bang = ({t, k}) => {
  const muc = [
    {text: C.a_muc1, at: k('là gì')},
    {text: C.a_muc2, at: k('nên bắt')},
    {text: C.a_muc3, at: k('kiểm soát')},
    {text: C.a_muc4, at: k('nỗi lo')},
    {text: C.a_muc5, at: k('tại nhà')},
    {text: C.a_muc6, at: k('gọi bác')},
  ];
  return (
    <>
      {muc.map((m, i) => (
        <The key={i} t={t} at={m.at} x={150 + (i % 3) * 560} y={290 + Math.floor(i / 3) * 230} w={520} h={180} nen={i === 5 ? '#fff3e6' : '#fffaf2'}>
          <Chu text={m.text} co={42} mau={i === 5 ? CAM : NAVY} />
        </The>
      ))}
    </>
  );
};

/* ---------------- Chương 1 ---------------- */
const c11: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={k('nâng cao')} text={C.a_chatLuong} y={300} co={76} />
    <Svg>
      <NhomNay t={t} at={k('người bệnh')} cx={720} cy={560}>
        <Nguoi x={720} y={470} s={1.3} mau="#8fb3d9" />
      </NhomNay>
      <NhomNay t={t} at={k('gia đình')} cx={1200} cy={560}>
        <Nguoi x={1140} y={480} s={1.15} mau="#c9a27e" />
        <Nguoi x={1260} y={490} s={1.05} mau="#a6c48a" />
      </NhomNay>
      <NhomNay t={t} at={k('gia đình') + 0.4} cx={960} cy={560}>
        <g transform="translate(960 560)">
          <TraiTim s={0.55} t={t} />
        </g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('người bệnh') + 0.1} x={720} y={710} text={C.a_nguoiBenh} co={36} />
    <Nhan t={t} at={k('gia đình') + 0.1} x={1200} y={710} text={C.a_giaDinh} co={36} />
    <Nguon t={t} at={b + 0.6} text={C.a_nguonWho} y={820} />
  </>
);

const c12: Bang = ({t, k}) => {
  const the = [
    {at: k('giảm đau'), text: C.a_giamDau, icon: <VienThuoc s={1.2} />},
    {at: k('triệu chứng'), text: C.a_trieuChung, icon: <NhietKe s={0.42} muc={0.45} />},
    {at: k('tinh thần'), text: C.a_tinhThan, icon: <TraiTim s={0.7} t={t} />},
  ];
  return (
    <>
      {the.map((x, i) => (
        <The key={i} t={t} at={x.at} x={170 + i * 540} y={220} w={500} h={420} tam="tren">
          <IconThe>{x.icon}</IconThe>
          <Chu text={x.text} co={44} mt={30} />
        </The>
      ))}
      <Nhan t={t} at={k('cả người')} x={960} y={760} text={C.a_caHai} nen={CAM} co={40} />
    </>
  );
};

const c13: Bang = ({t, k}) => {
  const tA = k('điều trị');
  const tB = k('chăm sóc');
  return (
    <>
      <The t={t} at={tA} x={180} y={220} w={740} h={520} tam="tren" nen="#f2f6fa" vien="#c7dcee">
        <IconThe w={300} h={260}>
          {[110, 80, 50].map((r, i) => (
            <circle key={r} r={r} fill={i % 2 ? '#ffffff' : '#c7dcee'} stroke={NAVY} strokeWidth={6} />
          ))}
          <path d="M -18 -8 C -10 -30, 22 -26, 24 -4 C 28 18, 4 30, -10 22 C -26 14, -24 4, -18 -8 Z" fill="#b9a6c9" stroke={NAVY} strokeWidth={5} />
        </IconThe>
        <Chu text={C.a_dieuTriNham} co={56} mt={20} />
        <Chu text={C.a_nhamKhoiU} co={42} dam={700} mau={CHU_PHU} mt={8} />
      </The>
      <The t={t} at={tB} x={1000} y={220} w={740} h={520} tam="tren" nen="#fff6ea" vien="#f3cf9c">
        <IconThe w={300} h={260}>
          <Nguoi x={-10} y={-100} s={1.5} mau="#8fb3d9" />
          <g transform="translate(92 -40)">
            <TraiTim s={0.36} t={t} />
          </g>
        </IconThe>
        <Chu text={C.a_csgnNham} co={56} mau={CAM} mt={20} />
        <Chu text={C.a_nhamConNguoi} co={42} dam={700} mau={CHU_PHU} mt={8} />
      </The>
    </>
  );
};

const c14: Bang = ({t, b, k}) => {
  const doi = [
    {text: C.a_doi1, at: k('bác sĩ'), mau: '#ffffff'},
    {text: C.a_doi2, at: k('điều dưỡng'), mau: '#bfe0f2'},
    {text: C.a_doi3, at: k('dược sĩ'), mau: '#a6c48a'},
    {text: C.a_doi4, at: k('dinh dưỡng'), mau: '#f7dfa8'},
    {text: C.a_doi5, at: k('tâm lý'), mau: '#c9b6e4'},
    {text: C.a_doi6, at: k('xã hội'), mau: '#e9a07a'},
  ];
  const noi = [
    {text: C.a_noi1, at: k('bệnh viện')},
    {text: C.a_noi2, at: k('phòng khám')},
    {text: C.a_noi3, at: k('tại nhà')},
  ];
  return (
    <>
      <Svg>
        {doi.map((d, i) => (
          <NhomNay key={i} t={t} at={d.at} cx={360 + i * 240} cy={290}>
            <Nguoi x={360 + i * 240} y={180} s={1.2} mau={d.mau} />
          </NhomNay>
        ))}
      </Svg>
      {doi.map((d, i) => (
        <Nhan key={i} t={t} at={d.at + 0.1} x={360 + i * 240} y={400} text={d.text} co={30} nen={NAVY} />
      ))}
      {noi.map((n, i) => (
        <The key={i} t={t} at={n.at} x={330 + i * 450} y={520} w={400} h={150} nen={i === 2 ? '#fff3e6' : '#fffaf2'}>
          <Chu text={n.text} co={46} mau={i === 2 ? CAM : NAVY} />
        </The>
      ))}
      <Nguon t={t} at={b + 0.6} text={C.a_nguonNci} y={760} />
    </>
  );
};

const c15: Bang = ({t, b, k}) => {
  const x0 = 260;
  const W = 1400;
  const w34 = W * 0.34 * hien(t, k('34%'), 0.9);
  const conLai = hien(t, k('Phần còn'), 0.9);
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.a_khongChiUt} y={250} co={70} />
      <div style={{position: 'absolute', left: x0, top: 350, fontSize: 34, fontWeight: 700, color: CHU_PHU, opacity: hien(t, k('Tổ chức'), 0.5)}}>{C.a_nguoiLon}</div>
      <Svg>
        <rect x={x0} y={420} width={W} height={170} rx={24} fill="#efe9de" stroke="#d8c9a8" strokeWidth={5} opacity={hien(t, k('Tổ chức'), 0.5)} />
        {w34 > 2 && <rect x={x0} y={420} width={w34} height={170} rx={24} fill="#fbd9a8" stroke={CAM} strokeWidth={6} />}
        {conLai > 0 && <rect x={x0 + W * 0.34 + 10} y={420} width={(W * 0.66 - 10) * conLai} height={170} rx={24} fill="#dfe8f1" stroke="#9fb4c9" strokeWidth={5} />}
      </Svg>
      <div style={{position: 'absolute', left: x0, width: W * 0.34, top: 440, textAlign: 'center', opacity: hien(t, k('34%') + 0.5, 0.5)}}>
        <div style={{fontSize: 76, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.a_so34}</div>
        <div style={{fontSize: 36, fontWeight: 800, color: NAVY, marginTop: 8}}>{C.a_ungThu}</div>
      </div>
      <div style={{position: 'absolute', left: x0 + W * 0.34 + 40, width: W * 0.66 - 80, top: 470, textAlign: 'center', fontSize: 38, fontWeight: 800, color: NAVY, lineHeight: 1.25, opacity: hien(t, k('Phần còn') + 0.6, 0.5)}}>{C.a_conLai}</div>
      <Nguon t={t} at={k('Tổ chức') + 0.4} text={C.a_nguonWho} y={650} />
    </>
  );
};

/* ---------------- Chương 8 ---------------- */
const c81: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={480} cy={520}>
        <g transform="translate(480 540)">
          <NhaHospice s={0.62} />
        </g>
      </NhomNay>
      <MuiTen t={t} at={k('đến nay')} x1={800} y1={520} x2={1220} y2={520} cong={-40} />
      <NhomNay t={t} at={k('đến nay') + 0.5} cx={1450} cy={520}>
        <g transform="translate(1450 520)">
          <HaiBanTay s={0.7} p={1} chat={0.6} t={t} />
        </g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('1967')} x={480} y={300} text={C.a_1967} nen={CAM} co={46} />
    <Nhan t={t} at={k('St')} x={480} y={720} text={C.a_stc} co={34} />
    <Nhan t={t} at={k('đến nay') + 0.4} x={1450} y={300} text={C.a_ngayNay} nen={XANH_LA} co={46} />
    <Nhan t={t} at={k('chặng')} x={960} y={830} text={C.a_chang} nen={NAVY} co={38} />
  </>
);

const c82: Bang = ({t, b, k}) => {
  const t14 = k('14%');
  return (
    <>
      <The t={t} at={k('56,8')} x={170} y={260} w={800} h={380} nen="#ffffff" vien="#c7dcee">
        <div style={{fontSize: 120, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.a_568}</div>
        <Chu text={C.a_568Nhan} co={38} dam={700} mau={CHU_PHU} mt={22} />
      </The>
      <Svg>
        <g transform="translate(1110 330)">
          <LuoiNguoi sang={7} op={hien(t, t14, 0.6)} vao={hien(t, k('56,8') + 0.4, 1.4)} />
        </g>
      </Svg>
      <Nhan t={t} at={t14 + 0.2} x={1425} y={790} text={`${C.a_so14} ${C.a_so14Nhan}`} nen={CAM} co={42} />
      <Nguon t={t} at={b + 0.6} text={C.a_nguonWho} y={870} />
    </>
  );
};

const c83: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={420} cy={600}>
        <Nguoi x={420} y={520} s={1.5} mau="#c9a27e" />
      </NhomNay>
      <NhomNay t={t} at={k('hỏi bác')} cx={1500} cy={600}>
        <g transform="translate(1500 540)">
          <BacSi s={1.05} />
        </g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('người nhà')} x={560} y={250} w={800} h={240} nen="#ffffff" vien="#f3cf9c">
      <Chu text={C.a_cauHoi} co={46} />
    </The>
    <Nhan t={t} at={k('hỏi bác') + 0.2} x={1500} y={790} text={C.a_hoiBacSi} nen={CAM} co={36} />
  </>
);

const c84: Bang = ({t, b, k}) => {
  const tNam = k('nắm');
  return (
    <>
      <Svg>
        <g transform="translate(960 540)">
          <HaiBanTay s={1.35} p={0.2 + 0.8 * hien(t, tNam, 0.9)} chat={hien(t, k('chặt'), 0.8)} t={t} />
        </g>
      </Svg>
      <TieuDe t={t} at={k('buông')} text={C.a_khongBuong} y={280} co={64} mau={CHU_PHU} />
      <Nhan t={t} at={k('chặt')} x={960} y={820} text={C.a_namChat} nen={CAM} co={48} />
    </>
  );
};

const c85: Bang = ({t, b, e, k}) => (
  <>
    <Svg op={an(t, e - 2.6)}>
      <g transform="translate(960 300)">
        <HaiBanTay s={0.8} p={1} chat={1} t={t} />
      </g>
    </Svg>
    <The t={t} at={b + 0.2} x={310} y={500} w={1300} h={140} an={e - 2.6}>
      <Chu text={C.a_loiKet} co={48} />
    </The>
    <The t={t} at={k('Follow')} x={560} y={680} w={800} h={120} nen="#fff3e6" an={e - 2.6}>
      <Chu text={C.a_moi} co={38} mau={CAM} />
    </The>
    <ManKetNgang t={t} at={e - 2.45} loiKet={C.a_loiKet} moi={C.a_moi} />
  </>
);

export const BANG_A0: Record<string, Bang> = {'c0-1': c01, 'c0-2': c02, 'c0-3': c03, 'c0-4': c04};
export const BANG_A1: Record<string, Bang> = {'c1-1': c11, 'c1-2': c12, 'c1-3': c13, 'c1-4': c14, 'c1-5': c15};
export const BANG_A8: Record<string, Bang> = {'c8-1': c81, 'c8-2': c82, 'c8-3': c83, 'c8-4': c84, 'c8-5': c85};
