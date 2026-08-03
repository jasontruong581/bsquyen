// Sinh src/fonts-inline.ts: CSS @font-face với font nhúng thẳng dạng data URI.
//
// VÌ SAO PHẢI LÀM THẾ NÀY (đừng đổi về staticFile + delayRender):
//
// Cách theo tài liệu Remotion là loadFont() + delayRender() + staticFile(). Chạy được
// với ảnh still, nhưng render clip dài thì chết ở frame ngẫu nhiên (760, 846… khác
// nhau mỗi lần) với "delayRender was called but not cleared after 28000ms".
//
// Nguyên nhân: có page mà request font không bao giờ hoàn tất, và setTimeout đặt
// trong page cũng bị Chrome throttle nên không có cách nào tự cứu từ bên trong page.
// Frame lỗi khác nhau mỗi lần chạy vì nó phụ thuộc wall-clock, không phụ thuộc nội dung.
//
// Nhúng data URI xoá cả lớp lỗi này: không request mạng, không promise, không
// delayRender. 548KB font → ~730KB base64 trong bundle. Với việc render local vài
// chục clip/tháng thì đó là cái giá rẻ để đổi lấy render tất định.
//
// File sinh ra bị gitignore. npm tự chạy script này trước studio/render/smoke.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const FONTS = join(HERE, "public", "fonts");

const WEIGHTS = [
  { weight: 400, file: "BeVietnamPro-Regular.ttf" },
  { weight: 500, file: "BeVietnamPro-Medium.ttf" },
  { weight: 700, file: "BeVietnamPro-Bold.ttf" },
  { weight: 800, file: "BeVietnamPro-ExtraBold.ttf" },
];

const khoi = WEIGHTS.map(({ weight, file }) => {
  const b64 = readFileSync(join(FONTS, file)).toString("base64");
  return (
    `@font-face{font-family:'Be Vietnam Pro';font-style:normal;font-weight:${weight};` +
    `font-display:block;src:url(data:font/ttf;base64,${b64}) format('truetype')}`
  );
}).join("\n");

const ra = `// TỰ SINH bởi tao-font-inline.mjs — đừng sửa tay, đừng commit.
// Chạy lại: npm run fonts
export const FONT_CSS = ${JSON.stringify(khoi)};
`;

const dich = join(HERE, "src", "fonts-inline.ts");
writeFileSync(dich, ra, "utf8");
console.log(`✓ src/fonts-inline.ts  (${WEIGHTS.length} weight, ${Math.round(ra.length / 1024)}KB)`);
