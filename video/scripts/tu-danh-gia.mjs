/* Tự đánh giá video đã dựng: đo TIẾNG (độ khớp lời so với script.json, giọng/nền, độ to, gai SFX, khoảng lặng) và HÌNH (nhịp đổi hình,
   chuyển động, độ trống, màu, mở đầu) rồi xuất ảnh để người duyệt xem bằng mắt. Chỉ ra số đo, không phán xét thẩm mỹ.
   Dùng: npm run danh-gia -- <video.mp4> [<thư mục video có script.json>] [--ra <thư mục kết quả>] [--khong-nghe] [--khong-hinh] [--giu-tam]
   Cần ffmpeg, và (cho phần tiếng) biến môi trường DANH_GIA_PYTHON trỏ tới python của venv có faster-whisper + demucs
   (cách cài: docs/video-tu-danh-gia.md). */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn, spawnSync} from 'node:child_process';
import {parseArgs} from 'node:util';
import {pathToFileURL} from 'node:url';
import {buildPhatAm} from './phat-am.mjs';
import {kiemTra, phanVi} from './kiem-khung-trong.mjs';

/* ---------- ngưỡng ---------- */
export const NGUONG = {
  coGiongDb: -40, // giây có giọng: RMS giọng tách cao hơn mức này (dBFS)
  giongNenThapDb: 10, // chênh giọng - nền dưới mức này coi là nhạc lấn giọng
  gaiDb: 4, // gai: độ to tức thời vượt mức giọng trung vị từ ngần này dB
  lang: 1.5, // khoảng lặng giữa video (giây)
  langDb: -45, // dưới mức này coi là lặng
  chamTran: 0.9999, // mẫu có |giá trị| ≥ mức này tính là chạm trần
  doiCanhManh: 0.25, // điểm scene tính là đổi cảnh
  doiCanhNhe: 0.08, // điểm scene tính là thay đổi đáng kể
  dungYen: 0.15, // chênh khung trung bình (thang 0-255) dưới mức này trong 1 giây coi là gần như đứng yên
  dai: 180, // video dài hơn (giây) lấy tối đa 80 khung mỗi lưới, ngắn thì 40
};

/* ---------- chuẩn hoá chữ và căn từ (thuần) ---------- */
const CH = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
/* Cách đọc khác nhau cùng một chữ: quy về một dạng để khỏi tính là lệch */
const DONG_NGHIA = {ngàn: 'nghìn', lẻ: 'linh', tư: 'bốn', mốt: 'một', lăm: 'năm', bẩy: 'bảy'};

const doc3 = (n, du) => {
  const tr = Math.floor(n / 100);
  const ch = Math.floor((n % 100) / 10);
  const dv = n % 10;
  const out = [];
  if (tr > 0 || du) out.push(CH[tr], 'trăm');
  if (ch > 1) {
    out.push(CH[ch], 'mươi');
    if (dv === 1) out.push('một');
    else if (dv === 5) out.push('lăm');
    else if (dv > 0) out.push(CH[dv]);
  } else if (ch === 1) {
    out.push('mười');
    if (dv === 5) out.push('lăm');
    else if (dv > 0) out.push(CH[dv]);
  } else if (dv > 0) {
    if (tr > 0 || du) out.push('linh');
    out.push(CH[dv]);
  }
  return out;
};

/** Đọc số nguyên 0..999 999 999 thành chữ tiếng Việt */
export const docSo = (n) => {
  if (n === 0) return 'không';
  const don = ['', 'nghìn', 'triệu'];
  const nhom = [];
  for (let x = n; x > 0; x = Math.floor(x / 1000)) nhom.push(x % 1000);
  const out = [];
  for (let i = nhom.length - 1; i >= 0; i--) {
    if (nhom[i] === 0) continue;
    out.push(...doc3(nhom[i], i < nhom.length - 1), don[i] ?? '');
  }
  return out.filter(Boolean).join(' ');
};

/** Chữ số trong văn bản → chữ ("14,1%" → "mười bốn phẩy một phần trăm") */
const soThanhChu = (s) =>
  s
    .replace(/\d{1,3}(?:\.\d{3})+/g, (m) => m.replaceAll('.', ''))
    .replace(/(\d+)[.,](\d+)/g, (_, a, b) => `${docSo(Number(a))} phẩy ${[...b].map((d) => CH[d]).join(' ')}`)
    .replace(/\d+/g, (m) => (m.length > 9 ? m : docSo(Number(m))))
    .replaceAll('%', ' phần trăm ');

/** Chuẩn hoá thành mảng chữ: chữ thường, số → chữ, bỏ dấu câu, giữ dấu tiếng Việt, gộp cách đọc đồng nghĩa */
export const chuanHoa = (text) =>
  soThanhChu(String(text ?? '').normalize('NFC').toLowerCase())
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => DONG_NGHIA[w] ?? w);

/** Lời đọc thật sự đưa cho TTS: text các cảnh, đã áp khối phat_am (chữ viết tắt → cách đọc), chuẩn hoá thành mảng chữ */
export const loiDoc = (script) => {
  const phatAm = script.phat_am ?? {};
  const cac = (script.scenes ?? script.canh ?? []).map((s) => buildPhatAm(s.text ?? '', phatAm).ttsText);
  return chuanHoa(cac.join(' '));
};

