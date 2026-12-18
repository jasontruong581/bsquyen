/* Bảng cảnh của khe B: Chương 2 "Lịch sử" (giấy cũ, trục năm 1982 · 1994 · 2005 ở trên) và Chương 4 "Lây truyền". */
import {CHU_B as C} from './chu-b';
import {BatDua, HuyChuong, LamKinh, Ly, Muong, OngNghiem, OngNoiSoi, RuaTay, ToLich, TraiTim} from './vat-hp';
import {HP, HPNho, DiaCau} from './vat-hp';
import {CAM, Chu, CHU_PHU, DO, DauTich, FONT, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, nay, type Bang} from './ve-chung';

/* ---------- trục năm của Chương 2 ---------- */
const NAM = [C.b_nam1982, C.b_nam1994, C.b_nam2005];
const XN = [560, 960, 1360];
/** Trục ba mốc năm ở trên; `sang` là chỉ số mốc đang nói (-1: chưa mốc nào), `tu` giây mốc đó sáng lên */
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

const c21: Bang = ({t, b, k}) => (
  <>
    <TrucNam t={t} sang={-1} tu={0} />
    <The t={t} at={b + 0.1} x={560} y={290} w={800} h={420} nen="#f6eedb" vien="#cdb68b" xoay={-2} tam="tren">
      <Chu text={C.b_niemTin} co={34} dam={700} mau={CHU_PHU} />
      <Chu text={C.b_loet} co={56} mt={20} />
      <div style={{display: 'flex', gap: 30, marginTop: 40}}>
        {[C.b_cangThang, C.b_loiSong].map((x, i) => (
          <div key={x} style={{opacity: hien(t, k(i ? 'lối sống' : 'căng thẳng'), 0.4), padding: '12px 30px', background: '#efe1c2', borderRadius: 16, fontSize: 42, fontWeight: 800, color: '#8a5a2b'}}>
            {x}
          </div>
        ))}
      </div>
    </The>
    <Svg>
      {/* đám mây căng thẳng */}
      <NhomNay t={t} at={k('căng thẳng')} cx={1520} cy={420}>
        <path d="M 1450 440 c -40 0 -40 -60 0 -60 c 10 -40 70 -40 80 0 c 40 -10 60 50 20 60 Z" fill="#c9c2b5" />
        <path d="M 1490 450 l -16 34 h 22 l -14 34" fill="none" stroke="#e3b35a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </NhomNay>
    </Svg>
  </>
);

const c22: Bang = ({t, b, k}) => {
  const tNam = k('1982');
  return (
    <>
      <TrucNam t={t} sang={0} tu={tNam} />
      <Svg>
        <NhomNay t={t} at={k('Robin')} cx={620} cy={520}>
          <Nguoi x={620} y={380} s={2} mau="#7a9cc6" />
        </NhomNay>
        <NhomNay t={t} at={k('Barry')} cx={1300} cy={520}>
          <Nguoi x={1300} y={380} s={2} mau="#b78a5e" />
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('Robin')} x={620} y={660} text={C.b_warren} nen={NAVY} co={42} />
      <Nhan t={t} at={k('Barry')} x={1300} y={660} text={C.b_marshall} nen={NAVY} co={42} />
      <Nhan t={t} at={k('người Úc')} x={960} y={760} text={C.b_uc} nen="#8a6f45" co={34} />
      <Nguon t={t} at={b + 1} text={C.b_nguonLs} y={850} />
    </>
  );
};

const c23: Bang = ({t, b, k}) => {
  const ts = [k('viêm dạ dày'), k('loét dạ dày'), k('loét tá tràng')];
  const ds = [C.b_viemDD, C.b_loetDD, C.b_loetTT];
  return (
    <>
      <TrucNam t={t} sang={0} tu={-99} />
      <Svg>
        <HP x={960} y={420} t={t} s={1.1} mood="gian" op={hien(t, k('vi khuẩn'), 0.4)} />
        {ts.map((x, i) => (
          <MuiTen key={i} t={t} at={x} x1={960} y1={500} x2={460 + i * 500} y2={620} cong={i === 1 ? 0 : (i - 1) * -40} mau="#8a6f45" w={6} />
        ))}
      </Svg>
      {ts.map((x, i) => (
        <The key={i} t={t} at={x + 0.3} x={300 + i * 500} y={640} w={320} h={110} nen="#f6eedb" vien="#cdb68b">
          <Chu text={ds[i]} co={38} />
        </The>
      ))}
      <Nhan t={t} at={k('hình cong')} x={960} y={300} text={C.b_cong} nen={XANH_LA} />
    </>
  );
};

