/* Bảng cảnh của khe A: Chương 0 "Mở đầu", Chương 1 "HP là gì", Chương 8 "Kết" (màn kết). Mốc theo lời bằng k('cụm'). */
import {ManKetNgang} from '../../src/dai';
import {CHU_A as C} from './chu-a';
import {DaDay, DenTinHieu, DiaCau, HP, HPNho, LatCat, OngNoiSoi, TuiHoiTho, VienThuoc} from './vat-hp';
import {CAM, Chu, CHU_PHU, DauTich, KEM, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, an, hien, type Bang} from './ve-chung';

/* ---------------- Chương 0 ---------------- */
const c01: Bang = ({t, b, k}) => {
  const phu = 0.55 * hien(t, k('hơn một nửa'), 1.4);
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b} cx={620} cy={500}>
          <g transform="translate(620 500)">
            <DiaCau t={t} r={270} phu={phu} />
          </g>
        </NhomNay>
        {Array.from({length: 9}, (_, i) => {
          const a = (i / 9) * Math.PI * 2 + t * 0.15;
          return <HPNho key={i} x={620 + 330 * Math.cos(a)} y={500 + 330 * Math.sin(a)} t={t} s={0.9} goc={(a * 180) / Math.PI + 90} seed={i} op={hien(t, k('vi khuẩn') + i * 0.08)} />;
        })}
      </Svg>
      <The t={t} at={k('hơn một nửa') + 0.2} x={1000} y={300} w={840} h={170}>
        <Chu text={C.a_honNua} co={50} />
      </The>
      <The t={t} at={k('Phần lớn')} x={1110} y={540} w={620} h={150} nen="#fff3e6">
        <Chu text={C.a_khongBiet} co={46} mau={CAM} />
      </The>
    </>
  );
};

const c02: Bang = ({t, b, k}) => {
  const ax = hien(t, k('axit'), 1.2);
  const g = (t - b) * 0.8;
  return (
    <>
      <Svg>
        <g transform="translate(860 540)">
          <DaDay t={t} s={1.2} axit={0.35 + 0.4 * ax} />
        </g>
        <HP x={800 + 30 * Math.sin(g)} y={600 + 14 * Math.cos(g * 1.3)} t={t} s={0.55} goc={-10} mood={ax > 0.5 ? 'vui' : 'gian'} op={hien(t, b + 0.4)} />
      </Svg>
      <Nhan t={t} at={k('axit') + 0.3} x={1380} y={380} text={C.a_axit} nen="#9aa84a" />
    </>
  );
};

const c03: Bang = ({t, b, k}) => {
  const kq = k('kết quả');
  return (
    <>
      <Svg>
        <HP x={640} y={470} t={t} s={2.1} goc={-8} mood="vui" op={hien(t, b, 0.5)} />
      </Svg>
      <Nhan t={t} at={k('Helicobacter')} x={640} y={720} text={C.a_tenDai} nen={NAVY} co={44} />
      <Nhan t={t} at={k('HP')} x={640} y={810} text={C.a_tenNgan} nen={CAM} co={50} />
      <The t={t} at={kq} x={1150} y={260} w={560} h={420} xoay={3} tam="tren">
        <Chu text={C.a_ketQua} co={36} mau={CHU_PHU} dam={700} />
        <div style={{width: '86%', height: 4, background: '#e7d6b8', margin: '22px 0'}} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: `${70 - i * 12}%`, height: 14, borderRadius: 7, background: '#eadfcb', margin: '10px 0'}} />
        ))}
        <div style={{marginTop: 26, padding: '10px 30px', border: `5px solid ${CAM}`, borderRadius: 14, color: CAM, fontWeight: 900, fontSize: 52, transform: `rotate(-6deg) scale(${0.8 + 0.2 * hien(t, k('dương tính'), 0.3)})`, opacity: hien(t, k('dương tính'), 0.3)}}>{C.a_duongTinh}</div>
      </The>
    </>
  );
};

const c04: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.a_khongNghia} y={430} co={74} />
    <The t={t} at={k('hiểu đúng')} x={460} y={560} w={1000} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.a_hieuDung} co={42} mau={XANH_LA} />
    </The>
  </>
);

/* ---------------- Chương 1 ---------------- */
const Y0 = 600; // mép trên lớp nhầy
const c11: Bang = ({t, b, k}) => {
  const x = 700 + 120 * Math.sin((t - b) * 0.5);
  return (
    <>
      <Svg>
        <LatCat t={t} y0={Y0} />
        <HP x={x} y={Y0 + 30} t={t} s={0.8} goc={4} mood="vui" />
      </Svg>
      <Nhan t={t} at={k('xoắn')} x={x + 40} y={Y0 - 120} text={C.a_xoan} nen={XANH_LA} />
      <Nhan t={t} at={k('lớp nhầy')} x={1500} y={Y0 + 40} text={C.a_lopNhay} nen="#5a8db5" />
      <Nhan t={t} at={k('mặt trong')} x={1500} y={Y0 + 180} text={C.a_teBao} nen="#c9675a" />
    </>
  );
};

