/* Bảng cảnh của khe D: Chương 5 "Morphin và những nỗi lo" và Chương 6 "Chăm sóc tại nhà".
   Không vẽ ống tiêm, không vẽ người nghiện; thuốc chỉ là chai và viên đơn giản. Nhà và người chăm sóc vẽ ấm. */
import {CHU_D as C} from './chu-d';
import {BacSi, BungDau, ChaiThuoc, CotTang, DienThoai, NgoiNha, SoTay, ThuocDiem, TraiTim, VienThuoc} from './vat-gn';
import {CAM, Chu, CHU_PHU, DauTich, DO, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

/** Dòng có dấu tích/chéo bên trái trong thẻ */
const DongDau = ({dung, text, co = 42, mau = NAVY}: {dung: boolean; text: string; co?: number; mau?: string}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
    <svg width={64} height={64} viewBox="-32 -32 64 64" style={{flex: 'none'}}>
      <DauTich x={0} y={0} r={28} dung={dung} />
    </svg>
    <div style={{fontSize: co, fontWeight: 800, color: mau, lineHeight: 1.2, textAlign: 'left'}}>{text}</div>
  </div>
);

/* ---------------- Chương 5 ---------------- */
const c51: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={520} cy={560}>
        <Nguoi x={460} y={470} s={1.3} mau="#8fb3d9" />
        <Nguoi x={600} y={490} s={1.15} mau="#c9a27e" />
      </NhomNay>
      <NhomNay t={t} at={k('morphin')} cx={900} cy={560}>
        <g transform="translate(900 560)">
          <ChaiThuoc s={1} />
        </g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('sợ')} x={1020} y={330} w={800} h={200} nen="#ffffff" vien="#d5d9de" xoay={-2}>
      <Chu text={C.d_soNghien} co={42} />
    </The>
  </>
);

const c52: Bang = ({t, b, k}) => (
  <>
    <The t={t} at={k('an toàn')} x={170} y={250} w={760} h={200} nen="#f1f8ee" vien="#b7d9a8">
      <DongDau dung text={C.d_anToan} />
    </The>
    <The t={t} at={k('Nguy cơ')} x={990} y={250} w={760} h={200} nen="#fffaf2">
      <Chu text={C.d_khongBang0} co={42} />
    </The>
    <The t={t} at={k('nói thật')} x={230} y={520} w={1460} h={150} nen="#fff6ea" vien="#f3cf9c">
      <Chu text={C.d_noiThat} co={42} mau={CAM} />
    </The>
    <Nguon t={t} at={b + 0.6} text={C.d_nguonNci} y={760} />
  </>
);

const c53: Bang = ({t, b, k}) => {
  const cot = [
    {text: C.d_benhTien, at: k('tiến triển'), x: 480, mau: '#9fb4c9'},
    {text: C.d_dauNang, at: k('nặng hơn'), x: 960, mau: '#f6c0ad'},
    {text: C.d_lieuCao, at: k('liều'), x: 1440, mau: '#f7dfa8'},
  ];
  return (
    <>
      <Svg>
        {cot.map((c, i) => (
          <g key={i} transform={`translate(${c.x} 480)`}>
            <CotTang s={0.9} p={hien(t, c.at, 0.9)} mau={c.mau} />
          </g>
        ))}
        <MuiTen t={t} at={cot[1].at - 0.3} x1={600} y1={480} x2={820} y2={480} mau="#9fb4c9" w={7} />
        <MuiTen t={t} at={cot[2].at - 0.3} x1={1080} y1={480} x2={1300} y2={480} mau="#9fb4c9" w={7} />
      </Svg>
      {cot.map((c, i) => (
        <Nhan key={i} t={t} at={c.at + 0.2} x={c.x} y={670} text={c.text} nen={NAVY} co={36} />
      ))}
      <The t={t} at={k('thay đổi')} x={360} y={750} w={1200} h={120} nen="#f1f8ee" vien="#b7d9a8">
        <Chu text={C.d_khongNghien} co={42} mau={XANH_LA} />
      </The>
    </>
  );
};

