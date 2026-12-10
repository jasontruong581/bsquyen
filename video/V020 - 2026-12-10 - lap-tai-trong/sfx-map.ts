/* Bản đồ hiệu ứng âm thanh (SFX) của V020, tách riêng khỏi hình: muốn đổi bộ âm thanh chỉ cần sửa bảng SFX_FILES bên dưới (tên file và âm lượng theo vai trò),
   hoặc sửa MUSIC; không phải đụng tới hình. Mỗi vai trò gắn với một mốc thời gian lấy từ giờ đọc thật (moc.ts), nên đổi giọng thì mốc tự dời theo.
   Vai trò:
   - ban-moi    : tiêu đề "Bản N" hiện ra (7 lần)
   - bo-phan    : một bộ phận mới được lắp (màng nhĩ, ba xương, ốc tai, ống bán khuyên, dây thần kinh, não)
   - tick       : một ô trong hộp "TAI CẦN" được đánh dấu xong
   - loi        : một ô bị đánh dấu chưa đạt
   - chuyen-canh: máy quay bay đi (vào mô hình phóng to và quay ra) hoặc đổi cảnh lớn
   - song       : sóng âm bắt đầu chạy / dịch gợn trong ốc tai / tín hiệu điện bắt đầu chạy dọc dây
   - nhan       : nhãn có đường chỉ hiện ra (rất nhỏ)
   - con-so     : thẻ số liệu hiện (70, 85, hơn 1 tỷ)
   - xong       : lắp xong (Xong rồi!), "nghe được", và màn kết "Chúc mừng" */
import type {Sfx} from '../src/common/mix';
import {T, S, E} from './canh-3d/moc';
import {STAGE_WINDOWS} from './canh-3d/trang-thai';

export const MUSIC = 'music/hope-piano.mp3';

type Role = 'ban-moi' | 'bo-phan' | 'tick' | 'loi' | 'chuyen-canh' | 'song' | 'nhan' | 'con-so' | 'xong';
export const SFX_FILES: Record<Role, {src: string; v: number}> = {
  'ban-moi': {src: 'sfx/pop-03.wav', v: 0.25},
  'bo-phan': {src: 'sfx/pop-01.wav', v: 0.22},
  tick: {src: 'sfx/pop-01.wav', v: 0.16},
  loi: {src: 'sfx/click-01.wav', v: 0.2},
  'chuyen-canh': {src: 'sfx/whoosh-02.wav', v: 0.2},
  song: {src: 'sfx/riser-01.wav', v: 0.13},
  nhan: {src: 'sfx/pop-01.wav', v: 0.1},
  'con-so': {src: 'sfx/ping-01.wav', v: 0.18},
  xong: {src: 'sfx/ding-01.wav', v: 0.3},
};

export type SfxCue = {t: number; role: Role};

/** Danh sách mốc theo vai trò (đã sắp xếp theo thời gian) */
export const sfxCues = ({ticks, fails, pills}: {ticks: number[]; fails: number[]; pills: number[]}): SfxCue[] => {
  const cues: SfxCue[] = [
    {t: 0.3, role: 'chuyen-canh'},
    {t: 0.6, role: 'song'},
    ...[T.b1, T.b2, T.b3, T.b4, T.b5, T.b6, T.b7].map((t) => ({t, role: 'ban-moi' as Role})),
    ...[T.drum, T.malleus, T.incus, T.stapes, T.coch, T.loops, T.nerve, T.brain - 0.3].map((t) => ({t, role: 'bo-phan' as Role})),
    ...[T.enter, T.wave2, T.chain, T.ripple, T.carry].map((t) => ({t, role: 'song' as Role})),
    {t: T.pCanal - 0.3, role: 'song'},
    {t: STAGE_WINDOWS[0][0] + 0.1, role: 'chuyen-canh'},
    {t: STAGE_WINDOWS[0][1] - 0.25, role: 'chuyen-canh'},
    {t: STAGE_WINDOWS[1][0] + 0.1, role: 'chuyen-canh'},
    {t: STAGE_WINDOWS[1][1] - 0.3, role: 'chuyen-canh'},
    {t: T.nerve - 0.4, role: 'chuyen-canh'},
    {t: T.done, role: 'xong'},
    {t: T.hear, role: 'xong'},
    {t: T.n70 - 0.4, role: 'con-so'},
    {t: T.n85 - 0.6, role: 'con-so'},
    {t: T.n1 - 0.5, role: 'con-so'},
    {t: S(16), role: 'xong'},
    ...ticks.map((t) => ({t, role: 'tick' as Role})),
    ...fails.map((t) => ({t, role: 'loi' as Role})),
    ...pills.map((t) => ({t, role: 'nhan' as Role})),
  ];
  return cues.sort((a, b) => a.t - b.t);
};

export const buildSfx = (o: {ticks: number[]; fails: number[]; pills: number[]}): Sfx[] => sfxCues(o).map((c) => ({t: c.t, src: SFX_FILES[c.role].src, v: SFX_FILES[c.role].v}));

export const _end = E;


