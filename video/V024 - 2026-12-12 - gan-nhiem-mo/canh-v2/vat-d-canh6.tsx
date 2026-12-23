/* Mười cảnh Chương 6 "Xử lý và phòng ngừa" của khe D (c6-1 … c6-10). Bối cảnh trong nhà (phòng ăn, bếp, phòng khám) và công viên trong khuôn viên; không vẽ nhà nhìn từ ngoài, không dãy phố.
   Vật hiện đúng lúc có SFX theo k('cụm'). Hai cảnh mềm c6-6 (rượu bia) và c6-7 (bữa cơm gia đình) chỉ có một tiếng tick nhẹ nên hình nhẹ nhàng.
   Không hứa khỏi bệnh: mức chắc chắn đúng như lời ("có thể giúp", "có thể giảm"). Chữ ở chu-d.ts. */
import {GanVe} from './vat-gan-2d';
import {CHU_D as C} from './chu-d';
import {BacSi, BangKep, BanLamViec, GheDon, NGHI, tayToi, tron, XANH_YTE} from './vat-d';
import {
  BatCom, CanSucKhoe, ChaiBia, ChaiDauOLiu, DiaTrungHai, DoCheBien, IcBacSi, IcBat, IcCamTay, IcCan, IcChayBo, IcDuong, IcGanNho, IcHuyetAp, IcMoMau, IcRuou, IcTim, KeThuoc, LichTuan, LoThao, LyNgot,
  LyRuou, MonAn, GoiThao, NenBep, NenCongVien,
} from './vat-d2';
import {CAM, DO, NAVY, XANH_LA, DauTich, MuiTen, Nhan, NhomNay, Svg, The, hien, nay, an, type Bang} from './ve-chung';
import {Bong, Bui, NguoiDung, NhanMinhHoa, Phong, TheThongTin} from './ve-giau';

const SAN = 872;
const tho = (t: number) => Math.sin(t * 1.4);
const rangRoi = (t: number, at: number, y0: number, y1: number, d = 0.55) => {
  // rơi xuống rồi nảy nhẹ: trả y hiện tại
  const u = Math.min(1, Math.max(0, (t - at) / d));
  if (u <= 0) return y0 - 200;
  const roi = y0 + (y1 - y0) * (u * u);
  return u < 1 ? roi : y1 - 10 * Math.sin(Math.min(1, (t - at - d) / 0.25) * Math.PI) * (t - at - d < 0.25 ? 1 : 0);
};
const lac = (t: number, p = 0.9, bien = 2.5) => bien * Math.sin(t * p);

/* ---------------- c6-1: chăm sóc bắt đầu từ lối sống: ăn uống, vận động, cân nặng ---------------- */
const TRU: {x: number; mau: string; nhan: string; ic: JSX.Element}[] = [
  {x: 520, mau: '#7fb36f', nhan: C.d_anUong, ic: <IcBat />},
  {x: 960, mau: '#6c9bd1', nhan: C.d_vanDong, ic: <IcChayBo />},
  {x: 1400, mau: '#ef9d4a', nhan: C.d_canNang, ic: <IcCan />},
];
const c61: Bang = ({t, k}) => {
  const tBat = k('bắt đầu');
  const tLoi = k('lối sống');
  const tm = [k('ăn'), k('vận'), k('cân')];
  const roof = hien(t, tBat, 0.7);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 1500, y: 230, w: 300, h: 240}} den={null} tranh={false} cay={false} tuong="#f6e8cf" mo={0.15} />
        {/* nền móng */}
        <g>
          <Bong x={960} y={846} rx={760} ry={22} />
          <rect x={250} y={780} width={1420} height={56} rx={14} fill="#d9c4a2" />
          <rect x={250} y={780} width={1420} height={12} rx={6} fill="#fff" opacity={0.35} />
          <rect x={290} y={836} width={1340} height={28} rx={10} fill="#c5ad86" />
        </g>
        {/* ba trụ */}
        {TRU.map((p, i) => {
          const g = hien(t, tm[i], 0.55);
          const w = 300;
          return (
            <g key={i}>
              <g transform={`translate(${p.x} 780) scale(1 ${g}) translate(${-p.x} -780)`}>
                <rect x={p.x - w / 2} y={420} width={w} height={360} rx={18} fill={p.mau} />
                <rect x={p.x - w / 2} y={420} width={w * 0.24} height={360} rx={18} fill="#fff" opacity={0.16} />
                <rect x={p.x + w * 0.3} y={420} width={w * 0.2} height={360} rx={12} fill="#000" opacity={0.08} />
                {[-80, 0, 80].map((dx) => (
                  <path key={dx} d={`M ${p.x + dx} 440 V 760`} stroke="#fff" strokeWidth={5} opacity={0.2} />
                ))}
                <rect x={p.x - w / 2 - 20} y={404} width={w + 40} height={32} rx={10} fill={p.mau} />
                <rect x={p.x - w / 2 - 20} y={404} width={w + 40} height={8} rx={4} fill="#fff" opacity={0.3} />
              </g>
              <g opacity={hien(t, tm[i] + 0.25, 0.4)} transform={`translate(${p.x} ${580 + 3 * Math.sin(t * 1.6 + i)})`}>
                <circle r={84} fill="#fffdf8" />
                <circle r={84} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} />
                <g transform="scale(1.55)">{p.ic}</g>
              </g>
            </g>
          );
        })}
        {/* mái: dầm + tam giác, gan nhỏ ở đỉnh */}
        <g transform={`translate(0 ${-70 * (1 - roof)})`} opacity={roof}>
          <path d="M 250 392 L 960 180 L 1670 392 Z" fill="#e7d0a8" stroke="#c5ad86" strokeWidth={6} strokeLinejoin="round" />
          <path d="M 250 392 L 960 180 L 960 392 Z" fill="#fff" opacity={0.2} />
          <rect x={250} y={386} width={1420} height={46} rx={12} fill="#c5ad86" />
          <g transform={`translate(960 ${300 + 3 * Math.sin(t * 1.6)}) scale(0.4)`}>
            <GanVe mo={0.1} sang={0.8} />
          </g>
        </g>
        {/* bác sĩ và người bệnh hai bên, mỉm cười */}
        <g transform={`translate(130 ${SAN})`}>
          <BacSi s={0.82} toc="nu" mat="vui" tayT={NGHI} tayP={tron(NGHI, [100, 14], hien(t, tBat, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        <g transform={`translate(1790 ${SAN})`}>
          <NguoiDung s={0.82} ao="#e9a48e" quan="#5b6478" toc="ba" mat="vui" tayT={tron(NGHI, [100, 14], hien(t, tBat + 0.3, 0.8))} tayP={NGHI} tho={tho(t + 1)} dauNghieng={lac(t, 0.7, 2)} />
        </g>
        <Bui t={t} so={14} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={51} toc={8} />
      </Svg>
      <Nhan t={t} at={tLoi} x={960} y={346} text={C.d_loiSong} nen="#8a6a4a" co={44} />
      {TRU.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: p.x - 150, top: 690, width: 300, textAlign: 'center', fontSize: 52, fontWeight: 900, color: '#fff', opacity: hien(t, tm[i] + 0.3, 0.4), textShadow: '0 3px 8px rgba(0,0,0,0.25)'}}>
          {p.nhan}
        </div>
      ))}
      <NhanMinhHoa t={t} at={tBat} x={760} y={858} />
    </>
  );
};

