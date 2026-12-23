/* Bảng cảnh của khe D: Chương 5 "Những điều đừng làm" và Chương 6 "Ai có nguy cơ, và phòng ngừa".
   Chương 5: mỗi cảnh một hình ẩn dụ trong bối cảnh thật (phòng, tủ thuốc, người thân) + dấu "đừng" đỏ rõ + thẻ chữ đỏ; cảnh cuối là việc đúng (115).
   Chương 6: đo huyết áp tại nhà, lưới chín yếu tố nguy cơ, mạch hẹp + tim, thẻ 82-90%, năm thẻ thói quen, quầy thuốc. Chữ ở chu-d.ts; vật vẽ ở vat-d.tsx, vat-d2.tsx. */
import type {ReactNode} from 'react';
import {CHU_D as D} from './chu-d';
import {AnHuyet, ChuGiua, CocNuoc, DauCheoLon, DongHoCat, GiayNhau, KhungVideo, ViThuoc} from './vat-d';
import {
  BanTayDep, BanTron, BatChaoDep, BangQuanTay, BongNoi, DayNhat, DienThoaiNho, DongHoTuong, GheBanh, HopChiaThuoc, KimLe, LoThuocDep, LyNuocDep, MachCatNgang, MachHepCatDoc, MayDoHuyetAp,
  NguoiPicto, NguyCo, QuayThuoc, TaiDep, TheSvg, ThiaDep, ThoiQuen, TimGiaiPhau, TuThuoc, ViThuocDep, diemTimNao, dTimNao,
} from './vat-d2';
import {CAM, CHU_PHU, DauTich, DO, FONT, MuiTen, NAVY, Nhan, NhomNay, Svg, The, XANH_LA, hien, nay, ve, type Bang} from './ve-chung';
import {Bui, NguoiDung, NhanMinhHoa, Phong, TheThongTin, ngau, viTriTay} from './ve-giau';
import {CucMau, MachVo, MAU_MAU, Nao} from './vat-nao';
import {clamp01, smooth} from '../../src/dai/the-gioi';

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const tho = (t: number, i = 0) => Math.sin(t * 1.3 + i);

/** Nền phòng ở ban ngày nhạt bớt để thẻ chữ nổi */
const PhongNgay = ({t, mo = 0.3, cuaSo = null as null | {x: number; y: number; w: number; h: number}, tranh = false, san = 790}: {t: number; mo?: number; cuaSo?: null | {x: number; y: number; w: number; h: number}; tranh?: boolean; san?: number}) => (
  <Phong t={t} buoi="ngay" san={san} cuaSo={cuaSo} den={null} tranh={tranh} cay={false} mo={mo} />
);

