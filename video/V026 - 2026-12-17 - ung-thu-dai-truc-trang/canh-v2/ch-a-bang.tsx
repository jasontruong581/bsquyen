/* Bảng cảnh của khe A: Chương 0 "Mở đầu", Chương 1 "Đại trực tràng và polyp", Chương 8 "Kết" (màn kết). Mốc theo lời bằng k('cụm').
   Không nhân vật vui quanh chữ "ung thư"; polyp và ruột vẽ đơn giản, không đáng sợ. */
import {ManKetNgang} from '../../src/dai';
import {CHU_A as C} from './chu-a';
import {DiaCau, DongHoCat, LoMau, OngNoiSoi, Polyp, RuotGia, ThanhRuot} from './vat-dtt';
import {CAM, Chu, CHU_PHU, DauTich, DO, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

/** Ruột già toàn cảnh đặt ở (x, y), thu `s` */
const Ruot = ({x, y, s, ...p}: {x: number; y: number; s: number} & Parameters<typeof RuotGia>[0]) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <RuotGia {...p} />
  </g>
);

/* ---------------- Chương 0 ---------------- */
const c01: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <Ruot x={600} y={470} s={0.78} t={t} veP={hien(t, b, 2.2)} polyp={[{u: 0.45, p: hien(t, b + 1.6, 0.8)}]} />
    </Svg>
    <The t={t} at={k('chặn')} x={1080} y={330} w={720} h={260}>
      <Chu text={C.a_chanTruoc} co={50} />
    </The>
  </>
);

const c02: Bang = ({t, b, e, k}) => {
  const lon = 0.35 + 0.65 * hien(t, k('lớn chậm'), Math.max(1, e - k('lớn chậm') - 0.5));
  return (
    <>
      <Svg>
        <ThanhRuot t={t} y0={660} polyp={[{x: 960, p: hien(t, k('khối'), 0.8) * lon}]} />
      </Svg>
      <Nhan t={t} at={k('polyp')} x={960} y={300} text={C.a_polyp} nen={CAM} co={52} />
      <Svg>
        <NhomNay t={t} at={k('nhiều năm')} cx={400} cy={380}>
          <g transform="translate(400 380)"><DongHoCat s={1} t={t} /></g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('nhiều năm') + 0.1} x={400} y={540} text={C.a_nhieuNam} nen={NAVY} co={34} />
      <Nhan t={t} at={k('triệu chứng')} x={1490} y={380} text={C.a_khongTrieuChung} nen={XANH_LA} co={36} />
    </>
  );
};

const c03: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.a_ten} y={260} co={78} />
    <The t={t} at={k('Việt Nam')} x={460} y={360} w={1000} h={330} nen="#ffffff" vien="#c7dcee">
      <div style={{fontSize: 130, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.a_vnTop}</div>
      <Chu text={C.a_vnNhan} co={42} dam={700} mau={CHU_PHU} mt={20} />
    </The>
    <Nguon t={t} at={k('Việt Nam') + 0.4} text={C.a_globocan} y={730} />
  </>
);

const c04: Bang = ({t, b, k}) => {
  const muc = [
    {text: C.a_muc1, at: k('polyp là')},
    {text: C.a_muc2, at: k('ai nên')},
    {text: C.a_muc3, at: k('bằng cách')},
    {text: C.a_muc4, at: k('khi nào')},
  ];
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.a_khongSo} y={290} co={68} />
      {muc.map((m, i) => (
        <The key={i} t={t} at={m.at} x={220 + (i % 2) * 760} y={400 + Math.floor(i / 2) * 170} w={720} h={130} nen={i === 3 ? '#fff3e6' : '#fffaf2'}>
          <Chu text={m.text} co={44} mau={i === 3 ? CAM : NAVY} />
        </The>
      ))}
    </>
  );
};

/* ---------------- Chương 1 ---------------- */
const c11: Bang = ({t, b, k}) => {
  const tTe = k('tế bào');
  return (
    <>
      <Svg>
        <Ruot
          x={720}
          y={450}
          s={0.82}
          t={t}
          veP={hien(t, b, 1.4)}
          nhan={[
            {u: 0.33, text: C.a_daiTrang, dy: -110, op: hien(t, k('Đại tràng'))},
            {u: 0.97, text: C.a_trucTrang, dx: 250, op: hien(t, k('trực tràng'))},
          ]}
        />
      </Svg>
      <Nhan t={t} at={k('ruột già')} x={720} y={460} text={C.a_ruotGia} nen={CAM} co={48} />
      <The t={t} at={tTe} x={1240} y={330} w={560} h={260}>
        <Chu text={C.a_teBaoAcTinh} co={42} />
      </The>
    </>
  );
};

