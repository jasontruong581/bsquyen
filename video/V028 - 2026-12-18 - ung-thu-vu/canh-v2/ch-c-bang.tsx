/* Bảng cảnh của khe C: Chương 3 "Ai có nguy cơ cao hơn" và Chương 7 "Khi nào đi khám sớm" (nghiêm: nền trầm, chữ rõ, không nhấp nháy, không SFX).
   Chương 7 theo bài Kiến thức đã duyệt (tự khám vú): thấy bất thường thì không chờ lịch hẹn; sưng nóng đỏ kèm sốt thì khám trong ngày. */
import type {ReactNode} from 'react';
import {CHU_C as C} from './chu-c';
import {BacSi, CanSucKhoe, CayGiaDinh, ChuoiADN, DauCam, GiayTheThao, KimSinhThiet, LuoiNguoi, LyBia, MeBeCon, NgoiNha, NhietKe, OPhongDa, ThuocLa, ThuocTuoi, ToLich} from './vat-vu';
import {CAM, Chu, CHU_PHU, DauTich, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

const IconThe = ({w = 220, h = 160, children}: {w?: number; h?: number; children: ReactNode}) => (
  <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} style={{overflow: 'visible'}}>
    {children}
  </svg>
);

/* ---------------- Chương 3 ---------------- */
const c31: Bang = ({t, b, k}) => {
  const t50 = k('50');
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_tuoi} y={250} co={60} phu={C.c_khongDoi} coPhu={38} />
      <Svg>
        <ThuocTuoi
          x0={300}
          x1={1620}
          y={560}
          max={90}
          dai={[{tu: 50, den: 90, mau: '#f3b4a8', op: hien(t, t50, 1.2)}]}
          vach={[{tuoi: 50, text: C.c_tu50, op: hien(t, t50, 0.5)}]}
          op={hien(t, k('theo trung'), 0.6)}
        />
      </Svg>
      <Nhan t={t} at={t50 + 0.4} x={1180} y={760} text={C.c_phanLon50} nen={NAVY} co={36} />
      <Nguon t={t} at={k('theo trung')} text={C.c_nguonCdc} y={850} />
    </>
  );
};

const c32: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.c_nt1, at: k('kinh sớm')},
    {text: C.c_nt2, at: k('mãn kinh')},
    {text: C.c_nt3, at: k('không sinh')},
    {text: C.c_nt4, at: k('không cho')},
    {text: C.c_nt5, at: k('dùng nội')},
  ];
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_noiTiet} y={240} co={56} />
      {ds.map((x, i) => {
        const hang = i < 3 ? 0 : 1;
        const cot = i < 3 ? i : i - 3;
        const x0 = hang === 0 ? 150 : 430;
        return (
          <The key={i} t={t} at={x.at} x={x0 + cot * 560} y={330 + hang * 250} w={500} h={190}>
            <Chu text={x.text} co={38} />
          </The>
        );
      })}
    </>
  );
};

const c33: Bang = ({t, b, k}) => {
  const tGen = k('BRCA1');
  return (
    <>
      <Svg>
        <g transform="translate(500 540)">
          <CayGiaDinh sang={t > k('mẹ') ? 0 : -1} p={hien(t, b, 0.6)} />
        </g>
        <NhomNay t={t} at={tGen} cx={1300} cy={480}>
          <g transform="translate(1300 470)">
            <ChuoiADN s={1.2} t={t} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('mẹ') + 0.3} x={500} y={830} text={C.c_nguoiThan} nen={NAVY} co={34} />
      <Nhan t={t} at={tGen + 0.2} x={1300} y={700} text={C.c_brca} nen={CAM} co={36} />
      <Nhan t={t} at={k('tư vấn')} x={1300} y={810} text={C.c_tuVan} nen={XANH_LA} co={30} />
    </>
  );
};

