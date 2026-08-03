// Nền dùng chung cho mọi shot: giấy ấm + hai khối trang trí.
// Cùng ngôn ngữ hình với ảnh minh họa trong bài viết (xem references/minh-hoa.md)
// để video và website trông cùng một nhà.
import { AbsoluteFill } from "remotion";

import { COLORS, FONT_FAMILY } from "../theme";

export const Nen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily: FONT_FAMILY }}>
    <div
      style={{
        position: "absolute",
        top: -200,
        left: -160,
        width: 640,
        height: 640,
        borderRadius: "50%",
        backgroundColor: COLORS.decorCool,
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: -260,
        right: -180,
        width: 760,
        height: 760,
        borderRadius: "50%",
        backgroundColor: COLORS.decorWarm,
      }}
    />
    {children}
  </AbsoluteFill>
);
