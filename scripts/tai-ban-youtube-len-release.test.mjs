import assert from "node:assert/strict";
import { test } from "node:test";

import { chonTepYoutube, laSrtHopLe } from "./tai-ban-youtube-len-release.mjs";

test("chonTepYoutube: nhận đúng bản 1440p và phụ đề trong out/, bỏ qua các tệp khác", () => {
  const r = chonTepYoutube(["v025-day-du-facebook-1080p.mp4", "hp-va-ung-thu-da-day.mp4", "v025-day-du-youtube-1440p.mp4", "v025-day-du-youtube.srt", "poster.jpg", "khung-hinh.jpg"]);
  assert.deepEqual(r, { mp4: "v025-day-du-youtube-1440p.mp4", srt: "v025-day-du-youtube.srt", loi: [] });
  // không phân biệt hoa thường, và số video không cần khớp (video đã đổi số vẫn chọn đúng)
  assert.equal(chonTepYoutube(["V024-Day-Du-YouTube-1440p.MP4", "V024-day-du-youtube.SRT"]).loi.length, 0);
});

test("chonTepYoutube: thiếu tệp thì nêu rõ thiếu gì và cách làm; trùng tệp thì báo để chỉ giữ một", () => {
  const thieuHet = chonTepYoutube(["v025-day-du-facebook-1080p.mp4"]);
  assert.equal(thieuHet.mp4, null);
  assert.equal(thieuHet.srt, null);
  assert.equal(thieuHet.loi.length, 2);
  assert.match(thieuHet.loi[0], /youtube-1440p\.mp4.*docs\/video-dai-render\.md/);
  assert.match(thieuHet.loi[1], /youtube\.srt.*npm run srt/);
  const trung = chonTepYoutube(["a-youtube-1440p.mp4", "b-youtube-1440p.mp4", "a-youtube.srt"]);
  assert.equal(trung.mp4, null);
  assert.match(trung.loi.join("|"), /có 2 tệp \*youtube-1440p\.mp4 \(a-youtube-1440p\.mp4, b-youtube-1440p\.mp4\)/);
  assert.equal(trung.srt, "a-youtube.srt");
});

test("laSrtHopLe: cần dòng mốc thời gian đúng dạng SRT", () => {
  assert.equal(laSrtHopLe("1\n00:00:01,000 --> 00:00:03,500\nXin chào\n"), true);
  assert.equal(laSrtHopLe("1\r\n00:10:01,250 --> 00:10:04,000\r\nDòng hai"), true);
  assert.equal(laSrtHopLe(""), false);
  assert.equal(laSrtHopLe("WEBVTT\n\n00:01.000 --> 00:03.000\nđây là VTT, không phải SRT"), false);
  assert.equal(laSrtHopLe("chỉ là một đoạn văn"), false);
});
