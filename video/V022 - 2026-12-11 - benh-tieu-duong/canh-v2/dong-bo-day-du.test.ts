/* Test đồng bộ bản thử ↔ bản đầy đủ của V022. Cần hai timeline giọng (public/benh-tieu-duong và public/benh-tieu-duong-day-du, không đưa vào git):
   thiếu tệp thì bỏ qua. Chạy trong video/: npm test */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {laTimelineUocLuong} from '../../scripts/uoc-luong.mjs';

const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');
const co = fs.existsSync(path.join(goc, 'benh-tieu-duong', 'timeline.json')) && fs.existsSync(path.join(goc, 'benh-tieu-duong-day-du', 'timeline.json'));

test('V022: lời và nghỉ của s1-s8 giữa bản thử và bản đầy đủ chỉ lệch một độ lệch hằng cho từng đoạn', {skip: (!co && 'thiếu timeline giọng') || ((laTimelineUocLuong('benh-tieu-duong') || laTimelineUocLuong('benh-tieu-duong-day-du')) && 'timeline ước lượng, cần giọng thật')}, async () => {
  const {kiemDongBo, kiemDongBoCanh, LECH_PHO, LECH_BAN_GIAY, KHUNG_BAT_DAU_PHO, KHUNG_BAT_DAU_BAN_GIAY} = await import('./dong-bo-day-du');
  assert.deepEqual(kiemDongBo(), []);
  assert.ok(LECH_PHO > 30 && LECH_PHO < 34, `độ lệch phố ${LECH_PHO}`);
  assert.ok(LECH_BAN_GIAY > LECH_PHO, 'bàn giấy nằm sau thêm các cảnh lịch sử mới');
  // điểm nối: khung giây 41,5 của bản thử rơi sau điểm đầu s6 trừ 0,01 s
  assert.equal(KHUNG_BAT_DAU_PHO, Math.round(LECH_PHO * 30));
  assert.ok(Math.abs(KHUNG_BAT_DAU_BAN_GIAY - Math.round((41.5 + LECH_BAN_GIAY) * 30)) <= 1);
  // một độ lệch sai phải bị bắt
  assert.ok(kiemDongBoCanh(['s1', 's2'], LECH_PHO + 0.1).length > 0);
});
