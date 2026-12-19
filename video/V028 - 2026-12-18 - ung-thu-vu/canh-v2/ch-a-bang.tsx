/* Bảng cảnh của khe A: Chương 0 "Mở đầu", Chương 1 "Ung thư vú là gì", Chương 8 "Kết" (màn kết). Mốc theo lời bằng k('cụm').
   Giọng hình: ấm, chậm; sơ đồ kiểu tranh giáo dục, không ảnh thật. Không nhân vật vui quanh chữ "ung thư". */
import type {ReactNode} from 'react';
import {ManKetNgang} from '../../src/dai';
import {CHU_A as C} from './chu-a';
import {BacSi, CayGiaDinh, ChuSvg, MayNhuAnh, RuyBangHong, ThanTruoc, VuNghieng} from './vat-vu';
import {CAM, Chu, CHU_PHU, DauTich, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, an, hien, type Bang} from './ve-chung';

/** Biểu tượng nhỏ trong thẻ (svg riêng, tâm ở giữa) */
const IconThe = ({w = 220, h = 180, children}: {w?: number; h?: number; children: ReactNode}) => (
  <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} style={{overflow: 'visible'}}>
    {children}
  </svg>
);

/* ---------------- Chương 0 ---------------- */
const c01: Bang = ({t, b, k}) => {
  const tCham = k('chạm');
  return (
    <>
      <Svg>
        {/* giọt nước rơi nhẹ */}
        <g opacity={hien(t, b, 1) * an(t, k('câu hỏi'), 1.2)}>
          {Array.from({length: 14}, (_, i) => {
            const x = 560 + ((i * 97) % 520);
            const y = 160 + (((t * 260 + i * 83) % 560) + 560) % 560;
            return <path key={i} d={`M ${x} ${y} l -4 14 a 5 5 0 0 0 8 0 Z`} fill="#9cc3e4" opacity={0.7} />;
          })}
        </g>
        <NhomNay t={t} at={b + 0.1} cx={820} cy={600}>
          <Nguoi x={820} y={360} s={2.6} mau="#e9a07a" />
        </NhomNay>
        <g opacity={hien(t, tCham, 0.5)}>
          <circle cx={860} cy={620} r={30 + 6 * Math.sin(t * 3)} fill="#ffd39a" opacity={0.7} />
          <circle cx={860} cy={620} r={12} fill={CAM} />
        </g>
      </Svg>
      <Nhan t={t} at={k('chỗ cộm')} x={820} y={790} text={C.a_choCom} nen={CAM} co={34} />
      <The t={t} at={k('có phải')} x={1150} y={330} w={620} h={170} nen="#ffffff" vien="#d5d9de" xoay={-2}>
        <Chu text={C.a_cauHoi} co={48} mau={NAVY} />
      </The>
    </>
  );
};

const c02: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={420} cy={480}>
        <g transform="translate(420 500)">
          <RuyBangHong s={1.5} />
        </g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('phổ biến')} x={1110} y={230} text={C.a_phoBien} nen={CAM} co={40} />
    <The t={t} at={k('25.700')} x={690} y={330} w={840} h={360} nen="#ffffff" vien="#f3b4a8">
      <div style={{fontSize: 124, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.a_soCa}</div>
      <Chu text={C.a_soCaNhan} co={44} dam={700} mau={CHU_PHU} mt={18} />
      <Chu text={C.a_soCaNam} co={34} dam={700} mau={CHU_PHU} mt={6} />
    </The>
    <Nguon t={t} at={k('25.700') + 0.4} text={C.a_globocan} y={780} />
  </>
);

