/* Bảng cảnh của khe C: Chương 3 "HP gây hại thế nào" (lát cắt thành dạ dày, chặng đường tiền ung thư) và Chương 7 "Khi nào cần đi khám hoặc cấp cứu".
   Vùng NGHIÊM (c3-4 … c3-7, cả Chương 7): không nhân vật vui, không SFX, nhịp hiện chậm. */
import {CHU_C as C} from './chu-c';
import {BacSi, ChuY, DaDay, DienThoai, DongHoCat, HP, HPNho, KinhLup, LatCat, LoMuoi, OngNoiSoi, ThuocLa, VienThuoc, XucXich, type KieuTeBao} from './vat-hp';
import {CAM, Chu, CHU_PHU, DO, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

const Y0 = 560;

/* ---------------- Chương 3 ---------------- */
const c31: Bang = ({t, b, k}) => {
  const tv = k('viêm');
  const kieu = (i: number): KieuTeBao => (t > tv + 0.25 * Math.abs(i - 4) ? 'viem' : 'thuong');
  return (
    <>
      <Svg>
        <LatCat t={t} y0={Y0} kieu={kieu} />
        {[0, 1, 2, 3].map((i) => (
          <HPNho key={i} x={300 + i * 420 + 30 * Math.sin(t + i)} y={Y0 + 30} t={t} s={1.2} seed={i} op={hien(t, b + i * 0.2)} />
        ))}
      </Svg>
      <Nhan t={t} at={tv + 0.3} x={560} y={260} text={C.c_viemKeoDai} nen={DO} co={42} />
      <Nhan t={t} at={k('âm thầm')} x={1360} y={260} text={C.c_amTham} nen={NAVY} co={40} />
    </>
  );
};

const c32: Bang = ({t, b, k}) => {
  const tl = k('vết loét');
  const p = hien(t, tl, 0.9);
  return (
    <>
      <Svg>
        <g transform="translate(700 540)">
          <DaDay t={t} s={1.15} viem={0.5} />
          <g opacity={p}>
            <ellipse cx={-120} cy={120} rx={40 * p} ry={26 * p} fill="#9b2f24" />
            <ellipse cx={-120} cy={116} rx={26 * p} ry={14 * p} fill="#e8604f" />
          </g>
        </g>
        <HPNho x={560} y={600} t={t} s={1} op={hien(t, b)} />
      </Svg>
      <Nhan t={t} at={tl + 0.3} x={1380} y={380} text={C.c_loet} nen={DO} co={42} />
      <The t={t} at={k('hai nguyên nhân')} x={1080} y={480} w={640} h={180}>
        <Chu text={C.c_haiNguyenNhan} co={36} />
      </The>
    </>
  );
};

const c33: Bang = ({t, k}) => {
  const tTeo = k('viêm teo');
  const tRuot = k('dị sản');
  const kieu = (i: number): KieuTeBao => {
    if (t > tRuot && (i === 5 || i === 6)) return 'ruot';
    if (t > tTeo && i >= 2 && i <= 6) return 'teo';
    return 'viem';
  };
  return (
    <>
      <Svg>
        <LatCat t={t} y0={Y0} kieu={kieu} />
      </Svg>
      <Nhan t={t} at={tTeo + 0.2} x={700} y={300} text={C.c_viemTeo} nen="#b5735f" co={44} />
      <Nhan t={t} at={tRuot + 0.2} x={1280} y={300} text={C.c_diSan} nen="#7a5ab5" co={44} />
      <Svg>
        <MuiTen t={t} at={tTeo + 0.4} x1={700} y1={340} x2={760} y2={Y0 + 90} mau="#b5735f" w={6} />
        <MuiTen t={t} at={tRuot + 0.4} x1={1280} y1={340} x2={1170} y2={Y0 + 90} mau="#7a5ab5" w={6} />
      </Svg>
    </>
  );
};

const XS = [300, 720, 1140, 1580];
const c34: Bang = ({t, b, k}) => {
  const tTien = k('tiền ung thư');
  const tNho = k('phần nhỏ');
  const tNam = k('nhiều năm');
  const ds = [C.c_viemMan, C.c_viemTeo, C.c_diSan];
  const mau = [DO, '#b5735f', '#7a5ab5'];
  return (
    <>
      {ds.map((d, i) => (
        <The key={d} t={t} at={b + i * 0.35} x={XS[i] - 170} y={420} w={340} h={120} nen="#fffaf2" vien={mau[i]}>
          <Chu text={d} co={40} mau={mau[i]} />
        </The>
      ))}
      <Svg>
        {[0, 1].map((i) => (
          <MuiTen key={i} t={t} at={b + 0.4 + i * 0.35} x1={XS[i] + 180} y1={480} x2={XS[i + 1] - 180} y2={480} mau={CHU_PHU} w={6} />
        ))}
        <MuiTen t={t} at={tNho} x1={XS[2] + 180} y1={480} x2={XS[3] - 190} y2={480} mau="#9aa6b2" w={6} net />
        {/* ngoặc "tiền ung thư" trên Viêm teo + Dị sản */}
        <path d={`M ${XS[1] - 170} 390 V 360 H ${XS[2] + 170} V 390`} fill="none" stroke="#7a5ab5" strokeWidth={6} opacity={hien(t, tTien)} strokeLinejoin="round" />
        <NhomNay t={t} at={tNam} cx={XS[2]} cy={700}>
          <g transform={`translate(${XS[2] - 160} 700)`}><DongHoCat s={0.6} t={t} /></g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tTien} x={(XS[1] + XS[2]) / 2} y={320} text={C.c_tienUngThu} nen="#7a5ab5" co={38} />
      <div style={{position: 'absolute', left: XS[3] - 160, top: 420, width: 320, height: 120, border: '4px dashed #9aa6b2', borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hien(t, tNho + 0.4) * 0.9}}>
        <Chu text={C.c_ungThuDD} co={36} mau={CHU_PHU} />
      </div>
      <Nhan t={t} at={tNho + 0.2} x={(XS[2] + XS[3]) / 2} y={600} text={C.c_phanNho} nen={NAVY} co={36} />
      <Nhan t={t} at={tNam + 0.2} x={XS[2] + 120} y={700} text={C.c_nhieuNam} nen="#8a6f45" co={36} />
    </>
  );
};

