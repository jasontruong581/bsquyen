// Smoke test của phase 1: chứng minh Remotion render được khung dọc 1080×1920
// với đầy đủ dấu tiếng Việt, và cho mắt thường kiểm được vùng an toàn.
//
// Câu chữ dưới đây cố tình gom nhiều dấu khó (ầ, ố, ẻ, ữ, ạ) — nếu font hỏng
// thì lộ ra ngay ở đây thay vì lộ ở phase 5 khi đã dựng xong mọi thứ.
import { AbsoluteFill } from "remotion";

import "./fonts";
import { COLORS, FONT_FAMILY, FONT_SIZE, SAFE, SUBTITLE_BAND } from "./theme";

const CAU_KIEM_DAU = "Tầm soát sớm — chủ động giữ sức khỏe lá gan của bạn";

export const SmokeTest: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily: FONT_FAMILY }}>
      {/* Khối trang trí — cùng ngôn ngữ hình với ảnh minh họa trong bài viết */}
      <div
        style={{
          position: "absolute",
          top: -180,
          left: -140,
          width: 620,
          height: 620,
          borderRadius: "50%",
          backgroundColor: COLORS.decorCool,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -220,
          right: -160,
          width: 720,
          height: 720,
          borderRadius: "50%",
          backgroundColor: COLORS.decorWarm,
        }}
      />

      {/* Khung vùng an toàn — chỉ để kiểm tra bằng mắt ở phase 1 */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top,
          width: SAFE.right - SAFE.left,
          height: SAFE.bottom - SAFE.top,
          border: `3px dashed ${COLORS.organStroke}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SUBTITLE_BAND.top,
          width: SAFE.right - SAFE.left,
          height: SUBTITLE_BAND.bottom - SUBTITLE_BAND.top,
          border: `3px solid ${COLORS.brand}`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top,
          width: SAFE.right - SAFE.left,
          fontSize: FONT_SIZE.label,
          fontWeight: 500,
          color: COLORS.textMuted,
        }}
      >
        vùng an toàn 80–930 × 220–1500
      </div>

      {/* Chữ kiểm dấu, đặt trong băng phụ đề */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SUBTITLE_BAND.top,
          width: SAFE.right - SAFE.left,
          height: SUBTITLE_BAND.bottom - SUBTITLE_BAND.top,
          display: "flex",
          alignItems: "center",
          fontSize: FONT_SIZE.subtitle,
          fontWeight: 700,
          lineHeight: 1.35,
          color: COLORS.navy,
        }}
      >
        {CAU_KIEM_DAU}
      </div>

      {/* Bộ dấu đầy đủ — soi từng ký tự khi nghi font thiếu glyph */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SUBTITLE_BAND.bottom + 40,
          width: SAFE.right - SAFE.left,
          fontSize: FONT_SIZE.label,
          fontWeight: 400,
          color: COLORS.brandDark,
        }}
      >
        ạ ả ã á à ă ằ ắ ẳ ẵ ặ â ầ ấ ẩ ẫ ậ đ ê ề ế ể ễ ệ ơ ờ ớ ở ỡ ợ ư ừ ứ ử ữ ự ỵ ỷ ỹ
      </div>
    </AbsoluteFill>
  );
};
