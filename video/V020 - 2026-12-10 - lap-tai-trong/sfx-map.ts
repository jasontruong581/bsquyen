/* Bản đồ nhạc và hiệu ứng âm thanh (SFX) của V020, tách riêng khỏi hình: muốn đổi bộ âm thanh chỉ cần sửa MUSIC, MUSIC_END, SFX_BY_ROLE (id trong
   public/sfx/danh-muc-sfx.json; bỏ `v` thì lấy mức gợi ý của catalog) hoặc các cue bên dưới; không phải đụng tới hình. Mỗi cue gắn với một mốc thời gian lấy từ
   giờ đọc thật (moc.ts), nên đổi giọng thì mốc tự dời theo. Nhiều id cho một vai trò thì luân phiên theo thứ tự xuất hiện để không lặp một tiếng.
   Quy tắc chọn: docs/video-nhac-sfx.md. Không dùng hope-piano và 8 SFX cũ (whoosh-02, pop-01, pop-03, click-01, ping-01, ding-01, splash-01, riser-01).
   Vai trò:
   - ban-moi    : tiêu đề "Bản N" hiện ra (7 lần)
   - bo-phan    : một bộ phận mới được lắp (màng nhĩ, ba xương, ốc tai, ống bán khuyên, dây thần kinh, não)
   - tick       : một ô trong hộp "TAI CẦN" được đánh dấu xong
   - loi        : một ô bị đánh dấu chưa đạt
   - chuyen-canh: máy quay bay đi (vào mô hình phóng to và quay ra) hoặc đổi cảnh lớn
   - song       : sóng âm bắt đầu chạy / dịch gợn trong ốc tai / tín hiệu điện bắt đầu chạy dọc dây
   - nhan       : nhãn có đường chỉ hiện ra (rất nhỏ)
   - con-so     : thẻ số liệu hiện (70, 85, hơn 1 tỷ)
   - xong       : lắp xong (Xong rồi!), "nghe được", sang phần khuyến nghị khám và màn kết "Chúc mừng" */
import type {Sfx} from '../src/common/mix';
import {T, S, E} from './canh-3d/moc';
import {STAGE_WINDOWS} from './canh-3d/trang-thai';

/** Nhạc nền: bài chính cả video, bài kết vào dần từ cảnh "Lưu ý khi đi khám" (mốc thật của lời đọc). */
export const MUSIC = 'pop-06';
export const MUSIC_END = 'just-keep-walking';
export const MUSIC_END_AT = S(14) - 0.4;

type Role = 'ban-moi' | 'bo-phan' | 'tick' | 'loi' | 'chuyen-canh' | 'song' | 'nhan' | 'con-so' | 'xong';
type Pick = {id: string; v?: number};
export const SFX_BY_ROLE: Record<Role, Pick[]> = {
  'ban-moi': [{id: 'window-open-01'}, {id: 'light-sweep-01'}],
  'bo-phan': [{id: 'snap-fit-01'}, {id: 'glass-clink-01', v: 0.28}],
  tick: [{id: 'tick-core-01', v: 0.28}, {id: 'tick-soft-01', v: 0.24}],
  loi: [{id: 'drum-subtle-01', v: 0.25}],
  'chuyen-canh': [{id: 'swoosh-core-01', v: 0.24}],
  song: [{id: 'charge-hum-01', v: 0.16}],
  nhan: [{id: 'hard-pop-01', v: 0.16}, {id: 'write-pencil-01', v: 0.12}],
  'con-so': [{id: 'thump-soft-01'}],
  xong: [{id: 'chime-02'}],
};

export type SfxCue = {t: number; role: Role; id?: string; v?: number};

/** Danh sách mốc theo vai trò (đã sắp xếp theo thời gian). Cue có `id` riêng thì bỏ qua bảng vai trò. */
export const sfxCues = ({ticks, fails, pills}: {ticks: number[]; fails: number[]; pills: number[]}): SfxCue[] => {
  const cues: SfxCue[] = [
    {t: 0.3, role: 'chuyen-canh'},
    {t: T.design - 1.9, role: 'song', id: 'riser-soft-01', v: 0.2},
    ...[T.b1, T.b2, T.b3, T.b4, T.b5, T.b6, T.b7].map((t) => ({t, role: 'ban-moi' as Role})),
    {t: T.drum, role: 'bo-phan', id: 'snap-fit-01'},
    {t: T.malleus, role: 'bo-phan', id: 'glass-clink-01', v: 0.28},
    {t: T.incus, role: 'bo-phan', id: 'glass-clink-01', v: 0.24},
    {t: T.stapes, role: 'bo-phan', id: 'glass-clink-01', v: 0.2},
    {t: T.coch, role: 'bo-phan', id: 'glass-metal-01'},
    {t: T.loops, role: 'bo-phan', id: 'snap-fit-01'},
    {t: T.nerve, role: 'bo-phan', id: 'snap-fit-01', v: 0.3},
    {t: T.brain - 0.3, role: 'bo-phan', id: 'power-up-01', v: 0.26},
    ...[T.enter, T.wave2, T.chain, T.ripple, T.carry].map((t) => ({t, role: 'song' as Role})),
    {t: T.pCanal - 0.3, role: 'song'},
    {t: STAGE_WINDOWS[0][0] + 0.1, role: 'chuyen-canh'},
    {t: STAGE_WINDOWS[0][1] - 0.55, role: 'chuyen-canh'},
    {t: STAGE_WINDOWS[1][0] + 0.1, role: 'chuyen-canh'},
    {t: STAGE_WINDOWS[1][1] - 0.3, role: 'chuyen-canh'},
    {t: T.nerve - 0.4, role: 'chuyen-canh'},
    {t: T.done, role: 'xong', id: 'chime-02'},
    {t: T.done + 0.3, role: 'xong', id: 'sparkle-02', v: 0.26},
    {t: T.hear, role: 'xong', id: 'sparkle-01', v: 0.26},
    {t: T.n70 - 0.4, role: 'con-so'},
    {t: T.n85 - 0.6, role: 'con-so', v: 0.36},
    {t: T.n1 - 0.5, role: 'con-so', id: 'drum-subtle-01', v: 0.4},
    {t: S(14) - 0.3, role: 'xong', id: 'harp-sweep-01', v: 0.26},
    {t: S(16), role: 'xong', id: 'swell-heaven-01', v: 0.3},
    {t: S(16) + 0.25, role: 'xong', id: 'chime-soft-01', v: 0.28},
    ...ticks.map((t) => ({t, role: 'tick' as Role})),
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