/** Thẻ trích dẫn: thanh dọc navy, chữ nghiêng */
const TheTrich = ({t, at, x, y, w, text}: {t: number; at: number; x: number; y: number; w: number; text: string}) => {
  const p = hien(t, at, 0.45);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${16 * (1 - p)}px)`, fontFamily: FONT, background: '#fffdf8', borderRadius: 24, borderLeft: `10px solid ${NAVY}`, boxShadow: '0 18px 36px rgba(90,61,34,0.16)', padding: '22px 28px', boxSizing: 'border-box'}}>
      <div style={{fontSize: 84, lineHeight: 0.6, fontWeight: 900, color: '#c9d6e4', height: 36}}>“</div>
      <div style={{fontSize: 38, lineHeight: 1.25, fontWeight: 700, fontStyle: 'italic', color: NAVY}}>{text.replace(/[“”]/g, '')}</div>
    </div>
  );
};

/** Biểu tượng tròn đầu thẻ kiểu "đừng": vòng cấm đỏ quanh một vật */
const IconCam = ({children}: {children?: ReactNode}) => (
  <g>
    <g>{children}</g>
    <circle r={40} fill="none" stroke={DO} strokeWidth={7} />
    <line x1={-28} y1={-28} x2={28} y2={28} stroke={DO} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/* ================= Chương 5 ================= */
const c51: Bang = ({t, b, e, k}) => {
  const u = clamp01((t - b) / (e - b)) * 0.85;
  const tBang = k('bằng chứng');
  const tQuy = k('quý nhất');
  const SAN = 845;
  const hoi = hien(t, b + 0.6, 0.5);
  return (
    <>
      <Svg op={hien(t, b, 0.45)}>
        <PhongNgay t={t} mo={0.28} cuaSo={{x: 1600, y: 230, w: 220, h: 230}} />
        {/* hai người xì xào */}
        <g transform={`translate(230 ${SAN})`}>
          <NguoiDung s={1.08} ao="#e9a48e" quan="#6b5a4a" toc="nu" mat="noi" tayT={[10, 8]} tayP={[118, 125]} dauNghieng={6} tho={tho(t)} nghieng={1.5 * Math.sin(t * 1.1)} />
        </g>
        <g transform={`translate(510 ${SAN})`}>
          <NguoiDung s={1.08} ao="#8fb3d9" quan="#4f5d75" toc="ba" mat="lo" tayT={[12, 10]} tayP={[12, 10]} dauNghieng={-8} tho={tho(t, 1)} nghieng={-1.2 * Math.sin(t * 0.9)} />
        </g>
        <g opacity={hoi}>
          <BongNoi x={375} y={190} w={170} h={92} t={t} huong={-1} />
        </g>
        {[[110, 340, 74, -10], [690, 300, 90, 12]].map(([x, y, s, r], i) => (
          <g key={i} opacity={hien(t, b + 0.8 + i * 0.25, 0.4) * 0.9} transform={`translate(${x} ${y + 6 * Math.sin(t * 2 + i)}) rotate(${r})`}>
            <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} fill={CAM}>?</text>
          </g>
        ))}
        {/* tờ ghi mẹo ghim trên tường */}
        <NhomNay t={t} at={b + 0.2} cx={1000} cy={480}>
          <ellipse cx={1010} cy={700} rx={330} ry={20} fill="url(#vg-bong)" />
          <g transform="translate(1000 480) rotate(-3) scale(1.1)">
            <GiayNhau>
              {[-30, 4, 38, 72].map((y, i) => (
                <path key={i} d={`M -190 ${y} q 18 -12 36 0 t 36 0 t 36 0 t 36 0 t 36 0 t 36 0 t 36 0 t 36 0 ${i === 3 ? '' : 't 24 0'}`} fill="none" stroke="#c8b48a" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
              ))}
            </GiayNhau>
            <circle cx={0} cy={-150} r={16} fill={DO} stroke="#8f2a24" strokeWidth={4} />
            <circle cx={-5} cy={-155} r={5} fill="#fff" opacity={0.6} />
            <rect x={-60} y={-176} width={120} height={36} rx={4} fill="#f2e2b3" opacity={0.55} transform="rotate(-2)" />
          </g>
        </NhomNay>
        {/* đồng hồ cát trên bàn nhỏ */}
        <NhomNay t={t} at={b + 0.5} cx={1500} cy={640}>
          <g transform="translate(1500 760)">
            <BanTron r={130} cao={110} />
          </g>
          <ellipse cx={1500} cy={766} rx={80} ry={12} fill="url(#vg-bong)" />
          <g transform="translate(1500 594) scale(1.0)">
            <DongHoCat u={u} />
          </g>
        </NhomNay>
        <MuiTen t={t} at={k('làm mất')} x1={1320} y1={560} x2={1395} y2={580} mau={DO} cong={-14} />
        <Bui t={t} so={14} x0={300} x1={1500} y0={200} y1={780} mau="#fff5d8" r={3.5} op={0.65} seed={3} toc={8} />
        <DayNhat />
      </Svg>
      <ChuGiua t={t} at={b + 0.4} x={1000} y={355} text={D.d_meo} co={50} w={500} />
      <div style={{position: 'absolute', left: 1000 - 215, top: 548, width: 430, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 36, color: DO, border: `6px solid ${DO}`, borderRadius: 14, padding: '6px 10px', opacity: hien(t, tBang, 0.35) * 0.92, transform: `rotate(-6deg) scale(${1.25 - 0.25 * smooth(clamp01((t - tBang) / 0.3))})`, background: 'rgba(255,250,242,0.55)'}}>{D.d_khongBang}</div>
      <Nhan t={t} at={tQuy} x={1500} y={900} text={D.d_thoiGianQuy} nen={CAM} co={36} />
    </>
  );
};

const c52: Bang = ({t, b, k}) => {
  const tChich = k('chích');
  const tTai = k('đầu tai');
  const tX = k('cho chảy');
  const kim = hien(t, tChich, 0.6);
  const kimTai = hien(t, tTai, 0.6);
  return (
    <>
      <Svg>
        <TheSvg x={90} y={150} w={920} h={700}>
          <rect x={92} y={152} width={916} height={696} rx={32} fill="#fbf1e6" opacity={0.7} />
        </TheSvg>
        <NhomNay t={t} at={b + 0.2} cx={320} cy={520}>
          <ellipse cx={320} cy={846} rx={170} ry={16} fill="url(#vg-bong)" />
          <g transform="translate(320 520) scale(0.95)">
            <BanTayDep />
            <g transform={`translate(${-72 + 40 * (1 - kim)} ${-150 - 30 * (1 - kim)}) rotate(-40)`} opacity={kim}>
              <KimLe dai={210} />
            </g>
            <path d="M -98 -122 C -98 -122 -110 -102 -110 -92 C -110 -85 -104 -80 -98 -80 C -92 -80 -86 -85 -86 -92 C -86 -102 -98 -122 -98 -122 Z" fill={MAU_MAU} opacity={kim} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tTai} cx={780} cy={480}>
          <g transform="translate(780 480) scale(0.85)">
            <TaiDep p={kimTai} />
            <g transform={`translate(${8 + 40 * (1 - kimTai)} ${128 + 20 * (1 - kimTai)}) rotate(-35)`} opacity={kimTai}>
              <KimLe dai={220} />
            </g>
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tX} x={560} y={520} r={335} w={20} op={0.9} />
        {/* mất thời gian + nhiễm trùng: hai biểu tượng nhỏ dưới thẻ */}
        <NhomNay t={t} at={k('chỉ làm')} cx={1250} cy={780}>
          <g transform="translate(1250 780) scale(0.5)">
            <DongHoCat u={0.5} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={k('nhiễm')} cx={1500} cy={780}>
          <g transform={`translate(1500 780) rotate(${8 * Math.sin(t * 2)})`}>
            <circle r={36} fill="#9bc67f" stroke="#5f9a5a" strokeWidth={5} />
            {Array.from({length: 10}, (_, i) => (
              <g key={i} transform={`rotate(${i * 36})`}>
                <line x1={0} y1={-36} x2={0} y2={-56} stroke="#5f9a5a" strokeWidth={6} strokeLinecap="round" />
                <circle cx={0} cy={-60} r={7} fill="#5f9a5a" />
              </g>
            ))}
            <circle cx={-10} cy={-8} r={9} fill="#cfe8b8" opacity={0.7} />
            <circle cx={12} cy={10} r={6} fill="#cfe8b8" opacity={0.5} />
          </g>
        </NhomNay>
      </Svg>
      <TheThongTin
        t={t}
        at={b + 0.3}
        x={1060}
        y={170}
        w={780}
        cam
        tieuDe={D.d_chich}
        coTieuDe={40}
        coDong={36}
        bieuTuong={<IconCam><g transform="rotate(-35)"><g transform="translate(-30 0) scale(0.5)"><KimLe dai={120} /></g></g></IconCam>}
        dong={[
          {text: D.d_chichThieu, at: k('thiếu')},
          {text: D.d_chichKhong, at: k('không giúp')},
          {text: D.d_chichMat, at: k('chỉ làm')},
          {text: D.d_chichNhiem, at: k('nhiễm')},
        ]}
      />
      <ChuGiua t={t} at={k('theo bệnh')} x={1060} y={632} w={780} canh="trai" text={D.d_nguonTamAnh} co={32} mau={CHU_PHU} dam={700} />
    </>
  );
};

const c53: Bang = ({t, b, k}) => {
  const tAn = k('ăn');
  const tUong = k('uống');
  const tSac = k('sặc');
  const xe = 0.9 * hien(t, b + 0.4, 1.2);
  const SAN = 880;
  const ho = hien(t, k('rất dễ'), 0.4);
  const PX = 430;
  const RX = 890;
  return (
    <>
      <Svg op={hien(t, b, 0.45)}>
        <PhongNgay t={t} mo={0.3} tranh san={810} />
        <g transform={`translate(${PX} ${SAN})`}>
          <GheBanh s={1.15} />
          <NguoiDung s={1.15} ngoi ao="#a9cfa4" quan="#6b5a4a" toc="ong" mat="met" xe={xe} tayT={[10, 14]} tayP={[10, 14]} dauNghieng={-3} tho={tho(t)} />
        </g>
        {/* dấu hiệu sặc */}
        <g opacity={ho * (0.6 + 0.4 * Math.sin(t * 9))} stroke={DO} strokeWidth={6} strokeLinecap="round" fill="none">
          <path d={`M ${PX + 86} 462 q 22 8 24 32`} />
          <path d={`M ${PX + 104} 442 q 34 18 38 58`} />
          <path d={`M ${PX - 86} 462 q -22 8 -24 32`} />
        </g>
        {/* người thân đưa ly nước */}
        <g transform={`translate(${RX} ${SAN})`}>
          <NguoiDung s={1.1} ao="#e9a48e" quan="#4f5d75" toc="nu" mat="lo" tayT={[78, 20]} tayP={[8, 8]} dauNghieng={5} nghieng={-2.5} tho={tho(t, 2)} />
        </g>
        <g transform={`translate(${RX - 253 * 1.1 + 6} ${SAN - 372 * 1.1 + 10}) scale(0.6)`}>
          <LyNuocDep t={t} />
        </g>
        {/* bàn nhỏ có bát cháo và thìa */}
        <g transform="translate(1135 720)">
          <BanTron r={150} cao={160} />
        </g>
        <g transform="translate(1135 628) scale(0.86)">
          <BatChaoDep t={t} />
        </g>
        <g transform="translate(1112 606) rotate(-18) scale(0.8)">
          <ThiaDep />
        </g>
        <DauCheoLon t={t} at={tAn} x={1135} y={640} r={135} w={14} op={0.95} />
        <DauCheoLon t={t} at={tUong} x={RX - 253 * 1.1 + 6} y={SAN - 372 * 1.1 + 10} r={105} w={12} op={0.95} />
        <Bui t={t} so={12} x0={200} x1={1200} y0={200} y1={780} mau="#fff5d8" r={3.2} op={0.6} seed={9} toc={7} />
        <DayNhat />
      </Svg>
      <TheThongTin
        t={t}
        at={b + 0.3}
        x={1270}
        y={260}
        w={590}
        cam
        tieuDe={D.d_anUong}
        coTieuDe={38}
        coDong={34}
        bieuTuong={<IconCam><g transform="scale(0.34) translate(0 -8)"><LyNuocDep /></g></IconCam>}
        dong={[
          {text: D.d_anUongKe, at: k('kể cả')},
          {text: D.d_khoNuot, at: k('khó')},
          {text: D.d_anUongPhu, at: tSac - 0.5, mau: DO},
        ]}
      />
    </>
  );
};
const c54: Bang = ({t, b, k}) => {
  const tUong = k('uống');
  const tTac = k('tắc mạch');
  const tChay = k('chảy máu');
  const tile = (x: number, kieu: 'tac' | 'chay', at: number) => {
    const cx = x + 195;
    const y = 480;
    return (
      <NhomNay key={kieu} t={t} at={at} cx={cx} cy={y + 170}>
        <TheSvg x={x} y={y} w={390} h={340} r={30} />
        <g transform={`translate(${cx} ${y + 108}) scale(0.44)`}>
          <Nao xam={kieu === 'tac' ? 0.55 * hien(t, at + 0.6, 1.2) : 0} />
        </g>
        <path d={`M ${cx} ${y + 214} V ${y + 170}`} stroke="#c9675d" strokeWidth={20} strokeLinecap="round" />
        <path d={`M ${cx} ${y + 214} V ${y + 170}`} stroke="#f0a59b" strokeWidth={13} strokeLinecap="round" />
        {kieu === 'tac' ? (
          <g transform={`translate(${cx} ${y + 232})`}>
            <path d="M -150 0 H 150" stroke="#c9675d" strokeWidth={46} strokeLinecap="round" />
            <path d="M -150 0 H 150" stroke="#f0a59b" strokeWidth={34} strokeLinecap="round" />
            <path d="M -150 -9 H 150" stroke="#fff" strokeOpacity={0.35} strokeWidth={7} strokeLinecap="round" />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={-132 + ((t * 30 + i * 26) % 80)} cy={-5 + 9 * ngau(i)} r={7} fill={MAU_MAU} opacity={0.9} />)}
            <CucMau s={0.62} p={hien(t, at + 0.3, 0.6)} />
          </g>
        ) : (
          <g transform={`translate(${cx} ${y + 218}) scale(0.62)`}>
            <MachVo p={hien(t, at + 0.4, 0.9)} dai={420} w={36} />
          </g>
        )}
      </NhomNay>
    );
  };
  const bob = 4 * Math.sin(t * 1.5);
  return (
    <>
      <Svg op={hien(t, b, 0.45)}>
        <PhongNgay t={t} mo={0.3} />
        <NhomNay t={t} at={b + 0.15} cx={400} cy={470}>
          <g transform="translate(400 470) scale(0.9)">
            <TuThuoc t={t} />
          </g>
        </NhomNay>
        {/* thuốc lấy ra khỏi tủ */}
        <NhomNay t={t} at={b + 0.5} cx={355} cy={640}>
          <g transform={`translate(255 ${640 + bob}) rotate(-8) scale(0.78)`}>
            <ViThuocDep />
          </g>
          <g transform={`translate(455 ${628 - bob}) scale(0.72)`}>
            <LoThuocDep />
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tUong} x={355} y={630} r={215} op={0.94} />
        {tile(770, 'tac', tTac)}
        {hien(t, tChay - 0.3, 0.3) > 0 && (
          <g opacity={hien(t, k('hay'), 0.4)} transform={`translate(1315 650) scale(${0.9 + 0.1 * Math.sin(t * 4)})`}>
            <text textAnchor="middle" y={44} fontFamily={FONT} fontWeight={900} fontSize={140} fill={CAM}>?</text>
          </g>
        )}
        {tile(1470, 'chay', tChay)}
        <DayNhat />
      </Svg>
      <TheThongTin
        t={t}
        at={b + 0.3}
        x={770}
        y={170}
        w={1090}
        cam
        tieuDe={D.d_thuoc}
        coTieuDe={44}
        coDong={38}
        bieuTuong={<IconCam><g transform="scale(0.42)"><ViThuoc /></g></IconCam>}
        dong={[
          {text: D.d_thuocSan, at: k('kể cả')},
          {text: D.d_thuocNang, at: k('loại'), mau: DO},
        ]}
      />
      <Nhan t={t} at={tTac + 0.3} x={965} y={820} text={D.d_machTac} nen={NAVY} co={34} />
      <Nhan t={t} at={tChay + 0.3} x={1665} y={820} text={D.d_chayMau} nen={DO} co={34} />
    </>
  );
};

const c55: Bang = ({t, b, k}) => {
  const tAn = k('xoa bóp');
  const tX = k('ngồi chờ');
  const SAN = 860;
  const dau = hien(t, tAn - 0.3, 0.6);
  const a = 37 + 3 * Math.sin(t * 4.5);
  const hand = viTriTay(-1, [a, 74]);
  const px = 780 + 1.05 * hand.hx;
  const py = SAN + 1.05 * hand.hy;
  const ring = (ph: number) => {
    const u = (((t * 0.9 + ph) % 1) + 1) % 1;
    return <circle key={ph} cx={px} cy={py + 18} r={12 + 50 * u} fill="none" stroke={DO} strokeWidth={5} opacity={0.6 * (1 - u) * dau} />;
  };
  return (
    <>
      <Svg op={hien(t, b, 0.45)}>
        <PhongNgay t={t} mo={0.3} tranh />
        <g transform={`translate(500 ${SAN})`}>
          <GheBanh s={1.05} />
          <NguoiDung s={1.05} ngoi ao="#a9cfa4" quan="#6b5a4a" toc="ong" mat="met" xe={0.85} tayT={[10, 14]} tayP={[10, 14]} dauNghieng={-4} tho={tho(t)} />
        </g>
        <g transform={`translate(780 ${SAN})`}>
          <NguoiDung s={1.05} ao="#e9a48e" quan="#4f5d75" toc="nu" mat="lo" tayT={[a, 74]} tayP={[8, 8]} dauNghieng={-6} nghieng={-2} tho={tho(t, 2)} />
        </g>
        {ring(0)}
        {ring(0.5)}
        <circle cx={px} cy={py + 18} r={9} fill={DO} opacity={dau} />
        {/* đồng hồ tường: thời gian trôi */}
        <NhomNay t={t} at={b + 0.2} cx={1180} cy={300}>
          <g transform="translate(1180 300)">
            <DongHoTuong r={100} t={t - b} />
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tX} x={790} y={570} r={300} w={18} op={0.9} />
        <DayNhat />
      </Svg>
      <TheThongTin
        t={t}
        at={tAn}
        x={1330}
        y={190}
        w={530}
        cam
        tieuDe={D.d_xoaBop}
        coTieuDe={36}
        bieuTuong={<IconCam><g transform="scale(0.3) translate(0 40)"><AnHuyet t={t} /></g></IconCam>}
      />
      <TheTrich t={t} at={k('cứu người')} x={1330} y={400} w={530} text={D.d_trichDan} />
      <ChuGiua t={t} at={k('các bác')} x={1330} y={708} w={530} canh="trai" text={D.d_trichNguon} co={30} mau={CHU_PHU} dam={700} />
    </>
  );
};

/** bốn việc không làm, thu nhỏ, trong vòng tròn mờ có gạch */
const BonDungLam = ({t, b}: {t: number; b: number}) => {
  const mo = 1 - 0.55 * hien(t, b + 0.15, 1.3);
  const hang = [
    {x: 1180, ve: <g transform="translate(-6 18) scale(0.13)"><BanTayDep /><g transform="translate(-72 -150) rotate(-40)"><KimLe dai={210} /></g></g>},
    {x: 1380, ve: <g><g transform="translate(-20 4) scale(0.38)"><LyNuocDep /></g><g transform="translate(24 16) scale(0.28)"><BatChaoDep /></g></g>},
    {x: 1580, ve: <g transform="scale(0.36)"><ViThuoc /></g>},
    {x: 1780, ve: <g transform="translate(0 16) scale(0.2)"><AnHuyet t={0} /></g>},
  ];
  return (
    <g>
      {hang.map((h, i) => (
        <g key={i} opacity={mo} transform={`translate(${h.x} 245)`}>
          <circle r={72} fill="#fffdf8" stroke="#efe2cb" strokeWidth={3} />
          {h.ve}
        </g>
      ))}
      {hang.map((h, i) => <DauCheoLon key={i} t={t} at={-1} x={h.x} y={245} r={72} op={mo * 0.9} />)}
    </g>
  );
};

const c56: Bang = ({t, b, k}) => {
  const tGoi = k('gọi');
  const tTich = k('115') + 0.5;
  const tTuHet = k('tự hết');
  const SAN = 860;
  const nang = smooth(clamp01((t - b - 0.3) / 1.3));
  const goc: [number, number] = [lerp(8, 118, nang), lerp(6, 125, nang)];
  const tay = viTriTay(1, goc);
  return (
    <>
      <Svg op={hien(t, b, 0.45)}>
        <PhongNgay t={t} mo={0.32} tranh san={790} />
        <g transform={`translate(720 ${SAN})`}>
          <GheBanh s={1.0} />
          <NguoiDung s={1.0} ngoi ao="#a9cfa4" quan="#6b5a4a" toc="ong" mat="met" xe={0.85} tayT={[10, 14]} tayP={[10, 14]} dauNghieng={-4} tho={tho(t)} />
        </g>
        <g transform={`translate(340 ${SAN})`}>
          <NguoiDung s={1.05} ao="#e9a48e" quan="#4f5d75" toc="nu" mat={nang > 0.8 ? 'noi' : 'lo'} tayT={[8, 6]} tayP={goc} dauNghieng={-5 * nang} tho={tho(t, 1)}>
            <g transform={`translate(${tay.hx + 10} ${tay.hy - 16}) rotate(${-10 * nang})`} opacity={nang}>
              <DienThoaiNho t={t} />
            </g>
          </NguoiDung>
        </g>
        <BonDungLam t={t} b={b} />
        <Bui t={t} so={10} x0={200} x1={1000} y0={260} y1={780} mau="#fff5d8" r={3} op={0.55} seed={4} toc={7} />
        <DayNhat />
      </Svg>
      <ChuGiua t={t} at={b + 0.4} x={1100} y={340} w={760} canh="trai" text={D.d_viecDung} co={42} mau={CHU_PHU} />
      <TheThongTin
        t={t}
        at={tGoi - 0.1}
        x={1100}
        y={410}
        w={760}
        mau={XANH_LA}
        tieuDe={D.d_goi}
        coTieuDe={104}
        bieuTuong={
          <g>
            <rect x={-20} y={-36} width={40} height={72} rx={9} fill={NAVY} />
            <rect x={-15} y={-28} width={30} height={50} rx={4} fill="#dfeef8" />
            <circle cx={0} cy={28} r={4} fill="#dfeef8" />
            <circle cx={22} cy={-26} r={15} fill={XANH_LA} stroke="#fff" strokeWidth={4} />
            <path d="M 15 -26 l 5 6 l 10 -12" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        }
      />
      <TheThongTin
        t={t}
        at={tTuHet}
        x={1100}
        y={640}
        w={760}
        mau={NAVY}
        tieuDe={D.d_tuHet}
        coTieuDe={38}
        bieuTuong={
          <g>
            <circle r={34} fill="none" stroke={NAVY} strokeWidth={6} />
            <path d="M 0 -20 V 0 L 16 10" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        }
      />
      {hien(t, tTich, 0.3) > 0.5 && (
        <Svg>
          <g transform={`translate(1770 482) scale(${nay(t, tTich, 0.45)})`}>
            <DauTich x={0} y={0} r={52} />
          </g>
        </Svg>
      )}
    </>
  );
};

export const BANG_D5: Record<string, Bang> = {'c5-1': c51, 'c5-2': c52, 'c5-3': c53, 'c5-4': c54, 'c5-5': c55, 'c5-6': c56};

/* ================= Chương 6 ================= */
const c61: Bang = ({t, b, k}) => {
  const tCao = k('huyết áp cao');
  const tKenh = k('kênh đã');
  const SAN = 905;
  const phong = 0.5 + 0.5 * Math.sin((t - b) * 1.7);
  const vui = hien(t, k('thường không'), 0.5);
  const tay = viTriTay(-1, [22, -90]);
  const cx = -58 + (-96 - -58) / 2;
  const cy = -382 + (-287.4 - -382) / 2;
  const cuffX = 480 + cx;
  const cuffY = SAN + cy + 70;
  return (
    <>
      <Svg op={hien(t, b, 0.45)}>
        <PhongNgay t={t} mo={0.25} cuaSo={{x: 640, y: 250, w: 280, h: 230}} />
        <g transform={`translate(480 ${SAN})`}>
          <GheBanh />
          <NguoiDung ngoi ao="#f0c777" quan="#6b5a4a" toc="ong" kinh mat={vui > 0.5 ? 'vui' : 'binh'} tayT={[22, -90]} tayP={[18, -70]} tho={tho(t)} dauNghieng={-2}>
            <g transform={`translate(${cx} ${cy}) rotate(21.9)`}>
              <BangQuanTay w={58} h={74} phong={phong} />
            </g>
          </NguoiDung>
        </g>
        {/* bàn */}
        <g>
          <path d="M 120 706 L 940 706 L 1010 752 L 50 752 Z" fill="#e3b680" stroke="#c99660" strokeWidth={4} strokeLinejoin="round" />
          <path d="M 120 706 L 940 706 L 960 720 L 100 720 Z" fill="#fff" opacity={0.22} />
          <rect x={50} y={752} width={960} height={44} rx={6} fill="#c99660" />
          <rect x={50} y={752} width={960} height={10} fill="#fff" opacity={0.18} />
          <rect x={72} y={796} width={26} height={110} rx={6} fill="#a8733f" />
          <rect x={962} y={796} width={26} height={110} rx={6} fill="#a8733f" />
          <ellipse cx={530} cy={915} rx={470} ry={16} fill="url(#vg-bong)" />
        </g>
        {/* máy đo + ống dẫn tới băng quấn */}
        <path d={`M ${cuffX - 24} ${cuffY + 8} C ${cuffX - 50} ${cuffY + 30}, 350 ${650}, 334 ${662}`} fill="none" stroke="#2a3a4d" strokeWidth={9} strokeLinecap="round" />
        <path d={`M ${cuffX - 24} ${cuffY + 5} C ${cuffX - 50} ${cuffY + 27}, 350 ${647}, 334 ${659}`} fill="none" stroke="#7b8da0" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        <NhomNay t={t} at={b + 0.2} cx={210} cy={680}>
          <g transform="translate(210 744)">
            <MayDoHuyetAp t={t} />
          </g>
        </NhomNay>
        {/* cốc trà và sổ tay trên bàn */}
        <g transform="translate(800 734)">
          <ellipse cx={0} cy={6} rx={40} ry={9} fill="url(#vg-bong)" />
          <path d="M -30 -50 L 30 -50 L 24 0 Q 22 8 14 8 L -14 8 Q -22 8 -24 0 Z" fill="#fffaf2" stroke="#c9b48a" strokeWidth={4} />
          <path d="M 30 -38 q 22 4 12 24 q -4 6 -16 6" fill="none" stroke="#c9b48a" strokeWidth={5} />
          {[0, 1].map((i) => <path key={i} d={`M ${-8 + i * 14} -60 q -8 -14 0 -26 q 8 -12 0 -24`} fill="none" stroke="#cfc8ba" strokeWidth={4} strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(t * 2 + i)} />)}
        </g>
        <g transform="translate(690 728) rotate(-6)">
          <rect x={-40} y={-10} width={80} height={14} rx={3} fill="#fffaf2" stroke="#c9b48a" strokeWidth={3} />
          <rect x={-34} y={-18} width={80} height={10} rx={3} fill="#f2d49a" />
        </g>
        {/* huyết áp: mạch cắt ngang có mũi tên áp lực */}
        <NhomNay t={t} at={tCao + 0.4} cx={1220} cy={715}>
          <TheSvg x={1060} y={560} w={320} h={300} r={30} />
          <g transform="translate(1220 716)">
            <MachCatNgang t={t} r={94} cang={0.6 + 0.4 * smooth(clamp01((t - tCao) / 3))} />
          </g>
        </NhomNay>
        <g opacity={hien(t, tKenh, 0.5)} transform={`translate(1430 596)`}>
          <rect x={5} y={12} width={400} height={225} rx={22} fill="#5a3d22" opacity={0.15} />
          <KhungVideo w={400} nhan={D.d_videoHa} tieuDe={D.d_videoHaTen} />
        </g>
        <Bui t={t} so={12} x0={100} x1={1000} y0={250} y1={700} mau="#fff5d8" r={3} op={0.55} seed={6} toc={7} />
        <DayNhat />
      </Svg>
      <TheThongTin
        t={t}
        at={b + 0.3}
        x={1060}
        y={170}
        w={790}
        mau={NAVY}
        tieuDe={D.d_huyetAp}
        coTieuDe={42}
        coDong={34}
        bieuTuong={<g transform="scale(0.34) translate(0 -8)"><MayDoHuyetAp chay={false} /></g>}
        dong={[{text: D.d_khongTrieuChung, at: k('thường không'), mau: CAM}]}
      />
      <ChuGiua t={t} at={k('cdc')} x={1060} y={452} w={780} canh="trai" text={D.d_nguonCdc} co={30} mau={CHU_PHU} dam={700} />
    </>
  );
};

const c62: Bang = ({t, b, k}) => {
  const ds: {nhan: string; at: number; loai: Parameters<typeof NguyCo>[0]['loai']; mau: string; co?: number}[] = [
    {nhan: D.d_duong, at: k('đái tháo'), loai: 'duong', mau: '#dfeaf7'},
    {nhan: D.d_moMau, at: k('mỡ máu'), loai: 'momau', mau: '#fdecc8'},
    {nhan: D.d_benhTim, at: k('bệnh tim'), loai: 'tim', mau: '#fbdcd6'},
    {nhan: D.d_thuocLa, at: k('hút thuốc'), loai: 'thuocla', mau: '#e9e4dc'},
    {nhan: D.d_thuaCan, at: k('thừa cân'), loai: 'can', mau: '#e4f0e2'},
    {nhan: D.d_itVanDong, at: k('ít vận'), loai: 'ngoi', mau: '#e6e8f6'},
    {nhan: D.d_muoi, at: k('muối'), loai: 'muoi', mau: '#e3f0f8'},
    {nhan: D.d_biaRuou, at: k('rượu'), loai: 'bia', mau: '#fbefc9'},
    {nhan: D.d_tia, at: k('cơn thiếu'), loai: 'tia', mau: '#f6dcd6', co: 31},
  ];
  return (
    <>
      <ChuGiua t={t} at={b + 0.2} x={960} y={128} w={1000} text={D.d_yeuTo} co={54} />
      {ds.map((x, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const px = 180 + col * 540;
        const py = 215 + row * 215;
        const s = nay(t, x.at - 0.1, 0.5);
        const op = hien(t, x.at - 0.1, 0.3);
        if (op <= 0) return null;
        const sang = hien(t, x.at, 0.25) * (1 - hien(t, x.at + 1.1, 0.4));
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: px, top: py, width: 480, height: 190, opacity: op, transform: `translateY(${14 * (1 - Math.min(1, s))}px) scale(${0.9 + 0.1 * Math.min(1.05, s)})`, transformOrigin: '50% 50%',
              background: '#fffdf8', borderRadius: 30, border: `3px solid ${sang > 0.05 ? NAVY : '#efe2cb'}`, boxShadow: `0 ${18 + 10 * sang}px ${36 + 14 * sang}px rgba(90,61,34,${0.16 + 0.1 * sang})`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', boxSizing: 'border-box', fontFamily: FONT,
            }}
          >
            <svg width={150} height={150} viewBox="-75 -75 150 150" style={{flex: 'none'}}>
              <circle r={72} fill={x.mau} />
              <circle r={72} fill="url(#vg-sang)" opacity={0.6} />
              <g transform={`scale(${0.92 + 0.04 * Math.sin(t * 2 + i)})`}>
                <NguyCo loai={x.loai} t={t} />
              </g>
            </svg>
            <div style={{fontSize: x.co ?? 40, fontWeight: 900, color: NAVY, lineHeight: 1.2}}>{x.nhan}</div>
          </div>
        );
      })}
    </>
  );
};

const c63: Bang = ({t, b, k}) => {
  const tHep = k('bị hẹp');
  const tTim = k('bệnh tim');
  const tHoac = k('hoặc');
  const dTroi = 3.4;
  const uB = smooth(clamp01((t - tTim - 0.2) / dTroi));
  const [bx, by] = diemTimNao(uB);
  const toi = smooth(clamp01((t - tTim - 0.2 - dTroi * 0.8) / 1.2));
  const nhoTim = hien(t, tTim - 0.2, 0.5);
  const hat = [0, 1, 2, 3, 4, 5].map((i) => diemTimNao((((t * 0.18 + i / 6) % 1) + 1) % 1));
  const O = {x: 1498, y: 463};
  const dd = dTimNao;
  return (
    <>
      <ChuGiua t={t} at={b + 0.2} x={960} y={150} w={1600} text={D.d_tuMachHep} co={52} />
      <Svg>
        <NhomNay t={t} at={b + 0.3} cx={510} cy={490}>
          <TheSvg x={70} y={230} w={880} h={520} />
          <g transform="translate(510 480)">
            <MachHepCatDoc t={t} p={hien(t, tHep + 0.1, 1.8)} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tHoac} cx={1410} cy={490}>
          <TheSvg x={970} y={230} w={880} h={520} />
          <g transform={`translate(${O.x} ${O.y})`}>
            <path d={dd} fill="none" stroke="#c9675d" strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
            <path d={dd} fill="none" stroke="#f0a59b" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
            <path d={dd} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" transform="translate(-6 -6)" />
            {hat.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={MAU_MAU} />)}
          </g>
          <g transform="translate(1190 536) scale(0.9)">
            <TimGiaiPhau t={t} />
          </g>
          <g transform="translate(1722 432) scale(0.55)">
            <Nao xam={toi * 0.8} />
          </g>
          {nhoTim > 0 && uB < 1 && (
            <g transform={`translate(${uB <= 0 ? 1234 + 64 * smooth(clamp01((t - tTim - 0.2) / 0.01)) : O.x + bx} ${uB <= 0 ? 478 : O.y + by})`} opacity={(1 - toi) * nhoTim}>
              <CucMau s={0.75} p={nhoTim} />
            </g>
          )}
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tHep + 0.4} x={510} y={776} text={D.d_machHep} nen={CAM} co={34} />
      <Nhan t={t} at={tTim + 0.4} x={1190} y={776} text={D.d_tim} nen={NAVY} co={34} />
      <NhanMinhHoa t={t} at={b + 0.8} x={96} y={694} />
      <NhanMinhHoa t={t} at={tHoac + 0.5} x={996} y={694} />
      {hien(t, k('video ngắn'), 0.4) > 0 && (
        <div style={{position: 'absolute', left: 1480, top: 630, width: 350, opacity: hien(t, k('video ngắn'), 0.4), transform: `translateY(${14 * (1 - hien(t, k('video ngắn'), 0.4))}px)`, background: NAVY, borderRadius: 22, boxShadow: '0 14px 30px rgba(18,59,99,0.28)', display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', boxSizing: 'border-box', fontFamily: FONT}}>
          <svg width={78} height={78} viewBox="-39 -39 78 78" style={{flex: 'none', background: '#fffdf8', borderRadius: 16}}>
            <g transform="scale(0.78)"><CucMau s={1} p={1} /></g>
            <circle cx={22} cy={22} r={14} fill={CAM} />
            <path d="M 17 14 L 31 22 L 17 30 Z" fill="#fff" />
          </svg>
          <div>
            <div style={{fontSize: 26, fontWeight: 700, color: '#c9d6e4'}}>{D.d_videoNgan}</div>
            <div style={{fontSize: 34, fontWeight: 900, color: KEM_CHU}}>{D.d_cucMauDong}</div>
          </div>
        </div>
      )}
    </>
  );
};
const KEM_CHU = '#fbf1e1';

const c64: Bang = ({t, b, k}) => {
  const R = 215;
  const tKs = k('kiểm soát');
  const t82 = k('82');
  const t90 = k('90');
  const p1 = ve(t, tKs, 1.6);
  const p2 = ve(t, t90 - 0.4, 0.8);
  const goc = (f: number) => `rotate(${-90 + 360 * f})`;
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={470} cy={520}>
          <TheSvg x={70} y={190} w={800} h={680} />
          <g transform="translate(470 530)">
            <circle r={R + 52} fill="url(#vg-hao-quang)" opacity={0.6} />
            <circle r={R} fill="none" stroke="#efe6d2" strokeWidth={70} />
            <circle r={R} fill="none" stroke="#9fd0a7" strokeWidth={70} pathLength={1} strokeDasharray={`${0.82 * p1} 2`} transform={goc(0)} strokeLinecap="butt" />
            <circle r={R} fill="none" stroke={XANH_LA} strokeWidth={70} pathLength={1} strokeDasharray={`${0.08 * p2} 2`} transform={goc(0.82)} />
            <circle r={R - 56} fill="#fffaf2" />
            <circle r={R - 56} fill="none" stroke="#efe2cb" strokeWidth={4} />
            {Array.from({length: 40}, (_, i) => (
              <line key={i} x1={0} y1={-(R + 44)} x2={0} y2={-(R + 54)} stroke="#d8c9a8" strokeWidth={3} transform={`rotate(${i * 9})`} opacity={0.7} />
            ))}
          </g>
        </NhomNay>
      </Svg>
      <div style={{position: 'absolute', left: 470 - 190, top: 530 - 58, width: 380, whiteSpace: 'nowrap', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 66, lineHeight: 1.2, color: XANH_LA, opacity: hien(t, t82, 0.5)}}>{D.d_so8290}</div>
      <ChuGiua t={t} at={tKs} x={930} y={200} w={930} canh="trai" text={D.d_kiemSoat} co={52} />
      <Svg>
        <NhomNay t={t} at={t82} cx={1395} cy={400}>
          <TheSvg x={930} y={270} w={930} h={260} r={30} />
        </NhomNay>
        {Array.from({length: 10}, (_, i) => {
          const at = t82 + 0.1 + i * 0.12;
          const op = hien(t, at, 0.3);
          if (op <= 0) return null;
          return (
            <g key={i} opacity={op}>
              <NguoiPicto x={1000 + i * 86} y={400} s={0.95} mau={i < 9 ? XANH_LA : '#cbd3da'} nua={i === 8} bay={3 * Math.sin(t * 2 + i)} />
            </g>
          );
        })}
      </Svg>
      <TheThongTin
        t={t}
        at={k('rất nhiều')}
        x={930}
        y={590}
        w={930}
        mau={XANH_LA}
        tieuDe={D.d_phongNgua}
        coTieuDe={46}
        bieuTuong={
          <g>
            <path d="M 0 -38 C 14 -30 30 -28 38 -28 C 38 10 22 32 0 42 C -22 32 -38 10 -38 -28 C -30 -28 -14 -30 0 -38 Z" fill={XANH_LA} />
            <path d="M -16 2 l 12 12 l 22 -26" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        }
      />
      <ChuGiua t={t} at={k('theo viện')} x={930} y={760} w={930} canh="trai" text={D.d_nguonNhlbi} co={32} mau={CHU_PHU} dam={700} />
    </>
  );
};

const c65: Bang = ({t, b, k}) => {
  const buoc: {nhan: string; at: number; loai: Parameters<typeof ThoiQuen>[0]['loai']; mau: string}[] = [
    {nhan: D.d_v1, at: k('đo huyết'), loai: 'do', mau: '#e3eefb'},
    {nhan: D.d_v2, at: k('không hút'), loai: 'khongHut', mau: '#f1eee8'},
    {nhan: D.d_v3, at: k('rau'), loai: 'an', mau: '#e4f3e2'},
    {nhan: D.d_v4, at: k('vận động'), loai: 'vanDong', mau: '#fdeed5'},
    {nhan: D.d_v5, at: k('hạn chế'), loai: 'ruou', mau: '#fbefd0'},
  ];
  const x0 = (i: number) => 136 + i * 336;
  const cx = (i: number) => x0(i) + 159;
  const Y = 250;
  return (
    <>
      <ChuGiua t={t} at={b + 0.2} x={960} y={130} w={1000} text={D.d_chuDong} co={58} mau={XANH_LA} />
      <Svg>
        {buoc.map((s, i) => {
          const p = nay(t, s.at - 0.2, 0.5);
          const op = hien(t, s.at - 0.2, 0.3);
          if (op <= 0) return null;
          const bob = 4 * Math.sin(t * 1.6 + i);
          return (
            <g key={i} opacity={op} transform={`translate(${cx(i)} ${Y + 260 + bob}) scale(${0.85 + 0.15 * Math.min(1.05, p)}) translate(${-cx(i)} ${-(Y + 260)})`}>
              <rect x={x0(i) + 5} y={Y + 14} width={318} height={520} rx={32} fill="#5a3d22" opacity={0.13} />
              <rect x={x0(i)} y={Y} width={318} height={520} rx={32} fill="#fffdf8" stroke="#efe2cb" strokeWidth={3} />
              <rect x={x0(i) + 14} y={Y + 14} width={290} height={310} rx={22} fill={s.mau} />
              <rect x={x0(i) + 14} y={Y + 14} width={290} height={310} rx={22} fill="url(#vg-sang)" opacity={0.55} />
              <g transform={`translate(${cx(i)} ${Y + 170}) scale(0.88)`}>
                <ThoiQuen loai={s.loai} t={t} />
              </g>
              <rect x={x0(i)} y={Y + 498} width={318} height={22} rx={11} fill={XANH_LA} opacity={0.85} />
              <rect x={x0(i) + 20} y={Y + 496} width={278} height={8} fill="#fffdf8" />
              <DauTich x={x0(i) + 276} y={Y + 36} r={26} />
            </g>
          );
        })}
      </Svg>
      {buoc.map((s, i) => (
        <ChuGiua key={i} t={t} at={s.at} x={cx(i)} y={Y + 350} w={280} text={s.nhan} co={36} mau={NAVY} />
      ))}
    </>
  );
};

const c66: Bang = ({t, b, k}) => {
  const tDung = k('dùng');
  const tNgung = k('đừng tự');
  const tHoi = k('hãy hỏi');
  const SAN = 910;
  const mo = hien(t, tDung, 0.8);
  const noi = hien(t, tHoi, 0.5);
  return (
    <>
      <Svg op={hien(t, b, 0.4)}>
        <QuayThuoc t={t} phan="nen" />
        {/* dược sĩ sau quầy */}
        <g transform={`translate(1230 ${SAN})`}>
          <NguoiDung s={0.85} ao="#f6f9fc" quan="#5b6478" toc="nu" mat={noi > 0.5 ? 'vui' : 'binh'} tayT={[lerp(14, 45, noi), lerp(10, 25, noi)]} tayP={[10, 10]} tho={tho(t, 2)} dauNghieng={3 * noi}>
            <path d="M -20 -352 L -34 -236 M 20 -352 L 34 -236" stroke="#c9d3de" strokeWidth={4} strokeLinecap="round" />
            <path d="M -22 -352 C -20 -300 8 -300 22 -352" fill="none" stroke="#3a4a5c" strokeWidth={5} strokeLinecap="round" />
            <rect x={36} y={-300} width={8} height={30} rx={3} fill="#5fb7e0" />
          </NguoiDung>
        </g>
        <QuayThuoc t={t} phan="quay" />
        <g transform="translate(880 703)">
          <HopChiaThuoc mo={hien(t, tDung + 0.3, 0.6)} />
        </g>
        {/* khách hàng trước quầy */}
        <NhomNay t={t} at={tDung - 0.3} cx={520} cy={640}>
          <g transform={`translate(520 ${SAN})`}>
            <NguoiDung s={0.8} ao="#c98fb0" quan="#4f5d75" toc="ba" mat={noi > 0.5 ? 'binh' : 'lo'} tayT={[10, 8]} tayP={[lerp(10, 40, noi), lerp(8, 30, noi)]} tho={tho(t)} dauNghieng={4} />
          </g>
        </NhomNay>
        <DayNhat tu={900} />
      </Svg>
      <TheThongTin
        t={t}
        at={tNgung - 0.1}
        x={80}
        y={170}
        w={840}
        cam
        tieuDe={D.d_dungNgung}
        coTieuDe={46}
        coDong={36}
        bieuTuong={<IconCam><g transform="translate(0 4) scale(0.34)"><ViThuoc /></g></IconCam>}
        dong={[{text: D.d_thuocDangDung, at: tDung}]}
      />
      <TheThongTin
        t={t}
        at={tHoi}
        x={1000}
        y={170}
        w={840}
        mau={XANH_LA}
        tieuDe={D.d_hoiBacSi}
        coTieuDe={42}
        bieuTuong={
          <g>
            <circle r={36} fill="none" stroke={XANH_LA} strokeWidth={6} />
            <path d="M -10 -22 H 10 V -10 H 22 V 10 H 10 V 22 H -10 V 10 H -22 V -10 H -10 Z" fill={XANH_LA} />
          </g>
        }
      />
    </>
  );
};

export const BANG_D6: Record<string, Bang> = {'c6-1': c61, 'c6-2': c62, 'c6-3': c63, 'c6-4': c64, 'c6-5': c65, 'c6-6': c66};