const c34: Bang = ({t, b, k}) => {
  const t80 = k('80%');
  return (
    <>
      <Svg>
        <g transform="translate(380 330)">
          <LuoiNguoi cot={10} hang={2} buoc={130} sang={16} op={hien(t, t80, 0.6)} vao={hien(t, b, 1.2)} />
        </g>
      </Svg>
      <The t={t} at={t80} x={360} y={560} w={1200} h={220} nen="#ffffff" vien="#f3cf9c">
        <div style={{fontSize: 96, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.c_so80}</div>
        <Chu text={C.c_khongYeuTo} co={34} dam={700} mau={CHU_PHU} mt={10} />
      </The>
      <Nguon t={t} at={b + 0.5} text={C.c_nguonWho} y={840} />
    </>
  );
};

const c35: Bang = ({t, b, k}) => {
  const tNhung = k('nhưng');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={480} cy={560}>
          <g transform="translate(480 520) scale(1.6)">
            <NgoiNha s={1} />
          </g>
        </NhomNay>
        {hien(t, k('đáng mừng'), 0.3) > 0.5 && <DauTich x={1010} y={400} r={34} />}
        {hien(t, tNhung + 0.3, 0.3) > 0.5 && <DauTich x={1010} y={620} r={34} dung={false} />}
      </Svg>
      <The t={t} at={k('chưa ai')} x={1070} y={330} w={680} h={140} nen="#f3faf2" vien="#bfe0c4">
        <Chu text={C.c_chuaAi} co={38} mau={XANH_LA} />
      </The>
      <The t={t} at={tNhung} x={1070} y={550} w={680} h={140} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.c_khongBo} co={38} mau={CAM} />
      </The>
    </>
  );
};

const c36: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.c_cd1, at: k('cân nặng'), icon: <CanSucKhoe s={0.55} />},
    {text: C.c_cd2, at: k('vận động'), icon: <GiayTheThao s={0.6} />},
    {
      text: C.c_cd3,
      at: k('rượu'),
      icon: (
        <g>
          <LyBia s={0.5} />
          <DauCam r={66} op={0.85} />
        </g>
      ),
    },
    {text: C.c_cd4, at: k('cho con'), icon: <g transform="translate(0 -40)"><MeBeCon s={0.6} /></g>},
    {
      text: C.c_cd5,
      at: k('thuốc lá'),
      icon: (
        <g>
          <ThuocLa s={0.5} t={t} />
          <DauCam r={66} op={0.85} />
        </g>
      ),
    },
  ];
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_chuDong} y={240} co={58} mau={XANH_LA} />
      {ds.map((x, i) => (
        <The key={i} t={t} at={x.at} x={70 + i * 360} y={330} w={340} h={420} tam="tren">
          <IconThe w={220} h={200}>{x.icon}</IconThe>
          <Chu text={x.text} co={34} mt={20} />
        </The>
      ))}
    </>
  );
};

/* ---------------- Chương 7 (nghiêm) ---------------- */
const c71: Bang = ({t, b, k}) => {
  const tDung = k('đừng chờ');
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_chuaTrieuChung} y={230} co={50} mau={CHU_PHU} />
      <Svg>
        <NhomNay t={t} at={tDung} cx={520} cy={540}>
          <g transform="translate(520 540)">
            <ToLich s={1.1} so="" nhan={C.c_lichHen} />
            <DauCam r={150} op={hien(t, tDung + 0.3, 0.4)} />
          </g>
        </NhomNay>
        <MuiTen t={t} at={k('hãy đi')} x1={760} y1={540} x2={1080} y2={540} mau={CAM} />
      </Svg>
      <The t={t} at={k('thấy bất')} x={980} y={300} w={760} h={130}>
        <Chu text={C.c_dungCho} co={38} />
      </The>
      <Nhan t={t} at={k('hãy đi')} x={1360} y={540} text={C.c_diKham} nen={CAM} co={48} />
      <Nhan t={t} at={k('dù lần')} x={1300} y={700} text={C.c_duTruoc} nen={NAVY} co={34} />
    </>
  );
};

const c72: Bang = ({t, b, k}) => {
  const tDau = k('đau hay');
  return (
    <>
      <The t={t} at={b + 0.1} x={360} y={290} w={1200} h={160} nen="#ffffff" vien="#d5d9de">
        <Chu text={C.c_choDau} co={48} mau={CHU_PHU} />
      </The>
      <Svg>{hien(t, b + 0.8, 0.3) > 0.5 && <DauTich x={1560} y={290} r={40} dung={false} />}</Svg>
      <The t={t} at={tDau} x={360} y={530} w={1200} h={180} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.c_thuocDo} co={52} mau={CAM} />
      </The>
    </>
  );
};

