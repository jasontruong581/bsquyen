/* Bản đồ nhạc và hiệu ứng âm thanh (SFX) của V029, tách riêng khỏi hình: muốn đổi bộ âm thanh chỉ cần sửa MUSIC, MUSIC_END, SFX_BY_ROLE (id trong
   public/sfx/danh-muc-sfx.json; bỏ `v` thì lấy mức gợi ý của catalog) hoặc các cue bên dưới; không phải đụng tới hình. Mỗi cue gắn với một mốc thời gian lấy từ
   giờ đọc thật (moc.ts), nên đổi giọng thì mốc tự dời theo. Nhiều id cho một vai trò thì luân phiên theo thứ tự xuất hiện để không lặp một tiếng.
   Quy tắc chọn: docs/video-nhac-sfx.md. Không dùng hope-piano và 8 SFX cũ (whoosh-02, pop-01, pop-03, click-01, ping-01, ding-01, splash-01, riser-01).
   Vai trò:
   - ban-moi    : tiêu đề "Bản N" hiện ra (7 lần)
   - bo-phan    : một bộ phận mới được lắp (khí quản, phế quản gốc, hai lá phổi, màng phổi, cơ hoành)
   - tick       : một ô trong hộp "PHỔI CẦN" được đánh dấu xong
   - loi        : một ô bị đánh dấu chưa đạt
   - chuyen-canh: máy quay bay đi (vào phế nang, vào lát cắt màng phổi, vào lông chuyển và quay ra) hoặc đổi cảnh lớn
   - song       : dòng khí / dòng máu bắt đầu chạy, hơi thở
   - nhan       : nhãn có đường chỉ hiện ra (rất nhỏ)
   - con-so     : thẻ số liệu hiện (nhẹ, không vui quanh con số nặng)
   - xong       : lắp xong (Xong rồi!), sang phần khuyến nghị đi khám và màn kết "Chúc mừng" */
import type {Sfx} from '../src/common/mix';
import {T, S, E} from './canh-3d/moc';

/** Nhạc nền: một bài pad không nhịp suốt video (giải thích, không tranh với giọng), bài kết nhẹ chỉ vào ở đoạn "Chúc mừng" (không chạy dưới đoạn nói về ung thư phổi). */
export const MUSIC = 'vastness';
export const MUSIC_END = 'mountains';
export const MUSIC_END_AT = S(16) - 0.2;

type Role = 'ban-moi' | 'bo-phan' | 'tick' | 'loi' | 'chuyen-canh' | 'song' | 'nhan' | 'con-so' | 'xong';
type Pick = {id: string; v?: number};
export const SFX_BY_ROLE: Record<Role, Pick[]> = {
  'ban-moi': [{id: 'window-open-01', v: 0.3}, {id: 'light-sweep-01', v: 0.28}],
  'bo-phan': [{id: 'glass-metal-01', v: 0.3}, {id: 'snap-fit-01'}],
  tick: [{id: 'tick-soft-01', v: 0.24}, {id: 'tick-core-01', v: 0.28}],
  loi: [{id: 'drum-subtle-01', v: 0.25}],
  'chuyen-canh': [{id: 'swoosh-core-01', v: 0.24}, {id: 'light-sweep-01', v: 0.22}],
  song: [{id: 'charge-hum-01', v: 0.14}],
  nhan: [{id: 'write-pencil-01', v: 0.12}, {id: 'hard-pop-01', v: 0.16}],
  'con-so': [{id: 'thump-soft-01', v: 0.3}],
  xong: [{id: 'chime-02'}],
};

export type SfxCue = {t: number; role: Role; id?: string; v?: number};

/** Danh sách mốc theo vai trò (đã sắp xếp theo thời gian). Cue có `id` riêng thì bỏ qua bảng vai trò. */
export const sfxCues = ({ticks, fails, pills}: {ticks: number[]; fails: number[]; pills: number[]}): SfxCue[] => {
  const last = Math.max(...ticks);
  // câu cuối s15 nhắc "ung thư phổi": mọi tiếng vui phải cách ít nhất 2 giây
  const afterCancer = Math.max(S(16), T.ung + 2.4);
  const cues: SfxCue[] = [
    {t: 0.3, role: 'chuyen-canh'},
    {t: T.design - 1.9, role: 'song', id: 'riser-soft-01', v: 0.2},
    ...[T.b1, T.b2, T.b3, T.b4, T.b5, T.b6, T.b7].map((t) => ({t, role: 'ban-moi' as Role})),
    {t: T.trachea, role: 'bo-phan', id: 'snap-fit-01', v: 0.34},
    {t: T.enter, role: 'song', id: 'heartbeat-soft-01', v: 0.18},
    {t: T.b2 + 0.7, role: 'bo-phan', id: 'glass-metal-01', v: 0.3},
    {t: T.branch - 0.3, role: 'song', id: 'charge-hum-01', v: 0.16},
    {t: T.bronchiole, role: 'bo-phan', id: 'glass-metal-01', v: 0.26},
    {t: E(4) - 1.2, role: 'bo-phan', id: 'snap-fit-01', v: 0.3},
    {t: T.b4 - 0.1, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.26},
    {t: T.oxy, role: 'song', id: 'charge-hum-01', v: 0.14},
    {t: E(5) + 0.1, role: 'chuyen-canh', id: 'light-sweep-01', v: 0.22},
    {t: T.pleura, role: 'bo-phan', id: 'glass-metal-01', v: 0.3},
    {t: T.fluid - 0.8, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.22},
    {t: T.dia, role: 'bo-phan', id: 'snap-fit-01', v: 0.34},
    {t: T.pull, role: 'song', id: 'heartbeat-soft-01', v: 0.2},
    {t: S(8) + 0.1, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.26},
    {t: T.cilia, role: 'bo-phan', id: 'glass-metal-01', v: 0.26},
    {t: T.push, role: 'song', id: 'charge-hum-01', v: 0.14},
    {t: T.done, role: 'xong', id: 'chime-02'},
    {t: T.done + 0.3, role: 'xong', id: 'sparkle-02', v: 0.26},
    {t: T.n12 - 0.4, role: 'con-so'},
    {t: T.n17 - 0.45, role: 'con-so'},
    {t: T.n70 - 0.45, role: 'con-so'},
    {t: T.n3 - 0.45, role: 'con-so', v: 0.22},
    {t: T.n50 - 0.45, role: 'con-so', v: 0.22},
    {t: T.regrow - 0.3, role: 'xong', id: 'chime-soft-01', v: 0.26},
    {t: S(15) - 0.5, role: 'xong', id: 'harp-sweep-01', v: 0.22},
    {t: afterCancer, role: 'xong', id: 'swell-heaven-01', v: 0.3},
    {t: afterCancer + 0.25, role: 'xong', id: 'chime-soft-01', v: 0.28},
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
