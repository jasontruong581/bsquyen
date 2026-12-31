/* V050, chương 0 (Mở đầu) và chương 1 (Thận làm gì, bệnh thận mạn là gì), khuôn v3: mỗi câu hoặc ý một ảnh, cắt thẳng trong chương.
   Thẻ chữ nằm một bên (`ben`), ảnh rõ ở bên kia; tối đa 3 dòng danh sách cùng lúc. x/y/w là pixel khung 1920x1080 (phụ đề ở đáy, từ y ≈ 940). */
import {HangNguoi, MAU, Nguon, Hien} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {Chu} from '../../src/common/chu-the';
import {dem, so, SoLon, TheNhe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {S, W} from './moc';
import {N} from './anh-moi';
import {Chuong, IMG} from './chung';
import {Chuoi, mw, Cuon, Xep} from './nhip';

const HONG = 'rgba(255,90,100,0.6)';
const HO_PHACH = 'rgba(255,190,90,0.6)';

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c0-1"
      ca={[
        {
          anh: N.thanSang,
          dau: true,
          k: (
            <>
              <Chuong t={t} id="c0-1" so={0} />
              <MoDauManh t={t} text="Cơ quan nào làm việc cả ngày mà chẳng kêu ca?" dai={3.6} top={700} />
            </>
          ),
        },
        {
          tu: mw('c0-1', 'hai'),
          anh: IMG.haiThan,
          glow: {x: 0.5, y: 0.4, radius: 0.34, color: HONG, from: S('c0-1') + 4, pulse: true},
          callouts: [
            {text: 'Hai quả thận', at: {x: 0.365, y: 0.43}, box: {x: 0.16, y: 0.56}, t: W('c0-1', 'thận')},
            {text: 'Cột sống ở giữa', at: {x: 0.5, y: 0.55}, box: {x: 0.5, y: 0.8}, t: W('c0-1', 'hai', 1)},
            {text: 'Lọc máu cho cả cơ thể', at: {x: 0.5, y: 0.3}, box: {x: 0.83, y: 0.3}, t: W('c0-1', 'lọc')},
          ],
        },
      ]}
    />

    <Chuoi
      t={t}
      id="c0-2"
      ca={[
        {anh: N.lamViec, ben: null},
        {tu: mw('c0-2', 'theo'), anh: N.phoDong, ben: 'r'},
        {tu: mw('c0-2', 'người', 1), anh: N.moHo, ben: 'r'},
      ]}
      the={
        <>
          <Hien t={t} tu={mw('c0-2', 'theo')} dy={0} style={{position: 'absolute', left: 1060, top: 180, width: 800}}>
            <TheNhe style={{padding: '24px 30px 30px', background: 'rgba(26,5,10,0.8)'}}>
              <Chu style={{fontWeight: 800, fontSize: 40, textAlign: 'center', lineHeight: 1.25}}>Người trưởng thành ở Mỹ, bệnh thận mạn</Chu>
              <div style={{position: 'relative', height: 290, marginTop: 20}}>
                <HangNguoi t={t} tu={W('c0-2', 'theo') + 0.2} n={5} cx={370} y={10} co={100} khoang={30} trangThai={(_, tt) => (tt >= W('c0-2', '9') ? 'hoi' : 'thuong')} />
                <HangNguoi t={t} tu={W('c0-2', 'theo') + 0.4} n={5} cx={370} y={160} co={100} khoang={30} trangThai={(i, tt) => (tt >= W('c0-2', '9') ? (i < 4 ? 'hoi' : 'sang') : 'thuong')} />
              </div>
              <Hien t={t} tu={W('c0-2', '9')} dy={14} style={{textAlign: 'center', fontFamily: FONT, color: '#fff', lineHeight: 1.2}}>
                <div style={{fontWeight: 900, fontSize: 92, color: MAU.ham}}>9 trong 10</div>
                <div style={{fontWeight: 800, fontSize: 38}}>người mắc bệnh mà không biết</div>
              </Hien>
            </TheNhe>
          </Hien>
          <Nguon t={t} tu={W('c0-2', 'Theo')} text="CDC (Mỹ), số liệu ở Mỹ" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c0-3"
      ca={[
        {
          anh: IMG.xetNghiem,
          ben: null,
          glow: {x: 0.7, y: 0.45, radius: 0.16, color: HO_PHACH, from: W('c0-3', 'thử'), pulse: true},
          callouts: [
            {text: 'Xét nghiệm máu', at: {x: 0.44, y: 0.4}, box: {x: 0.2, y: 0.66}, t: W('c0-3', 'lấy')},
            {text: 'Xét nghiệm nước tiểu', at: {x: 0.7, y: 0.45}, box: {x: 0.76, y: 0.74}, t: W('c0-3', 'thử')},
          ],
          k: <Xep t={t} b="l" y={56} co={40} w={700} muc={[{tu: S('c0-3') + 0.3, icon: 'ongNghiem', text: 'Hai xét nghiệm đơn giản', sang: true}]} />,
        },
        {tu: mw('c0-3', 'và', 1), anh: N.diBo, ben: 'l', k: <Xep t={t} b="l" y={360} co={44} muc={[{tu: W('c0-3', 'khi'), icon: 'khienBaoVe', text: 'Biết sớm: bảo vệ phần thận còn lại', sang: true}]} />},
      ]}
    />

    <Chuoi
      t={t}
      id="c0-4"
      ben="r"
      keo
      ca={[{anh: N.kinhLup}, {tu: mw('c0-4', 'những', 0, 0.2), anh: N.bacSiMoHinh}, {tu: mw('c0-4', 'việc'), anh: N.ghiChep}]}
      the={
        <>
          <Cuon
            t={t}
            b="r"
            y={260}
            muc={[
              {tu: mw('c0-4', 'bệnh'), icon: 'than', text: 'Bệnh thận mạn là gì'},
              {tu: mw('c0-4', 'vì'), icon: 'dauHoi', text: 'Vì sao thận yếu dần'},
              {tu: mw('c0-4', 'những'), icon: 'hoDai', text: 'Những dấu hiệu'},
              {tu: mw('c0-4', 'cách'), icon: 'ongNghiem', text: 'Chẩn đoán và giai đoạn'},
              {tu: mw('c0-4', 'việc'), icon: 'tick', text: 'Việc người bệnh có thể làm'},
              {tu: mw('c0-4', 'khi'), icon: 'xeCapCuu', text: 'Khi nào đi khám, cấp cứu'},
            ]}
          />
        </>
      }
    />
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c1-1"
      vao
      ca={[
        {anh: N.bacSiMoHinh, ben: null},
        {
          tu: mw('c1-1', 'thận', 1),
          anh: IMG.thanCat,
          glow: {x: 0.52, y: 0.47, radius: 0.18, color: HO_PHACH, from: W('c1-1', 'lọc'), pulse: true},
          callouts: [
            {text: 'Máu vào thận (động mạch)', at: {x: 0.237, y: 0.335}, box: {x: 0.2, y: 0.22}, t: W('c1-1', 'lọc')},
            {text: 'Máu ra khỏi thận (tĩnh mạch)', at: {x: 0.237, y: 0.458}, box: {x: 0.2, y: 0.74}, t: W('c1-1', 'loại')},
            {text: 'Nước thừa theo niệu quản đi ra', at: {x: 0.357, y: 0.77}, box: {x: 0.68, y: 0.7}, t: W('c1-1', 'nước')},
          ],
        },
      ]}
      the={<Nguon t={t} tu={S('c1-1') + 1.5} text="NIDDK (NIH)" />}
      ruyBang={<Chuong t={t} id="c1-1" so={1} />}
    />

    <Chuoi
      t={t}
      id="c1-2"
      ca={[
        {anh: IMG.thanCat, at: {x: 0.6, y: 0.4}},
        {
          tu: mw('c1-2', 'mỗi'),
          anh: IMG.cauThan,
          glow: {x: 0.62, y: 0.42, radius: 0.2, color: HONG, from: W('c1-2', 'mỗi'), pulse: true},
          callouts: [
            {text: 'Máu vào bộ lọc', at: {x: 0.1, y: 0.41}, box: {x: 0.2, y: 0.68}, t: W('c1-2', 'mỗi')},
            {text: 'Cầu thận: một bộ lọc li ti', at: {x: 0.62, y: 0.42}, box: {x: 0.5, y: 0.8}, t: W('c1-2', 'qua')},
            {text: 'Phần thừa thành nước tiểu', at: {x: 0.9, y: 0.25}, box: {x: 0.8, y: 0.62}, t: W('c1-2', 'thải')},
          ],
          k: (
            <>
              <Xep t={t} b="l" y={150} co={36} w={620} muc={[{tu: W('c1-2', 'giữ'), text: 'GIỮ LẠI phần cần thiết', sang: true}, {tu: W('c1-2', 'thải'), text: 'THẢI RA phần thừa', sang: true}]} />
            </>
          ),
        },
      ]}
    />

    <Chuoi
      t={t}
      id="c1-3"
      ca={[
        {anh: N.thanTonThuong, ben: 'l', k: <Xep t={t} b="l" y={400} co={50} muc={[{tu: W('c1-3', 'CKD'), text: 'CKD = bệnh thận mạn', sang: true}]} />},
        {
          tu: mw('c1-3', 'khi'),
          anh: IMG.thanHaiBen,
          ben: null,
          callouts: [
            {text: 'Thận khoẻ', at: {x: 0.22, y: 0.42}, box: {x: 0.2, y: 0.2}, t: W('c1-3', 'khi')},
            {text: 'Thận tổn thương, lọc kém hơn', at: {x: 0.62, y: 0.46}, box: {x: 0.5, y: 0.78}, t: W('c1-3', 'tổn')},
          ],
        },
      ]}
    />

    {/* c1-4: "mạn = kéo dài", hơn 3 tháng, một lần bất thường chưa đủ, thử lại */}
    <Chuoi
      t={t}
      id="c1-4"
      ca={[
        {anh: N.toLich, ben: 'l'},
        {tu: mw('c1-4', 'những'), anh: N.ongVaLich, ben: 'r'},
        {tu: mw('c1-4', 'phải'), anh: N.motOng, ben: 'r'},
        {tu: mw('c1-4', 'vì'), anh: N.layMau, ben: 'l'},
      ]}
      the={
        <>
          <Xep t={t} b="l" y={400} co={70} muc={[{tu: S('c1-4') + 0.2, den: mw('c1-4', 'những'), text: 'Mạn = kéo dài', sang: true}]} />
          <Xep
            t={t}
            b="r"
            y={300}
            co={42}
            muc={[
              {tu: mw('c1-4', 'những'), den: mw('c1-4', 'vì'), icon: 'than', text: 'Bất thường về cấu trúc hoặc chức năng thận'},
              {tu: mw('c1-4', 'quá'), den: mw('c1-4', 'vì'), icon: 'lich', text: 'Tồn tại hơn 3 tháng', sang: true},
            ]}
          />
          <Xep
            t={t}
            b="l"
            y={280}
            co={40}
            muc={[
              {tu: mw('c1-4', 'vì'), icon: 'canhBao', text: 'Một lần xét nghiệm bất thường chưa đủ để kết luận', sang: true},
              {tu: mw('c1-4', 'bác'), icon: 'ongNghiem', text: 'Thử lại để chắc chắn'},
            ]}
          />
          <Nguon t={t} tu={W('c1-4', 'Theo')} text="KDIGO 2024" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c1-5"
      ben="r"
      ca={[{anh: N.diaCau}, {tu: mw('c1-5', 'khoảng'), anh: N.phoDong}]}
      the={
        <>
          <SoLon t={t} tu={W('c1-5', 'khoảng') - 0.2} so={so(dem(t, W('c1-5', 'khoảng'), 2.2, 788))} donVi="triệu" moTa="người trưởng thành trên thế giới có bệnh thận mạn" phu="Nghiên cứu Gánh nặng Bệnh tật Toàn cầu 2023" x={1060} y={250} w={800} />
          <Nguon t={t} tu={S('c1-5') + 1} text="GBD 2023, The Lancet 2025" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c1-6"
      ben="l"
      ca={[{anh: N.buaComGiaDinh}, {tu: mw('c1-6', 'mắc'), anh: N.chiaSe}]}
      the={
        <>
          <SoLon t={t} tu={W('c1-6', 'khoảng') - 0.2} so={`${so(dem(t, W('c1-6', 'khoảng'), 1.8, 12.8, 1), 1)}%`} moTa="người trưởng thành ở Việt Nam, khoảng 8,7 triệu người" phu="Ước tính được Hội Lọc máu Việt Nam nêu năm 2026" x={60} y={170} w={800} co={170} />
          <HangNguoi t={t} tu={W('c1-6', 'tương')} n={8} y={690} co={76} khoang={20} cx={460} trangThai={(i) => (i === 0 ? 'sang' : 'thuong')} />
          <Hien t={t} tu={W('c1-6', 'tương')} dy={0} style={{position: 'absolute', left: 60, top: 790, width: 800, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 40, textShadow: '0 2px 10px #000'}}>
            Xấp xỉ 1 trong 8 người trưởng thành
          </Hien>
          <Nguon t={t} tu={S('c1-6') + 1} text="Hội Lọc máu Việt Nam (báo Sức khỏe & Đời sống, 03/2026)" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c1-7"
      ben="l"
      keo
      ca={[{anh: N.nghiNgoi}, {tu: mw('c1-7', 'nhưng'), anh: N.loiDi}]}
      the={
        <Xep
          t={t}
          b="l"
          y={260}
          muc={[
            {tu: mw('c1-7', 'rất'), icon: 'hoSoNguoiThan', text: 'Rất phổ biến'},
            {tu: mw('c1-7', 'phần'), icon: 'trang', text: 'Phần lớn âm thầm'},
            {tu: mw('c1-7', 'nhưng'), icon: 'khienBaoVe', text: 'Vẫn làm được nhiều việc', phu: 'đi từng bước', sang: true},
          ]}
        />
      }
    />
  </>
);