const c12: Bang = ({t, b, k}) => {
  const t30 = k('30%');
  const lui = hien(t, t30 - 0.2, 0.6);
  return (
    <>
      <Svg op={1 - 0.6 * lui}>
        <ThanhRuot t={t} y0={800} polyp={[{x: 520, p: hien(t, b + 0.3), s: 0.7}, {x: 960, p: hien(t, b + 0.7), s: 1}, {x: 1420, p: hien(t, b + 1.1), s: 0.6}]} />
      </Svg>
      <Nhan t={t} at={k('khối')} x={960} y={300} text={C.a_khoiTangSinh} nen={CAM} co={44} an={t30 - 0.2} />
      <The t={t} at={t30} x={510} y={190} w={900} h={320}>
        <div style={{fontSize: 140, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.a_so30}</div>
        <Chu text={C.a_so30Nhan} co={44} mt={14} />
      </The>
      <Nguon t={t} at={t30 + 0.4} text={C.a_nguonCC} y={530} />
    </>
  );
};

const c13: Bang = ({t, b, k}) => {
  const tLT = k('lành tính');
  const tUT = k('u tuyến');
  const tTien = k('tiến triển');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tLT - 0.2} cx={560} cy={500}>
          <circle cx={560} cy={470} r={170} fill="#eef6ea" stroke="#bcd9b4" strokeWidth={6} />
          <Polyp x={560} y={560} s={3.2} kieu="thuong" />
        </NhomNay>
        <NhomNay t={t} at={tUT - 0.2} cx={1360} cy={500}>
          <circle cx={1360} cy={470} r={170} fill="#fff3e6" stroke="#f1c9a0" strokeWidth={6} />
          <Polyp x={1360} y={560} s={3.4} kieu="tuyen" />
        </NhomNay>
        {hien(t, tLT) > 0 && <g opacity={hien(t, tLT)}><DauTich x={690} y={330} r={36} /></g>}
      </Svg>
      <Nhan t={t} at={tLT} x={560} y={740} text={C.a_lanhTinh} nen={XANH_LA} co={40} />
      <Nhan t={t} at={tUT} x={1360} y={740} text={C.a_uTuyen} nen={CAM} co={40} />
      <Nhan t={t} at={tTien} x={1360} y={830} text={C.a_coTheTien} nen={DO} co={32} />
      <TieuDe t={t} at={b} text={C.a_polyp} y={240} co={60} />
    </>
  );
};

const c14: Bang = ({t, b, k}) => {
  const tHN = k('hầu như');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={620} cy={480}>
          <circle cx={620} cy={460} r={150} fill="#fff3e6" stroke="#f1c9a0" strokeWidth={6} />
          <Polyp x={620} y={540} s={2.9} kieu="tuyen" />
        </NhomNay>
        <MuiTen t={t} at={tHN} x1={810} y1={460} x2={1100} y2={460} mau={CAM} />
        <NhomNay t={t} at={tHN + 0.5} cx={1300} cy={480}>
          <circle cx={1300} cy={460} r={150} fill="#f8e3df" stroke="#e7b3aa" strokeWidth={6} />
          <Polyp x={1300} y={540} s={2.9} kieu="ac" />
        </NhomNay>
      </Svg>
      <Nhan t={t} at={b + 0.2} x={620} y={680} text={C.a_polyp} nen={CAM} co={40} />
      <Nhan t={t} at={tHN + 0.5} x={1300} y={680} text={C.a_ungThu} nen={DO} co={40} />
      <The t={t} at={tHN} x={460} y={170} w={1000} h={130}>
        <Chu text={C.a_tuPolyp} co={48} />
      </The>
      <Nguon t={t} at={b + 0.6} text={C.a_nguonCdc} y={780} />
    </>
  );
};

const c15: Bang = ({t, b, k}) => {
  const tQG = k('quý giá');
  const X = [380, 760, 1140, 1520];
  return (
    <>
      <Svg>
        <path d="M 300 560 H 1620" stroke="#d8c49e" strokeWidth={10} strokeLinecap="round" strokeDasharray="2 22" />
        {[0.35, 0.7, 1].map((p, i) => (
          <NhomNay key={i} t={t} at={b + 0.2 + i * 0.5} cx={X[i]} cy={520}>
            <Polyp x={X[i]} y={560} s={2.4} p={p} kieu={i === 2 ? 'tuyen' : 'thuong'} />
          </NhomNay>
        ))}
        <g opacity={0.45 * hien(t, b + 1.8)}>
          <Polyp x={X[3]} y={560} s={2.4} kieu="ac" />
        </g>
        <NhomNay t={t} at={k('nhiều năm')} cx={960} cy={330}>
          <g transform="translate(960 300) scale(0.7)"><DongHoCat t={t} /></g>
        </NhomNay>
        {hien(t, tQG) > 0 && <rect x={300} y={630} width={1040 * hien(t, tQG, 0.8)} height={24} rx={12} fill={XANH_LA} opacity={0.85} />}
      </Svg>
      <The t={t} at={tQG} x={420} y={690} w={840} h={110} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.a_quyGia} co={40} mau={XANH_LA} />
      </The>
      <Nhan t={t} at={k('tìm ra')} x={1460} y={700} text={C.a_timRa} nen={NAVY} co={36} />
      <Nhan t={t} at={k('cắt bỏ')} x={1460} y={790} text={C.a_catBo} nen={XANH_LA} co={36} />
    </>
  );
};