const c03: Bang = ({t, b, k}) => {
  const tLanh = k('lành tính');
  const tSom = k('phát hiện');
  const tLua = k('nhiều lựa');
  return (
    <>
      <The t={t} at={k('phần lớn')} x={140} y={240} w={760} h={440} nen="#f3faf2" vien="#bfe0c4">
        <IconThe w={300} h={160}>
          {[-90, -30, 30, 90].map((x, i) => (
            <circle key={i} cx={x} cy={-10} r={24} fill="#cfe8d2" stroke={XANH_LA} strokeWidth={5} />
          ))}
          {hien(t, tLanh, 0.4) > 0.5 && <DauTich x={0} y={60} r={34} />}
        </IconThe>
        <Chu text={C.a_phanLon} co={42} dam={700} mau={CHU_PHU} mt={24} />
        <Chu text={C.a_lanhTinh} co={60} mau={XANH_LA} mt={6} />
      </The>
      <Svg>
        <MuiTen t={t} at={tSom + 0.3} x1={1330} y1={400} x2={1330} y2={560} mau={CAM} />
      </Svg>
      <Nhan t={t} at={tSom} x={1330} y={340} text={C.a_phatHienSom} nen={NAVY} co={44} />
      <Nhan t={t} at={tLua} x={1330} y={640} text={C.a_nhieuLuaChon} nen={CAM} co={44} />
    </>
  );
};

const c04: Bang = ({t, k}) => {
  const muc = [
    {text: C.a_muc1, at: k('là gì')},
    {text: C.a_muc2, at: k('câu chuyện')},
    {text: C.a_muc3, at: k('nguy cơ')},
    {text: C.a_muc4, at: k('dấu hiệu')},
    {text: C.a_muc5, at: k('tự khám')},
    {text: C.a_muc6, at: k('tầm soát')},
    {text: C.a_muc7, at: k('khám sớm')},
  ];
  return (
    <>
      {muc.map((m, i) => {
        const hang = i < 4 ? 0 : 1;
        const cot = i < 4 ? i : i - 4;
        const x0 = hang === 0 ? 110 : 330;
        return (
          <The key={i} t={t} at={m.at} x={x0 + cot * 440} y={250 + hang * 250} w={400} h={190} nen={i === 6 ? '#fff3e6' : '#fffaf2'}>
            <Chu text={m.text} co={38} mau={i === 6 ? CAM : NAVY} />
          </The>
        );
      })}
    </>
  );
};

/* ---------------- Chương 1: sơ đồ vú nhìn nghiêng, cùng chỗ qua các cảnh ---------------- */
const VU = {x: 700, y: 560, s: 0.9};
const VuTaiCho = (p: Parameters<typeof VuNghieng>[0]) => (
  <g transform={`translate(${VU.x} ${VU.y})`}>
    <VuNghieng s={VU.s} {...p} />
  </g>
);

const c11: Bang = ({t, b, k}) => {
  const tThuy = k('tiểu thuỳ');
  const tOng = k('ống dẫn');
  return (
    <>
      <Svg>
        <VuTaiCho p={hien(t, b, 1.6)} thuy={hien(t, k('thuỳ'), 0.8)} ong={hien(t, tOng, 0.8)} mo={hien(t, b + 0.6, 1)} nhanThuy={hien(t, tThuy, 0.5) * an(t, tOng, 0.5)} sua={t > k('đưa sữa') ? (t - k('đưa sữa')) * 0.35 : -1} t={t} />
        <ChuSvg x={420} y={160} text={C.a_thanhNguc} co={30} mau={CHU_PHU} op={hien(t, b + 1, 0.5)} />
      </Svg>
      <Nhan t={t} at={tThuy} x={1380} y={300} text={C.a_tieuThuy} nen={NAVY} co={36} />
      <Nhan t={t} at={tOng} x={1380} y={420} text={C.a_ongDan} nen="#e07a5f" co={36} />
      <Nhan t={t} at={k('núm')} x={1380} y={540} text={C.a_numVu} nen="#b9786a" co={36} />
      <Nhan t={t} at={k('mô mỡ')} x={1380} y={660} text={C.a_moMo} nen="#c99a3d" co={36} />
    </>
  );
};

