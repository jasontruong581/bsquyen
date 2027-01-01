/* Vẽ ảnh AI cho một video bằng OpenAI (Batch API rẻ nửa giá, hoặc gọi trực tiếp để thử nhanh).
   Chạy trong video/:
     node --env-file=../.env scripts/tao-anh.mjs V035           một bước kế tiếp: chưa có batch thì gửi batch cho ảnh còn thiếu,
                                                                  đang có batch thì in tiến độ hoặc lưu ảnh khi batch xong
     ... --dry-run                                              in yêu cầu đầu tiên + chi phí ước tính, không gọi mạng
     ... --live --limit 2                                       vẽ 2 ảnh ngay bằng gọi trực tiếp (giá đủ), để thử ảnh rủi ro
     ... --poll-only                                            chỉ xem/lưu batch đang chờ, không gửi mới
     ... --limit N                                              chỉ lấy N ảnh còn thiếu đầu tiên
     ... --dir <thư mục>                                        dùng thư mục có anh.json thay vì tìm theo id (để thử)
   Cũng chạy được bằng `npm run anh -- V035` (tự nạp ../.env nếu có).
   Đọc   <thư mục video>/anh.json, video/gia-anh.json, OPENAI_API_KEY (biến môi trường, không bao giờ in ra)
   Ghi   video/public/<slug>/anh/<file>.png, <thư mục video>/anh-batch.json (batch đang chờ), <thư mục video>/chi-phi.json */
import {createInterface} from 'node:readline';
import {Readable} from 'node:stream';
import fs from 'node:fs';
import path from 'node:path';
import {findVideo, VIDEO_ROOT} from './tim-video.mjs';
import {
  budgetMessage,
  buildRequestLine,
  checkBudget,
  costUsd,
  DEFAULT_CAP_USD,
  DEFAULT_MODEL,
  endpointOf,
  estimateRequest,
  parseResultLine,
  selectPending,
  tokensOfResult,
  validateConfig,
} from './anh-batch.mjs';
import {appendLedger, ledgerTotals, readLedger} from './anh-chi-phi.mjs';

const API_BASE = 'https://api.openai.com/v1';
const FINISHED = new Set(['completed', 'failed', 'expired', 'cancelled']);

const fail = (message) => {
  console.error(`Lỗi: ${message}`);
  process.exit(1);
};
/** Xoá mọi chuỗi giống khoá API khỏi thông báo trước khi in */
const redact = (text) => String(text).replace(/sk-[\w-]{6,}/g, 'sk-***');

const args = process.argv.slice(2);
const flagValue = (flag) => {
  const at = args.indexOf(flag);
  return at === -1 ? undefined : args[at + 1];
};
const dryRun = args.includes('--dry-run');
const live = args.includes('--live');
const pollOnly = args.includes('--poll-only');
const limitText = flagValue('--limit');
const limit = limitText === undefined ? undefined : Number(limitText);
if (limit !== undefined && !(Number.isInteger(limit) && limit > 0)) fail('--limit cần một số nguyên lớn hơn 0.');
const dirArg = flagValue('--dir');
const idArg = args[0] && !args[0].startsWith('--') ? args[0] : undefined;
if (!idArg && !dirArg) fail('Thiếu id hoặc slug video. Ví dụ: node --env-file=../.env scripts/tao-anh.mjs V035 [--dry-run | --live --limit 2 | --poll-only]');

const target = dirArg ? {dir: path.resolve(dirArg), slug: path.basename(path.resolve(dirArg))} : findVideo(idArg);
const outDir = path.join(VIDEO_ROOT, 'public', target.slug, 'anh');
const configPath = path.join(target.dir, 'anh.json');
const statePath = path.join(target.dir, 'anh-batch.json');
const exists = (file) => fs.existsSync(path.join(outDir, file));

const readJson = (file, what) => {
  if (!fs.existsSync(file)) fail(`Không thấy ${what}: ${file}`);
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')); // Windows hay thêm BOM khi lưu UTF-8
  } catch (error) {
    return fail(`${what} không phải JSON hợp lệ: ${error.message}`);
  }
};

const apiKey = dryRun ? '' : process.env.OPENAI_API_KEY || fail('Chưa có OPENAI_API_KEY. Chạy bằng: node --env-file=../.env scripts/tao-anh.mjs <id> (file .env ở gốc repo).');

const api = async (route, init) => {
  const response = await fetch(`${API_BASE}${route}`, {...init, headers: {authorization: `Bearer ${apiKey}`, ...init?.headers}});
  if (!response.ok) fail(`OpenAI ${route} trả ${response.status}: ${redact((await response.text()).slice(0, 500))}`);
  return response;
};

const upload = async (name, content, purpose) => {
  const form = new FormData();
  form.append('purpose', purpose);
  form.append('file', new Blob([content]), name);
  return (await (await api('/files', {method: 'POST', body: form})).json()).id;
};

