// Xem thử MỘT shot đơn lẻ, bằng dữ liệu thật từ kịch bản.
//
// Render một still từ đây nhanh hơn nhiều so với render cả clip, nên đây là vòng
// lặp làm việc chính khi dựng hình ở phase 4.
import { AbsoluteFill } from "remotion";

import { Nen } from "./components/Nen";
import { SafeArea } from "./components/SafeArea";
import { mauCho } from "./lib/mau";
import { layShot } from "./shots";
import { COLORS } from "./theme";
import "./fonts";

export type ShotPreviewProps = {
  ten: string;
  hienVungAnToan: boolean;
  activeIndex: number;
};

export const ShotPreview: React.FC<ShotPreviewProps> = ({ ten, hienVungAnToan, activeIndex }) => {
  const mau = mauCho(ten);
  const Shot = layShot(ten);

  if (!mau) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.bg,
          color: COLORS.brandDark,
          fontSize: 48,
          padding: 80,
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        Không kịch bản nào dùng component "{ten}"
      </AbsoluteFill>
    );
  }

  return (
    <Nen>
      <Shot data={mau.data} ctx={{ ...mau.ctx, activeIndex }} />
      {hienVungAnToan ? <SafeArea /> : null}
    </Nen>
  );
};