const c35: Bang = ({t, b, k}) => (
  <>
    <The t={t} at={b + 0.2} x={360} y={300} w={1200} h={300} nen="#ffffff" vien="#c7dcee">
      <Chu text={C.c_nciCau} co={54} />
    </The>
    <Nguon t={t} at={k('Viện')} text={C.c_nciNguon} y={640} />
  </>
);

const c36: Bang = ({t, b, k}) => (
  <>
    <Svg>
      {Array.from({length: 10}, (_, i) => (
        <NhomNay key={i} t={t} at={k('phần lớn') + i * 0.06} cx={360 + i * 135} cy={330}>
          <Nguoi x={360 + i * 135} y={250} s={0.95} mau={['#8fb3d9', '#f3b07a', '#8fc59a', '#c9a3d9', '#e8c07a'][i % 5]} />
        </NhomNay>
      ))}
    </Svg>
    <TieuDe t={t} at={b + 0.2} text={C.c_chieuNguoc} y={560} co={56} mau={XANH_LA} />
  </>
);

const c37: Bang = ({t, b, k}) => {
  const ts = [k('hút thuốc'), k('ăn mặn'), k('thịt')];
  const ds = [C.c_thuocLa, C.c_anMan, C.c_thitCheBien];
  const vat = [<ThuocLa key={0} s={1.3} t={t} />, <LoMuoi key={1} s={1.2} />, <XucXich key={2} s={1.3} />];
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_tangNguyCo} y={230} co={52} />
      <Svg>
        {ts.map((x, i) => (
          <NhomNay key={i} t={t} at={x} cx={460 + i * 500} cy={480}>
            <g transform={`translate(${460 + i * 500} 470)`}>{vat[i]}</g>
          </NhomNay>
        ))}
      </Svg>
      {ts.map((x, i) => (
        <Nhan key={i} t={t} at={x + 0.2} x={460 + i * 500} y={680} text={ds[i]} nen={NAVY} co={40} />
      ))}
    </>
  );
};

