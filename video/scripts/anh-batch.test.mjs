import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {
  buildPrompt,
  buildRequestLine,
  checkBudget,
  costUsd,
  EDITS_ENDPOINT,
  estimateOutputTokens,
  estimateRequest,
  familyOf,
  GENERATIONS_ENDPOINT,
  parseResultLine,
  selectPending,
  tokensOfResult,
  validateConfig,
} from './anh-batch.mjs';
import {appendLedger, ledgerTotals, readLedger} from './anh-chi-phi.mjs';

const pricing = JSON.parse(fs.readFileSync(new URL('../gia-anh.json', import.meta.url), 'utf8'));
const config = {style: 'Dark wine background, medical realism, no text.', size: '1024x1536', quality: 'medium', items: []};

test('chọn ảnh còn thiếu: bỏ ảnh đã có, ảnh có from chờ ảnh gốc', () => {
  const items = [{file: 'a.png'}, {file: 'b.png'}, {file: 'c.png', from: 'a.png'}, {file: 'd.png', from: 'b.png'}];
  const have = new Set(['a.png']);
  const {ready, waiting} = selectPending(items, (f) => have.has(f));
  assert.deepEqual(ready.map((i) => i.file), ['b.png', 'c.png']);
  assert.deepEqual(waiting.map((i) => i.file), ['d.png']);
});

test('xoá một ảnh thì chỉ ảnh đó được chọn lại', () => {
  const items = [{file: 'a.png'}, {file: 'b.png'}];
  assert.deepEqual(selectPending(items, (f) => f === 'a.png').ready.map((i) => i.file), ['b.png']);
});

test('dòng yêu cầu: ảnh thường đi /generations, ảnh có from đi /edits kèm file_id', () => {
  const plain = buildRequestLine(config, {file: 'a.png', prompt: 'Bao tay phai'}, new Map());
  assert.equal(plain.url, GENERATIONS_ENDPOINT);
  assert.equal(plain.custom_id, 'a.png');
  assert.equal(plain.method, 'POST');
  assert.equal(plain.body.images, undefined);
  assert.equal(plain.body.n, 1);
  assert.equal(plain.body.output_format, 'png');
  assert.equal(plain.body.size, '1024x1536');
  assert.equal(plain.body.model, 'gpt-image-2.6-sunburst');
  assert.ok(plain.body.prompt.startsWith(config.style));
  const edit = buildRequestLine(config, {file: 'b.png', prompt: 'Them cuc mau dong', from: 'a.png'}, new Map([['a.png', 'file-123']]));
  assert.equal(edit.url, EDITS_ENDPOINT);
  assert.deepEqual(edit.body.images, [{file_id: 'file-123'}]);
  assert.match(edit.body.prompt, /picture to edit/);
  assert.throws(() => buildRequestLine(config, {file: 'b.png', prompt: 'x', from: 'a.png'}, new Map()), /a\.png/);
});

test('style đứng đầu prompt, prompt của ảnh đứng cuối', () => {
  const p = buildPrompt(config, {file: 'a.png', prompt: '  Mach mau  '});
  assert.equal(p, `${config.style}\n\nMach mau`);
});

test('đọc dòng kết quả thành công: ảnh và token (có chia chữ/ảnh)', () => {
  const line = JSON.stringify({
    custom_id: 'a.png',
    response: {status_code: 200, body: {data: [{b64_json: 'QUJD'}], usage: {input_tokens: 500, input_tokens_details: {text_tokens: 300, image_tokens: 200}, output_tokens: 1132}}},
    error: null,
  });
  const r = parseResultLine(line);
  assert.equal(r.customId, 'a.png');
  assert.equal(r.image, 'QUJD');
  assert.equal(r.error, undefined);
  assert.deepEqual(tokensOfResult(r), {inputText: 300, inputImage: 200, output: 1132});
});

test('đọc dòng kết quả lỗi: không có ảnh, có lý do; không chia thì tính hết theo giá ảnh', () => {
  const failed = parseResultLine(JSON.stringify({custom_id: 'b.png', response: {status_code: 400, body: {error: {message: 'blocked by safety'}}}, error: null}));
  assert.equal(failed.image, undefined);
  assert.match(failed.error, /blocked by safety/);
  const noSplit = parseResultLine(JSON.stringify({custom_id: 'c.png', response: {status_code: 200, body: {data: [{b64_json: 'QQ=='}], usage: {input_tokens: 400, output_tokens: 10}}}, error: null}));
  assert.deepEqual(tokensOfResult(noSplit), {inputText: 0, inputImage: 400, output: 10});
  const noResponse = parseResultLine(JSON.stringify({custom_id: 'd.png', response: null, error: {message: 'expired'}}));
  assert.equal(noResponse.error, 'expired');
});

test('họ model: bỏ hậu tố sunburst/flare và ngày', () => {
  assert.equal(familyOf('gpt-image-2.6-sunburst'), 'gpt-image-2.6');
  assert.equal(familyOf('gpt-image-2.6-flare-2026-12-01'), 'gpt-image-2.6');
});

