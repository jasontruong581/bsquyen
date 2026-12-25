/* V054, chương 2 (Ai có nguy cơ cao hơn) và chương 3 (Dấu hiệu cần để ý). Bốn con đường dẫn tới xơ gan và ung thư gan, rồi các dấu hiệu.
   Cảnh NGHIÊM: c2-5 (đoạn cuối chuỗi "ung thư gan"), c3-1 (giai đoạn đầu im lặng). */
import {Hien, LuoiThe, Nguon, Vien} from '../../src/common/khuon-lai';
import {anh, S, W} from './moc';
import {Chuong, IMG, Khoi, Mui, Phan, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.55)';

const TenCon = ({t, tu, text}: {t: number; tu: number; text: string}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 70, top: 150}}>
    <Vien text={text} style={{fontSize: 40, padding: '10px 32px'}} />
  </Hien>
);

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c2-1" src={IMG.xoGan} from={{scale: 1.6, at: {x: 0.3, y: 0.3}}} to={{scale: 1.5, at: {x: 0.6, y: 0.35}}}>
      <Chuong t={t} id="c2-1" so={2} />
      <Khoi t={t} tu={S('c2-1') + 0.3} x={90} y={190} w={620} h={500} src={anh(IMG.gan)} pos="45% 35%" zoom={1.5} nhan="Gan khoẻ" icon="gan" />
      <Mui t={t} tu={W('c2-1', 'xơ')} x={725} y={380} />
      <Khoi t={t} tu={W('c2-1', 'xơ')} x={850} y={190} w={620} h={500} src={anh(IMG.xoGan)} pos="45% 35%" zoom={1.5} nhan="Gan xơ: bề mặt sẹo hoá" icon="gan" sang />
      <TheChu t={t} tu={W('c2-1', 'đa')} x={90} y={740} w={1740} icon="canhBao" text="Đa số người ung thư gan đã có xơ gan từ trước" co={40} sang />
      <Nguon t={t} tu={S('c2-1') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan
      t={t}
      id="c2-3"
      src={IMG.virus}
      from={{scale: 1.3, at: {x: 0.45, y: 0.4}}}
      to={{scale: 1.7, at: {x: 0.5, y: 0.45}}}
      callouts={[
        {text: 'Virus viêm gan B', at: {x: 0.49, y: 0.45}, box: {x: 0.2, y: 0.62}, t: W('c2-3', 'viêm')},
        {text: 'Tế bào gan', at: {x: 0.8, y: 0.55}, box: {x: 0.85, y: 0.7}, t: W('c2-3', 'nguyên')},
      ]}
    >
      <TenCon t={t} tu={S('c2-3') + 0.2} text="Con đường thứ nhất: viêm gan B mạn" />
      <LuoiThe
        t={t}
        cot={2}
        nhe
        cao={210}
        co={42}
        vung={{x: 1030, y: 250, w: 830, h: 210}}
        muc={[
          {bieuTuong: 'nhiemTrung', tieuDe: 'Châu Á', t: W('c2-3', 'châu')},
          {bieuTuong: 'nhiemTrung', tieuDe: 'Châu Phi', t: W('c2-3', 'phi')},
        ]}
      />
      <TheChu t={t} tu={W('c2-3', 'nhiễm')} x={70} y={760} w={1300} icon="virus" text="Nguyên nhân hàng đầu ở châu Á và châu Phi" co={38} sang />
      <TheChu t={t} tu={W('c2-3', 'video')} x={1000} y={560} w={870} icon="dienThoai" text="Xem lại: video Viêm gan B trên kênh" co={34} />
      <Nguon t={t} tu={S('c2-3') + 1} text="Viện Ung thư Quốc gia Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c2-4" src={IMG.virus} from={{scale: 1.7, at: {x: 0.2, y: 0.3}}} to={{scale: 1.5, at: {x: 0.65, y: 0.35}}}>
      <TenCon t={t} tu={S('c2-4') + 0.2} text="Con đường thứ hai: viêm gan C mạn" />
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={210}
        co={42}
        vung={{x: 90, y: 250, w: 1740, h: 210}}
        muc={[
          {bieuTuong: 'nhiemTrung', tieuDe: 'Bắc Mỹ', t: W('c2-4', 'bắc')},
          {bieuTuong: 'nhiemTrung', tieuDe: 'Châu Âu', t: W('c2-4', 'châu')},
          {bieuTuong: 'nhiemTrung', tieuDe: 'Nhật Bản', t: W('c2-4', 'nhật')},
        ]}
      />
      <TheChu t={t} tu={W('c2-4', 'chưa')} x={90} y={540} w={1740} icon="ongTiem" gach text="Chưa có vắc xin phòng viêm gan C" co={40} />
      <TheChu t={t} tu={W('c2-4', 'nhưng')} x={90} y={720} w={1740} icon="thuoc" text="Đã có thuốc điều trị, thường loại bỏ được virus" co={40} sang />
      <Nguon t={t} tu={S('c2-4') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    {/* c2-5: ô cuối "ung thư gan" hiện không SFX */}
    <Phan t={t} id="c2-5" src={IMG.nhiemMo} from={{scale: 1.3, at: {x: 0.5, y: 0.4}}} to={{scale: 1.6, at: {x: 0.5, y: 0.45}}}>
      <TenCon t={t} tu={S('c2-5') + 0.2} text="Con đường thứ ba: gan nhiễm mỡ" />
      <Khoi t={t} tu={W('c2-5', 'viêm')} x={100} y={230} w={520} h={400} src={anh(IMG.nhiemMo)} pos="50% 45%" zoom={1.4} nhan="Gan nhiễm mỡ có viêm" />
      <Mui t={t} tu={W('c2-5', 'xơ')} x={640} y={400} />
      <Khoi t={t} tu={W('c2-5', 'xơ')} x={760} y={230} w={520} h={400} src={anh(IMG.xoGan)} pos="50% 40%" zoom={1.4} nhan="Xơ gan" />
      <Mui t={t} tu={W('c2-5', 'ung')} x={1300} y={400} />
      <Khoi t={t} tu={W('c2-5', 'ung')} x={1420} y={230} w={420} h={400} src={anh(IMG.khoiU)} pos="30% 38%" zoom={1.8} nhan="Ung thư gan" sang />
      <TheChu t={t} tu={W('c2-5', 'hay')} x={90} y={680} w={1100} icon="canNang" text="Hay đi cùng thừa cân và tiểu đường" co={38} />
      <TheChu t={t} tu={W('c2-5', 'kênh')} x={90} y={820} w={1100} icon="dienThoai" text="Xem lại: video Gan nhiễm mỡ trên kênh" co={36} />
      <Nguon t={t} tu={S('c2-5') + 1} text="NIDDK (NIH)" />
    </Phan>

    <Phan t={t} id="c2-6" src={IMG.xoGan} from={{scale: 1.3, at: {x: 0.35, y: 0.35}}} to={{scale: 1.7, at: {x: 0.5, y: 0.4}}} callouts={[{text: 'Gan xơ', at: {x: 0.5, y: 0.4}, box: {x: 0.2, y: 0.72}, t: W('c2-6', 'xơ')}]}>
      <TenCon t={t} tu={S('c2-6') + 0.2} text="Con đường thứ tư: rượu bia" />
      <TheChu t={t} tu={W('c2-6', 'uống')} x={1000} y={260} w={870} icon="ly" text="Uống nhiều rượu bia, thời gian dài" co={40} />
      <TheChu t={t} tu={W('c2-6', 'một')} x={1000} y={450} w={870} icon="gan" text="Một nguyên nhân hàng đầu gây xơ gan" co={40} sang />
    </Phan>

    <Phan
      t={t}
      id="c2-7"
      src={IMG.nguCoc}
      from={{scale: 1.3, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.7, at: {x: 0.4, y: 0.45}}}
      callouts={[
        {text: 'Nấm mốc trên hạt', at: {x: 0.2, y: 0.55}, box: {x: 0.14, y: 0.6}, t: W('c2-7', 'nấm')},
        {text: 'Ngũ cốc bảo quản không tốt', at: {x: 0.55, y: 0.4}, box: {x: 0.66, y: 0.58}, t: W('c2-7', 'ngũ')},
      ]}
    >
      <LuoiThe
        t={t}
        cot={4}
        nhe
        cao={250}
        co={40}
        vung={{x: 90, y: 150, w: 1740, h: 250}}
        muc={[
          {bieuTuong: 'thuocLa', tieuDe: 'Hút thuốc lá', t: W('c2-7', 'hút')},
          {bieuTuong: 'canNang', tieuDe: 'Thừa cân', t: W('c2-7', 'thừa')},
          {bieuTuong: 'duong', tieuDe: 'Tiểu đường típ hai', t: W('c2-7', 'tiểu')},
          {bieuTuong: 'hat', tieuDe: 'Aflatoxin', phu: 'độc tố do nấm mốc', t: W('c2-7', 'aflatoxin')},
        ]}
      />
      <TheChu t={t} tu={W('c2-7', 'nguy')} x={90} y={780} w={1740} icon="canhBao" text="Nguy cơ tăng thêm nếu cùng lúc nhiễm viêm gan B hoặc C" co={38} sang />
    </Phan>

    {/* bàn khám: mô hình gan ở nửa trái ảnh, thẻ dồn sang phải */}
    <Phan t={t} id="c2-8" src={IMG.banKham} from={{scale: 1.1, at: {x: 0.35, y: 0.4}}} to={{scale: 1.45, at: {x: 0.27, y: 0.36}}} glow={{x: 0.22, y: 0.27, radius: 0.22, color: HO_PHACH, from: S('c2-8'), pulse: true}}>
      <TheChu t={t} tu={W('c2-8', 'có')} x={1010} y={170} w={860} icon="khienBaoVe" text="Có nguy cơ ≠ chắc chắn sẽ bị bệnh" co={38} sang />
      <TheChu t={t} tu={W('c2-8', 'nhóm')} x={1010} y={340} w={860} icon="lich" text="Chỉ là nhóm cần theo dõi kỹ hơn" co={38} />
      <TheChu t={t} tu={W('c2-8', 'phần')} x={1010} y={510} w={860} icon="tick" text="Phần sau: theo dõi như thế nào" co={38} />
    </Phan>
  </>
);

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    {/* c3-1 NGHIÊM */}
    <Phan
      t={t}
      id="c3-1"
      src={IMG.ganImLang}
      from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.3, at: {x: 0.42, y: 0.38}}}
      glow={{x: 0.34, y: 0.3, radius: 0.2, color: 'rgba(255,90,80,0.3)', from: S('c3-1') + 1, pulse: true}}
      callouts={[{text: 'Thuỳ phải', at: {x: 0.34, y: 0.3}, box: {x: 0.25, y: 0.82}, t: W('c3-1', 'ở')}]}
    >
      <Chuong t={t} id="c3-1" so={3} />
      <TheChu t={t} tu={S('c3-1') + 0.3} x={950} y={170} w={920} icon="trang" text="Giai đoạn đầu: thường rất im lặng" co={40} />
      <TheChu t={t} tu={W('c3-1', 'chưa')} x={950} y={350} w={920} icon="mat" text="Chưa có triệu chứng nhìn thấy hay cảm nhận được" co={36} />
      <Nguon t={t} tu={S('c3-1') + 1} text="CDC; NHS" />
    </Phan>

    <Phan
      t={t}
      id="c3-2"
      src={IMG.viTri}
      from={{scale: 1.5, at: {x: 0.42, y: 0.45}}}
      to={{scale: 1.9, at: {x: 0.4, y: 0.55}}}
      glow={{x: 0.4, y: 0.58, radius: 0.15, color: HO_PHACH, from: W('c3-2', 'đau'), pulse: true}}
      callouts={[{text: 'Vùng hạ sườn phải', at: {x: 0.36, y: 0.6}, box: {x: 0.12, y: 0.76}, t: W('c3-2', 'dưới')}]}
    >
      <LuoiThe
        t={t}
        cot={2}
        nhe
        cao={170}
        co={34}
        vung={{x: 960, y: 140, w: 900, h: 760}}
        muc={[
          {bieuTuong: 'bung', tieuDe: 'Đau tức bụng trên bên phải', t: W('c3-2', 'đau')},
          {bieuTuong: 'canNang', tieuDe: 'Bụng chướng', t: W('c3-2', 'chướng')},
          {bieuTuong: 'khoi', tieuDe: 'Sờ thấy khối dưới sườn phải', t: W('c3-2', 'sờ')},
          {bieuTuong: 'thieuMau', tieuDe: 'Vàng da, vàng mắt', t: W('c3-2', 'vàng')},
          {bieuTuong: 'mat', tieuDe: 'Mệt mỏi bất thường', t: W('c3-2', 'mệt')},
          {bieuTuong: 'dauHoi', tieuDe: 'Chán ăn', t: W('c3-2', 'chán')},
          {bieuTuong: 'canNang', tieuDe: 'Sụt cân không rõ lý do', t: W('c3-2', 'sụt')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c3-3" src={IMG.banKham} from={{scale: 1.25, at: {x: 0.3, y: 0.45}}} to={{scale: 1.5, at: {x: 0.22, y: 0.4}}}>
      <TheChu t={t} tu={W('c3-3', 'không')} x={900} y={160} w={970} icon="canhBao" text="Không riêng gì ung thư gan" co={38} />
      <TheChu t={t} tu={W('c3-3', 'tự')} x={900} y={330} w={970} icon="bacSi" gach text="Không tự chẩn đoán" co={38} />
      <TheChu t={t} tu={W('c3-3', 'tự', 1)} x={900} y={500} w={970} icon="khienBaoVe" gach text="Cũng không tự yên tâm" co={38} />
      <TheChu t={t} tu={W('c3-3', 'hãy')} x={900} y={670} w={970} icon="bacSi" text="Có dấu hiệu: đi khám để bác sĩ tìm nguyên nhân" co={34} sang />
    </Phan>

    <Phan t={t} id="c3-5" src={IMG.gan} from={{scale: 1.5, at: {x: 0.35, y: 0.3}}} to={{scale: 1.3, at: {x: 0.5, y: 0.35}}} callouts={[{text: 'Theo dõi định kỳ', at: {x: 0.48, y: 0.3}, box: {x: 0.7, y: 0.2}, t: W('c3-5', 'theo')}]}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={210}
        co={40}
        vung={{x: 90, y: 400, w: 1740, h: 210}}
        muc={[
          {bieuTuong: 'virus', tieuDe: 'Viêm gan B', t: W('c3-5', 'viêm')},
          {bieuTuong: 'virus', tieuDe: 'Viêm gan C', t: W('c3-5', 'viêm', 1)},
          {bieuTuong: 'gan', tieuDe: 'Xơ gan', t: W('c3-5', 'xơ')},
        ]}
      />
      <TheChu t={t} tu={W('c3-5', 'đừng')} x={90} y={680} w={1740} icon="canhBao" text="Đừng chờ đến khi có triệu chứng mới đi khám" co={40} />
      <TheChu t={t} tu={W('c3-5', 'theo')} x={90} y={830} w={1740} icon="lich" text="Theo dõi định kỳ: cách tìm ra bệnh sớm" co={40} sang />
    </Phan>
  </>
);
