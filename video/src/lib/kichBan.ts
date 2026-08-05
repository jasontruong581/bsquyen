// Nạp kịch bản. Import tĩnh vì kịch bản được commit và biết trước lúc build —
// chỉ `timing.json` (sinh ra lúc chạy) mới cần fetch qua staticFile.
//
// Thêm clip mới = thêm một dòng import và một dòng trong mảng. Rõ ràng và explicit;
// với vài chục clip thì vẫn ổn, và bundler kiểm được ngay khi tên file sai.
import k01 from "../../scripts/tam-soat-ung-thu-gan-01.json";
import k02 from "../../scripts/tam-soat-ung-thu-gan-02.json";
import k03 from "../../scripts/tam-soat-ung-thu-gan-03.json";

export type KichBan = {
  id: string;
  source: string;
  archetype: string;
  title: string;
  /** Thẻ tiêu đề burn-in ở đầu clip. Không có thì clip mở bằng shot đầu tiên. */
  hookCard?: { text: string; nhan?: string[] };
  voice: { provider: string; name: string; rate: string };
  sentences: { id: string; role: string; text: string }[];
  shots: { from: string; to: string; component: string; props: Record<string, unknown> }[];
};

export const MOI_KICH_BAN = [k01, k02, k03] as unknown as KichBan[];

export function layKichBan(id: string): KichBan {
  const kb = MOI_KICH_BAN.find((k) => k.id === id);
  if (!kb) {
    throw new Error(
      `Không có kịch bản "${id}". Đã nạp: ${MOI_KICH_BAN.map((k) => k.id).join(", ")}. ` +
        `Thêm clip mới thì phải thêm import trong src/lib/kichBan.ts.`
    );
  }
  return kb;
}
