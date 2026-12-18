/* Bảng cảnh của khe D: Chương 5 "Xét nghiệm" và Chương 6 "Điều trị và phòng ngừa". */
import {CHU_D as C} from './chu-d';
import {BacSi, DaDay, DoThiTang, HP, HPNho, KinhLup, LamKinh, LoMau, LoMuoi, Ly, OngMau, OngNoiSoi, ThuocLa, ToLich, TuiHoiTho, VienNen, VienThuoc, XucXich} from './vat-hp';
import {CAM, Chu, CHU_PHU, DO, DauTich, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

/* ---------------- Chương 5 ---------------- */
const c51: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform="translate(640 520)">
        <DaDay t={t} s={0.95} op={hien(t, b, 0.4)} />
      </g>
      <HPNho x={600} y={600} t={t} s={1} op={hien(t, b + 0.3)} />
      <HPNho x={680} y={560} t={t} s={0.8} seed={2} op={hien(t, b + 0.4)} />
      <NhomNay t={t} at={k('xét nghiệm')} cx={760} cy={520}>
        <g transform={`translate(${720 + 20 * Math.sin(t * 1.3)} 520)`}><KinhLup s={1.2} /></g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('triệu chứng')} x={1080} y={330} w={680} h={130}>
      <Chu text={C.d_khongTC} co={42} />
    </The>
    <The t={t} at={k('xét nghiệm')} x={1080} y={500} w={680} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.d_canXN} co={42} mau={XANH_LA} />
    </The>
  </>
);

const c52: Bang = ({t, b, k}) => {
  const tUong = k('uống');
  const tThoi = k('thổi');
  const tCo = k('Nếu');
  const pCo = hien(t, tCo, 0.8);
  return (
    <>
      <Nhan t={t} at={b} x={960} y={200} text={C.d_testHoiTho} nen={NAVY} co={46} />
      <Svg>
        <NhomNay t={t} at={tUong} cx={480} cy={500}>
          <g transform="translate(480 500)"><Ly s={1.3} /></g>
          {[0, 1, 2].map((i) => <circle key={i} cx={450 + i * 30} cy={530 + (i % 2) * 20} r={9} fill={CAM} />)}
        </NhomNay>
        <MuiTen t={t} at={tThoi - 0.3} x1={620} y1={500} x2={830} y2={500} cong={-40} />
        <NhomNay t={t} at={tThoi} cx={1000} cy={500}>
          <g transform="translate(1000 520)"><TuiHoiTho s={1.3} phong={hien(t, tThoi, 1.5)} /></g>
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={970 + (i % 2) * 60} cy={470 + Math.floor(i / 2) * 60 + 6 * Math.sin(t * 2 + i)} r={11} fill={CAM} opacity={pCo} />)}
        </NhomNay>
        <MuiTen t={t} at={tCo} x1={1170} y1={500} x2={1360} y2={500} cong={-40} />
        <NhomNay t={t} at={tCo + 0.4} cx={1500} cy={500}>
          <HP x={1520} y={500} t={t} s={0.7} mood="o" />
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tUong + 0.2} x={480} y={720} text={C.d_uongUre} nen={NAVY} co={30} />
      <Nhan t={t} at={tThoi + 0.2} x={1000} y={720} text={C.d_thoiTui} nen={NAVY} co={30} />
      <The t={t} at={tCo + 0.5} x={1120} y={640} w={760} h={130} nen="#fff3e6">
        <Chu text={C.d_xuatHien} co={34} mau={CAM} />
      </The>
    </>
  );
};

const c53: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={620} cy={500}>
        <g transform="translate(620 520)"><LoMau s={1.6} /></g>
      </NhomNay>
      <HPNho x={640} y={540} t={t} s={0.6} op={hien(t, k('kháng nguyên'))} />
    </Svg>
    <The t={t} at={b + 0.3} x={1000} y={260} w={700} h={130}>
      <Chu text={C.d_xnPhan} co={52} />
    </The>
    <Nhan t={t} at={k('kháng nguyên')} x={1350} y={470} text={C.d_khangNguyen} nen={NAVY} co={38} />
    <Nhan t={t} at={k('hay dùng')} x={1350} y={570} text={C.d_hayDung} nen={XANH_LA} co={38} />
    <Nguon t={t} at={b + 1} text={C.d_nguonMl} y={760} />
  </>
);