const c54: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={500} cy={540}>
        <g transform="translate(500 540)">
          <BungDau s={1.3} t={t} />
        </g>
      </NhomNay>
      <NhomNay t={t} at={k('nhuận')} cx={1520} cy={700}>
        <g transform="translate(1600 720)">
          <VienThuoc s={0.9} a={XANH_LA} />
        </g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('táo bón')} x={860} y={280} w={860} h={140}>
      <Chu text={C.d_taoBon} co={48} />
    </The>
    <The t={t} at={k('nhuận')} x={860} y={470} w={860} h={170} nen="#fff6ea" vien="#f3cf9c">
      <Chu text={C.d_nhuanTrang} co={44} mau={CAM} />
    </The>
  </>
);

const c55: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.d_dung1, at: k('tăng')},
    {text: C.d_dung2, at: k('giảm')},
    {text: C.d_dung3, at: k('chia')},
  ];
  return (
    <>
      {ds.map((d, i) => (
        <The key={i} t={t} at={d.at} x={460} y={240 + i * 160} w={1000} h={130} nen="#fffaf2">
          <DongDau dung={false} text={d.text} co={46} />
        </The>
      ))}
      <Nhan t={t} at={k('đột ngột')} x={960} y={790} text={C.d_dotNgot} nen={DO} co={38} />
    </>
  );
};

const c56: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={k('không có')} text={C.d_khongHetHyVong} y={290} co={60} />
    <The t={t} at={k('mức đau')} x={200} y={390} w={720} h={380} tam="tren" nen="#f1f8ee" vien="#b7d9a8">
      <DongDau dung text={C.d_theoMucDau} co={46} mau={XANH_LA} />
      <svg width={600} height={200} viewBox="-300 -110 600 200" style={{marginTop: 20}}>
        <ThuocDiem w={480} diem={7} dau="" cuoi="" />
      </svg>
    </The>
    <The t={t} at={k('giai đoạn')} x={1000} y={390} w={720} h={380} nen="#f3efe6" vien="#d8d0c0">
      <DongDau dung={false} text={C.d_theoGiaiDoan} co={46} mau={CHU_PHU} />
    </The>
  </>
);

/* ---------------- Chương 6 ---------------- */
const c61: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={600} cy={520}>
        <g transform="translate(600 540)">
          <NgoiNha s={1.8} />
        </g>
      </NhomNay>
      <NhomNay t={t} at={k('thân quen')} cx={1020} cy={560}>
        <Nguoi x={960} y={470} s={1.2} mau="#8fb3d9" />
        <Nguoi x={1090} y={480} s={1.1} mau="#c9a27e" />
      </NhomNay>
      <NhomNay t={t} at={k('nhân viên')} cx={1420} cy={560}>
        <g transform="translate(1420 500)">
          <BacSi s={0.85} />
        </g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('tại nhà')} x={960} y={790} text={C.d_taiNha} nen={CAM} co={38} />
    <Nguon t={t} at={k('Theo') + 0.3} text={C.d_nguonNci6} y={865} />
  </>
);

const c62: Bang = ({t, b, k}) => {
  const dong = [
    {text: C.d_so1, at: k('giờ uống')},
    {text: C.d_so2, at: k('điểm đau')},
    {text: C.d_so3, at: k('nhiệt độ')},
    {text: C.d_so4, at: k('ăn uống')},
    {text: C.d_so5, at: k('đi tiêu')},
  ];
  return (
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={960} cy={540} d={0.6}>
        <g transform="translate(960 540) scale(0.95)">
          <SoTay dong={dong.map((d) => ({text: d.text, op: hien(t, d.at, 0.4)}))} />
        </g>
      </NhomNay>
    </Svg>
  );
};

const c63: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g opacity={hien(t, b + 0.1, 0.5)}>
        <rect x={300} y={230} width={1320} height={540} rx={26} fill="#d9b98c" stroke="#9a7650" strokeWidth={8} />
        <rect x={322} y={252} width={1276} height={496} rx={18} fill="#e6c9a0" />
      </g>
      <NhomNay t={t} at={k('115')} cx={1410} cy={500}>
        <g transform="translate(1410 500)">
          <DienThoai s={0.95} so={C.d_115} t={0} />
        </g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('danh sách')} x={380} y={300} w={460} h={400} xoay={-2} tam="tren">
      <Chu text={C.d_dsThuoc} co={42} />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 22, width: '100%'}}>
          <svg width={44} height={30} viewBox="-22 -15 44 30" style={{flex: 'none'}}>
            <g transform="scale(0.32)">
              <VienThuoc s={1} a={i % 2 ? XANH_LA : CAM} goc={0} />
            </g>
          </svg>
          <div style={{flex: 1, height: 10, borderRadius: 5, background: '#d8e4ef'}} />
        </div>
      ))}
    </The>
    <The t={t} at={k('bác sĩ')} x={900} y={300} w={340} h={160} xoay={2}>
      <Chu text={C.d_bacSi} co={46} />
    </The>
    <The t={t} at={k('bệnh viện')} x={900} y={520} w={340} h={160} xoay={-1}>
      <Chu text={C.d_benhVien} co={46} />
    </The>
    <Nhan t={t} at={k('dễ thấy')} x={960} y={830} text={C.d_choDeThay} nen={NAVY} co={38} />
  </>
);

