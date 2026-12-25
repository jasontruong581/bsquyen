/* V054, chương 5 (Điều trị ở mức tổng quát), 6 (Giữ gan khoẻ và khi nào đi khám), 7 (Lời kết).
   Cảnh NGHIÊM (không SFX vui, nhạc hạ ở c5-5/c5-6 và đoạn cấp cứu c6-7): c5-2, c5-3, c5-5, c5-6, c6-7, c7-3. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {DanhSachTick, Hien, LuoiThe, MAU, Nguon, Vien} from '../../src/common/khuon-lai';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {S, W} from './moc';
import {BuocThe, Chuong, IMG, Mui, Phan, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.55)';
const DO_DIU = 'rgba(255,90,80,0.4)';

const TenBuoc = ({t, tu, text, so}: {t: number; tu: number; text: string; so?: number}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 70, top: 150}}>
    <Vien text={text} so={so} style={{fontSize: 40, padding: '10px 32px'}} />
  </Hien>
);

/** Ba vòng tròn giao nhau: giai đoạn ung thư, gan còn làm việc đến đâu, sức khoẻ chung → chọn điều trị */
const Venn = ({t}: {t: number}) => {
  const tA = W('c5-2', 'giai');
  const tB = W('c5-2', 'gan');
  const tC = W('c5-2', 'tình');
  const tG = tC + 1.6;
  const vong = (cx: number, cy: number, tu: number, mau: string) => {
    const v = P(t, tu, 0.6);
    return <circle cx={cx} cy={cy} r={235 * v} fill={mau} stroke="rgba(255,255,255,0.6)" strokeWidth={4} />;
  };
  const nhan = (x: number, y: number, tu: number, text: string) => (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x - 170, top: y, width: 340, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 38, lineHeight: 1.15, textShadow: '0 2px 10px #000'}}>
      {text}
    </Hien>
  );
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {vong(740, 440, tA, 'rgba(255,90,80,0.3)')}
        {vong(1180, 440, tB, 'rgba(255,179,71,0.3)')}
        {vong(960, 660, tC, 'rgba(127,214,255,0.3)')}
      </svg>
      {nhan(610, 340, tA, 'Giai đoạn ung thư')}
      {nhan(1310, 340, tB, 'Gan còn làm việc đến đâu')}
      {nhan(960, 750, tC, 'Sức khoẻ chung')}
      <Hien t={t} tu={tG} dy={0} style={{position: 'absolute', left: 810, top: 505, width: 300, textAlign: 'center'}}>
        <TheNhe sang style={{padding: '10px 16px', fontWeight: 900, fontSize: 40, lineHeight: 1.15}}>Chọn điều trị</TheNhe>
      </Hien>
    </>
  );
};

