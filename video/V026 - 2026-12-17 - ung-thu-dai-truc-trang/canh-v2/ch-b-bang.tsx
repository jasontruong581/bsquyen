/* Bảng cảnh của khe B: Chương 2 "Lịch sử" (giấy cũ, trục 1969 · 1973 · Về sau ở trên) và Chương 4 "Dấu hiệu".
   Không chân dung thật của Wolff, Shinya: chỉ hình người đơn giản và dụng cụ. */
import {CHU_B as C} from './chu-b';
import {BungDau, CanSucKhoe, GhimViTri, GiotMau, KinhLup, OngNoiSoi, PinYeu, Polyp, RuotGia, ThanhRuot, VongDay} from './vat-dtt';
import {CAM, Chu, CHU_PHU, FONT, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, XANH_LA, hien, nay, type Bang} from './ve-chung';

/* ---------- trục năm của Chương 2 ---------- */
const NAM = [C.b_nam1969, C.b_nam1973, C.b_veSau];
const XN = [560, 960, 1360];
/** Trục ba mốc ở trên; `sang` là chỉ số mốc đang nói (-1: chưa mốc nào), `tu` giây mốc đó sáng lên */
const TrucNam = ({t, sang, tu}: {t: number; sang: number; tu: number}) => (
  <Svg>
    <path d="M 420 190 H 1500" stroke="#b9a37c" strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" />
    {NAM.map((n, i) => {
      const on = i < sang ? 1 : i === sang ? hien(t, tu, 0.5) : 0;
      const s = i === sang ? nay(t, tu, 0.5) : 1;
      return (
        <g key={n} transform={`translate(${XN[i]} 190) scale(${0.9 + 0.1 * s})`}>
          <circle r={18} fill={on > 0.5 ? CAM : '#e8dcc4'} stroke="#8a6f45" strokeWidth={4} />
          <text y={-34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={i === sang ? 46 : 36} fill={on > 0.5 ? NAVY : '#a8957a'}>
            {n}
          </text>
        </g>
      );
    })}
  </Svg>
);

const c21: Bang = ({t, b, k}) => {
  const tDai = k('dài');
  const g = (t - b) * 0.35;
  return (
    <>
      <TrucNam t={t} sang={-1} tu={0} />
      <Svg>
        <g transform="translate(700 560) scale(0.62)">
          <RuotGia t={t} veP={hien(t, b, 2.4)} polyp={[{u: 0.3, p: hien(t, b + 1.2, 0.5)}]} />
        </g>
        <NhomNay t={t} at={b + 0.2} cx={700} cy={500}>
          <g transform={`translate(${660 + 120 * Math.sin(g)} ${500 + 60 * Math.cos(g * 1.3)})`}>
            <KinhLup s={0.8} />
          </g>
        </NhomNay>
      </Svg>
      <The t={t} at={b + 0.1} x={1120} y={330} w={660} h={220} nen="#f6eedb" vien="#cdb68b" xoay={-2}>
        <Chu text={C.b_phaiThay} co={46} />
      </The>
      <Nhan t={t} at={tDai} x={1450} y={640} text={C.b_dai} nen="#8a6f45" co={32} />
    </>
  );
};

const c22: Bang = ({t, b, k}) => {
  const tNam = k('1969');
  const tOng = k('ống soi');
  return (
    <>
      <TrucNam t={t} sang={0} tu={tNam} />
      <Svg>
        <NhomNay t={t} at={k('New York')} cx={420} cy={480}>
          <g transform="translate(420 470)"><GhimViTri s={1.2} /></g>
        </NhomNay>
        <NhomNay t={t} at={k('Wolff')} cx={860} cy={500}>
          <Nguoi x={790} y={390} s={1.7} mau="#7a9cc6" />
          <Nguoi x={950} y={390} s={1.7} mau="#b78a5e" />
        </NhomNay>
        <NhomNay t={t} at={tOng} cx={1430} cy={500}>
          <g transform="translate(1440 540)"><OngNoiSoi s={1.05} sang={0.6 + 0.4 * Math.sin(t * 3) ** 2} /></g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('New York') + 0.1} x={420} y={600} text={C.b_newYork} nen="#8a6f45" co={34} />
      <Nhan t={t} at={k('Wolff') + 0.1} x={870} y={640} text={C.b_haiBacSi} nen={NAVY} co={38} />
      <The t={t} at={k('nội soi')} x={410} y={700} w={1100} h={100} nen="#f6eedb" vien="#cdb68b">
        <Chu text={C.b_noiSoiDau} co={34} />
      </The>
      <Nhan t={t} at={tOng + 0.2} x={1440} y={330} text={C.b_ongMem} nen={CAM} co={30} />
      <Nguon t={t} at={b + 1} text={C.b_nguonGang} y={850} />
    </>
  );
};

