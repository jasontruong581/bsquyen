/* V050, chương 2 (Vì sao thận yếu dần) và chương 3 (Dấu hiệu và biến chứng), khuôn v3. c3-6 là cảnh NGHIÊM (tim và đột quỵ): không SFX.
   Danh sách dài hơn 3 dòng được chia trang, chữ giữ nguyên. */
import {Nguon} from '../../src/common/khuon-lai';
import {S, W} from './moc';
import {N} from './anh-moi';
import {Chuong, Dau, IMG} from './chung';
import {Chuoi, mw, Cuon, Xep} from './nhip';

const HO_PHACH = 'rgba(255,190,90,0.6)';
const HONG = 'rgba(255,90,100,0.55)';

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c2-1"
      ben="r"
      vao
      ca={[{anh: N.cauThanViem}, {tu: mw('c2-1', 'đái'), anh: N.doDuong}, {tu: mw('c2-1', 'đái', 1, 0.4), anh: IMG.doHuyetAp}]}
      the={
        <>
          <Dau t={t} b="r" tu={S('c2-1') + 0.2} y={230} text="Hai nguyên nhân thường gặp nhất ở người lớn" />
          <Xep t={t} b="r" y={430} co={48} muc={[{tu: mw('c2-1', 'đái', 1), icon: 'duong', text: 'Đái tháo đường'}, {tu: mw('c2-1', 'tăng', 0, 0.6), icon: 'huyetAp', text: 'Tăng huyết áp'}]} />
          <Nguon t={t} tu={S('c2-1') + 1} text="NIDDK (NIH)" />
        </>
      }
      ruyBang={<Chuong t={t} id="c2-1" so={2} />}
    />

    <Chuoi
      t={t}
      id="c2-2"
      ca={[
        {
          anh: IMG.duongHuyet,
          glow: {x: 0.45, y: 0.35, radius: 0.3, color: HO_PHACH, from: S('c2-2'), pulse: true},
          callouts: [
            {text: 'Hạt đường dư trong máu', at: {x: 0.4, y: 0.3}, box: {x: 0.22, y: 0.7}, t: S('c2-2') + 0.2},
            {text: 'Thành mạch bị tổn thương', at: {x: 0.62, y: 0.55}, box: {x: 0.78, y: 0.7}, t: W('c2-2', 'hỏng')},
          ],
          k: <Xep t={t} b="l" y={150} co={36} w={760} muc={[{tu: S('c2-2'), text: 'ĐƯỜNG HUYẾT CAO KÉO DÀI', sang: true}]} />,
        },
      ]}
    />

    <Chuoi
      t={t}
      id="c2-3"
      ca={[
        {
          anh: IMG.machMau,
          glow: {x: 0.82, y: 0.38, radius: 0.18, color: HONG, from: S('c2-3'), pulse: true},
          callouts: [
            {text: 'Thành mạch dày lên', at: {x: 0.33, y: 0.43}, box: {x: 0.2, y: 0.68}, t: S('c2-3') + 0.2},
            {text: 'Lòng mạch hẹp lại', at: {x: 0.82, y: 0.38}, box: {x: 0.78, y: 0.7}, t: W('c2-3', 'mạch')},
          ],
          k: <Xep t={t} b="l" y={150} co={36} w={480} muc={[{tu: S('c2-3'), text: 'HUYẾT ÁP CAO', sang: true}]} />,
        },
      ]}
    />

    <Chuoi
      t={t}
      id="c2-4"
      ca={[
        {anh: N.nghiNgoi, ben: 'l'},
        {tu: mw('c2-4', 'kênh'), anh: N.xemDienThoai, ben: 'r'},
      ]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={330}
            muc={[
              {tu: S('c2-4') + 0.2, den: mw('c2-4', 'kênh'), icon: 'duong', text: 'Đái tháo đường', phu: 'âm thầm'},
              {tu: mw('c2-4', 'nên'), den: mw('c2-4', 'kênh'), icon: 'huyetAp', text: 'Tăng huyết áp', phu: 'âm thầm'},
            ]}
          />
          <Xep
            t={t}
            b="r"
            y={330}
            muc={[
              {tu: mw('c2-4', 'kênh'), icon: 'dienThoai', text: 'Xem thêm trên kênh', phu: 'video về đái tháo đường'},
              {tu: mw('c2-4', 'một', 1), icon: 'dienThoai', text: 'Xem thêm trên kênh', phu: 'video về tăng huyết áp'},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c2-5"
      ben="r"
      ca={[
        {anh: N.cauThanViem},
        {tu: mw('c2-5', 'đa', 0, 1.0), anh: N.daNang},
        {tu: mw('c2-5', 'sỏi', 0, 0.1), anh: N.soiThan},
        {tu: mw('c2-5', 'nhiễm', 0, -0.9), anh: IMG.thuocBoSung},
        {tu: mw('c2-5', 'gan'), anh: N.ganTim},
      ]}
      the={
        <>
          <Cuon
            t={t}
            b="r"
            y={230} den={mw('c2-5', 'sỏi', 1)}
            muc={[
              {tu: mw('c2-5', 'cầu'), icon: 'than', text: 'Bệnh của cầu thận'},
              {tu: mw('c2-5', 'đa'), icon: 'than', text: 'Thận đa nang'},
              {tu: mw('c2-5', 'sỏi'), icon: 'hat', text: 'Sỏi thận', phu: 'có biến chứng'},
              {tu: mw('c2-5', 'nhiễm'), icon: 'nhiemTrung', text: 'Nhiễm trùng'},
              {tu: mw('c2-5', 'thuốc'), icon: 'loThuoc', text: 'Một số thuốc', phu: 'độc cho thận'},
              {tu: mw('c2-5', 'gan'), icon: 'tim', text: 'Bệnh gan, bệnh tim', phu: 'làm hại thận'},
            ]}
          />
          <Xep t={t} b="r" y={420} co={42} muc={[{tu: mw('c2-5', 'sỏi', 1), icon: 'dienThoai', text: 'Sỏi thận: có video ngắn trên kênh', sang: true}]} />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c2-6"
      ben="r"
      ca={[{anh: N.mayDoHa}, {tu: mw('c2-6', 'bệnh', 0, 0.8), anh: N.moHinhTim}, {tu: mw('c2-6', 'người'), anh: N.baTheHe}]}
      the={
        <>
          <Dau t={t} b="r" tu={S('c2-6') + 0.1} text="Nguy cơ cao hơn nếu có" />
          <Cuon
            t={t}
            b="r"
            y={300}
            muc={[
              {tu: mw('c2-6', 'đái'), icon: 'duong', text: 'Đái tháo đường'},
              {tu: mw('c2-6', 'tăng'), icon: 'huyetAp', text: 'Tăng huyết áp'},
              {tu: mw('c2-6', 'bệnh'), icon: 'tim', text: 'Bệnh tim mạch'},
              {tu: mw('c2-6', 'người'), icon: 'hoSoNguoiThan', text: 'Người nhà từng bị bệnh thận', sang: true},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c2-7"
      keo
      ca={[
        {anh: IMG.bacSi, callouts: [{text: 'Hỏi bác sĩ về xét nghiệm thận', at: {x: 0.455, y: 0.36}, box: {x: 0.68, y: 0.14}, t: W('c2-7', 'hỏi')}]},
        {tu: mw('c2-7', 'dù', 0, 0.8), anh: N.tapTheDuc, ben: 'l', k: <Xep t={t} b="l" y={400} co={46} muc={[{tu: W('c2-7', 'dù'), icon: 'tick', text: 'Dù bạn thấy mình vẫn khoẻ', sang: true}]} />},
      ]}
    />
  </>
);

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c3-1"
      vao
      ca={[{anh: N.lamViec, ben: 'r'}, {tu: mw('c3-1', 'hầu'), anh: N.baTheHe, ben: 'r'}, {tu: mw('c3-1', 'chính', 0, 0.5), anh: N.ongTrongMay, ben: 'r'}]}
      the={
        <>
          <Xep
            t={t}
            b="r"
            y={320}
            co={42}
            muc={[
              {tu: S('c3-1') + 0.3, den: mw('c3-1', 'chính'), icon: 'tick', text: 'Giai đoạn đầu', phu: 'thường chưa có triệu chứng'},
              {tu: S('c3-1') + 1.2, den: mw('c3-1', 'chính'), icon: 'canhBao', text: 'Khi thận yếu nhiều hơn', phu: 'triệu chứng có thể xuất hiện'},
            ]}
          />
          <Xep t={t} b="r" y={400} co={46} muc={[{tu: mw('c3-1', 'chính'), icon: 'ongNghiem', text: 'Vì thế xét nghiệm mới quan trọng', sang: true}]} />
          <Nguon t={t} tu={S('c3-1') + 1} text="NIDDK (NIH)" />
        </>
      }
      ruyBang={<Chuong t={t} id="c3-1" so={3} />}
    />

    <Chuoi
      t={t}
      id="c3-2"
      ben="l"
      ca={[
        {anh: N.matNgu},
        {tu: mw('c3-2', 'khó'), anh: IMG.nuocTieuBot, ben: null, callouts: [{text: 'Lớp bọt trên nước tiểu', at: {x: 0.47, y: 0.3}, box: {x: 0.8, y: 0.3}, t: W('c3-2', 'nước')}]},
        {tu: mw('c3-2', 'chán'), anh: N.chuotRut},
      ]}
      the={
        <>
          <Cuon
            t={t}
            b="l"
            y={260}
            w={520}
            muc={[
              {tu: mw('c3-2', 'mệt'), icon: 'mat', text: 'Mệt mỏi'},
              {tu: mw('c3-2', 'khó'), icon: 'trang', text: 'Khó ngủ'},
              {tu: mw('c3-2', 'nước'), icon: 'bot', text: 'Nước tiểu có bọt'},
              {tu: mw('c3-2', 'sụt'), icon: 'canNang', text: 'Sụt cân'},
              {tu: mw('c3-2', 'chán'), icon: 'khoKhe', text: 'Chán ăn, buồn nôn'},
              {tu: mw('c3-2', 'chuột'), icon: 'chuotRut', text: 'Chuột rút'},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c3-3"
      ca={[
        {
          anh: IMG.phuChan,
          callouts: [
            {text: 'Phù ở mắt cá chân', at: {x: 0.66, y: 0.28}, box: {x: 0.3, y: 0.22}, t: W('c3-3', 'Phù')},
            {text: 'Bàn chân', at: {x: 0.5, y: 0.45}, box: {x: 0.22, y: 0.6}, t: W('c3-3', 'bàn')},
          ],
        },
        {tu: mw('c3-3', 'người'), anh: N.metCauThang, ben: 'l'},
      ]}
      the={
        <Xep
          t={t}
          b="l"
          y={300}
          muc={[
            {tu: mw('c3-3', 'khó'), icon: 'khoKhe', text: 'Khó thở'},
            {tu: mw('c3-3', 'ngứa'), icon: 'ngua', text: 'Ngứa da'},
            {tu: mw('c3-3', 'tiểu'), icon: 'trang', text: 'Tiểu đêm nhiều'},
          ]}
        />
      }
    />

    <Chuoi
      t={t}
      id="c3-4"
      ben="r"
      ca={[{anh: N.tuHoi}, {tu: mw('c3-4', 'không', 1), anh: N.motOng}, {tu: mw('c3-4', 'xét', 0, 0.5), anh: N.phongXn}]}
      the={
        <>
          <Xep
            t={t}
            b="r"
            y={290}
            co={46}
            muc={[
              {tu: mw('c3-4', 'những'), den: mw('c3-4', 'xét'), icon: 'mat', text: 'Có dấu hiệu', phu: 'chưa chắc là bệnh thận'},
              {tu: mw('c3-4', 'không', 1), den: mw('c3-4', 'xét'), icon: 'than', text: 'Không có dấu hiệu', phu: 'chưa chắc là thận khoẻ'},
            ]}
          />
          <Xep t={t} b="r" y={400} co={50} muc={[{tu: mw('c3-4', 'xét'), icon: 'ongNghiem', text: 'Xét nghiệm mới trả lời được', sang: true}]} />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c3-5"
      ben="l"
      ca={[{anh: N.thanTonThuong}, {tu: mw('c3-5', 'kéo', 0, 0.5), anh: N.hongCau}, {tu: mw('c3-5', 'xương'), anh: N.xuongXop}]}
      the={
        <>
          <Dau t={t} b="l" tu={S('c3-5') + 0.1} icon="giot" text="Chất thải và nước ứ lại trong cơ thể" co={38} />
          <Cuon
            t={t}
            b="l"
            y={340}
            muc={[
              {tu: mw('c3-5', 'thiếu'), icon: 'thieuMau', text: 'Thiếu máu'},
              {tu: mw('c3-5', 'xương'), icon: 'xuong', text: 'Xương yếu đi'},
              {tu: mw('c3-5', 'kali'), icon: 'kali', text: 'Kali máu tăng'},
              {tu: mw('c3-5', 'dễ'), icon: 'nhiemTrung', text: 'Dễ nhiễm trùng'},
            ]}
          />
        </>
      }
    />

    {/* c3-6 NGHIÊM: không SFX */}
    <Chuoi
      t={t}
      id="c3-6"
      keo
      ca={[
        {anh: N.timMach, ben: 'l'},
        {tu: mw('c3-6', 'vì'), anh: N.timVaThan, ben: 'l'},
        {tu: mw('c3-6', 'kênh'), anh: N.xemDienThoai, ben: 'r'},
      ]}
      the={
        <>
          <Xep t={t} b="l" y={330} co={46} muc={[{tu: S('c3-6') + 0.4, den: mw('c3-6', 'vì'), icon: 'canhBao', text: 'Bệnh thận mạn làm tăng nguy cơ bệnh tim và đột quỵ', sang: true}]} />
          <Xep
            t={t}
            b="l"
            y={330}
            co={56}
            muc={[
              {tu: mw('c3-6', 'vì'), den: mw('c3-6', 'kênh'), icon: 'tim', text: 'Tim, mạch máu', sang: true, do: true},
              {tu: mw('c3-6', 'vì'), den: mw('c3-6', 'kênh'), icon: 'than', text: 'Thận', sang: true},
            ]}
          />
          <Xep t={t} b="r" y={400} co={46} muc={[{tu: mw('c3-6', 'kênh'), icon: 'dienThoai', text: 'Xem thêm trên kênh: Đột quỵ', sang: true}]} />
          <Nguon t={t} tu={S('c3-6') + 1} text="CDC (Mỹ)" />
        </>
      }
    />
  </>
);
