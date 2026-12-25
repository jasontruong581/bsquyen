/* V068, chương 5 (Vì sao mỡ máu tăng, và lối sống), chương 6 (Thuốc statin) và chương 7 (Lời kết).
   Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {BuocThe, Chuong, IMG, Mui, Phan, PhanCheo, TheChu} from './chung';

/** Mốc bắt đầu màn kết (câu "Follow ..."); phụ đề tắt từ mốc này (xem video.tsx) */
export const tKet = () => W('c7-3', 'follow') - 0.3;

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => {
  const tc6 = W('c5-6', 'giữ') - 0.3;
  return (
    <>
      <Phan t={t} id="c5-1" src={IMG.chien} dim={0.5} blur={4} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
        <Chuong t={t} id="c5-1" so={5} />
        <LuoiThe
          t={t}
          cot={5}
          nhe
          co={34}
          vung={{x: 70, y: 170, w: 1780, h: 340}}
          muc={[
            {bieuTuong: 'giot', tieuDe: 'Chất béo bão hoà', t: W('c5-1', 'chất')},
            {bieuTuong: 'nguoiLeoDoc', tieuDe: 'Ít vận động', t: W('c5-1', 'ít')},
            {bieuTuong: 'canNang', tieuDe: 'Thừa cân', t: W('c5-1', 'thừa')},
            {bieuTuong: 'thuocLa', tieuDe: 'Hút thuốc', t: W('c5-1', 'hút')},
            {bieuTuong: 'ly', tieuDe: 'Rượu bia', t: W('c5-1', 'rượu')},
          ]}
        />
        <TheChu t={t} tu={W('c5-1', 'và yếu')} x={70} y={580} w={1300} icon="nha" text="Yếu tố gia đình cũng có vai trò" co={40} sang dac />
        <Nguon t={t} tu={W('c5-1', 'theo')} text="NHS (Anh); MedlinePlus" />
      </Phan>

      <Phan t={t} id="c5-2" src={IMG.can} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c5-2', 'có')} x={90} y={170} w={1500} icon="diTruyen" text="Di truyền: cholesterol có thể cao dù ăn lành mạnh" co={38} sang dac />
        <LuoiThe
          t={t}
          cot={5}
          nhe
          co={34}
          vung={{x: 70, y: 380, w: 1780, h: 340}}
          muc={[
            {bieuTuong: 'daDuong', tieuDe: 'Tiểu đường kiểm soát kém', t: W('c5-2', 'tiểu')},
            {bieuTuong: 'canhBao', tieuDe: 'Bệnh tuyến giáp', t: W('c5-2', 'bệnh tuyến')},
            {bieuTuong: 'gan', tieuDe: 'Bệnh gan', t: W('c5-2', 'bệnh gan')},
            {bieuTuong: 'than', tieuDe: 'Bệnh thận', t: W('c5-2', 'bệnh thận')},
            {bieuTuong: 'thuoc', tieuDe: 'Một số loại thuốc', t: W('c5-2', 'một số', 1)},
          ]}
        />
      </Phan>

      <Phan t={t} id="c5-3" src={IMG.nuocNgot} dim={0.5} blur={4} from={{scale: 1.4, at: {x: 0.55, y: 0.5}}} to={{scale: 1.1, at: {x: 0.45, y: 0.5}}}>
        <DanhSachTick
          t={t}
          nhe
          x={70}
          y={170}
          w={1350}
          co={38}
          tieuDe="Với triglyceride, hay giúp ích"
          dong={[
            {text: 'Kiểm soát cân nặng', t: W('c5-3', 'kiểm'), bieuTuong: 'canNang'},
            {text: 'Vận động đều', t: W('c5-3', 'vận'), bieuTuong: 'nguoiLeoDoc'},
            {text: 'Không hút thuốc', t: W('c5-3', 'không'), bieuTuong: 'thuocLa'},
            {text: 'Hạn chế đường, đồ tinh chế, rượu bia', t: W('c5-3', 'hạn'), bieuTuong: 'ly'},
            {text: 'Thay chất béo bão hoà bằng chất béo lành mạnh', t: W('c5-3', 'và thay'), bieuTuong: 'giot'},
          ]}
        />
      </Phan>

      <Phan t={t} id="c5-4" src={IMG.caRau} dim={0.55} blur={4} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.45}}}>
        <DanhSachTick
          t={t}
          nhe
          mau="do"
          x={50}
          y={150}
          w={900}
          co={34}
          tieuDe="Giảm"
          dong={[
            {text: 'Mỡ động vật, bơ, phô mai, kem', t: W('c5-4', 'mỡ'), bieuTuong: 'bot'},
            {text: 'Bánh ngọt, đồ chiên rán', t: W('c5-4', 'bánh'), bieuTuong: 'bot'},
            {text: 'Dầu cọ, dầu dừa', t: W('c5-4', 'dầu'), bieuTuong: 'bot'},
          ]}
        />
        <DanhSachTick
          t={t}
          nhe
          x={980}
          y={150}
          w={900}
          co={34}
          tieuDe="Tăng"
          dong={[
            {text: 'Cá béo: cá thu, cá hồi', t: W('c5-4', 'cá'), bieuTuong: 'ca'},
            {text: 'Rau, trái cây', t: W('c5-4', 'rau'), bieuTuong: 'rau'},
            {text: 'Các loại hạt', t: W('c5-4', 'các'), bieuTuong: 'hat'},
            {text: 'Gạo lứt, ngũ cốc nguyên hạt', t: W('c5-4', 'gạo'), bieuTuong: 'hat'},
          ]}
        />
      </Phan>

      <Phan t={t} id="c5-5" src={IMG.giay} dim={0.4} blur={2} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
        <SoLon t={t} tu={W('c5-5', 'ít')} so="150 phút" moTa="mỗi tuần, ở mức vừa phải" phu="chia ra nhiều ngày" x={90} y={160} w={1000} co={120} />
        <LuoiThe
          t={t}
          cot={3}
          nhe
          co={34}
          vung={{x: 90, y: 560, w: 1000, h: 300}}
          muc={[
            {bieuTuong: 'nguoiLeoDoc', tieuDe: 'Đi bộ nhanh', t: W('c5-5', 'đi')},
            {bieuTuong: 'giot', tieuDe: 'Bơi', t: W('c5-5', 'bơi')},
            {bieuTuong: 'xeMay', tieuDe: 'Đạp xe', t: W('c5-5', 'đạp')},
          ]}
        />
        <TheChu t={t} tu={W('c5-5', 'hãy')} x={1130} y={170} w={720} icon="tick" text="Chọn môn bạn thích, duy trì lâu dài" co={38} sang dac />
        <Nguon t={t} tu={S('c5-5') + 1} text="NHS (Anh)" />
      </Phan>

      <PhanCheo
        t={t}
        id="c5-6"
        src={IMG.thuocBe}
        src2={IMG.can}
        tCheo={tc6}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.5, y: 0.45}}}}
        p2={{from: {scale: 1.5, at: {x: 0.5, y: 0.45}}, to: {scale: 1.1, at: {x: 0.5, y: 0.5}}}}
        kids1={
          <>
            <TheChu t={t} tu={W('c5-6', 'bỏ')} x={90} y={170} w={900} icon="thuocLa" gach text="Bỏ thuốc lá" co={40} sang dac />
            <TheChu t={t} tu={W('c5-6', 'hạn')} x={90} y={330} w={900} icon="ly" text="Hạn chế rượu bia" co={40} dac />
          </>
        }
        kids2={
          <>
            <TheChu t={t} tu={tc6 + 1.6} x={90} y={170} w={1000} icon="canNang" text="Giữ cân nặng hợp lý" co={40} sang dac />
            <TheChu t={t} tu={W('c5-6', 'thay')} x={90} y={340} w={1500} icon="dongHoCat" text="Cần thời gian: kiểm tra lại theo lịch bác sĩ hẹn" co={38} dac />
          </>
        }
      />
    </>
  );
};

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c6-1" src={IMG.vienThuoc} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.45}}}>
      <Chuong t={t} id="c6-1" so={6} />
      <TheChu t={t} tu={W('c6-1', 'nếu')} x={90} y={170} w={1300} icon="bacSi" text="Lối sống chưa đủ: bác sĩ có thể kê thuốc" co={38} dac />
      <TheChu t={t} tu={W('c6-1', 'nhóm')} x={90} y={340} w={1300} icon="thuoc" text="Statin: nhóm thuốc phổ biến nhất" co={42} sang dac />
      <TheChu t={t} tu={W('c6-1', 'video')} x={90} y={510} w={1300} icon="hoSo" text="Không nêu tên thuốc: bác sĩ chọn thuốc và liều" co={38} dac />
    </Phan>

    <Phan t={t} id="c6-2" src={IMG.vienThuoc} from={{scale: 1.5, at: {x: 0.45, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <BuocThe t={t} tu={W('c6-2', 'statin')} x={90} y={170} w={540} icon="gan" text="Gan làm ra ít cholesterol hơn" co={34} />
      <Mui t={t} tu={W('c6-2', 'giúp')} x={650} y={300} size={70} />
      <BuocThe t={t} tu={W('c6-2', 'giúp')} x={750} y={170} w={540} icon="tim" text="Ít tích tụ ở thành mạch" co={34} sang />
      <TheChu t={t} tu={W('c6-2', 'theo')} x={90} y={540} w={1400} icon="thuoc" text="Thường một viên mỗi ngày, dùng lâu dài" co={40} dac />
      <Nguon t={t} tu={W('c6-2', 'theo')} text="NHS (Anh)" />
    </Phan>

    <Phan t={t} id="c6-3" src={IMG.tim} dim={0.6} blur={5} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={4}
        co={40}
        vung={{x: 120, y: 160, w: 1680, h: 380}}
        muc={[
          {bieuTuong: 'daDuong', tieuDe: 'Tiểu đường', t: W('c6-3', 'tiểu')},
          {bieuTuong: 'than', tieuDe: 'Bệnh thận mạn', t: W('c6-3', 'bệnh thận')},
          {bieuTuong: 'diTruyen', tieuDe: 'Mỡ máu cao di truyền', t: W('c6-3', 'mỡ')},
          {bieuTuong: 'tim', tieuDe: 'Đã từng bệnh tim mạch', t: W('c6-3', 'đã')},
        ]}
      />
      <TheChu t={t} tu={W('c6-3', 'quyết')} x={120} y={640} w={1680} icon="canhBao" text="Quyết định theo nguy cơ tổng thể, không chỉ một con số" co={40} sang dac />
    </Phan>

    <Phan t={t} id="c6-4" src={IMG.vienThuoc} dim={0.5} blur={4} from={{scale: 1.3, at: {x: 0.5, y: 0.5}}} to={{scale: 1.05, at: {x: 0.5, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={4}
        nhe
        co={34}
        vung={{x: 90, y: 160, w: 1740, h: 440}}
        muc={[
          {bieuTuong: 'canhBao', tieuDe: 'Đau đầu', t: W('c6-4', 'đau')},
          {bieuTuong: 'canhBao', tieuDe: 'Chóng mặt', t: W('c6-4', 'chóng')},
          {bieuTuong: 'bung', tieuDe: 'Buồn nôn', t: W('c6-4', 'buồn')},
          {bieuTuong: 'nguoi', tieuDe: 'Mệt', t: W('c6-4', 'mệt')},
          {bieuTuong: 'bung', tieuDe: 'Đầy hơi', t: W('c6-4', 'đầy')},
          {bieuTuong: 'bung', tieuDe: 'Táo bón hoặc tiêu chảy', t: W('c6-4', 'táo')},
          {bieuTuong: 'xuong', tieuDe: 'Đau cơ', t: W('c6-4', 'đau', 1)},
          {bieuTuong: 'dongHoCat', tieuDe: 'Khó ngủ', t: W('c6-4', 'khó')},
        ]}
      />
      <TheChu t={t} tu={W('c6-4', 'nếu')} x={90} y={670} w={1740} icon="bacSi" text="Thấy phiền: báo bác sĩ, có thể đổi thuốc hoặc liều" co={38} dac />
      <TheChu t={t} tu={W('c6-4', 'đau', 2)} x={90} y={800} w={1740} icon="canhBao" text="Đau cơ nhiều bất thường: báo sớm" co={38} sang dac />
    </Phan>

    <Phan t={t} id="c6-5" src={IMG.caRau} dim={0.6} blur={6} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c6-5', 'bưởi')} x={210} y={250} w={1500} icon="canhBao" text="Bưởi, nước ép bưởi: hỏi bác sĩ hoặc dược sĩ" co={42} dac />
      <TheChu t={t} tu={W('c6-5', 'phụ')} x={210} y={450} w={1500} icon="canhBao" mau={MAU.do} text="Mang thai hoặc dự định mang thai: không dùng, báo bác sĩ" co={40} sang dac />
    </Phan>

    <Phan t={t} id="c6-6" src={IMG.hopThuoc} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <TheChu t={t} tu={W('c6-6', 'đừng')} x={90} y={170} w={1200} icon="thuoc" mau={MAU.do} gach text="Không tự ngưng thuốc" co={42} dac />
      <TheChu t={t} tu={W('c6-6', 'đừng', 1)} x={90} y={330} w={1200} icon="thuoc" mau={MAU.do} gach text="Không tự tăng giảm liều" co={42} dac />
      <TheChu t={t} tu={W('c6-6', 'kể')} x={90} y={490} w={1200} icon="tick" text="Dù thấy khoẻ hoặc xét nghiệm đã đẹp" co={38} dac />
      <TheChu t={t} tu={W('c6-6', 'theo')} x={90} y={650} w={1500} icon="bacSi" text="Hỏi bác sĩ hoặc dược sĩ trước khi dừng" co={40} sang dac />
      <Nguon t={t} tu={W('c6-6', 'theo')} text="NHS (Anh)" />
    </Phan>

    <Phan t={t} id="c6-7" src={IMG.hopThuoc} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c6-7', 'ngoài')} x={90} y={170} w={1300} icon="thuoc" text="Có thể phối hợp thuốc khác, tuỳ từng người" co={38} dac />
      <TheChu t={t} tu={W('c6-7', 'đừng')} x={90} y={340} w={1300} icon="canhBao" text="Không thay thuốc đã kê bằng sản phẩm quảng cáo" co={38} sang dac />
      <TheChu t={t} tu={W('c6-7', 'khi')} x={90} y={510} w={1300} icon="tick" text="Vẫn giữ lối sống lành mạnh" co={40} dac />
    </Phan>
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c7-1" src={IMG.cuaSo} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <Chuong t={t} id="c7-1" so={7} />
      <TheChu t={t} tu={W('c7-1', 'mỡ')} x={90} y={170} w={1300} icon="canhBao" text="Không triệu chứng, nhưng tăng nguy cơ xơ vữa" co={38} dac />
      <TheChu t={t} tu={W('c7-1', 'ldl')} x={90} y={330} w={1300} icon="giot" text="LDL cao: cần hạ" co={40} dac />
      <TheChu t={t} tu={W('c7-1', 'hdl')} x={90} y={480} w={1300} icon="giot" text="HDL cao: có lợi" co={40} dac />
      <TheChu t={t} tu={W('c7-1', 'triglyceride')} x={90} y={630} w={1300} icon="giot" text="Triglyceride cao: nên kiểm soát" co={40} sang dac />
    </Phan>

    <Phan t={t} id="c7-2" src={IMG.giay} from={{scale: 1.5, at: {x: 0.45, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={1300}
        co={38}
        tieuDe="Điều cần nhớ"
        dong={[
          {text: 'Xét nghiệm máu: cách duy nhất để biết', t: W('c7-2', 'cách'), bieuTuong: 'ongNghiem'},
          {text: 'Ăn uống, vận động, bỏ thuốc lá', t: W('c7-2', 'ăn'), bieuTuong: 'nguoiLeoDoc'},
          {text: 'Thuốc: dùng đúng, đều, không tự ngưng', t: W('c7-2', 'khi'), bieuTuong: 'thuoc'},
        ]}
      />
    </Phan>

    <Phan t={t} id="c7-3" src={IMG.theHen} dim={0.35} blur={3} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c7-3', 'nếu')} den={tKet()} x={190} y={190} w={1540} icon="lich" text="Chưa xét nghiệm hoặc đã lâu: hẹn một buổi khám" co={42} sang dac />
      <TheChu t={t} tu={W('c7-3', 'hãy')} den={tKet()} x={190} y={380} w={1540} icon="chiaSe" text="Chia sẻ video này cho người thân đã lâu chưa kiểm tra" co={42} dac />
      <ManKetRuou t={t} tu={tKet()} />
    </Phan>
  </>
);
