// Đầu dò siêu âm phát sóng qua thành bụng vào gan, phát hiện tổn thương nhỏ.
//
// Toàn bộ path chép nguyên từ assets/kien-thuc/tam-soat-ung-thu-gan-1.svg — cùng
// hình dáng gan, túi mật, tổn thương, chùm sóng, đầu dò. Chỉ đổi khung: giữ nguyên
// hệ toạ độ gốc và crop lại bằng viewBox, thay vì vẽ lại theo chiều dọc. Nhờ vậy
// hình trong video và hình trong bài là cùng một hình, không phải "hai bản gần giống".
//
// Thứ tự vẽ quan trọng: chùm sóng phải nằm TRƯỚC tổn thương, nếu không sẽ phủ lên
// nó và người xem không đọc ra là "đang soi thấy". Bẫy này đã ghi trong minh-hoa.md.
import { AnhMinhHoaTag } from "../components/AnhMinhHoaTag";
import { useHienDan } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

type Data = { nhan?: string };

const CAO_HINH = 700;

export const GanSieuAm: ShotComponent<Data> = ({ data }) => {
  const aHinh = useHienDan(0);
  const aNhan = useHienDan(14);

  return (
    <>
      <div
        style={{
          ...aHinh,
          position: "absolute",
          left: SHOT_ZONE.left,
          top: SHOT_ZONE.top + 40,
          width: SHOT_ZONE_WIDTH,
          height: CAO_HINH,
        }}
      >
        <svg width="100%" height="100%" viewBox="185 85 405 345" role="img"
          aria-label="Đầu dò siêu âm áp lên thành bụng, chùm sóng đi vào gan và phát hiện một tổn thương nhỏ">
          {/* gan cách điệu: thùy phải lớn bên trái hình */}
          <path
            d="M205 165 Q210 128 255 122 Q340 110 430 116 Q510 121 552 148
               Q575 164 566 190 Q556 220 515 243 Q455 276 385 283
               Q305 291 253 262 Q212 238 205 200 Z"
            fill={COLORS.organ}
            stroke={COLORS.organStroke}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* khe liên thùy */}
          <path
            d="M468 120 Q458 175 470 236"
            fill="none"
            stroke={COLORS.organStroke}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.65"
          />
          {/* túi mật */}
          <path d="M432 272 q22 6 26 26 q3 20 -16 22 q-20 2 -24 -20 Z" fill={COLORS.organStroke} opacity="0.55" />

          {/* chùm sóng siêu âm — vẽ TRƯỚC tổn thương */}
          <g fill="none" stroke={COLORS.organ} strokeWidth="6" strokeLinecap="round" opacity="0.75">
            <path d="M284 336 A26 26 0 0 1 336 336" />
            <path d="M268 336 A42 42 0 0 1 352 336" />
            <path d="M252 336 A58 58 0 0 1 368 336" />
          </g>

          {/* tổn thương cần phát hiện */}
          <circle cx="310" cy="238" r="16" fill={COLORS.brand} stroke={COLORS.brandDark} strokeWidth="5" />
          <circle cx="304" cy="232" r="4" fill={COLORS.highlight} />

          {/* đầu dò + dây nối */}
          <rect x="294" y="340" width="32" height="58" rx="11" fill={COLORS.navy} />
          <rect x="297" y="340" width="26" height="7" rx="3.5" fill={COLORS.decorCool} />
          <path
            d="M310 398 q0 30 42 34 q40 4 52 -18"
            fill="none"
            stroke={COLORS.navy}
            strokeWidth="9"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {data.nhan ? (
        <div
          style={{
            ...aNhan,
            position: "absolute",
            left: SHOT_ZONE.left,
            top: SHOT_ZONE.top + 40 + CAO_HINH + 10,
            width: SHOT_ZONE_WIDTH,
            textAlign: "center",
            fontSize: 52,
            fontWeight: 700,
            color: COLORS.brandDark,
          }}
        >
          {data.nhan}
        </div>
      ) : null}

      <AnhMinhHoaTag />
    </>
  );
};
