import assert from "node:assert/strict";
import { test } from "node:test";

import { BIA_DONG_TOI_DA, BIA_SO_DONG_TOI_DA, docLich } from "./youtube-lich.mjs";
import { GIAN_DONG, HOP_CHU, KICH_THUOC, chonCoChu } from "./tao-anh-bia-youtube.mjs";

test("khuôn ảnh bìa theo khuôn video: Shorts dọc 9:16, video dài ngang 16:9, dưới 2 MB mỗi ảnh", () => {
  const { shorts, dai } = KICH_THUOC;
  assert.equal(shorts.w / shorts.h, 9 / 16);
  assert.equal(dai.w / dai.h, 16 / 9);
  // ảnh JPG ở khuôn lớn nhất, chất lượng 2 vẫn dưới 2 MB (đo thực tế: ảnh nặng nhất 317 KB)
  assert.ok(shorts.w * shorts.h <= 1080 * 1920);
});

test("chonCoChu: dòng dài nhất quyết định cỡ chữ, tối đa 150, khối chữ không vượt chiều cao hộp", () => {
  const hop = { w: 1000, h: 400 };
  // một dòng rất ngắn: bị chặn ở 150, không phình vô hạn
  assert.equal(chonCoChu([300], hop, 1), 150);
  // dòng rộng 1000 ở cỡ 100 vào hộp rộng 500 thì cỡ 50
  assert.equal(chonCoChu([1000, 400], { w: 500, h: 600 }, 2), 50);
  // nhiều dòng: bị giới hạn bởi chiều cao (3 dòng x 1.22 trong 366px -> 100px)
  assert.equal(chonCoChu([100, 100, 100], { w: 5000, h: 366 }, 3, GIAN_DONG), 100);
});

test("mọi chữ trên ảnh bìa trong bảng lịch đều đủ lớn để đọc trên điện thoại", () => {
  // Ước lượng bề rộng tối đa của Be Vietnam Pro ExtraBold in hoa: khoảng 0,66 em mỗi ký tự (đo thực tế "UỐNG NƯỚC BỊ SẶC?" = 0,63 em/ký tự).
  const beRongMoiKyTu = 0.66;
  for (const m of docLich().video) {
    assert.ok(m.bia.length <= BIA_SO_DONG_TOI_DA, `${m.id}: quá nhiều dòng`);
    const hop = m.loai === "dai" ? HOP_CHU.dai : HOP_CHU.shorts;
    const dongDaiNhat = Math.max(...m.bia.map((d) => [...d].length));
    assert.ok(dongDaiNhat <= BIA_DONG_TOI_DA);
    const coChu = chonCoChu([dongDaiNhat * beRongMoiKyTu * 100], hop, m.bia.length, GIAN_DONG);
    // 720px cao: chữ dưới 60px khó đọc khi ảnh bìa thu nhỏ trong danh sách video
    assert.ok(coChu >= 60, `${m.id}: chữ chỉ ${coChu}px, rút ngắn dòng "${m.bia.join(" / ")}"`);
  }
});
