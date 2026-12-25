/* V054, chương 4 (Tầm soát và chẩn đoán). Vòng tròn đồng tâm nhóm nguy cơ (c4-1), hai cột nhóm nguy cơ + lịch 6 tháng (c4-2), siêu âm và AFP (c4-4, c4-5),
   giới hạn siêu âm (c4-6), chuỗi siêu âm - CT/MRI - khối u (c4-7, NGHIÊM), sinh thiết (c4-8). Chỉ nêu mốc nguồn đã có: Bộ Y tế 2020 (sáu tháng một lần), AASLD 2023. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {DanhSachTick, Hien, MAU, Nguon} from '../../src/common/khuon-lai';
import {Mini, TheNhe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {anh, S, W} from './moc';
import {Chuong, IMG, Khoi, Mui, Phan, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.55)';

/** Hai vòng đồng tâm: mọi người (mờ) và nhóm nguy cơ cao (sáng) */
const VongNguyCo = ({t}: {t: number}) => {
  const cx = 1330;
  const cy = 540;
  const vaoLon = P(t, W('c4-1', 'tất'), 0.6);
  const vaoNho = P(t, W('c4-1', 'nhóm'), 0.6);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={340 * vaoLon} fill="rgba(26,5,10,0.45)" stroke="rgba(255,255,255,0.45)" strokeWidth={5} strokeDasharray="18 12" />
        <circle cx={cx} cy={cy + 40} r={165 * vaoNho} fill="rgba(255,179,71,0.28)" stroke={MAU.ham} strokeWidth={7} />
      </svg>
      <Hien t={t} tu={W('c4-1', 'tất')} dy={0} style={{position: 'absolute', left: cx - 260, top: cy - 300, width: 520, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 40, textShadow: '0 2px 10px #000'}}>
        Mọi người: không tầm soát
      </Hien>
      <Hien t={t} tu={W('c4-1', 'nhóm')} dy={0} style={{position: 'absolute', left: cx - 160, top: cy + 5, width: 320, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 900, fontSize: 44, lineHeight: 1.15, textShadow: '0 2px 10px #000'}}>
        Nhóm nguy cơ cao
      </Hien>
    </>
  );
};

/** Khung kính hiển vi: ảnh tiểu thuỳ gan cắt rất gần trong vòng tròn */
const KinhHienVi = ({t, tu}: {t: number; tu: number}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 1250, top: 160, width: 570}}>
    <Mini src={anh(IMG.tieuThuy)} pos="48% 30%" zoom={3} t={t} tu={tu} troi={0.06} style={{width: 570, height: 570, borderRadius: '50%', border: `7px solid ${MAU.ham}`, boxShadow: '0 0 40px rgba(255,179,71,0.35)'}} />
    <div style={{textAlign: 'center', marginTop: 16}}>
      <TheNhe style={{padding: '12px 26px', display: 'inline-flex', alignItems: 'center', gap: 14}}>
        <BieuTuong ten="kinhHienVi" size={58} color={MAU.ham} />
        <span style={{fontWeight: 800, fontSize: 36}}>Mẫu mô soi dưới kính hiển vi</span>
      </TheNhe>
    </div>
  </Hien>
);

