/* MẪU lắp một cảnh phố MỚI từ the-gioi-pho.tsx với máy quay riêng (không đụng pho-te-bao.tsx): cuối ngày, nhà tế bào mệt (đèn dịu, mi sụp), ổ khoá rỉ, mười hạt glucose chờ trước cửa.
   Chỉ để builder chép làm điểm khởi đầu và để kiểm bộ ghép chạy; không nằm trong video. Entry riêng: composition V022-mau-pho (1 giây).
   Khung tĩnh (dưới khoá render): npx remotion still "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/mau-lap-the-gioi-pho.tsx" V022-mau-pho out.png --frame=15 --gl=angle */
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {HatBuiSang, Layer, THI_SAI, TheGioiDefs, TienCanh, makeCamera, viewRect} from '../../src/dai/the-gioi';
import {BoDoi, CuaVaOKhoa, DoDocSang, HOME, HangGlucoseCho, MachMau, MangTruot, NhaPho, PhongCanhPho, XuongPho} from './the-gioi-pho';

/** máy quay riêng: đứng gần cửa nhà rồi trôi nhẹ */
const may = makeCamera([
  [0, 2250, 760, 1.15],
  [1, 2200, 760, 1.2],
]);

export const MauPhoToi = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const cam = may(t);
  const vr = viewRect(cam, 1, HOME);
  return (
    <AbsoluteFill style={{background: '#fbf1e1'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhongCanhPho cam={cam} bep={false} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
          <BoDoi />
          <MachMau t={t} x0={vr.x0} x1={vr.x1} ho={0.6} />
          <XuongPho t={t} nhip={0.25} />
          <MangTruot />
          <NhaPho t={t} sang1={0.35} sang2={0.2} gianSang={0.15} nhin={{x: -0.6, y: 0.4}} ton={0.8} />
          <HangGlucoseCho t={t} so={10} nhin={{x: 1, y: 0.1}} />
          <CuaVaOKhoa cuaMo={0} oMo={0} ri={1} />
        </Layer>
        <TienCanh t={t} cam={cam} home={HOME} />
        <HatBuiSang t={t} cam={cam} home={HOME} />
      </svg>
      <DoDocSang t={t} />
    </AbsoluteFill>
  );
};

const Root = () => <Composition id="V022-mau-pho" component={MauPhoToi} durationInFrames={30} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />;
registerRoot(Root);