/* ---------------- Chương 8 ---------------- */
const c81: Bang = ({t, b, k}) => {
  const tNay = k('Ngày nay');
  const lui = hien(t, tNay, 0.8);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 250, width: 560, height: 400, opacity: 1 - 0.55 * lui, filter: `grayscale(${lui})`}}>
        <The t={t} at={b} x={0} y={0} w={560} h={400} nen="#f3ead8" vien="#d8c49e" xoay={-3}>
          <Chu text={C.a_truoc} co={52} />
          <Chu text={C.a_chuaCoOng} co={40} dam={700} mau={CHU_PHU} mt={30} />
        </The>
      </div>
      <Svg>
        <MuiTen t={t} at={tNay - 0.2} x1={730} y1={450} x2={860} y2={450} />
        <NhomNay t={t} at={k('xét nghiệm phân')} cx={1040} cy={500}>
          <g transform="translate(1040 500)"><LoMau s={1.1} /></g>
        </NhomNay>
        <NhomNay t={t} at={k('nội soi')} cx={1560} cy={500}>
          <g transform="translate(1570 540)"><OngNoiSoi s={0.95} /></g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tNay} x={1300} y={240} text={C.a_ngayNay} nen={NAVY} co={46} />
      <Nhan t={t} at={k('xét nghiệm phân') + 0.2} x={1040} y={720} text={C.a_xnPhan} co={30} />
      <Nhan t={t} at={k('nội soi') + 0.2} x={1580} y={790} text={C.a_noiSoiCat} co={30} />
    </>
  );
};

const c82: Bang = ({t, b, k}) => {
  const tVN = k('Việt Nam');
  const lui = hien(t, tVN - 0.2, 0.6);
  return (
    <>
      <Svg op={1 - lui}>
        <NhomNay t={t} at={b} cx={520} cy={490}>
          <g transform="translate(520 490)"><DiaCau t={t} r={230} /></g>
        </NhomNay>
      </Svg>
      <The t={t} at={k('thứ ba')} x={860} y={300} w={900} h={300} nen="#ffffff" vien="#c7dcee" an={tVN - 0.2}>
        <div style={{fontSize: 120, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.a_thuBa}</div>
        <Chu text={C.a_thuBaNhan} co={42} dam={700} mau={CHU_PHU} mt={18} />
      </The>
      <Nhan t={t} at={tVN} x={960} y={250} text={C.a_vn} nen={NAVY} co={44} />
      <The t={t} at={k('22.000')} x={300} y={330} w={640} h={300} nen="#ffffff" vien="#c7dcee">
        <div style={{fontSize: 80, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.a_caMoi}</div>
        <Chu text={C.a_caMoiNhan} co={44} dam={700} mau={CHU_PHU} mt={18} />
      </The>
      <The t={t} at={k('11.000')} x={980} y={330} w={640} h={300} nen="#f6efe9" vien="#d8c4b4">
        <div style={{fontSize: 80, fontWeight: 900, color: '#6b4a3a', lineHeight: 1}}>{C.a_nguoiMat}</div>
        <Chu text={C.a_nguoiMatNhan} co={44} dam={700} mau={CHU_PHU} mt={18} />
      </The>
      <Nguon t={t} at={k('thứ ba') + 0.4} text={C.a_globocan} y={700} />
    </>
  );
};

const c83: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.a_chanXa} y={290} co={64} />
    <The t={t} at={k('45')} x={300} y={400} w={620} h={150} nen="#ffffff" vien="#c7dcee">
      <Chu text={C.a_tu45} co={52} />
    </The>
    <The t={t} at={k('người thân')} x={1000} y={400} w={620} h={150} nen="#ffffff" vien="#c7dcee">
      <Chu text={C.a_nguoiThan} co={40} />
    </The>
    <Nhan t={t} at={k('hỏi bác sĩ')} x={960} y={680} text={C.a_hoiBacSi} nen={XANH_LA} co={46} />
  </>
);

const c84: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={520} cy={500}>
        <g transform="translate(420 500)"><LoMau s={0.9} /></g>
        <g transform="translate(680 540) scale(0.75)"><OngNoiSoi /></g>
      </NhomNay>
      <MuiTen t={t} at={k('thay đổi') - 0.3} x1={860} y1={480} x2={1000} y2={480} mau={XANH_LA} />
      <NhomNay t={t} at={k('thay đổi')} cx={1320} cy={480}>
        <Nguoi x={1220} y={380} s={1.6} mau="#f3b07a" />
        <Nguoi x={1420} y={380} s={1.6} mau="#8fc59a" />
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.2} x={360} y={170} w={1200} h={120}>
      <Chu text={C.a_motLan} co={50} />
    </The>
    <Nhan t={t} at={k('thay đổi') + 0.2} x={1320} y={720} text={C.a_thayDoi} nen={XANH_LA} co={32} />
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