/** Căn hai dãy chữ bằng Levenshtein. Trả [{op: 'ok'|'sub'|'del'|'ins', r, h}] (r: chỉ số trong ref, h: trong hyp, -1 nếu không có) */
export const canhTu = (ref, hyp) => {
  const n = ref.length;
  const m = hyp.length;
  const w = m + 1;
  const d = new Int32Array((n + 1) * w);
  for (let i = 0; i <= n; i++) d[i * w] = i;
  for (let j = 0; j <= m; j++) d[j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const sub = d[(i - 1) * w + j - 1] + (ref[i - 1] === hyp[j - 1] ? 0 : 1);
      d[i * w + j] = Math.min(sub, d[(i - 1) * w + j] + 1, d[i * w + j - 1] + 1);
    }
  }
  const ops = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i * w + j] === d[(i - 1) * w + j - 1] + (ref[i - 1] === hyp[j - 1] ? 0 : 1)) {
      ops.push({op: ref[i - 1] === hyp[j - 1] ? 'ok' : 'sub', r: i - 1, h: j - 1});
      i--;
      j--;
    } else if (i > 0 && d[i * w + j] === d[(i - 1) * w + j] + 1) {
      ops.push({op: 'del', r: i - 1, h: -1});
      i--;
    } else {
      ops.push({op: 'ins', r: -1, h: j - 1});
      j--;
    }
  }
  return ops.reverse();
};

/** WER từ kết quả căn từ */
export const tinhWer = (ops, nRef) => {
  const dem = {sub: 0, del: 0, ins: 0, ok: 0};
  for (const o of ops) dem[o.op]++;
  return {wer: nRef ? (dem.sub + dem.del + dem.ins) / nRef : NaN, thay: dem.sub, thieu: dem.del, thua: dem.ins, dung: dem.ok, nRef};
};

/** Gom các chữ lệch liên tiếp thành cụm. hypT[h] = {t0, t1}. Mỗi cụm: lời kịch bản → chữ nghe được, mốc giây, ngữ cảnh 5 chữ */
export const gomLech = (ops, ref, hyp, hypT) => {
  const cum = [];
  let cur = null;
  const dong = () => {
    if (cur) cum.push(cur);
    cur = null;
  };
  ops.forEach((o, idx) => {
    if (o.op === 'ok') return dong();
    if (!cur) cur = {batDau: idx, r: [], h: []};
    if (o.r >= 0) cur.r.push(o.r);
    if (o.h >= 0) cur.h.push(o.h);
    cur.ketThuc = idx;
  });
  dong();
  return cum.map((c) => {
    let t = NaN;
    if (c.h.length) t = hypT[c.h[0]]?.t0 ?? NaN;
    else {
      for (let k = c.ketThuc + 1; k < ops.length && !Number.isFinite(t); k++) if (ops[k].h >= 0) t = hypT[ops[k].h]?.t0 ?? NaN;
      for (let k = c.batDau - 1; k >= 0 && !Number.isFinite(t); k--) if (ops[k].h >= 0) t = hypT[ops[k].h]?.t1 ?? NaN;
    }
    let tTu = 0;
    for (let k = c.batDau - 1; k >= 0; k--) if (ops[k].h >= 0) { tTu = hypT[ops[k].h]?.t1 ?? 0; break; }
    let tDen = null;
    for (let k = c.ketThuc + 1; k < ops.length; k++) if (ops[k].h >= 0) { tDen = hypT[ops[k].h]?.t0 ?? null; break; }
    const cuoiBai = !ops.slice(c.ketThuc + 1).some((o) => o.op === 'ok');
    const first = c.r.length ? c.r[0] : null;
    const last = c.r.length ? c.r[c.r.length - 1] : null;
    return {
      t: Number.isFinite(t) ? Math.round(t * 10) / 10 : null,
      kichBan: c.r.map((i) => ref[i]).join(' '),
      ngheDuoc: c.h.map((i) => hyp[i]).join(' '),
      truoc: first === null ? '' : ref.slice(Math.max(0, first - 5), first).join(' '),
      sau: last === null ? '' : ref.slice(last + 1, last + 6).join(' '),
      chiSoRef: c.r,
      kichThuoc: Math.max(c.r.length, c.h.length),
      tTu,
      tDen,
      cuoiBai,
    };
  });
};

/** Gắn cờ "nhạc/SFX che giọng": cụm lệch ở bản mix mà ≥ một nửa chữ kịch bản trong cụm lại đúng ở giọng tách */
export const ganCoCheGiong = (cumMix, opsGiong) => {
  const saiGiong = new Set();
  for (const o of opsGiong) if ((o.op === 'sub' || o.op === 'del') && o.r >= 0) saiGiong.add(o.r);
  return cumMix.map((c) => {
    if (!c.chiSoRef.length) return {...c, mixSaiGiongDung: null};
    const dungGiong = c.chiSoRef.filter((r) => !saiGiong.has(r)).length;
    return {...c, mixSaiGiongDung: dungGiong / c.chiSoRef.length >= 0.5};
  });
};

