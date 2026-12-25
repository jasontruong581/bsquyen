/* Phần thuần logic của pipeline ảnh AI (không gọi mạng, không đọc đĩa): chọn ảnh còn thiếu, dựng dòng yêu cầu batch,
   đọc dòng kết quả, ước tính chi phí và chặn ngân sách. tao-anh.mjs lo phần gọi API và ghi file. */

export const DEFAULT_MODEL = 'gpt-image-2.6-sunburst';
export const DEFAULT_SIZE = '1024x1536'; // dọc; video ngang dùng 1536x1024
export const DEFAULT_QUALITY = 'medium';
export const DEFAULT_CAP_USD = 2;
export const GENERATIONS_ENDPOINT = '/v1/images/generations';
export const EDITS_ENDPOINT = '/v1/images/edits';

/** Câu dặn thêm khi sửa từ một ảnh có sẵn (`from`): giữ bố cục, chỉ đổi phần được mô tả */
export const EDIT_SENTENCE = 'The attached image is the picture to edit: keep its composition, framing and style unchanged, and change only what is described below.';

/** Mỗi dòng batch chỉ được dùng một endpoint: ảnh có `from` đi /edits (kèm ảnh gốc), ảnh còn lại đi /generations */
export const endpointOf = (item) => (item.from ? EDITS_ENDPOINT : GENERATIONS_ENDPOINT);

/** Trả về danh sách lỗi của anh.json (rỗng = hợp lệ). `exists(file)` cho biết ảnh đã có trong thư mục ảnh của video chưa. */
export const validateConfig = (config, exists) => {
  const problems = [];
  if (!config || typeof config !== 'object') return ['anh.json phải là một đối tượng JSON'];
  if (typeof config.style !== 'string' || !config.style.trim()) problems.push('thiếu "style" (chuỗi tông chung dán trước mọi prompt)');
  if (!Array.isArray(config.items) || config.items.length === 0) return [...problems, '"items" phải là danh sách có ít nhất một ảnh'];
  const files = config.items.map((item) => item?.file);
  const seen = new Set();
  for (const item of config.items) {
    const file = item?.file;
    if (typeof file !== 'string' || !/^[\w.-]+\.png$/.test(file)) {
      problems.push(`${file ?? '(không có file)'}: "file" phải là tên .png đơn giản (chữ, số, gạch)`);
      continue;
    }
    if (typeof item.prompt !== 'string' || !item.prompt.trim()) problems.push(`${file}: "prompt" trống`);
    if (seen.has(file)) problems.push(`${file}: bị liệt kê hai lần`);
    seen.add(file);
    if (item.from !== undefined) {
      if (item.from === file) problems.push(`${file}: "from" trỏ vào chính nó`);
      else if (!files.includes(item.from) && !exists(item.from)) problems.push(`${file}: "from" ${item.from} không phải mục nào trong items và chưa có file`);
    }
  }
  return problems;
};

/** Ảnh cần vẽ: file chưa có và ảnh gốc (nếu có) đã có. Ảnh còn chờ ảnh gốc chưa vẽ nằm ở `waiting` (vòng sau). */
export const selectPending = (items, exists) => {
  const missing = items.filter((item) => !exists(item.file));
  const ready = missing.filter((item) => !item.from || exists(item.from));
  return {ready, waiting: missing.filter((item) => !ready.includes(item))};
};

/** Chữ gửi cho một ảnh: style chung đứng đầu để mọi yêu cầu cùng tiền tố */
export const buildPrompt = (config, item) => {
  const edit = item.from ? `\n\n${EDIT_SENTENCE}` : '';
  return `${config.style.trim()}${edit}\n\n${item.prompt.trim()}`;
};

/** Một dòng của file đầu vào batch. `fileIds` ánh xạ tên ảnh gốc → id file đã tải lên. */
export const buildRequestLine = (config, item, fileIds) => {
  const body = {
    model: config.model ?? DEFAULT_MODEL,
    prompt: buildPrompt(config, item),
    size: config.size ?? DEFAULT_SIZE,
    quality: config.quality ?? DEFAULT_QUALITY,
    output_format: 'png',
    n: 1,
  };
  if (item.from) {
    const id = fileIds.get(item.from);
    if (!id) throw new Error(`${item.file}: chưa có id file tải lên cho ảnh gốc ${item.from}`);
    body.images = [{file_id: id}];
  }
  return {custom_id: item.file, method: 'POST', url: endpointOf(item), body};
};

