/* V069, chương 0 (Mở đầu) và chương 1 (Ung thư phổi là gì, và con số). Chủ đề ung thư: giọng điệu nghiêm, SFX nhẹ, không SFX ở cảnh số liệu.
   Hình đổi theo nhịp trong nhip.ts; ở đây chỉ có lớp thẻ chữ (cột trái, ảnh rõ bên phải). Cảnh NGHIÊM (không SFX, máy chậm): c0-1, c1-1, c1-2, c1-4, c1-5. */
import {Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {DanhSachTick} from './thanh-phan';
import {Canh, Chuong, CotThe, TheChu} from './chung';

/** Lớp riêng có thể tắt nếu bác sĩ muốn đổi số Việt Nam (c1-5) */
const HIEN_SO_VIET_NAM = true;

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    <Canh t={t} id="c0-1">
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Ung thư phổi là gì?" />
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c0-1', 'tránh'), icon: 'khienBaoVe', text: 'Tránh nguyên nhân'},
          {tu: W('c0-1', 'phát'), icon: 'mayCT', text: 'Phát hiện sớm ở nhóm nguy cơ cao'},
          {tu: W('c0-1', 'điều'), icon: 'bacSi', text: 'Điều trị: ngày càng nhiều lựa chọn', sang: true},
        ]}
      />
    </Canh>

    <Canh t={t} id="c0-2">
      <DanhSachTick
        t={t}
        x={60}
        y={150}
        w={960}
        co={36}
        tieuDe="Video này trả lời"
        dong={[
          {text: 'Bắt đầu từ đâu?', t: W('c0-2', 'ung'), bieuTuong: 'phoi'},
          {text: 'Ai có nguy cơ?', t: W('c0-2', 'ai'), bieuTuong: 'nguoi'},
          {text: 'Dấu hiệu?', t: W('c0-2', 'dấu'), bieuTuong: 'canhBao'},
          {text: 'Ai nên tầm soát?', t: W('c0-2', 'ai', 1), bieuTuong: 'mayCT'},
          {text: 'Chẩn đoán, điều trị?', t: W('c0-2', 'chẩn'), bieuTuong: 'ongNghiem'},
        ]}
      />
    </Canh>

    <Canh t={t} id="c0-3">
      <CotThe
        t={t}
        y={170}
        gap={24}
        muc={[
          {tu: W('c0-3', 'các'), icon: 'canhBao', text: 'Ho và các dấu hiệu khác thường có nguyên nhân thông thường'},
          {tu: W('c0-3', 'phần'), icon: 'khienBaoVe', text: 'Phần lớn người bị ho không bị ung thư phổi', sang: true, co: 42},
        ]}
      />
    </Canh>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => (
  <>
    <Canh t={t} id="c1-1">
      <Chuong t={t} id="c1-1" so={1} />
      <TheChu t={t} tu={S('c1-1') + 0.4} y={170} icon="phoi" text="Tế bào ở phổi hoặc phế quản thay đổi" />
    </Canh>

    <Canh t={t} id="c1-2">
      <CotThe
        t={t}
        y={150}
        gap={22}
        co={46}
        muc={[
          {tu: W('c1-2', 'không'), icon: 'phoi', text: 'Không tế bào nhỏ', phu: 'khoảng 80–85%', tuPhu: W('c1-2', 'tám')},
          {tu: W('c1-2', 'tế bào nhỏ', 1), icon: 'phoi', text: 'Tế bào nhỏ', phu: 'khoảng 10–15%', tuPhu: W('c1-2', 'mười')},
          {tu: W('c1-2', 'loại'), icon: 'nguoi', text: 'Biểu mô tuyến: hay gặp nhất ở người không hút thuốc', sang: true, co: 38},
        ]}
      />
      <Nguon t={t} tu={S('c1-2') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Canh>

    {/* c1-4 NGHIÊM: số thế giới, hai thẻ nối tiếp, chữ hiện chậm */}
    <Canh t={t} id="c1-4">
      <SoLon t={t} tu={S('c1-4') + 0.4} den={W('c1-4', 'và hơn') - 0.15} so="hơn 2,6 triệu" moTa="ca ung thư phổi mới trên thế giới" phu="ước tính GLOBOCAN 2024" x={70} y={160} w={980} co={110} />
      <SoLon t={t} tu={W('c1-4', 'và hơn')} so="hơn 1,8 triệu" moTa="ca tử vong do ung thư phổi" phu="ước tính GLOBOCAN 2024" x={70} y={160} w={980} co={110} />
      <TheChu t={t} tu={W('c1-4', 'cả')} y={600} icon="canhBao" text="Cả hai đều đứng đầu trong các loại ung thư" />
      <Nguon t={t} tu={S('c1-4') + 1} text="GLOBOCAN 2024, IARC (WHO)" />
    </Canh>

    {/* c1-5 NGHIÊM: số Việt Nam, làm thành lớp riêng (HIEN_SO_VIET_NAM) */}
    <Canh t={t} id="c1-5">
      {HIEN_SO_VIET_NAM && (
        <>
          <SoLon t={t} tu={S('c1-5') + 0.4} den={W('c1-5', 'và khoảng') - 0.15} so="khoảng 23.000" moTa="ca ung thư phổi mới ở Việt Nam, đứng thứ hai sau ung thư vú" phu="ước tính năm 2024" x={70} y={150} w={980} co={110} />
          <SoLon t={t} tu={W('c1-5', 'và khoảng')} den={W('c1-5', 'ở nam') - 0.15} so="khoảng 21.300" moTa="ca tử vong do ung thư phổi, đứng đầu" phu="ước tính năm 2024" x={70} y={150} w={980} co={110} />
          <TheChu t={t} tu={W('c1-5', 'ở nam')} y={380} icon="nguoi" text="Ở nam giới, ung thư phổi đứng đầu về số ca mới" co={42} sang />
          <Nguon t={t} tu={S('c1-5') + 1} text="GLOBOCAN 2024, IARC (WHO)" />
        </>
      )}
    </Canh>

    <Canh t={t} id="c1-7">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c1-7', 'ở'), icon: 'tick', text: 'Hoa Kỳ: số ca mới và ca tử vong giảm dần', sang: true},
          {tu: W('c1-7', 'nhờ'), icon: 'thuocLa', gach: true, text: 'Ít người hút thuốc hơn'},
          {tu: W('c1-7', 'nhờ', 1), icon: 'mayCT', text: 'Phát hiện và điều trị tiến bộ'},
        ]}
      />
      <Nguon t={t} tu={W('c1-7', 'theo')} text="Hội Ung thư Hoa Kỳ" />
    </Canh>
  </>
);