const c73: Bang = ({t, b, k}) => {
  const tSot = k('sốt');
  const tNgay = k('trong ngày');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={420} cy={480}>
          <g transform="translate(420 470)">
            <OPhongDa kieu="do" r={150} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tSot} cx={680} cy={480}>
          <g transform="translate(680 470)">
            <NhietKe s={0.5} muc={0.85} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={k('cho con')} cx={1500} cy={300}>
          <g transform="translate(1500 260)">
            <MeBeCon s={0.7} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('sưng')} x={540} y={700} text={C.c_sungNong} nen="#a8473d" co={36} />
      <Nhan t={t} at={k('cho con') + 0.2} x={1500} y={440} text={C.c_choBu} nen={NAVY} co={32} />
      <The t={t} at={tNgay} x={1080} y={520} w={680} h={130} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.c_trongNgay} co={50} mau={CAM} />
      </The>
      <Nhan t={t} at={k('viêm')} x={1420} y={740} text={C.c_viem} nen={NAVY} co={32} />
    </>
  );
};

const c74: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.c_dung1, at: k('xoa bóp')},
    {text: C.c_dung2, at: k('nặn')},
    {text: C.c_dung3, at: k('chườm')},
    {text: C.c_dung4, at: k('đắp lá')},
    {text: C.c_dung5, at: k('bôi thuốc')},
  ];
  return (
    <>
      {ds.map((x, i) => (
        <The key={i} t={t} at={x.at} x={110 + i * 350} y={330} w={320} h={180}>
          <Chu text={x.text} co={42} mau={CHU_PHU} />
        </The>
      ))}
      <Svg>
        {ds.map((x, i) => (hien(t, x.at + 0.3, 0.3) > 0.5 ? <DauTich key={i} x={400 + i * 350} y={340} r={30} dung={false} /> : null))}
      </Svg>
      <Nhan t={t} at={k('dễ gây')} x={960} y={680} text={C.c_cham} nen="#a8473d" co={40} />
    </>
  );
};

const c75: Bang = ({t, b, k}) => {
  const buoc = [
    {text: C.c_b1, at: k('hỏi bệnh')},
    {text: C.c_b2, at: k('khám vú')},
    {text: C.c_b3, at: k('siêu âm')},
    {text: C.c_b4, at: k('sinh thiết')},
  ];
  return (
    <>
      {buoc.map((x, i) => (
        <The key={i} t={t} at={x.at} x={90 + i * 450} y={250} w={390} h={190} nen={i === 3 ? '#fff3e6' : '#fffaf2'}>
          <Chu text={x.text} co={i >= 2 ? 34 : 42} mau={i === 3 ? CAM : NAVY} />
        </The>
      ))}
      <Svg>
        {[0, 1, 2].map((i) => (
          <MuiTen key={i} t={t} at={buoc[i + 1].at - 0.3} x1={490 + i * 450} y1={345} x2={530 + i * 450} y2={345} mau="#b9a37c" w={6} d={0.3} />
        ))}
        <NhomNay t={t} at={k('sinh thiết')} cx={1580} cy={560}>
          <g transform="translate(1580 560)">
            <KimSinhThiet s={0.8} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('thủ thuật')} x={860} y={560} text={C.c_thuThuat} nen={NAVY} co={38} />
      <Nhan t={t} at={k('lành tính')} x={860} y={700} text={C.c_coTheLanh} nen={XANH_LA} co={38} />
    </>
  );
};

const c76: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={560} cy={560}>
        <g transform="translate(500 470)">
          <BacSi s={1.1} />
        </g>
      </NhomNay>
      <NhomNay t={t} at={k('người thân')} cx={1300} cy={560}>
        <Nguoi x={1220} y={440} s={1.25} mau="#e9a07a" />
        <Nguoi x={1380} y={460} s={1.1} mau="#a6c48a" />
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.2} x={140} y={200} w={900} h={130}>
      <Chu text={C.c_thuongQuy} co={38} />
    </The>
    <Nhan t={t} at={k('người thân') + 0.2} x={1240} y={760} text={C.c_oCung} nen={CAM} co={32} />
  </>
);

export const BANG_C3: Record<string, Bang> = {'c3-1': c31, 'c3-2': c32, 'c3-3': c33, 'c3-4': c34, 'c3-5': c35, 'c3-6': c36};
export const BANG_C7: Record<string, Bang> = {'c7-1': c71, 'c7-2': c72, 'c7-3': c73, 'c7-4': c74, 'c7-5': c75, 'c7-6': c76};