/** Đọc một dòng của file kết quả (hoặc file lỗi) của batch. Cũng dùng cho trả lời của gọi trực tiếp (bọc cùng dạng). */
export const parseResultLine = (line) => {
  const parsed = JSON.parse(line);
  const body = parsed.response?.body;
  const image = body?.data?.[0]?.b64_json;
  const failed = parsed.response?.status_code !== 200 || !image;
  const reason = parsed.error?.message ?? body?.error?.message ?? (parsed.response ? `status ${parsed.response.status_code}, không có ảnh trả về` : 'không có phản hồi');
  const usage = body?.usage;
  const details = usage?.input_tokens_details;
  return {
    customId: parsed.custom_id,
    image: failed ? undefined : image,
    error: failed ? reason : undefined,
    inputTokens: usage?.input_tokens ?? 0,
    // Chia chữ/ảnh chỉ khi API trả chi tiết; không có thì tính hết theo giá token ảnh (cao hơn, nên an toàn)
    inputTextTokens: details?.text_tokens,
    inputImageTokens: details?.image_tokens,
    outputTokens: usage?.output_tokens ?? 0,
  };
};

/* ---------- giá và chi phí ---------- */

/** "gpt-image-2.6-sunburst" và bản có ngày ("...-2026-12-01") dùng chung một dòng giá: "gpt-image-2.6" */
export const familyOf = (model) => model.replace(/-\d{4}-\d{2}-\d{2}$/, '').replace(/-(sunburst|flare)$/, '');

const round4 = (x) => Math.round(x * 10000) / 10000;

/** Đô la cho một lượt dùng token. `tokens` = {inputText, inputImage, output}; batch tính nửa giá. */
export const costUsd = (pricing, model, mode, tokens) => {
  const rate = pricing.models?.[familyOf(model)];
  if (!rate) throw new Error(`gia-anh.json chưa có giá cho model "${model}" (dòng "${familyOf(model)}")`);
  const textRate = rate.inputTextPerMillion ?? rate.inputPerMillion;
  const usd = ((tokens.inputText ?? 0) * textRate + (tokens.inputImage ?? 0) * rate.inputPerMillion + (tokens.output ?? 0) * rate.outputPerMillion) / 1e6;
  return round4(usd * (mode === 'batch' ? (pricing.batchFactor ?? 0.5) : 1));
};

/** Số token vào/ra của một kết quả thật, theo cách `costUsd` cần */
export const tokensOfResult = (result) => {
  const hasSplit = result.inputTextTokens !== undefined || result.inputImageTokens !== undefined;
  return {
    inputText: hasSplit ? (result.inputTextTokens ?? 0) : 0,
    inputImage: hasSplit ? (result.inputImageTokens ?? 0) : result.inputTokens,
    output: result.outputTokens,
  };
};

/** Số token ra ước tính cho một ảnh, tra bảng trong gia-anh.json. Cỡ không có trong bảng thì lấy cỡ lớn nhất cùng chất lượng (ước cao, an toàn). */
export const estimateOutputTokens = (pricing, model, quality, size) => {
  const table = pricing.models?.[familyOf(model)]?.outputTokens?.[quality];
  if (!table) throw new Error(`gia-anh.json chưa có bảng token ra cho model "${model}", chất lượng "${quality}"`);
  return table[size] ?? Math.max(...Object.values(table));
};

/** Ước tính cho một nhóm ảnh sắp vẽ: số ảnh, token vào/ra và đô la */
export const estimateRequest = (config, items, pricing, mode) => {
  const model = config.model ?? DEFAULT_MODEL;
  const quality = config.quality ?? DEFAULT_QUALITY;
  const size = config.size ?? DEFAULT_SIZE;
  const perOut = estimateOutputTokens(pricing, model, quality, size);
  const editImage = pricing.editInputImageTokens ?? 1600;
  const charsPerToken = pricing.charsPerTextToken ?? 3;
  const tokens = {inputText: 0, inputImage: 0, output: perOut * items.length};
  for (const item of items) {
    tokens.inputText += Math.ceil(buildPrompt(config, item).length / charsPerToken);
    if (item.from) tokens.inputImage += editImage;
  }
  return {images: items.length, tokensIn: tokens.inputText + tokens.inputImage, tokensOut: tokens.output, usd: costUsd(pricing, model, mode, tokens)};
};

/** Chặn ngân sách: đã chi + đang chờ + ước tính lần này không được vượt trần */
export const checkBudget = ({spent, pending = 0, estimate, cap}) => {
  const total = round4(spent + pending + estimate);
  return {ok: total <= cap + 1e-9, total, cap, spent: round4(spent), pending: round4(pending), estimate: round4(estimate)};
};

export const budgetMessage = (b) =>
  `Ngân sách: đã chi ${b.spent.toFixed(4)} USD` +
  (b.pending ? ` + batch đang chờ ước ${b.pending.toFixed(4)}` : '') +
  ` + lần này ước ${b.estimate.toFixed(4)} = ${b.total.toFixed(4)} USD, trần ${b.cap.toFixed(2)} USD.`;
