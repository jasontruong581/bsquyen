/* V067, chương 5 (Khi nào cần vào viện), chương 6 (Vắc-xin và phòng bệnh) và chương 7 (Lời kết).
   Cảnh NGHIÊM (không SFX, máy chậm): c5-4. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {Chuong, IMG, Phan, PhanCheo, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.5)';
/** Mốc bắt đầu màn kết (câu "Follow ..."); phụ đề tắt từ mốc này (xem video.tsx) */
export const tKet = () => W('c7-3', 'follow') - 0.3;

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c5-1" src={IMG.doHA} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <Chuong t={t} id="c5-1" so={5} />
      <TheChu t={t} tu={W('c5-1', 'nếu')} x={90} y={170} w={1200} icon="canhBao" text="Có dấu hiệu cảnh báo hoặc bệnh nặng" co={40} sang dac />
      <TheChu t={t} tu={W('c5-1', 'thuộc')} x={90} y={340} w={1200} icon="khienBaoVe" text="Hoặc thuộc nhóm nguy cơ cao:" co={40} dac />
      <LuoiThe
        t={t}
        cot={5}
        nhe
        co={34}
        vung={{x: 70, y: 500, w: 1780, h: 360}}
        muc={[
          {bieuTuong: 'nguoi', tieuDe: 'Phụ nữ mang thai', t: W('c5-1', 'phụ')},
          {bieuTuong: 'nguoi', tieuDe: 'Trẻ nhỏ', t: W('c5-1', 'trẻ')},
          {bieuTuong: 'tuoiGia', tieuDe: 'Người cao tuổi', t: W('c5-1', 'người cao')},
          {bieuTuong: 'daDuong', tieuDe: 'Tiểu đường, tim mạch', t: W('c5-1', 'tiểu')},
          {bieuTuong: 'than', tieuDe: 'Bệnh thận mạn', t: W('c5-1', 'bệnh thận')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c5-2" src={IMG.hanhLang} from={{scale: 1.5, at: {x: 0.45, y: 0.5}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
      <SoLon t={t} tu={W('c5-2', 'từ')} so="3–5 lần" moTa="người cao tuổi nhập viện và tử vong cao hơn người trẻ" phu="hướng dẫn mới của Bộ Y tế, tháng 12/2026" x={880} y={170} w={980} co={130} />
      <TheChu t={t} tu={W('c5-2', 'nếu')} x={90} y={600} w={1100} icon="bacSi" text="Thuộc nhóm này: đi khám sớm hơn, theo dõi sát hơn" co={36} sang dac />
      <Nguon t={t} tu={W('c5-2', 'từ')} text="Bộ Y tế (hướng dẫn tháng 12/2026)" />
    </Phan>

    <Phan
      t={t}
      id="c5-3"
      src={IMG.truyenDich}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.5, at: {x: 0.5, y: 0.35}}}
      callouts={[{text: 'Bù dịch đúng lượng, đúng lúc', at: {x: 0.5, y: 0.4}, box: {x: 0.76, y: 0.22}, t: W('c5-3', 'bù')}]}
    >
      <LuoiThe
        t={t}
        cot={4}
        nhe
        co={36}
        vung={{x: 90, y: 570, w: 1740, h: 300}}
        muc={[
          {bieuTuong: 'nhipTim', tieuDe: 'Mạch', t: W('c5-3', 'mạch')},
          {bieuTuong: 'huyetAp', tieuDe: 'Huyết áp', t: W('c5-3', 'huyết')},
          {bieuTuong: 'giot', tieuDe: 'Nước tiểu', t: W('c5-3', 'lượng', 1)},
          {bieuTuong: 'ongNghiem', tieuDe: 'Xét nghiệm máu', t: W('c5-3', 'xét')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c5-4" src={IMG.truyenDich} from={{scale: 1.5, at: {x: 0.5, y: 0.35}}} to={{scale: 1.2, at: {x: 0.5, y: 0.45}}}>
      <TheChu t={t} tu={S('c5-4') + 0.3} x={90} y={170} w={1300} icon="canhBao" text="Sốc hoặc chảy máu nặng: điều trị tích cực, có thể ở khoa hồi sức" co={36} dac />
      <TheChu t={t} tu={W('c5-4', 'điều cốt')} x={90} y={350} w={1300} icon="tick" text="Điều cốt lõi: phát hiện sớm" co={42} sang dac />
    </Phan>

    <Phan t={t} id="c5-5" src={IMG.hanhLang} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.55, at: {x: 0.5, y: 0.5}}} glow={{x: 0.5, y: 0.55, radius: 0.36, color: HO_PHACH, from: S('c5-5') + 1}}>
      <TheChu t={t} tu={W('c5-5', 'vào')} x={90} y={170} w={1200} icon="tick" text="Vào viện không có nghĩa là hết cách" co={42} sang dac />
      <TheChu t={t} tu={W('c5-5', 'nhập')} x={90} y={350} w={1200} icon="xeCapCuu" text="Nhập viện sớm để bệnh không nặng thêm" co={40} dac />
    </Phan>
  </>
);

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => {
  const tc2 = W('c6-2', 'thau') - 0.5;
  const tc3 = W('c6-3', 'dùng') - 0.3;
  return (
    <>
      <Phan t={t} id="c6-1" src={IMG.langQuang} dim={0.45} blur={4} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.5}}}>
        <Chuong t={t} id="c6-1" so={6} />
        <TheChu t={t} tu={W('c6-1', 'tránh')} x={90} y={170} w={760} icon="muoi" text="Tránh muỗi đốt" co={42} sang dac />
        <TheChu t={t} tu={W('c6-1', 'diệt')} x={90} y={340} w={760} icon="giot" text="Diệt lăng quăng" co={42} dac />
        <SoLon t={t} tu={W('c6-1', 'bộ')} so="10 phút" moTa="mỗi tuần để diệt lăng quăng (bọ gậy)" phu="lời kêu gọi của Bộ Y tế" x={940} y={200} w={880} co={130} />
      </Phan>

      <PhanCheo
        t={t}
        id="c6-2"
        src={IMG.sanNha}
        src2={IMG.doNuoc}
        tCheo={tc2}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.45, y: 0.55}}}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.55, y: 0.5}}}}
        kids1={
          <>
            <TheChu t={t} tu={W('c6-2', 'đậy')} x={90} y={170} w={900} icon="tick" text="Đậy kín hoặc thả cá" co={38} sang dac />
            <TheChu t={t} tu={W('c6-2', 'lật')} x={90} y={330} w={900} icon="tick" text="Lật úp vật không dùng" co={38} dac />
          </>
        }
        kids2={
          <DanhSachTick
            t={t}
            nhe
            x={70}
            y={170}
            w={1100}
            co={38}
            tieuDe="Mười phút mỗi tuần"
            dong={[
              {text: 'Thau rửa chum vại', t: W('c6-2', 'thau'), bieuTuong: 'giot'},
              {text: 'Thay nước bình hoa', t: W('c6-2', 'thay'), bieuTuong: 'loThuoc'},
              {text: 'Đổ nước chén kê chân tủ, máng xối, lốp xe', t: W('c6-2', 'đổ'), bieuTuong: 'xeMay'},
            ]}
          />
        }
      />

      <PhanCheo
        t={t}
        id="c6-3"
        src={IMG.giuongMan}
        src2={IMG.sanNha}
        tCheo={tc3}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.5, y: 0.5}}}}
        p2={{from: {scale: 1.5, at: {x: 0.6, y: 0.4}}, to: {scale: 1.15, at: {x: 0.5, y: 0.5}}}}
        kids1={
          <>
            <TheChu t={t} tu={W('c6-3', 'nằm')} x={90} y={170} w={900} icon="muoi" text="Ngủ nằm màn, cả ban ngày với trẻ nhỏ" co={36} sang dac />
            <TheChu t={t} tu={W('c6-3', 'mặc')} x={90} y={330} w={900} icon="nguoi" text="Mặc quần áo dài tay" co={38} dac />
          </>
        }
        kids2={
          <>
            <TheChu t={t} tu={tc3 + 1.0} x={90} y={170} w={1000} icon="thuoc" text="Kem hoặc thuốc xịt chống muỗi" co={38} dac />
            <TheChu t={t} tu={tc3 + 1.2} x={90} y={330} w={1000} icon="nha" text="Lưới chống muỗi ở cửa sổ, cửa ra vào" co={38} dac />
          </>
        }
      />

      <Phan t={t} id="c6-4" src={IMG.vacXin} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.5}}}>
        <TheChu t={t} tu={W('c6-4', 'đã')} x={90} y={170} w={1100} icon="tick" text="Cấp phép tại Việt Nam từ năm 2024" co={38} sang dac />
        <TheChu t={t} tu={W('c6-4', 'dành')} x={90} y={330} w={1100} icon="nguoi" text="Dành cho người từ 4 tuổi trở lên" co={38} dac />
        <TheChu t={t} tu={W('c6-4', 'tiêm')} x={90} y={490} w={1100} icon="ongTiem" text="Tiêm 2 mũi, cách nhau 3 tháng" co={38} dac />
        <Nguon t={t} tu={S('c6-4') + 1} text="Bộ Y tế; báo chí dẫn" />
      </Phan>

      <Phan t={t} id="c6-5" src={IMG.vacXin} from={{scale: 1.5, at: {x: 0.45, y: 0.5}}} to={{scale: 1.15, at: {x: 0.55, y: 0.5}}}>
        <TheChu t={t} tu={W('c6-5', 'bộ')} x={90} y={170} w={1200} icon="khienBaoVe" text="Vắc-xin + diệt muỗi: hiệu quả nhất" co={42} sang dac />
        <TheChu t={t} tu={W('c6-5', 'việc')} x={90} y={350} w={1200} icon="bacSi" text="Hỏi bác sĩ hoặc cơ sở tiêm chủng theo tuổi và sức khoẻ" co={36} dac />
      </Phan>

      <Phan t={t} id="c6-6" src={IMG.sanNha} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.55, at: {x: 0.5, y: 0.5}}} glow={{x: 0.5, y: 0.55, radius: 0.36, color: HO_PHACH, from: S('c6-6') + 1}}>
        <TheChu t={t} tu={W('c6-6', 'vắc')} x={90} y={170} w={1200} icon="canhBao" text="Vắc-xin không thay diệt lăng quăng" co={42} sang dac />
        <TheChu t={t} tu={W('c6-6', 'và người')} x={90} y={350} w={1200} icon="bacSi" text="Đã tiêm, sốt vẫn cần đi khám" co={42} dac />
      </Phan>
    </>
  );
};

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c7-1" src={IMG.giuongMan} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
      <Chuong t={t} id="c7-1" so={7} />
      <TheChu t={t} tu={W('c7-1', 'virus')} x={90} y={170} w={900} icon="virus" text="Virus dengue" co={40} dac />
      <TheChu t={t} tu={W('c7-1', 'muỗi')} x={90} y={320} w={900} icon="muoi" text="Lây qua muỗi vằn" co={40} dac />
      <TheChu t={t} tu={W('c7-1', 'ba')} x={90} y={470} w={900} icon="dongHoCat" text="Ba giai đoạn" co={40} dac />
      <TheChu t={t} tu={W('c7-1', 'vì')} x={90} y={640} w={1100} icon="canhBao" text="Hết sốt chưa phải hết bệnh" co={46} sang dac />
    </Phan>

    <Phan t={t} id="c7-2" src={IMG.nguoiSot} from={{scale: 1.5, at: {x: 0.45, y: 0.5}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={1200}
        co={38}
        tieuDe="Bốn điều cần nhớ"
        dong={[
          {text: 'Uống đủ nước', t: W('c7-2', 'uống'), bieuTuong: 'ly'},
          {text: 'Chỉ paracetamol, không aspirin, ibuprofen', t: W('c7-2', 'chỉ'), bieuTuong: 'thuoc'},
          {text: 'Biết dấu hiệu cảnh báo, đi khám ngay', t: W('c7-2', 'biết'), bieuTuong: 'canhBao'},
          {text: '10 phút mỗi tuần diệt lăng quăng', t: W('c7-2', 'và mỗi'), bieuTuong: 'giot'},
        ]}
      />
    </Phan>

    <Phan t={t} id="c7-3" src={IMG.muoi} dim={0.35} blur={3} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c7-3', 'nếu')} den={tKet()} x={190} y={190} w={1540} icon="bacSi" text="Đang sốt: đi khám sớm, đừng tự điều trị kéo dài ở nhà" co={42} sang dac />
      <TheChu t={t} tu={W('c7-3', 'hãy chia')} den={tKet()} x={190} y={380} w={1540} icon="chiaSe" text="Chia sẻ video này cho người thân ở nơi đang có dịch" co={42} dac />
      <ManKetRuou t={t} tu={tKet()} />
    </Phan>
  </>
);