const c54: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform="translate(1180 560)"><DaDay t={t} s={0.95} op={hien(t, b)} /></g>
      <NhomNay t={t} at={b + 0.2} cx={600} cy={420}>
        <g transform="translate(700 420) rotate(-10)"><OngNoiSoi s={1.4} sang={0.6 + 0.4 * Math.sin(t * 3) ** 2} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('lấy mẫu')} cx={1400} cy={300}>
        <g transform="translate(1440 300)"><LamKinh s={0.9} viem={0} /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('nhìn')} x={560} y={720} text={C.d_nhinTrucTiep} nen={NAVY} co={38} />
    <Nhan t={t} at={k('lấy mẫu')} x={1440} y={420} text={C.d_layMau} nen={CAM} co={36} />
    <Nhan t={t} at={b} x={960} y={190} text={C.d_noiSoi} nen={NAVY} co={44} />
  </>
);

const c55: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={520} cy={500}>
        <g transform="translate(520 500)"><OngMau s={1.4} /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={b + 0.3} x={520} y={780} text={C.d_xnMau} nen={NAVY} co={34} />
    <The t={t} at={k('đang nhiễm')} x={880} y={260} w={420} h={140} nen="#fffaf2">
      <Chu text={C.d_dangNhiem} co={46} />
    </The>
    <The t={t} at={k('từng nhiễm')} x={1330} y={260} w={540} h={140} nen="#fffaf2">
      <Chu text={C.d_tungNhiem} co={44} />
    </The>
    <The t={t} at={k('không phân biệt')} x={1000} y={480} w={720} h={130} nen="#fff3f0" vien="#f0b8ac">
      <Chu text={C.d_khongPhanBiet} co={46} mau="#b4443a" />
    </The>
  </>
);

const c56: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.d_ngungThuoc} y={230} co={54} />
    <Svg>
      <NhomNay t={t} at={k('2 tuần')} cx={640} cy={490}>
        <g transform="translate(640 490)"><ToLich s={1.1} so={C.d_so2} nhan={C.d_tuan} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('1 tháng')} cx={1280} cy={490}>
        <g transform="translate(1280 490)"><ToLich s={1.1} so={C.d_so1} nhan={C.d_thang} /></g>
      </NhomNay>
      <MuiTen t={t} at={k('đến')} x1={800} y1={490} x2={1120} y2={490} mau={CHU_PHU} w={6} />
    </Svg>
    <The t={t} at={k('báo bác sĩ')} x={460} y={680} w={1000} h={110} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.d_baoBacSi} co={40} mau={XANH_LA} />
    </The>
  </>
);

const c57: Bang = ({t, b, k}) => {
  const ds = [{text: C.d_nhom1, at: k('đang hoặc')}, {text: C.d_nhom2, at: k('cha mẹ')}, {text: C.d_nhom3, at: k('đã được')}];
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.d_aiNen} y={230} co={52} />
      {ds.map((d, i) => (
        <The key={i} t={t} at={d.at} x={220 + i * 510} y={340} w={460} h={300} nen="#fffaf2">
          <div style={{width: 70, height: 70, borderRadius: 35, background: CAM, color: '#fff', fontSize: 40, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18}}>{['A', 'B', 'C'][i]}</div>
          <Chu text={d.text} co={36} />
        </The>
      ))}
    </>
  );
};

const c58: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.2} cx={960} cy={300}>
        <HP x={960} y={290} t={t} s={1} mood="o" />
      </NhomNay>
    </Svg>
    <TieuDe t={t} at={b + 0.2} text={C.d_khongTinXau} y={520} co={60} />
    <The t={t} at={k('bắt đầu')} x={560} y={580} w={800} h={120} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.d_batDau} co={44} mau={XANH_LA} />
    </The>
  </>
);

/* ---------------- Chương 6 ---------------- */
const c61: Bang = ({t, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={k('kháng sinh')} cx={460} cy={460}>
        <g transform="translate(400 440)"><VienThuoc s={1.3} /></g>
        <g transform="translate(540 520)"><VienThuoc s={1.3} a="#5a8db5" goc={25} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('giảm tiết')} cx={960} cy={480}>
        <g transform="translate(960 480)"><VienNen s={1.6} mau="#f6e2a4" /></g>
      </NhomNay>
      <NhomNay t={t} at={k('14')} cx={1460} cy={480}>
        <g transform="translate(1460 470)"><ToLich s={1.15} so={C.d_so14} nhan={C.d_ngay} /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('kháng sinh') + 0.2} x={470} y={700} text={C.d_khangSinh} nen={NAVY} co={36} />
    <Nhan t={t} at={k('giảm tiết') + 0.2} x={960} y={700} text={C.d_giamTiet} nen={NAVY} co={36} />
    <Nhan t={t} at={k('14') + 0.2} x={1460} y={700} text={C.d_khoang14} nen={CAM} co={36} />
  </>
);

