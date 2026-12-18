/* Bảng cảnh của khe C: Chương 3 "Ai có nguy cơ cao hơn" và Chương 7 "Khi nào cần đi khám hoặc cấp cứu".
   Vùng NGHIÊM (cả Chương 7): không nhân vật vui, không SFX, nhịp hiện chậm. */
import {CHU_C as C} from './chu-c';
import {BacSi, ChuY, DiaRau, DienThoai, GheSofa, LyBia, ThuocLa, ThuocTuoi, VongBung, XeHoi, XucXich} from './vat-dtt';
import {CAM, Chu, DauTich, DO, FONT, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

/* ---------------- Chương 3 ---------------- */
const c31: Bang = ({t, b, k}) => {
  const t45 = k('45');
  const t93 = k('93%');
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_tuoiLon} y={250} co={64} />
      <Svg>
        <defs>
          <linearGradient id="tuoi-tang" x1="0" x2="1">
            <stop offset="0%" stopColor="#f6e3c4" />
            <stop offset="100%" stopColor="#e07a4f" />
          </linearGradient>
        </defs>
        <ThuocTuoi y={420} dai={[{tu: 0, den: 90, mau: 'url(#tuoi-tang)', op: hien(t, k('tăng dần'), 1.6)}]} vach={[{tuoi: 45, text: C.c_tuoi45, op: hien(t, t45)}]} />
      </Svg>
      <The t={t} at={t93} x={500} y={600} w={920} h={230}>
        <div style={{fontSize: 100, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.c_so93}</div>
        <Chu text={C.c_so93Nhan} co={36} mt={12} />
      </The>
      <Nguon t={t} at={t93 + 0.4} text={C.c_nguonCdc} y={850} />
    </>
  );
};

const c32: Bang = ({t, b, k}) => {
  const tCM = k('cha mẹ');
  const tGD = k('gấp đôi');
  const nguoi = [
    {x: 520, y: 400, s: 2.1, mau: '#8fb3d9'},
    {x: 760, y: 400, s: 2.1, mau: '#c9a3d9'},
    {x: 1000, y: 430, s: 1.8, mau: '#f3b07a'},
    {x: 1200, y: 460, s: 1.5, mau: '#8fc59a'},
  ];
  return (
    <>
      <Svg>
        {nguoi.map((n, i) => (
          <NhomNay key={i} t={t} at={b + 0.1 + i * 0.15} cx={n.x} cy={n.y + 120}>
            <Nguoi x={n.x} y={n.y} s={n.s} mau={n.mau} />
          </NhomNay>
        ))}
        {hien(t, tCM) > 0 && <circle cx={520} cy={520} r={150} fill="none" stroke={CAM} strokeWidth={8} strokeDasharray="14 12" opacity={hien(t, tCM)} />}
      </Svg>
      <Nhan t={t} at={tCM} x={860} y={290} text={C.c_giaDinh} nen={NAVY} co={36} />
      <The t={t} at={tGD} x={1380} y={410} w={420} h={300} nen="#fff3e6" vien="#f1c9a0">
        <div style={{fontSize: 110, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.c_x2}</div>
        <Chu text={C.c_gapDoi} co={34} mt={12} />
      </The>
      <Nguon t={t} at={tGD + 0.4} text={C.c_nguonNci} y={830} />
    </>
  );
};

const c33: Bang = ({t, k}) => (
  <>
    <The t={t} at={k('từng có')} x={160} y={360} w={760} h={300} nen="#fffaf2">
      <Chu text={C.c_tungCo} co={44} />
    </The>
    <The t={t} at={k('viêm ruột')} x={1000} y={360} w={760} h={300} nen="#fffaf2">
      <Chu text={C.c_viemRuot} co={44} />
    </The>
  </>
);

const c34: Bang = ({t, k}) => {
  const o = [
    {x: 250, at: k('hút'), text: C.c_hutThuoc, ve: <ThuocLa s={0.85} t={t} />},
    {x: 610, at: k('uống'), text: C.c_ruouBia, ve: <LyBia s={0.85} />},
    {x: 970, at: k('thừa cân'), text: C.c_thuaCan, ve: <VongBung s={0.8} />},
    {x: 1330, at: k('ít vận động'), text: C.c_itVanDong, ve: <GheSofa s={0.6} />},
  ];
  return (
    <>
      {o.map((m, i) => (
        <The key={i} t={t} at={m.at} x={m.x} y={260} w={340} h={460} tam="tren">
          <svg width={260} height={240} viewBox="-130 -130 260 260" style={{overflow: 'visible'}}>
            {m.ve}
          </svg>
          <Chu text={m.text} co={34} mt={24} />
        </The>
      ))}
      <Nguon t={t} at={k('hút') + 0.6} text={C.c_nguonNci} y={780} />
    </>
  );
};

const c35: Bang = ({t, b, k}) => {
  const tCTN = k('chưa thống nhất');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={k('thịt')} cx={560} cy={460}>
          <g transform="translate(560 450)"><XucXich s={1.3} /></g>
        </NhomNay>
        <NhomNay t={t} at={k('chất xơ')} cx={1360} cy={460}>
          <g transform="translate(1360 470)"><DiaRau s={1.3} /></g>
        </NhomNay>
        <text x={960} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={130} fill={CAM} opacity={hien(t, tCTN)}>
          ?
        </text>
      </Svg>
      <Nhan t={t} at={b + 0.2} x={960} y={230} text={C.c_anUong} nen={NAVY} co={42} />
      <The t={t} at={tCTN} x={460} y={600} w={1000} h={110}>
        <Chu text={C.c_chuaThongNhat} co={42} />
      </The>
      <Nhan t={t} at={k('cân bằng')} x={960} y={790} text={C.c_canBang} nen={XANH_LA} co={36} />
    </>
  );
};

