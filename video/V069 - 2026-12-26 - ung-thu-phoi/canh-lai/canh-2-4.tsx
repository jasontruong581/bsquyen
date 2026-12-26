/* V069, chương 2 (Nguyên nhân và yếu tố nguy cơ), chương 3 (Dấu hiệu cần để ý) và chương 4 (Tầm soát bằng CT liều thấp).
   Hình đổi theo nhịp trong nhip.ts; ở đây chỉ có lớp thẻ chữ (cột trái x 70, rộng 980; ảnh rõ bên phải).
   Cảnh NGHIÊM (không SFX, máy chậm): c2-1, c3-1, c3-6 (riêng c3-6 còn một tiếng chuông trầm ở thẻ cấp cứu). */
import {Hien, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {S, W} from './moc';
import {Canh, Chuong, CotThe, TheChu} from './chung';
import {BieuDoCot, DanhSachTick} from './thanh-phan';

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => (
  <>
    <Canh t={t} id="c2-1">
      <Chuong t={t} id="c2-1" so={2} />
      <TheChu t={t} tu={W('c2-1', 'nguyên')} y={150} icon="thuocLa" text="Nguyên nhân lớn nhất: thuốc lá" co={42} sang />
      <SoLon t={t} tu={W('c2-1', 'khoảng')} so="khoảng 80%" moTa="ca tử vong vì ung thư phổi được cho là do hút thuốc" x={70} y={310} w={980} co={100} />
      <TheChu t={t} tu={W('c2-1', 'khói')} y={760} icon="canhBao" text="Khói thuốc chứa nhiều chất gây ung thư" />
      <Nguon t={t} tu={W('c2-1', 'theo')} text="Hội Ung thư Hoa Kỳ" />
    </Canh>

    <Canh t={t} id="c2-2">
      <TheChu t={t} tu={S('c2-2') + 0.3} y={140} icon="nguoi" text="Người trưởng thành Việt Nam hút thuốc (2015)" />
      <BieuDoCot
        t={t}
        x={110}
        y={340}
        w={820}
        h={230}
        max={50}
        cot={[
          {nhan: 'Nam giới', v: 45, hienThi: 'hơn 45%', t: W('c2-2', 'hơn'), sang: true},
          {nhan: 'Nữ giới', v: 1, hienThi: 'khoảng 1%', t: W('c2-2', 'khoảng')},
        ]}
      />
      <TheChu t={t} tu={W('c2-2', 'hít')} y={770} icon="thuocLa" text="Hít khói thuốc của người khác cũng có hại" sang />
      <Nguon t={t} tu={S('c2-2') + 1} text="Điều tra Thuốc lá Người trưởng thành Toàn cầu (GATS) Việt Nam 2015" />
    </Canh>

    <Canh t={t} id="c2-3">
      <DanhSachTick
        t={t}
        x={60}
        y={130}
        w={960}
        co={34}
        tieuDe="Yếu tố nguy cơ khác"
        dong={[
          {text: 'Radon (khí từ đất đá)', t: W('c2-3', 'radon'), bieuTuong: 'phoi'},
          {text: 'Amiăng', t: W('c2-3', 'amiăng'), bieuTuong: 'khoi'},
          {text: 'Asen', t: W('c2-3', 'asen'), bieuTuong: 'loThuoc'},
          {text: 'Silic', t: W('c2-3', 'silic'), bieuTuong: 'khoi'},
          {text: 'Khí thải động cơ diesel', t: W('c2-3', 'khí thải'), bieuTuong: 'xeMay'},
        ]}
      />
      <TheChu t={t} tu={W('c2-3', 'nguyên')} x={60} w={960} y={770} icon="canhBao" text="Radon: nguyên nhân hàng đầu ở người không hút thuốc tại Hoa Kỳ" co={34} sang />
    </Canh>

    <Canh t={t} id="c2-4">
      <CotThe
        t={t}
        y={150}
        gap={20}
        muc={[
          {tu: W('c2-4', 'xếp'), icon: 'canhBao', text: 'Ô nhiễm không khí ngoài trời: nhóm gây ung thư (IARC, 2013)'},
          {tu: W('c2-4', 'khói'), icon: 'khoi', text: 'Khói bếp than kém thông thoáng cũng đáng quan tâm'},
          {tu: W('c2-4', 'có yếu'), icon: 'khienBaoVe', text: 'Có yếu tố nguy cơ không có nghĩa là chắc chắn bị bệnh'},
          {tu: W('c2-4', 'nhiều người'), icon: 'nguoi', text: 'Người không hút thuốc vẫn có thể mắc ung thư phổi', sang: true, co: 40},
        ]}
      />
      <Nguon t={t} tu={W('c2-4', 'xếp')} text="Cơ quan Nghiên cứu Ung thư Quốc tế (IARC)" />
    </Canh>

    <Canh t={t} id="c2-6">
      <CotThe
        t={t}
        y={150}
        gap={18}
        muc={[
          {tu: W('c2-6', 'không'), icon: 'thuocLa', gach: true, text: 'Không hút thuốc', sang: true, co: 40},
          {tu: W('c2-6', 'bỏ'), icon: 'tick', text: 'Bỏ thuốc nếu đang hút', co: 40},
          {tu: W('c2-6', 'tránh'), icon: 'khoi', text: 'Tránh khói thuốc của người khác', co: 40},
          {tu: W('c2-6', 'giữ'), icon: 'nha', text: 'Giữ không gian sống thông thoáng', sang: true, co: 40},
          {tu: W('c2-6', 'bỏ', 1), icon: 'khienBaoVe', text: 'Bỏ thuốc ở tuổi nào cũng có lợi', co: 42},
        ]}
      />
    </Canh>
  </>
);

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    {/* c3-1 NGHIÊM */}
    <Canh t={t} id="c3-1">
      <Chuong t={t} id="c3-1" so={3} />
      <CotThe
        t={t}
        y={200}
        gap={24}
        muc={[
          {tu: W('c3-1', 'hầu'), icon: 'canhBao', text: 'Hầu hết ung thư phổi chưa gây triệu chứng cho đến khi đã lan'},
          {tu: W('c3-1', 'đó'), icon: 'mayCT', text: 'Vì vậy: tầm soát có ý nghĩa với nhóm nguy cơ cao', sang: true},
        ]}
      />
      <Nguon t={t} tu={W('c3-1', 'theo')} text="Hội Ung thư Hoa Kỳ" />
    </Canh>

    <Canh t={t} id="c3-2">
      <DanhSachTick
        t={t}
        x={60}
        y={140}
        w={960}
        co={34}
        tieuDe="Triệu chứng thường gặp"
        dong={[
          {text: 'Ho kéo dài hoặc nặng thêm', t: W('c3-2', 'ho'), bieuTuong: 'hitTho'},
          {text: 'Ho ra máu hoặc đờm gỉ sắt', t: W('c3-2', 'ho ra'), bieuTuong: 'canhBao'},
          {text: 'Đau ngực khi hít sâu', t: W('c3-2', 'đau'), bieuTuong: 'phoi'},
          {text: 'Khàn tiếng', t: W('c3-2', 'khàn'), bieuTuong: 'canhBao'},
          {text: 'Khó thở', t: W('c3-2', 'khó'), bieuTuong: 'hitTho'},
          {text: 'Thở khò khè mới xuất hiện', t: W('c3-2', 'thở khò'), bieuTuong: 'hitTho'},
        ]}
      />
    </Canh>

    <Canh t={t} id="c3-3">
      <Hien t={t} tu={S('c3-3')} den={W('c3-3', 'khi') - 0.2} dy={0}>
        <DanhSachTick
          t={t}
          x={60}
          y={150}
          w={960}
          co={34}
          tieuDe="Thường gặp"
          dong={[
            {text: 'Viêm phế quản, viêm phổi tái đi tái lại', t: W('c3-3', 'viêm'), bieuTuong: 'phoi'},
            {text: 'Chán ăn', t: W('c3-3', 'chán'), bieuTuong: 'coc'},
            {text: 'Sụt cân không rõ lý do', t: W('c3-3', 'sụt'), bieuTuong: 'canNang'},
            {text: 'Mệt mỏi', t: W('c3-3', 'mệt'), bieuTuong: 'nguoi'},
          ]}
        />
      </Hien>
      <Hien t={t} tu={W('c3-3', 'khi') - 0.1} dy={0}>
        <DanhSachTick
          t={t}
          x={60}
          y={130}
          w={960}
          co={34}
          tieuDe="Khi bệnh lan"
          dong={[
            {text: 'Đau xương', t: W('c3-3', 'đau'), bieuTuong: 'xuong'},
            {text: 'Đau đầu', t: W('c3-3', 'đau', 1), bieuTuong: 'canhBao'},
            {text: 'Yếu hoặc tê một bên tay chân', t: W('c3-3', 'yếu'), bieuTuong: 'nguoi'},
            {text: 'Vàng da', t: W('c3-3', 'vàng'), bieuTuong: 'gan'},
            {text: 'Nổi hạch ở cổ', t: W('c3-3', 'nổi'), bieuTuong: 'nhiemTrung'},
          ]}
        />
      </Hien>
    </Canh>

    <Canh t={t} id="c3-5">
      <DanhSachTick
        t={t}
        x={60}
        y={150}
        w={960}
        co={36}
        tieuDe="Nguyên nhân khác"
        dong={[
          {text: 'Viêm phế quản', t: W('c3-5', 'viêm'), bieuTuong: 'phoi'},
          {text: 'Hen', t: W('c3-5', 'hen'), bieuTuong: 'hitTho'},
          {text: 'Trào ngược dạ dày', t: W('c3-5', 'trào'), bieuTuong: 'bung'},
          {text: 'Lao phổi', t: W('c3-5', 'lao'), bieuTuong: 'nhiemTrung'},
        ]}
      />
      <TheChu t={t} tu={W('c3-5', 'phần', 1)} y={650} icon="khienBaoVe" text="Phần lớn người bị ho không mắc ung thư phổi" co={44} sang />
    </Canh>

    {/* c3-6 NGHIÊM: lời khuyên đi khám, rồi thẻ cấp cứu viền đỏ dịu */}
    <Canh t={t} id="c3-6">
      <CotThe
        t={t}
        y={150}
        gap={20}
        muc={[
          {tu: W('c3-6', 'khi ho'), icon: 'bacSi', text: 'Ho kéo dài trên 3 tuần, hoặc dấu hiệu kéo dài không rõ nguyên nhân: đi khám', sang: true, co: 36},
          {tu: W('c3-6', 'nhất'), icon: 'thuocLa', text: 'Nhất là nếu bạn hút thuốc hoặc đã từng hút', co: 36},
          {tu: W('c3-6', 'đừng'), icon: 'lich', text: 'Đừng chờ đến lịch tầm soát', co: 38},
          {tu: W('c3-6', 'và hãy'), icon: 'xeCapCuu', mau: MAU.do, text: 'Cấp cứu: ho ra máu nhiều, khó thở nặng', co: 40},
        ]}
      />
    </Canh>
  </>
);

