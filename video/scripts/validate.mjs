// Kiểm script.json theo hợp đồng ở schema.md.
//
//   node validate.mjs              # kiểm mọi file trong thư mục này
//   node validate.mjs <đường-dẫn>  # kiểm một file
//
// Node thuần, không phụ thuộc Remotion — chạy được trước khi cài xong workspace.
import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

const ARCHETYPES = [
  "dau-hieu",
  "ai-can-tam-soat",
  "hieu-lam",
  "do-so-hon-ban-nghi",
  "ban-lam-duoc-gi",
];
const ROLES = ["hook", "body", "canh-bao-nguoc", "cta"];
const PROVIDERS = ["fpt", "zalo", "edge-tts", "bac-si"];

/** Nghỉ dài hơn mức này là dấu hiệu gõ sai đơn vị (giây thay vì mili-giây). */
const NGHI_TOI_DA_MS = 1500;

const WORD_MIN = 75;
const WORD_MAX = 95;

function demTu(sentences) {
  return sentences.reduce((n, s) => n + String(s.text ?? "").trim().split(/\s+/).filter(Boolean).length, 0);
}

function kiem(path) {
  const loi = [];
  const canhBao = [];
  let script;

  try {
    script = JSON.parse(readFileSync(path, "utf8"));
  } catch (err) {
    return { loi: [`JSON hỏng: ${err.message}`], canhBao: [] };
  }

  // --- trường bắt buộc ---
  for (const f of ["id", "source", "archetype", "title", "voice", "sentences", "shots"]) {
    if (script[f] === undefined) loi.push(`thiếu trường "${f}"`);
  }
  if (loi.length) return { loi, canhBao };

  if (script.id !== basename(path, ".json")) {
    loi.push(`id "${script.id}" không khớp tên file "${basename(path, ".json")}"`);
  }
  if (!ARCHETYPES.includes(script.archetype)) {
    loi.push(`archetype "${script.archetype}" không nằm trong ${ARCHETYPES.join(", ")}`);
  }
  if (!PROVIDERS.includes(script.voice?.provider)) {
    loi.push(`voice.provider "${script.voice?.provider}" không nằm trong ${PROVIDERS.join(", ")}`);
  }

  // --- hookCard (tuỳ chọn) ---
  if (script.hookCard !== undefined) {
    const hc = script.hookCard;
    if (!hc || typeof hc.text !== "string" || !hc.text.trim()) {
      loi.push("hookCard.text rỗng hoặc không phải chuỗi");
    } else {
      if (hc.text.length > 60) {
        loi.push(`hookCard.text dài ${hc.text.length} ký tự, quá 60 — thẻ sẽ tràn khung`);
      }
      // Cụm nhấn được khớp bằng chuỗi. Khớp sai thì thẻ vẫn hiện nhưng KHÔNG tô màu,
      // và không ai phát hiện — nên bắt ở đây.
      for (const cum of hc.nhan ?? []) {
        const t = hc.text.toUpperCase();
        const c = String(cum).toUpperCase();
        const dem = t.split(c).length - 1;
        if (dem === 0) loi.push(`hookCard.nhan "${cum}" không có trong text`);
        else if (dem > 1) loi.push(`hookCard.nhan "${cum}" xuất hiện ${dem} lần — phải đúng 1 lần`);
      }
    }
  }

  // --- sentences ---
  const ss = script.sentences;
  if (!Array.isArray(ss) || ss.length === 0) {
    loi.push("sentences rỗng");
    return { loi, canhBao };
  }

  ss.forEach((s, i) => {
    const mong = `s${i + 1}`;
    if (s.id !== mong) loi.push(`sentences[${i}].id là "${s.id}", phải là "${mong}" (liên tục từ s1)`);
    if (!ROLES.includes(s.role)) loi.push(`${s.id}: role "${s.role}" không nằm trong ${ROLES.join(", ")}`);
    if (!String(s.text ?? "").trim()) loi.push(`${s.id}: text rỗng`);

    if (s.pauseAfterMs !== undefined) {
      if (typeof s.pauseAfterMs !== "number" || s.pauseAfterMs < 0) {
        loi.push(`${s.id}: pauseAfterMs phải là số không âm, đang là ${s.pauseAfterMs}`);
      } else if (s.pauseAfterMs > NGHI_TOI_DA_MS) {
        loi.push(
          `${s.id}: pauseAfterMs = ${s.pauseAfterMs}ms, quá ${NGHI_TOI_DA_MS}ms — ` +
            `có phải bạn gõ giây thay vì mili-giây?`
        );
      }
    }
  });

  // --- ngân sách lời ---
  const tu = demTu(ss);
  if (tu < WORD_MIN || tu > WORD_MAX) {
    loi.push(`${tu} token, ngoài ngân sách ${WORD_MIN}-${WORD_MAX} (≈${(tu / 3.33).toFixed(1)}s đọc)`);
  }

  // --- YMYL kiểm được bằng máy ---
  if (ss[ss.length - 1].role !== "cta") {
    loi.push(`câu cuối (${ss[ss.length - 1].id}) phải có role "cta" — clip không được kết bằng khẳng định kết quả`);
  }
  if (script.archetype === "dau-hieu" && !ss.some((s) => s.role === "canh-bao-nguoc")) {
    loi.push('archetype "dau-hieu" phải có ít nhất một câu role "canh-bao-nguoc"');
  }

  // --- shots phủ hết, không chồng, không hở ---
  const idx = new Map(ss.map((s, i) => [s.id, i]));
  let mongDoi = 0;
  script.shots.forEach((shot, i) => {
    const a = idx.get(shot.from);
    const b = idx.get(shot.to);
    if (a === undefined) return loi.push(`shots[${i}].from "${shot.from}" không có trong sentences`);
    if (b === undefined) return loi.push(`shots[${i}].to "${shot.to}" không có trong sentences`);
    if (b < a) return loi.push(`shots[${i}]: "${shot.to}" đứng trước "${shot.from}"`);
    if (!shot.component) loi.push(`shots[${i}] thiếu component`);
    if (a > mongDoi) loi.push(`hở: câu ${ss[mongDoi].id}..${ss[a - 1].id} không thuộc shot nào`);
    if (a < mongDoi) loi.push(`chồng lấn tại shots[${i}] ("${shot.from}")`);
    mongDoi = b + 1;
  });
  if (mongDoi < ss.length) {
    loi.push(`hở ở cuối: câu ${ss[mongDoi].id}..${ss[ss.length - 1].id} không thuộc shot nào`);
  }

  return { loi, canhBao, tu, component: [...new Set(script.shots.map((s) => s.component))] };
}

const dsFile = process.argv[2]
  ? [process.argv[2]]
  : readdirSync(HERE).filter((f) => f.endsWith(".json")).map((f) => join(HERE, f));

if (dsFile.length === 0) {
  console.error("Không tìm thấy file script.json nào.");
  process.exit(1);
}

let hong = 0;
const moiComponent = new Set();

for (const f of dsFile) {
  const { loi, tu, component } = kiem(f);
  const ten = basename(f);
  if (loi.length) {
    hong++;
    console.error(`✗ ${ten}`);
    loi.forEach((l) => console.error(`    ${l}`));
  } else {
    console.log(`✓ ${ten}  ${tu} token  ≈${(tu / 3.33).toFixed(1)}s  [${component.join(", ")}]`);
    component.forEach((c) => moiComponent.add(c));
  }
}

if (!hong) {
  console.log(`\nComponent cần dựng ở phase 4 (${moiComponent.size}): ${[...moiComponent].sort().join(", ")}`);
}

process.exit(hong ? 1 : 0);
