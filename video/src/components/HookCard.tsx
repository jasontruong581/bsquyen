// Thẻ tiêu đề burn-in ở đầu clip.
//
// Reel tham chiếu có, bản đầu của mình thiếu. Đặc điểm chép từ frame đầu của nó: khung
// trắng bo góc, VIỀN GẠCH NHỊP, chữ IN HOA đậm, và cụm khoá tô màu khác (nó vàng, mình
// dùng cam thương hiệu).
//
// Nó sửa hai thứ cùng lúc: nói ngay cho người lướt biết clip này về gì, và làm frame 0
// có chữ lớn đọc được — frame mà nền tảng hay lấy làm ảnh bìa.
//
// Thẻ hiện đúng bằng thời lượng câu hook rồi mờ đi: khi giọng đã nói xong câu mở, thẻ
// hết việc. Mốc lấy từ timing.json chứ không hard-code.
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

import { COLORS, SAFE, SHOT_ZONE_WIDTH } from "../theme";

export type HookCardData = {
  /** Chữ trên thẻ. Sẽ được IN HOA khi hiển thị. */
  text: string;
  /** Các cụm trong `text` cần tô cam. Validator ép mỗi cụm xuất hiện đúng một lần. */
  nhan?: string[];
};

/** Cắt `text` thành các đoạn, đánh dấu đoạn nào thuộc `nhan`. */
function cheDoan(text: string, nhan: string[]) {
  let doan: { t: string; nhan: boolean }[] = [{ t: text, nhan: false }];

  for (const cum of nhan) {
    const moi: typeof doan = [];
    for (const d of doan) {
      if (d.nhan) {
        moi.push(d);
        continue;
      }
      const i = d.t.indexOf(cum);
      if (i === -1) {
        moi.push(d);
        continue;
      }
      if (i > 0) moi.push({ t: d.t.slice(0, i), nhan: false });
      moi.push({ t: cum, nhan: true });
      const con = d.t.slice(i + cum.length);
      if (con) moi.push({ t: con, nhan: false });
    }
    doan = moi;
  }
  return doan;
}

export const HookCard: React.FC<{ data: HookCardData; soFrame: number }> = ({ data, soFrame }) => {
  const frame = useCurrentFrame();

  // KHÔNG mờ-vào. Frame 0 phải đục hoàn toàn: đó là frame nền tảng lấy làm ảnh bìa, và
  // thẻ nửa trong suốt ở frame 0 làm hình phía sau xuyên qua, đọc thành hai khối chữ
  // chồng nhau. Chỉ mờ-ra khi hết việc.
  const opacity = interpolate(frame, [soFrame - 10, soFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Nhích lên một chút khi biến mất — gợi ý "đã xong việc" thay vì tắt phụt.
  const dayLen = interpolate(frame, [soFrame - 10, soFrame], [0, -26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const doan = cheDoan(data.text.toUpperCase(), (data.nhan ?? []).map((s) => s.toUpperCase()));

  // Tự co cỡ chữ theo độ dài để thẻ luôn gọn 2 dòng. Chữ 60px với câu 43 ký tự tràn
  // thành 3 dòng và đè lên hình phía sau.
  const coChu = data.text.length <= 30 ? 62 : data.text.length <= 44 ? 52 : 46;

  return (
    <>
      {/* Lớp làm tối cả khung, mờ đi cùng thẻ.
          Không có nó thì thẻ và hình phía sau đọc thành hai khối tranh nhau chỗ; có nó
          thì thẻ là tiền cảnh và hình là nền — đúng cách reel tham chiếu làm. */}
      <AbsoluteFill style={{ backgroundColor: COLORS.bg, opacity: opacity * 0.72 }} />

      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 300,
          width: SHOT_ZONE_WIDTH,
          opacity,
          transform: `translateY(${dayLen}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.white,
            border: `5px dashed ${COLORS.navy}`,
            borderRadius: 32,
            padding: "34px 30px",
            textAlign: "center",
            fontSize: coChu,
            fontWeight: 800,
            lineHeight: 1.24,
            letterSpacing: "-0.01em",
            color: COLORS.navy,
            boxShadow: `0 10px 0 ${COLORS.decorWarm}`,
          }}
        >
          {doan.map((d, i) => (
            <span key={`${i}-${d.t}`} style={{ color: d.nhan ? COLORS.brand : COLORS.navy }}>
              {d.t}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};