/* ---------------- c6-2: giảm 3–5% cân nặng giảm mỡ; 7–10% giảm cả viêm ---------------- */
const HangGiam = ({t, at, tCuoi, pct, nhan, mo0, mo1, viem, y}: {t: number; at: number; tCuoi: number; pct: string; nhan: string; mo0: number; mo1: number; viem: boolean; y: number}) => {
  const g = hien(t, tCuoi, 0.9);
  const mo = mo0 + (mo1 - mo0) * g;
  const glow = viem ? 1 - g : 0;
  return (
    <The t={t} at={at} x={640} y={y} w={1210} h={270} nen="#fffdf8">
      <div style={{display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between', padding: '0 16px'}}>
        <div style={{textAlign: 'left', width: 420}}>
          <div style={{fontSize: 104, fontWeight: 900, color: CAM, lineHeight: 1, opacity: hien(t, at + 0.7, 0.4)}}>{pct}</div>
          <div style={{fontSize: 40, fontWeight: 800, color: NAVY, marginTop: 6}}>{C.d_canNangNho}</div>
        </div>
        <svg width={110} height={60} viewBox="0 0 110 60" style={{flex: 'none'}}>
          <path d="M 8 30 H 84 M 64 10 L 90 30 L 64 50" fill="none" stroke={CAM} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={hien(t, at + 0.9, 0.4)} />
        </svg>
        <svg width={290} height={200} viewBox="-230 -150 460 300" style={{flex: 'none', overflow: 'visible'}}>
          {glow > 0.02 && (
            <g opacity={glow * (0.75 + 0.25 * Math.sin(t * 6))}>
              <ellipse cx={0} cy={-6} rx={260} ry={170} fill="url(#vg-hao-quang)" />
              <ellipse cx={0} cy={-6} rx={250} ry={160} fill="none" stroke="#ff6a4a" strokeWidth={10} strokeDasharray="22 18" opacity={0.7} />
            </g>
          )}
          <g transform={`translate(0 ${3 * Math.sin(t * 1.5)})`}>
            <GanVe s={0.9} mo={mo} />
          </g>
        </svg>
        <div style={{width: 280, textAlign: 'left', fontSize: 42, fontWeight: 900, color: g > 0.5 ? XANH_LA : NAVY, lineHeight: 1.15, opacity: hien(t, tCuoi - 0.2, 0.4)}}>{nhan}</div>
      </div>
    </The>
  );
};

const c62: Bang = ({t, k}) => {
  const tThua = k('thừa cân');
  const tG1 = k('giảm', 1);
  const tMo = k('mỡ');
  const tG2 = k('giảm', 3);
  const tViem = k('giảm', 4);
  const g1 = hien(t, tMo, 1);
  const g2 = hien(t, tViem, 1);
  const sx = 1.08 - 0.1 * g1 - 0.05 * g2;
  const kim = 0.78 - 0.2 * g1 - 0.12 * g2;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 110, y: 190, w: 320, h: 250}} den={null} tranh={false} cay={false} tuong="#f3e2c7" mo={0.12} />
        {/* người trên cân */}
        <g transform={`translate(340 ${SAN})`}>
          <CanSucKhoe kim={kim} />
        </g>
        <g transform={`translate(340 ${SAN - 28}) scale(${sx} 1)`}>
          <NguoiDung s={1} ao="#e9a48e" quan="#5b6478" toc="nu" mat={g2 > 0.5 ? 'vui' : 'binh'} tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        <Bui t={t} so={14} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={52} toc={8} />
      </Svg>
      <Nhan t={t} at={tThua} x={340} y={282} text={C.d_nguoiThuaCan} nen={NAVY} co={34} />
      <HangGiam t={t} at={tG1} tCuoi={tMo} pct={C.d_pct35} nhan={C.d_giamMo} mo0={0.95} mo1={0.45} viem={false} y={225} />
      <HangGiam t={t} at={tG2} tCuoi={tViem} pct={C.d_pct710} nhan={C.d_giamViem} mo0={0.45} mo1={0.2} viem y={525} />
      <NhanMinhHoa t={t} at={tG1} x={640} y={840} />
      {void [g1, g2]}
    </>
  );
};