export const Canh4 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c4-1" src={IMG.banKham} from={{scale: 1.2, at: {x: 0.62, y: 0.5}}} to={{scale: 1.45, at: {x: 0.68, y: 0.5}}}>
      <Chuong t={t} id="c4-1" so={4} />
      <TheChu t={t} tu={W('c4-1', 'tầm')} x={70} y={170} w={900} icon="sieuAm" text="Tầm soát = kiểm tra khi chưa có triệu chứng" co={36} sang />
      <TheChu t={t} tu={W('c4-1', 'không')} x={70} y={380} w={900} icon="nguoi" gach text="Không dành cho tất cả mọi người" co={36} />
      <VongNguyCo t={t} />
    </Phan>

    <Phan t={t} id="c4-2" src={IMG.sieuAm} from={{scale: 1.2, at: {x: 0.5, y: 0.4}}} to={{scale: 1.5, at: {x: 0.35, y: 0.45}}}>
      <DanhSachTick
        t={t}
        nhe
        x={90}
        y={140}
        w={840}
        co={36}
        tieuDe="Nhóm nguy cơ cao"
        dong={[
          {text: 'Viêm gan B mạn', t: W('c4-2', 'viêm'), bieuTuong: 'virus'},
          {text: 'Viêm gan C mạn chưa điều trị', t: W('c4-2', 'viêm', 1), bieuTuong: 'virus'},
        ]}
      />
      <DanhSachTick
        t={t}
        nhe
        x={990}
        y={140}
        w={840}
        co={36}
        mau="do"
        tieuDe="Nhóm nguy cơ rất cao"
        dong={[{text: 'Xơ gan liên quan đến viêm gan do virus', t: W('c4-2', 'xơ'), bieuTuong: 'gan'}]}
      />
      <TheChu t={t} tu={W('c4-2', 'tầm')} x={90} y={600} w={1740} icon="sieuAm" text="Siêu âm bụng + xét nghiệm dấu ấn sinh học trong máu" co={38} />
      <TheChu t={t} tu={W('c4-2', 'sáu')} x={90} y={770} w={1740} icon="lich" text="Sáu tháng một lần cho nhóm nguy cơ cao" co={40} sang />
      <Nguon t={t} tu={S('c4-2') + 1} text="Bộ Y tế, QĐ 3129/QĐ-BYT (2020)" />
    </Phan>

    <Phan
      t={t}
      id="c4-4"
      src={IMG.sieuAm}
      from={{scale: 1.2, at: {x: 0.35, y: 0.42}}}
      to={{scale: 1.55, at: {x: 0.32, y: 0.5}}}
      callouts={[
        {text: 'Màn hình siêu âm', at: {x: 0.2, y: 0.2}, box: {x: 0.5, y: 0.14}, t: W('c4-4', 'siêu')},
        {text: 'Đầu dò siêu âm', at: {x: 0.62, y: 0.52}, box: {x: 0.3, y: 0.82}, t: W('c4-4', 'siêu')},
      ]}
    >
      <Khoi t={t} tu={W('c4-4', 'afp')} x={1300} y={170} w={540} h={400} src={anh(IMG.xetNghiem)} pos="40% 55%" zoom={1.5} nhan="Xét nghiệm máu AFP" icon="ongNghiem" />
      <TheChu t={t} tu={W('c4-4', 'khoảng')} x={1000} y={640} w={870} icon="lich" text="Khoảng sáu tháng một lần" co={38} sang />
      <TheChu t={t} tu={W('c4-4', 'việc')} x={1000} y={800} w={870} icon="bacSi" text="Do bác sĩ điều trị quyết định" co={36} />
      <Nguon t={t} tu={S('c4-4') + 1} text="AASLD 2023" />
    </Phan>

    <Phan t={t} id="c4-5" src={IMG.xetNghiem} from={{scale: 1.3, at: {x: 0.4, y: 0.5}}} to={{scale: 1.6, at: {x: 0.3, y: 0.55}}}>
      <TheChu t={t} tu={W('c4-5', 'afp')} x={900} y={150} w={970} icon="ongNghiem" text="AFP: xét nghiệm máu, hữu ích nhưng chưa hoàn hảo" co={34} sang />
      <TheChu t={t} tu={W('c4-5', 'nhiều')} x={900} y={310} w={970} icon="gan" text="Ung thư sớm vẫn có thể có AFP bình thường" co={34} />
      <TheChu t={t} tu={W('c4-5', 'cũng')} x={900} y={470} w={970} icon="gan" text="Bệnh gan mạn không ung thư vẫn có thể tăng AFP" co={34} />
      <TheChu t={t} tu={W('c4-5', 'vì')} x={900} y={640} w={970} icon="sieuAm" text="AFP luôn đi kèm siêu âm" co={38} />
      <TheChu t={t} tu={W('c4-5', 'kết')} x={900} y={790} w={970} icon="bacSi" text="Kết quả cần bác sĩ đọc" co={38} sang />
      <Nguon t={t} tu={S('c4-5') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c4-6" src={IMG.sieuAm} from={{scale: 1.5, at: {x: 0.3, y: 0.4}}} to={{scale: 1.3, at: {x: 0.45, y: 0.5}}}>
      <TheChu t={t} tu={W('c4-6', 'phụ')} x={70} y={170} w={1000} icon="bacSi" text="Kết quả phụ thuộc người thực hiện" co={38} />
      <TheChu t={t} tu={W('c4-6', 'khó')} x={70} y={340} w={1000} icon="canNang" text="Khó nhìn rõ hơn ở người béo phì" co={38} />
      <Khoi t={t} tu={W('c4-6', 'chụp')} x={1150} y={430} w={720} h={430} src={anh(IMG.mri)} pos="62% 50%" zoom={1.6} nhan="Chụp cắt lớp hoặc cộng hưởng từ" icon="mayCT" sang co={36} />
      <Mui t={t} tu={W('c4-6', 'chụp')} x={1040} y={590} size={80} />
    </Phan>

    {/* c4-7 NGHIÊM */}
    <Phan t={t} id="c4-7" src={IMG.mri} from={{scale: 1.2, at: {x: 0.55, y: 0.5}}} to={{scale: 1.4, at: {x: 0.6, y: 0.5}}}>
      <Khoi t={t} tu={W('c4-7', 'siêu')} x={90} y={170} w={520} h={420} src={anh(IMG.sieuAm)} pos="45% 45%" zoom={1.5} nhan="Bước đầu: siêu âm" icon="sieuAm" />
      <Mui t={t} tu={W('c4-7', 'chụp')} x={640} y={350} />
      <Khoi t={t} tu={W('c4-7', 'chụp')} x={760} y={170} w={520} h={420} src={anh(IMG.mri)} pos="62% 50%" zoom={1.5} nhan="Chụp CT hoặc MRI" icon="mayCT" />
      <Mui t={t} tu={W('c4-7', 'khối')} x={1310} y={350} />
      <Khoi t={t} tu={W('c4-7', 'khối')} x={1430} y={170} w={400} h={420} src={anh(IMG.khoiU)} pos="30% 38%" zoom={1.8} nhan="Xem rõ khối u" icon="gan" sang />
      <TheChu t={t} tu={W('c4-7', 'xét')} x={90} y={680} w={1740} icon="ongNghiem" text="Xét nghiệm máu hỗ trợ chẩn đoán, nhưng không tự đưa ra kết luận" co={38} />
    </Phan>

    <Phan t={t} id="c4-8" src={IMG.tieuThuy} from={{scale: 1.3, at: {x: 0.45, y: 0.3}}} to={{scale: 1.7, at: {x: 0.55, y: 0.35}}}>
      <TheChu t={t} tu={W('c4-8', 'sinh')} x={70} y={170} w={1100} icon="kinhHienVi" text="Sinh thiết: lấy một mẫu nhỏ để xét nghiệm" co={36} sang />
      <TheChu t={t} tu={W('c4-8', 'nhưng')} x={70} y={350} w={1100} icon="tick" text="Hình ảnh đã đủ rõ: có khi không cần sinh thiết" co={36} />
      <TheChu t={t} tu={W('c4-8', 'việc')} x={70} y={530} w={1100} icon="bacSi" text="Bác sĩ quyết định" co={36} />
      <KinhHienVi t={t} tu={S('c4-8') + 0.4} />
    </Phan>
  </>
);
