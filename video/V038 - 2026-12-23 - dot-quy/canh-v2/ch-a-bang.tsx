/* Bảng cảnh của khe A: Chương 0 "Mở đầu", Chương 1 "Chuyện gì xảy ra trong não", Chương 7 "Hồi phục và lời kết" (màn kết).
   Giọng hình: ấm, chậm; tranh ẩn dụ nhiều hình, ít chữ. Mốc theo lời bằng k('cụm'). Chữ ở chu-a.ts. */
import type {ReactNode} from 'react';
import {ManKetNgang} from '../../src/dai';
import {CHU_A as C} from './chu-a';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {BanAnPhoiCanh, BatCom, BongLoi, DA, DiaMon, DienThoaiLon, DongHoLon, Dua, HuyHieu, MAU_BEFAST, MayChup, NguoiMat, NguoiTap, TamGiacCanhBao, TOC} from './vat-a';
import {Bui, NguoiDung, Phong, viTriTay} from './ve-giau';
import {CucMau, MachNao, MachVo, MAU_MAU, Nao, NAO_DAM, NAO_HONG, NHANH_MACH, diemTrenDuong} from './vat-nao';
import {CAM, CHU_PHU, DauTich, DO, FONT, KEM, MuiTen, NAVY, Nguoi, Nguon, NhomNay, Svg, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';

/** Dòng chữ tự do, tâm ở (x, y), hiện dần từ `at`, ẩn từ `anLuc` */
const Vb = ({t, at, x, y, text, co = 44, mau = NAVY, dam = 800, w = 1200, anLuc}: {t: number; at: number; x: number; y: number; text: string; co?: number; mau?: string; dam?: number; w?: number; anLuc?: number}) => {
  const p = hien(t, at, 0.5) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - co * 0.7, width: w, textAlign: 'center', fontFamily: FONT, fontWeight: dam, fontSize: co, lineHeight: 1.2, color: mau, whiteSpace: 'nowrap', opacity: p, transform: `translateY(${10 * (1 - p)}px)`}}>
      {text}
    </div>
  );
};