/** Mảng chữ whisper ({w, t0, t1}) → chữ đã chuẩn hoá kèm mốc (một chữ whisper có thể tách thành nhiều chữ) */
export const chuanHoaWhisper = (words) => {
  const hyp = [];
  const hypT = [];
  for (const x of words) {
    const parts = chuanHoa(x.w);
    parts.forEach((p, k) => {
      const dt = (x.t1 - x.t0) / parts.length;
      hyp.push(p);
      hypT.push({t0: x.t0 + k * dt, t1: x.t0 + (k + 1) * dt});
    });
  }
  return {hyp, hypT};
};

/* ---------- giọng / nền và độ to (thuần) ---------- */
const trungVi = (v) => phanVi(v, 0.5);

/** Tỉ lệ giọng/nền theo cửa sổ 1 s, chỉ các giây có giọng */
export const tiLeGiongNen = (rmsGiong, rmsNen, nguong = NGUONG) => {
  const n = Math.min(rmsGiong.length, rmsNen.length);
  const rows = [];
  for (let i = 0; i < n; i++) if (rmsGiong[i] > nguong.coGiongDb) rows.push({t: i, giong: rmsGiong[i], nen: rmsNen[i], chenh: rmsGiong[i] - rmsNen[i]});
  const chenh = rows.map((r) => r.chenh);
  const te = [];
  for (const r of [...rows].sort((a, b) => a.chenh - b.chenh)) {
    if (te.length >= 5) break;
    if (te.every((x) => Math.abs(x.t - r.t) >= 3)) te.push(r);
  }
  return {
    giayCoGiong: rows.length,
    tongGiay: n,
    chenhTrungVi: trungVi(chenh),
    phanTramDuoi10dB: rows.length ? (chenh.filter((c) => c < nguong.giongNenThapDb).length / rows.length) * 100 : NaN,
    tNhat: te.map((r) => ({t: r.t, giongDb: r.giong, nenDb: r.nen, chenhDb: Math.round(r.chenh * 10) / 10})),
  };
};

/** Gai to đột ngột: khung tức thời M vượt mức giọng trung vị ≥ gaiDb. frames: [{t, M}], rmsGiong: dBFS từng giây */
export const timGai = (frames, rmsGiong, nguong = NGUONG) => {
  const coGiong = (t) => (rmsGiong[Math.floor(t)] ?? -99) > nguong.coGiongDb;
  const muc = trungVi(frames.filter((f) => Number.isFinite(f.M) && f.M > -70 && coGiong(f.t)).map((f) => f.M));
  const gai = [];
  for (const f of frames) {
    if (!Number.isFinite(f.M) || f.M < muc + nguong.gaiDb) continue;
    const last = gai[gai.length - 1];
    if (last && f.t - last.cuoi <= 0.6) {
      last.cuoi = f.t;
      if (f.M > last.M) Object.assign(last, {M: f.M, t: f.t});
    } else gai.push({t: f.t, cuoi: f.t, M: f.M});
  }
  return {mucGiongTrungVi: muc, gai: gai.map((g) => ({t: Math.round(g.t * 10) / 10, M: g.M, vuotDb: Math.round((g.M - muc) * 10) / 10, coGiong: coGiong(g.t)})).sort((a, b) => b.vuotDb - a.vuotDb)};
};

/* ---------- ffmpeg ---------- */
const FF = {encoding: 'utf8', maxBuffer: 1 << 28};
const ffmpegLoi = (args, opt = {}) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...args], {...FF, ...opt});
  return r;
};

const probe = (file) => {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:format=duration', '-of', 'json', file], {encoding: 'utf8'});
  if (r.status !== 0) throw new Error(`ffprobe lỗi: ${r.stderr}`);
  const j = JSON.parse(r.stdout);
  const v = j.streams.find((s) => s.codec_type === 'video');
  return {w: v.width, h: v.height, duration: Number(j.format.duration), coTieng: j.streams.some((s) => s.codec_type === 'audio')};
};

const so = (s) => (/-inf/.test(s) ? -Infinity : Number(s));

/** ebur128: LUFS tích hợp, LRA, true peak và mọi khung tức thời */
export const doOnTo = (file) => {
  const r = ffmpegLoi(['-i', file, '-vn', '-af', 'ebur128=peak=true:framelog=info', '-f', 'null', '-']);
  const frames = [];
  for (const m of r.stderr.matchAll(/t:\s*([\d.]+)\s+TARGET:\S+\s+LUFS\s+M:\s*(-?[\d.]+|-inf)\s+S:\s*(-?[\d.]+|-inf)/g)) frames.push({t: Number(m[1]), M: so(m[2]), S: so(m[3])});
  const tom = r.stderr.slice(r.stderr.lastIndexOf('Summary:'));
  const lay = (re) => {
    const m = re.exec(tom);
    return m ? Number(m[1]) : NaN;
  };
  return {
    lufs: lay(/I:\s*(-?[\d.]+) LUFS/),
    lra: lay(/LRA:\s*(-?[\d.]+) LU/),
    truePeak: lay(/Peak:\s*(-?[\d.]+) dBFS/),
    frames,
  };
};

