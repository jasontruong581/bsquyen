/* Bản đồ nhạc và hiệu ứng âm thanh (SFX) của V031, tách riêng khỏi hình: muốn đổi bộ âm thanh chỉ cần sửa MUSIC, MUSIC_END, SFX_BY_ROLE (id trong
   public/sfx/danh-muc-sfx.json; bỏ `v` thì lấy mức gợi ý của catalog) hoặc các cue bên dưới; không phải đụng tới hình. Mỗi cue gắn với một mốc thời gian lấy từ
   giờ đọc thật (moc.ts), nên đổi giọng thì mốc tự dời theo. Nhiều id cho một vai trò thì luân phiên theo thứ tự xuất hiện để không lặp một tiếng.
   Quy tắc chọn: docs/video-nhac-sfx.md. Không dùng hope-piano và 8 SFX cũ (whoosh-02, pop-01, pop-03, click-01, ping-01, ding-01, splash-01, riser-01).
   Vai trò:
   - ban-moi    : tiêu đề "Bản N" hiện ra (7 lần)
   - bo-phan    : một bộ phận mới được lắp
   - tick       : một ô trong hộp "CỔ HỌNG" được đánh dấu xong
   - chuyen-canh: đổi cảnh lớn hoặc chuyển động mạnh (nắp lật, cú ho)
   - song       : dòng hạt bắt đầu chạy (nhu động)
   - nhan       : nhãn có đường chỉ hiện ra (rất nhỏ)
   - con-so     : thẻ số liệu hiện (nhẹ)
   - xong       : lắp xong (Xong rồi!), màn kết "Chúc mừng" (không có hiệu ứng vui quanh đoạn khuyến nghị đi khám và gọi cấp cứu) */
import type {Sfx} from '../src/common/mix';
import {T, S, E} from './canh-3d/moc';

/** Nhạc nền: một bài pad nhẹ suốt video (giải thích, không tranh với giọng), bài kết sáng chỉ vào ở đoạn "Chúc mừng" (không chạy dưới đoạn nói về khó nuốt và nghẹn nặng). */
export const MUSIC = 'hazy-after-hours';
export const MUSIC_END = 'just-keep-walking';
export const MUSIC_END_AT = S(15) - 0.4;

type Role = 'ban-moi' | 'bo-phan' | 'tick' | 'chuyen-canh' | 'song' | 'nhan' | 'con-so' | 'xong';
type Pick = {id: string; v?: number};
export const SFX_BY_ROLE: Record<Role, Pick[]> = {
  'ban-moi': [{id: 'window-open-01', v: 0.3}, {id: 'light-sweep-01', v: 0.28}],
  'bo-phan': [{id: 'glass-clink-01', v: 0.3}, {id: 'snap-fit-01', v: 0.34}],
  tick: [{id: 'tick-soft-01', v: 0.24}, {id: 'tick-core-01', v: 0.28}],
  'chuyen-canh': [{id: 'swoosh-core-01', v: 0.24}],
  song: [{id: 'charge-hum-01', v: 0.14}],
  nhan: [{id: 'write-pencil-01', v: 0.12}, {id: 'hard-pop-01', v: 0.15}],
  'con-so': [{id: 'thump-soft-01', v: 0.28}],
  xong: [{id: 'chime-02'}],
};

export type SfxCue = {t: number; role: Role; id?: string; v?: number};

/** Danh sách mốc theo vai trò (đã sắp xếp theo thời gian). Cue có `id` riêng thì bỏ qua bảng vai trò. */
export const sfxCues = ({ticks, pills}: {ticks: number[]; pills: number[]}): SfxCue[] => {
  const last = Math.max(...ticks);
  const cues: SfxCue[] = [
    {t: 0.3, role: 'chuyen-canh'},
    {t: T.design - 0.9, role: 'song', id: 'riser-soft-01', v: 0.2},
    ...[T.b1, T.b2, T.b3, T.b4, T.b5, T.b6, T.b7].map((t) => ({t, role: 'ban-moi' as Role})),
    ...[T.mouth, T.tongue, T.palate, T.pharynx, T.epi, T.larynx, T.cords, T.trachea, T.lungs, T.esoph, T.stomach].map((t) => ({t: t + 0.05, role: 'bo-phan' as Role})),
    {t: T.flip, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.22},
    {t: T.wave, role: 'song'},
    {t: T.coughOut - 0.05, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.26},
    {t: T.done, role: 'xong', id: 'chime-02', v: 0.3},
    {t: T.done + 0.3, role: 'xong', id: 'sparkle-02', v: 0.26},
    {t: T.n500 - 0.4, role: 'con-so'},
    {t: T.pause - 0.45, role: 'con-so', v: 0.22},
    {t: S(15) - 0.3, role: 'xong', id: 'harp-sweep-01', v: 0.22},
    {t: S(15), role: 'xong', id: 'swell-heaven-01', v: 0.3},
    {t: S(15) + 0.25, role: 'xong', id: 'chime-soft-01', v: 0.28},
    ...ticks.map((t) => (t === last ? {t, role: 'tick' as Role, id: 'levelup-01', v: 0.28} : {t, role: 'tick' as Role})),
    ...pills.map((t) => ({t, role: 'nhan' as Role})),
  ];
  return cues.sort((a, b) => a.t - b.t);
};

/** Cue không có `id` riêng luân phiên các id của vai trò theo thứ tự thời gian. */
export const buildSfx = (o: {ticks: number[]; pills: number[]}): Sfx[] => {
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
