/* Tờ mẫu bộ vật vat-gan.tsx (composition V023-mau-vat, 10 giây): mỗi vật một ô có nhãn, để builder xem hình/cỡ và kiểm bằng mắt. Không dùng trong video thật.
   Chụp: npx remotion still "V023 - 2026-12-11 - viem-gan-b/canh-v2/entry-full.tsx" V023-mau-vat out.png --frame=150 --concurrency=1 --gl=angle (trong video/). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {FONT} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {ConDau, CoVang, GiotTim, HatDauBe, HatDauLon, HatDauNho, LaGan, ManhGhep, MaiChe, NhaGan, TuongGach, Virus} from './vat-gan';

export const idMauVat = 'V023-mau-vat';

const Nhan = ({x, y, chu}: {x: number; y: number; chu: string}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#4a5b6e">
    {chu}
  </text>
);

export const MauVat = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const mai = Math.min(6, Math.max(0, (t - 1) * 1.6));
  return (
    <AbsoluteFill style={{background: '#fbf1e1'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* hàng 1: virus, cờ, mảnh ghép */}
        <Virus x={200} y={190} r={52} goc={t * 40} />
        <Nhan x={200} y={310} chu="Virus (lăn)" />
        <Virus x={470} y={190} r={52} goc={t * 25} soCo={1} t={t} />
        <Nhan x={470} y={310} chu="1 cờ" />
        <Virus x={740} y={200} r={52} goc={t * 25} soCo={3} t={t} co={0.7 + 0.3 * Math.abs(Math.sin(t))} />
        <Nhan x={740} y={310} chu="3 cờ, co lại" />
        <Virus x={960} y={190} r={22} goc={t * 60} />
        <Nhan x={960} y={310} chu="Virus nhỏ" />
        <CoVang x={1130} y={240} cao={110} t={t} />
        <Nhan x={1130} y={310} chu="Cờ vàng" />
        <ManhGhep x={1290} y={180} s={1.6} />
        <ManhGhep x={1400} y={180} s={1.6} goc={20} mau="#8ED0C6" />
        <Nhan x={1345} y={310} chu="Mảnh ghép" />
        <GiotTim x={1560} y={190} r={22} />
        <GiotTim x={1620} y={200} r={14} goc={-12} />
        <GiotTim x={1670} y={180} r={32} />
        <Nhan x={1620} y={310} chu="Giọt tím nhạt" />

        {/* hàng 2: nhà gan, mái che, gạch xám */}
        <NhaGan x={260} y={660} w={240} t={t} nhin={{x: 0.6, y: 0}} />
        <Nhan x={260} y={720} chu="Nhà gan" />
        <NhaGan x={620} y={660} w={240} t={t} xam={Math.min(1, t / 8)} ton={0.7} sang1={0.5} sang2={0.5} />
        <Nhan x={620} y={720} chu="Gạch xám loang, mệt" />
        <NhaGan x={980} y={660} w={240} t={t} maiChe={mai} />
        <Nhan x={980} y={720} chu="Mái che xanh lắp dần" />
        <TuongGach x={1210} y={520} cot={6} hang={4} xam={Math.min(1, t / 8)} seed={3} />
        <Nhan x={1395} y={720} chu="Tường gạch" />
        <MaiChe x={1740} y={640} w={240} h={60} so={5} hien={mai} />
        <Nhan x={1740} y={720} chu="Mái che" />

        {/* hàng 3: lá gan, hạt đậu, con dấu */}
        <LaGan x={250} y={880} w={280} t={t} viem={Math.min(1, t / 6)} />
        <Nhan x={250} y={1010} chu="Lá gan (viêm nhạt)" />
        <HatDauBe x={560} y={960} s={1.2} t={t} />
        <Nhan x={560} y={1010} chu="Hạt đậu bé" />
        <g transform="translate(760 960) scale(0.62)">
          <HatDauLon kieu="manh" mau="#aebdcc" tho={t} />
        </g>
        <g transform="translate(900 960) scale(0.62)">
          <HatDauLon kieu="tron" mau="#aebdcc" tho={t} />
        </g>
        <Nhan x={830} y={1010} chu="Hạt đậu lớn" />
        <HatDauNho x={1040} y={935} mau="#aebdcc" s={1.6} />
        <HatDauNho x={1090} y={935} mau="#aebdcc" s={1.3} />
        <Nhan x={1065} y={1010} chu="Hạt đậu nhỏ" />
        <g transform="translate(1290 900)">
          <ConDau t={t} t0={0.5} r={70} />
        </g>
        <Nhan x={1290} y={1010} chu="Con dấu lõi" />
      </svg>
    </AbsoluteFill>
  );
};