/* ---------------- c6-3: giảm từ từ; giảm quá nhanh hoặc thiếu dinh dưỡng có thể làm bệnh gan nặng hơn ---------------- */
const BieuDo = ({t, at, mau, duong, dai, dau}: {t: number; at: number; mau: string; duong: string; dai: number; dau: number}) => {
  const p = hien(t, at, 1.1);
  return (
    <svg width={640} height={300} viewBox="0 0 640 300" style={{marginTop: 8}}>
      <path d="M 40 20 V 270 H 620" fill="none" stroke="#c9b894" strokeWidth={5} strokeLinecap="round" />
      {[80, 140, 200].map((y) => (
        <line key={y} x1={40} y1={y} x2={620} y2={y} stroke="#efe2cb" strokeWidth={3} strokeDasharray="4 10" />
      ))}
      <path d={duong} fill="none" stroke={mau} strokeWidth={14} strokeLinecap="round" strokeDasharray={dai} strokeDashoffset={dai * (1 - p)} />
      <circle cx={dau} cy={0} r={0} />
    </svg>
  );
};

const c63: Bang = ({t, k}) => {
  const tTu = k('từ từ');
  const tNhanh = k('quá nhanh');
  const tThieu = k('thiếu dinh dưỡng');
  const tNang = k('nặng hơn');
  const gNang = hien(t, tNang - 0.4, 0.5);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} dongHo tuong="#e4eee8" mo={0.1} />
        <g transform={`translate(130 ${SAN})`}>
          <BacSi s={0.88} toc="nam" mat="binh" tayT={NGHI} tayP={tron(NGHI, [96, 14], hien(t, tTu, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={53} toc={8} />
      </Svg>
      {/* thẻ trái: giảm từ từ */}
      <The t={t} at={tTu - 0.2} x={290} y={200} w={730} h={600} tam="tren" nen="#fffdf8" vien="#bfe0b4">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 4}}>
          <svg width={64} height={64} viewBox="-32 -32 64 64">
            <DauTich x={0} y={0} r={30} />
          </svg>
          <div style={{fontSize: 56, fontWeight: 900, color: XANH_LA}}>{C.d_tuTu}</div>
        </div>
        <BieuDo t={t} at={tTu} mau={XANH_LA} duong="M 40 50 C 200 60 400 130 600 200" dai={640} dau={0} />
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 6}}>
          <svg width={190} height={120} viewBox="-230 -140 460 280">
            <GanVe s={0.95} mo={0.35} />
          </svg>
          <svg width={70} height={70} viewBox="-35 -35 70 70" style={{opacity: hien(t, tTu + 1.4, 0.4)}}>
            <DauTich x={0} y={0} r={32} />
          </svg>
        </div>
      </The>
      {/* thẻ phải: giảm quá nhanh */}
      <The t={t} at={tNhanh - 0.2} x={1060} y={200} w={730} h={600} tam="tren" nen="#fffdf8" vien="#f0b7ae">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 4}}>
          <svg width={64} height={64} viewBox="-32 -32 64 64">
            <DauTich x={0} y={0} r={30} dung={false} />
          </svg>
          <div style={{fontSize: 56, fontWeight: 900, color: DO}}>{C.d_quaNhanh}</div>
        </div>
        <div style={{position: 'relative'}}>
          <BieuDo t={t} at={tNhanh} mau={DO} duong="M 40 40 C 130 44 150 150 210 250 C 300 272 450 272 600 274" dai={760} dau={0} />
          <div style={{position: 'absolute', right: 6, top: 8, opacity: hien(t, tThieu, 0.4), transform: `scale(${0.85 + 0.15 * nay(t, tThieu, 0.5)})`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff1e6', border: '3px solid #f0b7ae', borderRadius: 999, padding: '6px 20px 6px 10px'}}>
              <svg width={64} height={44} viewBox="-40 -26 80 52">
                <ellipse rx={34} ry={14} cy={6} fill="#fff" stroke="#c9b894" strokeWidth={4} />
                <ellipse rx={20} ry={7} cy={5} fill="#f4ede0" />
                <path d="M -28 -20 L 28 24 M 28 -20 L -28 24" stroke={DO} strokeWidth={6} strokeLinecap="round" />
              </svg>
              <div style={{fontSize: 32, fontWeight: 900, color: DO}}>{C.d_thieuDD}</div>
            </div>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 6, opacity: hien(t, tNang - 0.6, 0.4)}}>
          <svg width={190} height={120} viewBox="-230 -140 460 280" style={{overflow: 'visible'}}>
            <ellipse cx={0} cy={0} rx={250} ry={160} fill="url(#vg-hao-quang)" opacity={0.6 * gNang} />
            <GanVe s={0.95} mo={0.8} />
            <g transform="translate(150 -90) scale(1.6)" opacity={gNang}>
              <path d="M 0 -30 L 30 22 H -30 Z" fill="#f6c24a" stroke={DO} strokeWidth={5} strokeLinejoin="round" />
              <path d="M 0 -14 V 8" stroke={DO} strokeWidth={6} strokeLinecap="round" />
              <circle cy={15} r={3.5} fill={DO} />
            </g>
          </svg>
          <div style={{fontSize: 36, fontWeight: 800, color: DO, lineHeight: 1.15}}>{C.d_nangHon}</div>
        </div>
      </The>
      <NhanMinhHoa t={t} at={tTu} x={290} y={820} />
    </>
  );
};

