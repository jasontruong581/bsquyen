// Phụ đề burn-in.
//
// Phụ đề LUÔN hiện, không phải tuỳ chọn: người xem trên feed Facebook/TikTok phần
// lớn để tắt tiếng, video không phụ đề coi như không có nội dung.
//
// Tự xuống cấp theo dữ liệu có sẵn:
//   có `words`  → highlight từng từ chạy theo giọng (nhịp B, mốc từ whisper)
//   không có    → hiện cả câu, chữ tĩnh (nhịp A, edge-tts chỉ cho mốc câu)
// Không rẽ nhánh ở đâu khác trong renderer — chỗ duy nhất biết chuyện này là đây.
import { useCurrentFrame } from "remotion";

import type { Timing } from "./lib/timing";
import { COLORS, SAFE, SUBTITLE_BAND } from "./theme";
import { VIDEO } from "./theme";

const CO_CHU = 52;

export const Subtitles: React.FC<{ timing: Timing }> = ({ timing }) => {
  const ms = (useCurrentFrame() / VIDEO.fps) * 1000;
  const cau = timing.sentences.find((s) => ms >= s.startMs && ms < s.endMs);
  if (!cau) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: SUBTITLE_BAND.top,
        width: SAFE.right - SAFE.left,
        height: SUBTITLE_BAND.bottom - SUBTITLE_BAND.top,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 249, 244, 0.92)",
          borderRadius: 28,
          padding: "26px 34px",
          fontSize: CO_CHU,
          fontWeight: 700,
          lineHeight: 1.34,
          color: COLORS.navy,
          textAlign: "center",
          textWrap: "balance",
        }}
      >
        {cau.words?.length ? (
          cau.words.map((w, i) => (
            <span
              key={`${w.startMs}-${i}`}
              style={{ color: ms >= w.startMs ? COLORS.brandDark : COLORS.navy }}
            >
              {w.text}{" "}
            </span>
          ))
        ) : (
          cau.text
        )}
      </div>
    </div>
  );
};