/** Mạch máu nuôi khối u: hạt máu chảy tới khối u, bị chặn dần khi nói "nút mạch" */
const MachNuoi = ({t}: {t: number}) => {
  const bit = t >= W('c5-5', 'nút');
  const chay = (i: number) => {
    const chu = 3.2;
    const p = (((t - i * 0.8) % chu) + chu) % chu / chu;
    const x = 110 + p * 800;
    return bit ? Math.min(x, 700 - i * 22) : x;
  };
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={90} y={470} width={1000} height={110} rx={55} fill="rgba(26,5,10,0.55)" stroke="rgba(255,255,255,0.45)" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={chay(i)} cy={525} r={22} fill="#e5483d" stroke="#ffb3a8" strokeWidth={3} />
      ))}
      {bit && <rect x={745} y={470} width={70} height={110} rx={20} fill={MAU.ham} opacity={P(t, W('c5-5', 'nút'), 0.5)} />}
      <circle cx={1010} cy={525} r={95} fill="rgba(255,90,80,0.35)" stroke="rgba(255,150,140,0.9)" strokeWidth={5} />
      <text x={1010} y={535} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#fff">Khối u</text>
    </svg>
  );
};

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c5-1" src={IMG.doiNgu} from={{scale: 1.15, at: {x: 0.5, y: 0.4}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
      <Chuong t={t} id="c5-1" so={5} />
      <TheChu t={t} tu={W('c5-1', 'video')} x={980} y={160} w={890} icon="toDanhSach" text="Chỉ giới thiệu bức tranh chung" co={36} />
      <TheChu t={t} tu={W('c5-1', 'vì')} x={980} y={320} w={890} icon="nguoi" text="Mỗi người một khác" co={36} />
      <TheChu t={t} tu={W('c5-1', 'quyết')} x={980} y={480} w={890} icon="bacSi" text="Bác sĩ và người bệnh cùng bàn, cùng quyết định" co={34} sang />
    </Phan>

    {/* c5-2 NGHIÊM nhẹ (nói về ung thư): không SFX vui */}
    <Phan t={t} id="c5-2" src={IMG.banKham} from={{scale: 1.15, at: {x: 0.5, y: 0.45}}} to={{scale: 1.35, at: {x: 0.45, y: 0.5}}}>
      <Venn t={t} />
      <Nguon t={t} tu={S('c5-2') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan
      t={t}
      id="c5-3"
      src={IMG.khoiU}
      from={{scale: 1.3, at: {x: 0.3, y: 0.4}}}
      to={{scale: 1.8, at: {x: 0.28, y: 0.36}}}
      glow={{x: 0.28, y: 0.36, radius: 0.12, color: HO_PHACH, from: W('c5-3', 'khối'), pulse: true}}
      callouts={[{text: 'Khối u', at: {x: 0.28, y: 0.36}, box: {x: 0.15, y: 0.82}, t: W('c5-3', 'khối')}]}
    >
      <TheChu t={t} tu={S('c5-3') + 0.3} x={900} y={150} w={970} icon="tick" text="Phát hiện sớm: nhiều lựa chọn hơn" co={36} sang />
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={170}
        co={34}
        vung={{x: 900, y: 330, w: 970, h: 560}}
        muc={[
          {bieuTuong: 'gan', tieuDe: 'Phẫu thuật cắt phần gan có khối u', phu: 'nếu phần gan còn lại đủ khoẻ', t: W('c5-3', 'phẫu')},
          {bieuTuong: 'ghepThan', tieuDe: 'Ghép gan', phu: 'khi phần gan khoẻ còn lại không đủ', t: W('c5-3', 'ghép')},
          {bieuTuong: 'lua', tieuDe: 'Đốt khối u bằng nhiệt hoặc năng lượng', phu: 'cho những khối u nhỏ', t: W('c5-3', 'đốt')},
        ]}
      />
    </Phan>

    {/* c5-5 NGHIÊM */}
    <Phan t={t} id="c5-5" src={IMG.teBao} from={{scale: 1.5, at: {x: 0.3, y: 0.4}}} to={{scale: 1.3, at: {x: 0.5, y: 0.4}}}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={250}
        co={38}
        vung={{x: 90, y: 140, w: 1740, h: 250}}
        muc={[
          {bieuTuong: 'giot', gachCheo: true, tieuDe: 'Nút mạch', phu: 'chặn dòng máu nuôi khối u', t: W('c5-5', 'nút')},
          {bieuTuong: 'tiaXa', tieuDe: 'Thuốc nhắm trúng đích', t: W('c5-5', 'nhắm')},
          {bieuTuong: 'khienBaoVe', tieuDe: 'Thuốc miễn dịch', phu: 'giúp hệ miễn dịch nhận ra tế bào ung thư', t: W('c5-5', 'miễn')},
        ]}
      />
      <MachNuoi t={t} />
      <TheChu t={t} tu={W('c5-5', 'các')} x={90} y={660} w={1740} icon="dauHoi" text="Thường cân nhắc khi bệnh lan ra ngoài gan hoặc không phẫu thuật được" co={36} />
      <TheChu t={t} tu={W('c5-5', 'nếu')} x={90} y={810} w={1740} icon="gan" text="Nếu gan còn đủ khả năng làm việc" co={38} sang />
    </Phan>

    {/* c5-6 NGHIÊM */}
    <Phan t={t} id="c5-6" src={IMG.doiNgu} from={{scale: 1.3, at: {x: 0.45, y: 0.4}}} to={{scale: 1.5, at: {x: 0.55, y: 0.4}}}>
      <TheChu t={t} tu={S('c5-6') + 0.2} x={70} y={160} w={1000} icon="toDanhSach" text="Điều trị nội khoa kết hợp chăm sóc giảm nhẹ ở giai đoạn muộn" co={32} />
      <DanhSachTick
        t={t}
        nhe
        x={940}
        y={340}
        w={930}
        co={40}
        tieuDe="Chăm sóc giảm nhẹ giúp"
        dong={[
          {text: 'Bớt đau', t: W('c5-6', 'đau'), bieuTuong: 'khienBaoVe'},
          {text: 'Bớt mệt', t: W('c5-6', 'mệt'), bieuTuong: 'khienBaoVe'},
          {text: 'Hỗ trợ cả gia đình', t: W('c5-6', 'hỗ'), bieuTuong: 'banTay'},
        ]}
      />
      <Nguon t={t} tu={S('c5-6') + 1} text="Bộ Y tế, QĐ 3129/QĐ-BYT (2020)" />
    </Phan>

    <Phan t={t} id="c5-7" src={IMG.doiNgu} from={{scale: 1.1, at: {x: 0.5, y: 0.4}}} to={{scale: 1.45, at: {x: 0.45, y: 0.3}}} glow={{x: 0.5, y: 0.1, radius: 0.4, color: HO_PHACH, from: S('c5-7'), pulse: true}}>
      <TheChu t={t} tu={W('c5-7', 'kết')} x={900} y={170} w={970} icon="nguoi" text="Kết quả khác nhau ở từng người" co={38} />
      <TheChu t={t} tu={W('c5-7', 'biết')} x={900} y={340} w={970} icon="tick" text="Biết sớm: nhiều lựa chọn hơn" co={38} sang />
      <TheChu t={t} tu={W('c5-7', 'đơn')} x={900} y={510} w={970} icon="bacSi" text="Người bệnh không đơn độc: cả đội ngũ y tế đồng hành" co={34} />
    </Phan>
  </>
);

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c6-1"
      src={IMG.vacXin}
      from={{scale: 1.3, at: {x: 0.4, y: 0.4}}}
      to={{scale: 1.6, at: {x: 0.38, y: 0.36}}}
      callouts={[{text: 'Vắc xin viêm gan B', at: {x: 0.37, y: 0.35}, box: {x: 0.2, y: 0.66}, t: W('c6-1', 'vắc')}]}
    >
      <Chuong t={t} id="c6-1" so={6} />
      <TheChu t={t} tu={W('c6-1', 'thứ')} x={940} y={170} w={930} icon="ongTiem" text="Thứ nhất: tiêm vắc xin viêm gan B" co={36} sang />
      <TheChu t={t} tu={W('c6-1', 'giúp')} x={940} y={340} w={930} icon="khienBaoVe" text="Giảm nguy cơ viêm gan B mạn và ung thư gan" co={34} />
      <TheChu t={t} tu={W('c6-1', 'hãy')} x={940} y={510} w={930} icon="bacSi" text="Hỏi bác sĩ về lịch tiêm của bạn" co={36} />
      <Nguon t={t} tu={S('c6-1') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c6-2" src={IMG.virus} from={{scale: 1.4, at: {x: 0.35, y: 0.35}}} to={{scale: 1.7, at: {x: 0.6, y: 0.4}}}>
      <TenBuoc t={t} tu={S('c6-2') + 0.2} text="Thứ hai: nếu đã nhiễm viêm gan B hoặc C" />
      <BuocThe t={t} tu={W('c6-2', 'nhiễm')} x={90} y={290} w={520} icon="virus" text="Nhiễm viêm gan B hoặc C" />
      <Mui t={t} tu={W('c6-2', 'hãy')} x={650} y={470} />
      <BuocThe t={t} tu={W('c6-2', 'hãy')} x={770} y={290} w={520} icon="bacSi" text="Khám và theo dõi đều" phu="điều trị theo chỉ định" />
      <Mui t={t} tu={W('c6-2', 'giúp')} x={1330} y={470} />
      <BuocThe t={t} tu={W('c6-2', 'giúp')} x={1410} y={290} w={430} icon="khienBaoVe" text="Chậm tổn thương gan" phu="giảm nguy cơ ung thư gan" sang />
      <TheChu t={t} tu={W('c6-2', 'thuốc')} x={90} y={740} w={1740} icon="loThuoc" text="Thuốc cụ thể do bác sĩ chỉ định" co={38} />
      <Nguon t={t} tu={S('c6-2') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c6-4" src={IMG.nhiemMo} from={{scale: 1.2, at: {x: 0.35, y: 0.4}}} to={{scale: 1.45, at: {x: 0.4, y: 0.4}}}>
      <TenBuoc t={t} tu={S('c6-4') + 0.2} text="Thứ ba: hạn chế rượu bia" />
      <TheChu t={t} tu={W('c6-4', 'càng')} x={900} y={270} w={970} icon="ly" text="Càng ít càng tốt" co={42} sang />
      <TheChu t={t} tu={W('c6-4', 'nếu')} x={900} y={450} w={970} icon="bacSi" text="Đã có bệnh gan: hỏi bác sĩ có nên bỏ hẳn không" co={34} />
    </Phan>

    <Phan t={t} id="c6-5" src={IMG.nguCoc} from={{scale: 1.5, at: {x: 0.3, y: 0.5}}} to={{scale: 1.3, at: {x: 0.5, y: 0.45}}}>
      <LuoiThe
        t={t}
        cot={4}
        nhe
        cao={400}
        co={40}
        vung={{x: 90, y: 160, w: 1740, h: 400}}
        muc={[
          {bieuTuong: 'canNang', tieuDe: 'Giữ cân nặng hợp lý', t: W('c6-5', 'giữ')},
          {bieuTuong: 'duong', tieuDe: 'Kiểm soát đường huyết', t: W('c6-5', 'kiểm')},
          {bieuTuong: 'thuocLa', gachCheo: true, tieuDe: 'Không hút thuốc lá', t: W('c6-5', 'không')},
          {bieuTuong: 'hat', gachCheo: true, tieuDe: 'Tránh thực phẩm bị mốc', t: W('c6-5', 'tránh')},
        ]}
      />
      <TheChu t={t} tu={W('c6-5', 'vì')} x={90} y={640} w={1740} icon="dauHoi" text="Thừa cân và tiểu đường liên quan đến gan nhiễm mỡ và ung thư gan" co={36} />
    </Phan>

    <Phan t={t} id="c6-6" src={IMG.viTri} from={{scale: 1.5, at: {x: 0.42, y: 0.5}}} to={{scale: 1.8, at: {x: 0.4, y: 0.55}}} glow={{x: 0.4, y: 0.58, radius: 0.14, color: HO_PHACH, from: S('c6-6'), pulse: true}}>
      <TheChu t={t} tu={S('c6-6') + 0.2} x={940} y={150} w={930} icon="lich" text="Hãy đi khám sớm nếu bạn thấy" co={38} sang />
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={110}
        co={32}
        vung={{x: 940, y: 300, w: 930, h: 620}}
        muc={[
          {bieuTuong: 'thieuMau', tieuDe: 'Vàng da, vàng mắt', t: W('c6-6', 'vàng')},
          {bieuTuong: 'bung', tieuDe: 'Đau tức bụng trên bên phải kéo dài', t: W('c6-6', 'đau')},
          {bieuTuong: 'khoi', tieuDe: 'Sờ thấy khối ở bụng', t: W('c6-6', 'sờ')},
          {bieuTuong: 'canNang', tieuDe: 'Sụt cân không rõ lý do', t: W('c6-6', 'sụt')},
          {bieuTuong: 'canhBao', tieuDe: 'Nôn kéo dài', t: W('c6-6', 'nôn')},
        ]}
      />
    </Phan>

    {/* c6-7 NGHIÊM: dấu hiệu cấp cứu ở người xơ gan (NHS), không phụ đề đè lên thẻ */}
    <Phan t={t} id="c6-7" src={IMG.hanhLang} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.42}}} glow={{x: 0.55, y: 0.36, radius: 0.22, color: 'rgba(255,60,50,0.4)', from: S('c6-7'), pulse: true}}>
      <Hien t={t} tu={S('c6-7') + 0.1} dy={0} style={{position: 'absolute', left: 70, top: 170, width: 800}}>
        <TheNhe style={{borderColor: MAU.do, padding: '30px 40px', display: 'flex', alignItems: 'center', gap: 36, boxShadow: '0 0 40px rgba(255,90,77,0.4)'}}>
          <BieuTuong ten="xeCapCuu" size={170} color={MAU.do} width={3} />
          <div>
            <div style={{fontWeight: 900, fontSize: 90, lineHeight: 1, color: MAU.do}}>Cấp cứu</div>
            <div style={{fontWeight: 800, fontSize: 40, lineHeight: 1.2, marginTop: 8}}>gọi ngay</div>
          </div>
        </TheNhe>
      </Hien>
      <DanhSachTick
        t={t}
        mau="do"
        x={930}
        y={150}
        w={930}
        co={36}
        tieuDe="Người đã có xơ gan, nếu"
        dong={[
          {text: 'Nôn ra máu', t: W('c6-7', 'nôn')},
          {text: 'Đi ngoài phân đen sẫm', t: W('c6-7', 'phân')},
          {text: 'Đột ngột lú lẫn, nói ngọng', t: W('c6-7', 'lú')},
        ]}
      />
      <TheChu t={t} tu={W('c6-7', 'đừng')} x={930} y={620} w={940} icon="canhBao" mau={MAU.do} text="Đừng tự lái xe đến bệnh viện" co={36} />
      <Nguon t={t} tu={S('c6-7') + 1} text="NHS" />
    </Phan>
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c7-2" src={IMG.banKham} from={{scale: 1.15, at: {x: 0.45, y: 0.4}}} to={{scale: 1.4, at: {x: 0.6, y: 0.45}}}>
      <Chuong t={t} id="c7-2" so={7} />
      <DanhSachTick
        t={t}
        nhe
        x={90}
        y={150}
        w={900}
        co={38}
        tieuDe="Nếu bạn có"
        dong={[
          {text: 'Viêm gan B', t: W('c7-2', 'viêm'), bieuTuong: 'virus'},
          {text: 'Viêm gan C', t: W('c7-2', 'viêm', 1), bieuTuong: 'virus'},
          {text: 'Xơ gan', t: W('c7-2', 'xơ'), bieuTuong: 'gan'},
          {text: 'Gan nhiễm mỡ', t: W('c7-2', 'nhiễm'), bieuTuong: 'gan'},
          {text: 'Uống nhiều rượu bia', t: W('c7-2', 'uống'), bieuTuong: 'ly'},
        ]}
      />
      <TheChu t={t} tu={W('c7-2', 'hãy')} x={1040} y={420} w={830} icon="bacSi" text="Hỏi bác sĩ về theo dõi định kỳ" phu="siêu âm và xét nghiệm máu" co={38} sang />
    </Phan>

    {/* c7-3 NGHIÊM */}
    <Phan t={t} id="c7-3" src={IMG.doiNgu} from={{scale: 1.2, at: {x: 0.5, y: 0.4}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <TheChu t={t} tu={W('c7-3', 'không')} x={70} y={170} w={1150} icon="banTay" text="Người bệnh không cô đơn" co={40} sang />
      <TheChu t={t} tu={W('c7-3', 'gia')} x={70} y={340} w={1150} icon="nguoi" text="Gia đình cũng cần được hỗ trợ" co={40} />
      <TheChu t={t} tu={W('c7-3', 'hãy')} x={70} y={510} w={1150} icon="bacSi" text="Hỏi bác sĩ về mọi lựa chọn, kể cả chăm sóc giảm nhẹ" co={34} />
    </Phan>

    <Phan t={t} id="c7-4" src={IMG.sieuAm} from={{scale: 1.2, at: {x: 0.4, y: 0.45}}} to={{scale: 1.5, at: {x: 0.35, y: 0.5}}}>
      <DanhSachTick
        t={t}
        nhe
        x={940}
        y={150}
        w={930}
        co={38}
        tieuDe="Chia sẻ cho người thân có"
        dong={[
          {text: 'Viêm gan B', t: W('c7-4', 'viêm'), bieuTuong: 'virus'},
          {text: 'Gan nhiễm mỡ', t: W('c7-4', 'nhiễm'), bieuTuong: 'gan'},
          {text: 'Người trong nhà bị xơ gan', t: W('c7-4', 'xơ'), bieuTuong: 'nguoi'},
        ]}
      />
      <TheChu t={t} tu={W('c7-4', 'một')} x={940} y={560} w={930} icon="sieuAm" text="Một buổi siêu âm đúng lúc có thể giúp biết sớm hơn" co={34} sang />
      <TheChu t={t} tu={W('c7-4', 'chia')} x={940} y={760} w={930} icon="chiaSe" text="Chia sẻ video này" co={38} />
    </Phan>

    <Phan t={t} id="c7-5" src={IMG.gan} from={{scale: 1.05, at: {x: 0.5, y: 0.45}}} to={{scale: 1.18, at: {x: 0.5, y: 0.42}}}>
      <ManKetRuou t={t} tu={S('c7-5') - 0.2} />
    </Phan>
  </>
);