const c12: Bang = ({t, b, k}) => {
  const tHach = k('hạch');
  return (
    <>
      <Svg>
        <VuTaiCho hach={hien(t, k('hệ bạch'), 0.8)} t={t} />
        <g opacity={hien(t, k('hố nách'), 0.5)}>
          <circle cx={VU.x - 150} cy={VU.y - 360} r={90 + 4 * Math.sin(t * 2)} fill="none" stroke={CAM} strokeWidth={6} strokeDasharray="12 10" />
        </g>
      </Svg>
      <Nhan t={t} at={tHach} x={1380} y={360} text={C.a_bachHuyet} nen="#3d8b4f" co={36} />
      <Nhan t={t} at={k('hố nách')} x={1380} y={480} text={C.a_hoNach} nen={CAM} co={36} />
    </>
  );
};

const c13: Bang = ({t, b, k}) => {
  const tPt = k('phát triển');
  return (
    <>
      <Svg>
        <VuTaiCho u={hien(t, tPt, 2.6)} t={t} />
      </Svg>
      <The t={t} at={tPt} x={1110} y={300} w={640} h={160} nen="#ffffff" vien="#f3b4a8">
        <Chu text={C.a_khongKiemSoat} co={40} />
      </The>
      <Nhan t={t} at={k('khối u')} x={1430} y={560} text={C.a_khoiU} nen="#a8473d" co={40} />
    </>
  );
};

const c14: Bang = ({t, b, k}) => {
  const tOng = k('ống dẫn');
  const tThuy = k('tiểu thuỳ');
  return (
    <>
      <Svg>
        <VuTaiCho nhanOng={hien(t, tOng, 0.5) * an(t, tThuy, 0.5)} nhanThuy={hien(t, tThuy, 0.5)} t={t} />
      </Svg>
      <The t={t} at={tOng} x={1110} y={280} w={680} h={150} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.a_loaiOng} co={38} mau={CAM} />
      </The>
      <The t={t} at={tThuy} x={1110} y={480} w={680} h={150}>
        <Chu text={C.a_loaiThuy} co={38} />
      </The>
    </>
  );
};

const c15: Bang = ({t, b, k}) => {
  const t99 = k('99%');
  const tNam = k('0,5');
  return (
    <>
      <The t={t} at={t99} x={240} y={220} w={660} h={420} nen="#ffffff" vien="#f3b4a8" tam="tren">
        <IconThe w={300} h={170}>
          <Nguoi x={0} y={-80} s={1.25} mau="#e9a07a" />
        </IconThe>
        <div style={{fontSize: 96, fontWeight: 900, color: NAVY, lineHeight: 1, marginTop: 6}}>{C.a_so99}</div>
        <Chu text={C.a_phuNu} co={42} dam={700} mau={CHU_PHU} mt={8} />
      </The>
      <The t={t} at={tNam} x={1020} y={220} w={660} h={420} nen="#ffffff" vien="#c7dcee" tam="tren">
        <IconThe w={300} h={170}>
          <Nguoi x={0} y={-80} s={1.25} mau="#8fb3d9" />
        </IconThe>
        <div style={{fontSize: 96, fontWeight: 900, color: NAVY, lineHeight: 1, marginTop: 6}}>{C.a_so05}</div>
        <Chu text={C.a_namGioi} co={42} dam={700} mau={CHU_PHU} mt={8} />
      </The>
      <Nhan t={t} at={k('nam giới cũng')} x={960} y={730} text={C.a_namCungCo} nen={CAM} co={38} />
      <Nguon t={t} at={b + 0.5} text={C.a_nguonWho} y={830} />
    </>
  );
};

/* ---------------- Chương 8 ---------------- */
const c81: Bang = ({t, b, k}) => {
  const tGiam = k('giảm');
  return (
    <>
      <The t={t} at={b + 0.2} x={260} y={330} w={620} h={200} nen="#ffffff" vien="#c7dcee">
        <Chu text={C.a_phatHienDieuTri} co={46} />
      </The>
      <Svg>
        <MuiTen t={t} at={b + 0.8} x1={910} y1={430} x2={1060} y2={430} mau={CAM} />
        <g opacity={hien(t, tGiam, 0.5)} transform="translate(1340 440)">
          <path d="M -170 -90 L -60 -40 L 40 10 L 160 90" fill="none" stroke={XANH_LA} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="520 520" strokeDashoffset={520 * (1 - hien(t, tGiam, 1))} />
          <path d="M 120 90 L 160 90 L 160 50" fill="none" stroke={XANH_LA} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={hien(t, tGiam + 0.9, 0.3)} />
        </g>
      </Svg>
      <Nhan t={t} at={tGiam + 0.4} x={1340} y={640} text={C.a_giamTuVong} nen={XANH_LA} co={44} />
      <Nguon t={t} at={b + 0.5} text={C.a_nguonWho} y={800} />
    </>
  );
};