const c36: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={k('nói chuyện')} cx={480} cy={560}>
        <g transform="translate(480 520)"><BacSi s={1.5} /></g>
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.1} x={360} y={190} w={1200} h={150}>
      <Chu text={C.c_khongNghia} co={46} />
    </The>
    <The t={t} at={k('nói chuyện')} x={720} y={480} w={1060} h={140} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.c_noiChuyen} co={40} mau={XANH_LA} />
    </The>
  </>
);

/* ---------------- Chương 7 ---------------- */
/** Danh sách thẻ dọc có vạch màu bên trái */
const DanhSach = ({t, muc, x = 760, y = 300, w = 980, h = 110, mau = DO}: {t: number; muc: {text: string; at: number}[]; x?: number; y?: number; w?: number; h?: number; mau?: string}) => (
  <>
    {muc.map((m, i) => {
      const op = hien(t, m.at, 0.5);
      if (op <= 0) return null;
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y + i * (h + 24), width: w, height: h, opacity: op, transform: `translateX(${30 * (1 - op)}px)`, background: '#fffaf6', borderRadius: 22, borderLeft: `14px solid ${mau}`, boxShadow: '0 8px 20px rgba(90,61,34,0.12)', display: 'flex', alignItems: 'center', paddingLeft: 34, boxSizing: 'border-box'}}>
          <Chu text={m.text} co={42} />
        </div>
      );
    })}
  </>
);

const c71: Bang = ({t, b}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={960} cy={330} d={0.7}>
        <g transform="translate(960 330)"><ChuY s={1.3} /></g>
      </NhomNay>
    </Svg>
    <TieuDe t={t} at={b + 0.4} text={C.c_khongCho} y={600} co={68} />
  </>
);

const c72: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={k('115')} cx={400} cy={520} d={0.6}>
        <g transform="translate(400 540)"><DienThoai s={1.3} so={C.c_so115} /></g>
      </NhomNay>
    </Svg>
    <div style={{position: 'absolute', left: 140, top: 190, width: 540, textAlign: 'center', opacity: hien(t, b + 0.1)}}>
      <Chu text={C.c_ngay} co={38} mau={DO} />
    </div>
    <DanhSach t={t} muc={[{text: C.c_chayMau, at: k('chảy máu')}, {text: C.c_nhieuMau, at: k('nhiều máu')}]} y={360} />
    <Nguon t={t} at={b + 1} text={C.c_nguonNhs} y={760} />
  </>
);

const c73: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform="translate(620 500)" opacity={hien(t, b + 0.1)}>
        <XeHoi s={1.4} />
      </g>
      {hien(t, b + 0.4) > 0 && (
        <g opacity={hien(t, b + 0.4)}>
          <DauTich x={860} y={360} r={50} dung={false} />
        </g>
      )}
    </Svg>
    <The t={t} at={b + 0.2} x={1020} y={300} w={800} h={150} nen="#fff4f2" vien="#e7b3aa">
      <Chu text={C.c_dungLai} co={44} mau={DO} />
    </The>
    <The t={t} at={k('nhờ')} x={1020} y={500} w={800} h={150}>
      <Chu text={C.c_nhoNguoi} co={35} />
    </The>
  </>
);

const c74: Bang = ({t, b, k}) => (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: hien(t, b + 0.1)}}>
      <Chu text={C.c_trongNgay} co={54} mau={CAM} />
    </div>
    <DanhSach t={t} mau={CAM} x={470} w={980} h={100} y={280} muc={[{text: C.c_phanDen, at: k('phân đen')}, {text: C.c_tieuChayMau, at: k('tiêu chảy')}]} />
    <The t={t} at={k('còn các')} x={470} y={560} w={980} h={120} nen="#f4f1ea" vien="#d8cfbd">
      <Chu text={C.c_dauHieuKhac} co={38} mau={NAVY} />
    </The>
    <Nguon t={t} at={b + 1} text={C.c_nguonNhs} y={760} />
  </>
);

const c75: Bang = ({t, b, k}) => (
  <>
    <The t={t} at={b + 0.1} x={260} y={260} w={1400} h={200}>
      <Chu text={C.c_khongChac} co={48} />
    </The>
    <The t={t} at={k('phát hiện sớm')} x={460} y={520} w={1000} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.c_phatHienSom} co={44} mau={XANH_LA} />
    </The>
  </>
);

export const BANG_C3: Record<string, Bang> = {'c3-1': c31, 'c3-2': c32, 'c3-3': c33, 'c3-4': c34, 'c3-5': c35, 'c3-6': c36};
export const BANG_C7: Record<string, Bang> = {'c7-1': c71, 'c7-2': c72, 'c7-3': c73, 'c7-4': c74, 'c7-5': c75};
