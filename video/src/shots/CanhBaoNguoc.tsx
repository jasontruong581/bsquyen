// Khung trấn an sau danh sách dấu hiệu.
//
// Đây là component TỒN TẠI VÌ NỘI DUNG, không vì thẩm mỹ. Nếu để câu "các dấu hiệu
// này không đồng nghĩa với ung thư" trong cùng khung với danh sách triệu chứng, người
// xem lướt nhanh sẽ chỉ nhớ chuỗi triệu chứng và bỏ qua câu trấn an — đúng thứ phân
// biệt video của bác sĩ với video câu view gây hoang mang.
//
// Vì vậy khung này khác hẳn về thị giác: nền ấm liền khối thay vì thẻ trắng rời,
// icon dấu tích thay vì chuông cảnh báo, không dùng màu cảnh báo ở đâu cả.
import { Icon } from "../components/Icon";
import { useHienDan } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

type Data = { chinh: string; phu?: string; ket?: string };

export const CanhBaoNguoc: ShotComponent<Data> = ({ data }) => {
  const aKhung = useHienDan(0);
  const aPhu = useHienDan(8);
  const aKet = useHienDan(16);

  return (
    <div
      style={{
        ...aKhung,
        position: "absolute",
        left: SHOT_ZONE.left,
        top: SHOT_ZONE.top + 60,
        width: SHOT_ZONE_WIDTH,
        height: SHOT_ZONE.bottom - SHOT_ZONE.top - 120,
        borderRadius: 44,
        backgroundColor: COLORS.decorWarm,
        border: `4px solid ${COLORS.organ}`,
        boxSizing: "border-box",
        padding: "64px 56px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <Icon ten="tran-an" size={150} />

      <div
        style={{
          marginTop: 48,
          fontSize: 64,
          fontWeight: 800,
          lineHeight: 1.24,
          color: COLORS.navy,
        }}
      >
        {data.chinh}
      </div>

      {data.phu ? (
        <div
          style={{
            ...aPhu,
            marginTop: 36,
            fontSize: 42,
            fontWeight: 500,
            lineHeight: 1.4,
            color: COLORS.textMuted,
          }}
        >
          {data.phu}
        </div>
      ) : null}

      {data.ket ? (
        <div
          style={{
            ...aKet,
            marginTop: 40,
            fontSize: 46,
            fontWeight: 700,
            lineHeight: 1.3,
            color: COLORS.brandDark,
          }}
        >
          {data.ket}
        </div>
      ) : null}
    </div>
  );
};
