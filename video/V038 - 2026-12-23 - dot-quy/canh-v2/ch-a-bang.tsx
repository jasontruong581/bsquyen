/* Bảng cảnh của khe A: Chương 0 "Mở đầu", Chương 1 "Chuyện gì xảy ra trong não", Chương 7 "Hồi phục và lời kết" (màn kết).
   Giọng hình: ấm, chậm; cảnh có bối cảnh thật (phòng, phòng tập), não chi tiết có mạch, thẻ thông tin có biểu tượng.
   Mốc theo lời bằng k('cụm'). Chữ ở chu-a.ts. Bộ vẽ dùng chung ở ve-giau.tsx, vat-nao.tsx; vật riêng ở vat-a.tsx. */
import type {ReactNode} from 'react';
import {ManKetNgang} from '../../src/dai';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CHU_A as C} from './chu-a';
import {
  BanAnPhoiCanh, BatCom, BenhVienNho, BongLoi, DauNghieng, DiaMon, DienThoaiLon, DongHoLon, IconBefast, KhungThe, MachCat, MAU_BEFAST, MayChupCT,
  TamGiacCanhBao, TeBaoTK, TheChuBefast, ThanhSongSong,
} from './vat-a';
import {CucMau, MachNao, MachVo, Nao, NHANH_MACH, diemTrenDuong} from './vat-nao';
import {CAM, CHU_PHU, DauTich, DO, FONT, KEM, MuiTen, NAVY, Nguon, NhomNay, Svg, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';
import {Be, Bui, DauNguoi, HaoQuang, NguoiDung, NhanMinhHoa, Phong, TheThongTin, ngau, viTriTay} from './ve-giau';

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

/** Chữ BE-FAST nhiều màu (HTML), tâm (x, y) */
const ChuBefast = ({t, at, x, y, co = 120, anLuc}: {t: number; at: number; x: number; y: number; co?: number; anLuc?: number}) => {
  const p = hien(t, at, 0.5) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (p <= 0) return null;
  const s = nay(t, at, 0.55);
  const chu = ['B', 'E', '-', 'F', 'A', 'S', 'T'];
  return (
    <div style={{position: 'absolute', left: x - 600, top: y - co * 0.7, width: 1200, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: co, lineHeight: 1.2, opacity: p, transform: `scale(${0.85 + 0.15 * s})`, letterSpacing: 4, textShadow: '0 6px 0 rgba(90,61,34,0.10)'}}>
      {chu.map((c, i) => (
        <span key={i} style={{color: c === '-' ? NAVY : MAU_BEFAST[c]}}>{c}</span>
      ))}
    </div>
  );
};

/** Huy chương tròn chứa chân dung (người từ ngực lên), tâm gốc, bán kính r */
const HuyChuong = ({r = 200, children, nen = '#fbe3c4', id}: {r?: number; children: ReactNode; nen?: string; id: string}) => (
  <g>
    <defs>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
    </defs>
    <circle r={r + 16} cy={10} fill="#3a2614" opacity={0.12} />
    <circle r={r + 12} fill="#fffdf8" />
    <g clipPath={`url(#${id})`}>
      <circle r={r} fill={nen} />
      <circle r={r} cy={-r * 0.5} fill="#fff" opacity={0.25} />
      {children}
    </g>
    <circle r={r} fill="none" stroke="#efe2cb" strokeWidth={5} />
  </g>
);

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
            <NguoiDung s={n.s} ngoi ao={n.ao} quan="#5b6478" toc={n.toc} mat={t < tTuong ? 'vui' : 'binh'} tayT={[10, 48]} tayP={[10, 48]} dauNghieng={i === 2 ? 6 * nhinNhau : 4 * nhinNhau} tho={Math.sin(t * 1.3 + i)} />
          </g>
        ))}
        <g transform={`translate(1380 ${SAN})`}>
          <GheTua s={S} />
          <NguoiDung s={S} ngoi ao="#f0c777" quan="#6b5a4a" toc="ong" kinh mat={t < tThoi ? 'vui' : xe > 0.5 ? 'met' : 'binh'} xe={xe} tayT={[10, 48]} tayP={tayOng} dauNghieng={-4 * xe} tho={Math.sin(t * 1.1)} />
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

/** Đồng hồ treo tường có vành gỗ và bóng */
const DongHoTuong = ({r, t, qua}: {r: number; t: number; qua: number}) => (
  <g>
    <circle r={r + 30} cy={14} fill="#3a2614" opacity={0.14} />
    <circle r={r + 26} fill="url(#vg-go)" />
    <circle r={r + 26} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={6} strokeDasharray={`${r * 1.4} ${r * 8}`} transform="rotate(-150)" />
    <DongHoLon r={r} t={t} qua={qua} />
    <path d={`M ${-r * 0.7} ${-r * 0.55} A ${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.2} ${-r * 0.86}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** Một bước trong chuỗi (SVG): khung thẻ, biểu tượng tròn màu, chữ */
const BuocChuoi = ({x, y, w = 760, mau, text, children, p}: {x: number; y: number; w?: number; mau: string; text: string; children: ReactNode; p: number}) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x + 24 * (1 - p)} ${y})`} opacity={p}>
      <KhungThe w={w} h={124} />
      <rect x={0} y={0} width={16} height={124} rx={8} fill={mau} />
      <g transform="translate(86 62)">
        <circle r={46} fill={mau} />
        <circle r={46} fill="#fff" opacity={0.12} cy={-10} />
        {children}
      </g>
      <text x={156} y={76} fontFamily={FONT} fontWeight={900} fontSize={42} fill={NAVY}>{text}</text>
    </g>
  );
};

