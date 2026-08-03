// Khung kết: bác sĩ là ai + cách liên hệ.
//
// Chưa dùng ảnh chân dung — đang chờ user chốt (câu hỏi mở #2 trong plan.md).
// Bản chỉ có chữ đổi sang bản có ảnh rất rẻ, ngược lại thì không.
//
// Thông tin liên hệ lấy đúng từ CLAUDE.md (nguồn duy nhất). Đừng gõ lại từ ký ức.
import { useHienDan } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

const TEN = "BS.CKI Hạnh Quyên";
const CHUYEN_KHOA = "Ung bướu · Chăm sóc giảm nhẹ";
const ZALO = "0776 196 601";

export const Outro: ShotComponent = () => {
  const aTen = useHienDan(0);
  const aZalo = useHienDan(10);

  return (
    <div
      style={{
        position: "absolute",
        left: SHOT_ZONE.left,
        top: SHOT_ZONE.top,
        width: SHOT_ZONE_WIDTH,
        height: SHOT_ZONE.bottom - SHOT_ZONE.top,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <div style={{ ...aTen, fontSize: 76, fontWeight: 800, color: COLORS.navy }}>{TEN}</div>
      <div
        style={{
          ...aTen,
          marginTop: 18,
          fontSize: 44,
          fontWeight: 500,
          color: COLORS.textMuted,
        }}
      >
        {CHUYEN_KHOA}
      </div>

      <div
        style={{
          ...aZalo,
          marginTop: 72,
          padding: "30px 60px",
          borderRadius: 999,
          backgroundColor: COLORS.brand,
          color: COLORS.white,
          fontSize: 54,
          fontWeight: 800,
        }}
      >
        Zalo {ZALO}
      </div>
    </div>
  );
};