/* ---------------- c6-4: ăn kiểu Địa Trung Hải; hạn chế thực phẩm chế biến sẵn; tránh đồ uống có đường ---------------- */
const c64: Bang = ({t, k}) => {
  const tDia = k('địa trung hải');
  const tChe = k('chế');
  const tTranh = k('tránh');
  const p = hien(t, tDia, 0.8);
  const yChe = rangRoi(t, tChe, 400, 700);
  const yTranh = rangRoi(t, tTranh, 400, 700);
  return (
    <>
      <Svg>
        <NenBep t={t} />
        {/* người nấu ăn */}
        <g transform={`translate(880 ${SAN})`}>
          <NguoiDung s={1} ao="#fffdf8" quan="#6b5b73" toc="nu" mat="vui" tayT={NGHI} tayP={tron(NGHI, tayToi(1, 880, SAN, 1, 1130, 520), hien(t, tDia, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)}>
            <path d="M -50 -330 L 50 -330 L 60 -120 L -60 -120 Z" fill="#e9a48e" />
            <path d="M -22 -390 L -50 -330 M 22 -390 L 50 -330" stroke="#e9a48e" strokeWidth={6} />
            <rect x={-40} y={-250} width={80} height={44} rx={8} fill="#000" opacity={0.07} />
          </NguoiDung>
        </g>
        {/* bàn ăn bên phải với đĩa Địa Trung Hải */}
        <g transform={`translate(1470 ${SAN})`}>
          <BanLamViec rong={720} cao={230} mau="#d9a86c" />
        </g>
        <g transform={`translate(1450 ${SAN - 226 - 8 * (1 - p)}) scale(1.25)`} opacity={p}>
          <DiaTrungHai t={t} p={p} />
        </g>
        <g transform={`translate(1740 ${SAN - 228}) scale(1.15)`} opacity={hien(t, tDia + 0.3, 0.5)}>
          <ChaiDauOLiu />
        </g>
        <g transform={`translate(1120 ${SAN - 228}) scale(1.2)`} opacity={hien(t, tDia + 0.5, 0.5)}>
          <path d="M -34 -34 H 34 C 32 -8 16 4 0 4 C -16 4 -32 -8 -34 -34 Z" fill="#fff" stroke="#e7d6b8" strokeWidth={4} />
          {[[-16, -38], [0, -42], [16, -38], [-6, -48], [8, -50]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={9} ry={6} fill={i % 2 ? '#b9834f' : '#c99560'} transform={`rotate(${i * 25} ${x} ${y})`} />
          ))}
        </g>
        {/* thực phẩm chế biến sẵn và ly ngọt trên bàn bếp bên trái */}
        <g transform={`translate(300 ${yChe})`} opacity={hien(t, tChe, 0.1)}>
          <DoCheBien />
        </g>
        <g transform={`translate(640 ${yTranh})`} opacity={hien(t, tTranh, 0.1)}>
          <LyNgot t={t} />
        </g>
        <g transform="translate(470 585)" opacity={hien(t, tChe + 0.6, 0.3)}>
          <circle r={26} fill={CAM} />
          <path d="M 0 -12 V 4" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
          <circle cy={13} r={3.5} fill="#fff" />
        </g>
        <g opacity={hien(t, tTranh + 0.6, 0.3)} transform="translate(700 520)">
          <DauTich x={0} y={0} r={30} dung={false} />
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={54} toc={8} />
      </Svg>
      <TheThongTin t={t} at={tDia} x={1100} y={190} w={720} tieuDe={C.d_diaTrungHai} mau={XANH_LA} bieuTuong={<IcBat />} coTieuDe={50} />
      <Nhan t={t} at={tChe + 0.1} x={330} y={500} text={C.d_cheBienSan} nen={CAM} co={32} />
      <Nhan t={t} at={tTranh + 0.1} x={560} y={420} text={C.d_doUongDuong} nen={DO} co={32} />
    </>
  );
};

/* ---------------- c6-5: trên 150 phút mỗi tuần, vừa phải như đi bộ nhanh; có lợi ngay cả khi chưa giảm cân ---------------- */
const c65: Bang = ({t, b, k}) => {
  const tVan = k('vận động');
  const t150 = k('150');
  const tVua = k('vừa phải');
  const tLoi = k('lợi');
  const dien = 5 * hien(t, t150, 1.8);
  const u = (t - b) * 3.2;
  const buoc = Math.sin(u * 2);
  const hai = (dx: number, ph: number, toc: 'nam' | 'nu', ao: string, quan: string) => {
    const s = Math.sin(u * 2 + ph);
    return (
      <g transform={`translate(${440 + dx + 12 * (t - b)} ${SAN - 7 * Math.abs(s)})`}>
        <NguoiDung s={0.96} ao={ao} quan={quan} toc={toc} mat="vui" tayT={[16 + 26 * s, 12]} tayP={[16 - 26 * s, 12]} nghieng={1.4 * s} tho={0} />
      </g>
    );
  };
  void buoc;
  return (
    <>
      <Svg>
        <NenCongVien t={t} />
        {hai(0, 0, 'nam', '#6c9bd1', '#4f5d75')}
        {hai(330, 1.6, 'nu', '#e9a48e', '#5b6478')}
        <Bui t={t} so={10} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={55} toc={8} />
      </Svg>
      <NhomNay1 t={t} at={tVan} x={1000} y={190}>
        <svg width={830} height={270} viewBox="0 0 830 270" style={{overflow: 'visible'}}>
          <g transform="translate(9 10)">
            <LichTuan nhan={[C.d_t2, C.d_t3, C.d_t4, C.d_t5, C.d_t6, C.d_t7, C.d_cn]} dien={dien} t={t - t150} tieuDe={C.d_tren150} />
          </g>
        </svg>
      </NhomNay1>
      <Nhan t={t} at={tVua} x={1416} y={516} text={C.d_vuaPhai} nen={NAVY} co={40} />
      <The t={t} at={tLoi} x={1040} y={590} w={780} h={150} nen="#effaea" vien="#bfe0b4">
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <svg width={86} height={80} viewBox="-50 -42 100 84">
            <g transform={`scale(${1 + 0.08 * Math.sin(t * 6)})`}>
              <IcTim />
            </g>
          </svg>
          <div style={{fontSize: 42, fontWeight: 900, color: XANH_LA, lineHeight: 1.15, textAlign: 'left'}}>{C.d_coLoiNgay}</div>
        </div>
      </The>
    </>
  );
};
const NhomNay1 = ({t, at, x, y, children}: {t: number; at: number; x: number; y: number; children: React.ReactNode}) => {
  const s = nay(t, at, 0.5);
  const op = hien(t, at, 0.3);
  if (op <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: op, transform: `scale(${0.9 + 0.1 * s})`, transformOrigin: '50% 0'}}>{children}</div>;
};

