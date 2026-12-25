/* V050, chương 5 (Điều trị và sống chung với bệnh), 6 (Khi nào đi khám, khi nào đi cấp cứu), 7 (Lời kết).
   Cảnh NGHIÊM (không SFX, nhạc hạ): c5-10 (suy thận nặng, lọc máu, ghép thận), c6-4 và c6-5 (cấp cứu), c7-3 ("chưa chữa khỏi"). */
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {DanhSachTick, Hien, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {LuoiAnh, TheNhe} from '../../src/common/khuon-lai-them';
import {anh, S, W} from './moc';
import {Chuong, IMG, Phan, TheChu} from './chung';

const HONG = 'rgba(255,90,100,0.55)';


/** Thẻ "115" bên trái ở c6-4 và c6-5 */
const The115 = ({t, tu, co = 200}: {t: number; tu: number; co?: number}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 70, top: 170, width: 800}}>
    <TheNhe style={{borderColor: MAU.do, padding: '30px 40px', display: 'flex', alignItems: 'center', gap: 36, boxShadow: '0 0 40px rgba(255,90,77,0.4)'}}>
      <BieuTuong ten="xeCapCuu" size={170} color={MAU.do} width={3} />
      <div>
        <Chu style={{fontWeight: 900, fontSize: co, lineHeight: 1, color: MAU.do}}>115</Chu>
        <Chu style={{fontWeight: 800, fontSize: 38, lineHeight: 1.2, marginTop: 8}}>hoặc đến cấp cứu ngay</Chu>
      </div>
    </TheNhe>
  </Hien>
);

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c5-1" src={IMG.thanHaiBen} from={{scale: 1.6, at: {x: 0.24, y: 0.45}}} to={{scale: 1.4, at: {x: 0.3, y: 0.45}}}>
      <Chuong t={t} id="c5-1" so={5} />
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={170}
        co={38}
        vung={{x: 1090, y: 200, w: 770, h: 360}}
        muc={[
          {bieuTuong: 'than', tieuDe: 'Chưa có cách chữa khỏi', phu: 'bệnh thận mạn', t: W('c5-1', 'chưa')},
          {bieuTuong: 'khienBaoVe', tieuDe: 'Điều trị giúp', phu: 'giảm triệu chứng, ngăn bệnh nặng thêm', t: W('c5-1', 'nhưng')},
        ]}
      />
      <Nguon t={t} tu={S('c5-1') + 1} text="Dịch vụ Y tế Quốc gia Anh (NHS)" />
    </Phan>

    <Phan
      t={t}
      id="c5-2"
      src={IMG.banTayThan}
      from={{scale: 1.25, at: {x: 0.52, y: 0.42}}}
      to={{scale: 1.4, at: {x: 0.5, y: 0.4}}}
      callouts={[{text: 'Bảo vệ phần thận còn lại', at: {x: 0.45, y: 0.4}, box: {x: 0.55, y: 0.14}, t: W('c5-2', 'bảo')}]}
    >
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={150}
        co={34}
        vung={{x: 1090, y: 330, w: 770, h: 500}}
        muc={[
          {bieuTuong: 'than', tieuDe: 'Mức lọc ổn định', t: W('c5-2', 'giữ')},
          {bieuTuong: 'coc', tieuDe: 'Albumin trong nước tiểu không tăng', t: W('c5-2', 'giữ', 1)},
          {bieuTuong: 'bacSi', tieuDe: 'Mục tiêu cụ thể do bác sĩ đặt', t: W('c5-2', 'Mỗi')},
        ]}
      />
    </Phan>

    <Phan
      t={t}
      id="c5-3"
      src={IMG.doHuyetAp}
      from={{scale: 1.2, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.6, at: {x: 0.38, y: 0.32}}}
      callouts={[
        {text: 'Băng quấn đo huyết áp', at: {x: 0.35, y: 0.28}, box: {x: 0.22, y: 0.58}, t: W('c5-3', 'kiểm')},
        {text: 'Máy đo huyết áp', at: {x: 0.72, y: 0.65}, box: {x: 0.78, y: 0.45}, t: S('c5-3') + 0.4},
      ]}
    >
      <TheChu t={t} tu={W('c5-3', 'quan')} x={70} y={160} w={900} icon="ngoiSao" text="Việc quan trọng nhất: kiểm soát huyết áp" co={40} sang />
      <Nguon t={t} tu={S('c5-3') + 1} text="NIDDK (NIH)" />
    </Phan>

    <Phan t={t} id="c5-4" src={IMG.buaAn} from={{scale: 1.7, at: {x: 0.88, y: 0.5}}} to={{scale: 1.5, at: {x: 0.8, y: 0.4}}}>
      <TheChu t={t} tu={S('c5-4') + 0.1} x={70} y={170} w={1000} icon="giot" text="Đường huyết: theo mục tiêu bác sĩ đặt" co={42} sang />
      <TheChu t={t} tu={W('c5-4', 'đo')} x={70} y={350} w={760} icon="mayDoDuong" text="Đo đều đặn" co={42} />
    </Phan>

    <Phan t={t} id="c5-5" src={IMG.thuocBoSung} from={{scale: 1.1, at: {x: 0.5, y: 0.45}}} to={{scale: 1.3, at: {x: 0.55, y: 0.5}}} dim={0.2}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={270}
        co={38}
        vung={{x: 90, y: 150, w: 1740, h: 270}}
        muc={[
          {bieuTuong: 'thuoc', tieuDe: 'Thuốc có đơn', t: S('c5-5') + 0.2},
          {bieuTuong: 'loThuoc', tieuDe: 'Thuốc không cần đơn', t: W('c5-5', 'thuốc', 1)},
          {bieuTuong: 'hat', tieuDe: 'Vitamin, thực phẩm bổ sung', t: W('c5-5', 'vitamin')},
        ]}
      />
      <TheChu t={t} tu={W('c5-5', 'hãy')} x={160} y={470} w={1600} icon="bacSi" text="Cho bác sĩ và dược sĩ biết mọi thứ đang dùng" co={44} sang />
      <TheChu t={t} tu={W('c5-5', 'Đừng')} x={380} y={660} w={1160} icon="thuoc" text="Đừng tự thêm hay tự bớt thuốc" co={44} gach />
    </Phan>

    <Phan
      t={t}
      id="c5-6"
      src={IMG.thuocBoSung}
      from={{scale: 1.2, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.35, at: {x: 0.46, y: 0.42}}}
      glow={{x: 0.27, y: 0.46, radius: 0.16, color: 'rgba(255,190,90,0.5)', from: W('c5-6', 'làm'), pulse: true}}
    >
      <TheChu t={t} tu={S('c5-6') + 0.2} x={560} y={160} w={1290} icon="canhBao" text="Thuốc giảm đau, thuốc cảm mua không cần đơn" phu="một số loại có thể làm hại thận" co={42} sang />
      <TheChu t={t} tu={W('c5-6', 'Trước')} x={560} y={400} w={1290} icon="bacSi" text="Hỏi bác sĩ hoặc dược sĩ trước khi dùng" co={42} />
    </Phan>

    <Phan t={t} id="c5-7" src={IMG.phuChan} from={{scale: 1.5, at: {x: 0.35, y: 0.5}}} to={{scale: 1.3, at: {x: 0.6, y: 0.4}}}>
      <LuoiThe
        t={t}
        cot={2}
        nhe
        cao={420}
        co={46}
        vung={{x: 100, y: 190, w: 1720, h: 420}}
        muc={[
          {bieuTuong: 'thuocLa', gachCheo: true, tieuDe: 'Bỏ thuốc lá', phu: 'hút thuốc làm tổn thương thận nặng thêm', t: W('c5-7', 'bỏ')},
          {bieuTuong: 'nguoiLeoDoc', tieuDe: 'Vận động đều', phu: '30 phút hoặc hơn, hầu hết các ngày, nếu bác sĩ cho phép', t: W('c5-7', 'vận')},
        ]}
      />
      <Nguon t={t} tu={S('c5-7') + 1} text="NIDDK (NIH)" />
    </Phan>

    <Phan
      t={t}
      id="c5-8"
      src={IMG.buaAn}
      from={{scale: 1.2, at: {x: 0.5, y: 0.25}}}
      to={{scale: 1.7, at: {x: 0.45, y: 0.6}}}
      callouts={[
        {text: 'Giai đoạn đầu: ít phải kiêng', at: {x: 0.2, y: 0.55}, box: {x: 0.24, y: 0.22}, t: W('c5-8', 'ở')},
        {text: 'Bệnh tiến triển: có thể cần điều chỉnh', at: {x: 0.5, y: 0.58}, box: {x: 0.76, y: 0.74}, t: W('c5-8', 'Khi')},
      ]}
    >
      <TheChu t={t} tu={S('c5-8') + 0.2} x={70} y={780} w={900} icon="rau" text="Ăn uống điều chỉnh theo giai đoạn" co={36} sang />
      <Nguon t={t} tu={S('c5-8') + 1} text="NIDDK (NIH)" />
    </Phan>

    <Phan t={t} id="c5-9" src={IMG.buaAn} from={{scale: 1.5, at: {x: 0.3, y: 0.4}}} to={{scale: 1.6, at: {x: 0.7, y: 0.4}}}>
      <LuoiThe
        t={t}
        cot={4}
        nhe
        cao={250}
        co={44}
        vung={{x: 90, y: 150, w: 1740, h: 250}}
        muc={[
          {bieuTuong: 'muoi', tieuDe: 'Muối', t: W('c5-9', 'Muối')},
          {bieuTuong: 'kali', tieuDe: 'Kali', t: W('c5-9', 'kali')},
          {bieuTuong: 'photpho', tieuDe: 'Phốt pho', t: W('c5-9', 'phốt')},
          {bieuTuong: 'dam', tieuDe: 'Đạm', t: W('c5-9', 'đạm')},
        ]}
      />
      <TheChu t={t} tu={W('c5-9', 'mức')} x={160} y={450} w={1600} icon="dauHoi" text="Mức phù hợp khác nhau ở từng người, tuỳ giai đoạn và xét nghiệm" co={40} />
      <TheChu t={t} tu={W('c5-9', 'Đừng')} x={160} y={620} w={1600} icon="canhBao" text="Đừng tự kiêng khem: ăn quá ít đạm cũng gây suy dinh dưỡng" co={40} />
      <TheChu t={t} tu={W('c5-9', 'Hãy')} x={160} y={790} w={1600} icon="bacSi" text="Làm việc với bác sĩ hoặc chuyên viên dinh dưỡng" co={40} sang />
    </Phan>

    {/* c5-10 NGHIÊM: im SFX, nhạc hạ */}
    <Phan
      t={t}
      id="c5-10"
      src={IMG.mayLoc}
      from={{scale: 1.25, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.5, at: {x: 0.35, y: 0.42}}}
      callouts={[{text: 'Máy lọc máu', at: {x: 0.18, y: 0.3}, box: {x: 0.2, y: 0.72}, t: W('c5-10', 'lọc')}]}
    >
      <DanhSachTick
        t={t}
        nhe
        x={940}
        y={150}
        w={930}
        co={38}
        tieuDe="Thận suy nặng, còn dưới 15% chức năng"
        dong={[
          {text: 'Lọc máu bằng máy', t: W('c5-10', 'lọc'), bieuTuong: 'mayLoc'},
          {text: 'Lọc màng bụng', t: W('c5-10', 'lọc', 1), bieuTuong: 'giot'},
          {text: 'Ghép thận', t: W('c5-10', 'ghép'), bieuTuong: 'ghepThan'},
          {text: 'Điều trị nâng đỡ, không lọc máu', t: W('c5-10', 'điều'), bieuTuong: 'tim'},
        ]}
      />
      <TheChu t={t} tu={W('c5-10', 'Việc')} x={940} y={760} w={930} icon="hoSoNguoiThan" text="Người bệnh, gia đình và bác sĩ cùng bàn" co={36} />
      <Nguon t={t} tu={S('c5-10') + 1} text="NIDDK (NIH): dưới 15% chức năng" />
    </Phan>

    <Phan
      t={t}
      id="c5-11"
      src={IMG.banTayThan}
      from={{scale: 1.4, at: {x: 0.4, y: 0.4}}}
      to={{scale: 1.1, at: {x: 0.5, y: 0.45}}}
      callouts={[{text: 'Theo dõi đều đặn', at: {x: 0.25, y: 0.3}, box: {x: 0.2, y: 0.76}, t: S('c5-11') + 0.2}]}
    >
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={150}
        co={36}
        vung={{x: 1310, y: 170, w: 560, h: 340}}
        muc={[
          {bieuTuong: 'nhipTim', tieuDe: 'Nhận ra thay đổi sớm', t: W('c5-11', 'giúp')},
          {bieuTuong: 'tick', tieuDe: 'Điều chỉnh kịp thời', t: W('c5-11', 'điều')},
        ]}
      />
    </Phan>
  </>
);

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c6-1" src={IMG.bacSi} from={{scale: 1.3, at: {x: 0.3, y: 0.5}}} to={{scale: 1.5, at: {x: 0.24, y: 0.5}}}>
      <Chuong t={t} id="c6-1" so={6} />
      <DanhSachTick
        t={t}
        nhe
        x={930}
        y={160}
        w={930}
        co={38}
        tieuDe="Nên xét nghiệm thận nếu có"
        dong={[
          {text: 'Đái tháo đường', t: W('c6-1', 'đái'), bieuTuong: 'duong'},
          {text: 'Tăng huyết áp', t: W('c6-1', 'tăng'), bieuTuong: 'huyetAp'},
          {text: 'Bệnh tim', t: W('c6-1', 'bệnh'), bieuTuong: 'tim'},
          {text: 'Người nhà từng bị bệnh thận', t: W('c6-1', 'người'), bieuTuong: 'hoSoNguoiThan'},
        ]}
      />
      <TheChu t={t} tu={W('c6-1', 'mà')} x={930} y={720} w={930} icon="ongNghiem" text="Mà chưa bao giờ xét nghiệm thận" co={38} sang />
    </Phan>

    <Phan t={t} id="c6-2" src={IMG.nuocTieuBot} from={{scale: 1.1, at: {x: 0.45, y: 0.45}}} to={{scale: 1.3, at: {x: 0.5, y: 0.4}}}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={330}
        co={40}
        vung={{x: 100, y: 170, w: 1720, h: 700}}
        muc={[
          {bieuTuong: 'mat', tieuDe: 'Mệt kéo dài', t: W('c6-2', 'mệt')},
          {bieuTuong: 'chanPhu', tieuDe: 'Phù chân hoặc mặt', t: W('c6-2', 'phù')},
          {bieuTuong: 'bot', tieuDe: 'Nước tiểu nhiều bọt', phu: 'kéo dài', t: W('c6-2', 'nước')},
          {bieuTuong: 'trang', tieuDe: 'Đi tiểu đêm nhiều', t: W('c6-2', 'đi', 1)},
          {bieuTuong: 'giot', tieuDe: 'Tiểu ra máu', mauBieuTuong: '#ff8a80', t: W('c6-2', 'tiểu', 2)},
          {bieuTuong: 'ngua', tieuDe: 'Ngứa da kéo dài', phu: 'không rõ lý do', t: W('c6-2', 'ngứa')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c6-3" src={IMG.thuocBoSung} from={{scale: 1.2, at: {x: 0.5, y: 0.5}}} to={{scale: 1.35, at: {x: 0.6, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={340}
        co={42}
        vung={{x: 100, y: 200, w: 1720, h: 340}}
        muc={[
          {bieuTuong: 'lich', tieuDe: 'Tái khám đúng hẹn', t: W('c6-3', 'tái')},
          {bieuTuong: 'hoSo', tieuDe: 'Mang kết quả xét nghiệm cũ', t: W('c6-3', 'mang')},
          {bieuTuong: 'toDanhSach', tieuDe: 'Danh sách thuốc đang dùng', t: W('c6-3', 'danh')},
        ]}
      />
    </Phan>

    {/* c6-4 NGHIÊM */}
    <Phan t={t} id="c6-4" src={IMG.cuaCapCuu} from={{scale: 1.1, at: {x: 0.5, y: 0.45}}} to={{scale: 1.3, at: {x: 0.5, y: 0.38}}} dim={0.25} glow={{x: 0.5, y: 0.36, radius: 0.22, color: 'rgba(255,60,50,0.45)', from: S('c6-4'), pulse: true}}>
      <The115 t={t} tu={S('c6-4') + 0.1} />
      <DanhSachTick
        t={t}
        mau="do"
        x={930}
        y={150}
        w={930}
        co={34}
        tieuDe="Nếu có một trong các dấu hiệu"
        dong={[
          {text: 'Khó thở nhiều hoặc đau ngực', t: W('c6-4', 'khó')},
          {text: 'Lú lẫn, lơ mơ', t: W('c6-4', 'lú')},
          {text: 'Nôn liên tục, không ăn uống được', t: W('c6-4', 'nôn')},
          {text: 'Tiểu rất ít hoặc không tiểu được', t: W('c6-4', 'tiểu')},
          {text: 'Yếu cơ nhiều; tim đập rất nhanh, rất chậm hoặc không đều', t: W('c6-4', 'yếu')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c6-5" src={IMG.cuaCapCuu} from={{scale: 1.3, at: {x: 0.5, y: 0.38}}} to={{scale: 1.12, at: {x: 0.5, y: 0.45}}} dim={0.25} glow={{x: 0.5, y: 0.36, radius: 0.22, color: 'rgba(255,60,50,0.4)', from: S('c6-5'), pulse: true}}>
      <The115 t={t} tu={S('c6-5')} />
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        cao={210}
        co={38}
        vung={{x: 930, y: 170, w: 930, h: 450}}
        muc={[
          {bieuTuong: 'lich', gachCheo: true, tieuDe: 'Đừng chờ đến lịch tái khám', t: W('c6-5', 'Đừng')},
          {bieuTuong: 'thuoc', gachCheo: true, tieuDe: 'Đừng tự cho uống thêm thuốc hay thực phẩm bổ sung', t: W('c6-5', 'đừng', 1)},
        ]}
      />
    </Phan>
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c7-1" src={IMG.haiThan} from={{scale: 1.6, at: {x: 0.5, y: 0.4}}} to={{scale: 1.15, at: {x: 0.5, y: 0.45}}} glow={{x: 0.5, y: 0.4, radius: 0.3, color: HONG, from: S('c7-1'), pulse: true}}>
      <Chuong t={t} id="c7-1" so={7} />
      <TheChu t={t} tu={S('c7-1') + 0.3} x={90} y={170} w={900} icon="than" text="Thận làm việc lặng lẽ, bệnh thường không báo trước" co={36} sang />
    </Phan>

    <Phan t={t} id="c7-2" src={IMG.bacSi} from={{scale: 1.3, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
      <LuoiAnh
        t={t}
        cot={3}
        vung={{x: 90, y: 150, w: 1740, h: 780}}
        co={40}
        muc={[
          {src: anh(IMG.xetNghiem), pos: '50% 42%', zoom: 1.5, bieuTuong: 'ongNghiem', tieuDe: 'Xét nghiệm eGFR và UACR', phu: 'nhất là khi có đái tháo đường hoặc tăng huyết áp', t: W('c7-2', 'một')},
          {src: anh(IMG.doHuyetAp), pos: '40% 35%', zoom: 1.6, bieuTuong: 'huyetAp', tieuDe: 'Kiểm soát huyết áp và đường huyết', t: W('c7-2', 'hai')},
          {src: anh(IMG.bacSi), pos: '25% 48%', zoom: 1.7, bieuTuong: 'bacSi', tieuDe: 'Hỏi bác sĩ hoặc dược sĩ trước khi dùng thuốc giảm đau, thực phẩm bổ sung', t: W('c7-2', 'ba', 1)},
        ]}
      />
    </Phan>

    {/* c7-3 NGHIÊM: câu "chưa chữa khỏi được", không SFX */}
    <Phan t={t} id="c7-3" src={IMG.banTayThan} from={{scale: 1.15, at: {x: 0.58, y: 0.42}}} to={{scale: 1.28, at: {x: 0.6, y: 0.42}}}>
      <TheChu t={t} tu={S('c7-3') + 0.3} x={960} y={170} w={900} icon="khienBaoVe" text="Theo dõi và điều trị đều đặn giúp bảo vệ phần thận còn lại" co={38} sang />
      <TheChu t={t} tu={W('c7-3', 'bác')} x={960} y={400} w={900} icon="bacSi" text="Bác sĩ là người tư vấn phù hợp nhất cho bạn" co={38} />
    </Phan>

    <Phan t={t} id="c7-4" src={IMG.bacSi} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.76, y: 0.45}}}>
      <TheChu t={t} tu={W('c7-4', 'chia')} x={70} y={200} w={1160} icon="chiaSe" text="Chia sẻ cho người thân có đái tháo đường hoặc tăng huyết áp" phu="và cho người lớn tuổi trong nhà" co={40} sang />
    </Phan>

    <Phan t={t} id="c7-5" src={IMG.haiThan} from={{scale: 1.05, at: {x: 0.5, y: 0.45}}} to={{scale: 1.18, at: {x: 0.5, y: 0.42}}}>
      <ManKetRuou t={t} tu={S('c7-5') - 0.2} note="Hỏi bác sĩ về xét nghiệm thận nếu bạn có nguy cơ" />
    </Phan>
  </>
);
