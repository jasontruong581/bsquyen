/* Bản đồ nhạc và hiệu ứng âm thanh (SFX) của V021, tách riêng khỏi hình: muốn đổi bộ âm thanh chỉ cần sửa MUSIC, MUSIC_END, SFX_BY_ROLE (id trong
   public/sfx/danh-muc-sfx.json; bỏ `v` thì lấy mức gợi ý của catalog) hoặc các cue bên dưới; không phải đụng tới hình. Mỗi cue gắn với một mốc thời gian lấy từ
   giờ đọc thật (moc.ts), nên đổi giọng thì mốc tự dời theo. Nhiều id cho một vai trò thì luân phiên theo thứ tự xuất hiện để không lặp một tiếng.
   Quy tắc chọn: docs/video-nhac-sfx.md. Không dùng hope-piano và 8 SFX cũ (whoosh-02, pop-01, pop-03, click-01, ping-01, ding-01, splash-01, riser-01).
   Vai trò:
   - ban-moi    : tiêu đề "Bản N" hiện ra (7 lần)
   - bo-phan    : một bộ phận mới được lắp (thận, động mạch, bể thận, tĩnh mạch, niệu quản, bàng quang)
   - tick       : một ô trong hộp "THẬN CẦN" được đánh dấu xong
   - loi        : một ô bị đánh dấu chưa đạt
   - chuyen-canh: máy quay bay đi (vào nephron phóng to và quay ra) hoặc đổi cảnh lớn
   - song       : dòng máu / nước tiểu bắt đầu chạy
   - nhan       : nhãn có đường chỉ hiện ra (rất nhỏ)
   - con-so     : thẻ số liệu hiện (nhẹ, không vui quanh con số nặng)
   - xong       : lắp xong (Xong rồi!), sang phần khuyến nghị đi khám và màn kết "Chúc mừng" */
import type {Sfx} from '../src/common/mix';
import {T, S, E} from './canh-3d/moc';

/** Nhạc nền: một bài pad không nhịp suốt video (giải thích, không tranh với giọng), bài kết nhẹ chỉ vào ở đoạn "Chúc mừng" (không chạy dưới đoạn nói về bệnh thận mạn). */
export const MUSIC = 'soaring';
export const MUSIC_END = 'digital-clouds';
export const MUSIC_END_AT = S(16) - 0.4;

type Role = 'ban-moi' | 'bo-phan' | 'tick' | 'loi' | 'chuyen-canh' | 'song' | 'nhan' | 'con-so' | 'xong';
type Pick = {id: string; v?: number};
export const SFX_BY_ROLE: Record<Role, Pick[]> = {
  'ban-moi': [{id: 'light-sweep-01', v: 0.28}, {id: 'window-open-01', v: 0.3}],
  'bo-phan': [{id: 'snap-fit-01'}, {id: 'glass-metal-01', v: 0.32}],
  tick: [{id: 'tick-core-01', v: 0.28}, {id: 'tick-soft-01', v: 0.24}],
  loi: [{id: 'drum-subtle-01', v: 0.25}],
  'chuyen-canh': [{id: 'swoosh-core-01', v: 0.24}, {id: 'light-sweep-01', v: 0.22}],
  song: [{id: 'charge-hum-01', v: 0.16}],
  nhan: [{id: 'hard-pop-01', v: 0.16}, {id: 'write-pencil-01', v: 0.12}],
  'con-so': [{id: 'thump-soft-01', v: 0.3}],
  xong: [{id: 'chime-02'}],
};

export type SfxCue = {t: number; role: Role; id?: string; v?: number};

/** Danh sách mốc theo vai trò (đã sắp xếp theo thời gian). Cue có `id` riêng thì bỏ qua bảng vai trò. */
export const sfxCues = ({ticks, fails, pills}: {ticks: number[]; fails: number[]; pills: number[]}): SfxCue[] => {
  const last = Math.max(...ticks);
  const cues: SfxCue[] = [
    {t: 0.3, role: 'chuyen-canh'},
    {t: T.design - 1.9, role: 'song', id: 'riser-soft-01', v: 0.2},
    ...[T.b1, T.b2, T.b3, T.b4, T.b5, T.b6, T.b7].map((t) => ({t, role: 'ban-moi' as Role})),
    {t: T.body, role: 'bo-phan', id: 'snap-fit-01'},
    {t: T.both, role: 'bo-phan', id: 'glass-metal-01', v: 0.26},
    {t: T.artery, role: 'bo-phan', id: 'snap-fit-01', v: 0.34},
    {t: T.flow, role: 'song', id: 'heartbeat-soft-01', v: 0.22},
    {t: T.inside + 0.1, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.22},
    {t: T.pelvis, role: 'bo-phan', id: 'glass-metal-01', v: 0.3},
    {t: T.b4 - 0.1, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.26},
    {t: T.bloodFlows, role: 'song'},
    {t: T.giveBack, role: 'song', id: 'charge-hum-01', v: 0.14},
    {t: T.rest + 0.2, role: 'chuyen-canh', id: 'light-sweep-01', v: 0.22},
    {t: T.vein, role: 'bo-phan', id: 'snap-fit-01', v: 0.34},
    {t: T.filtered, role: 'song'},
    {t: T.ureter, role: 'bo-phan', id: 'glass-metal-01', v: 0.3},
    {t: T.carry - 0.6, role: 'song', id: 'charge-hum-01', v: 0.14},
    {t: T.bladder, role: 'bo-phan', id: 'snap-fit-01', v: 0.36},
    {t: T.done, role: 'xong', id: 'chime-02'},
    {t: T.done + 0.3, role: 'xong', id: 'sparkle-02', v: 0.26},
    {t: T.million - 0.4, role: 'con-so'},
    {t: T.n140 - 0.45, role: 'con-so'},
    {t: T.n1 - 0.4, role: 'con-so', v: 0.24},
    {t: T.n14 - 0.5, role: 'con-so', v: 0.3},
    {t: T.n87 - 0.5, role: 'con-so', v: 0.24},
    {t: S(15) - 0.3, role: 'xong', id: 'harp-sweep-01', v: 0.22},
    {t: S(16), role: 'xong', id: 'swell-heaven-01', v: 0.3},
    {t: S(16) + 0.25, role: 'xong', id: 'chime-soft-01', v: 0.28},
    ...ticks.map((t) => (t === last ? {t, role: 'tick' as Role, id: 'levelup-01', v: 0.28} : {t, role: 'tick' as Role})),
    ...fails.map((t) => ({t, role: 'loi' as Role})),
    ...pills.map((t) => ({t, role: 'nhan' as Role})),
  ];
  return cues.sort((a, b) => a.t - b.t);
};

/** Cue không có `id` riêng luân phiên các id của vai trò theo thứ tự thời gian. */
export const buildSfx = (o: {ticks: number[]; fails: number[]; pills: number[]}): Sfx[] => {
  const seen: Partial<Record<Role, number>> = {};
  return sfxCues(o).map((c) => {
    if (c.id) return {t: c.t, src: c.id, v: c.v};
    const list = SFX_BY_ROLE[c.role];
    const n = seen[c.role] ?? 0;
    seen[c.role] = n + 1;
    const p = list[n % list.length];
    return {t: c.t, src: p.id, v: c.v ?? p.v};
  });
};

export const _end = E;
