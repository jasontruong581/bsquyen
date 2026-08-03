// Thẻ một ý: icon + câu chính + câu phụ.
//
// Gộp từ ba thẻ gần giống nhau (bước xét nghiệm, chuẩn bị trước siêu âm, câu trấn
// an) thành một component nhận prop `icon`. Dựng ba component riêng cho ba thẻ chỉ
// khác icon và chữ là trùng lặp không có lý do.
import { Icon, type TenIcon } from "../components/Icon";
import { useHienDan } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

type Data = { icon: TenIcon; chinh: string; phu?: string };

export const TheDonY: ShotComponent<Data> = ({ data }) => {
  const aIcon = useHienDan(0);
  const aChinh = useHienDan(6);
  const aPhu = useHienDan(12);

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
      <div style={aIcon}>
        <Icon ten={data.icon} size={190} />
      </div>
      <div
        style={{
          ...aChinh,
          marginTop: 56,
          fontSize: 66,
          fontWeight: 800,
          lineHeight: 1.25,
          color: COLORS.navy,
        }}
      >
        {data.chinh}
      </div>
      {data.phu ? (
        <div
          style={{
            ...aPhu,
            marginTop: 28,
            fontSize: 44,
            fontWeight: 500,
            lineHeight: 1.35,
            color: COLORS.textMuted,
          }}
        >
          {data.phu}
        </div>
      ) : null}
    </div>
  );
};