const c12: Bang = ({t, k}) => {
  const tTrung = k('trung hoà');
  const tChui = k('chui');
  const tBam = k('bám');
  const yHp = Y0 - 140 + 190 * hien(t, tChui, 1.4) + 70 * hien(t, tBam, 1);
  const xHp = 900 + 60 * Math.sin(t * 0.6);
  const may = hien(t, tTrung, 0.8);
  return (
    <>
      <Svg>
        <LatCat t={t} y0={Y0} />
        {may > 0 && (
          <g opacity={may}>
            <circle cx={xHp + 20} cy={yHp} r={150 * may} fill="#cfdaf9" opacity={0.55} />
            <circle cx={xHp + 20} cy={yHp} r={150 * may} fill="none" stroke="#7E9CF0" strokeWidth={6} strokeDasharray="12 14" />
          </g>
        )}
        <HP x={xHp} y={yHp} t={t} s={0.75} goc={hien(t, tChui, 1) * 25} mood="vui" />
      </Svg>
      <Nhan t={t} at={tTrung + 0.2} x={480} y={250} text={C.a_trungHoa} nen="#5a74c9" an={tChui} />
      <Nhan t={t} at={tChui + 0.2} x={480} y={250} text={C.a_chuiVao} nen="#5a8db5" an={tBam} />
      <Nhan t={t} at={tBam + 0.2} x={480} y={250} text={C.a_bamVao} nen="#c9675a" />
    </>
  );
};

const c13: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b} cx={560} cy={520}>
        <g transform="translate(560 520)">
          <DiaCau t={t} r={230} phu={0.55 * hien(t, k('hơn một nửa'), 1.2)} />
        </g>
      </NhomNay>
      <NhomNay t={t} at={k('lần đầu') - 0.3} cx={1400} cy={600}>
        <Nguoi x={1300} y={440} s={1.9} mau="#f3b07a" />
        <Nguoi x={1510} y={520} s={1.9} nho mau="#8fc59a" />
        <HPNho x={1560} y={440} t={t} s={1.1} />
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.2} x={940} y={190} w={880} h={150}>
      <Chu text={C.a_phoBien} co={42} />
    </The>
    <Nhan t={t} at={k('lần đầu')} x={1410} y={820} text={C.a_tuNho} nen={CAM} />
  </>
);

const c14: Bang = ({t, b, k}) => (
  <>
    <Svg>
      {Array.from({length: 12}, (_, i) => (
        <HPNho key={i} x={300 + i * 120} y={220 + 18 * Math.sin(t * 1.2 + i)} t={t} s={0.9} seed={i} op={hien(t, b + 0.1 + i * 0.07)} />
      ))}
    </Svg>
    <Nhan t={t} at={b + 0.2} x={960} y={330} text={C.a_vnViet} nen={NAVY} co={40} />
    <The t={t} at={k('tỷ lệ')} x={460} y={390} w={1000} h={320}>
      <div style={{fontSize: 150, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.a_vnSo}</div>
      <Chu text={C.a_vnNhan} co={46} mt={14} />
      <Chu text={C.a_vnGhiChu} co={32} dam={600} mau={CHU_PHU} mt={10} />
    </The>
    <Nguon t={t} at={k('tỷ lệ') + 0.4} text={C.a_vnNguon} y={740} />
  </>
);

const c15: Bang = ({t, b, k}) => {
  const tTC = k('triệu chứng');
  const tUT = k('không bị');
  return (
    <>
      <Svg>
        {Array.from({length: 10}, (_, i) => (
          <NhomNay key={i} t={t} at={b + 0.1 + i * 0.06} cx={360 + i * 135} cy={330}>
            <Nguoi x={360 + i * 135} y={260} s={0.95} mau={['#8fb3d9', '#f3b07a', '#8fc59a', '#c9a3d9', '#e8c07a'][i % 5]} />
          </NhomNay>
        ))}
      </Svg>
      <TieuDe t={t} at={b + 0.4} text={C.a_phanLon} y={540} co={52} />
      <The t={t} at={tTC} x={330} y={600} w={560} h={130} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.a_khongTrieuChung} co={42} mau={XANH_LA} />
      </The>
      <The t={t} at={tUT} x={960} y={600} w={660} h={130} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.a_khongUngThu} co={40} mau={XANH_LA} />
      </The>
      <Svg>
        {hien(t, tTC) > 0 && <g opacity={hien(t, tTC)}><DauTich x={330} y={600} r={34} /></g>}
        {hien(t, tUT) > 0 && <g opacity={hien(t, tUT)}><DauTich x={960} y={600} r={34} /></g>}
      </Svg>
    </>
  );
};

