// Dữ liệu mẫu cho ShotPreview, LẤY TỪ KỊCH BẢN THẬT.
//
// Không viết dữ liệu giả: preview bằng nội dung thật thì lỗi tràn chữ, chữ quá dài,
// icon sai ngữ nghĩa lộ ra ngay. Preview bằng "Lorem ipsum" thì mọi thứ luôn vừa.
import k01 from "../../scripts/tam-soat-ung-thu-gan-01.json";
import k02 from "../../scripts/tam-soat-ung-thu-gan-02.json";
import k03 from "../../scripts/tam-soat-ung-thu-gan-03.json";
import type { ShotContext } from "../types";

type Script = typeof k01;
const KICH_BAN = [k01, k02, k03] as unknown as Script[];

/** Shot đầu tiên trong các kịch bản dùng component này, kèm props và các câu của nó. */
export function mauCho(tenComponent: string): { data: unknown; ctx: ShotContext } | null {
  for (const kb of KICH_BAN) {
    const shot = kb.shots.find((s) => s.component === tenComponent);
    if (!shot) continue;

    const iDau = kb.sentences.findIndex((s) => s.id === shot.from);
    const iCuoi = kb.sentences.findIndex((s) => s.id === shot.to);

    // Mốc thời gian giả, giãn đều — preview chỉ cần thứ tự đúng, không cần mốc thật.
    const sentences = kb.sentences.slice(iDau, iCuoi + 1).map((s, i) => ({
      id: s.id,
      text: s.text,
      startMs: i * 3000,
      endMs: (i + 1) * 3000,
    }));

    return { data: shot.props, ctx: { sentences, activeIndex: 0 } };
  }
  return null;
}