const c02: Bang = ({t, b, k}) => {
  const tTung = k('từng');
  const tNhan = k('nhận');
  const tGoi = k('gọi');
  const tBs = k('bác');
  const thu = smooth(clamp01((t - tTung + 0.2) / 0.8));
  const mx = 960 + (250 - 960) * thu;
  const my = 470 + (250 - 470) * thu;
  const ms = 1 - 0.52 * thu;
  return (
    <>
      <Svg op={hien(t, b, 0.5)}>
        <Phong t={t} buoi="toi" san={850} cuaSo={null} den={960} tranh cay mo={0.42} />
        <g opacity={hien(t, tTung, 0.6)}>
          <g transform="translate(560 590)">
            <DongHoTuong r={210} t={t - b} qua={hien(t, tTung, 5) * 0.4} />
          </g>
        </g>
        <g transform={`translate(${mx} ${my}) scale(${ms})`}>
          <HuyChuong r={210} id="a-hc-c02">
            <g transform="translate(0 1010) scale(2.1)">
              <NguoiDung ao="#f0c777" toc="ong" kinh mat="met" xe={1} tayT={[10, 4]} tayP={[10, 4]} tho={Math.sin(t * 1.2)} />
            </g>
          </HuyChuong>
          <circle r={232} fill="none" stroke={DO} strokeWidth={8} strokeDasharray="22 14" opacity={0.75 * (1 - thu)} transform={`rotate(${t * 12})`} />
        </g>
        <BuocChuoi x={1000} y={360} mau={XANH_LA} text={C.a_nhanRa} p={hien(t, tNhan, 0.4)}>
          <IconBefast chu="E" w={6} />
        </BuocChuoi>
        <BuocChuoi x={1000} y={530} mau={CAM} text={C.a_goiKip} p={hien(t, tGoi, 0.4)}>
          <g transform="scale(0.24)"><DienThoaiLon so="" /></g>
        </BuocChuoi>
        <BuocChuoi x={1000} y={700} mau={NAVY} text={C.a_nhieuLuaChon} w={820} p={hien(t, tBs, 0.4)}>
          <g transform="translate(0 30) scale(0.24)"><BenhVienNho /></g>
        </BuocChuoi>
        {[0, 1].map((i) => (
          <g key={i} opacity={hien(t, i === 0 ? tGoi : tBs, 0.4)} transform={`translate(1086 ${492 + i * 170})`}>
            <path d="M -14 -6 L 0 8 L 14 -6" stroke={CHU_PHU} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </Svg>
      <Vb t={t} at={b + 0.3} x={960} y={790} text={C.a_coTheDotQuy} co={56} dam={900} mau={DO} w={900} anLuc={tTung - 0.3} />
      <Vb t={t} at={tTung} x={1400} y={250} text={C.a_tungPhut} co={58} dam={900} w={840} />
    </>
  );
};

const c03: Bang = ({t, b, k}) => {
  const letters = ['B', 'E', 'F', 'A', 'S', 'T'];
  const ten = [C.a_t, C.a_e, C.a_f, C.a_a, C.a_s, C.a_tg];
  const t0 = k('BE-FAST');
  const tAi = k('ai');
  return (
    <>
      <Svg>
        <HaoQuang x={960} y={560} r={760} op={0.55 * hien(t, b, 1)} />
        <g opacity={hien(t, b + 0.2, 0.6)} transform="translate(150 370)">
          <KhungThe w={1620} h={440} />
        </g>
        {letters.map((l, i) => {
          const at = t0 + 0.2 + i * 0.2;
          const s = nay(t, at, 0.5);
          const x = 960 + (i - 2.5) * 262;
          const nhun = 4 * Math.sin(t * 2 + i);
          return (
            <g key={l}>
              <g transform={`translate(${x} 560)`} opacity={hien(t, b + 0.4 + i * 0.12, 0.5) * (1 - hien(t, at, 0.2))}>
                <rect x={-100} y={-125} width={200} height={250} rx={26} fill="none" stroke="#d8c9a8" strokeWidth={5} strokeDasharray="16 12" />
              </g>
              <g transform={`translate(${x} ${560 + nhun * hien(t, at + 0.6, 0.5)}) scale(${0.7 + 0.3 * s})`} opacity={hien(t, at, 0.3)}>
                <TheChuBefast chu={l} mau={MAU_BEFAST[l]} w={200} />
              </g>
            </g>
          );
        })}
      </Svg>
      {letters.map((l, i) => (
        <Vb key={l} t={t} at={t0 + 0.35 + i * 0.2} x={960 + (i - 2.5) * 262} y={735} text={ten[i]} co={i === 5 ? 28 : 32} w={250} />
      ))}
      <Vb t={t} at={b + 0.3} x={960} y={275} text={C.a_cachNho} co={58} dam={900} anLuc={t0 - 0.1} />
      <ChuBefast t={t} at={t0} x={960} y={270} co={120} />
      <Pill t={t} at={tAi} x={960} y={872} text={C.a_vaiPhut} nen={CAM} co={40} />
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
/** Biểu tượng nhỏ của từng mục (trong vòng tròn r 34) */
const IconMuc = ({i}: {i: number}) => {
  if (i === 0) return <g transform="translate(0 -4) scale(0.13)"><Nao /></g>;
  if (i === 1) return <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={NAVY}>BE</text>;
  if (i === 2) return <g transform="scale(0.62)"><IconBefast chu="T" mau={NAVY} w={7} /></g>;
  if (i === 3) return <g transform="scale(0.17)"><DienThoaiLon so="" /></g>;
  if (i === 4) return <DauTich x={0} y={0} r={22} dung={false} />;
  if (i === 5) return <path d="M 0 16 C -26 -2, -20 -22, -8 -22 C -2 -22, 0 -16, 0 -14 C 0 -16, 2 -22, 8 -22 C 20 -22, 26 -2, 0 16 Z" fill={DO} />;
  return (
    <g>
      <path d="M 0 18 V -6" stroke={XANH_LA} strokeWidth={5} strokeLinecap="round" />
      <path d="M 0 -2 C -18 -4, -22 -18, -20 -22 C -8 -22, 0 -14, 0 -2 Z M 0 -8 C 16 -10, 22 -22, 20 -26 C 8 -26, 0 -20, 0 -8 Z" fill="#6aa35f" />
    </g>
  );
};
const c04: Bang = ({t, b, e, k}) => {
  const pts: [number, number][] = [[90, 560], ...DUNG.map((d) => [d.x, d.y] as [number, number]), [1880, 560]];
  const duong = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  const tien = ve(t, b, e - b - 3);
  const [wx, wy] = diemTrenDuong(pts, Math.max(0.02, tien * 0.97));
  return (
    <>
      <Svg>
        {/* đồi xa */}
        <path d="M 0 760 C 300 640, 620 700, 900 660 C 1200 610, 1500 690, 1920 640 L 1920 1080 L 0 1080 Z" fill="#e5ead2" opacity={0.75} />
        <path d="M 0 840 C 360 760, 760 820, 1100 790 C 1400 760, 1700 820, 1920 790 L 1920 1080 L 0 1080 Z" fill="#dde6c8" opacity={0.7} />
        {[110, 810, 1390, 1880].map((x, i) => (
          <g key={i} transform={`translate(${x} ${840 + (i % 2) * 30})`} opacity={0.8}>
            <rect x={-5} y={-40} width={10} height={40} fill="#a07a55" />
            <circle cy={-60} r={30} fill={i % 2 ? '#8cc07a' : '#7fb36f'} />
          </g>
        ))}
        {/* con đường */}
        <path d={duong} fill="none" stroke="#cdb48f" strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tien} />
        <path d={duong} fill="none" stroke="#ecdcbc" strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tien} />
        <path d={duong} fill="none" stroke="#fff8ea" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="14 18" opacity={0.9 * hien(t, b + (e - b - 3), 0.6)} />
        {DUNG.map((d, i) => {
          const at = k(d.khoa);
          const p = hien(t, at, 0.4);
          const s = nay(t, at, 0.5);
          const len = i % 2 === 0 ? -1 : 1;
          return (
            <g key={i} opacity={p}>
              <g transform={`translate(${d.x} ${d.y}) scale(${0.6 + 0.4 * s})`}>
                <ellipse cy={6} rx={34} ry={9} fill="url(#vg-bong)" />
                <circle r={30} fill={i === 1 ? CAM : NAVY} stroke={KEM} strokeWidth={7} />
                <text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#fff">{i + 1}</text>
              </g>
              <g transform={`translate(${d.x + 58} ${d.y + len * 2}) scale(${0.6 + 0.4 * s})`}>
                <circle r={36} fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} />
                <IconMuc i={i} />
              </g>
            </g>
          );
        })}
        {/* người đi trên đường */}
        <g transform={`translate(${wx} ${wy + 6})`} opacity={hien(t, b + 0.3, 0.5)}>
          <NguoiDung s={0.2} ao="#e9a48e" toc="nu" tayT={[18 + 14 * Math.sin(t * 6), 10]} tayP={[18 - 14 * Math.sin(t * 6), 10]} />
        </g>
      </Svg>
      {DUNG.map((d, i) => (
        <Vb key={i} t={t} at={k(d.khoa) + 0.15} x={Math.min(1660, Math.max(260, d.x))} y={d.y + (i % 2 === 0 ? -86 : 96)} text={d.chu} co={36} w={360} />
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

/** Kính lúp tròn (vòng phóng to) có nội dung cắt theo vòng, tâm (x, y) */
const KinhLup = ({x, y, r, id, children, p = 1, nen = '#fbe6df'}: {x: number; y: number; r: number; id: string; children: ReactNode; p?: number; nen?: string}) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * p})`} opacity={p}>
      <defs>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
      </defs>
      <circle r={r + 18} cy={14} fill="#3a2614" opacity={0.14} />
      <circle r={r + 14} fill="#fffdf8" />
      <g clipPath={`url(#${id})`}>
        <circle r={r} fill={nen} />
        {children}
        <circle r={r} cy={-r * 0.7} fill="#fff" opacity={0.18} />
      </g>
      <circle r={r + 7} fill="none" stroke="#e8d3ae" strokeWidth={8} />
    </g>
  );
};

/** Đường nối nét đứt từ điểm trên vật tới vòng kính lúp */
const NoiLup = ({x1, y1, x2, y2, r, p}: {x1: number; y1: number; x2: number; y2: number; r: number; p: number}) => {
  const g = Math.atan2(y2 - y1, x2 - x1);
  const vuong = Math.PI / 2;
  return (
    <g opacity={p} stroke="#c9b693" strokeWidth={4} strokeDasharray="10 10">
      <circle cx={x1} cy={y1} r={16} fill="none" stroke="#c9b693" strokeDasharray="0" />
      <line x1={x1} y1={y1} x2={x2 + r * Math.cos(g + vuong)} y2={y2 + r * Math.sin(g + vuong)} />
      <line x1={x1} y1={y1} x2={x2 + r * Math.cos(g - vuong)} y2={y2 + r * Math.sin(g - vuong)} />
    </g>
  );
};

const c11: Bang = ({t, b, k}) => {
  const tOxy = k('oxy');
  const tDuong = k('đường');
  const tLon = k('động');
  const tNho = k('nhỏ');
  const pLup = hien(t, Math.min(tOxy, b + 1.2), 0.6);
  return (
    <>
      <Svg>
        <g transform="translate(620 470)" opacity={hien(t, b, 0.8)}>
          <DauNghieng />
          <g transform="scale(0.95)">
            <Nao />
            <MachNao t={t} />
          </g>
        </g>
        <NoiLup x1={660} y1={340} x2={1420} y2={460} r={250} p={pLup} />
        <KinhLup x={1420} y={460} r={250} id="a-lup-c11" p={pLup}>
          <g transform="translate(-300 0)">
            <MachCat t={t} dai={600} r={42} />
          </g>
          {[[-150, -150, 20], [100, -160, -30], [-80, 150, 160], [150, 140, 200], [-230, 70, 120], [230, -40, -100]].map(([x, y, g], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <TeBaoTK s={1.1} xoay={g} />
            </g>
          ))}
          {/* oxy và đường đi từ mạch vào tế bào */}
          {Array.from({length: 6}, (_, i) => {
            const u = (((t * 0.35 + i / 6) % 1) + 1) % 1;
            const huong = i % 2 === 0 ? -1 : 1;
            const x0 = -220 + i * 90;
            const x = x0 + 30 * u;
            const y = huong * (40 + 90 * u);
            const p = hien(t, i % 3 === 1 ? tDuong : tOxy, 0.5) * (1 - u * 0.6);
            return i % 3 === 1 ? (
              <path key={i} d="M 0 -12 L 10 -6 L 10 6 L 0 12 L -10 6 L -10 -6 Z" transform={`translate(${x} ${y})`} fill="#f0b64a" stroke="#c98a2a" strokeWidth={2} opacity={p} />
            ) : (
              <circle key={i} cx={x} cy={y} r={11} fill="#7fb7e6" stroke="#4f8fc6" strokeWidth={2} opacity={p} />
            );
          })}
        </KinhLup>
        {/* chú thích mạch lớn, mạch nhỏ */}
        <g opacity={hien(t, tLon, 0.4)}>
          <circle cx={650} cy={770} r={10} fill={NAVY} />
          <line x1={650} y1={770} x2={820} y2={800} stroke={NAVY} strokeWidth={4} />
        </g>
        <g opacity={hien(t, tNho, 0.4)}>
          <circle cx={720} cy={330} r={10} fill={NAVY} />
          <line x1={720} y1={330} x2={900} y2={190} stroke={NAVY} strokeWidth={4} />
        </g>
      </Svg>
      <Pill t={t} at={tOxy} x={1290} y={270} text={C.a_oxy} nen="#4f8fc6" co={32} />
      <Pill t={t} at={tDuong} x={1560} y={665} text={C.a_duong} nen="#c98a2a" co={32} />
      <Vb t={t} at={b + 1.6} x={1420} y={790} text={C.a_mauNuoi} co={44} w={760} />
      <Pill t={t} at={tLon} x={960} y={810} text={C.a_dongMachLon} co={32} />
      <Pill t={t} at={tNho} x={1010} y={185} text={C.a_machNho} co={32} />
      <NhanMinhHoa t={t} at={b + 0.6} />
    </>
  );
};

const c12: Bang = ({t, b, k}) => {
  const t1 = k('chặn');
  const t2 = k('chảy');
  return (
    <>
      <Svg>
        <g opacity={hien(t, b + 0.1, 0.5)} transform="translate(170 270)">
          <KhungThe w={760} h={540} mau={NAVY} tieuDe={C.a_hdChan} co={40} />
        </g>
        <g opacity={hien(t, b + 0.1, 0.5)}>
          <NaoMach t={t} tac={t > t1 ? 1 : -1} p={1} tx={550} ty={560} s={0.72} />
        </g>
        <g opacity={hien(t, t2 - 0.5, 0.5)} transform="translate(990 270)">
          <KhungThe w={760} h={540} mau={DO} tieuDe={C.a_hdChay} co={40} />
        </g>
        <g transform="translate(1370 560)" opacity={hien(t, t2 - 0.5, 0.5)}>
          <g transform="scale(0.72)">
            <Nao />
            <MachNao t={t} chiTiet />
          </g>
          <g transform="translate(36 -40) scale(0.62)">
            <MachVo p={hien(t, t2, 0.9)} dai={180} w={22} />
          </g>
        </g>
      </Svg>
      <Vb t={t} at={b + 0.2} x={960} y={210} text={C.a_dotQuy} co={66} dam={900} w={700} />
      <Pill t={t} at={t1} x={550} y={760} text={C.a_biChan} nen={NAVY} co={32} />
      <Pill t={t} at={t2} x={1370} y={760} text={C.a_chayMau} nen={DO} co={32} />
      <Nguon t={t} at={b + 0.6} text={C.a_nguonNhlbi} y={838} />
      <NhanMinhHoa t={t} at={b + 0.6} x={70} y={880} />
    </>
  );
};

const c13: Bang = ({t, b, k}) => {
  const xam = hien(t, k('vùng'), 1.6) * 0.9;
  const S = 1.0;
  const [cx0, cy0] = diemTrenDuong(NHANH_MACH[1], 0.78);
  const cx = 500 + cx0 * S;
  const cy = 500 + cy0 * S;
  const pLup = hien(t, k('một') + 0.2, 0.6);
  return (
    <>
      <Svg>
        <Be x={500} y={845} r={300} op={hien(t, b, 0.6)} />
        <NaoMach t={t} tac={1} p={hien(t, b, 0.6)} xam={xam} tx={500} ty={500} s={S} />
        <NoiLup x1={cx} y1={cy} x2={1080} y2={420} r={200} p={pLup} />
        <KinhLup x={1080} y={420} r={200} id="a-lup-c13" p={pLup}>
          <g transform="translate(-260 0)">
            <MachCat t={t} dai={520} r={46} chan={1} xChan={0.5} />
          </g>
          <g transform="scale(1.9)">
            <CucMau p={1} />
          </g>
        </KinhLup>
      </Svg>
      <TheThongTin
        t={t}
        at={b + 0.2}
        x={1330}
        y={250}
        w={520}
        mau={NAVY}
        tieuDe={C.a_nhoiMau}
        coTieuDe={42}
        coDong={32}
        bieuTuong={<g transform="scale(1.1)"><CucMau p={1} /></g>}
        dong={[
          {text: C.a_nhoiMauMo, at: k('một')},
          {text: C.a_vungKhongNuoi, at: k('vùng'), mau: DO},
        ]}
      />
      <NhanMinhHoa t={t} at={b + 0.6} />
    </>
  );
};

const c14: Bang = ({t, b, k}) => {
  const tVo = k('vỡ');
  const lan = hien(t, tVo + 0.2, 1.4);
  const pLup = hien(t, tVo - 0.4, 0.6);
  return (
    <>
      <Svg>
        <Be x={500} y={845} r={300} op={hien(t, b, 0.6)} />
        <g transform="translate(500 500)" opacity={hien(t, b, 0.6)}>
          <Nao />
          <MachNao t={t} />
          <g transform="translate(70 -60)">
            <circle r={26 + 44 * lan} fill="#d9483b" opacity={0.18 * lan} />
            <path d="M -20 -4 C -34 20, -10 40, 8 32 C 30 38, 40 12, 22 -2 C 10 8, -6 6, -20 -4 Z" fill="#d9483b" stroke="#a8322b" strokeWidth={3} transform={`scale(${0.4 + 1.1 * lan})`} opacity={lan} />
          </g>
        </g>
        <NoiLup x1={570} y1={440} x2={1080} y2={420} r={200} p={pLup} />
        <KinhLup x={1080} y={420} r={200} id="a-lup-c14" p={pLup}>
          <g transform="translate(0 -40) scale(1.25)">
            <MachVo p={hien(t, tVo + 0.2, 1.2)} dai={360} w={34} />
          </g>
        </KinhLup>
      </Svg>
      <TheThongTin
        t={t}
        at={b + 0.2}
        x={1330}
        y={250}
        w={520}
        mau={DO}
        tieuDe={C.a_xuatHuyet}
        coTieuDe={42}
        coDong={32}
        bieuTuong={<path d="M 0 -30 C 12 -12, 24 2, 24 14 C 24 28, 12 36, 0 36 C -12 36, -24 28, -24 14 C -24 2, -12 -12, 0 -30 Z" fill="#d9483b" />}
        dong={[
          {text: C.a_xuatHuyetMo, at: tVo},
          {text: C.a_tonThuong, at: k('làm'), mau: DO},
        ]}
      />
      <NhanMinhHoa t={t} at={b + 0.6} />
    </>
  );
};

const c15: Bang = ({t, b, k}) => {
  const tTac = k('gần');
  const tBe = k('nhìn');
  const tChup = k('chỉ');
  const tCach = k('cách');
  const X0 = 360;
  const W = 1200;
  const phanTac = 0.89;
  const tren = an(t, tCach - 0.1, 0.4);
  return (
    <>
      <Svg>
        <g opacity={hien(t, tTac, 0.5) * tren}>
          <rect x={X0 - 4} y={322} width={W + 8} height={80} rx={40} fill="#3a2614" opacity={0.08} />
          <rect x={X0} y={316} width={W} height={76} rx={38} fill="#f0e0cc" />
          <rect x={X0} y={316} width={W * phanTac * ve(t, tTac, 1.3)} height={76} rx={38} fill="#5b8fd1" />
          <rect x={X0 + W * phanTac} y={316} width={W * (1 - phanTac) * hien(t, k('phần'), 0.6)} height={76} rx={0} fill={DO} />
          <rect x={X0 + 20} y={324} width={W - 40} height={14} rx={7} fill="#fff" opacity={0.25} />
          <g transform={`translate(${X0 + 50} 354) scale(0.8)`}><CucMau p={1} /></g>
          <g transform={`translate(${X0 + W - 34} 354)`} opacity={hien(t, k('phần'), 0.6)}>
            <path d="M 0 -26 C 10 -10, 20 2, 20 12 C 20 24, 10 30, 0 30 C -10 30, -20 24, -20 12 C -20 2, -10 -10, 0 -26 Z" fill="#fff" />
          </g>
        </g>
        {/* hai người trông giống nhau */}
        {[300, 540].map((x, i) => (
          <g key={x} transform={`translate(${x} 900)`} opacity={hien(t, tBe + i * 0.2, 0.5)}>
            <NguoiDung s={0.62} ao={i ? '#a9cfa4' : '#f0c777'} toc={i ? 'ba' : 'ong'} mat="met" xe={1} tayT={[10, 6]} tayP={[10, 6]} tho={Math.sin(t * 1.2 + i)} />
            <text x={i ? 78 : -78} y={-262} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill={CAM} opacity={hien(t, tBe + 0.5, 0.4)}>?</text>
          </g>
        ))}
        <g transform="translate(1360 690)" opacity={hien(t, tChup, 0.6)}>
          <MayChupCT s={0.62} vao={ve(t, tChup + 0.3, 1.6)} t={t} />
        </g>
      </Svg>
      <Vb t={t} at={tTac} x={960} y={240} text={C.a_so90} co={96} dam={900} mau={CAM} w={900} anLuc={tCach - 0.1} />
      <Vb t={t} at={tTac + 0.4} x={X0 + 480} y={448} text={C.a_tacMach} co={36} w={560} mau="#3d6fb0" dam={800} anLuc={tCach - 0.1} />
      <Vb t={t} at={k('phần')} x={X0 + W - 150} y={448} text={C.a_conLai} co={32} w={420} mau={DO} dam={800} anLuc={tCach - 0.1} />
      <Vb t={t} at={tBe} x={470} y={525} text={C.a_khongPhanBiet} co={34} w={760} mau={CHU_PHU} dam={800} />
      <Vb t={t} at={tChup} x={1360} y={510} text={C.a_chupNao} co={34} w={820} mau={NAVY} dam={800} />
      <Vb t={t} at={tCach} x={960} y={250} text={C.a_haiCach} co={50} w={1400} mau={NAVY} dam={900} />
      <Pill t={t} at={tCach + 0.3} x={760} y={350} text={C.a_hdChan} nen="#5b8fd1" co={34} />
      <Pill t={t} at={tCach + 0.5} x={1160} y={350} text={C.a_hdChay} nen={DO} co={34} />
      <Nguon t={t} at={b + 0.6} text={C.a_nguonNhlbi} y={890} />
    </>
  );
};

const c16: Bang = ({t, b, k}) => {
  const tHet = k('tự');
  const tTia = k('cơn');
  const tCanh = k('theo');
  const chan = 1 - hien(t, tHet, 0.9);
  const xe = hien(t, b + 0.5, 0.8) * chan;
  const vao = hien(t, b + 0.3, 0.7);
  return (
    <>
      <Svg>
        <g transform="translate(150 440)" opacity={hien(t, b, 0.5)}>
          <MachCat t={t} dai={980} r={48} chan={chan * vao} xChan={0.55} />
          <g transform={`translate(${980 * 0.55 + 80 * (1 - chan)} 0) scale(${1.7 * (0.6 + 0.4 * chan)})`} opacity={vao * chan}>
            <CucMau p={1} />
          </g>
        </g>
        {/* dải thời gian: xuất hiện -> tự hết */}
        <g opacity={hien(t, b + 0.3, 0.5)}>
          <rect x={300} y={592} width={600} height={14} rx={7} fill="#eadcc4" />
          <rect x={300} y={592} width={600 * ve(t, b + 0.3, Math.max(0.5, tHet - b - 0.3))} height={14} rx={7} fill={CAM} />
          <circle cx={300} cy={599} r={16} fill={CAM} stroke={KEM} strokeWidth={5} />
          <circle cx={900} cy={599} r={16} fill={XANH_LA} stroke={KEM} strokeWidth={5} opacity={hien(t, tHet, 0.4)} />
        </g>
        <g transform="translate(1510 840)" opacity={hien(t, b, 0.6)}>
          <NguoiDung s={0.92} ao="#f0c777" toc="ong" kinh mat="binh" xe={xe} tayT={[10, 6]} tayP={[10, 6]} tho={Math.sin(t * 1.2)} />
        </g>
      </Svg>
      <Vb t={t} at={tTia} x={700} y={215} text={C.a_tia} co={54} dam={900} w={1150} />
      <Vb t={t} at={k('đột')} x={700} y={285} text={C.a_dotQuyNho} co={38} w={700} mau={CAM} />
      <Pill t={t} at={b + 0.3} x={300} y={660} text={C.a_xuatHien} nen={CAM} co={30} />
      <Pill t={t} at={tHet} x={900} y={660} text={C.a_tuHet} nen={XANH_LA} co={30} />
      <TheThongTin
        t={t}
        at={tCanh}
        x={180}
        y={712}
        w={1060}
        mau={CAM}
        tieuDe={C.a_canhBao}
        coTieuDe={38}
        bieuTuong={<g transform="scale(0.6)"><TamGiacCanhBao /></g>}
      />
      <Nguon t={t} at={tCanh + 0.3} text={C.a_nguonCdc} y={862} />
    </>
  );
};

/* ===================== Chương 7 ===================== */
/** Bàn nhỏ phòng tập (gốc giữa mép trước mặt bàn) */
const BanTap = ({w = 320}: {w?: number}) => (
  <g>
    <ellipse cx={0} cy={186} rx={w * 0.62} ry={14} fill="url(#vg-bong)" />
    <rect x={-w / 2 + 16} y={20} width={22} height={166} rx={6} fill="#a8b4bf" />
    <rect x={w / 2 - 38} y={20} width={22} height={166} rx={6} fill="#a8b4bf" />
    <path d={`M ${-w / 2 + 30} -36 H ${w / 2 - 30} L ${w / 2} 0 H ${-w / 2} Z`} fill="#e9eef2" />
    <rect x={-w / 2} y={0} width={w} height={22} rx={6} fill="#c9d3dc" />
  </g>
);

const CocChong = () => (
  <g>
    {[[-46, 0, '#5b8fd1'], [0, 0, '#e08a3c'], [46, 0, '#3d8b4f'], [-23, -40, '#c0504a'], [23, -40, '#8a63b8'], [0, -80, '#f0c777']].map(([x, y, m], i) => (
      <path key={i} d={`M ${Number(x) - 20} ${y} L ${Number(x) - 15} ${Number(y) - 38} H ${Number(x) + 15} L ${Number(x) + 20} ${y} Z`} fill={String(m)} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    ))}
  </g>
);

const c71: Bang = ({t, b, k}) => {
  const tVl = k('nhà');
  const tHd = k('hoạt');
  const tNn = k('ngôn');
  const buoc = Math.sin(t * 2.2);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" tuong="#eef0e4" san={790} cuaSo={null} den={null} tranh={false} cay={false} mo={0.15} />
        {/* gương tập và tay vịn tường phía sau */}
        <g opacity={0.9}>
          <rect x={700} y={330} width={520} height={300} rx={12} fill="#e3eef3" stroke="#c9d3dc" strokeWidth={6} />
          <path d="M 730 350 L 860 350 L 730 470 Z" fill="#fff" opacity={0.5} />
          <rect x={60} y={560} width={1800} height={12} rx={6} fill="#c9d3dc" />
        </g>
        {/* trạm 1: tập đi giữa thanh song song */}
        <g opacity={hien(t, Math.min(tVl, b + 0.8), 0.7)}>
          <g transform="translate(400 800)">
            <ThanhSongSong dai={240} cao={168} />
          </g>
          <g transform="translate(540 795)">
            <NguoiDung s={0.76} ao="#5fa7a0" quan="#4f8f88" toc="nu" tayT={[62, 30]} tayP={[12, 8]} daiTay mat="vui" tho={Math.sin(t)} />
          </g>
          <g transform={`translate(${400 + 3 * buoc} 810)`}>
            <NguoiDung s={0.8} ao="#e9a48e" toc="ong" mat="binh" tayT={[35, -15]} tayP={[35, -15]} nghieng={1.5 * buoc} />
          </g>
          <g transform="translate(400 800)">
            {[-1, 1].map((sd) => (
              <path key={sd} d={`M ${sd * 120} -168 L ${sd * 98} -238`} stroke="#c9d3dc" strokeWidth={18} strokeLinecap="round" />
            ))}
          </g>
        </g>
        {/* trạm 2: hoạt động trị liệu: chồng cốc trên bàn */}
        <g opacity={hien(t, tHd, 0.7)}>
          <g transform="translate(960 850)">
            <NguoiDung s={0.8} ngoi ao="#a9cfa4" toc="ba" mat="binh" tayT={[20, 70]} tayP={[20, 70]} />
          </g>
          <g transform="translate(960 676)">
            <BanTap w={330} />
          </g>
          <g transform={`translate(985 ${660})`}>
            <CocChong />
          </g>
          <g transform="translate(1180 800)">
            <NguoiDung s={0.78} ao="#5fa7a0" quan="#4f8f88" toc="nam" tayT={[55, 40]} tayP={[10, 6]} daiTay mat="vui" />
          </g>
        </g>
        {/* trạm 3: ngôn ngữ trị liệu */}
        <g opacity={hien(t, tNn, 0.7)}>
          <g transform="translate(1460 850)">
            <NguoiDung s={0.8} ngoi ao="#8fb3d9" toc="ong" kinh mat="noi" tayT={[12, 8]} tayP={[12, 8]} />
          </g>
          <g transform="translate(1680 850)">
            <NguoiDung s={0.8} ngoi ao="#5fa7a0" quan="#4f8f88" toc="nu" mat="vui" tayT={[50, 70]} tayP={[12, 8]} daiTay>
              <g transform={`translate(${viTriTay(-1, [50, 70]).hx} ${viTriTay(-1, [50, 70]).hy - 40})`}>
                <rect x={-50} y={-60} width={100} height={84} rx={10} fill="#fffdf8" stroke="#e1cfae" strokeWidth={4} />
                <circle cx={0} cy={-18} r={22} fill="#d9483b" />
                <path d="M 0 -40 C 4 -50, 12 -52, 16 -50" stroke="#6aa35f" strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
            </NguoiDung>
          </g>
          <g transform="translate(1560 400)">
            <BongLoi w={250} h={96} duoi="trai" />
            <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={CAM}>A · Ơ · Ô</text>
          </g>
        </g>
      </Svg>
      <Vb t={t} at={b + 0.2} x={960} y={205} text={C.a_phucHoi} co={60} dam={900} w={900} />
      <Nguon t={t} at={b + 0.6} text={C.a_nguonRec} y={262} />
      <Pill t={t} at={tVl} x={420} y={885} text={C.a_vatLy} nen={NAVY} co={32} />
      <Pill t={t} at={tHd} x={1000} y={885} text={C.a_hoatDong} nen={XANH_LA} co={32} />
      <Pill t={t} at={tNn} x={1570} y={885} text={C.a_ngonNgu} nen={CAM} co={32} />
    </>
  );
};

const c72: Bang = ({t, b, k}) => {
  const tVl = b + 0.2;
  const tNn = k('ngôn');
  const nang = 0.5 + 0.5 * Math.sin(t * 1.6);
  const tay: [number, number] = [40 + 100 * nang, 10];
  return (
    <>
      <Svg>
        <g opacity={hien(t, tVl, 0.5)} transform="translate(110 240)">
          <KhungThe w={830} h={600} mau={NAVY} tieuDe={C.a_vatLy} co={40} />
          <rect x={20} y={470} width={790} height={110} rx={20} fill="#efe6d3" />
        </g>
        <g opacity={hien(t, tVl, 0.5)}>
          <g transform="translate(420 760)">
            <NguoiDung s={0.62} ao="#e9a48e" toc="ong" mat="binh" tayT={[10, 6]} tayP={tay} tho={Math.sin(t)}>
              <g transform={`translate(${viTriTay(1, tay).hx} ${viTriTay(1, tay).hy})`}>
                <rect x={-26} y={-9} width={52} height={18} rx={6} fill="#5b8fd1" />
                <rect x={-34} y={-18} width={14} height={36} rx={5} fill="#3d6fb0" />
                <rect x={20} y={-18} width={14} height={36} rx={5} fill="#3d6fb0" />
              </g>
            </NguoiDung>
          </g>
          <g transform="translate(640 760)">
            <NguoiDung s={0.62} ao="#5fa7a0" quan="#4f8f88" toc="nu" mat="vui" tayT={[48, 40]} tayP={[10, 6]} daiTay />
          </g>
          <MuiTen t={t} at={tVl + 0.4} x1={230} y1={560} x2={260} y2={400} cong={-40} mau={CAM} w={7} d={0.6} />
        </g>
        <g opacity={hien(t, tNn, 0.5)} transform="translate(980 240)">
          <KhungThe w={830} h={600} mau={CAM} tieuDe={C.a_ngonNgu} co={40} />
        </g>
        <g opacity={hien(t, tNn, 0.5)}>
          <g transform="translate(1240 720)">
            <NguoiDung s={0.6} ngoi ao="#8fb3d9" toc="ong" kinh mat="noi" tayT={[12, 8]} tayP={[12, 8]} />
          </g>
          <g transform="translate(1550 720)">
            <NguoiDung s={0.6} ngoi ao="#5fa7a0" quan="#4f8f88" toc="nu" mat="vui" tayT={[12, 8]} tayP={[12, 8]} daiTay />
          </g>
          <g transform="translate(1395 622)">
            <BanTap w={500} />
          </g>
          <rect x={1000} y={712} width={790} height={110} rx={20} fill="#efe6d3" />
          {[-150, -40, 70].map((x, i) => (
            <g key={i} transform={`translate(${1395 + x} 598) rotate(${-6 + 6 * i})`}>
              <rect x={-44} y={-34} width={88} height={60} rx={8} fill="#fffdf8" stroke="#e1cfae" strokeWidth={3} />
              {i === 0 && <circle cx={0} cy={-4} r={16} fill="#d9483b" />}
              {i === 1 && <path d="M -18 10 L 0 -20 L 18 10 Z" fill="#f0c777" />}
              {i === 2 && <rect x={-16} y={-18} width={32} height={28} rx={4} fill="#5b8fd1" />}
            </g>
          ))}
          <g transform="translate(1210 372)">
            <BongLoi w={280} h={90} duoi="trai" />
            <text y={15} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={NAVY}>Xin chào</text>
          </g>
          <g transform="translate(1690 384)" opacity={hien(t, k('cải'), 0.5)}>
            <circle r={58} fill="#fffdf8" stroke="#e1cfae" strokeWidth={5} />
            <path d="M -24 -24 H 0 V -6 C 10 -14, 18 -4, 8 4 H 24 V 24 H 6 C 14 14, 2 6, -6 14 V 24 H -24 V 4 C -14 12, -6 -2, -16 -6 H -24 Z" fill="#8a63b8" />
          </g>
        </g>
      </Svg>
      <Vb t={t} at={tVl + 0.3} x={525} y={800} text={C.a_coKhoe} co={38} w={760} />
      <Vb t={t} at={tNn} x={1395} y={752} text={C.a_hocLai} co={36} w={760} mau={CAM} />
      <Vb t={t} at={k('cải')} x={1395} y={800} text={C.a_triNho} co={32} w={760} mau={CHU_PHU} dam={800} />
    </>
  );
};

const c73: Bang = ({t, b, k}) => {
  const tTuan = k('vài');
  const tAi = k('có người');
  const pts: [number, number][] = [[140, 700], [560, 620], [1000, 700], [1400, 560], [1820, 600]];
  const duong = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  const tien = ve(t, b, 6);
  const [wx, wy] = diemTrenDuong(pts, 0.04 + 0.6 * ve(t, b + 0.5, 9));
  const buoc = Math.sin(t * 6);
  return (
    <>
      <Svg>
        <path d="M 0 640 C 320 560, 700 620, 1000 600 C 1300 580, 1600 520, 1920 540 L 1920 1080 L 0 1080 Z" fill="#e5ead2" opacity={0.7} />
        <path d="M 0 760 C 400 700, 800 760, 1200 730 C 1500 710, 1700 750, 1920 730 L 1920 1080 L 0 1080 Z" fill="#dde6c8" opacity={0.6} />
        <path d={duong} fill="none" stroke="#cdb48f" strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tien} />
        <path d={duong} fill="none" stroke="#ecdcbc" strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tien} />
        {[
          {p: pts[1], at: tTuan, mau: '#5b8fd1'},
          {p: pts[2], at: k('vài', 1), mau: CAM},
          {p: pts[3], at: k('vài', 2), mau: XANH_LA},
        ].map((m, i) => (
          <g key={i} transform={`translate(${m.p[0]} ${m.p[1]})`} opacity={hien(t, m.at, 0.5)}>
            <ellipse cy={4} rx={20} ry={6} fill="url(#vg-bong)" />
            <rect x={-4} y={-110} width={8} height={110} rx={4} fill="#8a6a4a" />
            <path d={`M 4 -108 L ${60 + 4 * Math.sin(t * 3 + i)} -92 L 4 -74 Z`} fill={m.mau} />
          </g>
        ))}
        {/* người bệnh đi cùng người thân, nắm tay */}
        <g transform={`translate(${wx} ${wy + 8})`}>
          <g transform="translate(-34 0)">
            <NguoiDung s={0.34} ao="#e9a48e" toc="ong" mat="vui" tayT={[16 + 8 * buoc, 8]} tayP={[30, 10]} />
          </g>
          <g transform="translate(34 0)">
            <NguoiDung s={0.34} ao="#8fb3d9" toc="nu" mat="vui" tayT={[30, 10]} tayP={[16 - 8 * buoc, 8]} />
          </g>
        </g>
        {/* hai biển kết quả */}
        {[
          {x: 560, at: tAi, mau: XANH_LA},
          {x: 1360, at: k('còn'), mau: CAM},
        ].map((s, i) => (
          <g key={i} transform={`translate(${s.x} 300)`} opacity={hien(t, s.at, 0.5)}>
            <rect x={-6} y={0} width={12} height={150} fill="#8a6a4a" />
            <rect x={-380} y={-50} width={760} height={92} rx={22} fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} />
            <rect x={-380} y={-50} width={20} height={92} rx={10} fill={s.mau} />
          </g>
        ))}
      </Svg>
      <Vb t={t} at={tTuan} x={560} y={680} text={C.a_tuan} co={36} w={280} />
      <Vb t={t} at={k('vài', 1)} x={1000} y={762} text={C.a_thang} co={36} w={280} />
      <Vb t={t} at={k('vài', 2)} x={1400} y={620} text={C.a_nam} co={36} w={280} />
      <Vb t={t} at={tAi} x={570} y={300} text={C.a_hoanToan} co={40} w={740} mau={XANH_LA} />
      <Vb t={t} at={k('còn')} x={1370} y={300} text={C.a_lauDai} co={40} w={740} mau={CAM} />
      <Vb t={t} at={k('mỗi')} x={960} y={828} text={C.a_moiNguoi} co={50} dam={900} />
      <Vb t={t} at={k('sự')} x={960} y={888} text={C.a_kienNhan} co={34} mau={CHU_PHU} dam={800} w={1000} />
    </>
  );
};

