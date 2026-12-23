/* Bản đồ nhạc và hiệu ứng âm thanh (SFX) của V040, tách riêng khỏi hình: muốn đổi bộ âm thanh chỉ cần sửa MUSIC, MUSIC_END, SFX_BY_ROLE (id trong
   public/sfx/danh-muc-sfx.json; bỏ `v` thì lấy mức gợi ý của catalog) hoặc các cue bên dưới; không phải đụng tới hình. Mỗi cue gắn với một mốc thời gian lấy từ
   giờ đọc thật (moc.ts), nên đổi giọng thì mốc tự dời theo. Nhiều id cho một vai trò thì luân phiên theo thứ tự xuất hiện để không lặp một tiếng.
   Quy tắc chọn: docs/video-nhac-sfx.md. Không dùng hope-piano và 8 SFX cũ (whoosh-02, pop-01, pop-03, click-01, ping-01, ding-01, splash-01, riser-01).
   Phần cảnh báo (s12 đến s14: đi khám, đi cấp cứu, hỏi bác sĩ) không có tiếng vui: chỉ nhãn rất nhỏ, không tick, không chime.
   Vai trò:
   - ban-moi    : tiêu đề "Bản N" hiện ra (6 lần)
   - bo-phan    : một bộ phận mới được lắp (lớp cơ, tuyến, lớp nhầy, mối nối...)
   - tick       : một ô trong hộp "DẠ DÀY CẦN" được đánh dấu xong
   - chuyen-canh: máy quay bay giữa cơ quan thật và lát cắt thành dạ dày
   - song       : axit, prostaglandin, dòng máu chuyển động
   - nhan       : nhãn có đường chỉ hiện ra (rất nhỏ)
   - con-so     : thẻ số liệu hiện (nhẹ)
   - xong       : lắp xong (Xong rồi!), quay lại câu hỏi và màn kết "Chúc mừng" */
import type {Sfx} from '../src/common/mix';
import {T, S} from './canh-3d/moc';

/** Nhạc nền: Mystery Bazaar (Kevin MacLeod, CC BY 4.0, ghi công ở caption) suốt video; bài kết Handel "La Paix" (CC0) chỉ vào ở đoạn "Chúc mừng". Cả hai là file trong public/music/. */
export const MUSIC = 'mystery-bazaar';
export const MUSIC_END = 'handel-la-paix';
export const MUSIC_END_AT = S(16) - 0.4;

type Role = 'ban-moi' | 'bo-phan' | 'tick' | 'chuyen-canh' | 'song' | 'nhan' | 'con-so' | 'xong';
type Pick = {id: string; v?: number};
export const SFX_BY_ROLE: Record<Role, Pick[]> = {
  'ban-moi': [{id: 'window-open-01', v: 0.3}, {id: 'light-sweep-01', v: 0.28}],
  'bo-phan': [{id: 'glass-metal-01', v: 0.3}, {id: 'snap-fit-01', v: 0.36}],
  tick: [{id: 'tick-soft-01', v: 0.24}, {id: 'tick-core-01', v: 0.26}],
  'chuyen-canh': [{id: 'swoosh-core-01', v: 0.24}, {id: 'light-sweep-01', v: 0.2}],
  song: [{id: 'charge-hum-01', v: 0.14}],
  nhan: [{id: 'write-pencil-01', v: 0.12}, {id: 'hard-pop-01', v: 0.14}],
  'con-so': [{id: 'thump-soft-01', v: 0.28}],
  xong: [{id: 'chime-02'}],
};

export type SfxCue = {t: number; role: Role; id?: string; v?: number};

/** Danh sách mốc theo vai trò (đã sắp xếp theo thời gian). Cue có `id` riêng thì bỏ qua bảng vai trò. */
export const sfxCues = ({ticks, pills}: {ticks: number[]; pills: number[]}): SfxCue[] => {
  const last = Math.max(...ticks);
  const warn = (t: number) => t >= S(12) - 0.2 && t < S(15) - 0.3; // vùng cảnh báo: không SFX vui, không nhãn
  const cues: SfxCue[] = [
    {t: 0.3, role: 'chuyen-canh'},
    {t: T.engineer - 0.2, role: 'song', id: 'riser-soft-01', v: 0.2},
    {t: T.wall - 0.4, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.26},
    ...[T.b1, T.b2, T.b3, T.b4, T.b5, T.b6].map((t) => ({t, role: 'ban-moi' as Role})),
    {t: T.four, role: 'bo-phan'},
    {t: T.obl, role: 'bo-phan', id: 'snap-fit-01', v: 0.32},
    {t: T.circ, role: 'bo-phan', id: 'snap-fit-01', v: 0.3},
    {t: T.lon, role: 'bo-phan', id: 'snap-fit-01', v: 0.3},
    {t: T.gland, role: 'bo-phan'},
    {t: T.hcl, role: 'song', id: 'charge-hum-01', v: 0.16},
    {t: T.mucus4, role: 'bo-phan'},
    {t: T.bic4, role: 'bo-phan'},
    {t: T.join5, role: 'bo-phan', id: 'snap-fit-01', v: 0.34},
    {t: T.stem6, role: 'bo-phan'},
    {t: T.push6, role: 'song', id: 'charge-hum-01', v: 0.14},
    {t: T.b6 + 0.5, role: 'bo-phan', id: 'glass-metal-01', v: 0.28},
    {t: T.blood7, role: 'song'},
    {t: T.done, role: 'xong', id: 'chime-02'},
    {t: T.done + 0.3, role: 'xong', id: 'sparkle-02', v: 0.26},
    {t: T.weaken9 - 0.3, role: 'con-so', id: 'thump-soft-01', v: 0.24},
    {t: T.block10, role: 'con-so', id: 'thump-soft-01', v: 0.22},
    {t: T.ulcer11 - 0.1, role: 'con-so', id: 'thump-soft-01', v: 0.24},
    {t: T.back15 - 0.5, role: 'chuyen-canh', id: 'swoosh-core-01', v: 0.24},
    {t: T.pg15, role: 'xong', id: 'harp-sweep-01', v: 0.22},
    {t: S(16), role: 'xong', id: 'swell-heaven-01', v: 0.3},
    {t: S(16) + 0.25, role: 'xong', id: 'chime-soft-01', v: 0.28},
    ...ticks.map((t) => (t === last ? {t, role: 'tick' as Role, id: 'levelup-01', v: 0.28} : {t, role: 'tick' as Role})),
    ...pills.filter((t) => !warn(t)).map((t) => ({t, role: 'nhan' as Role})),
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
