/* V056, chương 2 (Máu được tạo ra thế nào), chương 3 (Dấu hiệu cần để ý) và chương 4 (Chẩn đoán), nhịp cảnh bản 2: mỗi câu/ý một ảnh.
   Cảnh NGHIÊM (tế bào bất thường, không SFX, máy chậm): c2-2, c2-3. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {Nguon} from '../../src/common/khuon-lai';
import {S, W} from './moc';
import {ANH_MOI as N} from './anh-moi';
import {Chuong, IMG} from './chung';
import {Chuoi, mw, Xep} from './nhip';

const HO_PHACH = 'rgba(255,190,90,0.5)';
const DO_DIU = 'rgba(255,90,80,0.45)';

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => {
  const tt = t >= W('c2-4', 'đó');
  return (
    <>
      <Chuoi
        t={t}
        id="c2-1"
        ca={[
          {anh: IMG.tuy, k: <Chuong t={t} id="c2-1" so={2} />},
          {
            tu: mw('c2-1', 'một'),
            anh: IMG.chau,
            glow: {x: 0.5, y: 0.45, radius: 0.28, color: DO_DIU, from: mw('c2-1', 'một') + 0.4, pulse: true},
            callouts: [{text: 'Xương chậu', at: {x: 0.55, y: 0.42}, box: {x: 0.24, y: 0.3}, t: mw('c2-1', 'một') + 0.5}],
          },
          {tu: mw('c2-1', 'hồng'), anh: N.hongCau, ben: 'r'},
          {tu: mw('c2-1', 'bạch'), anh: N.bachCauNuotVk, ben: 'r'},
          {tu: mw('c2-1', 'tiểu'), anh: N.tieuCauBitVet, ben: 'r'},
        ]}
        the={
          <Xep
            t={t}
            b="r"
            y={250}
            gap={26}
            co={40}
            muc={[
              {tu: W('c2-1', 'hồng'), icon: 'binhOxy', text: 'Hồng cầu: mang oxy', sang: true, h: 120},
              {tu: W('c2-1', 'bạch'), icon: 'khienBaoVe', text: 'Bạch cầu: chống nhiễm trùng', h: 120},
              {tu: W('c2-1', 'tiểu'), icon: 'giot', text: 'Tiểu cầu: giúp máu đông', h: 120},
            ]}
          />
        }
      />

      {/* c2-2 NGHIÊM: từ một tế bào biến đổi tới cụm tế bào non chen lấn */}
      <Chuoi
        t={t}
        id="c2-2"
        nghiem
        ca={[
          {anh: N.teBaoNonBienDoi, glow: {x: 0.5, y: 0.5, radius: 0.22, color: DO_DIU, from: S('c2-2') + 1.2, pulse: true}},
          {
            tu: mw('c2-2', 'những'),
            anh: IMG.mauBenh,
            glow: {x: 0.5, y: 0.5, radius: 0.3, color: DO_DIU, from: W('c2-2', 'những') + 0.3, pulse: true},
            callouts: [{text: 'Tế bào non bất thường', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.22}, t: W('c2-2', 'những') + 0.4}],
          },
          {tu: mw('c2-2', 'nên'), anh: N.khoeVaBatThuong},
        ]}
      />

      {/* c2-3 NGHIÊM: chen lấn, tủy khó làm đủ tế bào khoẻ, tràn vào máu */}
      <Chuoi
        t={t}
        id="c2-3"
        nghiem
        ca={[
          {anh: N.tuyChatDay},
          {tu: mw('c2-3', 'khiến'), anh: IMG.tuy},
          {
            tu: mw('c2-3', 'và'),
            anh: IMG.mauBenh,
            glow: {x: 0.5, y: 0.5, radius: 0.3, color: DO_DIU, from: mw('c2-3', 'và'), pulse: true},
            flows: [{from: {x: 0.5, y: 0.5}, to: {x: 0.9, y: 0.4}, t: W('c2-3', 'tràn') - 0.6, cong: 0.14, color: 'rgba(255,120,100,0.9)'}],
            callouts: [{text: 'Có thể tràn vào máu', at: {x: 0.88, y: 0.41}, box: {x: 0.66, y: 0.7}, t: W('c2-3', 'tràn')}],
          },
        ]}
      />

      <Chuoi
        t={t}
        id="c2-4"
        ben="r"
        ca={[
          {anh: IMG.mau},
          {tu: mw('c2-4', 'thiếu hồng'), anh: N.tayXanhXao},
          {tu: mw('c2-4', 'thiếu bạch'), anh: N.nguoiNamSot},
          {tu: mw('c2-4', 'thiếu tiểu'), anh: IMG.bamTim},
          {tu: mw('c2-4', 'đó'), anh: IMG.metMoi},
        ]}
        the={
          <>
            <Xep
              t={t}
              b="r"
              y={200}
              gap={22}
              co={42}
              muc={[
                {tu: W('c2-4', 'thiếu hồng'), icon: 'thieuMau', text: 'Thiếu hồng cầu', phu: 'Mệt, xanh xao', phuTu: W('c2-4', 'gây'), sang: !tt, mo: tt ? 0.9 : 1, h: 190},
                {tu: W('c2-4', 'thiếu bạch'), icon: 'nhiemTrung', text: 'Thiếu bạch cầu khoẻ', phu: 'Dễ nhiễm trùng', phuTu: W('c2-4', 'làm dễ'), h: 190},
                {tu: W('c2-4', 'thiếu tiểu'), icon: 'giot', text: 'Thiếu tiểu cầu', phu: 'Bầm tím, chảy máu', phuTu: W('c2-4', 'gây', 1), h: 190},
              ]}
            />
            <Nguon t={t} tu={S('c2-4') + 1} text="Hội Ung thư Hoa Kỳ" />
          </>
        }
      />

      <Chuoi
        t={t}
        id="c2-5"
        ben="l"
        ca={[{anh: N.nguoiKhoeVuon}, {tu: mw('c2-5', 'và'), anh: IMG.ongMau}]}
        the={
          <>
            <Xep t={t} b="l" y={200} muc={[{tu: W('c2-5', 'thể mạn'), den: mw('c2-5', 'và'), icon: 'dongHoCat', text: 'Thể mạn tính: tiến triển chậm, nhiều người chưa có triệu chứng', co: 38, sang: true}]} />
            <Xep t={t} b="l" y={200} muc={[{tu: W('c2-5', 'phát'), icon: 'ongNghiem', text: 'Có thể phát hiện tình cờ khi xét nghiệm máu vì lý do khác', co: 38, sang: true}]} />
          </>
        }
      />
    </>
  );
};

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c3-1"
      ben="r"
      ca={[
        {anh: IMG.banKham, k: <Chuong t={t} id="c3-1" so={3} />},
        {tu: mw('c3-1', 'chia'), anh: IMG.mau},
        {tu: mw('c3-1', 'do', 0, 0.15), anh: IMG.metMoi},
        {tu: mw('c3-1', 'yếu'), anh: N.tayXanhXao},
      ]}
      the={
        <Xep
          t={t}
          b="r"
          y={180}
          gap={14}
          co={34}
          muc={[
            {tu: W('c3-1', 'do'), icon: 'thieuMau', text: 'Do thiếu hồng cầu', sang: true, co: 40, h: 108},
            {tu: W('c3-1', 'mệt'), icon: 'nguoiLeoDoc', text: 'Mệt mỏi', h: 100},
            {tu: W('c3-1', 'yếu'), icon: 'nguoi', text: 'Yếu người', h: 100},
            {tu: W('c3-1', 'da'), icon: 'thieuMau', text: 'Da xanh xao', h: 100},
            {tu: W('c3-1', 'hoa mắt'), icon: 'mat', text: 'Hoa mắt', h: 100},
            {tu: W('c3-1', 'khó'), icon: 'hitTho', text: 'Khó thở', h: 100},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c3-2"
      ben="l"
      ca={[
        {anh: N.nguoiNamSot},
        {tu: mw('c3-2', 'do', 1), anh: IMG.bamTim, callouts: [{text: 'Bầm tím không rõ vì sao', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.3}, t: W('c3-2', 'dễ')}]},
        {tu: mw('c3-2', 'chảy'), anh: IMG.chayMau, callouts: [{text: 'Chảy máu cam, chân răng', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.28}, t: W('c3-2', 'chảy') + 0.3}]},
      ]}
      the={
        <Xep
          t={t}
          b="l"
          y={180}
          gap={14}
          co={36}
          muc={[
            {tu: W('c3-2', 'do'), icon: 'nhiemTrung', text: 'Thiếu bạch cầu khoẻ', sang: true, co: 40, h: 108},
            {tu: W('c3-2', 'hay sốt'), icon: 'canhBao', text: 'Hay sốt', h: 100},
            {tu: W('c3-2', 'nhiễm'), icon: 'nhiemTrung', text: 'Nhiễm trùng lâu khỏi, tái đi tái lại', h: 130},
            {tu: W('c3-2', 'do', 1), icon: 'giot', text: 'Thiếu tiểu cầu: dễ bầm tím', sang: true, h: 130},
            {tu: W('c3-2', 'chảy'), icon: 'giot', text: 'Chảy máu cam hoặc chân răng, nhiều hoặc lặp lại', h: 160},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c3-3"
      ben="r"
      ca={[
        {anh: N.dauGoi},
        {tu: mw('c3-3', 'bụng'), anh: N.hachBachHuyet},
        {tu: mw('c3-3', 'đổ'), anh: N.phongNguDem},
      ]}
      the={
        <Xep
          t={t}
          b="r"
          y={190}
          gap={16}
          co={36}
          muc={[
            {tu: W('c3-3', 'đau'), icon: 'xuong', text: 'Đau xương hoặc khớp', h: 108},
            {tu: W('c3-3', 'bụng'), icon: 'bung', text: 'Bụng đầy tức', h: 108},
            {tu: W('c3-3', 'hạch'), icon: 'nhiemTrung', text: 'Hạch to ở cổ, nách, bẹn', h: 108},
            {tu: W('c3-3', 'đổ'), icon: 'giot', text: 'Đổ mồ hôi ban đêm', h: 108},
            {tu: W('c3-3', 'sụt'), icon: 'canNang', text: 'Sụt cân không rõ lý do', h: 108},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c3-4"
      ben="r"
      ca={[
        {anh: IMG.banKham},
        {tu: mw('c3-4', 'chúng'), anh: N.vanPhongMet},
        {tu: mw('c3-4', 'như'), anh: N.thucPhamSat},
        {tu: mw('c3-4', 'phần'), anh: N.phoDong},
      ]}
      the={
        <Xep
          t={t}
          b="r"
          y={200}
          gap={22}
          co={40}
          muc={[
            {tu: W('c3-4', 'xin'), icon: 'canhBao', text: 'Không dấu hiệu nào là riêng của bệnh bạch cầu', sang: true, h: 190},
            {tu: W('c3-4', 'thiếu'), icon: 'thieuMau', text: 'Thiếu sắt', h: 108},
            {tu: W('c3-4', 'nhiễm'), icon: 'virus', text: 'Nhiễm virus', h: 108},
            {tu: W('c3-4', 'phần'), icon: 'khienBaoVe', text: 'Phần lớn người có các dấu hiệu này không bị ung thư máu', sang: true, h: 190},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c3-5"
      ben="l"
      ca={[
        {anh: N.phongChoDongHo},
        {tu: mw('c3-5', 'không'), anh: IMG.metMoi},
        {tu: mw('c3-5', 'nhiều'), anh: N.tayXanhXao},
        {tu: mw('c3-5', 'dễ'), anh: IMG.bamTim},
        {tu: mw('c3-5', 'bạn'), anh: N.phongKhamDauNgo},
        {tu: mw('c3-5', 'bác', 1), anh: IMG.ongMau},
        {tu: mw('c3-5', 'chuyển'), anh: N.giayChuyenKhoa},
      ]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={190}
            gap={16}
            co={38}
            muc={[
              {tu: S('c3-5') + 0.2, den: mw('c3-5', 'bạn', 0, 0.1), text: 'Khi nào nên đi khám', sang: true, co: 44, h: 90},
              {tu: W('c3-5', 'kéo'), den: mw('c3-5', 'bạn', 0, 0.1), icon: 'tick', text: 'Dấu hiệu kéo dài', h: 108},
              {tu: W('c3-5', 'không'), den: mw('c3-5', 'bạn', 0, 0.1), icon: 'tick', text: 'Không đỡ dù đã nghỉ ngơi', h: 108},
              {tu: W('c3-5', 'nhiều'), den: mw('c3-5', 'bạn', 0, 0.1), icon: 'tick', text: 'Nhiều dấu hiệu cùng lúc', h: 108},
            ]}
          />
          <Xep
            t={t}
            b="l"
            y={190}
            gap={16}
            co={40}
            muc={[
              {tu: W('c3-5', 'bác'), icon: 'bacSi', text: 'Bác sĩ gia đình', h: 112},
              {tu: W('c3-5', 'xét'), icon: 'ongNghiem', text: 'Xét nghiệm', h: 112},
              {tu: W('c3-5', 'chuyên'), icon: 'hoSo', text: 'Chuyên khoa huyết học', sang: true, h: 112},
            ]}
          />
        </>
      }
    />

    {/* c3-6: thẻ cấp cứu viền đỏ */}
    <Chuoi
      t={t}
      id="c3-6"
      ben="r"
      ca={[{anh: N.xeCapCuu}, {tu: mw('c3-6', 'khó'), anh: N.matNaOxy}, {tu: mw('c3-6', 'đau'), anh: N.tayOmDau}]}
      the={
        <>
          <Xep
            t={t}
            b="r"
            y={170}
            gap={14}
            co={36}
            muc={[
              {tu: S('c3-6') + 0.2, text: 'Đi cấp cứu ngay nếu có', sang: true, do: true, co: 42, h: 86},
              {tu: W('c3-6', 'sốt'), icon: 'canhBao', text: 'Sốt cao kèm rét run', do: true, h: 100},
              {tu: W('c3-6', 'khó'), icon: 'hitTho', text: 'Khó thở', do: true, h: 100},
              {tu: W('c3-6', 'chảy'), icon: 'giot', text: 'Chảy máu không cầm được', do: true, h: 100},
              {tu: W('c3-6', 'đau'), icon: 'canhBao', text: 'Đau đầu dữ dội', do: true, h: 100},
              {tu: W('c3-6', 'lú'), icon: 'canhBao', text: 'Lú lẫn, nói ngọng, yếu một bên người', do: true, h: 134},
            ]}
          />
          <Nguon t={t} tu={S('c3-6') + 1} text="Hội Ung thư Hoa Kỳ; Sức khoẻ & Đời sống" />
        </>
      }
    />
  </>
);

/* ---------- chương 4 ---------- */
export const Canh4 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c4-1"
      ca={[
        {anh: N.layMau, k: <Chuong t={t} id="c4-1" so={4} />},
        {tu: mw('c4-1', 'bằng'), anh: IMG.ongMau, callouts: [{text: 'Công thức máu', at: {x: 0.68, y: 0.47}, box: {x: 0.4, y: 0.2}, t: W('c4-1', 'bằng')}]},
        {tu: mw('c4-1', 'đếm'), anh: N.mayDemMau},
        {tu: mw('c4-1', 'bác'), anh: IMG.phet, callouts: [{text: 'Phết máu ngoại vi', at: {x: 0.5, y: 0.55}, box: {x: 0.76, y: 0.3}, t: W('c4-1', 'bác') + 0.4}]},
        {tu: mw('c4-1', 'có tế'), anh: IMG.mauBenh, ben: 'l'},
      ]}
      the={<Xep t={t} b="l" y={400} muc={[{tu: W('c4-1', 'có tế'), icon: 'kinhHienVi', text: 'Xem hình dạng tế bào, có tế bào non bất thường không', co: 38, sang: true}]} />}
    />

    <Chuoi
      t={t}
      id="c4-2"
      ben="r"
      ca={[
        {anh: IMG.ongMau},
        {tu: mw('c4-2', 'riêng'), anh: IMG.banKham},
        {tu: mw('c4-2', 'vì'), anh: N.vanPhongMet},
        {tu: mw('c4-2', 'khi'), anh: N.banXetNghiem},
      ]}
      the={
        <>
          <Xep
            t={t}
            b="r"
            y={200}
            gap={22}
            co={40}
            muc={[
              {tu: W('c4-2', 'công'), icon: 'ongNghiem', text: 'Bước 1: Công thức máu', h: 112},
              {tu: W('c4-2', 'riêng'), icon: 'canhBao', text: 'Riêng công thức máu chưa đủ để kết luận', h: 170},
              {tu: W('c4-2', 'khi bất'), icon: 'kinhHienVi', text: 'Bước 2: Xét nghiệm chuyên sâu', sang: true, h: 150},
            ]}
          />
          <Nguon t={t} tu={S('c4-2') + 1} text="Dân trí (ThS.BS Nguyễn Duy Anh)" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c4-3"
      ca={[
        {
          anh: IMG.chonHut,
          callouts: [{text: 'Chọc hút và sinh thiết tủy xương', at: {x: 0.42, y: 0.26}, box: {x: 0.72, y: 0.3}, t: W('c4-3', 'chọc')}],
        },
        {
          tu: mw('c4-3', 'thường'),
          anh: IMG.chau,
          glow: {x: 0.5, y: 0.45, radius: 0.22, color: HO_PHACH, from: W('c4-3', 'thường'), pulse: true},
          callouts: [{text: 'Thường lấy ở phía sau xương chậu', at: {x: 0.5, y: 0.3}, box: {x: 0.27, y: 0.3}, t: W('c4-3', 'thường') + 0.2}],
        },
        {tu: mw('c4-3', 'rồi'), anh: N.lamTuyKinh},
        {tu: mw('c4-3', 'với'), anh: IMG.phet, ben: 'r'},
      ]}
      the={<Xep t={t} b="r" y={380} muc={[{tu: W('c4-3', 'với'), icon: 'hoSo', text: 'Bạch cầu cấp: thường cần xem mẫu tủy mới chẩn đoán', co: 38, sang: true}]} />}
    />

    <Chuoi
      t={t}
      id="c4-4"
      ben="l"
      ca={[
        {anh: IMG.diTruyen},
        {tu: mw('c4-4', 'xét', 1), anh: N.adn},
        {tu: mw('c4-4', 'nhờ'), anh: N.haiDongTeBao},
        {tu: mw('c4-4', 'và', 1), anh: N.tuVanHaiNguoi},
        {tu: mw('c4-4', 'vì'), anh: N.thuocNhieuDang},
      ]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={200}
            gap={20}
            co={40}
            muc={[
              {tu: W('c4-4', 'dấu'), icon: 'kinhHienVi', text: 'Dấu ấn miễn dịch', h: 112},
              {tu: W('c4-4', 'di truyền') - 0.1, icon: 'diTruyen', text: 'Xét nghiệm di truyền', h: 112},
              {tu: W('c4-4', 'biết'), icon: 'tick', text: 'Biết chính xác loại bệnh', sang: true, h: 112},
              {tu: W('c4-4', 'chọn'), icon: 'hoSo', text: 'Chọn hướng điều trị phù hợp', sang: true, h: 112},
            ]}
          />
          <Nguon t={t} tu={S('c4-4') + 1} text="Hội Ung thư Hoa Kỳ" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c4-5"
      ben="r"
      ca={[{anh: IMG.banKham}, {tu: mw('c4-5', 'giúp'), anh: N.phoDong}, {tu: mw('c4-5', 'cách'), anh: N.phongKhamDauNgo}]}
      the={
        <>
          <Xep
            t={t}
            b="r"
            y={220}
            gap={26}
            co={38}
            muc={[
              {tu: W('c4-5', 'hiện'), icon: 'canhBao', text: 'Chưa có xét nghiệm tầm soát cho người khoẻ mạnh (bạch cầu cấp)', h: 190},
              {tu: W('c4-5', 'cách'), icon: 'bacSi', text: 'Cách tốt nhất: đi khám khi dấu hiệu kéo dài', sang: true, co: 42, h: 190},
            ]}
          />
          <Nguon t={t} tu={S('c4-5') + 1} text="Hội Ung thư Hoa Kỳ" />
        </>
      }
    />
  </>
);
