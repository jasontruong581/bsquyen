/* V067, chương 5 (Khi nào cần vào viện), chương 6 (Vắc-xin và phòng bệnh) và chương 7 (Lời kết).
   Cảnh NGHIÊM (không SFX, máy chậm): c5-4. Hình: nhip.ts. Thẻ chữ đặt thành cột bên trái, pixel khung 1920x1080. */
import {LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {tKet} from './nhip';
import {Anh, Chuong, Cot, DanhSachTick, The1} from './chung';

export {tKet};

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => (
  <>
    <Anh t={t} id="c5-1">
      <Chuong t={t} id="c5-1" so={5} />
      <Cot>
        <The1 t={t} tu={W('c5-1', 'nếu')} icon="canhBao" text="Có dấu hiệu cảnh báo hoặc bệnh nặng" co={38} sang />
        <The1 t={t} tu={W('c5-1', 'thuộc')} icon="khienBaoVe" text="Hoặc thuộc nhóm nguy cơ cao:" co={38} />
      </Cot>
      <LuoiThe
        t={t}
        cot={2}
        nhe
        kieu="ngang"
        co={32}
        cao={92}
        vung={{x: 70, y: 450, w: 840, h: 340}}
        muc={[
          {bieuTuong: 'nguoi', tieuDe: 'Phụ nữ mang thai', t: W('c5-1', 'phụ')},
          {bieuTuong: 'nguoi', tieuDe: 'Trẻ nhũ nhi', t: W('c5-1', 'trẻ')},
          {bieuTuong: 'tuoiGia', tieuDe: 'Từ 60 tuổi', t: W('c5-1', 'người từ')},
          {bieuTuong: 'nguoi', tieuDe: 'Thừa cân, béo phì', t: W('c5-1', 'thừa')},
          {bieuTuong: 'daDuong', tieuDe: 'Tiểu đường, tim mạch', t: W('c5-1', 'tiểu')},
          {bieuTuong: 'than', tieuDe: 'Bệnh thận mạn', t: W('c5-1', 'bệnh thận')},
        ]}
      />
      <Nguon t={t} tu={S('c5-1') + 1} text="Bộ Y tế, QĐ 3848/QĐ-BYT (2026)" />
    </Anh>

    <Anh t={t} id="c5-2">
      <SoLon t={t} tu={W('c5-2', 'từ')} so="3–5 lần" moTa="người cao tuổi nhập viện và tử vong cao hơn người trẻ" phu="hướng dẫn mới của Bộ Y tế, tháng 12/2026" x={70} y={170} w={860} co={110} />
      <Cot y={600}>
        <The1 t={t} tu={W('c5-2', 'nếu')} icon="bacSi" text="Thuộc nhóm này: đi khám sớm hơn, theo dõi sát hơn" co={34} sang />
      </Cot>
      <Nguon t={t} tu={W('c5-2', 'từ')} text="Bộ Y tế (hướng dẫn tháng 12/2026)" />
    </Anh>

    <Anh t={t} id="c5-3">
      <LuoiThe
        t={t}
        cot={2}
        nhe
        kieu="ngang"
        co={34}
        cao={110}
        vung={{x: 70, y: 600, w: 840, h: 250}}
        muc={[
          {bieuTuong: 'nhipTim', tieuDe: 'Mạch', t: W('c5-3', 'mạch')},
          {bieuTuong: 'huyetAp', tieuDe: 'Huyết áp', t: W('c5-3', 'huyết')},
          {bieuTuong: 'giot', tieuDe: 'Nước tiểu', t: W('c5-3', 'lượng', 1)},
          {bieuTuong: 'ongNghiem', tieuDe: 'Xét nghiệm máu', t: W('c5-3', 'xét')},
        ]}
      />
    </Anh>

    <Anh t={t} id="c5-4">
      <Cot>
        <The1 t={t} tu={S('c5-4') + 0.3} icon="canhBao" text="Sốc hoặc chảy máu nặng: điều trị tích cực, có thể ở khoa hồi sức" co={36} />
        <The1 t={t} tu={W('c5-4', 'điều cốt')} icon="tick" text="Điều cốt lõi: phát hiện sớm" co={42} sang />
      </Cot>
    </Anh>

    <Anh t={t} id="c5-5">
      <Cot>
        <The1 t={t} tu={W('c5-5', 'vào')} icon="tick" text="Vào viện không có nghĩa là hết cách" co={40} sang />
        <The1 t={t} tu={W('c5-5', 'nhập')} icon="xeCapCuu" text="Nhập viện sớm để bệnh không nặng thêm" co={38} />
      </Cot>
    </Anh>
  </>
);

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Anh t={t} id="c6-1">
      <Chuong t={t} id="c6-1" so={6} />
      <Cot w={760}>
        <The1 t={t} tu={W('c6-1', 'tránh')} icon="muoi" text="Tránh muỗi đốt" co={42} sang />
        <The1 t={t} tu={W('c6-1', 'diệt')} icon="giot" text="Diệt lăng quăng" co={42} />
      </Cot>
      <SoLon t={t} tu={W('c6-1', 'bộ')} so="10 phút" moTa="mỗi tuần để diệt lăng quăng (bọ gậy)" phu="lời kêu gọi của Bộ Y tế" x={70} y={450} w={860} co={110} />
    </Anh>

    <Anh t={t} id="c6-2">
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={860}
        co={34}
        tieuDe="Mười phút mỗi tuần"
        dong={[
          {text: 'Đậy kín hoặc thả cá vào lu, vại, thùng', t: W('c6-2', 'đậy'), bieuTuong: 'tick'},
          {text: 'Lật úp vật không dùng', t: W('c6-2', 'lật'), bieuTuong: 'tick'},
          {text: 'Thau rửa chum vại', t: W('c6-2', 'thau'), bieuTuong: 'giot'},
          {text: 'Thay nước bình hoa', t: W('c6-2', 'thay'), bieuTuong: 'loThuoc'},
          {text: 'Đổ nước chén kê chân tủ, máng xối, lốp xe', t: W('c6-2', 'đổ'), bieuTuong: 'xeMay'},
        ]}
      />
    </Anh>

    <Anh t={t} id="c6-3">
      <Cot>
        <The1 t={t} tu={W('c6-3', 'nằm')} icon="muoi" text="Ngủ nằm màn, cả ban ngày với trẻ nhỏ" co={36} sang />
        <The1 t={t} tu={W('c6-3', 'mặc')} icon="nguoi" text="Mặc quần áo dài tay" co={38} />
        <The1 t={t} tu={W('c6-3', 'dùng')} icon="thuoc" text="Kem hoặc thuốc xịt chống muỗi" co={38} />
        <The1 t={t} tu={W('c6-3', 'lắp')} icon="nha" text="Lưới chống muỗi ở cửa sổ, cửa ra vào" co={38} />
      </Cot>
    </Anh>

    <Anh t={t} id="c6-4">
      <Cot>
        <The1 t={t} tu={W('c6-4', 'đã')} icon="tick" text="Cấp phép tại Việt Nam từ năm 2024" co={38} sang />
        <The1 t={t} tu={W('c6-4', 'dành')} icon="nguoi" text="Dành cho người từ 4 tuổi trở lên" co={38} />
        <The1 t={t} tu={W('c6-4', 'tiêm')} icon="ongTiem" text="Tiêm 2 mũi, cách nhau 3 tháng" co={38} />
      </Cot>
      <Nguon t={t} tu={S('c6-4') + 1} text="Bộ Y tế; báo chí dẫn" />
    </Anh>

    <Anh t={t} id="c6-5">
      <Cot>
        <The1 t={t} tu={W('c6-5', 'bộ')} icon="khienBaoVe" text="Vắc-xin + diệt muỗi: hiệu quả nhất" co={40} sang />
        <The1 t={t} tu={W('c6-5', 'việc')} icon="bacSi" text="Hỏi bác sĩ hoặc cơ sở tiêm chủng theo tuổi và sức khoẻ" co={34} />
      </Cot>
    </Anh>

    <Anh t={t} id="c6-6">
      <Cot>
        <The1 t={t} tu={W('c6-6', 'vắc')} icon="canhBao" text="Vắc-xin không thay diệt lăng quăng" co={40} sang />
        <The1 t={t} tu={W('c6-6', 'và người')} icon="bacSi" text="Đã tiêm, sốt vẫn cần đi khám" co={40} />
      </Cot>
    </Anh>
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Anh t={t} id="c7-1">
      <Chuong t={t} id="c7-1" so={7} />
      <Cot y={200}>
        <The1 t={t} tu={W('c7-1', 'virus')} icon="virus" text="Virus dengue" co={40} />
        <The1 t={t} tu={W('c7-1', 'muỗi')} icon="muoi" text="Lây qua muỗi vằn" co={40} />
        <The1 t={t} tu={W('c7-1', 'ba')} icon="dongHoCat" text="Ba giai đoạn" co={40} />
        <The1 t={t} tu={W('c7-1', 'vì')} icon="canhBao" text="Hết sốt chưa phải hết bệnh" co={44} sang />
      </Cot>
    </Anh>

    <Anh t={t} id="c7-2">
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={860}
        co={36}
        tieuDe="Bốn điều cần nhớ"
        dong={[
          {text: 'Uống đủ nước', t: W('c7-2', 'uống'), bieuTuong: 'ly'},
          {text: 'Chỉ paracetamol, không aspirin, ibuprofen', t: W('c7-2', 'chỉ'), bieuTuong: 'thuoc'},
          {text: 'Biết dấu hiệu cảnh báo, đi khám ngay', t: W('c7-2', 'biết'), bieuTuong: 'canhBao'},
          {text: '10 phút mỗi tuần diệt lăng quăng', t: W('c7-2', 'và mỗi'), bieuTuong: 'giot'},
        ]}
      />
    </Anh>

    <Anh t={t} id="c7-3">
      <Cot y={190} w={840}>
        <The1 t={t} tu={W('c7-3', 'nếu')} den={tKet()} icon="bacSi" text="Đang sốt: đi khám sớm, đừng tự điều trị kéo dài ở nhà" co={38} sang />
        <The1 t={t} tu={W('c7-3', 'hãy chia')} den={tKet()} icon="chiaSe" text="Chia sẻ video này cho người thân ở nơi đang có dịch" co={38} />
      </Cot>
      <ManKetRuou t={t} tu={tKet()} />
    </Anh>
  </>
);
