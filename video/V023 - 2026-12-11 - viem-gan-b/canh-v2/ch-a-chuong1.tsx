/* Chương 1 "Viêm gan B là gì" (5 cảnh c1-1…c1-5) trong Phố gan, kết bằng việc cả con phố co thành tờ giấy trên bàn (nối sang Chương 2, khe B vẽ đầu Chương 2).
   c1-1 cận cảnh ô cửa sổ sáng đèn (đúng tờ tranh cuối Chương 0) lùi lên cao, nét mực bao con phố thành lá gan, vài nhà ngả cam nhạt · c1-2 thể cấp: virus lăn qua vài nhà, cột mốc "6 tháng", lịch lật ·
   c1-3 thể mạn: virus ở lại trước một nhà, đường kéo dài tới chân trời · c1-4 bay lên tấm biển thế giới ("240 triệu · 2024", khu Tây Thái Bình Dương ~5%) · c1-5 phố sáng lên, đi qua ba trạm.
   PhoGanC1 là cảnh thuần (không chữ nhãn, không ruy băng) theo giây t: Chương 0 dùng đúng hàm này làm tờ tranh nên khung cuối Chương 0 trùng khung đầu Chương 1. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {GIAY, MAU_TG, NhanTheGioi, smooth, tiLeCo} from '../../src/dai/the-gioi';
import {NetMuc} from '../../src/dai/giay';
import {FPS} from '../../src/timeline';
import {MaiChe, Virus} from './vat-gan';
import {RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong} from './day-du-chung';
import {CHU_A} from './chu-a';
import {BanDoMuc, VUNG_TBD} from './ch-a-ban-do';
import {LichTheoDoi, LoVacXin, OngMau, ThuocVi, duongVienGan} from './ch-a-hinh';
import {PhoGanTheGioi} from './ch-a-pho-gan';
import {BAN_DO, BIEN, COT_MOC, HOME_PHO, LICH_C2, LICH_C3, P, R_VIRUS, T1, TRAM, Y_DUONG, mayPho, nhaC1, tienMuot, viemC1, virusDuong, virusSong} from './ch-a-pho-may';

const N = MAU_TG.navy;
const GIAY_NEN = '#E3CFA6';
const GIAY_MAU = '#F2E6CC';
const MUC_NAU = '#3B2A1E';
const BONG_DY = 14;
const Y_VIA = 1452;

/* ---------- vật của Phố gan ---------- */
/** Cột mốc ven đường: cọc gỗ, biển tròn có sáu chấm (sáu tháng) */
const CotMoc = ({x, y}: {x: number; y: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={6} cy={4} rx={44} ry={9} fill={N} opacity={0.15} />
    <rect x={-17} y={-210} width={34} height={210} rx={8} fill="#c99a63" stroke={N} strokeWidth={5} />
    <circle cx={0} cy={-246} r={64} fill="#fbf1e1" stroke={N} strokeWidth={5.5} />
    {Array.from({length: 6}, (_, i) => (
      <circle key={i} cx={34 * Math.cos((i * 60 - 90) * (Math.PI / 180))} cy={-246 + 34 * Math.sin((i * 60 - 90) * (Math.PI / 180))} r={9} fill="#5fb5aa" stroke={N} strokeWidth={3} />
    ))}
    <circle cx={0} cy={-246} r={7} fill={N} />
  </g>
);

/** Lịch lật trên giá: mỗi `toc` giây một tờ lật lên (co về mép trên), tờ sau hiện ra; không số */
const LichLat = ({x, y, t, tu, den, toc}: {x: number; y: number; t: number; tu: number; den: number; toc: number}) => {
  const dang = t >= tu && t <= den;
  const k = dang ? ((t - tu) / toc) % 1 : 0;
  const idx = dang ? Math.floor((t - tu) / toc) : 0;
  const lat = dang ? 1 - smooth(k / 0.55) : 1;
  const mau = (i: number) => (i % 2 ? '#fff6dc' : '#fbe9c4');
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={6} cy={4} rx={80} ry={10} fill={N} opacity={0.15} />
      {[-52, 52].map((dx) => (
        <rect key={dx} x={dx - 8} y={-120} width={16} height={120} rx={5} fill="#c99a63" stroke={N} strokeWidth={4.5} />
      ))}
      <rect x={-88} y={-292} width={176} height={176} rx={12} fill={mau(idx + 1)} stroke={N} strokeWidth={5} />
      <rect x={-72} y={-248} width={144} height={14} rx={7} fill={N} opacity={0.18} />
      <rect x={-56} y={-212} width={112} height={14} rx={7} fill={N} opacity={0.14} />
      <g transform={`translate(0 -292) scale(1 ${lat})`}>
        <rect x={-88} y={0} width={176} height={176} rx={12} fill={mau(idx)} stroke={N} strokeWidth={5} />
        <rect x={-72} y={44} width={144} height={14} rx={7} fill={N} opacity={0.18} />
        <rect x={-56} y={80} width={112} height={14} rx={7} fill={N} opacity={0.14} />
      </g>
      <rect x={-88} y={-306} width={176} height={26} rx={10} fill="#5fb5aa" stroke={N} strokeWidth={5} />
      {[-40, 0, 40].map((dx) => (
        <circle key={dx} cx={dx} cy={-306} r={8} fill="#fff" stroke={N} strokeWidth={3.5} />
      ))}
    </g>
  );
};

