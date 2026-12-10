/* Ví dụ dùng bộ khung 16:9: một composition thử có đủ thành phần, dựng từ timeline giả (không cần giọng thật).
   Chụp khung: npx remotion still src/dai/vi-du-entry.tsx dai-vi-du <ra.png> --frame=<khung> --gl=angle
   (khung 75 = thẻ chương; 210 = ảnh + thẻ tên + ghi công + phụ đề; 450 = ba thẻ số liệu; 535 = phụ đề hai dòng đầy;
   1080 = mốc thời gian có con trỏ; 1275 = màn kết)
   Dùng làm mẫu: composition thật của video dài cũng có cấu trúc này (NenSang, các lớp theo giây, PhuDeNgang, ManKetNgang trên cùng). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../common/fonts';
import {FPS, type Timeline, type Word} from '../timeline';
import {AnhLichSu, DauThuongHieu, HangTheSoLieu, ManKetNgang, MocThoiGian, NenSang, PhuDeNgang, TheChuong, TheTen} from './index';

export const id = 'dai-vi-du';

/** Timeline giả: mỗi cảnh một câu, mỗi chữ 0,36 s */
const cau = (id: string, start: number, text: string) => {
  let t = start;
  const words: Word[] = text.split(' ').map((w) => {
    const x = {text: w, t0: +t.toFixed(3), t1: +(t + 0.33).toFixed(3)};
    t += 0.36;
    return x;
  });
  return {id, start, dur: +(t - start).toFixed(3), audio: '', words, labels: []};
};

export const timeline: Timeline = {
  total: 45,
  scenes: [
    cau('s1', 4.2, 'Năm 1922, Frederick Banting và Charles Best tiêm insulin cho một cậu bé mười ba tuổi.'),
    cau('s2', 12, 'Nghiệm pháp dung nạp glucose đo đường huyết lúc đói, rồi đo lại hai giờ sau khi uống nước đường, để biết cơ thể xử lý đường tốt đến đâu.'),
    cau('s3', 26, 'Từ giấy cói Ebers cho tới ngày nay, con người đã hiểu về bệnh tiểu đường như thế nào?'),
  ],
};

export const durationInFrames = Math.round(timeline.total * FPS);

/** Ảnh minh họa vẽ bằng mã (không phải ảnh thật), chỉ để thử khung và Ken Burns */
const ANH_THU = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><rect width="1200" height="900" fill="#e9dcc3"/><rect x="60" y="60" width="1080" height="780" fill="none" stroke="#9a7b4f" stroke-width="6"/>' +
    '<g fill="#9a7b4f"><rect x="160" y="170" width="880" height="26"/><rect x="160" y="250" width="760" height="26"/><rect x="160" y="330" width="840" height="26"/><rect x="160" y="410" width="700" height="26"/><rect x="160" y="490" width="800" height="26"/><circle cx="900" cy="680" r="90"/></g></svg>',
)}`;

export const ViDuDai = () => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill>
      <NenSang />
      <DauThuongHieu t={t} den={41} />
      {/* khối 1: chương, ảnh, thẻ tên */}
      <TheChuong t={t} at={0.5} so={1} ten="Chiếc chìa khóa mang tên insulin" />
      <AnhLichSu t={t} at={4} den={11.5} src={ANH_THU} kichThuocAnh={{w: 1200, h: 900}} ghiCong="Ảnh: minh họa vẽ bằng mã, chỉ để thử khung (không phải ảnh thật)" chuThich="Ảnh thử: giấy cói giả lập" minhHoa />
      <TheTen t={t} at={6} den={10.5} ten="Frederick Banting" phu="Canada · 1921" />
      {/* khối 2: ba thẻ ngưỡng */}
      <HangTheSoLieu
        t={t}
        at={12.5}
        den={25}
        cacThe={[
          {nhan: 'Đường huyết lúc đói', tienTo: '≥ ', giaTri: 126, donVi: 'mg/dL', ghiChu: 'sau ít nhất 8 giờ không ăn', nguon: 'Theo Hiệp hội Đái tháo đường Hoa Kỳ (ADA)'},
          {nhan: 'HbA1c', tienTo: '≥ ', giaTri: 6.5, thapPhan: 1, donVi: '%', ghiChu: 'trung bình khoảng 3 tháng', nguon: 'Theo Hiệp hội Đái tháo đường Hoa Kỳ (ADA)'},
          {nhan: 'Tiền tiểu đường (HbA1c)', giaTriChu: '5,7 – 6,4', donVi: '%', ghiChu: 'chưa tới ngưỡng tiểu đường', nguon: 'Theo Hiệp hội Đái tháo đường Hoa Kỳ (ADA)'},
        ]}
      />
      {/* khối 3: mốc thời gian trục gãy, con trỏ chạy theo lời */}
      <MocThoiGian
        t={t}
        at={26}
        den={40}
        doan={[
          {tu: -1550, den: 200, rong: 1},
          {tu: 1600, den: 2026, rong: 4},
        ]}
        conTro={[
          {t: 27, nam: -1550},
          {t: 29, nam: 150},
          {t: 31, nam: 1674},
          {t: 35, nam: 1922},
          {t: 38, nam: 2026},
        ]}
        moc={[
          {nam: -1550, nhan: 'Giấy cói Ebers'},
          {nam: 1674, nhan: 'Willis nếm nước tiểu'},
          {nam: 1869, nhan: 'Đảo Langerhans'},
          {nam: 1922, nhan: 'Insulin cứu cậu bé'},
          {nam: 2026, nhan: 'Hôm nay'},
        ]}
      />
      <PhuDeNgang t={t} tl={timeline} />
      <ManKetNgang t={t} at={41} loiKet="Hiểu đúng để sống chung" />
    </AbsoluteFill>
  );
};
