/* Mốc theo lời đọc cho video dài: đổi một timeline.json (từng chữ) thành danh sách cảnh, danh sách chữ và hàm tra mốc theo giây tuyệt đối.
   Hàm thuần, không đọc file: mỗi video dài tự nạp timeline.json rồi gọi dungMocTheoLoi (xem V022 canh-v2/moc-day-du.ts).
   Khác makeTimeline (src/timeline.ts, tra theo số thứ tự cảnh): ở đây tra theo mã cảnh ("c5-2", "s7") nên thêm/bớt cảnh không làm lệch mốc. */
import {FPS, type Timeline} from '../timeline';

export type CanhMoc = {
  id: string;
  /** Tên chương nếu đây là cảnh đầu chương */
  chuong?: string;
  /** Giây tuyệt đối: lời đọc của cảnh bắt đầu */
  batDau: number;
  /** Giây tuyệt đối: lời đọc của cảnh hết */
  ketThuc: number;
  /** Giây nghỉ thêm sau cảnh (cuối chương), 0 nếu không có */
  nghiSau: number;
  /** Giây tuyệt đối: lúc cảnh kế bắt đầu (hoặc hết video với cảnh cuối), tức cảnh "chiếm" màn hình tới đây */
  hetCanh: number;
};

export type TuMoc = {
  /** Chỉ mục chữ trong cảnh, từ 0 */
  chiSo: number;
  /** Chữ hiển thị (kèm dấu câu) */
  chu: string;
  /** Giây tuyệt đối */
  t0: number;
  t1: number;
};

const lamTron = (x: number) => +x.toFixed(3);

/** Chữ thường, bỏ dấu câu, giữ chữ cái và số (cùng cách với makeTimeline.W) */
export const chuanHoa = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');

/** Giây tuyệt đối -> số khung (làm tròn) */
export const sangKhung = (giay: number, fps: number = FPS) => Math.round(giay * fps);

export function dungMocTheoLoi(tl: Timeline) {
  const canh: CanhMoc[] = tl.scenes.map((s, i) => {
    const ke = tl.scenes[i + 1];
    const c: CanhMoc = {
      id: s.id,
      batDau: lamTron(s.start),
      ketThuc: lamTron(s.start + s.dur),
      nghiSau: s.nghiSau ?? 0,
      hetCanh: lamTron(ke ? ke.start : tl.total),
    };
    if (s.chuong !== undefined) c.chuong = s.chuong;
    return c;
  });

  const theoId = new Map(tl.scenes.map((s) => [s.id, s]));
  const lay = (id: string) => {
    const s = theoId.get(id);
    if (!s) throw new Error(`Không có cảnh "${id}". Các cảnh: ${tl.scenes.map((x) => x.id).join(', ')}`);
    return s;
  };

  /** Danh sách chữ của một cảnh với mốc giây tuyệt đối */
  const tu = (id: string): TuMoc[] => lay(id).words.map((w, chiSo) => ({chiSo, chu: w.text, t0: lamTron(w.t0), t1: lamTron(w.t1)}));

  /**
   * Giây tuyệt đối chữ bắt đầu một cụm trong cảnh.
   * - số: chỉ mục chữ (từ 0), trả t0 của chữ đó
   * - chữ: cụm một hay nhiều chữ liền nhau, mỗi chữ khớp phần đầu của chữ hiển thị (bỏ dấu câu, không phân biệt hoa thường), vd "tiểu đường" hay "126";
   *   `lanThu` (từ 0) chọn lần xuất hiện thứ mấy khi cụm lặp lại.
   */
  const tuKhoa = (id: string, khoa: string | number, lanThu = 0): number => {
    const words = lay(id).words;
    if (typeof khoa === 'number') {
      if (!Number.isInteger(khoa) || khoa < 0 || khoa >= words.length) throw new Error(`Cảnh ${id}: chỉ mục chữ ${khoa} ngoài khoảng 0..${words.length - 1}`);
      return lamTron(words[khoa].t0);
    }
    const cum = khoa.split(/\s+/).map(chuanHoa).filter(Boolean);
    if (!cum.length) throw new Error(`Cảnh ${id}: cụm từ khoá rỗng`);
    let thay = 0;
    for (let i = 0; i + cum.length <= words.length; i++) {
      if (cum.every((c, j) => chuanHoa(words[i + j].text).startsWith(c))) {
        if (thay === lanThu) return lamTron(words[i].t0);
        thay++;
      }
    }
    throw new Error(`Cảnh ${id}: không có cụm "${khoa}"${lanThu ? ` lần thứ ${lanThu + 1}` : ''}`);
  };

  /** Cảnh đang nói (hoặc đang nghỉ sau cảnh) ở giây tuyệt đối t; trước cảnh đầu trả cảnh đầu */
  const canhTai = (t: number): CanhMoc => {
    let hit = canh[0];
    for (const c of canh) if (c.batDau <= t) hit = c;
    return hit;
  };

  return {canh, tu, tuKhoa, canhTai, sangKhung, tong: tl.total, chuongs: tl.chuongs ?? []};
}