/** Trạm nhỏ ven đường: quầy kem, mái hiên, biển trên mái có đồ minh hoạ; sáng đèn và nảy ra ở giây t0 */
const Tram = ({x, kieu, t, t0}: {x: number; kieu: 'vacxin' | 'theodoi' | 'dieutri'; t: number; t0: number}) => {
  const sang = smooth((t - t0) / 0.5);
  const pop = t < t0 ? 0 : Math.min(1.08, popScale(t - t0));
  if (pop <= 0.01) return null;
  const mai = kieu === 'vacxin' ? 5 * smooth((t - t0 + 0.2) / 0.8) : 0;
  return (
    <g transform={`translate(${x} ${Y_VIA}) scale(${pop})`}>
      <ellipse cx={6} cy={4} rx={112} ry={11} fill={N} opacity={0.15} />
      {sang > 0.01 && <circle cx={0} cy={-120} r={190} fill="url(#tg-warm)" opacity={0.85 * sang} />}
      <rect x={-84} y={-128} width={168} height={128} rx={8} fill="#fff4dc" stroke={N} strokeWidth={5} />
      <rect x={-60} y={-100} width={120} height={50} rx={7} fill={sang > 0.5 ? '#ffe58a' : '#9fb3c8'} stroke={N} strokeWidth={4} />
      <rect x={-92} y={-62} width={184} height={16} rx={5} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      {kieu === 'vacxin' ? (
        <MaiChe x={0} y={-124} w={232} h={64} so={5} hien={mai} />
      ) : (
        <>
          <path d="M -108 -128 L -84 -176 H 84 L 108 -128 Z" fill={kieu === 'theodoi' ? '#5fb5aa' : '#d9a59b'} stroke={N} strokeWidth={5} strokeLinejoin="round" />
          {[-56, 0, 56].map((dx) => (
            <path key={dx} d={`M ${dx} -176 V -128`} stroke="#fff" strokeWidth={5} opacity={0.5} />
          ))}
        </>
      )}
      <g transform="translate(0 -250)">
        {kieu === 'vacxin' && <LoVacXin x={0} y={0} s={0.9} vien={N} />}
        {kieu === 'theodoi' && <LichTheoDoi x={0} y={0} s={0.95} vien={N} tich={smooth((t - t0 - 0.3) / 0.5)} />}
        {kieu === 'dieutri' && <ThuocVi x={0} y={0} s={1.05} vien={N} />}
      </g>
    </g>
  );
};

