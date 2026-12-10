/* Chạy test_giong.py bằng Python của VieNeu (VIENEU_PYTHON). Không có biến đó thì bỏ qua, không làm trượt npm test. */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const py = process.env.VIENEU_PYTHON;

test('natural_gap và so chữ kiểm giọng (python)', {skip: py ? false : 'chưa đặt VIENEU_PYTHON'}, () => {
  const r = spawnSync(py, ['-I', '-X', 'utf8', path.join(import.meta.dirname, 'test_giong.py')], {encoding: 'utf8'});
  assert.equal(r.status, 0, `${r.stdout}\n${r.stderr}`);
});
