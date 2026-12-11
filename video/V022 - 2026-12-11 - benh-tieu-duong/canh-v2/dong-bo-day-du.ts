/* Đồng bộ phần đã dựng của bản thử (Phố tế bào s1-s5, Bàn giấy s6-s8) sang timeline BẢN ĐẦY ĐỦ.
   Hai phần này vẽ theo mốc giây của bản thử (canh/moc.ts) rồi dời bằng một độ lệch hằng. Cách đó chỉ đúng khi lời đọc và khoảng nghỉ trong từng đoạn y hệt giữa hai timeline;
   kiemDongBo() kiểm điều đó chữ theo chữ (có test, dong-bo-day-du.test.ts), nên nếu giọng/nghỉ được dựng lại và lệch thì test báo ngay thay vì hình lệch tiếng âm thầm.
   Mốc của bản đầy đủ lấy ở moc-day-du.ts (tra theo mã cảnh). */
import {FPS} from '../../src/timeline';
import {timeline as thu} from '../canh/moc';
import {GIAY_BAT_DAU} from './ban-giay-hang';
import {T_HET_PHO} from './may-quay';
import {canh, chuongs, timelineDayDu} from './moc-day-du';

const tim = (tl: {scenes: {id: string; start: number}[]}, id: string) => {
  const s = tl.scenes.find((x) => x.id === id);
  if (!s) throw new Error(`Không có cảnh ${id}`);
  return s;
};

/** Độ lệch giây giữa bản đầy đủ và bản thử cho phần phố (s1-s5): s1 bắt đầu ở 0 trong bản thử */
export const LECH_PHO = tim(timelineDayDu, 's1').start - tim(thu, 's1').start;
/** Độ lệch giây cho phần bàn giấy (s6-s8) */
export const LECH_BAN_GIAY = tim(timelineDayDu, 's6').start - tim(thu, 's6').start;

/** Khung (trong video đầy đủ) mà giây 0 của phần phố rơi vào: đầu Chương 1, đúng chỗ phát giọng s1 (làm tròn như Mix làm với giọng) */
export const KHUNG_BAT_DAU_PHO = Math.round(canh.find((c) => c.id === 's1')!.batDau * FPS);
/** Khung mà giây 41,5 của bản thử (điểm nối bàn giấy) rơi vào: đầu s6 trừ phần 41,51 - 41,5 của bản thử */
export const KHUNG_BAT_DAU_BAN_GIAY = Math.round((tim(timelineDayDu, 's6').start - (tim(thu, 's6').start - GIAY_BAT_DAU)) * FPS);

const EPS = 0.0005;
const lamTron = (x: number) => Math.round(x * 1000) / 1000;

/** So từng chữ và từng mốc cảnh của các cảnh `ids` giữa hai timeline với độ lệch `lech`; trả về danh sách lỗi (rỗng = đồng bộ) */
export const kiemDongBoCanh = (ids: string[], lech: number): string[] => {
  const loi: string[] = [];
  for (const id of ids) {
    const a = tim(thu, id) as (typeof thu.scenes)[number];
    const b = tim(timelineDayDu, id) as (typeof timelineDayDu.scenes)[number];
    if (Math.abs(b.start - a.start - lech) > EPS) loi.push(`${id}: start lệch ${lamTron(b.start - a.start)} thay vì ${lamTron(lech)}`);
    if (Math.abs(b.dur - a.dur) > EPS) loi.push(`${id}: dur ${a.dur} khác ${b.dur}`);
    if ((a.nghiSau ?? 0) !== (b.nghiSau ?? 0)) loi.push(`${id}: nghiSau ${a.nghiSau ?? 0} khác ${b.nghiSau ?? 0}`);
    if (a.words.length !== b.words.length) {
      loi.push(`${id}: số chữ ${a.words.length} khác ${b.words.length}`);
      continue;
    }
    a.words.forEach((w, i) => {
      const v = b.words[i];
      if (w.text !== v.text) loi.push(`${id}[${i}]: chữ "${w.text}" khác "${v.text}"`);
      if (Math.abs(v.t0 - w.t0 - lech) > EPS || Math.abs(v.t1 - w.t1 - lech) > EPS) loi.push(`${id}[${i}] "${w.text}": mốc lệch`);
    });
  }
  return loi;
};

/** Phố chạy 41,5 s (T_HET_PHO) từ đầu Chương 1 và phải hết đúng lúc Chương 2 bắt đầu (cảnh phố co thành hình trên tờ giấy rồi nối vào bàn giấy) */
export const kiemNoiChuong = (): string[] => {
  const het = KHUNG_BAT_DAU_PHO + Math.round(T_HET_PHO * FPS);
  const ch2 = Math.round(chuongs[2].start * FPS);
  return het === ch2 ? [] : [`phố hết ở khung ${het} nhưng Chương 2 bắt đầu ở khung ${ch2}`];
};

/** Kiểm cả hai đoạn: phố s1-s5 (một độ lệch), bàn giấy s6-s8 (một độ lệch khác) và điểm nối giữa Chương 1 và Chương 2 */
export const kiemDongBo = (): string[] => [...kiemDongBoCanh(['s1', 's2', 's3', 's4', 's5'], LECH_PHO), ...kiemDongBoCanh(['s6', 's7', 's8'], LECH_BAN_GIAY), ...kiemNoiChuong()];