/** Tấm biển thế giới: bàn gỗ lớn, thanh trên ghi "240 triệu · 2024", bản đồ nét mực với chấm tím, nhãn "Hình minh họa" và dòng nguồn (cỡ chữ theo máy quay để luôn 30 px trên màn hình) */
const BienTheGioi = ({t, z}: {t: number; z: number}) => {
  const {x, y, w, h} = BIEN;
  const p = tienMuot(t, P.nam2024 - 0.3, P.nam2024 + 1.9);
  const cham = tienMuot(t, P.s240 - 0.2, P.tay + 0.2);
  const vung = tienMuot(t, P.tay + 0.1, P.tay + 1.4);
  const dap = Math.min(1.06, popScale(t - P.s240));
  const nguon = tienMuot(t, P.nam2024 - 0.2, P.nam2024 + 0.6);
  const f = 30 / Math.max(0.9, z);
  // máy quay đã xuống đường (c1-5): biển chỉ còn nửa dưới lấp ló mép trên khung, nên mờ đi lúc máy quay rời biển
  const roi = 1 - tienMuot(t, P.tinTot + 0.1, P.tinTot + 1.0);
  if (roi <= 0.01) return null;
  return (
    <g opacity={roi}>
      <rect x={x - 410} y={y + h / 2 - 8} width={34} height={96} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={x + 376} y={y + h / 2 - 8} width={34} height={96} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={x - w / 2 + 10} y={y - h / 2 + 14} width={w} height={h} rx={22} fill={N} opacity={0.15} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={22} fill="#e8c58e" stroke={N} strokeWidth={7} />
      <rect x={x - w / 2 + 16} y={y - h / 2 + 16} width={w - 32} height={h - 32} rx={14} fill="none" stroke="#b98a4e" strokeWidth={4} />
      {/* thanh số liệu */}
      <rect x={x - 600} y={y - h / 2 + 28} width={1200} height={112} rx={16} fill="#f3d9a4" stroke={N} strokeWidth={5} />
      <g transform={`translate(${x} ${y - h / 2 + 100}) scale(${dap})`} opacity={dap > 0.01 ? 1 : 0}>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={80} fill={N}>
          {CHU_A.a_so240}
        </text>
      </g>
      {/* bản đồ */}
      <rect x={BAN_DO.x} y={BAN_DO.y} width={1000 * BAN_DO.k} height={500 * BAN_DO.k} rx={10} fill="#d3e9ee" stroke={N} strokeWidth={5} />
      <g transform={`translate(${BAN_DO.x} ${BAN_DO.y}) scale(${BAN_DO.k})`}>
        <BanDoMuc p={p} cham={cham} vung={vung} t={t} mau={N} />
      </g>
      <g opacity={smooth((t - P.nam2024) / 0.5)}>
        <rect x={BAN_DO.x + 22} y={BAN_DO.y + 500 * BAN_DO.k - 70} width={f * 9.6} height={f * 1.7} rx={f * 0.85} fill="#fbf3e0" stroke={N} strokeWidth={3.5} />
        <text x={BAN_DO.x + 22 + f * 4.8} y={BAN_DO.y + 500 * BAN_DO.k - 70 + f * 1.2} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={f} fill="#123b63">
          {CHU_A.a_hinhMinhHoa}
        </text>
      </g>
      <g opacity={nguon}>
        <text x={x} y={y + h / 2 - 36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={f * 1.05} fill="#4a2f10">
          {CHU_A.a_nguonWho}
        </text>
      </g>
    </g>
  );
};

/** đường kéo dài tới chân trời: những cột mốc nhỏ dần hiện lần lượt */
const CotMocXa = ({t}: {t: number}) => (
  <>
    {Array.from({length: 7}, (_, k) => {
      const a = smooth((t - (P.man + 0.1 + 0.28 * k)) / 0.35);
      if (a <= 0.01) return null;
      const s = 0.62 * Math.pow(0.86, k) * a;
      return (
        <g key={k} transform={`translate(${4700 + 330 * k} ${Y_VIA - 8}) scale(${s})`} opacity={Math.max(0, 1 - k * 0.11)}>
          <CotMoc x={0} y={0} />
        </g>
      );
    })}
  </>
);

/** Cảnh Phố gan của Chương 1 ở giây tuyệt đối t (không chữ nhãn, không ruy băng) */
export const PhoGanC1 = ({t}: {t: number}) => {
  const cam = mayPho(t);
  const vs = virusSong(t);
  const vd = virusDuong(t);
  const kVien = tienMuot(t, P.vienTu, P.vienTu + 2.3);
  const nhipMay = 1;
  const ra = 1 - tienMuot(t, P.cap - 0.9, P.cap);
  return (
    <PhoGanTheGioi
      t={t}
      cam={cam}
      nha={(i) => nhaC1(i, t)}
      viem={(i) => viemC1(i, t)}
      nhipMay={nhipMay}
      tienCanh={!(t > P.theo + 1.2 && t < P.tinTot + 0.3)}
      truoc={
        <g transform={`translate(${HOME_PHO.x} 760)`} opacity={ra}>
          <path d={duongVienGan(2700)} fill="#e3b4a6" opacity={0.4 * kVien} />
          <NetMuc d={duongVienGan(2700)} p={kVien} mau={N} w={11} op={0.85} />
        </g>
      }
    >
      <CotMoc x={COT_MOC.x} y={COT_MOC.y} />
      <LichLat x={LICH_C2.x} y={LICH_C2.y} t={t} tu={P.cap + 0.6} den={P.sauThang + 2.4} toc={0.45} />
      <LichLat x={LICH_C3.x} y={LICH_C3.y} t={t} tu={P.virusO} den={P.theo} toc={1.0} />
      <CotMocXa t={t} />
      <BienTheGioi t={t} z={cam.z} />
      <Tram x={TRAM[0]} kieu="vacxin" t={t} t0={P.phongNgua} />
      <Tram x={TRAM[1]} kieu="theodoi" t={t} t0={P.theoDoi} />
      <Tram x={TRAM[2]} kieu="dieutri" t={t} t0={P.dieuTri} />
      {vs && <Virus x={vs.x} y={vs.y} r={R_VIRUS} goc={vs.goc} co={vs.co} />}
      {vd && <Virus x={vd.x} y={vd.y} r={R_VIRUS} goc={vd.goc} co={vd.co} />}
    </PhoGanTheGioi>
  );
};

/** Nhãn gắn toạ độ thế giới (tối đa 2 cùng lúc), vẽ trên cảnh */
const NhanCh1 = ({t}: {t: number}) => {
  const cam = mayPho(t);
  const vi = (tt: number) => {
    const v = virusDuong(tt);
    return v ? {x: v.x, y: v.y - 30} : {x: 3000, y: 1300};
  };
  const tbd = {x: BAN_DO.x + VUNG_TBD.cx * BAN_DO.k, y: BAN_DO.y + VUNG_TBD.cy * BAN_DO.k};
  const n = (mucTieu: {x: number; y: number} | ((t: number) => {x: number; y: number}), lech: {x: number; y: number}, text: string, tu: number, den: number) => (
    <NhanTheGioi t={t} cam={cam} home={HOME_PHO} mucTieu={mucTieu} lech={lech} text={text} tu={tu} den={den} />
  );
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {n({x: 2715, y: 342}, {x: -120, y: -150}, CHU_A.a_gan, P.nhanGan, P.nhanGan + 1.6)}
      {n(vi, {x: 80, y: 95}, CHU_A.a_cap, P.cap, P.cap + 1.8)}
      {n({x: COT_MOC.x, y: COT_MOC.y - 250}, {x: 90, y: -120}, CHU_A.a_sauThang, P.sauThang, P.sauThang + 2.2)}
      {n(vi, {x: 80, y: 95}, CHU_A.a_man, P.man, P.man + 2.0)}
      {n(tbd, {x: -60, y: 150}, CHU_A.a_khoang5, P.s5, P.s5 + 2.4)}
      {n({x: TRAM[0], y: Y_VIA - 330}, {x: -40, y: -110}, CHU_A.a_vacXin, P.phongNgua, P.phongNgua + 1.5)}
      {n({x: TRAM[1], y: Y_VIA - 330}, {x: 40, y: -110}, CHU_A.a_theoDoi, P.theoDoi, P.theoDoi + 1.7)}
      {n({x: TRAM[2], y: Y_VIA - 330}, {x: 60, y: -110}, CHU_A.a_dieuTri, P.dieuTri, P.dieuTri + 1.6)}
    </svg>
  );
};