const c74: Bang = ({t, b, k}) => {
  const tSom = k('điều trị');
  const ds = [
    {x: 360, chu: C.a_nhanBiet, at: k('nhận'), mau: XANH_LA},
    {x: 960, chu: C.a_goi115, at: k('gọi'), mau: CAM},
    {x: 1560, chu: C.a_dieuTri, at: tSom + 0.2, mau: NAVY},
  ];
  return (
    <>
      <Svg>
        <HaoQuang x={1560} y={540} r={420} op={0.8 * hien(t, tSom, 1.2)} />
        <path d="M 200 540 L 1720 540" stroke="#e8d3ae" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ve(t, b, 3)} />
        {ds.map((m, i) => (
          <g key={i} transform={`translate(${m.x} 540) scale(${0.8 + 0.2 * nay(t, m.at, 0.5)})`} opacity={hien(t, m.at, 0.4)}>
            <circle r={150} cy={12} fill="#3a2614" opacity={0.12} />
            <circle r={148} fill="#fffdf8" stroke={m.mau} strokeWidth={10} />
            <circle r={126} fill={i === 0 ? '#e9f3e6' : i === 1 ? '#fbe8d6' : '#e4edf6'} />
            {i === 0 && (
              <g>
                <g transform="translate(-14 20) scale(1.25)">
                  <DauNguoi toc="ong" mat="binh" xe={1} kinh />
                </g>
                <g transform="translate(62 -50)">
                  <circle r={30} fill="#fff" stroke={XANH_LA} strokeWidth={7} />
                  <path d="M 20 20 L 40 40" stroke={XANH_LA} strokeWidth={10} strokeLinecap="round" />
                </g>
              </g>
            )}
            {i === 1 && (
              <g>
                <g transform="scale(0.62)"><DienThoaiLon so={C.a_so115} /></g>
                {[0, 1].map((j) => (
                  <path key={j} d={`M ${70 + j * 20} -40 Q ${92 + j * 20} 0 ${70 + j * 20} 40`} stroke={CAM} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 6 - j)} />
                ))}
              </g>
            )}
            {i === 2 && <g transform="translate(0 70) scale(0.55)"><BenhVienNho /></g>}
          </g>
        ))}
        <MuiTen t={t} at={k('gọi')} x1={530} y1={540} x2={790} y2={540} mau={CAM} w={8} d={0.6} />
        <MuiTen t={t} at={tSom + 0.2} x1={1130} y1={540} x2={1390} y2={540} mau={CAM} w={8} d={0.6} />
      </Svg>
      {ds.map((m, i) => (
        <Vb key={i} t={t} at={m.at} x={m.x} y={752} text={m.chu} co={40} w={360} mau={m.mau} dam={900} />
      ))}
      <Vb t={t} at={tSom} x={960} y={250} text={C.a_cangSom} co={58} dam={900} w={1200} />
      <Pill t={t} at={k('cơ')} x={960} y={860} text={C.a_coHoi} nen={XANH_LA} co={40} />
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
  const tGoi = k('gọi');
  return (
    <>
      <Svg>
        <HaoQuang x={960} y={560} r={760} op={0.5} />
        <g transform="translate(130 380)" opacity={hien(t, b, 0.4)}>
          <KhungThe w={1660} h={420} />
        </g>
        {ds.map((d, i) => {
          const at = k(d.kh);
          const s = nay(t, at, 0.5);
          const x = 960 + (i - 2.5) * 262;
          return (
            <g key={d.l} transform={`translate(${x} 560) scale(${0.75 + 0.25 * s})`} opacity={hien(t, at, 0.3)}>
              {i === 5 && <circle r={170} fill="none" stroke={DO} strokeWidth={6} opacity={hien(t, tGoi, 0.4) * (0.5 + 0.5 * Math.sin(t * 6))} />}
              <TheChuBefast chu={d.l} mau={MAU_BEFAST[d.l]} w={200} />
            </g>
          );
        })}
      </Svg>
      <ChuBefast t={t} at={tBef} x={960} y={265} co={100} />
      {ds.map((d, i) => (
        <Vb key={d.l} t={t} at={k(d.kh) + 0.1} x={960 + (i - 2.5) * 262} y={735} text={d.chu} co={i === 5 ? 28 : 32} w={300} mau={i === 5 ? DO : NAVY} />
      ))}
    </>
  );
};

