/* Sổ chi phí ảnh AI của một video: <thư mục video>/chi-phi.json (commit được, không chứa bí mật).
   Mỗi lần vẽ (một batch đã lưu hoặc một lượt gọi trực tiếp) thêm một dòng. */
import fs from 'node:fs';
import path from 'node:path';

export const COST_FILE = 'chi-phi.json';
const NUMBER_FIELDS = ['images', 'tokensIn', 'tokensOut', 'usd'];

/** Lỗi của một dòng sổ (rỗng = hợp lệ) */
export const entryProblems = (entry) => {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return ['mỗi dòng phải là một đối tượng'];
  const problems = [];
  for (const f of ['at', 'step', 'detail']) if (typeof entry[f] !== 'string' || !entry[f].trim()) problems.push(`"${f}" phải là chuỗi không trống`);
  if (entry.mode !== 'batch' && entry.mode !== 'live') problems.push('"mode" phải là batch hoặc live');
  for (const f of NUMBER_FIELDS) if (!(typeof entry[f] === 'number' && Number.isFinite(entry[f]) && entry[f] >= 0)) problems.push(`"${f}" phải là số từ 0`);
  return problems;
};

/** Cộng sổ: tổng ảnh, token và đô la */
export const ledgerTotals = (entries) =>
  entries.reduce(
    (sum, e) => ({images: sum.images + e.images, tokensIn: sum.tokensIn + e.tokensIn, tokensOut: sum.tokensOut + e.tokensOut, usd: Math.round((sum.usd + e.usd) * 10000) / 10000}),
    {images: 0, tokensIn: 0, tokensOut: 0, usd: 0},
  );

/** Đọc sổ của video; chưa có sổ thì trả danh sách rỗng */
export const readLedger = (videoDir) => {
  const file = path.join(videoDir, COST_FILE);
  if (!fs.existsSync(file)) return [];
  let entries;
  try {
    entries = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`${COST_FILE} không phải JSON hợp lệ: ${error.message}`);
  }
  if (!Array.isArray(entries)) throw new Error(`${COST_FILE} phải là một danh sách`);
  entries.forEach((e, i) => {
    const problems = entryProblems(e);
    if (problems.length) throw new Error(`${COST_FILE} dòng ${i + 1}: ${problems.join('; ')}`);
  });
  return entries;
};

/** Thêm một dòng vào cuối sổ (tạo sổ nếu chưa có), trả về cả sổ */
export const appendLedger = (videoDir, entry) => {
  const problems = entryProblems(entry);
  if (problems.length) throw new Error(`không ghi được dòng sổ: ${problems.join('; ')}`);
  const entries = [...readLedger(videoDir), entry];
  fs.writeFileSync(path.join(videoDir, COST_FILE), `${JSON.stringify(entries, null, 2)}\n`);
  return entries;
};