/** Khoảng lặng giữa video (không tính đầu/cuối 1 s) */
export const doLang = (file, duration, nguong = NGUONG) => {
  const r = ffmpegLoi(['-i', file, '-vn', '-af', `silencedetect=n=${nguong.langDb}dB:d=${nguong.lang}`, '-f', 'null', '-']);
  const out = [];
  for (const m of r.stderr.matchAll(/silence_start: (-?[\d.]+)[\s\S]*?silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)) {
    const [s, e, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    if (s >= 1 && e <= duration - 1) out.push({t: Math.round(s * 10) / 10, dai: Math.round(d * 10) / 10});
  }
  return out;
};

/** Điểm đổi cảnh ≥ doiCanhNhe: [{t, diem}] (thu nhỏ 480 px cho nhanh) */
export const doCanh = (file, work, nguong = NGUONG) => {
  const tep = path.join(work, 'canh.txt');
  fs.rmSync(tep, {force: true});
  const r = ffmpegLoi(['-v', 'error', '-i', file, '-an', '-vf', `scale=480:-2,select='gt(scene,${nguong.doiCanhNhe})',metadata=print:file=canh.txt`, '-f', 'null', '-'], {cwd: work});
  if (r.status !== 0) throw new Error(`ffmpeg đo cảnh lỗi: ${r.stderr}`);
  const out = [];
  if (!fs.existsSync(tep)) return out;
  let t = 0;
  for (const line of fs.readFileSync(tep, 'utf8').split(/\r?\n/)) {
    const a = /pts_time:([\d.]+)/.exec(line);
    if (a) t = Number(a[1]);
    const b = /lavfi\.scene_score=([\d.]+)/.exec(line);
    if (b) out.push({t, diem: Number(b[1])});
  }
  return out;
};

/** Chênh khung liền nhau trung bình mỗi giây (YAVG của tblend difference, thang 0-255) */
export const doChuyenDong = (file, work) => {
  const tep = path.join(work, 'dong.txt');
  fs.rmSync(tep, {force: true});
  const r = ffmpegLoi(['-v', 'error', '-i', file, '-an', '-vf', 'scale=320:-2,format=gray,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=dong.txt', '-f', 'null', '-'], {cwd: work});
  if (r.status !== 0) throw new Error(`ffmpeg đo chuyển động lỗi: ${r.stderr}`);
  const sum = [];
  const n = [];
  let t = 0;
  for (const line of fs.readFileSync(tep, 'utf8').split(/\r?\n/)) {
    const a = /pts_time:([\d.]+)/.exec(line);
    if (a) t = Number(a[1]);
    const b = /YAVG=([\d.]+)/.exec(line);
    if (b) {
      const s = Math.floor(t);
      sum[s] = (sum[s] ?? 0) + Number(b[1]);
      n[s] = (n[s] ?? 0) + 1;
    }
  }
  return Array.from({length: sum.length}, (_, s) => (n[s] ? sum[s] / n[s] : 0));
};

/** Đoạn đứng yên dài nhất (số giây liên tiếp dưới ngưỡng) và % giây đứng yên */
export const tomTatChuyenDong = (perSec, nguong = NGUONG) => {
  const yen = perSec.map((v) => v < nguong.dungYen);
  let best = 0;
  let bestAt = 0;
  let run = 0;
  yen.forEach((y, i) => {
    run = y ? run + 1 : 0;
    if (run > best) {
      best = run;
      bestAt = i - run + 1;
    }
  });
  return {
    giay: perSec.length,
    trungBinh: perSec.reduce((a, b) => a + b, 0) / (perSec.length || 1),
    trungVi: trungVi(perSec),
    phanTramDungYen: (yen.filter(Boolean).length / (yen.length || 1)) * 100,
    doanDungYenDaiNhat: {giay: best, tu: bestAt},
  };
};

/** Độ màu Hasler–Süsstrunk và độ sáng (0-255) của một khung RGB24 */
export const doMau = (rgb) => {
  const n = rgb.length / 3;
  let sRG = 0, sRG2 = 0, sYB = 0, sYB2 = 0, luma = 0;
  for (let i = 0; i < rgb.length; i += 3) {
    const [R, G, B] = [rgb[i], rgb[i + 1], rgb[i + 2]];
    const rg = R - G;
    const yb = 0.5 * (R + G) - B;
    sRG += rg; sRG2 += rg * rg; sYB += yb; sYB2 += yb * yb;
    luma += 0.299 * R + 0.587 * G + 0.114 * B;
  }
  const [mRG, mYB] = [sRG / n, sYB / n];
  const sdRG = Math.sqrt(Math.max(0, sRG2 / n - mRG * mRG));
  const sdYB = Math.sqrt(Math.max(0, sYB2 / n - mYB * mYB));
  return {mau: Math.hypot(sdRG, sdYB) + 0.3 * Math.hypot(mRG, mYB), sang: luma / n};
};

const docMauMoiGiay = async (file, w, h) => {
  const child = spawn('ffmpeg', ['-v', 'error', '-i', file, '-an', '-vf', `fps=1,scale=${w}:${h}:flags=area,format=rgb24`, '-f', 'rawvideo', '-'], {stdio: ['ignore', 'pipe', 'inherit']});
  const size = w * h * 3;
  const rows = [];
  let buf = Buffer.alloc(0);
  for await (const chunk of child.stdout) {
    buf = buf.length ? Buffer.concat([buf, chunk]) : chunk;
    while (buf.length >= size) {
      rows.push(doMau(buf.subarray(0, size)));
      buf = buf.subarray(size);
    }
  }
  await new Promise((r) => child.on('close', r));
  return rows;
};

const tomTatPhanBo = (v) => ({trungBinh: v.reduce((a, b) => a + b, 0) / (v.length || 1), trungVi: phanVi(v, 0.5), p10: phanVi(v, 0.1), p90: phanVi(v, 0.9)});

/* ---------- ảnh ---------- */
/** Gộp các điểm đổi hình cách nhau < gop giây thành một (chuyển cảnh mờ dần cho nhiều khung liên tiếp vượt ngưỡng) */
export const gopDiem = (ts, gop = 1) => {
  const out = [];
  for (const t of [...ts].sort((a, b) => a - b)) if (!out.length || t - out[out.length - 1] >= gop) out.push(t);
  return out;
};

const giuaCanh = (cuts, duration) => {
  const bien = [0, ...cuts.filter((t) => t > 0 && t < duration), duration];
  const mid = [];
  for (let i = 0; i + 1 < bien.length; i++) if (bien[i + 1] - bien[i] >= 0.5) mid.push((bien[i] + bien[i + 1]) / 2);
  return mid;
};

/** Chọn mốc lấy khung (giữa mỗi cảnh). Thử điểm đổi cảnh mạnh, rồi thay đổi đáng kể (đã gộp); ít hơn 12 cảnh thì lấy đều
    mỗi ~6 s (tối thiểu 16 khung). Quá nhiều thì lấy mẫu đều xuống toiDa. Trả {mocs, cheDo} */
export const chonMocKhung = (cutsManh, cutsNhe, duration, toiDa) => {
  const thu = [['canh', giuaCanh(gopDiem(cutsManh), duration)], ['canh-nhe', giuaCanh(gopDiem(cutsNhe), duration)]];
  for (const [cheDo, mid] of thu) {
    if (mid.length < 12) continue;
    if (mid.length <= toiDa) return {mocs: mid, cheDo};
    return {mocs: Array.from({length: toiDa}, (_, i) => mid[Math.round((i * (mid.length - 1)) / (toiDa - 1))]), cheDo: `${cheDo}-lay-mau`};
  }
  const k = Math.min(toiDa, Math.max(16, Math.round(duration / 6)));
  return {mocs: Array.from({length: k}, (_, i) => ((i + 0.5) * duration) / k), cheDo: 'deu'};
};

export const lamLuoi = (file, work, ra, mocs, rongO) => {
  const khung = path.join(work, 'khung');
  fs.mkdirSync(khung, {recursive: true});
  const sheets = [];
  for (let s = 0; s * 20 < mocs.length; s++) {
    const dir = path.join(khung, `l${s}`);
    fs.mkdirSync(dir, {recursive: true});
    const chunk = mocs.slice(s * 20, s * 20 + 20);
    chunk.forEach((t, i) => {
      const r = ffmpegLoi(['-v', 'error', '-y', '-ss', t.toFixed(2), '-i', file, '-frames:v', '1', '-vf', `scale=${rongO}:-2`, '-q:v', '3', path.join(dir, `f${String(i + 1).padStart(2, '0')}.jpg`)]);
      if (r.status !== 0) throw new Error(`ffmpeg lấy khung lỗi: ${r.stderr}`);
    });
    const ten = `luoi-${String(s + 1).padStart(2, '0')}.jpg`;
    const r = ffmpegLoi(['-v', 'error', '-y', '-framerate', '1', '-i', path.join(dir, 'f%02d.jpg'), '-frames:v', '1', '-vf', `tile=4x${Math.ceil(chunk.length / 4)}`, '-q:v', '3', path.join(ra, ten)]);
    if (r.status !== 0) throw new Error(`ffmpeg ghép lưới lỗi: ${r.stderr}`);
    sheets.push({tep: ten, o: chunk.map((t, i) => ({stt: i + 1, t: Math.round(t * 100) / 100}))});
  }
  return sheets;
};

const lamHangDau = (file, ra, rongO) => {
  const mocs = [0, 0.5, 1, 1.5, 2, 2.5, 3];
  const r = ffmpegLoi(['-v', 'error', '-y', '-i', file, '-t', '3.2', '-an', '-vf', `fps=2,scale=${rongO}:-2,tile=7x1`, '-frames:v', '1', '-q:v', '3', path.join(ra, 'dau-video.jpg')]);
  if (r.status !== 0) throw new Error(`ffmpeg hàng mở đầu lỗi: ${r.stderr}`);
  return {tep: 'dau-video.jpg', mocs};
};

const lamPho = (file, ra) => {
  const r = ffmpegLoi(['-v', 'error', '-y', '-i', file, '-lavfi', 'showspectrumpic=s=1600x512:legend=0', path.join(ra, 'pho.png')]);
  if (r.status !== 0) throw new Error(`ffmpeg ảnh phổ lỗi: ${r.stderr}`);
  return 'pho.png';
};

/* ---------- phần nghe ---------- */
const chayNghe = (file, work) => {
  const py = process.env.DANH_GIA_PYTHON;
  if (!py) throw new Error('Thiếu biến môi trường DANH_GIA_PYTHON (python của venv có faster-whisper + demucs). Xem docs/video-tu-danh-gia.md');
  const mix = path.join(work, 'mix.wav');
  if (!fs.existsSync(mix)) {
    const r = ffmpegLoi(['-v', 'error', '-y', '-i', file, '-vn', '-ac', '2', '-ar', '44100', '-c:a', 'pcm_f32le', mix]);
    if (r.status !== 0) throw new Error(`ffmpeg tách tiếng lỗi: ${r.stderr}`);
  }
  const outNghe = path.join(work, 'nghe');
  const r = spawnSync(py, ['-I', path.join(import.meta.dirname, 'tu-danh-gia-nghe.py'), '--mix', mix, '--out', outNghe], {stdio: 'inherit', env: {...process.env, PYTHONIOENCODING: 'utf-8'}});
  if (r.status !== 0) throw new Error('tu-danh-gia-nghe.py lỗi');
  return JSON.parse(fs.readFileSync(path.join(outNghe, 'nghe.json'), 'utf8'));
};

const lamTron = (v, k = 1) => (Number.isFinite(v) ? Math.round(v * 10 ** k) / 10 ** k : v);

/** Đo tiếng: trả đối tượng kết quả (chưa có ảnh) */
const doTieng = (file, work, script, duration) => {
  const nghe = chayNghe(file, work);
  const on = doOnTo(file);
  const ketQua = {
    thietBi: nghe.thiet_bi,
    toanBai: {
      lufs: on.lufs,
      lra: on.lra,
      truePeakDb: on.truePeak,
      mauChamTran: nghe.chung.mau_cham_tran,
      dinhMauDbfs: nghe.chung.dinh_mau_dbfs,
      langGiua: doLang(file, duration),
    },
    giongNen: tiLeGiongNen(nghe.rms_giong, nghe.rms_nen),
    giongNenTheoGiay: {giong: nghe.rms_giong, nen: nghe.rms_nen},
    gai: timGai(on.frames, nghe.rms_giong),
  };
  if (script) {
    const ref = loiDoc(script);
    const tinh = (words) => {
      const {hyp, hypT} = chuanHoaWhisper(words);
      const ops = canhTu(ref, hyp);
      return {ops, hyp, hypT, ...tinhWer(ops, ref.length)};
    };
    const mix = tinh(nghe.tu_mix);
    const giong = tinh(nghe.tu_giong);
    const chenhTaiCho = (c) => {
      const den = c.tDen ?? duration;
      const v = [];
      for (let s = Math.floor(c.tTu); s <= Math.min(Math.floor(den), nghe.rms_giong.length - 1); s++) if (nghe.rms_giong[s] > NGUONG.coGiongDb) v.push(nghe.rms_giong[s] - nghe.rms_nen[s]);
      return v.length ? lamTron(trungVi(v)) : null;
    };
    const cum = ganCoCheGiong(gomLech(mix.ops, ref, mix.hyp, mix.hypT), giong.ops).map(({chiSoRef, ...c}) => ({...c, chenhGiongNenTaiCho: chenhTaiCho(c)}));
    const cumGiong = gomLech(giong.ops, ref, giong.hyp, giong.hypT).map(({chiSoRef, ...c}) => c);
    const gon = ({ops, hyp, hypT, ...r}) => r;
    ketQua.loi = {soChuKichBan: ref.length, mix: gon(mix), giongTach: gon(giong), lechMix: cum, lechGiongTach: cumGiong};
  }
  ketQua.soChuNghe = {mix: nghe.tu_mix.length, giongTach: nghe.tu_giong.length};
  ketQua.giayXuLyNghe = nghe.giay_xu_ly;
  return ketQua;
};

/** Đo hình + xuất ảnh */
const doHinh = async (file, work, ra, info) => {
  const dung = info.h > info.w ? [180, 320] : [320, 180];
  const dai = info.duration > NGUONG.dai;
  const canh = doCanh(file, work);
  const phut = info.duration / 60;
  const manh = canh.filter((c) => c.diem > NGUONG.doiCanhManh);
  const dong = doChuyenDong(file, work);
  const trong = await kiemTra(file);
  const mau = await docMauMoiGiay(file, dung[0], dung[1]);
  const moc = chonMocKhung(manh.map((c) => c.t), canh.map((c) => c.t), info.duration, dai ? 80 : 40);
  const luoi = lamLuoi(file, work, ra, moc.mocs, info.h > info.w ? 480 : 640);
  const dau = lamHangDau(file, ra, info.h > info.w ? 270 : 400);
  const dauCanh = canh.filter((c) => c.t < 3);
  return {
    nhipDoiHinh: {
      doiCanhManhMoiPhut: lamTron(manh.length / phut),
      thayDoiDangKeMoiPhut: lamTron(canh.length / phut),
      soDoiCanhManh: manh.length,
      soThayDoiDangKe: canh.length,
      ngưỡng: {manh: NGUONG.doiCanhManh, nhe: NGUONG.doiCanhNhe},
      khoangCachDoiCanhManhTrungVi: lamTron(phanVi(manh.slice(1).map((c, i) => c.t - manh[i].t), 0.5)),
    },
    chuyenDong: tomTatChuyenDong(dong),
    doTrong: {trungVi: trong.trungVi, p90: trong.p90, khungVuot40: trong.vuot, khungDen: trong.den, soKhung: trong.khung, doanDungYen3s: trong.freeze},
    mau: {doMau: tomTatPhanBo(mau.map((m) => m.mau)), doSang: tomTatPhanBo(mau.map((m) => m.sang))},
    moDau: {
      doiCanhTrong3sDau: dauCanh.length,
      diemDoiCanhLonNhat: lamTron(Math.max(0, ...dauCanh.map((c) => c.diem)), 3),
      chuyenDongTrungBinhGiay: dong.slice(0, 3).map((v) => lamTron(v, 3)),
      hangAnh: dau,
    },
    anh: {cheDoChonKhung: moc.cheDo, luoi},
    _dong: dong,
  };
};

export const danhGia = async (file, {thuMucVideo, ra, khongNghe = false, khongHinh = false, giuTam = false} = {}) => {
  file = path.resolve(file);
  const info = probe(file);
  ra = path.resolve(ra ?? path.join(path.dirname(file), `${path.basename(file, path.extname(file))}-tu-danh-gia`));
  fs.mkdirSync(ra, {recursive: true});
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'tu-danh-gia-'));
  const script = thuMucVideo && fs.existsSync(path.join(thuMucVideo, 'script.json')) ? JSON.parse(fs.readFileSync(path.join(thuMucVideo, 'script.json'), 'utf8')) : null;
  const kq = {tep: file, khoVideo: `${info.w}x${info.h}`, thoiLuong: lamTron(info.duration, 2), doDai: info.duration > NGUONG.dai ? 'dai' : 'ngan', thuMucVideo: thuMucVideo ?? null, ngay: new Date().toISOString()};
  try {
    if (!khongNghe) {
      if (!info.coTieng) throw new Error('Video không có tiếng');
      kq.tieng = doTieng(file, work, script, info.duration);
      kq.anhPho = lamPho(file, ra);
    }
    if (!khongHinh) {
      kq.hinh = await doHinh(file, work, ra, info);
      delete kq.hinh._dong;
    }
  } finally {
    if (!giuTam) fs.rmSync(work, {recursive: true, force: true});
    else kq.thuMucTam = work;
  }
  fs.writeFileSync(path.join(ra, 'ket-qua.json'), JSON.stringify(kq, null, 2));
  fs.writeFileSync(path.join(ra, 'bao-cao.md'), baoCao(kq));
  return kq;
};

