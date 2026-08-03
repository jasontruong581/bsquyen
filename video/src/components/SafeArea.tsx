// Overlay kẻ vùng an toàn — CHỈ dùng khi kiểm tra bố cục, không bật khi render thật.
//
// UI của TikTok/Reels che mép phải và đáy màn hình. Không có overlay này thì lỗi
// tràn vùng chỉ lộ ra khi video đã đăng.
import { COLORS, SAFE, SHOT_ZONE, SUBTITLE_BAND } from "../theme";

const khung = (
  top: number,
  bottom: number,
  mau: string,
  nhan: string,
  net: "dashed" | "solid"
) => (
  <div
    key={nhan}
    style={{
      position: "absolute",
      left: SAFE.left,
      top,
      width: SAFE.right - SAFE.left,
      height: bottom - top,
      border: `3px ${net} ${mau}`,
    }}
  >
    <span
      style={{
        position: "absolute",
        left: 8,
        bottom: 4,
        fontSize: 22,
        color: mau,
        fontWeight: 600,
      }}
    >
      {nhan}
    </span>
  </div>
);

export const SafeArea: React.FC = () => (
  <>
    {khung(SAFE.top, SAFE.bottom, COLORS.organStroke, "vùng an toàn", "dashed")}
    {khung(SHOT_ZONE.top, SHOT_ZONE.bottom, COLORS.navy, "vùng shot", "solid")}
    {khung(SUBTITLE_BAND.top, SUBTITLE_BAND.bottom, COLORS.brand, "phụ đề", "solid")}
  </>
);
