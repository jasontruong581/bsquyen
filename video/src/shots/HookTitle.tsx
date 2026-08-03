// Câu mở — phải dừng được ngón tay đang lướt.
//
// Chữ ở đây là bản RÚT GỌN của câu hook, không phải nguyên văn: phụ đề phía dưới
// đã hiện nguyên văn rồi, lặp lại là vừa rối vừa thừa.
import { useHienDan } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

type Data = { dong1: string; dong2: string; dong3?: string };

export const HookTitle: ShotComponent<Data> = ({ data }) => {
  const a1 = useHienDan(0);
  const a2 = useHienDan(6);
  const a3 = useHienDan(12);
  const dong = [
    { text: data.dong1, anim: a1, mau: COLORS.navy },
    { text: data.dong2, anim: a2, mau: COLORS.brand },
    { text: data.dong3, anim: a3, mau: COLORS.navy },
  ];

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
        justifyContent: "center",
      }}
    >
      {dong
        .filter((d) => d.text)
        .map((d) => (
          <div
            key={d.text}
            style={{
              ...d.anim,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.18,
              color: d.mau,
              letterSpacing: "-0.02em",
            }}
          >
            {d.text}
          </div>
        ))}
      <div
        style={{
          ...a3,
          marginTop: 48,
          width: 180,
          height: 10,
          borderRadius: 5,
          backgroundColor: COLORS.brand,
        }}
      />
    </div>
  );
};