const c24: Bang = ({t, k}) => {
  const tSoi = k('nội soi');
  const tNhiem = k('cố ý');
  return (
    <>
      <TrucNam t={t} sang={0} tu={-99} />
      <Svg>
        <NhomNay t={t} at={tSoi} cx={600} cy={500}>
          <g transform="translate(620 520)"><OngNoiSoi s={1.2} /></g>
        </NhomNay>
        {hien(t, k('chưa mang')) > 0 && <g opacity={hien(t, k('chưa mang'))}><DauTich x={720} y={360} r={38} /></g>}
        <NhomNay t={t} at={tNhiem} cx={1320} cy={500}>
          <g transform="translate(1320 520)"><OngNghiem s={1.3} t={t} /></g>
        </NhomNay>
        <MuiTen t={t} at={tNhiem - 0.3} x1={860} y1={520} x2={1180} y2={520} cong={-60} mau={CAM} />
      </Svg>
      <Nhan t={t} at={k('chưa mang')} x={620} y={760} text={C.b_chuaCo} nen={XANH_LA} co={34} />
      <Nhan t={t} at={tNhiem + 0.3} x={1320} y={760} text={C.b_tuNhiem} nen={CAM} co={34} />
    </>
  );
};

const c25: Bang = ({t, b, k}) => (
  <>
    <TrucNam t={t} sang={0} tu={-99} />
    <Svg>
      <NhomNay t={t} at={k('2')} cx={600} cy={500}>
        <g transform="translate(600 500)"><ToLich s={1.3} so={C.b_so2} nhan={C.b_tuan} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('sinh thiết')} cx={1300} cy={500}>
        <g transform="translate(1300 480)"><LamKinh s={1.6} /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('ốm nhẹ')} x={600} y={720} text={C.b_omNhe} nen="#8a6f45" co={36} />
    <Nhan t={t} at={k('viêm thật')} x={1300} y={640} text={C.b_sinhThiet} nen={DO} co={36} />
    <Nguon t={t} at={b + 0.6} text={C.b_nguonLs} y={850} />
  </>
);

const c26: Bang = ({t, b, k}) => {
  const tNam = k('1994');
  const tDau = k('xếp');
  return (
    <>
      <TrucNam t={t} sang={1} tu={tNam} />
      <The t={t} at={k('Cơ quan')} x={410} y={300} w={1100} h={120} nen="#f6eedb" vien="#cdb68b">
        <Chu text={C.b_iarc} co={38} />
      </The>
      <div style={{position: 'absolute', left: 310, top: 480, width: 1300, textAlign: 'center', opacity: hien(t, tDau, 0.3), transform: `rotate(-3deg) scale(${1.25 - 0.25 * hien(t, tDau, 0.35)})`}}>
        <div style={{display: 'inline-block', padding: '18px 40px', border: `7px solid ${DO}`, borderRadius: 18, color: DO, fontFamily: FONT, fontWeight: 900, fontSize: 54}}>{C.b_tacNhan}</div>
      </div>
      <Nguon t={t} at={b + 0.8} text={C.b_nguonNci} y={850} />
    </>
  );
};

const c27: Bang = ({t, k}) => {
  const tNam = k('2005');
  return (
    <>
      <TrucNam t={t} sang={2} tu={tNam} />
      <Svg>
        <NhomNay t={t} at={k('Nobel')} cx={620} cy={520}>
          <g transform="translate(620 560)"><HuyChuong s={1.3} t={t} /></g>
        </NhomNay>
      </Svg>
      <The t={t} at={k('Nobel') + 0.3} x={860} y={330} w={920} h={150} nen="#fff8e4" vien="#e9b949">
        <Chu text={C.b_nobel} co={46} />
      </The>
      <Nhan t={t} at={k('Warren')} x={1300} y={560} text={C.b_haiNguoi} nen={NAVY} co={40} />
    </>
  );
};