const c62: Bang = ({t, b, k}) => {
  const tNgung = k('Nếu');
  const pDu = Math.min(1, Math.max(0, (t - b) / Math.max(0.5, tNgung - b)));
  return (
    <>
      <The t={t} at={b + 0.1} x={360} y={200} w={1200} h={120} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.d_uongDu} co={44} mau={XANH_LA} />
      </The>
      <Svg>
        {Array.from({length: 14}, (_, i) => {
          const on = i < Math.round(pDu * 14);
          return (
            <g key={i} transform={`translate(${390 + i * 87} 450)`}>
              <circle r={30} fill={on ? XANH_LA : '#efe6d6'} stroke="#bcd9b4" strokeWidth={4} />
              {on && <path d="M -12 0 L -3 10 L 14 -10" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          );
        })}
        <NhomNay t={t} at={k('sống sót')} cx={1300} cy={620}>
          <HPNho x={1260} y={620} t={t} s={1.1} />
          <HPNho x={1360} y={650} t={t} s={0.9} seed={3} />
        </NhomNay>
      </Svg>
      <The t={t} at={tNgung} x={360} y={560} w={880} h={120} nen="#fff3f0" vien="#f0b8ac">
        <Chu text={C.d_ngungSom} co={38} mau="#b4443a" />
      </The>
    </>
  );
};

const c63: Bang = ({t, b, k}) => {
  const p = hien(t, k('một phần ba'), 1);
  const goc = (2 * Math.PI) / 3;
  const R = 170;
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 190, width: 600, textAlign: 'center', opacity: hien(t, b)}}>
        <div style={{display: 'inline-block', fontSize: 44, fontWeight: 900, color: '#fff', background: DO, padding: '10px 34px', borderRadius: 999}}>{C.d_dungTuMua}</div>
      </div>
      <Svg>
        <NhomNay t={t} at={k('Việt Nam')} cx={440} cy={520}>
          <circle cx={440} cy={520} r={R} fill="#e4f0fa" stroke={NAVY} strokeWidth={6} />
          {p > 0 && <path d={`M 440 520 L 440 ${520 - R} A ${R} ${R} 0 0 1 ${440 + R * Math.sin(goc * p)} ${520 - R * Math.cos(goc * p)} Z`} fill={CAM} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />}
        </NhomNay>
      </Svg>
      <The t={t} at={k('một phần ba')} x={760} y={340} w={1020} h={280}>
        <div style={{fontSize: 84, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.d_motPhanBa}</div>
        <Chu text={C.d_khangClari} co={38} dam={700} mt={16} />
      </The>
      <Nguon t={t} at={k('năm 2019')} text={C.d_vnNguon} y={760} />
    </>
  );
};

const c64: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b} cx={560} cy={480}>
        <g transform="translate(560 480)"><DoThiTang s={1.3} p={hien(t, b + 0.2, 2)} /></g>
      </NhomNay>
      <NhomNay t={t} at={k('Bác sĩ')} cx={1360} cy={480}>
        <g transform="translate(1360 450)"><BacSi s={1.3} /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={b + 0.4} x={560} y={720} text={C.d_khangTang} nen={DO} co={34} />
    <Nhan t={t} at={k('Bác sĩ') + 0.2} x={1360} y={720} text={C.d_bacSiChon} nen={XANH_LA} co={36} />
  </>
);

const c65: Bang = ({t, k}) => {
  const xs = [420, 960, 1500];
  const ts = [k('hết kháng sinh'), k('4 tuần'), k('xét nghiệm lại')];
  const ds = [C.d_hetThuoc, C.d_it4, C.d_xnLai];
  return (
    <>
      <Svg>
        <path d="M 300 470 H 1620" stroke="#d8c9a8" strokeWidth={10} strokeLinecap="round" />
        {xs.map((x, i) => (
          <circle key={i} cx={x} cy={470} r={26} fill={hien(t, ts[i]) > 0.5 ? [NAVY, CAM, XANH_LA][i] : '#efe6d6'} stroke="#fff" strokeWidth={6} />
        ))}
      </Svg>
      {ds.map((d, i) => (
        <Nhan key={i} t={t} at={ts[i]} x={xs[i]} y={380} text={d} nen={[NAVY, CAM, XANH_LA][i]} co={38} />
      ))}
      <The t={t} at={k('chắc chắn')} x={1180} y={560} w={640} h={120} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.d_sach} co={38} mau={XANH_LA} />
      </The>
    </>
  );
};