const readState = () => (fs.existsSync(statePath) ? readJson(statePath, 'anh-batch.json') : {batches: []});
const writeState = (state) => {
  if (state.batches.length === 0) fs.rmSync(statePath, {force: true});
  else fs.writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`);
};

const saveImage = (file, b64) => {
  fs.mkdirSync(outDir, {recursive: true});
  fs.writeFileSync(path.join(outDir, file), Buffer.from(b64, 'base64'));
};

/** Ghi một dòng vào sổ chi phí từ số token thật. Ảnh đã lưu rồi nên lỗi sổ chỉ cảnh báo. */
const record = (mode, model, images, sum) => {
  if (images === 0 && sum.inputText + sum.inputImage + sum.output === 0) return;
  try {
    const usd = costUsd(pricing, model, mode, sum);
    appendLedger(target.dir, {
      at: new Date().toISOString(),
      step: 'anh',
      detail: `${mode}: ${images} ảnh, ${model}`,
      mode,
      images,
      tokensIn: sum.inputText + sum.inputImage,
      tokensOut: sum.output,
      usd,
    });
    console.log(`Đã ghi chi-phi.json: ${images} ảnh, vào ${sum.inputText + sum.inputImage} / ra ${sum.output} token, ${usd.toFixed(4)} USD (so với giá ước tính để chỉnh bảng trong gia-anh.json).`);
  } catch (error) {
    console.warn(`Cảnh báo: chưa cập nhật được sổ chi phí: ${error.message}`);
  }
};

const addTokens = (sum, t) => ({inputText: sum.inputText + t.inputText, inputImage: sum.inputImage + t.inputImage, output: sum.output + t.output});
const zero = () => ({inputText: 0, inputImage: 0, output: 0});

const config = readJson(configPath, 'anh.json');
const pricing = readJson(path.join(VIDEO_ROOT, 'gia-anh.json'), 'gia-anh.json');
const model = config.model ?? DEFAULT_MODEL;
const cap = pricing.capUsd ?? DEFAULT_CAP_USD;

/** Chọn ảnh vẽ lượt này (đã trừ ảnh đang nằm trong batch chờ) và kiểm tra ngân sách */
const plan = (mode, state) => {
  const problems = validateConfig(config, exists);
  if (problems.length) fail(`anh.json không hợp lệ:\n  ${problems.join('\n  ')}`);
  const inFlight = new Set(state.batches.flatMap((b) => b.files));
  const {ready, waiting} = selectPending(config.items, (file) => exists(file) || inFlight.has(file));
  // Ảnh gốc đang chờ trong batch cũng chưa dùng được: selectPending coi nó "đã có", nên lọc lại theo file thật
  const usable = ready.filter((item) => !item.from || exists(item.from));
  const items = limit ? usable.slice(0, limit) : usable;
  const blocked = [...waiting, ...ready.filter((item) => !usable.includes(item))];
  if (blocked.length) console.log(`Chờ ảnh gốc, chạy lại sau khi lưu lượt này: ${blocked.map((i) => i.file).join(', ')}`);
  if (items.length === 0) return {items, estimate: undefined, budget: undefined};
  const estimate = estimateRequest(config, items, pricing, mode);
  const spent = ledgerTotals(readLedger(target.dir)).usd;
  const pending = state.batches.reduce((sum, b) => sum + (b.estimateUsd ?? 0), 0);
  return {items, estimate, budget: checkBudget({spent, pending, estimate: estimate.usd, cap})};
};

const submit = async (state) => {
  const mode = live ? 'live' : 'batch';
  const {items, estimate, budget} = plan(mode, state);
  if (items.length === 0) return console.log('Mọi ảnh đã có (hoặc đang chờ trong batch). Không có gì để vẽ.');
  console.log(`${items.length} ảnh (${mode}, ${model}, ${config.size ?? '1024x1536'}, ${config.quality ?? 'medium'}): ước ${estimate.tokensIn} token vào, ${estimate.tokensOut} token ra, ${estimate.usd.toFixed(4)} USD.`);
  console.log(budgetMessage(budget));
  if (!budget.ok) fail('Vượt ngân sách nên dừng. Giảm số ảnh/chất lượng, hoặc nâng "capUsd" trong gia-anh.json nếu chủ kênh đồng ý.');

  const groups = new Map();
  for (const item of items) groups.set(endpointOf(item), [...(groups.get(endpointOf(item)) ?? []), item]);

  if (dryRun) {
    const fileIds = new Map(items.filter((i) => i.from).map((i) => [i.from, `file-dry-run-${i.from}`]));
    for (const [endpoint, group] of groups) {
      console.log(`\nSẽ gửi ${group.length} yêu cầu tới ${endpoint}. Yêu cầu đầu tiên:`);
      console.log(JSON.stringify(buildRequestLine(config, group[0], fileIds), null, 2));
    }
    return console.log('\n(--dry-run: không gọi mạng, không tốn tiền.)');
  }

  if (live) {
    let sum = zero();
    let drawn = 0;
    for (const item of items) {
      const line = buildRequestLine(config, item, new Map(item.from ? [[item.from, 'inline']] : []));
      if (item.from) {
        const data = fs.readFileSync(path.join(outDir, item.from)).toString('base64');
        line.body.images = [{image_url: `data:image/png;base64,${data}`}];
      }
      const response = await api(line.url.replace('/v1', ''), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(line.body)});
      const result = parseResultLine(JSON.stringify({custom_id: item.file, response: {status_code: 200, body: await response.json()}, error: null}));
      sum = addTokens(sum, tokensOfResult(result));
      if (!result.image) {
        console.warn(`Chưa vẽ được ${item.file}: ${redact(result.error ?? 'không có ảnh trả về')}`);
        continue;
      }
      saveImage(item.file, result.image);
      drawn++;
      console.log(`Đã lưu ${item.file}`);
    }
    return record('live', model, drawn, sum);
  }

  const created = [];
  for (const [endpoint, group] of groups) {
    const fileIds = new Map();
    for (const item of group) {
      if (item.from && !fileIds.has(item.from)) fileIds.set(item.from, await upload(item.from, fs.readFileSync(path.join(outDir, item.from)), 'vision'));
    }
    const lines = group.map((item) => JSON.stringify(buildRequestLine(config, item, fileIds))).join('\n');
    const inputId = await upload('requests.jsonl', Buffer.from(lines), 'batch');
    const batch = await (
      await api('/batches', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({input_file_id: inputId, endpoint, completion_window: '24h'})})
    ).json();
    const share = estimateRequest(config, group, pricing, 'batch');
    created.push({batchId: batch.id, endpoint, model, files: group.map((i) => i.file), estimateUsd: share.usd, createdAt: new Date().toISOString()});
    // Ghi trạng thái ngay sau mỗi batch để lỗi ở nhóm sau không làm mất batch đã gửi
    writeState({batches: [...state.batches, ...created]});
    console.log(`Đã gửi ${group.length} ảnh (${endpoint}) thành batch ${batch.id}.`);
  }
  console.log('Chạy lại cùng lệnh sau vài phút để xem tiến độ (tối đa 24 giờ).');
};

const readResults = async (fileId) => {
  // Đọc từng dòng: lô nhiều ảnh cho tệp kết quả dài hơn giới hạn một chuỗi của Node (khoảng 512 MB)
  const response = await api(`/files/${fileId}/content`);
  const results = [];
  for await (const line of createInterface({input: Readable.fromWeb(response.body), crlfDelay: Infinity})) if (line.trim()) results.push(parseResultLine(line));
  return results;
};

const collect = async (entry, batch) => {
  const results = [...(batch.output_file_id ? await readResults(batch.output_file_id) : []), ...(batch.error_file_id ? await readResults(batch.error_file_id) : [])];
  let sum = zero();
  let saved = 0;
  const failures = [];
  for (const r of results) {
    sum = addTokens(sum, tokensOfResult(r));
    // Chỉ ghi file mà batch này được yêu cầu, bất kể file kết quả chứa gì
    if (r.image && entry.files.includes(r.customId)) {
      saveImage(r.customId, r.image);
      saved++;
    } else failures.push(`${r.customId}: ${redact(r.error ?? 'kết quả không mong đợi')}`);
  }
  const answered = new Set(results.map((r) => r.customId));
  for (const file of entry.files) if (!answered.has(file)) failures.push(`${file}: không có kết quả trả về`);
  console.log(`Batch ${batch.id}: đã lưu ${saved}/${entry.files.length} ảnh vào ${path.relative(process.cwd(), outDir)}.`);
  if (failures.length) console.warn(`Chưa vẽ được (chạy lại để vẽ lại):\n  ${failures.join('\n  ')}`);
  record('batch', entry.model, saved, sum);
};

const poll = async (state) => {
  const remaining = [];
  for (const entry of state.batches) {
    const batch = await (await api(`/batches/${entry.batchId}`)).json();
    if (!FINISHED.has(batch.status)) {
      const c = batch.request_counts;
      console.log(`Batch ${batch.id}: ${batch.status}${c ? `, xong ${c.completed}/${c.total}, lỗi ${c.failed}` : ''}. Xem lại sau.`);
      remaining.push(entry);
      continue;
    }
    if (batch.status !== 'completed') console.warn(`Batch ${batch.id} kết thúc với trạng thái ${batch.status}. ${(batch.errors?.data ?? []).map((e) => e.message).join('; ')}`);
    await collect(entry, batch);
  }
  writeState({batches: remaining});
  if (remaining.length === 0) console.log('Hết batch đang chờ. Chạy lại để vẽ ảnh còn thiếu hoặc ảnh chờ ảnh gốc (nếu có).');
};

const main = async () => {
  const state = readState();
  const hasPending = state.batches.length > 0;
  if (pollOnly) return hasPending ? poll(state) : console.log('Không có batch nào đang chờ; --poll-only không gửi gì mới.');
  if (hasPending && !live && !dryRun) return poll(state);
  if (hasPending) console.log(`Đang có ${state.batches.length} batch chờ; các ảnh trong đó được bỏ qua.`);
  return submit(state);
};

try {
  await main();
} catch (error) {
  fail(redact(error.message));
}
