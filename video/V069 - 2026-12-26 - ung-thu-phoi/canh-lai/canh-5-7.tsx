/* V069, chương 5 (Chẩn đoán), chương 6 (Điều trị) và chương 7 (Lời kết).
   Hình đổi theo nhịp trong nhip.ts; ở đây chỉ có lớp thẻ chữ (cột trái x 70, rộng 980; ảnh rõ bên phải).
   Cảnh NGHIÊM: c5-6, c5-7 (số sống còn: không SFX), c6-1, c6-6, c7-* giọng trầm. */
import {Hien, LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {DanhSachTick} from './thanh-phan';
import {Canh, Chuong, CotThe, TheChu} from './chung';

/** Mốc bắt đầu màn kết (câu "Follow ..."); phụ đề tắt từ mốc này (xem video.tsx) */
export const tKet = () => W('c7-3', 'follow') - 0.3;

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => (
  <>
    <Canh t={t} id="c5-1">
      <Chuong t={t} id="c5-1" so={5} />
      <CotThe
        t={t}
        y={150}
        gap={18}
        muc={[
          {tu: W('c5-1', 'x-quang'), icon: 'xQuang', text: 'X-quang ngực'},
          {tu: W('c5-1', 'cắt'), icon: 'mayCT', text: 'CT ngực cắt lớp', sang: true},
          {tu: W('c5-1', 'nhưng'), icon: 'canhBao', text: 'Hình ảnh cho thấy khối bất thường, chưa đủ để kết luận', co: 36},
          {tu: W('c5-1', 'theo'), icon: 'ongNghiem', text: 'Cần lấy mô hoặc tế bào để xác định', sang: true},
        ]}
      />
      <Nguon t={t} tu={W('c5-1', 'theo')} text="Hội Ung thư Hoa Kỳ" />
    </Canh>

    <Canh t={t} id="c5-2">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: S('c5-2') + 0.4, icon: 'ongSoi', text: 'Nội soi phế quản: nhìn vào bên trong đường thở'},
          {tu: W('c5-2', 'bác'), icon: 'ongNghiem', text: 'Sinh thiết: lấy một mẫu nhỏ để xem dưới kính hiển vi', sang: true},
        ]}
      />
    </Canh>

    <Canh t={t} id="c5-3">
      <CotThe
        t={t}
        y={130}
        gap={14}
        muc={[
          {tu: W('c5-3', 'egfr'), icon: 'diTruyen', text: 'EGFR', co: 42},
          {tu: W('c5-3', 'alk'), icon: 'diTruyen', text: 'ALK', sang: true, co: 42},
          {tu: W('c5-3', 'pd'), icon: 'khienBaoVe', text: 'PD-L1', co: 42},
          {tu: W('c5-3', 'kết'), icon: 'ongNghiem', text: 'Kết quả xét nghiệm giúp bác sĩ chọn hướng điều trị', co: 36},
          {tu: W('c5-3', 'sinh'), icon: 'hoSo', text: 'Sinh thiết cũng cho biết loại ung thư phổi', sang: true, co: 36},
        ]}
      />
    </Canh>

    <Canh t={t} id="c5-4">
      <CotThe
        t={t}
        y={130}
        gap={16}
        muc={[
          {tu: W('c5-4', 'pet'), icon: 'mayCT', text: 'PET/CT: xem bệnh lan chưa', co: 36},
          {tu: W('c5-4', 'cộng'), icon: 'mayCT', text: 'MRI não: xem não có bị ảnh hưởng không', sang: true, co: 36},
        ]}
      />
      <LuoiThe
        t={t}
        cot={4}
        co={30}
        vung={{x: 70, y: 450, w: 980, h: 190}}
        muc={[
          {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 1', t: W('c5-4', 'giai')},
          {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 2', t: W('c5-4', 'giai') + 0.3},
          {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 3', t: W('c5-4', 'giai') + 0.6},
          {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 4', t: W('c5-4', 'giai') + 0.9},
        ]}
      />
      <TheChu t={t} tu={W('c5-4', 'cho')} y={700} icon="bacSi" text="Giai đoạn giúp bác sĩ chọn cách điều trị phù hợp" co={38} sang />
    </Canh>

    {/* c5-6 NGHIÊM: số sống còn, không SFX */}
    <Canh t={t} id="c5-6">
      <TheChu t={t} tu={S('c5-6') + 0.3} y={150} icon="canhBao" text="Tỷ lệ sống thêm sau 5 năm" co={42} />
      <SoLon t={t} tu={W('c5-6', 'khoảng')} den={W('c5-6', 'khi đã') - 0.15} so="khoảng 65%" moTa="khi bệnh còn khu trú" x={70} y={320} w={980} co={120} />
      <SoLon t={t} tu={W('c5-6', 'khi đã')} so="khoảng 10%" moTa="khi bệnh đã lan xa" x={70} y={320} w={980} co={120} />
      <Nguon t={t} tu={W('c5-6', 'theo')} text="Hoa Kỳ, 2016–2022, NCI SEER" />
    </Canh>

    {/* c5-7 NGHIÊM */}
    <Canh t={t} id="c5-7">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c5-7', 'hiện'), icon: 'nguoi', text: 'Khoảng 1/4 phát hiện khi còn khu trú', co: 42},
          {tu: W('c5-7', 'và hơn'), icon: 'canhBao', text: 'Hơn 1/2 đã lan xa lúc chẩn đoán', co: 42},
          {tu: W('c5-7', 'đây'), icon: 'khienBaoVe', text: 'Số trung bình, không dự đoán cho riêng ai', sang: true, co: 42},
        ]}
      />
      <Nguon t={t} tu={S('c5-7') + 1} text="NCI SEER" />
    </Canh>
  </>
);

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Canh t={t} id="c6-1">
      <Chuong t={t} id="c6-1" so={6} />
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c6-1', 'video'), icon: 'hoSo', text: 'Video không thay bác sĩ chọn cách điều trị'},
          {tu: W('c6-1', 'mỗi'), icon: 'nguoi', text: 'Mỗi người một hướng, theo loại bệnh và giai đoạn', sang: true},
          {tu: W('c6-1', 'quyết'), icon: 'bacSi', text: 'Quyết định cùng bác sĩ điều trị', co: 40},
        ]}
      />
    </Canh>

    <Canh t={t} id="c6-2">
      <DanhSachTick
        t={t}
        x={60}
        y={140}
        w={960}
        co={36}
        tieuDe="Lựa chọn điều trị phụ thuộc"
        dong={[
          {text: 'Giai đoạn bệnh', t: W('c6-2', 'giai'), bieuTuong: 'nutChiSe'},
          {text: 'Loại ung thư phổi', t: W('c6-2', 'loại'), bieuTuong: 'phoi'},
          {text: 'Đặc điểm sinh học của khối u', t: W('c6-2', 'đặc'), bieuTuong: 'diTruyen'},
          {text: 'Sức khoẻ chung', t: W('c6-2', 'sức'), bieuTuong: 'nguoi'},
        ]}
      />
      <TheChu t={t} tu={W('c6-2', 'thường')} y={690} icon="khienBaoVe" text="Thường phối hợp nhiều cách" co={42} sang />
    </Canh>

    <Canh t={t} id="c6-3">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c6-3', 'phẫu'), icon: 'bacSi', text: 'Phẫu thuật: cắt bỏ khối u khi còn khu trú'},
          {tu: W('c6-3', 'xạ'), icon: 'tiaXa', text: 'Xạ trị: dùng tia năng lượng cao', sang: true},
        ]}
      />
    </Canh>

    <Canh t={t} id="c6-4">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c6-4', 'hoá'), icon: 'thuocGiot', text: 'Hoá trị: thuốc tác động lên tế bào đang phân chia'},
          {tu: W('c6-4', 'thuốc', 1), icon: 'diTruyen', text: 'Thuốc nhắm trúng đích: dùng khi có đột biến phù hợp', sang: true},
          {tu: W('c6-4', 'liệu'), icon: 'khienBaoVe', text: 'Liệu pháp miễn dịch: giúp hệ miễn dịch nhận ra tế bào ung thư'},
        ]}
      />
    </Canh>

    {/* c6-6 NGHIÊM: chăm sóc giảm nhẹ, không số sống còn, không SFX */}
    <Canh t={t} id="c6-6">
      <TheChu t={t} tu={W('c6-6', 'song')} y={150} icon="nhipTim" text="Chăm sóc giảm nhẹ: song song với điều trị, từ sớm" co={38} sang />
      <Hien t={t} tu={W('c6-6', 'giúp') - 0.1} den={W('c6-6', 'trong') - 0.2} dy={0}>
        <DanhSachTick
          t={t}
          x={60}
          y={340}
          w={960}
          co={34}
          tieuDe="Giúp người bệnh"
          dong={[
            {text: 'Bớt khó thở', t: W('c6-6', 'bớt'), bieuTuong: 'hitTho'},
            {text: 'Bớt đau', t: W('c6-6', 'bớt', 1), bieuTuong: 'canhBao'},
            {text: 'Bớt lo lắng', t: W('c6-6', 'bớt', 2), bieuTuong: 'nguoi'},
          ]}
        />
      </Hien>
      <TheChu t={t} tu={W('c6-6', 'và hỗ')} den={W('c6-6', 'trong') - 0.2} y={750} icon="nha" text="Hỗ trợ cả gia đình" />
      <TheChu t={t} tu={W('c6-6', 'trong')} y={340} icon="sach" text="Một nghiên cứu nhỏ (NEJM, 2010) ghi nhận chất lượng sống tốt hơn" co={36} sang />
    </Canh>

    <Canh t={t} id="c6-7">
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c6-7', 'điều'), icon: 'khienBaoVe', text: 'Điều trị ngày càng nhiều lựa chọn hơn trước', sang: true},
          {tu: W('c6-7', 'nhưng'), icon: 'bacSi', text: 'Vẫn cần bác sĩ cân nhắc cho từng người'},
        ]}
      />
    </Canh>
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Canh t={t} id="c7-1">
      <Chuong t={t} id="c7-1" so={7} />
      <CotThe
        t={t}
        y={170}
        gap={22}
        muc={[
          {tu: W('c7-1', 'ung'), icon: 'phoi', text: 'Ung thư phổi thường không có triệu chứng sớm'},
          {tu: W('c7-1', 'thuốc'), icon: 'thuocLa', text: 'Thuốc lá là nguyên nhân lớn nhất, tránh được', sang: true},
          {tu: W('c7-1', 'và người'), icon: 'mayCT', text: 'Nhóm nguy cơ cao: hỏi bác sĩ về CT liều thấp'},
        ]}
      />
    </Canh>

    <Canh t={t} id="c7-2">
      <DanhSachTick
        t={t}
        x={60}
        y={150}
        w={960}
        co={38}
        tieuDe="Đi khám khi"
        dong={[
          {text: 'Ho kéo dài trên 3 tuần', t: W('c7-2', 'ho'), bieuTuong: 'hitTho'},
          {text: 'Ho ra máu', t: W('c7-2', 'ho ra'), bieuTuong: 'canhBao'},
          {text: 'Sụt cân không rõ lý do', t: W('c7-2', 'sụt'), bieuTuong: 'canNang'},
        ]}
      />
      <TheChu t={t} tu={W('c7-2', 'với')} y={620} icon="mayCT" text="50–80 tuổi, từ 20 gói-năm, còn hút hoặc bỏ chưa quá 15 năm: hỏi bác sĩ về CT liều thấp" phu="Hội Ung thư Hoa Kỳ không giới hạn số năm bỏ thuốc" co={36} sang />
      <Nguon t={t} tu={W('c7-2', 'với')} text="Khuyến cáo USPSTF 2021 (Hoa Kỳ)" />
    </Canh>

    <Canh t={t} id="c7-3">
      <Hien t={t} tu={S('c7-3')} den={tKet()} dy={0}>
        <CotThe
          t={t}
          y={150}
          gap={20}
          muc={[
            {tu: W('c7-3', 'nếu'), icon: 'thuocLa', text: 'Nếu bạn đang hút thuốc: bỏ thuốc là việc tốt nhất cho phổi', sang: true},
            {tu: W('c7-3', 'và bác'), icon: 'mayCT', text: 'Thuộc nhóm nguy cơ cao: hỏi bác sĩ về tầm soát'},
            {tu: W('c7-3', 'xin'), icon: 'nha', text: 'Xin đừng kỳ thị người bệnh ung thư phổi'},
            {tu: W('c7-3', 'hãy'), icon: 'chiaSe', text: 'Chia sẻ video này cho người thân', sang: true},
          ]}
        />
      </Hien>
      <ManKetRuou t={t} tu={tKet()} />
    </Canh>
  </>
);