/* ---------------- Chương 8 ---------------- */
const c81: Bang = ({t, b, k}) => {
  const tNay = k('Ngày nay');
  const lui = hien(t, tNay, 0.8);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 230, width: 560, height: 430, opacity: 1 - 0.55 * lui, filter: `grayscale(${lui})`}}>
        <The t={t} at={b} x={0} y={0} w={560} h={430} nen="#f3ead8" vien="#d8c49e" xoay={-3}>
          <Chu text={C.a_truoc} co={52} />
          <Chu text={C.a_cangThang} co={38} dam={700} mau={CHU_PHU} mt={30} />
        </The>
      </div>
      <Svg>
        <MuiTen t={t} at={tNay - 0.2} x1={730} y1={440} x2={860} y2={440} />
      </Svg>
      <Nhan t={t} at={tNay} x={1300} y={230} text={C.a_ngayNay} nen={NAVY} co={46} />
      <Svg>
        <NhomNay t={t} at={k('test')} cx={1000} cy={520}>
          <g transform="translate(1000 520)"><TuiHoiTho s={0.9} /></g>
        </NhomNay>
        <NhomNay t={t} at={k('thuốc')} cx={1300} cy={520}>
          <g transform="translate(1300 520)"><VienThuoc s={1.4} /></g>
        </NhomNay>
        <NhomNay t={t} at={k('nội soi')} cx={1610} cy={520}>
          <g transform="translate(1640 560)"><OngNoiSoi s={0.9} /></g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('test') + 0.2} x={1000} y={720} text={C.a_testHoiTho} co={30} />
      <Nhan t={t} at={k('thuốc') + 0.2} x={1300} y={720} text={C.a_thuoc} co={30} />
      <Nhan t={t} at={k('nội soi') + 0.2} x={1610} y={720} text={C.a_noiSoi} co={30} />
    </>
  );
};

const c82: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.a_ungThuDaDay} y={250} co={62} />
    <The t={t} at={k('thứ năm')} x={460} y={320} w={1000} h={360} nen="#ffffff" vien="#c7dcee">
      <div style={{fontSize: 130, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.a_thuNam}</div>
      <Chu text={C.a_thuNamNhan} co={42} dam={700} mau={CHU_PHU} mt={20} />
    </The>
    <Nguon t={t} at={k('thứ năm') + 0.4} text={C.a_globocan} y={720} />
  </>
);

const c83: Bang = ({t, k}) => (
  <>
    <Svg>
      <g transform={`translate(960 330)`}>
        <HP x={0} y={0} t={t} s={1.2} mood="lo" op={hien(t, k('HP'), 0.4) * (1 - 0.5 * hien(t, k('điều trị'), 0.8))} />
      </g>
    </Svg>
    <The t={t} at={k('xét nghiệm')} x={360} y={520} w={540} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.a_xetNghiemDuoc} co={46} mau={XANH_LA} />
    </The>
    <The t={t} at={k('điều trị')} x={1020} y={520} w={540} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.a_dieuTriDuoc} co={46} mau={XANH_LA} />
    </The>
    <Nhan t={t} at={k('hỏi bác sĩ')} x={960} y={760} text={C.a_hoiBacSi} nen={CAM} co={44} />
  </>
);

const c84: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.2} cx={560} cy={500}>
        <g transform="translate(560 520)"><DenTinHieu s={1.3} t={t} /></g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('bản án')} x={900} y={280} w={760} h={150} nen="#f3ead8" vien="#d8c49e">
      <div style={{fontSize: 48, fontWeight: 800, color: CHU_PHU, textDecoration: 'line-through', textDecorationColor: CAM, textDecorationThickness: 6}}>{C.a_khongBanAn}</div>
    </The>
    <The t={t} at={k('tín hiệu')} x={900} y={480} w={760} h={170} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.a_tinHieu} co={58} mau={XANH_LA} />
    </The>
  </>
);

const c85: Bang = ({t, b, e, k}) => (
  <>
    <TieuDe t={t} at={b} text={C.a_loiKet} y={380} co={66} an={e - 2.6} />
    <The t={t} at={k('Follow')} x={560} y={520} w={800} h={130} nen="#fff3e6" an={e - 2.6}>
      <Chu text={C.a_moi} co={40} mau={CAM} />
    </The>
    <ManKetNgang t={t} at={e - 2.45} loiKet={C.a_loiKet} moi={C.a_moi} />
  </>
);

export const BANG_A0: Record<string, Bang> = {'c0-1': c01, 'c0-2': c02, 'c0-3': c03, 'c0-4': c04};
export const BANG_A1: Record<string, Bang> = {'c1-1': c11, 'c1-2': c12, 'c1-3': c13, 'c1-4': c14, 'c1-5': c15};
export const BANG_A8: Record<string, Bang> = {'c8-1': c81, 'c8-2': c82, 'c8-3': c83, 'c8-4': c84, 'c8-5': c85};
export {KEM};