/* ---------- báo cáo ---------- */
const f1 = (v, k = 1) => (Number.isFinite(v) ? v.toFixed(k) : '-');
const cap = (s) => String(s).replaceAll('|', '/');

export const baoCao = (kq) => {
  const L = [`# Tự đánh giá: ${path.basename(kq.tep)}`, '', `${kq.khoVideo}, ${f1(kq.thoiLuong)} s (${kq.doDai}). Chỉ có số đo; ảnh xem trong cùng thư mục.`, ''];
  const t = kq.tieng;
  if (t) {
    L.push('## Tiếng', '');
    const b = t.toanBai;
    L.push(`- LUFS tích hợp ${f1(b.lufs)} · true peak ${f1(b.truePeakDb)} dBTP · LRA ${f1(b.lra)} LU · mẫu chạm trần ${b.mauChamTran} (đỉnh mẫu ${f1(b.dinhMauDbfs, 2)} dBFS)`);
    L.push(`- Khoảng lặng > ${NGUONG.lang} s ở giữa: ${b.langGiua.length ? b.langGiua.map((x) => `${x.t} s (+${x.dai} s)`).join(', ') : 'không có'}`);
    L.push(`- Giọng - nền (${t.giongNen.giayCoGiong}/${t.giongNen.tongGiay} giây có giọng): trung vị ${f1(t.giongNen.chenhTrungVi)} dB · ${f1(t.giongNen.phanTramDuoi10dB)}% giây chênh < ${NGUONG.giongNenThapDb} dB`);
    L.push(`- 5 cửa sổ giọng-nền thấp nhất: ${t.giongNen.tNhat.map((x) => `${x.t} s (${x.chenhDb} dB)`).join(', ') || '-'}`);
    L.push(`- Mức giọng trung vị (LUFS tức thời) ${f1(t.gai.mucGiongTrungVi)}; gai ≥ +${NGUONG.gaiDb} dB: ${t.gai.gai.length}${t.gai.gai.length ? ' — ' + t.gai.gai.slice(0, 10).map((g) => `${g.t} s (+${g.vuotDb} dB${g.coGiong ? '' : ', ngoài giọng'})`).join(', ') : ''}`);
    if (t.loi) {
      const l = t.loi;
      L.push(`- WER bản mix ${f1(l.mix.wer * 100)}% · WER giọng tách ${f1(l.giongTach.wer * 100)}% (kịch bản ${l.soChuKichBan} chữ; mix thay ${l.mix.thay}/thiếu ${l.mix.thieu}/thừa ${l.mix.thua})`);
      L.push('', '### Chỗ lệch bản mix (cụm lớn nhất)', '', '| giây | kịch bản | nghe được | giọng tách đúng? | giọng-nền tại chỗ (dB) | ngữ cảnh |', '|---|---|---|---|---|---|');
      for (const c of [...l.lechMix].sort((a, b) => b.kichThuoc - a.kichThuoc).slice(0, 15)) L.push(`| ${c.t ?? '-'} | ${cap(c.kichBan) || '∅'} | ${cap(c.ngheDuoc) || '∅'} | ${c.mixSaiGiongDung === null ? '-' : c.mixSaiGiongDung ? 'có' : 'không'}${c.cuoiBai ? ' (cuối bài)' : ''} | ${c.chenhGiongNenTaiCho ?? '-'} | …${cap(c.truoc)} [·] ${cap(c.sau)}… |`);
    }
  }
  const h = kq.hinh;
  if (h) {
    L.push('', '## Hình', '');
    L.push(`- Đổi cảnh mạnh (> ${h.nhipDoiHinh.ngưỡng.manh}): ${h.nhipDoiHinh.soDoiCanhManh} lần = ${h.nhipDoiHinh.doiCanhManhMoiPhut}/phút · thay đổi đáng kể (> ${h.nhipDoiHinh.ngưỡng.nhe}): ${h.nhipDoiHinh.soThayDoiDangKe} = ${h.nhipDoiHinh.thayDoiDangKeMoiPhut}/phút`);
    const d = h.chuyenDong;
    L.push(`- Chuyển động (chênh khung/giây, 0-255): trung bình ${f1(d.trungBinh, 2)}, trung vị ${f1(d.trungVi, 2)}; ${f1(d.phanTramDungYen)}% giây gần như đứng yên (< ${NGUONG.dungYen}); đoạn đứng yên dài nhất ${d.doanDungYenDaiNhat.giay} s từ giây ${d.doanDungYenDaiNhat.tu}`);
    L.push(`- Độ trống: trung vị ${f1(h.doTrong.trungVi)}%, p90 ${f1(h.doTrong.p90)}%, ${h.doTrong.khungVuot40}/${h.doTrong.soKhung} khung > 40%, khung đen ${h.doTrong.khungDen}, đoạn đứng yên ≥ 3 s: ${h.doTrong.doanDungYen3s.length}`);
    L.push(`- Độ màu (Hasler–Süsstrunk) trung vị ${f1(h.mau.doMau.trungVi)} (p10 ${f1(h.mau.doMau.p10)}, p90 ${f1(h.mau.doMau.p90)}) · độ sáng trung vị ${f1(h.mau.doSang.trungVi)}`);
    L.push(`- 3 giây đầu: ${h.moDau.doiCanhTrong3sDau} lần đổi hình, điểm lớn nhất ${h.moDau.diemDoiCanhLonNhat}; chuyển động từng giây ${h.moDau.chuyenDongTrungBinhGiay.join(' / ')}`);
    L.push('', '## Ảnh', '', `- Hàng 3 giây đầu: \`${h.moDau.hangAnh.tep}\` (mốc ${h.moDau.hangAnh.mocs.join(', ')} s, 7 ô)`);
    if (kq.anhPho) L.push(`- Phổ tần toàn bài: \`${kq.anhPho}\``);
    L.push(`- Lưới khung giữa mỗi cảnh (chế độ ${h.anh.cheDoChonKhung}, 4 cột, đọc từ trái sang phải, trên xuống dưới):`);
    for (const s of h.anh.luoi) L.push(`  - \`${s.tep}\`: ${s.o.map((x) => `${x.stt}=${x.t}s`).join(' ')}`);
  }
  return L.join('\n') + '\n';
};

/* ---------- CLI ---------- */
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const {values: opt, positionals} = parseArgs({allowPositionals: true, options: {ra: {type: 'string'}, 'khong-nghe': {type: 'boolean'}, 'khong-hinh': {type: 'boolean'}, 'giu-tam': {type: 'boolean'}}});
  if (!positionals.length) {
    console.error('Dùng: npm run danh-gia -- <video.mp4> [<thư mục video có script.json>] [--ra <thư mục>] [--khong-nghe] [--khong-hinh] [--giu-tam]');
    process.exit(2);
  }
  const kq = await danhGia(positionals[0], {thuMucVideo: positionals[1], ra: opt.ra, khongNghe: opt['khong-nghe'], khongHinh: opt['khong-hinh'], giuTam: opt['giu-tam']});
  console.log(baoCao(kq));
}