const c64: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.d_ngoiCanh, at: k('ngồi'), x: 560},
    {text: C.d_troChuyen, at: k('trò chuyện'), x: 960},
    {text: C.d_langNghe, at: k('lắng'), x: 1360},
  ];
  return (
    <>
      <TieuDe t={t} at={k('sự có')} text={C.d_coMat} y={280} co={62} />
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={960} cy={540}>
          <Nguoi x={880} y={430} s={1.35} mau="#8fb3d9" />
          <Nguoi x={1050} y={440} s={1.25} mau="#c9a27e" />
        </NhomNay>
        <NhomNay t={t} at={k('lắng') + 0.3} cx={965} cy={330}>
          <g transform="translate(965 330)">
            <TraiTim s={0.5} t={t} />
          </g>
        </NhomNay>
      </Svg>
      {ds.map((d, i) => (
        <Nhan key={i} t={t} at={d.at} x={d.x} y={760} text={d.text} nen={i === 2 ? CAM : NAVY} co={40} />
      ))}
    </>
  );
};

const c65: Bang = ({t, b, k}) => (
  <>
    <The t={t} at={k('ở đâu')} x={220} y={250} w={680} h={150} nen="#ffffff" vien="#c7dcee">
      <Chu text={C.d_hoi1} co={46} />
    </The>
    <The t={t} at={k('quan trọng')} x={1020} y={250} w={680} h={150} nen="#ffffff" vien="#f3cf9c">
      <Chu text={C.d_hoi2} co={46} />
    </The>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={960} cy={560}>
        <Nguoi x={720} y={470} s={1.3} mau="#8fb3d9" />
        <Nguoi x={1200} y={470} s={1.3} mau="#c9a27e" />
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('bình tĩnh')} x={960} y={790} text={C.d_binhTinh} nen={XANH_LA} co={40} />
  </>
);

const c66: Bang = ({t, b, k}) => {
  const tGt = k('giới thiệu');
  const quanh = [
    {x: 640, y: 500, mau: '#a6c48a'},
    {x: 1280, y: 500, mau: '#e9a07a'},
    {x: 770, y: 560, mau: '#c9b6e4'},
    {x: 1150, y: 560, mau: '#f7dfa8'},
  ];
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.d_nangDo} y={270} co={62} />
      <Svg>
        <circle cx={960} cy={520} r={260} fill="#ffe2b8" opacity={0.5 * hien(t, tGt + 0.6, 0.8)} />
        {quanh.map((q, i) => (
          <NhomNay key={i} t={t} at={tGt + i * 0.25} cx={q.x} cy={q.y + 60}>
            <Nguoi x={q.x} y={q.y} s={0.95} mau={q.mau} />
          </NhomNay>
        ))}
        <NhomNay t={t} at={b + 0.3} cx={960} cy={520}>
          <Nguoi x={960} y={420} s={1.3} mau="#8fb3d9" />
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('Đừng')} x={960} y={790} text={C.d_motNguoi} nen={CAM} co={42} />
      <Nguon t={t} at={k('Hiệp hội') + 0.3} text={C.d_nguonAsco} y={865} />
    </>
  );
};

export const BANG_D5: Record<string, Bang> = {'c5-1': c51, 'c5-2': c52, 'c5-3': c53, 'c5-4': c54, 'c5-5': c55, 'c5-6': c56};
export const BANG_D6: Record<string, Bang> = {'c6-1': c61, 'c6-2': c62, 'c6-3': c63, 'c6-4': c64, 'c6-5': c65, 'c6-6': c66};
