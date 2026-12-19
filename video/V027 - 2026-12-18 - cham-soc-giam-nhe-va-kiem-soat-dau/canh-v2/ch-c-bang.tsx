/* Bảng cảnh của khe C: Chương 3 "Bắt đầu khi nào" và Chương 7 "Khi nào cần gọi bác sĩ ngay" (nghiêm: nền trầm, chữ rõ, không nhấp nháy, không SFX).
   Chương 7 chia hai mức như bài Kiến thức đã duyệt: gọi 115 / đến cấp cứu và gọi bác sĩ điều trị ngay. */
import {CHU_C as C} from './chu-c';
import {BacSi, CotSong, DienThoai, HaiDai, LuoiNguoi, NhietKe, TrangDem} from './vat-gn';
import {CAM, Chu, CHU_PHU, DO, MuiTen, NAVY, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

/* ---------------- Chương 3 ---------------- */
const c31: Bang = ({t, b, k}) => {
  const tSom = k('sớm');
  return (
    <>
      <TieuDe t={t} at={k('hiệu quả')} text={C.c_hieuQua} y={290} co={62} />
      <Svg>
        <MuiTen t={t} at={b + 0.3} x1={300} y1={560} x2={1640} y2={560} mau="#9fb4c9" w={10} d={1.4} />
        <g opacity={hien(t, tSom, 0.5)}>
          <circle cx={560} cy={560} r={70 + 6 * Math.sin(t * 2.5)} fill="#cfe6c7" opacity={0.7} />
          <circle cx={560} cy={560} r={22} fill={XANH_LA} />
        </g>
        <g opacity={0.6 * hien(t, tSom + 0.4, 0.5)}>
          <circle cx={1440} cy={560} r={18} fill="#c7d3df" />
        </g>
      </Svg>
      <Nhan t={t} at={b + 0.4} x={300} y={460} text={C.c_chanDoan} nen={NAVY} co={34} />
      <Nhan t={t} at={tSom} x={560} y={690} text={C.c_som} nen={XANH_LA} co={44} />
      <Nhan t={t} at={tSom + 0.4} x={1440} y={690} text={C.c_muon} nen="#9fb4c9" co={36} />
      <Nguon t={t} at={b + 0.6} text={C.c_nguonWho} y={850} />
    </>
  );
};

const c32: Bang = ({t, b, k}) => {
  const tSs = k('song song');
  return (
    <>
      <Nhan t={t} at={k('giai đoạn')} x={960} y={250} text={C.c_tienXa} nen={NAVY} co={40} />
      <Svg>
        <HaiDai y={530} pTren={hien(t, k('sớm'), 1.6)} pDuoi={hien(t, k('sớm'), 1.6)} dieuTri={C.c_dieuTri} csgn={C.c_csgn} mocChanDoan="" opMoc={hien(t, k('sớm'), 0.4)} />
      </Svg>
      <Nhan t={t} at={tSs} x={960} y={770} text={C.c_songSong} nen={CAM} co={40} />
      <Nguon t={t} at={b + 0.5} text={C.c_nguonAsco} y={860} />
    </>
  );
};

const c33: Bang = ({t, b, k}) => {
  const tTiep = k('tiếp tục');
  return (
    <>
      <TieuDe t={t} at={k('không thay')} text={C.c_khongThay} y={280} co={64} />
      <The t={t} at={tTiep} x={240} y={380} w={620} h={230} nen="#f2f6fa" vien="#c7dcee">
        <Chu text={C.c_dieuTriUt} co={50} />
      </The>
      <div style={{position: 'absolute', left: 860, width: 200, top: 420, textAlign: 'center', fontSize: 130, fontWeight: 900, color: CAM, opacity: hien(t, tTiep + 0.4, 0.4)}}>{C.c_cong}</div>
      <The t={t} at={tTiep + 0.6} x={1060} y={380} w={620} h={230} nen="#fff6ea" vien="#f3cf9c">
        <Chu text={C.c_csgn} co={50} mau={CAM} />
      </The>
      <Nguon t={t} at={b + 0.6} text={C.c_nguonNci} y={740} />
    </>
  );
};

const c34: Bang = ({t, b, k}) => {
  const t14 = k('14%');
  return (
    <>
      <The t={t} at={t14} x={150} y={320} w={640} h={360} nen="#ffffff" vien="#c7dcee">
        <div style={{fontSize: 130, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.c_so14}</div>
        <Chu text={C.c_so14Nhan} co={40} dam={700} mau={CHU_PHU} mt={20} />
      </The>
      <Svg>
        <g transform="translate(930 330)">
          <LuoiNguoi sang={7} op={hien(t, t14 + 0.3, 0.6)} vao={hien(t, b + 0.2, 1.4)} buoc={82} />
        </g>
      </Svg>
      <Nguon t={t} at={b + 0.6} text={C.c_nguonWho} y={860} />
    </>
  );
};

const c35: Bang = ({t, b, k}) => {
  const dau = [
    {text: C.c_dau1, at: k('đau nhiều')},
    {text: C.c_dau2, at: k('mệt')},
    {text: C.c_dau3, at: k('mất ngủ')},
    {text: C.c_dau4, at: k('ăn kém')},
    {text: C.c_dau5, at: k('cả nhà')},
  ];
  return (
    <>
      {dau.map((d, i) => (
        <Nhan key={i} t={t} at={d.at} x={420} y={250 + i * 125} text={d.text} nen={i === 4 ? '#8a5a3c' : NAVY} co={40} />
      ))}
      <Svg>
        <MuiTen t={t} at={k('hỏi bác') - 0.3} x1={700} y1={500} x2={830} y2={500} mau={CAM} w={9} />
        <NhomNay t={t} at={k('hỏi bác')} cx={1640} cy={560}>
          <g transform="translate(1640 470)">
            <BacSi s={0.7} />
          </g>
        </NhomNay>
      </Svg>
      <The t={t} at={k('hỏi bác')} x={830} y={370} w={720} h={270} nen="#fff6ea" vien="#f3cf9c">
        <Chu text={C.c_hoi} co={40} mau={CAM} />
        <div style={{opacity: hien(t, k('bất kỳ'), 0.4)}}>
          <Chu text={C.c_batKy} co={36} dam={700} mau={CHU_PHU} mt={14} />
        </div>
      </The>
    </>
  );
};

/* ---------------- Chương 7 ---------------- */
const c71: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={960} cy={420} d={0.8}>
        <g transform="translate(960 420)">
          <TrangDem s={1} t={t} />
        </g>
      </NhomNay>
    </Svg>
    <TieuDe t={t} at={k('dấu hiệu')} text={C.c_khongCho} y={770} co={58} />
  </>
);

const c72: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.c_cc1, at: k('khó thở')},
    {text: C.c_cc2, at: k('lơ mơ')},
    {text: C.c_cc3, at: k('co giật')},
    {text: C.c_cc4, at: k('chảy máu')},
  ];
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={400} cy={540}>
          <g transform="translate(400 540)">
            <DienThoai s={1.05} so={C.c_115} t={0} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={b + 0.2} x={1200} y={250} text={C.c_goi115} nen={DO} co={42} />
      {ds.map((d, i) => (
        <The key={i} t={t} at={d.at} x={760} y={330 + i * 130} w={880} h={110} nen="#fffaf2" vien="#e2c9b8">
          <Chu text={d.text} co={42} />
        </The>
      ))}
    </>
  );
};