/** Ghế sofa nhìn thẳng, gốc giữa chân, rộng w */
const Sofa = ({w = 640}: {w?: number}) => (
  <g>
    <ellipse cx={0} cy={8} rx={w * 0.6} ry={20} fill="url(#vg-bong)" />
    <rect x={-w / 2 + 20} y={-290} width={w - 40} height={200} rx={40} fill="#c98a6a" />
    <rect x={-w / 2 + 40} y={-280} width={w - 80} height={20} rx={10} fill="#fff" opacity={0.15} />
    <rect x={-w / 2 + 40} y={-150} width={w - 80} height={80} rx={24} fill="#d99a78" />
    <rect x={-w / 2} y={-200} width={70} height={190} rx={30} fill="#b9785a" />
    <rect x={w / 2 - 70} y={-200} width={70} height={190} rx={30} fill="#b9785a" />
    <rect x={-w / 2 + 30} y={-80} width={w - 60} height={70} rx={14} fill="#b9785a" />
    <rect x={-w / 2 + 40} y={-10} width={24} height={14} rx={4} fill="#6b5440" />
    <rect x={w / 2 - 64} y={-10} width={24} height={14} rx={4} fill="#6b5440" />
  </g>
);

const c76: Bang = ({t, b, k}) => {
  const tSe = k('chia');
  const tay: [number, number] = [62, 48];
  const h = viTriTay(-1, tay);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={860} cuaSo={{x: 1480, y: 300, w: 300, h: 260}} den={null} tranh cay={false} />
        <g transform="translate(860 880)">
          <Sofa w={620} />
        </g>
        <g transform="translate(740 880)">
          <NguoiDung s={0.86} ngoi ao="#a9cfa4" toc="ong" kinh mat="vui" tayT={[12, 8]} tayP={[18, 30]} dauNghieng={6} tho={Math.sin(t)} />
        </g>
        <g transform="translate(960 880)">
          <NguoiDung s={0.86} ngoi ao="#c98fb0" toc="ba" mat="vui" tayT={[18, 30]} tayP={[12, 8]} dauNghieng={8} tho={Math.sin(t + 1)} />
        </g>
        <g transform="translate(1280 870)">
          <NguoiDung s={0.9} ao="#8fb3d9" quan="#4f5d75" toc="nu" mat="vui" tayT={tay} tayP={[10, 6]} daiTay tho={Math.sin(t * 1.3)}>
            <g transform={`translate(${h.hx - 10} ${h.hy - 70}) rotate(-8)`}>
              <rect x={-58} y={-100} width={116} height={200} rx={18} fill={NAVY} />
              <rect x={-50} y={-88} width={100} height={170} rx={10} fill="#fffdf8" />
              <rect x={-44} y={-80} width={88} height={60} rx={6} fill="#fbe3c4" />
              <path d="M -8 -62 L 12 -50 L -8 -38 Z" fill={DO} />
              {['B', 'E', 'F', 'A', 'S', 'T'].map((l, i) => (
                <circle key={l} cx={-36 + (i % 3) * 36} cy={10 + Math.floor(i / 3) * 34} r={14} fill={MAU_BEFAST[l]} />
              ))}
            </g>
          </NguoiDung>
        </g>
        {/* tim nổi lên khi chia sẻ */}
        {Array.from({length: 6}, (_, i) => {
          const u = (((t - tSe) * 0.4 + i / 6) % 1 + 1) % 1;
          const x = 1100 + 90 * ngau(i + 4) + 20 * Math.sin(t * 2 + i);
          const y = 400 - 90 * u;
          return (
            <path key={i} d="M 0 12 C -20 -2, -16 -18, -6 -18 C -2 -18, 0 -13, 0 -11 C 0 -13, 2 -18, 6 -18 C 16 -18, 20 -2, 0 12 Z" transform={`translate(${x} ${y}) scale(${1.2 + 0.6 * ngau(i)})`} fill={i % 2 ? DO : CAM} opacity={hien(t, tSe, 0.5) * (1 - u) * 0.85} />
          );
        })}
      </Svg>
      <Vb t={t} at={tSe} x={960} y={180} text={C.a_chiaSe} co={60} dam={900} w={1000} />
      <Pill t={t} at={k('nhất')} x={960} y={258} text={C.a_ongBa} nen={CAM} co={36} />
    </>
  );
};