const c82: Bang = ({t, b, k}) => {
  const tLua = k('nhiều lựa');
  return (
    <>
      <Svg>
        <g transform="translate(560 560)">
          <VuNghieng s={0.72} u={0.28} uX={-60} uY={-40} t={t} />
        </g>
      </Svg>
      <TieuDe t={t} at={k('im lặng')} text={C.a_imLang} y={230} co={56} mau={CHU_PHU} />
      <The t={t} at={tLua} x={1020} y={380} w={720} h={170} nen="#f3faf2" vien="#bfe0c4">
        <Chu text={C.a_nhieuNhat} co={46} mau={XANH_LA} />
      </The>
      <Nhan t={t} at={k('bảo tồn')} x={1380} y={650} text={C.a_baoTon} nen={CAM} co={36} />
    </>
  );
};

const c83: Bang = ({t, b, k}) => {
  const viec = [
    {at: k('biết vú'), text: C.a_viec1, icon: <ThanTruoc s={0.26} />},
    {at: k('40'), text: C.a_viec2, icon: <MayNhuAnh s={0.28} />},
    {at: k('đi khám'), text: C.a_viec3, icon: <g transform="translate(0 -40)"><BacSi s={0.55} /></g>},
  ];
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.a_baViec} y={230} co={60} />
      {viec.map((v, i) => (
        <The key={i} t={t} at={v.at} x={150 + i * 560} y={330} w={500} h={460} tam="tren" nen={i === 2 ? '#fff3e6' : '#fffaf2'}>
          <IconThe w={260} h={210}>{v.icon}</IconThe>
          <Chu text={v.text} co={40} mau={i === 2 ? CAM : NAVY} mt={20} />
        </The>
      ))}
    </>
  );
};

const c84: Bang = ({t, b, k}) => {
  const tMang = k('mang');
  return (
    <>
      <Svg>
        <g transform="translate(520 520)">
          <CayGiaDinh sang={t > k('chị em') ? 2 : t > k('mẹ') ? 0 : -1} p={hien(t, b, 0.6)} />
        </g>
        <ChuSvg x={520} y={290} text={C.a_me} co={32} op={hien(t, k('mẹ'), 0.4)} />
        <ChuSvg x={690} y={450} text={C.a_chiEm} co={32} op={hien(t, k('chị em'), 0.4)} />
        <MuiTen t={t} at={tMang + 0.3} x1={800} y1={520} x2={1180} y2={520} cong={-60} mau={CAM} />
        <NhomNay t={t} at={tMang + 0.6} cx={1420} cy={520}>
          <g transform="translate(1420 470)">
            <BacSi s={1} />
          </g>
        </NhomNay>
      </Svg>
      <The t={t} at={tMang} x={980} y={180} w={860} h={130} nen="#ffffff" vien="#f3cf9c">
        <Chu text={C.a_mangChuyen} co={40} />
      </The>
      <Nhan t={t} at={k('kế hoạch')} x={1420} y={790} text={C.a_keHoach} nen={CAM} co={40} />
    </>
  );
};

const c85: Bang = ({t, b, e, k}) => (
  <>
    <Svg op={an(t, e - 2.6)}>
      <g transform="translate(960 310)">
        <RuyBangHong s={0.9} />
      </g>
    </Svg>
    <The t={t} at={b + 0.2} x={310} y={500} w={1300} h={140} an={e - 2.6}>
      <Chu text={C.a_loiKet} co={50} />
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