/* ---------------- c6-6: rượu bia nên hạn chế; đã có xơ hoá hoặc xơ gan thường dặn bỏ hẳn (cảnh mềm) ---------------- */
const c66: Bang = ({t, k}) => {
  const tHan = k('hạn chế');
  const tXo = k('xơ hoá');
  const tBac = k('bác sĩ thường');
  const lui = hien(t, tHan, 0.8);
  const bo = hien(t, tXo, 0.8);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 120, y: 200, w: 260, h: 220}} den={null} tranh={false} cay={false} tuong="#f3e4c9" mo={0.1} />
        <g transform={`translate(440 ${SAN})`}>
          <GheDon s={1.45} />
        </g>
        <g transform={`translate(820 ${SAN})`}>
          <GheDon s={1.45} mau="#b9834f" dem="#8fb3a2" />
        </g>
        <g transform={`translate(440 ${SAN})`}>
          <NguoiDung s={1.12} ngoi ao="#7fa7d4" quan="#4f5d75" toc="nam" mat="binh" tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.6, 2)} />
        </g>
        <g transform={`translate(820 ${SAN})`}>
          <BacSi s={1.12} ngoi toc="nu" mat="binh" tayT={NGHI} tayP={tron(NGHI, tayToi(1, 820, SAN, 1.12, 720, 690, 70), hien(t, tBac - 0.4, 0.9))} tho={tho(t + 1)} dauNghieng={lac(t, 0.7, 3)} />
        </g>
        <g transform={`translate(630 ${SAN})`}>
          <BanLamViec rong={800} cao={196} mau="#c99560" />
        </g>
        <g transform={`translate(560 ${SAN - 192}) scale(1.15)`}>
          <ChaiBia />
        </g>
        <g transform={`translate(650 ${SAN - 192}) scale(1.15)`}>
          <LyRuou kieu="bia" />
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={56} toc={5} />
      </Svg>
      <TheThongTin
        t={t}
        at={tHan}
        x={1150}
        y={220}
        w={700}
        tieuDe={`${C.d_ruouBia}: ${C.d_haNChe}`}
        mau={XANH_YTE}
        bieuTuong={<IcRuou />}
        coTieuDe={46}
        coDong={36}
        dong={[]}
      >
        <svg width={620} height={96} viewBox="0 0 620 96">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${70 + i * 120} 84) scale(0.62)`} opacity={i === 0 ? 1 : 1 - 0.75 * lui}>
              <LyRuou kieu="bia" />
            </g>
          ))}
          <path d="M 400 48 H 520 M 496 30 L 524 48 L 496 66" fill="none" stroke={XANH_LA} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={lui} />
          <g transform="translate(572 84) scale(0.62)" opacity={lui}>
            <LyRuou kieu="bia" />
          </g>
        </svg>
      </TheThongTin>
      <TheThongTin
        t={t}
        at={tXo}
        x={1150}
        y={520}
        w={700}
        tieuDe={C.d_boHan}
        mau={DO}
        cam
        bieuTuong={<IcCamTay />}
        coTieuDe={46}
        coDong={36}
        dong={[
          {text: C.d_xoHoaXoGan, at: tXo + 0.2},
          {text: C.d_bacSiDan, at: tBac, mau: NAVY},
        ]}
      />
      <div style={{position: 'absolute', left: 1180, top: 810, opacity: bo * 0.9}}>
        <svg width={120} height={70} viewBox="-230 -140 460 280">
          <GanVe s={0.95} mo={0.1} xo={0.8} />
        </svg>
      </div>
      <NhanMinhHoa t={t} at={tXo} x={1320} y={826} />
    </>
  );
};

/* ---------------- c6-7: không cần kiêng khem quá khắt khe; thỉnh thoảng món thích vẫn được, điều độ; rượu bia giữ đúng lời dặn (cảnh mềm) ---------------- */
const c67: Bang = ({t, k}) => {
  const tCung = k('cũng');
  const tThinh = k('thỉnh thoảng');
  const tMien = k('miễn');
  const tRieng = k('riêng');
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 100, y: 200, w: 240, h: 200}} den={760} tranh={false} cay={false} tuong="#f6e2c2" mo={0.08} />
        {[400, 740, 1070].map((x, i) => (
          <g key={x} transform={`translate(${x} ${SAN})`}>
            <GheDon s={i === 2 ? 1.1 : 1.5} mau={i === 1 ? '#b9834f' : '#c4704f'} dem={['#d98c6c', '#8fb3a2', '#e8c273'][i]} />
          </g>
        ))}
        <g transform={`translate(400 ${SAN})`}>
          <NguoiDung s={1.14} ngoi ao="#a9cfa4" quan="#6b5b73" toc="ba" mat="vui" tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.6, 3)} />
        </g>
        <g transform={`translate(740 ${SAN})`}>
          <NguoiDung s={1.14} ngoi ao="#7fa7d4" quan="#4f5d75" toc="nam" mat="vui" tayT={NGHI} tayP={NGHI} tho={tho(t + 1)} dauNghieng={lac(t, 0.7, 3)} />
        </g>
        <g transform={`translate(1070 ${SAN})`}>
          <NguoiDung s={0.84} ngoi ao="#f2a79b" quan="#5b6478" toc="tre" mat="vui" tayT={NGHI} tayP={NGHI} tho={tho(t + 2)} dauNghieng={lac(t, 0.9, 4)} />
        </g>
        <g transform={`translate(730 ${SAN})`}>
          <BanLamViec rong={1040} cao={210} mau="#c99560" />
        </g>
        {/* khăn trải + các món vừa phải */}
        <rect x={212} y={SAN - 214} width={1036} height={14} rx={6} fill="#fff7e8" opacity={0.9} />
        <g transform={`translate(330 ${SAN - 200}) scale(1.3)`}>
          <BatCom hoi={0.6 + 0.4 * Math.sin(t * 2)} />
        </g>
        <g transform={`translate(500 ${SAN - 202}) scale(1.3)`}>
          <MonAn kieu="ca" />
        </g>
        <g transform={`translate(670 ${SAN - 202}) scale(1.3)`}>
          <MonAn kieu="rau" />
        </g>
        <g transform={`translate(850 ${SAN - 200}) scale(1.3)`}>
          <MonAn kieu="canh" t={t} />
        </g>
        <g transform={`translate(1040 ${SAN - 202}) scale(1.3)`}>
          <MonAn kieu="trai" />
        </g>
        <Bui t={t} so={16} x0={80} x1={1240} y0={200} y1={880} mau="#ffe9b0" r={4.5} op={0.6} seed={57} toc={5} />
      </Svg>
      <TheThongTin t={t} at={tCung} x={1290} y={190} w={560} tieuDe={C.d_khongKhatKhe} mau={XANH_LA} bieuTuong={<IcBat />} coTieuDe={36} />
      <TheThongTin
        t={t}
        at={tThinh}
        x={1290}
        y={380}
        w={560}
        tieuDe={C.d_thinhThoang}
        mau="#e08a3c"
        bieuTuong={<IcCan />}
        coTieuDe={36}
        coDong={38}
        dong={[{text: C.d_dieuDo, at: tMien, mau: XANH_LA}]}
      />
      <TheThongTin t={t} at={tRieng} x={1290} y={650} w={560} tieuDe={C.d_ruouGiuDung} mau="#5f7fa6" bieuTuong={<IcRuou />} coTieuDe={34} />
    </>
  );
};

/* ---------------- c6-8: kiểm soát tiểu đường, huyết áp, mỡ máu cùng bác sĩ là một phần chăm sóc gan, bảo vệ tim mạch ---------------- */
const c68: Bang = ({t, k}) => {
  const tTieu = k('tiểu đường');
  const tHuyet = k('huyết áp');
  const tMo = k('mỡ');
  const tCham = k('chăm sóc');
  const tTim = k('tim');
  const tCung = k('cùng bác sĩ');
  const CX = [740, 1080, 1420];
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} dongHo tuong="#e3eee8" mo={0.1} />
        <g transform={`translate(300 ${SAN})`}>
          <BacSi s={1} toc="nu" mat="binh" tayT={NGHI} tayP={tron(NGHI, [84, 16], hien(t, tTieu - 0.4, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        <g transform={`translate(1770 ${SAN})`}>
          <NguoiDung s={0.92} ao="#7fa7d4" quan="#4f5d75" toc="nam" mat="vui" tayT={tron(NGHI, [90, 14], hien(t, tCham, 0.8))} tayP={NGHI} tho={tho(t + 1)} dauNghieng={lac(t, 0.7, 2)} />
        </g>
        {/* mũi tên từ ba thẻ vào gan */}
        {[[740, 360, 990, 540], [1080, 360, 1080, 520], [1420, 360, 1170, 540]].map(([x1, y1, x2, y2], i) => (
          <MuiTen key={i} t={t} at={tCham + i * 0.12} x1={x1} y1={y1} x2={x2} y2={y2} mau={XANH_LA} w={9} d={0.5} />
        ))}
        {/* gan ở giữa */}
        <NhomNay t={t} at={tCham} cx={1080} cy={650}>
          <g transform="translate(1080 650)">
            <circle r={170} fill="url(#vg-hao-quang)" opacity={0.9} />
            <g transform={`translate(0 ${3 * Math.sin(t * 1.6)}) scale(0.82)`}>
              <GanVe mo={0.15} sang={0.7} />
            </g>
          </g>
        </NhomNay>
        <MuiTen t={t} at={tTim} x1={1220} y1={650} x2={1370} y2={660} mau={DO} w={9} d={0.5} />
        <NhomNay t={t} at={tTim} cx={1500} cy={650}>
          <g transform={`translate(1500 ${650 + 3 * Math.sin(t * 4)}) scale(${1.9 + 0.08 * Math.sin(t * 6)})`}>
            <IcTim />
          </g>
        </NhomNay>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={58} toc={8} />
      </Svg>
      <TheThongTin t={t} at={tTieu} x={CX[0] - 165} y={210} w={330} tieuDe={C.d_tieuDuongKS} mau="#2c6fb0" bieuTuong={<IcDuong />} coTieuDe={36} />
      <TheThongTin t={t} at={tHuyet} x={CX[1] - 165} y={210} w={330} tieuDe={C.d_huyetAp} mau="#d4623a" bieuTuong={<IcHuyetAp />} coTieuDe={36} />
      <TheThongTin t={t} at={tMo} x={CX[2] - 165} y={210} w={330} tieuDe={C.d_moMau} mau="#c58a1f" bieuTuong={<IcMoMau />} coTieuDe={36} />
      <Nhan t={t} at={tCung} x={300} y={286} text={C.d_cungBacSi} nen={XANH_LA} co={34} />
      <Nhan t={t} at={tCham} x={1080} y={810} text={C.d_chamSocGan} nen={NAVY} co={38} />
      <Nhan t={t} at={tTim} x={1500} y={780} text={C.d_baoVeTim} nen={DO} co={36} />
      <NhanMinhHoa t={t} at={tCham} x={790} y={840} />
    </>
  );
};

/* ---------------- c6-9: không có thuốc thần kỳ; bác sĩ quyết định có cần dùng thuốc hay không; ăn uống và vận động vẫn là nền tảng ---------------- */
const c69: Bang = ({t, k}) => {
  const tSao = k('sao');
  const tKhong = k('không');
  const tThanKy = k('thần kỳ');
  const tCoCan = k('có cần');
  const tKhong2 = k('không', 1);
  const tSauKhi = k('sau khi');
  const tAn = k('ăn');
  const tVan = k('vận');
  const tNen = k('nền');
  const A = hien(t, tKhong, 0.4) * an(t, tCoCan - 0.1, 0.4);
  const B = hien(t, tKhong2, 0.4) * an(t, tAn - 0.2, 0.4);
  void A;
  void B;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} dongHo tuong="#e8f0ec" mo={0.1} />
        {/* kệ thuốc */}
        <g transform="translate(80 250)">
          <KeThuoc t={t} />
        </g>
        {/* người bệnh */}
        <g transform={`translate(790 ${SAN})`}>
          <NguoiDung s={1} ao="#e9a48e" quan="#5b6478" toc="nu" mat={t > tAn ? 'vui' : 'lo'} tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.8, 2.5)} />
        </g>
        {/* dấu hỏi lớn */}
        <NhomNay t={t} at={tSao} cx={790} cy={296} an={tKhong - 0.1}>
          <g transform={`translate(790 ${296 + 4 * Math.sin(t * 3)})`}>
            <circle r={52} fill={CAM} stroke="#fff" strokeWidth={7} />
            <text textAnchor="middle" dominantBaseline="central" y={4} fontSize={72} fontWeight={900} fill="#fff" fontFamily="inherit">
              ?
            </text>
          </g>
        </NhomNay>
        {/* bác sĩ sau bàn */}
        <g transform={`translate(1580 ${SAN})`}>
          <BacSi s={1} toc="nam" mat="binh" tayT={NGHI} tayP={tron(NGHI, [70, 24], hien(t, tKhong2 - 0.3, 0.8))} tho={tho(t + 1)} dauNghieng={lac(t, 0.7, 2.5)} />
        </g>
        <g transform={`translate(1580 ${SAN})`}>
          <BanLamViec rong={420} cao={236} />
        </g>
        <g transform={`translate(1500 ${SAN - 236})`}>
          <BangKep w={112} h={140} xoay={-8} />
        </g>
        {/* nền tảng: hai khối đặt lên bệ */}
        <g opacity={hien(t, tAn - 0.1, 0.3)}>
          <Bong x={1150} y={806} rx={320} ry={16} />
        </g>
        <g transform={`translate(0 ${-18 * (1 - hien(t, tNen, 0.5))})`} opacity={hien(t, tNen, 0.4)}>
          <rect x={870} y={762} width={480} height={74} rx={16} fill="#c5ad86" />
          <rect x={870} y={762} width={480} height={14} rx={7} fill="#fff" opacity={0.3} />
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={59} toc={8} />
      </Svg>
      <Nhan t={t} at={tSao} x={790} y={420} text={C.d_thuocHoi} nen={NAVY} co={36} an={tKhong - 0.1} />
      {/* A: không có thuốc thần kỳ */}
      <TheThongTin t={t} at={tKhong} an={tCoCan - 0.2} x={900} y={190} w={560} tieuDe={C.d_khongThuocThanKy} cam bieuTuong={<IcCamTay />} coTieuDe={44} />
      {/* B: bác sĩ quyết định */}
      <TheThongTin
        t={t}
        at={tKhong2}
        an={tAn - 0.2}
        x={900}
        y={190}
        w={560}
        tieuDe={C.d_bacSiQuyetDinh}
        mau={XANH_YTE}
        bieuTuong={<IcBacSi />}
        coTieuDe={46}
        coDong={36}
        dong={[{text: C.d_sauDanhGia, at: tSauKhi}]}
      />
      {/* C: hai khối nền tảng */}
      {[
        {x: 890, at: tAn, mau: '#7fb36f', nhan: C.d_anUong, ic: <IcBat />},
        {x: 1125, at: tVan, mau: '#6c9bd1', nhan: C.d_vanDong, ic: <IcChayBo />},
      ].map((b, i) => {
        const y = 598 + (hien(t, b.at, 0.4) - 1) * -0 - 170 * (1 - hien(t, b.at, 0.5));
        return (
          <div key={i} style={{position: 'absolute', left: b.x, top: y, width: 210, height: 160, borderRadius: 24, background: b.mau, opacity: hien(t, b.at, 0.3), boxShadow: '0 14px 28px rgba(90,61,34,0.22)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
            <svg width={84} height={84} viewBox="-50 -50 100 100" style={{background: '#fffdf8', borderRadius: 999}}>
              {b.ic}
            </svg>
            <div style={{fontSize: 40, fontWeight: 900, color: '#fff'}}>{b.nhan}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 870, top: 770, width: 480, textAlign: 'center', fontSize: 44, fontWeight: 900, color: '#fff', opacity: hien(t, tNen + 0.1, 0.4)}}>{C.d_nenTang}</div>
      <NhanMinhHoa t={t} at={tThanKy} x={90} y={720} text="Hình minh hoạ" />
    </>
  );
};

/* ---------------- c6-10: đừng tự mua thuốc hay thảo dược; một số có thể làm gan tổn thương thêm; hãy hỏi bác sĩ trước ---------------- */
const c610: Bang = ({t, k}) => {
  const tDung = k('đừng');
  const tThuoc = k('thuốc');
  const tHay = k('hay');
  const tThao = k('thảo dược');
  const tTon = k('tổn thương');
  const tHoi = k('hỏi');
  const tTruoc = k('trước');
  const phone = hien(t, tHoi, 0.7);
  const canhBao = hien(t, tTon, 0.5) * an(t, tHoi - 0.1, 0.4);
  const tick = hien(t, tTruoc, 0.4);
  const VAT = [790, 930, 1070, 1190];
  return (
    <>
      <Svg>
        <NenBep t={t} />
        {/* người bệnh lưỡng lự trước đồ trên bàn bếp */}
        <g transform={`translate(420 ${SAN})`}>
          <NguoiDung s={1.05} ao="#e9a48e" quan="#5b6478" toc="nu" mat={t > tHoi ? 'binh' : 'lo'} tayT={NGHI} tayP={tron(NGHI, tayToi(1, 420, SAN, 1.05, 700, 600), hien(t, tDung, 0.8) * (1 - phone))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2.5)} />
        </g>
        <g transform="translate(790 696) scale(1.4)">
          <LoThao kieu={0} />
        </g>
        <g transform="translate(930 696) scale(1.4)">
          <LoThao kieu={1} mau="#c99560" />
        </g>
        <g transform="translate(1070 696) scale(1.4)">
          <GoiThao />
        </g>
        <g transform="translate(1190 696) scale(1.4)">
          <Bong x={0} y={4} rx={40} ry={7} />
          <rect x={-26} y={-96} width={52} height={96} rx={10} fill="#a8651e" />
          <rect x={-28} y={-112} width={56} height={20} rx={6} fill="#f4efe6" />
          <rect x={-22} y={-74} width={44} height={44} rx={4} fill="#fffdf8" opacity={0.92} />
          <path d="M -14 -90 V -20" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.3} />
        </g>
        {VAT.map((x, i) => (
          <g key={x} opacity={hien(t, tHay + i * 0.12, 0.3)} transform={`translate(${x} ${478 - 4 * Math.sin(t * 8 + i) * (1 - hien(t, tHay + 0.8, 0.3))})`}>
            <DauTich x={0} y={0} r={26} dung={false} />
          </g>
        ))}
        {/* cảnh báo gan */}
        <g transform="translate(1480 276)" opacity={canhBao}>
          <circle cx={6} cy={12} r={112} fill="#3a2614" opacity={0.14} />
          <circle r={108} fill="#fffdf8" stroke="#f0b7ae" strokeWidth={7} />
          <g transform="scale(0.56)">
            <GanVe mo={0.8} sang={0} />
          </g>
          <g transform="translate(74 -70)">
            <path d="M 0 -42 L 42 30 H -42 Z" fill="#f6c24a" stroke={DO} strokeWidth={6} strokeLinejoin="round" transform={`scale(${1 + 0.06 * Math.sin(t * 7)})`} />
            <path d="M 0 -14 V 10" stroke={DO} strokeWidth={8} strokeLinecap="round" />
            <circle cy={22} r={5} fill={DO} />
          </g>
        </g>
        {/* điện thoại: hỏi bác sĩ */}
        <g transform={`translate(1650 ${500 + 320 * (1 - phone)})`} opacity={phone}>
          <rect x={-150} y={-280} width={300} height={560} rx={44} fill="#2d3f55" />
          <rect x={-134} y={-264} width={268} height={528} rx={32} fill="#eaf4f1" />
          <rect x={-40} y={-276} width={80} height={10} rx={5} fill="#13283d" />
          <g transform="translate(0 -150)">
            <circle r={78} fill="#cfe8e2" />
            <g transform="translate(0 4) scale(0.95)">
              <BacSiBan />
            </g>
          </g>
          <rect x={-114} y={-40} width={228} height={150} rx={24} fill="#fff" stroke="#bfe0b4" strokeWidth={4} />
          <path d="M -40 110 L -52 138 L -12 110 Z" fill="#fff" stroke="#bfe0b4" strokeWidth={4} />
        </g>
        <g transform={`translate(1762 ${220 + 320 * (1 - phone)})`} opacity={tick * phone}>
          <DauTich x={0} y={0} r={36} />
        </g>
        <Bui t={t} so={10} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={60} toc={8} />
      </Svg>
      <Nhan t={t} at={tDung} x={990} y={400} text={C.d_dungTuMua} nen={DO} co={52} />
      <Nhan t={t} at={tThao} x={860} y={772} text={C.d_thaoDuoc} nen="#5f9a5a" co={30} />
      <Nhan t={t} at={tThuoc} x={1190} y={772} text={C.d_thuoc} nen="#a8651e" co={30} />
      <Nhan t={t} at={tTon} an={tHoi - 0.1} x={1480} y={416} text={C.d_ganTonThuong} nen={CAM} co={30} />
      <div style={{position: 'absolute', left: 1516, top: 500 + 320 * (1 - phone) - 30, width: 268, opacity: phone * hien(t, tHoi, 0.5), textAlign: 'center', fontSize: 36, fontWeight: 900, color: NAVY, lineHeight: 1.2}}>{C.d_hoiBacSi}</div>
      <NhanMinhHoa t={t} at={tTon} x={700} y={840} />
    </>
  );
};const BacSiBan = () => (
  <g>
    <path d="M -60 64 C -60 18 60 18 60 64 Z" fill="#f6f7f4" />
    <path d="M -14 26 L 0 54 L 14 26 Z" fill="#5fb7a6" />
    <circle cy={-14} r={34} fill="#f4cfae" stroke="#e2b08a" strokeWidth={3} />
    <path d="M -36 -16 C -34 -52 34 -52 36 -16 C 26 -34 -26 -34 -36 -16 Z" fill="#4b3022" />
    <circle cx={-12} cy={-12} r={4.5} fill="#2e2119" />
    <circle cx={12} cy={-12} r={4.5} fill="#2e2119" />
    <path d="M -10 6 Q 0 14 10 6" stroke="#8c3b34" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    <path d="M -22 -34 H 22" stroke="#fff" strokeWidth={0} />
  </g>
);

export const BANG_C6: Record<string, Bang> = {'c6-1': c61, 'c6-2': c62, 'c6-3': c63, 'c6-4': c64, 'c6-5': c65, 'c6-6': c66, 'c6-7': c67, 'c6-8': c68, 'c6-9': c69, 'c6-10': c610};

