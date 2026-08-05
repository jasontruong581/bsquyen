// Phụ đề burn-in, chữ vào theo từng cụm.
//
// Phụ đề LUÔN hiện, không phải tuỳ chọn: người xem trên feed Facebook/TikTok phần lớn
// để tắt tiếng, video không phụ đề coi như không có nội dung.
//
// Vào theo CỤM chứ không đổi cả câu một lần. Bản đầu hiện nguyên câu rồi đứng im 3–4
// giây — góp phần vào cảm giác "không có gì đang xảy ra". Chữ nhảy vào từng cụm là thứ
// tạo cảm giác nhanh mà không cần đọc nhanh hơn.
//
// Ba mức xuống cấp êm, không rẽ nhánh ở đâu khác trong renderer:
//   có `words`      → karaoke thật theo mốc từng từ (khi có giọng bác sĩ + whisper)
//   không có `words` → chia cụm theo SỐ KÝ TỰ trong khoảng thời gian của câu (xấp xỉ)
//   không có câu nào → không hiện gì
import { interpolate, useCurrentFrame } from "remotion";

import type { CauTiming, Timing } from "./lib/timing";
import { COLORS, SAFE, SUBTITLE_BAND, VIDEO } from "./theme";

const CO_CHU = 52;

/** Cụm dài khoảng này thì mắt đọc được trong một nhịp. Cắt ở ranh giới từ. */
const KY_TU_MOI_CUM = 16;

function chiaCum(text: string) {
  const tu = text.split(/\s+/).filter(Boolean);
  const cum: string[] = [];
  let dang = "";
  for (const t of tu) {
    const thu = dang ? `${dang} ${t}` : t;
    if (thu.length > KY_TU_MOI_CUM && dang) {
      cum.push(dang);
      dang = t;
    } else {
      dang = thu;
    }
  }
  if (dang) cum.push(dang);
  return cum;
}

/** Mốc xuất hiện của từng cụm, chia theo tỉ lệ số ký tự trong khoảng của câu. */
function mocCum(cum: string[], startMs: number, endMs: number) {
  const tongKyTu = cum.reduce((n, c) => n + c.length, 0) || 1;
  // Dùng 82% khoảng câu để cụm cuối còn kịp đọc trước khi sang câu mới.
  const dai = (endMs - startMs) * 0.82;
  let don = 0;
  return cum.map((c) => {
    const moc = startMs + (don / tongKyTu) * dai;
    don += c.length;
    return moc;
  });
}

const Khung: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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
      {children}
    </div>
  </div>
);

const TheoCum: React.FC<{ cau: CauTiming; ms: number }> = ({ cau, ms }) => {
  const cum = chiaCum(cau.text);
  const moc = mocCum(cum, cau.startMs, cau.endMs);

  return (
    <Khung>
      {cum.map((c, i) => {
        // Cụm hiện dần trong 130ms rồi ở lại — chữ tích tụ, không thay thế nhau.
        const t = interpolate(ms, [moc[i], moc[i] + 130], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <span
            key={`${i}-${c}`}
            style={{
              // CHỈ opacity — inline-block + translateY phá cách xuống dòng: câu 3 dòng
              // vỡ thành 5 dòng và tràn khỏi băng phụ đề. Chữ inline không nhận
              // transform, nên bỏ translateY là đúng đánh đổi.
              opacity: t,
            }}
          >
            {c}
            {i < cum.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Khung>
  );
};

const Karaoke: React.FC<{ cau: CauTiming; ms: number }> = ({ cau, ms }) => (
  <Khung>
    {cau.words!.map((w, i) => (
      <span
        key={`${w.startMs}-${i}`}
        style={{ color: ms >= w.startMs ? COLORS.brandDark : COLORS.navy }}
      >
        {w.text}{" "}
      </span>
    ))}
  </Khung>
);

export const Subtitles: React.FC<{ timing: Timing }> = ({ timing }) => {
  const ms = (useCurrentFrame() / VIDEO.fps) * 1000;
  const cau = timing.sentences.find((s) => ms >= s.startMs && ms < s.endMs);
  if (!cau) return null;

  return cau.words?.length ? <Karaoke cau={cau} ms={ms} /> : <TheoCum cau={cau} ms={ms} />;
};