const c77: Bang = ({t, b, e, k}) => (
  <>
    <Svg>
      <HaoQuang x={960} y={460} r={560} op={0.9 * hien(t, b, 1.2)} />
      <Be x={960} y={610} r={330} op={hien(t, b, 0.8)} />
      <g transform={`translate(960 ${440 + 6 * Math.sin(t * 1.4)}) scale(0.7)`} opacity={hien(t, b, 1)}>
        <Nao />
        <MachNao t={t} w={18} />
      </g>
      <g transform="translate(1150 300)" opacity={hien(t, b + 0.8, 0.6)}>
        <DauTich x={0} y={0} r={46} dung />
      </g>
      <Bui t={t} so={20} x0={500} x1={1420} y0={180} y1={700} mau="#fff3d0" r={4} op={0.8} seed={77} toc={10} />
      {/* hai bên: gia đình cùng nhớ, thẻ BE-FAST thu nhỏ */}
      <g opacity={hien(t, b + 0.5, 0.8)}>
        <Be x={360} y={640} r={200} />
        <g transform="translate(300 640)">
          <NguoiDung s={0.58} ao="#a9cfa4" toc="ong" kinh mat="vui" tayT={[10, 6]} tayP={[30, 10]} tho={Math.sin(t)} />
        </g>
        <g transform="translate(430 640)">
          <NguoiDung s={0.54} ao="#8fb3d9" toc="nu" mat="vui" tayT={[30, 10]} tayP={[150 + 10 * Math.sin(t * 3), 20]} tho={Math.sin(t + 1)} />
        </g>
      </g>
      <g opacity={hien(t, b + 0.8, 0.8)} transform="translate(1400 380)">
        <KhungThe w={330} h={250} />
        {['B', 'E', 'F', 'A', 'S', 'T'].map((l, i) => (
          <g key={l} transform={`translate(${60 + (i % 3) * 105} ${70 + Math.floor(i / 3) * 110})`}>
            <circle r={42} fill={MAU_BEFAST[l]} />
            <text y={15} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">{l}</text>
          </g>
        ))}
      </g>
    </Svg>
    <Pill t={t} at={b + 0.2} x={960} y={190} text={C.a_thamKhao} nen={NAVY} co={32} />
    <Vb t={t} at={b + 0.6} x={960} y={745} text={C.a_loiKet} co={60} dam={900} w={1200} />
    <Vb t={t} at={k('follow')} x={960} y={830} text={C.a_moi} co={40} w={1200} mau={CAM} />
    <ManKetNgang t={t} at={e - 2.45} loiKet={C.a_loiKet} moi={C.a_moi} />
  </>
);

export const BANG_A0: Record<string, Bang> = {'c0-1': c01, 'c0-2': c02, 'c0-3': c03, 'c0-4': c04};
export const BANG_A1: Record<string, Bang> = {'c1-1': c11, 'c1-2': c12, 'c1-3': c13, 'c1-4': c14, 'c1-5': c15, 'c1-6': c16};
export const BANG_A7: Record<string, Bang> = {'c7-1': c71, 'c7-2': c72, 'c7-3': c73, 'c7-4': c74, 'c7-5': c75, 'c7-6': c76, 'c7-7': c77};
