// Gộp mốc cấp TỪ về mốc cấp CÂU.
//
// Nhịp A chưa gọi tới hàm này — edge-tts đã cho mốc cấp câu sẵn. Nó tồn tại ở đây
// vì nhịp B (whisper trả mốc từng từ) sẽ cần, và định nghĩa sẵn giao diện rẻ hơn
// nhiều so với refactor producer sau. Có test ở dưới cùng file.
//
// Nguyên tắc: đây KHÔNG phải bài toán nhận dạng. Ta biết trước chính xác văn bản
// từng câu, nên chỉ cần khớp tuần tự. Lệch thì báo lỗi to, đừng đoán — phụ đề lệch
// âm thầm là lỗi tệ nhất có thể lọt tới mắt bác sĩ.

/** Bỏ dấu câu và hạ chữ thường để so sánh. Giữ nguyên dấu tiếng Việt. */
export function chuanHoa(s) {
  return s
    .toLowerCase()
    .replace(/[.,;:!?"'“”‘’()\[\]—–-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * @param {{id: string, text: string}[]} cauKichBan  câu từ script.json, đúng thứ tự
 * @param {{text: string, startMs: number, endMs: number}[]} tu  mốc từng từ, đúng thứ tự
 * @returns {{id, text, startMs, endMs, words}[]}
 */
export function gopTuVeCau(cauKichBan, tu) {
  const ketQua = [];
  let iTu = 0;

  for (const cau of cauKichBan) {
    const canLay = chuanHoa(cau.text).split(" ").filter(Boolean);
    const cuaCau = [];

    for (const mongDoi of canLay) {
      // Một "từ" của whisper có thể gộp nhiều âm tiết, nên tiêu thụ tới khi khớp đủ.
      let daGom = "";
      while (iTu < tu.length && daGom !== mongDoi) {
        const w = tu[iTu];
        daGom = (daGom ? daGom + " " : "") + chuanHoa(w.text);
        cuaCau.push(w);
        iTu++;
        if (daGom.startsWith(mongDoi)) break;
      }
      if (!daGom) {
        throw new Error(
          `Hết mốc từ khi đang khớp câu "${cau.id}" (cần "${mongDoi}"). ` +
            `Văn bản và audio không cùng nội dung — kiểm lại trước khi render.`
        );
      }
    }

    if (cuaCau.length === 0) {
      throw new Error(`Câu "${cau.id}" không khớp được mốc từ nào`);
    }

    ketQua.push({
      id: cau.id,
      text: cau.text,
      startMs: cuaCau[0].startMs,
      endMs: cuaCau[cuaCau.length - 1].endMs,
      words: cuaCau.map((w) => ({ text: w.text, startMs: w.startMs, endMs: w.endMs })),
    });
  }

  if (iTu < tu.length) {
    throw new Error(
      `Còn ${tu.length - iTu} mốc từ chưa dùng sau khi khớp hết câu — audio dài hơn kịch bản.`
    );
  }

  return ketQua;
}

// --- test nhỏ: node word-to-sentence.mjs ---
if (process.argv[1]?.endsWith("word-to-sentence.mjs")) {
  const cau = [
    { id: "s1", text: "Xin chào bạn." },
    { id: "s2", text: "Hôm nay trời đẹp!" },
  ];
  const tu = [
    { text: "Xin", startMs: 0, endMs: 200 },
    { text: "chào", startMs: 200, endMs: 400 },
    { text: "bạn", startMs: 400, endMs: 600 },
    { text: "Hôm", startMs: 700, endMs: 900 },
    { text: "nay", startMs: 900, endMs: 1000 },
    { text: "trời", startMs: 1000, endMs: 1200 },
    { text: "đẹp", startMs: 1200, endMs: 1400 },
  ];

  const r = gopTuVeCau(cau, tu);
  const mong = [
    { id: "s1", startMs: 0, endMs: 600, soTu: 3 },
    { id: "s2", startMs: 700, endMs: 1400, soTu: 4 },
  ];
  let hong = 0;
  mong.forEach((m, i) => {
    const g = r[i];
    if (g.startMs !== m.startMs || g.endMs !== m.endMs || g.words.length !== m.soTu) {
      console.error(`✗ ${m.id}: được ${g.startMs}-${g.endMs} (${g.words.length} từ), mong ${m.startMs}-${m.endMs} (${m.soTu} từ)`);
      hong++;
    }
  });

  // thiếu mốc từ phải NÉM LỖI, không được đoán
  try {
    gopTuVeCau(cau, tu.slice(0, 3));
    console.error("✗ thiếu mốc từ mà không ném lỗi");
    hong++;
  } catch {
    /* đúng như mong đợi */
  }

  console.log(hong ? `✗ ${hong} test hỏng` : "✓ gopTuVeCau: 3/3 test đạt");
  process.exit(hong ? 1 : 0);
}