const c23: Bang = ({t, b, k}) => {
  const tVong = k('vòng dây');
  const tCat = k('cắt polyp');
  const that = hien(t, tCat, 0.8);
  const roi = hien(t, tCat + 1, 0.8);
  return (
    <>
      <TrucNam t={t} sang={0} tu={b - 5} />
      <Svg>
        <ThanhRuot t={t} y0={700} />
        <g transform={`translate(1100 ${706 - 120 * roi})`}>
          <Polyp s={3.4} kieu="tuyen" />
        </g>
        <g transform={`translate(1100 ${670 - 120 * roi})`} opacity={hien(t, tVong - 0.3)}>
          <VongDay t={t} that={that} dien={that * (1 - roi)} />
        </g>
      </Svg>
      <Nhan t={t} at={tVong} x={600} y={340} text={C.b_vongDay} nen={NAVY} co={38} />
      <Nhan t={t} at={tCat} x={1300} y={340} text={C.b_catNgay} nen={XANH_LA} co={36} />
    </>
  );
};

const c24: Bang = ({t, b, k}) => {
  const tNam = k('1973');
  return (
    <>
      <TrucNam t={t} sang={1} tu={tNam} />
      <The t={t} at={k('công bố')} x={360} y={300} w={1200} h={260} nen="#f6eedb" vien="#cdb68b" xoay={-1.5} tam="tren">
        <Chu text={C.b_congBo} co={48} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: `${78 - i * 14}%`, height: 14, borderRadius: 7, background: '#e5d5b2', margin: '12px 0'}} />
        ))}
      </The>
      <Nhan t={t} at={k('không cần mổ')} x={700} y={660} text={C.b_khongMo} nen={XANH_LA} co={42} />
      <Nhan t={t} at={k('phổ biến')} x={1220} y={660} text={C.b_phoBien} nen={NAVY} co={42} />
      <Nguon t={t} at={b + 0.8} text={C.b_nguonPoch} y={780} />
    </>
  );
};

const c25: Bang = ({t, b, k}) => {
  const t53 = k('53%');
  return (
    <>
      <TrucNam t={t} sang={2} tu={b + 0.1} />
      <The t={t} at={b + 0.3} x={360} y={270} w={1200} h={120}>
        <Chu text={C.b_nghienCuu} co={40} />
      </The>
      <The t={t} at={t53} x={360} y={430} w={1200} h={300} nen="#ffffff" vien="#c7dcee">
        <div style={{fontSize: 140, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.b_so53}</div>
        <Chu text={C.b_so53Nhan} co={38} dam={700} mau={CHU_PHU} mt={14} />
      </The>
      <Nguon t={t} at={t53 + 0.4} text={C.b_nguonNps} y={770} />
    </>
  );
};

const c26: Bang = ({t, b, k}) => {
  const tCC = k('củng cố');
  return (
    <>
      <TrucNam t={t} sang={2} tu={b - 5} />
      <The t={t} at={b + 0.1} x={260} y={300} w={1400} h={150} nen="#fff3e6" vien="#f1c9a0">
        <Chu text={C.b_thanTrong} co={44} mau={CAM} />
      </The>
      <The t={t} at={tCC} x={310} y={520} w={1300} h={150} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.b_yTuong} co={46} mau={XANH_LA} />
      </The>
    </>
  );
};

