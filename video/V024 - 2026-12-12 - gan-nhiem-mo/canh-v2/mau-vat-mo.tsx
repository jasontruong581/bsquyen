/* Tờ mẫu bộ vật vat-mo.tsx và bieu-tuong-gan-mo.tsx (composition V024-mau-vat, 10 giây, hai trang): mỗi vật một ô có nhãn, để builder xem hình/cỡ và kiểm bằng mắt. Không dùng trong video thật.
   Trang 1 (giây 0-5, khung 0-149): kho mỡ, nhà theo mức 1-4, sợi sẹo, lá gan, thanh bốn mức, hộp hồ sơ. Trang 2 (khung 150-299): biểu tượng chuyển hoá, kính hiển vi, vòng thị trường.
   Chụp (trong video/): node scripts/chup-khung.mjs "V024 - 2026-12-12 - gan-nhiem-mo/canh-v2/entry-full.tsx" V024-mau-vat <thư mục ra> 120,270 */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {FONT} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AoGile, DoiGiay, DongHoHuyetAp, DongHoKim, GiotDuong, HopThucPhamTron, KinhHienVi, LyTron, OngMoMau, RauCa, TraiTim, VongThiTruong} from './bieu-tuong-gan-mo';
import {ChongHoSo, HopHoSo, KhoMo, LaGanMo, NhaMo, SoiSeo, ThanhBonMuc} from './vat-mo';

export const idMauVat = 'V024-mau-vat';

const Nhan = ({x, y, chu, c = 26}: {x: number; y: number; chu: string; c?: number}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={c} fill="#4a5b6e">
    {chu}
  </text>
);

const Trang1 = ({t}: {t: number}) => {
  const sang = Math.min(4, t * 0.9);
  const lap = Math.min(1, t / 3);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      {/* hàng 1: kho mỡ và nhà theo mức */}
      <KhoMo x={90} y={380} w={90} muc={0.3} t={t} />
      <Nhan x={90} y={430} chu="30%" />
      <KhoMo x={225} y={380} w={90} muc={0.65} t={t} />
      <Nhan x={225} y={430} chu="65%" />
      <KhoMo x={360} y={380} w={90} muc={0.95} tran={1} t={t} />
      <Nhan x={360} y={430} chu="đầy, trào" />
      <KhoMo x={495} y={380} w={90} muc={0.5} dac={0.7} t={t} />
      <Nhan x={495} y={430} chu="đục" />
      {[1, 2, 3, 4].map((m, i) => (
        <g key={m}>
          <NhaMo x={750 + i * 280} y={395} w={160} t={t} muc={m} />
          <Nhan x={770 + i * 280} y={445} chu={`muc = ${m}`} />
        </g>
      ))}

      {/* hàng 2: sợi sẹo giữa hai nhà, lá gan theo mức */}
      <NhaMo x={130} y={720} w={140} t={t} muc={3} />
      <NhaMo x={450} y={720} w={140} t={t} muc={3} kho="khong" />
      <SoiSeo x1={205} y1={640} x2={380} y2={640} hien={lap} t={t} />
      <SoiSeo x1={205} y1={665} x2={380} y2={665} hien={lap * 0.8} t={t} chung={0.2} />
      <Nhan x={290} y={790} chu="Nhà muc 3 + sợi sẹo" />
      <LaGanMo x={690} y={650} w={230} t={t} mo={0.8} muc={1} />
      <Nhan x={690} y={760} chu="Lá gan muc 1" />
      <LaGanMo x={950} y={650} w={230} t={t} mo={0.7} muc={2} />
      <Nhan x={950} y={760} chu="muc 2 (viêm nhạt)" />
      <LaGanMo x={1210} y={650} w={230} t={t} mo={0.5} muc={4} />
      <Nhan x={1210} y={760} chu="muc 4 (sần nhạt)" />

      {/* hàng 3: thanh bốn mức, hộp hồ sơ, chồng hồ sơ */}
      <ThanhBonMuc x={420} y={930} w={640} sang={sang} t={t} nhan={['1 Mỡ', '2 Viêm', '3 Xơ hoá', '4 Xơ gan']} moc={Math.min(1.2, t * 0.3)} nguoc={t > 3.5 ? Math.min(1, (t - 3.5) * 1.5) : 0} />
      <Nhan x={420} y={1062} chu="Thanh bốn mức (+ mốc, mũi tên ngược)" c={22} />
      <HopHoSo x={1000} y={1010} w={250} h={140} nhan={[{chu: 'NAFLD', hien: Math.min(1, t)}, {chu: 'MASLD', hien: Math.min(1, Math.max(0, t - 1.5))}]} />
      <Nhan x={1000} y={1062} chu="Hộp hồ sơ, nhãn đè" c={22} />
      <HopHoSo x={1400} y={1010} w={250} h={140} mo={Math.min(1, t * 0.5)} viem={1} nhan={[{chu: 'NAFLD', bong: Math.min(1, Math.max(0, t - 2.5))}, {chu: 'Fatty', bong: 0}]} />
      <Nhan x={1400} y={1062} chu="Mở nắp, nhãn bong" c={22} />
      <ChongHoSo x={1750} y={1020} w={150} so={Math.min(5, t * 1.2)} />
      <Nhan x={1750} y={1062} chu="Chồng hồ sơ" c={22} />
    </svg>
  );
};