/** Nhãn viên thuốc nền màu */
const Pill = ({t, at, x, y, text, nen = NAVY, co = 38, anLuc}: {t: number; at: number; x: number; y: number; text: string; nen?: string; co?: number; anLuc?: number}) => {
  const p = hien(t, at, 0.35) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (p <= 0) return null;
  const s = nay(t, at, 0.45);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * s})`, opacity: p, background: nen, color: KEM, fontFamily: FONT, fontWeight: 800, fontSize: co, padding: '10px 28px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 6px 14px rgba(18,59,99,0.18)'}}>
      {text}
    </div>
  );
};

/* ===================== Chương 0 ===================== */
/** Ghế gỗ tựa lưng sau người ngồi (gốc ở chân ghế, giữa) */
const GheTua = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-78} y={-430} width={20} height={430} rx={8} fill="#94643a" />
    <rect x={58} y={-430} width={20} height={430} rx={8} fill="#94643a" />
    <rect x={-84} y={-440} width={168} height={34} rx={14} fill="#a8733f" />
    <rect x={-80} y={-436} width={160} height={8} rx={4} fill="#fff" opacity={0.2} />
    <rect x={-70} y={-330} width={140} height={16} rx={6} fill="#a8733f" />
    <rect x={-90} y={-190} width={180} height={26} rx={10} fill="#b17a45" />
  </g>
);

const c01: Bang = ({t, b, k}) => {
  const tThoi = k('thôi');
  const tXe = k('xệ');
  const tDua = k('đũa');
  const tTuong = k('tưởng');
  const xe = hien(t, tXe, 0.9);
  const SAN = 960;
  const S = 1.1;
  const nguoiKhac = [
    {x: 520, ao: '#c98fb0', toc: 'ba' as const, s: S},
    {x: 820, ao: '#e9a48e', toc: 'nu' as const, s: S},
    {x: 1090, ao: '#8fb3d9', toc: 'tre' as const, s: 0.92},
  ];
  // tay ông: đang gắp -> buông yếu sau khi đũa rơi
  const yeu = hien(t, tDua, 0.8);
  const tayOng: [number, number] = [20 - 10 * yeu, 120 - 85 * yeu];
  const tay = viTriTay(1, tayOng);
  const hx = 1380 + S * tay.hx;
  const hy = SAN + S * (tay.hy + 70);
  // đũa: trong tay -> rơi xuống mặt bàn, nảy nhẹ
  const u = clamp01((t - tDua) / 0.7);
  const roi = t < tDua ? 0 : u;
  const dx = hx - 40 - 60 * roi;
  const dy = hy + (742 - hy) * (roi * roi) - (u >= 1 ? 10 * Math.max(0, Math.sin(Math.min(Math.PI, (t - tDua - 0.7) * 9))) * Math.exp(-(t - tDua - 0.7) * 4) : 0);
  const gocDua = 35 + 62 * smooth(roi);
  const nhinNhau = hien(t, tTuong - 0.3, 0.5);
  return (
    <>
      <Svg op={hien(t, b, 0.6)}>
        <Phong t={t} buoi="toi" san={800} cuaSo={{x: 1470, y: 150, w: 330, h: 290}} den={960} tranh cay={false} dongHo />
        {nguoiKhac.map((n, i) => (
          <g key={i} transform={`translate(${n.x} ${SAN})`}>
            <GheTua s={n.s} />
            <NguoiDung s={n.s} ngoi ao={n.ao} quan="#5b6478" toc={n.toc} mat={t < tTuong ? 'vui' : 'binh'} tayT={[14, 10]} tayP={[14, 10]} dauNghieng={i === 2 ? 6 * nhinNhau : 4 * nhinNhau} tho={Math.sin(t * 1.3 + i)} />
          </g>
        ))}
        <g transform={`translate(1380 ${SAN})`}>
          <GheTua s={S} />
          <NguoiDung s={S} ngoi ao="#f0c777" quan="#6b5a4a" toc="ong" kinh mat={t < tThoi ? 'vui' : xe > 0.5 ? 'met' : 'binh'} xe={xe} tayT={[14, 10]} tayP={tayOng} dauNghieng={-4 * xe} tho={Math.sin(t * 1.1)} />
        </g>
        <g transform="translate(960 790)">
          <BanAnPhoiCanh nua={680} />
        </g>
        <g transform="translate(670 718)"><DiaMon loai="ca" t={t} /></g>
        <g transform="translate(955 712)"><DiaMon loai="rau" t={t} /></g>
        <g transform="translate(1235 714)"><DiaMon loai="canh" t={t} /></g>
        {[520, 820, 1090, 1380].map((x, i) => (
          <g key={x} transform={`translate(${x} 776)`}>
            <BatCom dua={i !== 3} s={i === 2 ? 0.9 : 1} />
          </g>
        ))}
        {/* đôi đũa của ông */}
        <g transform={`translate(${dx} ${dy}) rotate(${gocDua})`}>
          <rect x={-6} y={-82} width={9} height={164} rx={4.5} fill="#b97a4a" transform="rotate(-4)" />
          <rect x={6} y={-82} width={9} height={164} rx={4.5} fill="#c98c5a" transform="rotate(3)" />
        </g>
        <Bui t={t} so={16} x0={600} x1={1320} y0={220} y1={700} mau="#ffe9b8" r={3.5} op={0.7} seed={5} toc={8} />
      </Svg>
      <NhomNay t={t} at={tXe + 0.2} cx={1380} cy={SAN - S * 400} d={0.5}>
        <circle cx={1380} cy={SAN - S * 400} r={112} fill="none" stroke={DO} strokeWidth={7} strokeDasharray="20 12" opacity={0.85} />
      </NhomNay>
      <Svg op={hien(t, tTuong, 0.5)}>
        <g transform="translate(820 236)">
          <BongLoi w={430} h={104} duoi="trai" />
        </g>
      </Svg>
      <Vb t={t} at={tTuong + 0.15} x={820} y={246} text={C.a_chacMet} co={40} w={410} />
    </>
  );
};
const clamp = (v: number, m: number) => Math.max(0, Math.min(m, v));

const c02: Bang = ({t, b, k}) => {
  const tNhanRa = k('nhận');
  const tBs = k('bác');
  return (
    <>
      <Svg op={hien(t, b, 0.6)}>
        <g transform="translate(560 560)">
          <DongHoLon r={250} t={t - b} qua={hien(t, k('từng'), 6) * 0.45} />
        </g>
      </Svg>
      <Vb t={t} at={k('từng')} x={1260} y={330} text={C.a_tungPhut} co={62} w={820} />
      <Pill t={t} at={tNhanRa} x={1100} y={520} text={C.a_nhanRa} nen={XANH_LA} />
      <Pill t={t} at={k('gọi')} x={1420} y={620} text={C.a_goiKip} nen={CAM} />
      <Svg>
        <MuiTen t={t} at={tBs} x1={1260} y1={680} x2={1260} y2={770} mau={NAVY} w={7} d={0.6} />
      </Svg>
      <Pill t={t} at={tBs + 0.4} x={1260} y={830} text={C.a_nhieuLuaChon} nen={NAVY} co={42} />
    </>
  );
};

const c03: Bang = ({t, b, k}) => {
  const letters = ['B', 'E', 'F', 'A', 'S', 'T'];
  const t0 = k('BE-FAST');
  return (
    <>
      <Svg>
        {letters.map((l, i) => {
          const at = t0 + 0.25 + i * 0.22;
          const s = nay(t, at, 0.5);
          return (
            <g key={l} transform={`translate(${430 + i * 212} 520)`}>
              <circle r={92} fill="none" stroke="#d8c9a8" strokeWidth={7} strokeDasharray="16 14" opacity={hien(t, b + 0.4 + i * 0.15, 0.5) * (1 - hien(t, at, 0.2))} />
              <g transform={`scale(${0.7 + 0.3 * s})`} opacity={hien(t, at, 0.3)}>
                <HuyHieu chu={l} mau={MAU_BEFAST[l]} r={92} />
              </g>
            </g>
          );
        })}
      </Svg>
      <Vb t={t} at={b + 0.3} x={960} y={300} text={C.a_cachNho} co={60} anLuc={t0 - 0.1} />
      <Vb t={t} at={t0} x={960} y={300} text={C.a_befast} co={130} dam={900} />
      <Vb t={t} at={k('ai')} x={960} y={700} text={C.a_vaiPhut} co={52} mau={CAM} />
    </>
  );
};

/** Các điểm dừng trên con đường dẫn video (c0-4) */
const DUNG = [
  {x: 230, y: 470, chu: C.a_muc1, khoa: 'đột'},
  {x: 520, y: 640, chu: C.a_muc2, khoa: 'sáu'},
  {x: 810, y: 470, chu: C.a_muc3, khoa: 'vì'},
  {x: 1100, y: 640, chu: C.a_muc4, khoa: 'việc'},
  {x: 1390, y: 470, chu: C.a_muc5, khoa: 'đừng'},
  {x: 1660, y: 640, chu: C.a_muc6, khoa: 'ai'},
  {x: 1800, y: 470, chu: C.a_muc7, khoa: 'hành'},
];
const c04: Bang = ({t, b, e, k}) => {
  const pts = DUNG.map((d) => `${d.x} ${d.y}`).join(' L ');
  return (
    <>
      <Svg>
        <path d={`M 90 560 L ${pts} L 1880 560`} fill="none" stroke="#e8d3ae" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ve(t, b, e - b - 3)} />
        <path d={`M 90 560 L ${pts} L 1880 560`} fill="none" stroke="#fff6e4" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 20" opacity={0.9} />
        {DUNG.map((d, i) => {
          const at = k(d.khoa);
          const p = hien(t, at, 0.4);
          const s = nay(t, at, 0.5);
          return (
            <g key={i} transform={`translate(${d.x} ${d.y}) scale(${0.6 + 0.4 * s})`} opacity={p}>
              <circle r={36} fill={i === 1 ? CAM : NAVY} stroke={KEM} strokeWidth={8} />
              <text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#fff">{i + 1}</text>
            </g>
          );
        })}
      </Svg>
      {DUNG.map((d, i) => (
        <Vb key={i} t={t} at={k(d.khoa) + 0.15} x={Math.min(1660, Math.max(260, d.x))} y={d.y + (i % 2 === 0 ? -86 : 90)} text={d.chu} co={36} w={360} />
      ))}
    </>
  );
};

/* ===================== Chương 1 ===================== */
const NaoMach = ({t, p = 1, tac = -1, xam = 0, tx = 960, ty = 420, s = 1.15}: {t: number; p?: number; tac?: number; xam?: number; tx?: number; ty?: number; s?: number}) => (
  <g transform={`translate(${tx} ${ty}) scale(${s})`} opacity={p}>
    <Nao xam={xam} />
    <MachNao t={t} tac={tac} diemTac={0.72} />
    {tac >= 0 && (
      <g transform={`translate(${diemTrenDuong(NHANH_MACH[tac], 0.78)[0]} ${diemTrenDuong(NHANH_MACH[tac], 0.78)[1]})`}>
        <CucMau s={0.9} p={p} />
      </g>
    )}
  </g>
);

const c11: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NaoMach t={t} p={hien(t, b, 0.8)} tx={800} />
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={hien(t, k('oxy'), 0.5)} transform={`translate(${1250 + i * 8} ${340 + i * 125})`}>
          <circle r={56} fill="#8fb3d9" />
          <text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#fff">{i === 0 ? C.a_oxy : i === 1 ? C.a_duong : C.a_oxy}</text>
        </g>
      ))}
      <MuiTen t={t} at={k('oxy')} x1={1220} y1={480} x2={1000} y2={500} cong={-60} mau={NAVY} w={6} d={0.7} />
    </Svg>
    <Vb t={t} at={k('máu', 1)} x={1400} y={720} text={C.a_mauNuoi} co={46} w={780} />
  </>
);

const c12: Bang = ({t, b, k}) => {
  const t1 = k('chặn');
  const t2 = k('chảy');
  return (
    <>
      <Svg>
        <g opacity={hien(t, b, 0.7)}>
          <NaoMach t={t} tac={t > t1 ? 1 : -1} p={1} tx={520} ty={470} s={0.78} />
        </g>
        <g transform="translate(1380 480)" opacity={hien(t, t2 - 0.4, 0.6)}>
          <g transform="scale(0.78)">
            <Nao />
          </g>
          <g transform="translate(40 -40) scale(0.9)">
            <MachVo p={hien(t, t2, 0.8)} dai={170} w={20} />
          </g>
        </g>
      </Svg>
      <Vb t={t} at={b + 0.2} x={960} y={225} text={C.a_dotQuy} co={72} dam={900} w={700} />
      <Pill t={t} at={t1} x={520} y={790} text={C.a_biChan} nen={NAVY} co={36} />
      <Pill t={t} at={t2} x={1380} y={790} text={C.a_chayMau} nen={DO} co={36} />
      <Nguon t={t} at={b + 0.6} text={C.a_nguonNhlbi} y={868} />
    </>
  );
};

const c13: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NaoMach t={t} tac={1} p={hien(t, b, 0.6)} xam={hien(t, k('vùng'), 1.6) * 0.9} tx={760} />
    </Svg>
    <Vb t={t} at={b + 0.2} x={1430} y={330} text={C.a_nhoiMau} co={66} dam={900} w={640} mau={NAVY} />
    <Vb t={t} at={k('một')} x={1430} y={470} text={C.a_nhoiMauMo} co={34} w={760} mau={CHU_PHU} dam={700} />
    <Vb t={t} at={k('vùng')} x={1430} y={640} text={C.a_vungKhongNuoi} co={34} w={760} mau={DO} dam={700} />
  </>
);

const c14: Bang = ({t, b, k}) => {
  const tVo = k('vỡ');
  return (
    <>
      <Svg>
        <g transform="translate(560 520)">
          <g transform="scale(1.0)">
            <Nao />
            <g transform="translate(40 -30) scale(0.35)">
              <circle r={56} fill="none" stroke={DO} strokeWidth={14} />
            </g>
          </g>
        </g>
        <path d="M 600 480 L 1120 350" stroke="#c9b693" strokeWidth={5} strokeDasharray="10 12" opacity={hien(t, tVo - 0.5, 0.5)} />
        <path d="M 600 500 L 1120 700" stroke="#c9b693" strokeWidth={5} strokeDasharray="10 12" opacity={hien(t, tVo - 0.5, 0.5)} />
        <g opacity={hien(t, tVo - 0.4, 0.7)}>
          <circle cx={1420} cy={520} r={290} fill={NAO_HONG} stroke={NAO_DAM} strokeWidth={10} />
          <g transform="translate(1420 440) scale(1.25)">
            <MachVo p={hien(t, tVo + 0.2, 1.2)} dai={300} w={30} />
          </g>
        </g>
      </Svg>
      <Vb t={t} at={b + 0.2} x={960} y={225} text={C.a_xuatHuyet} co={66} dam={900} w={800} />
      <Vb t={t} at={tVo} x={1420} y={870} text={C.a_xuatHuyetMo} co={38} w={700} mau={CHU_PHU} dam={700} />
      <Vb t={t} at={k('làm')} x={560} y={800} text={C.a_tonThuong} co={34} w={640} mau={DO} dam={700} />
    </>
  );
};

const c15: Bang = ({t, b, k}) => {
  const tTac = k('gần');
  const tBe = k('nhìn');
  const tChup = k('chỉ');
  const X0 = 360;
  const W = 1200;
  const phanTac = 0.89;
  return (
    <>
      <Vb t={t} at={tTac} x={960} y={330} text={C.a_so90} co={130} dam={900} mau={CAM} w={900} />
      <Svg>
        <g opacity={hien(t, tTac, 0.5)}>
          <rect x={X0} y={470} width={W} height={84} rx={42} fill="#f0e0cc" />
          <rect x={X0} y={470} width={W * phanTac * ve(t, tTac, 1.3)} height={84} rx={42} fill={NAO_DAM} />
          <rect x={X0 + W * phanTac} y={470} width={W * (1 - phanTac) * hien(t, k('phần'), 0.6)} height={84} rx={0} fill={MAU_MAU} />
        </g>
      </Svg>
      <Vb t={t} at={tTac + 0.4} x={X0 + 480} y={600} text={C.a_tacMach} co={38} w={560} mau={NAVY} dam={700} />
      <Vb t={t} at={k('phần')} x={X0 + W - 120} y={600} text={C.a_conLai} co={34} w={420} mau={DO} dam={700} />
      <Svg>
        <g transform="translate(560 800)" opacity={hien(t, tChup, 0.6)}>
          <MayChup s={0.62} vao={ve(t, tChup + 0.4, 1.5)} />
        </g>
      </Svg>
      <Vb t={t} at={tBe} x={1260} y={760} text={C.a_khongPhanBiet} co={38} w={820} mau={CHU_PHU} dam={700} />
      <Vb t={t} at={tChup} x={1260} y={830} text={C.a_chupNao} co={38} w={820} mau={NAVY} dam={800} />
      <Vb t={t} at={k('cách')} x={960} y={225} text={C.a_haiCach} co={46} w={1300} mau={NAVY} />
      <Nguon t={t} at={b + 0.6} text={C.a_nguonNhlbi} y={882} />
    </>
  );
};

const c16: Bang = ({t, b, k}) => {
  const tHet = k('tự');
  const tTia = b + 0.2;
  const tCanh = k('theo');
  const chan = 1 - hien(t, tHet, 0.9);
  return (
    <>
      <Svg>
        <g transform="translate(960 540)">
          <path d="M -700 0 L 700 0" stroke="#f0a59b" strokeWidth={70} strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const u = (((t * 0.28 + i / 10) % 1) + 1) % 1;
            const x = -690 + 1380 * u;
            const bi = x > -120 && chan > 0.2 ? -120 : x;
            return <circle key={i} cx={Math.min(x, chan > 0.2 ? -130 : x)} cy={0} r={16} fill={MAU_MAU} opacity={bi === x ? 0.95 : 0.9} />;
          })}
          <g transform="translate(-60 0) scale(1.7)" opacity={chan}>
            <CucMau p={1} />
          </g>
        </g>
        <g transform="translate(1500 300)" opacity={hien(t, tTia, 0.5) * (chan > 0.3 ? 1 : 0.35)}>
          <NguoiMat s={0.8} xe={chan} ao="#f0c777" />
        </g>
        <g transform="translate(540 810)" opacity={hien(t, tCanh, 0.6)}>
          <TamGiacCanhBao s={1.4} />
        </g>
      </Svg>
      <Vb t={t} at={tTia} x={700} y={260} text={C.a_tia} co={58} dam={900} w={1100} />
      <Vb t={t} at={tHet} x={1500} y={520} text={C.a_tiaMo} co={36} w={560} mau={CHU_PHU} dam={700} />
      <Vb t={t} at={tCanh} x={1100} y={790} text={C.a_canhBao} co={46} w={1000} mau={CAM} dam={900} />
      <Nguon t={t} at={tCanh} text={C.a_nguonCdc} y={880} />
    </>
  );
};

/* ===================== Chương 7 ===================== */
const c71: Bang = ({t, b, k}) => {
  const tVl = k('nhà');
  const tHd = k('hoạt');
  const tNn = k('ngôn');
  return (
    <>
      <Svg>
        <rect x={120} y={700} width={1680} height={34} rx={17} fill="#e8d3ae" />
        <g transform="translate(520 590)" opacity={hien(t, Math.min(tVl, b + 0.8), 0.7)}>
          <NguoiTap s={1.5} gio={0.2 + 0.2 * Math.sin(t * 1.4)} />
        </g>
        <g transform="translate(960 590)" opacity={hien(t, tHd, 0.7)}>
          <NguoiTap s={1.5} ao="#a9cfa4" gio={0.7} />
          <g transform="translate(120 -130)">
            <rect x={-26} y={-20} width={52} height={50} rx={10} fill="#fffaf2" stroke="#e1cfae" strokeWidth={5} />
            <path d="M 26 -6 C 46 -6, 46 20, 26 20" fill="none" stroke="#e1cfae" strokeWidth={6} />
          </g>
        </g>
        <g transform="translate(1400 590)" opacity={hien(t, tNn, 0.7)}>
          <NguoiTap s={1.5} ao="#8fb3d9" />
          <g transform="translate(120 -240)">
            <BongLoi w={230} h={96} duoi="trai" />
            <text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={CAM}>A · Ơ · Ô</text>
          </g>
        </g>
      </Svg>
      <Vb t={t} at={b + 0.2} x={960} y={240} text={C.a_phucHoi} co={62} dam={900} w={900} />
      <Pill t={t} at={tVl} x={520} y={800} text={C.a_vatLy} nen={NAVY} co={34} />
      <Pill t={t} at={tHd} x={960} y={800} text={C.a_hoatDong} nen={XANH_LA} co={34} />
      <Pill t={t} at={tNn} x={1400} y={800} text={C.a_ngonNgu} nen={CAM} co={34} />
      <Nguon t={t} at={b + 0.6} text={C.a_nguonRec} y={880} />
    </>
  );
};

const c72: Bang = ({t, b, k}) => {
  const tVl = b + 0.2;
  const tNn = k('ngôn');
  return (
    <>
      <Svg>
        <g transform="translate(560 560)" opacity={hien(t, tVl, 0.6)}>
          <g transform="scale(2.0)">
            <NguoiTap gio={0.3 + 0.7 * Math.abs(Math.sin(t * 1.1))} />
          </g>
          <MuiTen t={t} at={tVl + 0.4} x1={-200} y1={-120} x2={-280} y2={-270} cong={-50} mau={CAM} w={7} d={0.6} />
        </g>
        <g transform="translate(1400 560)" opacity={hien(t, tNn, 0.6)}>
          <g transform="scale(1.6)"><BongLoi w={300} h={110} duoi="trai" /></g>
          <text x={0} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={NAVY}>Xin chào</text>
          <g transform="translate(-40 160)" opacity={hien(t, k('cải'), 0.6)}>
            <circle r={44} fill="#f6e7c8" stroke="#e1cfae" strokeWidth={5} />
            <path d="M -20 0 C -20 -22, 20 -22, 20 0 M -12 12 H 12" stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        </g>
      </Svg>
      <Vb t={t} at={tVl + 0.3} x={560} y={830} text={C.a_coKhoe} co={40} w={700} />
      <Vb t={t} at={tNn} x={1400} y={820} text={C.a_hocLai} co={40} w={640} mau={CAM} />
      <Vb t={t} at={k('cải')} x={1400} y={880} text={C.a_triNho} co={34} w={640} mau={CHU_PHU} dam={700} />
    </>
  );
};

const c73: Bang = ({t, b, k}) => {
  const tTuan = k('vài');
  const tAi = k('có người');
  const pts: [number, number][] = [[140, 700], [560, 620], [1000, 700], [1400, 560], [1820, 600]];
  const duong = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  return (
    <>
      <Svg>
        <path d={duong} fill="none" stroke="#e8d3ae" strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ve(t, b, 6)} />
        {[
          {p: pts[1], chu: C.a_tuan, at: tTuan},
          {p: pts[2], chu: C.a_thang, at: k('vài', 1)},
          {p: pts[3], chu: C.a_nam, at: k('vài', 2)},
        ].map((m, i) => (
          <g key={i} transform={`translate(${m.p[0]} ${m.p[1]})`} opacity={hien(t, m.at, 0.5)}>
            <circle r={26} fill={NAVY} stroke={KEM} strokeWidth={7} />
          </g>
        ))}
        <g transform={`translate(${140 + 1500 * ve(t, b + 0.5, 9) * 0.4} 540)`}>
          <NguoiTap s={0.9} ao="#e9a48e" />
        </g>
      </Svg>
      <Vb t={t} at={tTuan} x={560} y={705} text={C.a_tuan} co={38} w={280} />
      <Vb t={t} at={k('vài', 1)} x={1000} y={790} text={C.a_thang} co={38} w={280} />
      <Vb t={t} at={k('vài', 2)} x={1400} y={650} text={C.a_nam} co={38} w={280} />
      <Vb t={t} at={tAi} x={560} y={270} text={C.a_hoanToan} co={42} w={780} mau={XANH_LA} />
      <Vb t={t} at={k('còn')} x={1360} y={270} text={C.a_lauDai} co={42} w={780} mau={CAM} />
      <Vb t={t} at={k('mỗi')} x={960} y={875} text={C.a_moiNguoi} co={52} dam={900} />
      <Vb t={t} at={k('sự')} x={960} y={930} text={C.a_kienNhan} co={36} mau={CHU_PHU} dam={700} w={1000} />
    </>
  );
};

const c74: Bang = ({t, b, k}) => {
  const tSom = k('điều trị');
  return (
    <>
      <Svg>
        <circle cx={960} cy={760} r={420} fill="#fbe3c4" opacity={0.7 * hien(t, tSom, 1.5)} />
        <path d="M 160 760 L 1760 760" stroke="#e8d3ae" strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ve(t, b, 3)} />
        {[
          {x: 360, chu: C.a_nhanBiet, ic: 'mat', at: k('nhận')},
          {x: 960, chu: C.a_goi115, ic: 'dt', at: k('gọi')},
          {x: 1560, chu: C.a_dieuTri, ic: 'nao', at: tSom + 0.2},
        ].map((m, i) => (
          <g key={i} transform={`translate(${m.x} 560)`} opacity={hien(t, m.at, 0.5)}>
            <circle r={110} fill="#fffaf2" stroke="#e1cfae" strokeWidth={6} />
            {m.ic === 'mat' && (
              <g>
                <path d="M -60 0 Q 0 -50 60 0 Q 0 50 -60 0 Z" fill="#fff" stroke={NAVY} strokeWidth={7} />
                <circle r={20} fill={NAVY} />
              </g>
            )}
            {m.ic === 'dt' && <DienThoaiLon s={0.5} so={C.a_so115} />}
            {m.ic === 'nao' && <Nao s={0.32} />}
          </g>
        ))}
        <MuiTen t={t} at={k('gọi')} x1={480} y1={560} x2={830} y2={560} mau={CAM} w={7} d={0.6} />
        <MuiTen t={t} at={tSom + 0.2} x1={1080} y1={560} x2={1430} y2={560} mau={CAM} w={7} d={0.6} />
      </Svg>
      <Vb t={t} at={k('nhận')} x={360} y={720} text={C.a_nhanBiet} co={40} w={340} />
      <Vb t={t} at={k('gọi')} x={960} y={720} text={C.a_goi115} co={40} w={340} />
      <Vb t={t} at={tSom + 0.2} x={1560} y={720} text={C.a_dieuTri} co={40} w={340} />
      <Vb t={t} at={tSom} x={960} y={285} text={C.a_cangSom} co={58} dam={900} w={1200} />
      <Vb t={t} at={k('cơ')} x={960} y={860} text={C.a_coHoi} co={44} w={1200} mau={CAM} />
    </>
  );
};

const c75: Bang = ({t, b, k}) => {
  const ds = [
    {l: 'B', chu: C.a_t, kh: 'thăng'},
    {l: 'E', chu: C.a_e, kh: 'mắt'},
    {l: 'F', chu: C.a_f, kh: 'khuôn'},
    {l: 'A', chu: C.a_a, kh: 'cánh'},
    {l: 'S', chu: C.a_s, kh: 'lời'},
    {l: 'T', chu: C.a_tg, kh: 'thời'},
  ];
  const tBef = k('BE-FAST');
  return (
    <>
      <Vb t={t} at={tBef} x={960} y={250} text={C.a_befast} co={92} dam={900} w={800} />
      <Svg>
        {ds.map((d, i) => {
          const at = k(d.kh);
          const s = nay(t, at, 0.5);
          return (
            <g key={d.l} transform={`translate(${290 + i * 268} 520) scale(${0.75 + 0.25 * s})`} opacity={hien(t, at, 0.35)}>
              <HuyHieu chu={d.l} mau={MAU_BEFAST[d.l]} r={92} />
            </g>
          );
        })}
      </Svg>
      {ds.map((d, i) => (
        <Vb key={d.l} t={t} at={k(d.kh) + 0.1} x={290 + i * 268} y={690} text={d.chu} co={34} w={250} />
      ))}
    </>
  );
};

const c76: Bang = ({t, b, k}) => {
  const tSe = k('chia');
  return (
    <>
      <Svg>
        <g transform="translate(560 560)">
          {[
            {x: -170, ao: '#cfc9c2', tuoi: 'gia' as const},
            {x: 0, ao: '#e9a48e', tuoi: 'tre' as const},
            {x: 170, ao: '#8fb3d9', tuoi: 'tre' as const},
          ].map((n, i) => (
            <g key={i} transform={`translate(${n.x} ${i === 1 ? 20 : 0}) scale(${i === 1 ? 0.9 : 1.05})`} opacity={hien(t, b + 0.2 + i * 0.3, 0.6)}>
              <NguoiMat s={0.8} ao={n.ao} tuoi={n.tuoi} />
            </g>
          ))}
        </g>
        <g transform="translate(1300 560)" opacity={hien(t, tSe, 0.6)}>
          <DienThoaiLon s={1.2} so={C.a_so115} />
        </g>
        <MuiTen t={t} at={tSe + 0.3} x1={820} y1={560} x2={1180} y2={560} mau={CAM} w={8} d={0.8} />
        <MuiTen t={t} at={tSe + 0.6} x1={1420} y1={300} x2={1700} y2={300} cong={-40} mau={XANH_LA} w={7} d={0.6} />
      </Svg>
      <Vb t={t} at={tSe} x={960} y={250} text={C.a_chiaSe} co={62} dam={900} w={1000} />
      <Vb t={t} at={k('nhất')} x={960} y={880} text={C.a_ongBa} co={44} w={1000} mau={CAM} />
    </>
  );
};

const c77: Bang = ({t, b, e, k}) => (
  <>
    <Svg>
      <g transform="translate(960 420)">
        <circle r={190} fill="#fbe3c4" opacity={hien(t, b, 1.2)} />
        <g transform="scale(0.75)" opacity={hien(t, b, 1.2)}>
          <Nao />
        </g>
        <g transform="translate(150 -110)" opacity={hien(t, b + 0.8, 0.6)}>
          <DauTich x={0} y={0} r={46} dung />
        </g>
      </g>
    </Svg>
    <Vb t={t} at={b + 0.3} x={960} y={720} text={C.a_loiKet} co={60} dam={900} w={1200} />
    <Vb t={t} at={k('follow')} x={960} y={810} text={C.a_moi} co={40} w={1200} mau={CAM} />
    <ManKetNgang t={t} at={e - 2.45} loiKet={C.a_loiKet} moi={C.a_moi} />
  </>
);

export const BANG_A0: Record<string, Bang> = {'c0-1': c01, 'c0-2': c02, 'c0-3': c03, 'c0-4': c04};
export const BANG_A1: Record<string, Bang> = {'c1-1': c11, 'c1-2': c12, 'c1-3': c13, 'c1-4': c14, 'c1-5': c15, 'c1-6': c16};
export const BANG_A7: Record<string, Bang> = {'c7-1': c71, 'c7-2': c72, 'c7-3': c73, 'c7-4': c74, 'c7-5': c75, 'c7-6': c76, 'c7-7': c77};

// Giữ import không dùng khỏi lỗi lint nếu bảng đổi: các hằng này dùng trong cảnh ở trên.
export type {ReactNode};
export const _dung = {DA, TOC, MAU_MAU, Dua};
