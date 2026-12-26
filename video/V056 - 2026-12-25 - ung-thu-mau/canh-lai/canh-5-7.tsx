/* V056, chương 5 (Điều trị ở mức tổng quát), chương 6 (Nguyên nhân và hiểu lầm) và chương 7 (Lời kết), nhịp cảnh bản 2: mỗi câu/ý một ảnh.
   Cảnh NGHIÊM (không SFX, máy chậm): c5-5, c5-6, c5-8, c5-9. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {ANH_MOI as N} from './anh-moi';
import {Chuong, IMG} from './chung';
import {Chuoi, mw, Xep} from './nhip';

/** Mốc bắt đầu màn kết (câu "Follow ..."); phụ đề tắt từ mốc này (xem video.tsx) */
export const tKet = () => W('c7-3', 'follow') - 0.3;

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => {
  const tTap = W('c5-4', 'theo');
  const tSang = W('c5-9', 'điều có') - 0.1;
  return (
    <>
      <Chuoi
        t={t}
        id="c5-1"
        ben="l"
        ca={[
          {anh: IMG.hoaTri, k: <Chuong t={t} id="c5-1" so={5} />},
          {tu: mw('c5-1', 'mỗi'), anh: N.giaDinhBaThe},
          {tu: mw('c5-1', 'quyết'), anh: N.tuVanHaiNguoi},
          {tu: mw('c5-1', 'và', 1), anh: N.cuaSoChieuToi},
        ]}
        the={
          <Xep
            t={t}
            b="l"
            y={200}
            gap={24}
            co={40}
            muc={[
              {tu: W('c5-1', 'video'), icon: 'bacSi', text: 'Chỉ là bức tranh chung. Không thay lời bác sĩ.', sang: true, h: 190},
              {tu: W('c5-1', 'quyết'), icon: 'hoSo', text: 'Quyết định do bác sĩ và người bệnh cùng bàn', co: 38, h: 190},
            ]}
          />
        }
      />

      <Chuoi
        t={t}
        id="c5-2"
        ca={[
          {anh: N.tuiTruyen, callouts: [{text: 'Hóa trị', at: {x: 0.5, y: 0.45}, box: {x: 0.24, y: 0.28}, t: W('c5-2', 'hóa')}]},
          {tu: mw('c5-2', 'người'), anh: IMG.hoaTri, ben: 'r'},
        ]}
        the={
          <Xep
            t={t}
            b="r"
            y={300}
            gap={26}
            co={42}
            muc={[
              {tu: W('c5-2', 'truyền'), icon: 'giot', text: 'Truyền máu', h: 120},
              {tu: W('c5-2', 'kháng'), icon: 'thuoc', text: 'Kháng sinh hỗ trợ', h: 120},
            ]}
          />
        }
      />

      <Chuoi
        t={t}
        id="c5-3"
        ben="l"
        ca={[
          {anh: N.chiaKhoa},
          {tu: mw('c5-3', 'tế bào'), anh: N.proteinBatThuong},
          {tu: mw('c5-3', 'và'), anh: IMG.thuoc},
          {tu: mw('c5-3', 'theo'), anh: N.nguoiKhoeVuon},
          {tu: mw('c5-3', 'và', 1), anh: N.capGiaBenHo},
        ]}
        the={
          <>
            <Xep
              t={t}
              b="l"
              y={190}
              gap={18}
              co={34}
              muc={[
                {tu: W('c5-3', 'với'), icon: 'thuoc', text: 'CML: thuốc nhắm trúng đích', sang: true, co: 40, h: 112},
                {tu: W('c5-3', 'tế bào'), icon: 'diTruyen', text: 'Có một protein bất thường làm tế bào phát triển mất kiểm soát', h: 170},
                {tu: W('c5-3', 'thuốc dạng'), icon: 'thuoc', gach: true, text: 'Thuốc uống mỗi ngày chặn đúng protein đó', sang: true, h: 150},
                {tu: W('c5-3', 'theo'), icon: 'tick', text: 'Đa số người bệnh đáp ứng, thường kéo dài nhiều năm', h: 150},
              ]}
            />
            <Nguon t={t} tu={S('c5-3') + 1} text="Hội Ung thư Hoa Kỳ" />
          </>
        }
      />

      <Chuoi
        t={t}
        id="c5-4"
        ben="r"
        ca={[{anh: N.cll}, {tu: mw('c5-4', 'nhiều'), anh: IMG.ongMau}]}
        the={
          <>
            <Xep
              t={t}
              b="r"
              y={180}
              gap={16}
              co={36}
              muc={[
                {tu: S('c5-4') + 0.3, icon: 'dongHoCat', text: 'CLL giai đoạn sớm, chưa có triệu chứng', sang: true, co: 38, h: 150},
                {tu: W('c5-4', 'nhiều'), icon: 'lich', text: 'Nhiều người chỉ cần theo dõi định kỳ', phu: 'chưa cần điều trị ngay', h: 170},
                {tu: tTap, icon: 'lich', text: 'Khám định kỳ', h: 100},
                {tu: tTap + 0.9, icon: 'ongNghiem', text: 'Xét nghiệm máu', h: 100},
                {tu: W('c5-4', 'chưa', 1) - 0.1, icon: 'bacSi', text: 'Điều trị khi cần', sang: true, h: 100},
              ]}
            />
            <Nguon t={t} tu={S('c5-4') + 1} text="Viện Ung thư Quốc gia Hoa Kỳ (NCI)" />
          </>
        }
      />

      {/* c5-5 NGHIÊM: CAR-T, từng bước một ảnh, nhạc hạ nhẹ */}
      <Chuoi
        t={t}
        id="c5-5"
        nghiem
        ca={[
          {anh: N.all},
          {
            tu: mw('c5-5', 'còn'),
            anh: IMG.carT,
            callouts: [
              {text: 'Tế bào T', at: {x: 0.32, y: 0.5}, box: {x: 0.2, y: 0.26}, t: W('c5-5', 'còn') + 0.5},
              {text: 'Tế bào bệnh', at: {x: 0.66, y: 0.5}, box: {x: 0.8, y: 0.26}, t: W('c5-5', 'còn') + 1.4},
            ],
          },
          {tu: mw('c5-5', 'tế bào t'), anh: N.layTeBaoT, ben: 'l'},
          {tu: mw('c5-5', 'biến'), anh: N.phongNuoiCay, ben: 'l'},
          {tu: mw('c5-5', 'rồi', 0, 0.5), anh: N.truyenTeBao, ben: 'l'},
          {tu: mw('c5-5', 'liệu pháp này'), anh: IMG.hoaTri, ben: 'l'},
          {tu: mw('c5-5', 'không phải'), anh: IMG.carT, ben: 'l'},
        ]}
        the={
          <Xep
            t={t}
            b="l"
            y={180}
            gap={18}
            co={34}
            muc={[
              {tu: W('c5-5', 'tế bào t'), icon: 'giot', text: 'Bước 1: Lấy tế bào T từ máu người bệnh', h: 130},
              {tu: W('c5-5', 'biến'), icon: 'diTruyen', text: 'Bước 2: Biến đổi trong phòng thí nghiệm', h: 130},
              {tu: W('c5-5', 'rồi'), icon: 'ongTiem', text: 'Bước 3: Truyền trở lại', sang: true, h: 110},
              {tu: W('c5-5', 'liệu pháp này'), icon: 'canhBao', text: 'Chỉ cho một số người; có thể có tác dụng phụ nghiêm trọng', h: 150},
            ]}
          />
        }
      />

      {/* c5-6 NGHIÊM: ghép tế bào gốc */}
      <Chuoi
        t={t}
        id="c5-6"
        nghiem
        ben="r"
        ca={[
          {anh: IMG.tteGoc},
          {tu: mw('c5-6', 'là', 1), anh: N.phongCachLy},
          {tu: mw('c5-6', 'tế', 1), anh: N.teBaoGocVaoTuy},
          {tu: mw('c5-6', 'đây'), anh: IMG.banKham},
          {tu: mw('c5-6', 'nên'), anh: N.canThangBang},
        ]}
        the={
          <Xep
            t={t}
            b="r"
            y={170}
            gap={14}
            co={32}
            muc={[
              {tu: W('c5-6', 'ghép'), icon: 'xuong', text: 'Ghép tế bào gốc (ghép tủy)', sang: true, co: 38, h: 100},
              {tu: W('c5-6', 'sau'), icon: 'thuocGiot', text: 'Điều trị liều rất cao', h: 96},
              {tu: W('c5-6', 'người hiến'), icon: 'giot', text: 'Truyền tế bào gốc khoẻ của người hiến', h: 130},
              {tu: W('c5-6', 'dựng'), icon: 'xuong', text: 'Dựng lại tủy xương', sang: true, h: 96},
              {tu: W('c5-6', 'đây'), icon: 'canhBao', text: 'Điều trị nặng, có biến chứng nghiêm trọng', h: 130},
            ]}
          />
        }
      />

      <Chuoi
        t={t}
        id="c5-7"
        ben="l"
        ca={[{anh: N.dieuDuongChinhGoi}, {tu: mw('c5-7', 'giúp'), anh: IMG.giaDinh}]}
        the={
          <Xep
            t={t}
            b="l"
            y={200}
            gap={24}
            co={40}
            muc={[
              {tu: S('c5-7') + 0.3, icon: 'banTay', text: 'Điều trị hỗ trợ và chăm sóc giảm nhẹ', sang: true, h: 190},
              {tu: W('c5-7', 'giúp'), icon: 'tick', text: 'Bớt khó chịu, bớt lo lắng, hỗ trợ cả gia đình', co: 36, h: 190},
            ]}
          />
        }
      />

      {/* c5-8 NGHIÊM: một con số, chữ hiện chậm */}
      <Chuoi
        t={t}
        id="c5-8"
        nghiem
        ben="r"
        ca={[
          {anh: N.giaDinhBaThe},
          {tu: mw('c5-8', 'theo dữ'), anh: N.banHoSo},
          {tu: mw('c5-8', 'giai'), anh: N.conDuongRuong},
          {tu: mw('c5-8', 'khoảng'), anh: N.mamCayNon},
          {tu: mw('c5-8', 'tính'), anh: N.giaDinhBaThe},
        ]}
        the={
          <>
            <Xep t={t} b="r" y={190} muc={[{tu: S('c5-8') + 0.5, text: 'Sống sau 5 năm: con số chung', sang: true, co: 44, h: 90}]} />
            <SoLon t={t} tu={W('c5-8', 'sáu')} so="khoảng 69%" moTa="người mắc bệnh bạch cầu còn sống sau 5 năm" phu="tính chung mọi loại bệnh bạch cầu và mọi lứa tuổi, giai đoạn 2016–2022" x={1100} y={310} w={760} co={104} />
            <Nguon t={t} tu={S('c5-8') + 1} text="NCI SEER" />
          </>
        }
      />

      {/* c5-9 NGHIÊM: hai số của trẻ em, rồi khung sáng ấm khi nói "y học đã tiến bộ" */}
      <Chuoi
        t={t}
        id="c5-9"
        nghiem
        ben="l"
        ca={[
          {anh: N.treCamBut},
          {tu: mw('c5-9', 'con'), anh: N.treXepKhoi},
          {tu: mw('c5-9', 'của', 1), anh: IMG.giaDinh},
          {tu: mw('c5-9', 'đây'), anh: N.conDuongRuong},
          {tu: mw('c5-9', 'không'), anh: N.cuaSoChieuToi},
          {tu: tSang, anh: N.phongSang},
          {tu: mw('c5-9', 'và người'), anh: IMG.binhMinh},
        ]}
        the={
          <>
            <Xep t={t} b="l" y={185} muc={[{tu: S('c5-9') + 0.5, den: tSang - 0.1, text: 'Ở trẻ em, kết quả khác hơn', sang: true, co: 40, h: 80}]} />
            <SoLon t={t} tu={W('c5-9', 'all')} den={tSang - 0.1} so="khoảng 90%" moTa="ALL ở trẻ em" x={60} y={285} w={760} co={80} />
            <SoLon t={t} tu={W('c5-9', 'aml')} den={tSang - 0.1} so="65–70%" moTa="AML ở trẻ em" x={60} y={525} w={760} co={80} />
            <Xep t={t} b="l" y={770} muc={[{tu: W('c5-9', 'đây'), den: tSang - 0.1, icon: 'canhBao', text: 'Số trung bình của nhóm trẻ điều trị cách đây ít nhất 5 năm, không dự đoán cho riêng ai', co: 28, h: 150}]} />
            <Nguon t={t} tu={S('c5-9') + 1} den={tSang - 0.1} text="Hội Ung thư Hoa Kỳ" />
            <Xep t={t} b="l" y={200} muc={[{tu: tSang + 0.3, icon: 'tick', text: 'Y học đã tiến bộ, người bệnh có nhiều lựa chọn hơn', sang: true, co: 40, h: 190}]} />
          </>
        }
      />
    </>
  );
};

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c6-1"
      ben="r"
      ca={[{anh: N.cuaSoChieuToi, k: <Chuong t={t} id="c6-1" so={6} />}, {tu: mw('c6-1', 'câu'), anh: IMG.tuy}]}
      the={
        <>
          <Xep t={t} b="r" y={330} muc={[{tu: W('c6-1', 'câu'), icon: 'dauHoi', text: 'Đa số người bệnh: chưa rõ nguyên nhân', sang: true, co: 44, h: 190}]} />
          <Nguon t={t} tu={S('c6-1') + 1} text="Hội Ung thư Hoa Kỳ" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c6-2"
      ben="l"
      ca={[
        {anh: IMG.diTruyen},
        {tu: mw('c6-2', 'hút'), anh: N.thuocLaBopNat},
        {tu: mw('c6-2', 'tiếp'), anh: N.hoaChat},
        {tu: mw('c6-2', 'bức'), anh: N.mayXaTri},
        {tu: mw('c6-2', 'từng'), anh: N.tuiTruyen},
        {tu: mw('c6-2', 'một số', 1), anh: N.adn},
        {tu: mw('c6-2', 'và bệnh'), anh: N.mayDemMau},
        {tu: mw('c6-2', 'có yếu'), anh: IMG.binhMinh},
        {tu: mw('c6-2', 'và', 1), anh: N.nguoiKhoeVuon},
      ]}
      the={
        <>
          <Xep t={t} b="l" y={180} muc={[{tu: S('c6-2') + 0.3, text: 'Những yếu tố có thể làm tăng nguy cơ', sang: true, co: 38, h: 100}]} />
          <Xep
            t={t}
            b="l"
            x={60}
            w={372}
            y={300}
            gap={14}
            co={28}
            muc={[
              {tu: W('c6-2', 'hút'), icon: 'thuocLa', text: 'Hút thuốc lá', h: 112},
              {tu: W('c6-2', 'bức'), icon: 'tiaXa', text: 'Bức xạ liều cao', h: 112},
              {tu: W('c6-2', 'di truyền'), icon: 'diTruyen', text: 'Một số hội chứng di truyền', h: 130},
            ]}
          />
          <Xep
            t={t}
            b="l"
            x={448}
            w={372}
            y={300}
            gap={14}
            co={28}
            muc={[
              {tu: W('c6-2', 'benzen'), icon: 'loThuoc', text: 'Benzen (hóa chất)', h: 112},
              {tu: W('c6-2', 'từng'), icon: 'thuocGiot', text: 'Từng hóa trị hoặc xạ trị', h: 112},
              {tu: W('c6-2', 'bệnh máu'), icon: 'giot', text: 'Bệnh máu mạn tính', h: 130},
            ]}
          />
          <Xep t={t} b="l" y={720} muc={[{tu: W('c6-2', 'có yếu'), icon: 'canhBao', text: 'Có yếu tố nguy cơ không có nghĩa là chắc chắn bị bệnh', co: 34, sang: true, h: 170}]} />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c6-3"
      ben="r"
      ca={[
        {anh: IMG.banKham},
        {tu: mw('c6-3', 'thứ nhất'), anh: N.phoDong},
        {tu: mw('c6-3', 'bạn'), anh: N.buaComChung},
        {tu: mw('c6-3', 'thứ hai'), anh: IMG.giaDinh},
        {tu: mw('c6-3', 'ngoài'), anh: N.thucPhamSat},
      ]}
      the={
        <Xep
          t={t}
          b="r"
          y={190}
          gap={26}
          co={42}
          muc={[
            {tu: W('c6-3', 'thứ nhất'), icon: 'tick', text: 'Ung thư máu không lây', phu: 'Ăn chung, ở chung, chăm sóc người bệnh đều không lây', phuTu: W('c6-3', 'bạn'), sang: true, h: 290},
            {tu: W('c6-3', 'thứ hai'), icon: 'banTay', text: 'Người bệnh không có lỗi', phu: 'Ngoài hút thuốc lá, chưa có thói quen nào được chứng minh là gây bệnh bạch cầu', phuTu: W('c6-3', 'ngoài'), sang: true, h: 330},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c6-4"
      ben="l"
      ca={[
        {anh: N.cuaSoChieuToi},
        {tu: mw('c6-4', 'không'), anh: N.thuocLaBopNat},
        {tu: mw('c6-4', 'tránh'), anh: N.hoaChat},
        {tu: mw('c6-4', 'và'), anh: N.phongKhamDauNgo},
      ]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={180}
            gap={16}
            co={34}
            muc={[
              {tu: S('c6-4') + 0.3, icon: 'canhBao', text: 'Chưa có cách phòng ngừa được chứng minh cho phần lớn các loại', co: 34, h: 150},
              {tu: W('c6-4', 'việc'), text: 'Việc chủ động nhất', sang: true, co: 38, h: 80},
              {tu: W('c6-4', 'không'), icon: 'thuocLa', text: 'Không hút thuốc lá', h: 108},
              {tu: W('c6-4', 'tránh'), icon: 'loThuoc', text: 'Tránh hóa chất độc hại như benzen ở nơi làm việc', h: 150},
              {tu: W('c6-4', 'đi khám'), icon: 'bacSi', text: 'Đi khám sớm khi dấu hiệu kéo dài', h: 110},
            ]}
          />
          <Nguon t={t} tu={S('c6-4') + 1} text="Hội Ung thư Hoa Kỳ" />
        </>
      }
    />
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c7-1"
      ben="r"
      ca={[
        {anh: IMG.mau, k: <Chuong t={t} id="c7-1" so={7} />},
        {tu: mw('c7-1', 'và'), anh: IMG.phet},
        {tu: mw('c7-1', 'mệt'), anh: IMG.metMoi},
        {tu: mw('c7-1', 'nên'), anh: N.tinTuc},
        {tu: mw('c7-1', 'và', 1), anh: N.phongChoDongHo},
      ]}
      the={
        <Xep
          t={t}
          b="r"
          y={260}
          gap={26}
          co={38}
          muc={[
            {tu: S('c7-1') + 0.4, icon: 'tick', text: 'Ung thư máu là tên gọi chung; bệnh bạch cầu là một nhóm', sang: true, h: 190},
            {tu: W('c7-1', 'nên'), icon: 'canhBao', text: 'Đừng tự chẩn đoán, cũng đừng bỏ qua khi dấu hiệu kéo dài', h: 190},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c7-2"
      ben="l"
      ca={[
        {anh: IMG.ongMau},
        {tu: mw('c7-2', 'còn'), anh: N.giayChuyenKhoa},
        {tu: mw('c7-2', 'điều'), anh: N.thuocNhieuDang},
        {tu: mw('c7-2', 'cùng'), anh: N.dieuDuongChinhGoi},
        {tu: mw('c7-2', 'nếu'), anh: N.chaoChoNguoiThan},
        {tu: mw('c7-2', 'xin'), anh: IMG.giaDinh},
      ]}
      the={
        <Xep
          t={t}
          b="l"
          y={190}
          gap={20}
          co={36}
          muc={[
            {tu: S('c7-2') + 0.2, text: 'Điều cần nhớ', sang: true, co: 42, h: 84},
            {tu: W('c7-2', 'công'), icon: 'ongNghiem', text: 'Công thức máu: bước đầu', h: 108},
            {tu: W('c7-2', 'chẩn'), icon: 'bacSi', text: 'Chẩn đoán chắc chắn: bác sĩ huyết học', h: 150},
            {tu: W('c7-2', 'điều'), icon: 'banTay', text: 'Điều trị nhiều hướng, kèm chăm sóc hỗ trợ', h: 150},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c7-3"
      ben="l"
      ca={[
        {anh: N.cuaSoChieuToi},
        {tu: mw('c7-3', 'một buổi'), anh: IMG.banKham},
        {tu: mw('c7-3', 'hãy'), anh: N.haiNguoiXemDienThoai},
        {tu: mw('c7-3', 'thông'), anh: IMG.binhMinh},
      ]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={200}
            gap={24}
            co={40}
            muc={[
              {tu: W('c7-3', 'nếu'), den: tKet(), icon: 'bacSi', text: 'Một buổi khám cho câu trả lời chắc chắn hơn mọi nỗi lo', sang: true, h: 190},
              {tu: W('c7-3', 'hãy'), den: tKet(), icon: 'chiaSe', text: 'Chia sẻ video này cho người thân đang băn khoăn', h: 190},
            ]}
          />
          <ManKetRuou t={t} tu={tKet()} />
        </>
      }
    />
  </>
);