const Trang2 = ({t}: {t: number}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080">
    <DongHoKim x={110} y={250} r={70} kim={0.2} />
    <Nhan x={110} y={370} chu="Đồng hồ kim" c={22} />
    <DongHoKim x={290} y={250} r={70} kim={0.5 + 0.4 * Math.sin(t)} />
    <GiotDuong x={450} y={340} t={t} />
    <Nhan x={450} y={400} chu="Giọt đường" c={22} />
    <OngMoMau x={590} y={340} t={t} />
    <Nhan x={590} y={400} chu="Ống mỡ máu" c={22} />
    <DongHoHuyetAp x={760} y={250} r={60} kim={0.4 + 0.3 * Math.sin(t)} />
    <Nhan x={800} y={400} chu="Huyết áp" c={22} />
    <TraiTim x={1010} y={340} t={t} />
    <Nhan x={1010} y={400} chu="Trái tim" c={22} />
    <DoiGiay x={1230} y={340} s={1.15} goc={-6 * Math.sin(t * 2)} />
    <Nhan x={1230} y={400} chu="Đôi giày" c={22} />
    <RauCa x={1470} y={340} s={1.2} />
    <Nhan x={1470} y={400} chu="Rau và cá" c={22} />
    <HopThucPhamTron x={1650} y={340} />
    <Nhan x={1650} y={400} chu="Hộp trơn" c={22} />
    <LyTron x={1760} y={340} op={0.35} />
    <LyTron x={1850} y={340} />
    <Nhan x={1805} y={400} chu="Ly (mờ dần)" c={22} />

    <AoGile x={190} y={940} s={1.1} diem={Math.min(1, t * 0.5)} />
    <Nhan x={190} y={1040} chu="Áo gile + điểm sáng" c={22} />
    <KinhHienVi x={500} y={940} s={1.35} />
    <Nhan x={500} y={1040} chu="Kính hiển vi" c={22} />
    <VongThiTruong x={900} y={760} r={170} mo={0.7} viem={0} t={t} />
    <Nhan x={900} y={970} chu="Vòng thị trường (mỡ)" c={22} />
    <VongThiTruong x={1280} y={760} r={170} mo={0.8} viem={1} t={t} />
    <Nhan x={1280} y={970} chu="Có viêm (quầng cam)" c={22} />
    <VongThiTruong x={1620} y={800} r={90} mo={0.2} t={t} />
    <Nhan x={1620} y={920} chu="Nhỏ, ít mỡ" c={22} />
  </svg>
);

export const MauVat = () => {
  const frame = useCurrentFrame();
  const t = (frame % 150) / FPS;
  useFonts();
  return <AbsoluteFill style={{background: '#fbf1e1'}}>{frame < 150 ? <Trang1 t={t} /> : <Trang2 t={t} />}</AbsoluteFill>;
};