const c38: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={k('nội soi')} cx={600} cy={480}>
        <g transform="translate(620 520)"><OngNoiSoi s={1.3} /></g>
        <g transform="translate(470 360)"><KinhLup s={0.6} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('điều trị')} cx={1320} cy={480}>
        <g transform="translate(1250 470)"><VienThuoc s={1.6} /></g>
        <g transform="translate(1420 520)"><VienThuoc s={1.2} a="#5a8db5" goc={20} /></g>
      </NhomNay>
      <HP x={1340} y={300} t={t} s={0.6} mood="o" op={hien(t, k('điều trị') + 0.4) * 0.9} />
    </Svg>
    <Nhan t={t} at={k('nội soi') + 0.2} x={600} y={740} text={C.c_noiSoiThay} nen={XANH_LA} co={40} />
    <Nhan t={t} at={k('điều trị') + 0.2} x={1320} y={740} text={C.c_dieuTriDuoc} nen={XANH_LA} co={40} />
  </>
);

/* ---------------- Chương 7 ---------------- */
/** Danh sách dấu hiệu: thẻ dài xếp dọc bên phải, mỗi thẻ hiện ở mốc của nó */
const DanhSach = ({t, muc, x = 760, y = 300, w = 980, h = 104, mau = DO}: {t: number; muc: {text: string; at: number}[]; x?: number; y?: number; w?: number; h?: number; mau?: string}) => (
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
      <Chu text={C.c_ngay} co={36} mau={DO} />
    </div>
    <DanhSach t={t} muc={[{text: C.c_nonMau, at: k('nôn')}, {text: C.c_baCaPhe, at: k('bã cà phê')}, {text: C.c_phanDen, at: k('phân đen')}]} y={320} />
    <Nguon t={t} at={b + 1} text={C.c_nguonNhs} y={760} />
  </>
);

const c73: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform="translate(400 540)"><DienThoai s={1.3} so={C.c_so115} /></g>
    </Svg>
    <div style={{position: 'absolute', left: 140, top: 190, width: 540, textAlign: 'center'}}>
      <Chu text={C.c_ngay} co={36} mau={DO} />
    </div>
    <DanhSach t={t} muc={[{text: C.c_dauBung, at: k('đau bụng')}, {text: C.c_dauNguc, at: k('đau ngực')}]} y={380} />
    <Nguon t={t} at={b} text={C.c_nguonNhs} y={760} />
  </>
);

const c74: Bang = ({t, b, k}) => (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: hien(t, b + 0.1)}}>
      <Chu text={C.c_khamSom} co={56} mau={CAM} />
    </div>
    <DanhSach t={t} mau={CAM} x={470} w={980} h={96} y={280} muc={[{text: C.c_nuotNghen, at: k('nuốt')}, {text: C.c_khoiBung, at: k('khối')}, {text: C.c_sutCan, at: k('sụt cân')}, {text: C.c_khoChiu, at: k('khó chịu')}]} />
    <Nguon t={t} at={b + 1} text={C.c_nguonNhs} y={760} />
  </>
);

const c75: Bang = ({t, b, k}) => (
  <>
    <The t={t} at={b + 0.1} x={360} y={260} w={1200} h={200}>
      <Chu text={C.c_nhieuBenh} co={48} />
    </The>
    <The t={t} at={k('phát hiện sớm')} x={460} y={520} w={1000} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.c_phatHienSom} co={44} mau={XANH_LA} />
    </The>
  </>
);

const c76: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={k('hẹn')} cx={480} cy={520}>
        <g transform="translate(480 470)"><BacSi s={1.5} /></g>
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.1} x={760} y={280} w={1000} h={190}>
      <Chu text={C.c_khongHoang} co={44} />
    </The>
    <Nhan t={t} at={k('hẹn')} x={1260} y={580} text={C.c_henBacSi} nen={XANH_LA} co={44} />
  </>
);

export const BANG_C3: Record<string, Bang> = {'c3-1': c31, 'c3-2': c32, 'c3-3': c33, 'c3-4': c34, 'c3-5': c35, 'c3-6': c36, 'c3-7': c37, 'c3-8': c38};
export const BANG_C7: Record<string, Bang> = {'c7-1': c71, 'c7-2': c72, 'c7-3': c73, 'c7-4': c74, 'c7-5': c75, 'c7-6': c76};
