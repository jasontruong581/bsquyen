// Render MP4 cho một clip hoặc tất cả.
//
//   node render.mjs                        # tất cả
//   node render.mjs tam-soat-ung-thu-gan-01
//
// Gọi CLI của Remotion thay vì dùng @remotion/renderer trực tiếp: ít code hơn, và
// thời lượng đã do calculateMetadata trong Clip.tsx lo nên ở đây không cần tính gì.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPTS = join(HERE, "scripts");

const dsClip = process.argv[2]
  ? [process.argv[2]]
  : readdirSync(SCRIPTS)
      .filter((f) => f.endsWith(".json"))
      .map((f) => basename(f, ".json"))
      .sort();

// Kiểm trước cho cả loạt: hỏng ở clip cuối sau khi chờ 3 lần render là phí thời gian.
const thieu = dsClip.filter((id) => !existsSync(join(HERE, "public", "audio", id, "timing.json")));
if (thieu.length) {
  console.error(`Chưa có timing.json cho: ${thieu.join(", ")}`);
  console.error(`Sinh giọng trước:  npm run audio`);
  process.exit(1);
}

let hong = 0;
for (const id of dsClip) {
  console.log(`\n→ ${id}`);
  // shell: true là bắt buộc trên Windows — npx là file .cmd, CreateProcess không
  // chạy trực tiếp được. Không có nó thì spawn im lặng thất bại: không output, không
  // lỗi, chỉ có exit code khác 0. Đã mất một lượt debug vì chuyện này.
  const r = spawnSync(
    "npx",
    ["remotion", "render", `Clip-${id}`, join("out", `${id}.mp4`)],
    { cwd: HERE, stdio: "inherit", shell: true }
  );
  if (r.error) {
    console.error(`  không chạy được npx: ${r.error.message}`);
    hong++;
  } else if (r.status !== 0) {
    hong++;
  }
}

if (hong) {
  console.error(`\n${hong}/${dsClip.length} clip render thất bại`);
  process.exit(1);
}
console.log(`\n✓ ${dsClip.length} clip xong. Tạo trang xem lại:  npm run review`);