/* ---------------- Chương 4 ---------------- */
const c41: Bang = ({t, b, k}) => {
  const tKB = k('không hề biết');
  return (
    <>
      <Svg>
        <ThanhRuot t={t} y0={720} polyp={[{x: 1300, p: hien(t, b + 0.4, 0.8), s: 0.8}]} />
        <NhomNay t={t} at={tKB} cx={500} cy={480}>
          <Nguoi x={500} y={360} s={2} mau="#8fb3d9" />
          <text x={590} y={360} fontFamily={FONT} fontWeight={900} fontSize={80} fill={CAM}>
            ?
          </text>
        </NhomNay>
      </Svg>
      <The t={t} at={b + 0.1} x={700} y={180} w={1120} h={130}>
        <Chu text={C.b_somKhong} co={40} />
      </The>
      <Nhan t={t} at={tKB} x={1300} y={420} text={C.b_khongBiet} nen={CAM} co={40} />
    </>
  );
};

/** Danh sách thẻ dọc có vạch màu bên trái */
const DanhSach = ({t, muc, x = 470, y = 300, w = 980, h = 100, mau = CAM}: {t: number; muc: {text: string; at: number}[]; x?: number; y?: number; w?: number; h?: number; mau?: string}) => (
  <>
    {muc.map((m, i) => {
      const op = hien(t, m.at, 0.5);
      if (op <= 0) return null;
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y + i * (h + 22), width: w, height: h, opacity: op, transform: `translateX(${30 * (1 - op)}px)`, background: '#fffaf6', borderRadius: 22, borderLeft: `14px solid ${mau}`, boxShadow: '0 8px 20px rgba(90,61,34,0.12)', display: 'flex', alignItems: 'center', paddingLeft: 34, boxSizing: 'border-box'}}>
          <Chu text={m.text} co={42} />
        </div>
      );
    })}
  </>
);

const c42: Bang = ({t, b, k}) => (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: hien(t, b + 0.1)}}>
      <Chu text={C.b_khiCo} co={54} />
    </div>
    <DanhSach t={t} y={290} muc={[{text: C.b_thoiQuen, at: k('thay đổi')}, {text: C.b_tieuChay, at: k('tiêu chảy')}, {text: C.b_taoBon, at: k('táo bón')}, {text: C.b_khongHet, at: k('cảm giác')}]} />
  </>
);

const c43: Bang = ({t, k}) => {
  const o = [
    {x: 250, at: k('máu'), text: C.b_mau, ve: <GiotMau s={0.9} />},
    {x: 610, at: k('đau bụng'), text: C.b_dauBung, ve: <BungDau s={0.8} t={t} />},
    {x: 970, at: k('sụt cân'), text: C.b_sutCan, ve: <CanSucKhoe s={0.85} kim={-1} />},
    {x: 1330, at: k('mệt'), text: C.b_met, ve: <PinYeu s={0.85} muc={0.2 + 0.05 * Math.sin(t * 3)} />},
  ];
  return (
    <>
      {o.map((m, i) => (
        <The key={i} t={t} at={m.at} x={m.x} y={260} w={340} h={500} tam="tren" nen={i === 0 ? '#fff4f2' : '#fffaf2'} vien={i === 0 ? '#e7b3aa' : '#e7d6b8'}>
          <svg width={260} height={240} viewBox="-130 -130 260 260" style={{overflow: 'visible'}}>
            {m.ve}
          </svg>
          <Chu text={m.text} co={32} mt={20} />
        </The>
      ))}
      <Nguon t={t} at={k('máu') + 0.6} text={C.b_nguonCdcNhs} y={800} />
    </>
  );
};

const c44: Bang = ({t, b, k}) => (
  <>
    <The t={t} at={b + 0.1} x={260} y={280} w={1400} h={200}>
      <Chu text={C.b_nhieuBenh} co={46} />
    </The>
    <The t={t} at={k('cần')} x={410} y={540} w={1100} h={140} nen="#fff3e6" vien="#f1c9a0">
      <Chu text={C.b_canKham} co={42} mau={CAM} />
    </The>
  </>
);

export const BANG_B2: Record<string, Bang> = {'c2-1': c21, 'c2-2': c22, 'c2-3': c23, 'c2-4': c24, 'c2-5': c25, 'c2-6': c26};
export const BANG_B4: Record<string, Bang> = {'c4-1': c41, 'c4-2': c42, 'c4-3': c43, 'c4-4': c44};