export const Chuong1 = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 1) return null;
  const t = frame / FPS;
  const tw = Math.min(t, P.dongBang);
  const co = tiLeCo(t, P.dongBang, P.coXong);
  const p = smooth((t - P.dongBang) / (P.coXong - P.dongBang));
  const choi = t <= P.dongBang + 0.001;
  return (
    <AbsoluteFill style={{background: GIAY_NEN}}>
      {p > 0 && <div style={{position: 'absolute', left: GIAY.x, top: GIAY.y + BONG_DY, width: GIAY.w, height: GIAY.h, background: MUC_NAU, opacity: 0.17 * smooth((p - 0.4) / 0.6)}} />}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', background: GIAY_MAU, transform: `scale(${co})`, transformOrigin: '50% 50%'}}>
        <PhoGanC1 t={tw} />
      </div>
      {p > 0 && <div style={{position: 'absolute', left: GIAY.x - 2, top: GIAY.y - 2, width: GIAY.w + 4, height: GIAY.h + 4, boxSizing: 'border-box', border: `4px solid ${MUC_NAU}`, opacity: smooth((p - 0.7) / 0.3)}} />}
      {choi && (
        <>
          <NhanCh1 t={t} />
          <RuyBangChuong frame={frame} ten={nhanChuong(1)} batDau={khungBatDauChuong(1)} kieu="pho" />
        </>
      )}
    </AbsoluteFill>
  );
};

export {T1};