test('giá: batch bằng nửa giá trực tiếp, chữ vào tính giá chữ', () => {
  const t = {inputText: 1_000_000, inputImage: 1_000_000, output: 1_000_000};
  assert.equal(costUsd(pricing, 'gpt-image-2.6-sunburst', 'live', t), 5 + 8 + 30);
  assert.equal(costUsd(pricing, 'gpt-image-2.6-sunburst', 'batch', t), (5 + 8 + 30) / 2);
  assert.throws(() => costUsd(pricing, 'gpt-image-9', 'live', t), /gpt-image-9/);
});

test('ước tính token ra theo bảng; cỡ lạ lấy cỡ lớn nhất cùng chất lượng', () => {
  assert.equal(estimateOutputTokens(pricing, 'gpt-image-2.6-sunburst', 'medium', '1024x1536'), 1132);
  assert.equal(estimateOutputTokens(pricing, 'gpt-image-2.6-sunburst', 'medium', '1536x864'), 1449);
  assert.throws(() => estimateOutputTokens(pricing, 'gpt-image-2.6-sunburst', 'ultra', '1024x1536'), /ultra/);
});

test('ước tính chi phí lô: 12 ảnh medium dọc qua batch dưới 1 USD, live gấp đôi', () => {
  const items = Array.from({length: 12}, (_, i) => ({file: `a${i}.png`, prompt: 'Mach mau co hong cau'}));
  const batch = estimateRequest(config, items, pricing, 'batch');
  const liveCost = estimateRequest(config, items, pricing, 'live');
  assert.equal(batch.images, 12);
  assert.equal(batch.tokensOut, 12 * 1132);
  assert.ok(batch.usd > 0.1 && batch.usd < 1, String(batch.usd));
  assert.ok(Math.abs(liveCost.usd - batch.usd * 2) < 0.001);
  // Ảnh sửa từ ảnh gốc có thêm token vào dạng ảnh
  const edit = estimateRequest(config, [{file: 'b.png', prompt: 'x', from: 'a.png'}], pricing, 'batch');
  const plain = estimateRequest(config, [{file: 'b.png', prompt: 'x'}], pricing, 'batch');
  assert.ok(edit.tokensIn > plain.tokensIn);
});

test('chặn ngân sách: chi + chờ + ước tính vượt trần thì từ chối', () => {
  assert.equal(checkBudget({spent: 0.5, estimate: 0.4, cap: 2}).ok, true);
  assert.equal(checkBudget({spent: 1.7, estimate: 0.4, cap: 2}).ok, false);
  assert.equal(checkBudget({spent: 1.0, pending: 0.7, estimate: 0.31, cap: 2}).ok, false);
  assert.equal(checkBudget({spent: 1.0, pending: 0.7, estimate: 0.3, cap: 2}).ok, true);
  assert.equal(checkBudget({spent: 0, estimate: 2, cap: 2}).ok, true);
});

test('kiểm tra anh.json: bắt lỗi thường gặp', () => {
  const none = () => false;
  assert.deepEqual(validateConfig({style: 's', items: [{file: 'a.png', prompt: 'x'}]}, none), []);
  const bad = validateConfig(
    {style: '', items: [{file: 'a.png', prompt: ''}, {file: 'a.png', prompt: 'x'}, {file: 'b.jpg', prompt: 'x'}, {file: 'c.png', prompt: 'x', from: 'zzz.png'}, {file: 'd.png', prompt: 'x', from: 'd.png'}]},
    none,
  );
  assert.equal(bad.length, 6);
  assert.deepEqual(validateConfig({style: 's', items: [{file: 'c.png', prompt: 'x', from: 'old.png'}]}, (f) => f === 'old.png'), []);
});

test('sổ chi phí: ghi nối, đọc lại, cộng tổng, từ chối dòng sai', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'anh-so-'));
  try {
    assert.deepEqual(readLedger(dir), []);
    const e1 = {at: '2026-12-23T10:00:00Z', step: 'anh', detail: 'batch: 3 ảnh', mode: 'batch', images: 3, tokensIn: 1000, tokensOut: 3400, usd: 0.0555};
    const e2 = {...e1, detail: 'live: 1 ảnh', mode: 'live', images: 1, tokensIn: 300, tokensOut: 1132, usd: 0.0379};
    appendLedger(dir, e1);
    appendLedger(dir, e2);
    const entries = readLedger(dir);
    assert.equal(entries.length, 2);
    assert.deepEqual(ledgerTotals(entries), {images: 4, tokensIn: 1300, tokensOut: 4532, usd: 0.0934});
    assert.throws(() => appendLedger(dir, {...e1, mode: 'x'}), /mode/);
    assert.equal(readLedger(dir).length, 2);
  } finally {
    fs.rmSync(dir, {recursive: true, force: true});
  }
});
