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
import { useHienDan, useLap, useLapMotChieu } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

type Data = { nhan?: string };

const CAO_HINH = 700;

/** Một vòng sóng lan mất bao lâu. Chậm vừa đủ để đọc ra là sóng, không thành nhấp nháy. */
const CHU_KY_SONG = 1.6;

export const GanSieuAm: ShotComponent<Data> = ({ data }) => {
  const aHinh = useHienDan(0);
  const aNhan = useHienDan(14);

  // Sóng siêu âm LAN RA. Đây là sửa lỗi rõ nhất của bản đầu: chùm sóng là *sóng* mà
  // được vẽ bất động. Ba cung lệch pha 1/3 chu kỳ nên đọc thành từng đợt đi lên.
  //
  // Gọi tường minh ba lần, KHÔNG gọi trong .map() — hook trong vòng lặp là vi phạm
  // rules of hooks, và đó là bẫy đã sập một lần khi dựng NhomNguyCo.
  const song0 = useLapMotChieu(CHU_KY_SONG, 0);
  const song1 = useLapMotChieu(CHU_KY_SONG, 1 / 3);
  const song2 = useLapMotChieu(CHU_KY_SONG, 2 / 3);
  const song = [song0, song1, song2];

  // Tổn thương thở nhẹ — vật cần "được phát hiện" thì phải là thứ mắt bị hút vào.
  const nhipTonThuong = useLap(2.2);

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

          {/* chùm sóng siêu âm lan ra — vẽ TRƯỚC tổn thương, nếu không sẽ phủ lên nó */}
          <g fill="none" stroke={COLORS.organ} strokeWidth="6" strokeLinecap="round">
            {[
              { d: "M284 336 A26 26 0 0 1 336 336", r: 26 },
              { d: "M268 336 A42 42 0 0 1 352 336", r: 42 },
              { d: "M252 336 A58 58 0 0 1 368 336", r: 58 },
            ].map((cung, i) => {
              const t = song[i];
              // Mờ dần khi đi xa: rõ nhất lúc mới phát, tắt khi tới gan.
              const mo = Math.sin(t * Math.PI) * 0.85;
              const gian = 1 + t * 0.35;
              return (
                <path
                  key={cung.r}
                  d={cung.d}
                  opacity={mo.toFixed(3)}
                  style={{
                    transform: `translateY(${(-t * 22).toFixed(2)}px) scale(${gian.toFixed(3)})`,
                    transformOrigin: "310px 336px",
                  }}
                />
              );
            })}
          </g>

          {/* tổn thương cần phát hiện — thở nhẹ để mắt bị hút vào */}
          <circle
            cx="310"
            cy="238"
            r={(16 + nhipTonThuong * 2.2).toFixed(2)}
            fill={COLORS.brand}
            stroke={COLORS.brandDark}
            strokeWidth="5"
          />
          <circle
            cx="310"
            cy="238"
            r={(20 + nhipTonThuong * 10).toFixed(2)}
            fill="none"
            stroke={COLORS.brand}
            strokeWidth="3"
            opacity={(0.5 * (1 - nhipTonThuong)).toFixed(3)}
          />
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