/* ---------------- Chương 4 ---------------- */
const c41: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b} cx={560} cy={500}>
        <Nguoi x={560} y={360} s={2.4} mau="#7a9cc6" />
      </NhomNay>
      <NhomNay t={t} at={b + 0.3} cx={1360} cy={500}>
        <Nguoi x={1360} y={360} s={2.4} mau="#e8a07a" />
      </NhomNay>
      <MuiTen t={t} at={k('người sang')} x1={680} y1={420} x2={1240} y2={420} cong={-90} mau={CAM} />
      {[0, 1, 2].map((i) => {
        const u = (t * 0.35 + i / 3) % 1;
        return <HPNho key={i} x={700 + 520 * u} y={420 - 90 * Math.sin(Math.PI * u) * 1.6} t={t} s={0.7} op={hien(t, k('người sang') + 0.6) * Math.sin(Math.PI * u)} seed={i} />;
      })}
    </Svg>
    <Nhan t={t} at={k('người sang')} x={960} y={640} text={C.b_nguoiSangNguoi} nen={NAVY} co={44} />
    <Nhan t={t} at={k('qua đường')} x={960} y={740} text={C.b_duongMieng} nen={CAM} co={44} />
  </>
);

const c42: Bang = ({t, k}) => {
  const ds = [C.b_nuocBot, C.b_chatNon, C.b_phan];
  const ts = [k('nước bọt'), k('chất nôn'), k('phân')];
  return (
    <>
      {ds.map((d, i) => (
        <The key={d} t={t} at={ts[i]} x={360 + i * 420} y={220} w={360} h={110} nen="#fff4ec" vien="#efc8b0">
          <Chu text={d} co={42} mau="#a04a2b" />
        </The>
      ))}
      <Svg>
        <NhomNay t={t} at={k('muỗng')} cx={620} cy={560}>
          <g transform="translate(560 580)"><Muong s={1} /></g>
          <g transform="translate(680 600)"><BatDua s={0.8} t={t} khoi={0} /></g>
        </NhomNay>
        <NhomNay t={t} at={k('thức ăn')} cx={1300} cy={560}>
          <g transform="translate(1300 580)"><Ly s={1.1} mau="#d9e4c6" /></g>
          <HPNho x={1300} y={620} t={t} s={0.6} />
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('muỗng') + 0.2} x={620} y={790} text={C.b_dungChung} nen={NAVY} co={36} />
      <Nhan t={t} at={k('thức ăn') + 0.2} x={1300} y={790} text={C.b_khongSach} nen={NAVY} co={32} />
    </>
  );
};

const c43: Bang = ({t, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={k('rửa tay')} cx={600} cy={480}>
        <g transform="translate(660 500)"><RuaTay s={1.5} t={t} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('ăn chín')} cx={1320} cy={480}>
        <g transform="translate(1300 520)"><BatDua s={1.4} t={t} /></g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('rửa tay') + 0.2} x={220} y={690} w={800} h={110} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.b_ruaTay} co={32} mau={XANH_LA} />
    </The>
    <The t={t} at={k('ăn chín') + 0.2} x={1040} y={690} w={560} h={110} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.b_anChin} co={42} mau={XANH_LA} />
    </The>
  </>
);

const c44: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.2} cx={600} cy={480}>
        <g transform="translate(600 470)"><TraiTim s={2} t={t} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('Hơn một nửa')} cx={1360} cy={430}>
        <g transform="translate(1360 430)"><DiaCau t={t} r={150} phu={0.55} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('từ khi')} cx={1360} cy={680}>
        <Nguoi x={1300} y={620} s={1.1} mau="#f3b07a" />
        <Nguoi x={1420} y={650} s={1.1} nho mau="#8fc59a" />
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.5} x={300} y={650} w={600} h={130} nen="#fff3f0" vien="#f0b8ac">
      <Chu text={C.b_khongLoi} co={48} mau="#b4443a" />
    </The>
    <Nhan t={t} at={k('từ khi')} x={1360} y={830} text={C.b_tuBe} nen={NAVY} co={34} />
  </>
);

export const BANG_B2: Record<string, Bang> = {'c2-1': c21, 'c2-2': c22, 'c2-3': c23, 'c2-4': c24, 'c2-5': c25, 'c2-6': c26, 'c2-7': c27};
export const BANG_B4: Record<string, Bang> = {'c4-1': c41, 'c4-2': c42, 'c4-3': c43, 'c4-4': c44};