const c73: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.2} cx={400} cy={520}>
        <g transform="translate(400 530)">
          <NhietKe s={1.15} muc={0.3 + 0.5 * hien(t, k('sốt'), 1.2)} />
        </g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('38')} x={640} y={330} text={C.c_38} nen={DO} co={48} />
    <The t={t} at={b + 0.1} x={770} y={270} w={1010} h={150} nen="#ffffff" vien="#e2c9b8">
      <Chu text={C.c_goiBs} co={40} />
    </The>
    <Nhan t={t} at={k('hoá trị')} x={1280} y={540} text={C.c_hoaTri} nen={NAVY} co={38} />
    <Nguon t={t} at={k('Nhiễm')} text={C.c_nguonSot} y={860} />
  </>
);

const c74: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.c_dauLung, at: k('Đau lưng')},
    {text: C.c_teChan, at: k('yếu')},
    {text: C.c_tieu, at: k('tiểu')},
  ];
  const tChen = k('chèn ép');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={400} cy={560}>
          <g transform="translate(400 560)">
            <CotSong s={0.92} nhan={hien(t, ds[0].at, 0.6)} t={t} />
          </g>
        </NhomNay>
      </Svg>
      {ds.map((d, i) => (
        <Nhan key={i} t={t} at={d.at} x={1180} y={300 + i * 120} text={d.text} nen={NAVY} co={42} />
      ))}
      <The t={t} at={tChen} x={740} y={650} w={1000} h={130} nen="#fff1ec" vien={DO}>
        <Chu text={C.c_chenEp} co={42} mau={DO} />
      </The>
      <Nguon t={t} at={tChen + 0.4} text={C.c_nguonCruk} y={860} />
    </>
  );
};

const c75: Bang = ({t, b, k}) => (
  <>
    <The t={t} at={b + 0.1} x={220} y={260} w={860} h={150} nen="#ffffff" vien="#e2c9b8">
      <Chu text={C.c_dauMoi} co={44} />
    </The>
    <Svg>
      <MuiTen t={t} at={k('báo') - 0.3} x1={1100} y1={335} x2={1260} y2={335} mau={CAM} w={9} />
      <NhomNay t={t} at={k('hỏi trước')} cx={560} cy={640}>
        <g transform="translate(560 640)">
          <DienThoai s={0.6} so="?" t={0} />
        </g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('báo')} x={1480} y={335} text={C.c_baoNgay} nen={DO} co={44} />
    <The t={t} at={k('hỏi trước') + 0.2} x={720} y={560} w={940} h={150} nen="#fff6ea" vien="#f3cf9c">
      <Chu text={C.c_hoiTruoc} co={46} mau={CAM} />
    </The>
  </>
);

const c76: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={k('không có')} text={C.c_khongHet} y={400} co={66} />
    <The t={t} at={k('cải thiện')} x={300} y={520} w={1320} h={160} nen="#f1f8ee" vien="#b7d9a8">
      <Chu text={C.c_caiThien} co={46} mau={XANH_LA} />
    </The>
  </>
);

export const BANG_C3: Record<string, Bang> = {'c3-1': c31, 'c3-2': c32, 'c3-3': c33, 'c3-4': c34, 'c3-5': c35};
export const BANG_C7: Record<string, Bang> = {'c7-1': c71, 'c7-2': c72, 'c7-3': c73, 'c7-4': c74, 'c7-5': c75, 'c7-6': c76};
