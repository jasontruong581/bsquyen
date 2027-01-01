/* V050, chương 5 (Điều trị và sống chung với bệnh), 6 (Khi nào đi khám, khi nào đi cấp cứu), 7 (Lời kết), khuôn v3.
   Cảnh NGHIÊM (không SFX, nhạc hạ): c5-10 (suy thận nặng, lọc máu, ghép thận), c6-4 và c6-5 (cấp cứu), c7-3 ("chưa chữa khỏi").
   Danh sách dài hơn 3 dòng được chia trang, chữ giữ nguyên. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {Hien, MAU, Nguon} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {S, W} from './moc';
import {N} from './anh-moi';
import {Chuong, Dau, IMG} from './chung';
import {Chuoi, mw, pn, Cuon, Xep} from './nhip';

/** Giây bắt đầu màn kết (từ đây tắt phụ đề đốt và dấu thương hiệu) */
export const tKet = () => S('c7-5') - 0.2;

/** Thẻ "115" ở đầu khối bên phải của c6-4 và c6-5 */
const The115 = ({t, tu, top = 140}: {t: number; tu: number; top?: number}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: pn('r').x, top, width: pn('r').w}}>
    <TheNhe style={{borderColor: MAU.do, padding: '16px 30px', display: 'flex', alignItems: 'center', gap: 28, background: 'rgba(26,5,10,0.86)', boxShadow: '0 0 40px rgba(255,90,77,0.4)'}}>
      <BieuTuong ten="xeCapCuu" size={110} color={MAU.do} width={3} />
      <Chu style={{fontWeight: 900, fontSize: 130, lineHeight: 1, color: MAU.do}}>115</Chu>
      <Chu style={{fontWeight: 800, fontSize: 38, lineHeight: 1.2}}>hoặc đến cấp cứu ngay</Chu>
    </TheNhe>
  </Hien>
);

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c5-1"
      ben="l"
      vao
      ca={[{anh: N.tuVanGiaDinh}, {tu: mw('c5-1', 'nhưng'), anh: N.loiDi}]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={320}
            co={42}
            muc={[
              {tu: mw('c5-1', 'chưa'), icon: 'than', text: 'Chưa có cách chữa khỏi', phu: 'bệnh thận mạn'},
              {tu: mw('c5-1', 'nhưng'), icon: 'khienBaoVe', text: 'Điều trị giúp', phu: 'giảm triệu chứng, ngăn bệnh nặng thêm', sang: true},
            ]}
          />
          <Nguon t={t} tu={S('c5-1') + 1} text="Dịch vụ Y tế Quốc gia Anh (NHS)" />
        </>
      }
      ruyBang={<Chuong t={t} id="c5-1" so={5} />}
    />

    <Chuoi
      t={t}
      id="c5-2"
      ben="l"
      ca={[{anh: N.baoVeThan}, {tu: mw('c5-2', 'mỗi'), anh: N.chuyenVien}]}
      the={
        <>
          <Dau t={t} b="l" tu={mw('c5-2', 'bảo')} text="Bảo vệ phần thận còn lại" />
          <Xep
            t={t}
            b="l"
            y={320}
            muc={[
              {tu: mw('c5-2', 'giữ'), icon: 'than', text: 'Mức lọc ổn định'},
              {tu: mw('c5-2', 'giữ', 1), icon: 'coc', text: 'Albumin trong nước tiểu không tăng'},
              {tu: mw('c5-2', 'mỗi'), icon: 'bacSi', text: 'Mục tiêu cụ thể do bác sĩ đặt', sang: true},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c5-3"
      ca={[
        {anh: N.doHaNha, ben: 'l'},
        {
          tu: mw('c5-3', 'quan'),
          anh: IMG.doHuyetAp,
          callouts: [
            {text: 'Băng quấn đo huyết áp', at: {x: 0.425, y: 0.33}, box: {x: 0.2, y: 0.66}, t: W('c5-3', 'là')},
            {text: 'Máy đo huyết áp', at: {x: 0.755, y: 0.52}, box: {x: 0.86, y: 0.72}, t: W('c5-3', 'kiểm')},
          ],
        },
        {tu: mw('c5-3', 'Hướng'), anh: N.tuVanGiaDinh, ben: 'l'},
        {tu: mw('c5-3', '120'), anh: N.timVaThan, ben: 'l'},
      ]}
      the={
        <>
          <Xep t={t} b="l" y={150} co={40} w={720} muc={[{tu: mw('c5-3', 'quan'), icon: 'ngoiSao', text: 'Việc quan trọng nhất: kiểm soát huyết áp', sang: true}]} />
          {t < mw('c5-3', 'Hướng') && <Nguon t={t} tu={S('c5-3') + 1} text="NIDDK (NIH)" />}
          <Xep
            t={t}
            b="l"
            y={330}
            co={40}
            w={720}
            muc={[
              {tu: mw('c5-3', 'Hướng'), icon: 'huyetAp', text: 'Đích khi tăng huyết áp kèm bệnh thận', phu: 'mức của Hội Tim mạch Việt Nam, đo tại phòng khám'},
              {tu: mw('c5-3', '120'), text: '120–129/70–79', phu: 'mmHg (số trên / số dưới)', co: 58, sang: true},
              {tu: mw('c5-3', 'Đích'), icon: 'bacSi', text: 'Đích cụ thể do bác sĩ quyết định'},
            ]}
          />
          {t >= mw('c5-3', 'Hướng') && <Nguon t={t} tu={W('c5-3', 'Hướng')} text="Bộ Y tế, QĐ 2388/QĐ-BYT (2024), bảng 11" />}
        </>
      }
    />

    <Chuoi
      t={t}
      id="c5-4"
      ben="l"
      ca={[{anh: N.duongBanAn}]}
      the={
        <Xep
          t={t}
          b="l"
          y={340}
          co={42}
          muc={[
            {tu: S('c5-4') + 0.1, icon: 'giot', text: 'Đường huyết: theo mục tiêu bác sĩ đặt', sang: true},
            {tu: mw('c5-4', 'đo', 0, 0.6), icon: 'mayDoDuong', text: 'Đo đều đặn'},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c5-5"
      ben="l"
      ca={[{anh: N.tuiThuoc}, {tu: mw('c5-5', 'kể'), anh: N.duocSi}, {tu: mw('c5-5', 'khi'), anh: N.giamDau}]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={270}
            muc={[
              {tu: S('c5-5') + 0.2, den: mw('c5-5', 'khi'), icon: 'thuoc', text: 'Thuốc có đơn'},
              {tu: mw('c5-5', 'thuốc', 1), den: mw('c5-5', 'khi'), icon: 'loThuoc', text: 'Thuốc không cần đơn'},
              {tu: mw('c5-5', 'vitamin'), den: mw('c5-5', 'khi'), icon: 'hat', text: 'Vitamin, thực phẩm bổ sung'},
            ]}
          />
          <Xep t={t} b="l" y={400} co={44} muc={[{tu: mw('c5-5', 'khi'), den: mw('c5-5', 'đừng'), icon: 'bacSi', text: 'Cho bác sĩ và dược sĩ biết mọi thứ đang dùng', sang: true}]} />
          <Xep t={t} b="l" y={400} co={44} muc={[{tu: mw('c5-5', 'đừng'), icon: 'thuoc', text: 'Đừng tự thêm hay tự bớt thuốc', gach: true, sang: true}]} />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c5-6"
      ben="l"
      ca={[{anh: N.giamDau}, {tu: mw('c5-6', 'trước'), anh: N.duocSi}]}
      the={
        <Xep
          t={t}
          b="l"
          y={300}
          co={42}
          muc={[
            {tu: S('c5-6') + 0.2, icon: 'canhBao', text: 'Thuốc giảm đau, thuốc cảm mua không cần đơn', phu: 'một số loại có thể làm hại thận', sang: true},
            {tu: mw('c5-6', 'trước'), icon: 'bacSi', text: 'Hỏi bác sĩ hoặc dược sĩ trước khi dùng'},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c5-7"
      ben="l"
      ca={[{anh: N.dieuThuoc}, {tu: mw('c5-7', 'vận'), anh: N.diBo}]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={320}
            co={46}
            muc={[
              {tu: mw('c5-7', 'bỏ'), icon: 'thuocLa', gach: true, text: 'Bỏ thuốc lá', phu: 'hút thuốc làm tổn thương thận nặng thêm'},
              {tu: mw('c5-7', 'vận'), icon: 'nguoiLeoDoc', text: 'Vận động đều', phu: '30 phút hoặc hơn, hầu hết các ngày, nếu bác sĩ cho phép', sang: true},
            ]}
          />
          <Nguon t={t} tu={S('c5-7') + 1} text="NIDDK (NIH)" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c5-8"
      ca={[
        {
          anh: IMG.buaAn,
          callouts: [
            {text: 'Giai đoạn đầu: ít phải kiêng', at: {x: 0.1, y: 0.35}, box: {x: 0.24, y: 0.12}, t: W('c5-8', 'ở')},
            {text: 'Bệnh tiến triển: có thể cần điều chỉnh', at: {x: 0.5, y: 0.4}, box: {x: 0.6, y: 0.72}, t: W('c5-8', 'Khi')},
          ],
        },
        {tu: mw('c5-8', 'và'), anh: N.nauAn, ben: 'l'},
      ]}
      the={
        <>
          <Xep t={t} b="l" y={400} co={44} muc={[{tu: mw('c5-8', 'và'), icon: 'rau', text: 'Ăn uống điều chỉnh theo giai đoạn', sang: true}]} />
          <Nguon t={t} tu={S('c5-8') + 1} text="NIDDK (NIH)" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c5-9"
      ben="l"
      ca={[{anh: N.bepRau}, {tu: mw('c5-9', 'Riêng'), anh: N.muoi}, {tu: mw('c5-9', 'đừng'), anh: N.nauAn}, {tu: mw('c5-9', 'hãy'), anh: N.chuyenVien}]}
      the={
        <>
          <Cuon
            t={t}
            b="l"
            y={270} co={44}
            muc={[
              {tu: mw('c5-9', 'muối'), icon: 'muoi', text: 'Muối'},
              {tu: mw('c5-9', 'kali'), icon: 'kali', text: 'Kali'},
              {tu: mw('c5-9', 'phốt'), icon: 'photpho', text: 'Phốt pho'},
              {tu: mw('c5-9', 'đạm'), icon: 'dam', text: 'Đạm'},
              {tu: mw('c5-9', 'mức'), icon: 'dauHoi', text: 'Mức phù hợp khác nhau ở từng người, tuỳ giai đoạn và xét nghiệm'},
              {tu: mw('c5-9', 'Riêng'), icon: 'muoi', text: 'Muối: dưới 5 g mỗi ngày', phu: 'người tăng huyết áp (Bộ Y tế)', sang: true},
              {tu: mw('c5-9', 'đừng'), icon: 'canhBao', text: 'Đừng tự kiêng khem: ăn quá ít đạm cũng gây suy dinh dưỡng'},
              {tu: mw('c5-9', 'hãy'), icon: 'bacSi', text: 'Làm việc với bác sĩ hoặc chuyên viên dinh dưỡng', sang: true},
            ]}
          />
        </>
      }
    />

    {/* c5-10 NGHIÊM: im SFX, nhạc hạ */}
    <Chuoi
      t={t}
      id="c5-10"
      ben="r"
      ca={[
        {anh: IMG.mayLoc},
        {tu: mw('c5-10', 'lọc', 0, 2.6), anh: N.mangBung},
        {tu: mw('c5-10', 'lọc', 0, -0.1), anh: N.phauThuat},
        {tu: mw('c5-10', 'cũng'), anh: N.tuHoi},
        {tu: mw('c5-10', 'việc', 1), anh: N.giaDinhBan},
      ]}
      the={
        <>
          <Dau t={t} b="r" tu={S('c5-10') + 0.2} text="Thận suy nặng, còn dưới 15% chức năng" />
          <Cuon
            t={t}
            b="r"
            y={340}
            muc={[
              {tu: mw('c5-10', 'lọc'), icon: 'mayLoc', text: 'Lọc máu bằng máy'},
              {tu: mw('c5-10', 'lọc', 1), icon: 'giot', text: 'Lọc màng bụng'},
              {tu: mw('c5-10', 'ghép'), icon: 'ghepThan', text: 'Ghép thận'},
              {tu: mw('c5-10', 'điều'), icon: 'tim', text: 'Điều trị nâng đỡ, không lọc máu'},
              {tu: mw('c5-10', 'việc', 1), icon: 'hoSoNguoiThan', text: 'Người bệnh, gia đình và bác sĩ cùng bàn', sang: true},
            ]}
          />
          <Nguon t={t} tu={S('c5-10') + 1} text="NIDDK (NIH): dưới 15% chức năng" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c5-11"
      keo
      ca={[
        {anh: N.toLich, ben: 'l'},
        {tu: mw('c5-11', 'đó'), anh: IMG.banTayThan, callouts: [{text: 'Theo dõi đều đặn', at: {x: 0.25, y: 0.3}, box: {x: 0.16, y: 0.76}, t: W('c5-11', 'đó')}]},
      ]}
      the={
        <Xep
          t={t}
          b="l"
          y={330}
          muc={[
            {tu: mw('c5-11', 'giúp'), den: mw('c5-11', 'đó'), icon: 'nhipTim', text: 'Nhận ra thay đổi sớm'},
            {tu: mw('c5-11', 'điều'), den: mw('c5-11', 'đó'), icon: 'tick', text: 'Điều chỉnh kịp thời'},
          ]}
        />
      }
    />
  </>
);

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c6-1"
      ben="r"
      vao
      ca={[{anh: N.goiLich}, {tu: mw('c6-1', 'bệnh'), anh: N.sieuAm}]}
      the={
        <>
          <Dau t={t} b="r" tu={mw('c6-1', 'nếu')} text="Nên xét nghiệm thận nếu có" />
          <Cuon
            t={t}
            b="r"
            y={300}
            muc={[
              {tu: mw('c6-1', 'đái'), icon: 'duong', text: 'Đái tháo đường'},
              {tu: mw('c6-1', 'tăng'), icon: 'huyetAp', text: 'Tăng huyết áp'},
              {tu: mw('c6-1', 'bệnh'), icon: 'tim', text: 'Bệnh tim'},
              {tu: mw('c6-1', 'người'), icon: 'hoSoNguoiThan', text: 'Người nhà từng bị bệnh thận'},
              {tu: mw('c6-1', 'mà'), icon: 'ongNghiem', text: 'Mà chưa bao giờ xét nghiệm thận', sang: true},
            ]}
          />
        </>
      }
      ruyBang={<Chuong t={t} id="c6-1" so={6} />}
    />

    <Chuoi
      t={t}
      id="c6-2"
      ben="l"
      ca={[{anh: N.matNgu}, {tu: mw('c6-2', 'đi', 1, 0.3), anh: N.demPhongNgu}]}
      the={
        <>
          <Cuon
            t={t}
            b="l"
            y={270}
            muc={[
              {tu: mw('c6-2', 'mệt'), icon: 'mat', text: 'Mệt kéo dài'},
              {tu: mw('c6-2', 'phù'), icon: 'chanPhu', text: 'Phù chân hoặc mặt'},
              {tu: mw('c6-2', 'nước'), icon: 'bot', text: 'Nước tiểu nhiều bọt', phu: 'kéo dài'},
              {tu: mw('c6-2', 'đi', 1), icon: 'trang', text: 'Đi tiểu đêm nhiều'},
              {tu: mw('c6-2', 'tiểu', 2), icon: 'giot', text: 'Tiểu ra máu', do: true},
              {tu: mw('c6-2', 'ngứa'), icon: 'ngua', text: 'Ngứa da kéo dài', phu: 'không rõ lý do'},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c6-3"
      ben="l"
      ca={[{anh: N.tuiThuoc}]}
      the={
        <Xep
          t={t}
          b="l"
          y={300}
          muc={[
            {tu: mw('c6-3', 'tái'), icon: 'lich', text: 'Tái khám đúng hẹn'},
            {tu: mw('c6-3', 'mang'), icon: 'hoSo', text: 'Mang kết quả xét nghiệm cũ'},
            {tu: mw('c6-3', 'danh'), icon: 'toDanhSach', text: 'Danh sách thuốc đang dùng'},
          ]}
        />
      }
    />

    {/* c6-4 NGHIÊM */}
    <Chuoi
      t={t}
      id="c6-4"
      ben="r"
      ca={[
        {anh: N.xeCapCuu},
        {tu: mw('c6-4', 'nôn'), anh: N.hanhLangCc},
        {tu: mw('c6-4', 'yếu'), anh: IMG.cuaCapCuu},
      ]}
      the={
        <>
          <The115 t={t} tu={S('c6-4') + 0.1} top={108} />
          <Dau t={t} b="r" tu={mw('c6-4', 'nếu')} y={288} text="Nếu có một trong các dấu hiệu" co={36} red />
          <Xep
            t={t}
            b="r"
            y={386}
            gap={12}
            co={34}
            muc={[
              {tu: mw('c6-4', 'khó'), text: 'Khó thở nhiều hoặc đau ngực', do: true},
              {tu: mw('c6-4', 'lú'), text: 'Lú lẫn, lơ mơ', do: true},
              {tu: mw('c6-4', 'nôn'), text: 'Nôn liên tục, không ăn uống được', do: true},
              {tu: mw('c6-4', 'tiểu'), text: 'Tiểu rất ít hoặc không tiểu được', do: true},
              {tu: mw('c6-4', 'yếu'), text: 'Yếu cơ nhiều; tim đập rất nhanh, rất chậm hoặc không đều', do: true},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c6-5"
      ben="r"
      keo
      ca={[{anh: N.hanhLangCc}, {tu: mw('c6-5', 'trong'), anh: N.xeCapCuu}]}
      the={
        <>
          <The115 t={t} tu={S('c6-5')} />
          <Xep
            t={t}
            b="r"
            y={370}
            co={38}
            muc={[
              {tu: mw('c6-5', 'đừng'), icon: 'lich', gach: true, text: 'Đừng chờ đến lịch tái khám'},
              {tu: mw('c6-5', 'đừng', 1), icon: 'thuoc', gach: true, text: 'Đừng tự cho uống thêm thuốc hay thực phẩm bổ sung'},
            ]}
          />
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
      vao
      ca={[{anh: IMG.banTayThan}]}
      the={<Xep t={t} b="r" y={400} co={46} muc={[{tu: S('c7-1') + 0.3, icon: 'than', text: 'Thận làm việc lặng lẽ, bệnh thường không báo trước', sang: true}]} />}
      ruyBang={<Chuong t={t} id="c7-1" so={7} />}
    />

    <Chuoi
      t={t}
      id="c7-2"
      ben="r"
      ca={[{anh: N.ongTrongMay}, {tu: mw('c7-2', 'nhất'), anh: N.ongVaLich}, {tu: mw('c7-2', 'hai', 0, 0.55), anh: N.mayDoHa}, {tu: mw('c7-2', 'ba', 1), anh: N.hoSo}]}
      the={
        <>
          <Dau t={t} b="r" tu={S('c7-2') + 0.1} text="Hãy nhớ ba việc" />
          <Xep
            t={t}
            b="r"
            y={300}
            muc={[
              {tu: mw('c7-2', 'một'), icon: 'ongNghiem', text: 'Xét nghiệm eGFR và UACR', phu: 'nhất là khi có đái tháo đường hoặc tăng huyết áp'},
              {tu: mw('c7-2', 'hai'), icon: 'huyetAp', text: 'Kiểm soát huyết áp và đường huyết'},
              {tu: mw('c7-2', 'ba', 1), icon: 'bacSi', text: 'Hỏi bác sĩ hoặc dược sĩ trước khi dùng thuốc giảm đau, thực phẩm bổ sung', sang: true},
            ]}
          />
        </>
      }
    />

    {/* c7-3 NGHIÊM: câu "chưa chữa khỏi được", không SFX */}
    <Chuoi
      t={t}
      id="c7-3"
      ben="l"
      ca={[{anh: N.baoVeThan}, {tu: mw('c7-3', 'mỗi'), anh: N.tayMoHinh, ben: 'r'}]}
      the={
        <>
          <Xep t={t} b="l" y={390} co={44} muc={[{tu: S('c7-3') + 0.3, den: mw('c7-3', 'mỗi'), icon: 'khienBaoVe', text: 'Theo dõi và điều trị đều đặn giúp bảo vệ phần thận còn lại', sang: true}]} />
          <Xep t={t} b="r" y={390} co={44} muc={[{tu: mw('c7-3', 'bác'), icon: 'bacSi', text: 'Bác sĩ là người tư vấn phù hợp nhất cho bạn', sang: true}]} />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c7-4"
      ben="l"
      ca={[{anh: N.chiaSe}]}
      the={<Xep t={t} b="l" y={380} co={42} muc={[{tu: mw('c7-4', 'chia'), icon: 'chiaSe', text: 'Chia sẻ cho người thân có đái tháo đường hoặc tăng huyết áp', phu: 'và cho người lớn tuổi trong nhà', sang: true}]} />}
    />

    <Chuoi
      t={t}
      id="c7-5"
      ca={[{anh: N.thanSang, k: <ManKetRuou t={t} tu={tKet()} note="Hỏi bác sĩ về xét nghiệm thận nếu bạn có nguy cơ" />}]}
    />
  </>
);