const c66: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b} text={C.d_cauHoi} y={220} co={52} />
    <The t={t} at={k('7')} x={300} y={300} w={460} h={230}>
      <div style={{fontSize: 110, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.d_so7}</div>
      <Chu text={C.d_thuNghiem} co={40} dam={700} mau={CHU_PHU} />
    </The>
    <The t={t} at={k('hơn 8.000')} x={820} y={300} w={800} h={230}>
      <div style={{fontSize: 96, fontWeight: 900, color: NAVY, lineHeight: 1}}>{C.d_hon8000}</div>
      <Chu text={C.d_nguoiKhoe} co={34} dam={700} mau={CHU_PHU} mt={10} />
    </The>
    <The t={t} at={k('giảm')} x={360} y={570} w={1200} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.d_giamNua} co={46} mau={XANH_LA} />
    </The>
    <Nguon t={t} at={k('Cochrane')} text={C.d_cochrane} y={740} />
  </>
);

const c67: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.d_khongVeKhong} y={250} co={58} />
    <Svg>
      <NhomNay t={t} at={k('nội soi')} cx={480} cy={540}>
        <g transform="translate(520 560)"><OngNoiSoi s={1.1} /></g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('viêm teo')} x={820} y={380} w={940} h={220}>
      <Chu text={C.d_theoDoi} co={42} />
    </The>
  </>
);

const c68: Bang = ({t, k}) => {
  const ts = [k('bỏ thuốc'), k('bớt ăn'), k('bớt thịt')];
  const ds = [C.d_boThuoc, C.d_botMan, C.d_botThit];
  const vat = [<ThuocLa key={0} s={1.2} t={t} />, <LoMuoi key={1} s={1.1} />, <XucXich key={2} s={1.2} />];
  return (
    <>
      <Svg>
        {ts.map((x, i) => (
          <NhomNay key={i} t={t} at={x} cx={460 + i * 500} cy={460}>
            <g transform={`translate(${460 + i * 500} 450)`}>{vat[i]}</g>
            <circle cx={460 + i * 500} cy={450} r={150} fill="none" stroke={DO} strokeWidth={12} opacity={0.85} />
            <path d={`M ${460 + i * 500 - 106} ${556} L ${460 + i * 500 + 106} ${344}`} stroke={DO} strokeWidth={12} opacity={0.85} />
          </NhomNay>
        ))}
      </Svg>
      {ts.map((x, i) => (
        <Nhan key={i} t={t} at={x + 0.2} x={460 + i * 500} y={690} text={ds[i]} nen={NAVY} co={38} />
      ))}
    </>
  );
};

const c69: Bang = ({t, k}) => {
  const ts = [k('xét nghiệm'), k('điều trị'), k('kiểm tra')];
  const ds = [C.d_buoc1, C.d_buoc2, C.d_buoc3];
  return (
    <>
      {ds.map((d, i) => (
        <The key={i} t={t} at={ts[i]} x={170 + i * 560} y={330} w={500} h={160} nen="#fffaf2" vien={[NAVY, CAM, XANH_LA][i]}>
          <Chu text={d} co={46} mau={[NAVY, CAM, XANH_LA][i]} />
        </The>
      ))}
      <Svg>
        {[0, 1].map((i) => (
          <MuiTen key={i} t={t} at={ts[i + 1] - 0.3} x1={680 + i * 560} y1={410} x2={720 + i * 560} y2={410} mau={CHU_PHU} w={7} d={0.3} />
        ))}
      </Svg>
      <Nhan t={t} at={k('chặn')} x={960} y={620} text={C.d_chanXa} nen={XANH_LA} co={48} />
    </>
  );
};

export const BANG_D5: Record<string, Bang> = {'c5-1': c51, 'c5-2': c52, 'c5-3': c53, 'c5-4': c54, 'c5-5': c55, 'c5-6': c56, 'c5-7': c57, 'c5-8': c58};
export const BANG_D6: Record<string, Bang> = {'c6-1': c61, 'c6-2': c62, 'c6-3': c63, 'c6-4': c64, 'c6-5': c65, 'c6-6': c66, 'c6-7': c67, 'c6-8': c68, 'c6-9': c69};
export {DauTich, KinhLup, Nguoi};