/* ---------- chương 4 ---------- */
export const Canh4 = ({t}: {t: number}) => (
  <>
    <Canh t={t} id="c4-1">
      <Chuong t={t} id="c4-1" so={4} />
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c4-1', 'tầm'), icon: 'ongNghiem', text: 'Tầm soát: tìm bệnh ở người chưa có triệu chứng', co: 36},
          {tu: W('c4-1', 'và chỉ'), icon: 'nguoi', text: 'Chỉ dành cho nhóm nguy cơ cao', sang: true, co: 40},
          {tu: W('c4-1', 'x-quang'), icon: 'xQuang', text: 'X-quang phổi thường không thay được'},
        ]}
      />
    </Canh>

    <Canh t={t} id="c4-2">
      <CotThe
        t={t}
        y={130}
        gap={14}
        co={36}
        muc={[
          {tu: W('c4-2', 'từ'), icon: 'nguoi', text: '50–80 tuổi'},
          {tu: W('c4-2', 'có tiền'), icon: 'thuocLa', text: 'Từ 20 gói-năm trở lên'},
          {tu: W('c4-2', 'đang'), icon: 'tick', text: 'Đang hút hoặc đã bỏ thuốc'},
          {tu: W('c4-2', 'gói-năm', 1), icon: 'sach', text: 'Gói-năm = số bao mỗi ngày × số năm hút'},
          {tu: W('c4-2', 'một bao'), icon: 'lich', text: 'Ví dụ: 1 bao mỗi ngày trong 20 năm = 20 gói-năm', sang: true},
        ]}
      />
      <Nguon t={t} tu={S('c4-2') + 1} text="Khuyến cáo USPSTF 2021 (Hoa Kỳ)" />
    </Canh>

    <Canh t={t} id="c4-3">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c4-3', 'lực'), icon: 'hoSo', text: 'Lực lượng Đặc nhiệm Hoa Kỳ', phu: 'Chỉ tính người đã bỏ thuốc trong 15 năm', tuPhu: W('c4-3', 'chỉ')},
          {tu: W('c4-3', 'còn'), icon: 'hoSo', text: 'Hội Ung thư Hoa Kỳ', phu: 'Từ 2023: không giới hạn số năm bỏ thuốc', tuPhu: W('c4-3', 'không')},
          {tu: W('c4-3', 'nên'), icon: 'bacSi', text: 'Bác sĩ cân nhắc cho từng người', sang: true, co: 42},
        ]}
      />
    </Canh>

    <Canh t={t} id="c4-4">
      <TheChu t={t} tu={W('c4-4', 'chụp')} y={150} icon="lich" text="Chụp mỗi năm một lần" co={42} sang />
      <SoLon t={t} tu={W('c4-4', 'khoảng')} so="khoảng 16%" moTa="giảm tử vong do ung thư phổi" phu="nhóm nguy cơ cao, thử nghiệm lớn, theo dõi kéo dài" x={70} y={330} w={980} co={110} />
      <Nguon t={t} tu={W('c4-4', 'theo')} text="Lực lượng Đặc nhiệm Dịch vụ Dự phòng Hoa Kỳ (USPSTF)" />
    </Canh>

    <Canh t={t} id="c4-5">
      <Hien t={t} tu={S('c4-5')} den={W('c4-5', 'nếu') - 0.2} dy={0}>
        <DanhSachTick
          t={t}
          x={60}
          y={150}
          w={960}
          co={34}
          tieuDe="Mặt trái của tầm soát"
          dong={[
            {text: 'Dương tính giả: thêm xét nghiệm', t: W('c4-5', 'kết'), bieuTuong: 'canhBao'},
            {text: 'Chẩn đoán khối u vốn không gây hại', t: W('c4-5', 'chẩn'), bieuTuong: 'ongNghiem'},
            {text: 'Tia X liều thấp', t: W('c4-5', 'tiếp'), bieuTuong: 'tiaXa'},
            {text: 'Lo lắng', t: W('c4-5', 'và lo'), bieuTuong: 'dauHoi'},
          ]}
        />
      </Hien>
      <CotThe
        t={t}
        y={160}
        gap={24}
        muc={[
          {tu: W('c4-5', 'nếu'), icon: 'khienBaoVe', text: 'Nốt phổi: phần lớn lành tính, thường hẹn chụp lại', sang: true},
          {tu: W('c4-5', 'hãy'), icon: 'bacSi', text: 'Trao đổi với bác sĩ về lợi và hại trước khi quyết định'},
        ]}
      />
    </Canh>

    <Canh t={t} id="c4-7">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c4-7', 'chụp'), icon: 'mayCT', text: 'Việt Nam: CT liều thấp có trong hướng dẫn Bộ Y tế từ 2018', co: 38},
          {tu: W('c4-7', 'nhưng'), icon: 'canhBao', text: 'Thực hành còn hạn chế'},
          {tu: W('c4-7', 'hãy'), icon: 'bacSi', text: 'Hỏi bác sĩ: mình có thuộc nhóm nguy cơ cao không?', sang: true},
        ]}
      />
      <Nguon t={t} tu={W('c4-7', 'theo')} text="Chủ tịch Hội Phổi Việt Nam, qua báo Nhân Dân" />
    </Canh>
  </>
);
