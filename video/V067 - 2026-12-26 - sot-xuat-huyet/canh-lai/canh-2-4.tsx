/* V067, chương 2 (Ba giai đoạn), chương 3 (Dấu hiệu cảnh báo) và chương 4 (Chăm sóc tại nhà).
   Cảnh NGHIÊM (không SFX, máy chậm): c2-4, c3-4, c3-6. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, Hien, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {Chu} from '../../src/common/chu-the';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {S, W} from './moc';
import {BuocThe, Chuong, IMG, Phan, PhanCheo, TheChu} from './chung';

const DO_DIU = 'rgba(255,90,80,0.45)';

/** Thanh ngày 1..10: đoạn `a`..`b` (ngày) tô màu, có nhãn; hiện lúc `tu` */
const ThanhNgay = ({t, tu, a, b, nhan, mau = MAU.ham, y = 720}: {t: number; tu: number; a: number; b: number; nhan: string; mau?: string; y?: number}) => {
  const x0 = 260;
  const w = 1400;
  const o = w / 10;
  const vao = P(t, tu + 0.2, 1.2);
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 0, top: y, width: 1920, height: 170, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: x0, top: 70, width: w, height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.22)'}} />
      <div style={{position: 'absolute', left: x0 + (a - 1) * o, top: 62, width: (b - a + 1) * o * vao, height: 34, borderRadius: 17, background: mau, boxShadow: `0 0 24px ${mau}`}} />
      {Array.from({length: 10}, (_, i) => (
        <Chu key={i} style={{position: 'absolute', left: x0 + i * o, top: 108, width: o, textAlign: 'center', fontWeight: 700, fontSize: 34, color: 'rgba(255,255,255,0.9)'}}>
          {String(i + 1)}
        </Chu>
      ))}
      <Chu style={{position: 'absolute', left: x0 + (a - 1) * o, top: 0, width: (b - a + 1) * o, textAlign: 'center', fontWeight: 900, fontSize: 40, color: '#fff', textShadow: '0 3px 12px #000'}}>{nhan}</Chu>
      <Chu style={{position: 'absolute', left: 60, top: 100, width: x0 - 80, textAlign: 'right', fontWeight: 700, fontSize: 34, color: 'rgba(255,255,255,0.9)'}}>Ngày</Chu>
    </Hien>
  );
};

/** Đường cong nhiệt độ theo ngày: sốt cao rồi hạ, đoạn ngày 3–7 tô đỏ nhạt "Giai đoạn nguy hiểm" */
const DuongNhietDo = ({t, tu}: {t: number; tu: number}) => {
  const vao = P(t, tu, 3.2);
  const pts = [
    [0, 360], [60, 330], [180, 90], [330, 70], [450, 100], [560, 250], [700, 330], [900, 350], [1150, 330], [1400, 320],
  ];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 260, top: 160, width: 1400, height: 520, fontFamily: FONT}}>
      <svg width={1400} height={520} viewBox="0 0 1400 520" style={{overflow: 'visible'}}>
        <defs>
          <clipPath id="cp-nhiet">
            <rect x={0} y={0} width={1400 * vao} height={520} />
          </clipPath>
        </defs>
        <rect x={420} y={20} width={800} height={380} rx={24} fill="rgba(255,80,70,0.18)" stroke="rgba(255,120,100,0.6)" strokeWidth={3} strokeDasharray="14 10" opacity={P(t, tu + 1.8, 0.8)} />
        <line x1={0} y1={400} x2={1400} y2={400} stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
        <path d={d} fill="none" stroke={MAU.ham} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" clipPath="url(#cp-nhiet)" />
        {[1, 3, 5, 7, 9].map((n) => (
          <text key={n} x={(n - 0.5) * 140} y={450} fontSize={34} fontWeight={700} fill="rgba(255,255,255,0.9)" textAnchor="middle" fontFamily="inherit">{`Ngày ${n}`}</text>
        ))}
        <text x={820} y={8} fontSize={38} fontWeight={900} fill="#fff" textAnchor="middle" fontFamily="inherit" opacity={P(t, tu + 1.8, 0.8)}>Giai đoạn nguy hiểm: ngày 3–7</text>
        <text x={30} y={40} fontSize={36} fontWeight={800} fill="#fff" fontFamily="inherit">Nhiệt độ</text>
      </svg>
    </Hien>
  );
};

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => {
  const tc4 = W('c2-4', 'huyết') - 0.2;
  return (
    <>
      <Phan t={t} id="c2-1" src={IMG.nguoiSot} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.5}}}>
        <Chuong t={t} id="c2-1" so={2} />
        <LuoiThe
          t={t}
          cot={3}
          nhe
          co={48}
          vung={{x: 150, y: 300, w: 1620, h: 380}}
          muc={[
            {bieuTuong: 'lua', tieuDe: '1 · Giai đoạn sốt', t: W('c2-1', 'sốt')},
            {bieuTuong: 'canhBao', tieuDe: '2 · Giai đoạn nguy hiểm', t: W('c2-1', 'nguy')},
            {bieuTuong: 'tick', tieuDe: '3 · Giai đoạn hồi phục', t: W('c2-1', 'hồi')},
          ]}
        />
      </Phan>

      <Phan t={t} id="c2-2" src={IMG.nguoiSot} from={{scale: 1.5, at: {x: 0.55, y: 0.5}}} to={{scale: 1.15, at: {x: 0.48, y: 0.52}}}>
        <LuoiThe
          t={t}
          cot={5}
          nhe
          co={34}
          vung={{x: 70, y: 170, w: 1780, h: 360}}
          muc={[
            {bieuTuong: 'lua', tieuDe: 'Sốt cao đột ngột', t: W('c2-2', 'sốt', 1)},
            {bieuTuong: 'canhBao', tieuDe: 'Đau đầu dữ dội', t: W('c2-2', 'đau')},
            {bieuTuong: 'xuong', tieuDe: 'Đau cơ, khớp', t: W('c2-2', 'đau', 1)},
            {bieuTuong: 'mat', tieuDe: 'Đau sau hốc mắt', t: W('c2-2', 'đau', 2)},
            {bieuTuong: 'giot', tieuDe: 'Có thể nổi ban', t: W('c2-2', 'nổi')},
          ]}
        />
        <ThanhNgay t={t} tu={S('c2-2') + 0.6} a={1} b={7} nhan="Giai đoạn sốt: 2–7 ngày" y={640} />
        <TheChu t={t} tu={W('c2-2', 'cơ thể')} x={400} y={500} w={1100} icon="nguoi" text="Cơ thể mệt lả, ăn uống kém" co={38} dac />
      </Phan>

      <Phan t={t} id="c2-3" src={IMG.machBt} dim={0.5} blur={4} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.55, y: 0.5}}}>
        <DuongNhietDo t={t} tu={S('c2-3') + 0.3} />
        <TheChu t={t} tu={W('c2-3', 'nhiều')} x={260} y={730} w={1400} icon="canhBao" text="Hạ sốt chưa phải là khỏi bệnh" co={46} sang dac />
        <Nguon t={t} tu={S('c2-3') + 1} text="Bộ Y tế; CDC Hoa Kỳ" />
      </Phan>

      {/* c2-4 NGHIÊM: mạch bình thường chéo sang mạch rò huyết tương, im lặng */}
      <PhanCheo
        t={t}
        id="c2-4"
        src={IMG.machBt}
        src2={IMG.roRi}
        tCheo={tc4}
        dai={2}
        p1={{from: {scale: 1.4, at: {x: 0.55, y: 0.5}}, to: {scale: 1.2, at: {x: 0.5, y: 0.5}}}}
        p2={{
          from: {scale: 1.15, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.4, at: {x: 0.55, y: 0.45}},
          glow: {x: 0.55, y: 0.45, radius: 0.28, color: DO_DIU, from: tc4 + 2.2, pulse: true},
          callouts: [{text: 'Huyết tương thoát ra', at: {x: 0.55, y: 0.45}, box: {x: 0.78, y: 0.22}, t: Math.max(W('c2-4', 'thoát'), tc4 + 2.4)}],
        }}
        kids2={
          <>
            <TheChu t={t} tu={W('c2-4', 'máu cô')} x={90} y={170} w={760} icon="giot" text="Máu cô đặc lại" co={36} dac />
            <TheChu t={t} tu={W('c2-4', 'huyết áp')} x={90} y={310} w={760} icon="huyetAp" text="Huyết áp có thể tụt" co={36} dac />
            <TheChu t={t} tu={W('c2-4', 'dễ')} x={90} y={450} w={760} icon="giot" text="Dễ chảy máu hơn" co={36} dac />
            <TheChu t={t} tu={W('c2-4', 'giai đoạn này', 1)} x={90} y={590} w={760} icon="dongHoCat" text="Thường kéo dài 1–2 ngày" co={36} dac />
            <TheChu t={t} tu={W('c2-4', 'sốc')} x={90} y={730} w={1100} icon="canhBao" text="Không bù dịch kịp thời có thể dẫn đến sốc" co={36} sang dac />
          </>
        }
      />

      <Phan t={t} id="c2-5" src={IMG.roRi} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.45, at: {x: 0.45, y: 0.5}}}>
        <TheChu t={t} tu={W('c2-5', 'đa')} x={90} y={170} w={1000} icon="tick" text="Đa số người bệnh vượt qua giai đoạn này" co={38} sang dac />
        <TheChu t={t} tu={W('c2-5', 'nhận biết')} x={90} y={350} w={1000} icon="bacSi" text="Nhận biết sớm sốc + truyền dịch kịp thời" co={36} dac />
        <SoLon t={t} tu={W('c2-5', 'giảm')} so="dưới 0,5%" moTa="nguy cơ tử vong của sốt xuất huyết nặng" phu="khi nhận biết sớm và bù dịch đúng" x={900} y={470} w={960} co={110} />
        <Nguon t={t} tu={W('c2-5', 'theo')} text="CDC Hoa Kỳ" />
      </Phan>

      <Phan t={t} id="c2-6" src={IMG.nguoiSot} from={{scale: 1.2, at: {x: 0.45, y: 0.5}}} to={{scale: 1.6, at: {x: 0.55, y: 0.5}}} glow={{x: 0.5, y: 0.5, radius: 0.3, color: 'rgba(255,190,100,0.28)', from: W('c2-6', 'hầu')}}>
        <TheChu t={t} tu={W('c2-6', 'phần')} x={90} y={170} w={1000} icon="giot" text="Nước thoát ra được cơ thể hấp thu lại" co={38} dac />
        <TheChu t={t} tu={W('c2-6', 'bạch')} x={90} y={330} w={1000} icon="khienBaoVe" text="Bạch cầu tăng lại trước" co={38} dac />
        <TheChu t={t} tu={W('c2-6', 'tiểu')} x={90} y={490} w={1000} icon="giot" text="Tiểu cầu tăng lại sau" co={38} dac />
        <TheChu t={t} tu={W('c2-6', 'nên')} x={90} y={650} w={1000} icon="nguoi" text="Mệt có thể kéo dài thêm vài ngày" co={38} sang dac />
      </Phan>
    </>
  );
};

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c3-1" src={IMG.anBung} dim={0.45} blur={3} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <Chuong t={t} id="c3-1" so={3} />
      <TheChu t={t} tu={W('c3-1', 'dấu')} x={90} y={170} w={1200} icon="canhBao" text="Dấu hiệu cảnh báo: bệnh có thể đang chuyển nặng" co={40} dac />
      <TheChu t={t} tu={W('c3-1', 'chúng')} x={90} y={340} w={1200} icon="dongHoCat" text="Thường xuất hiện 1–2 ngày sau khi hết sốt" co={38} dac />
      <TheChu t={t} tu={W('c3-1', 'nên')} x={90} y={510} w={1200} icon="canhBao" text="Hết sốt chưa phải hết bệnh" co={50} sang dac />
      <Nguon t={t} tu={W('c3-1', 'theo')} text="CDC Hoa Kỳ" />
    </Phan>

    <Phan
      t={t}
      id="c3-2"
      src={IMG.anBung}
      from={{scale: 1.5, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}
      callouts={[{text: 'Đau bụng, nhất là bên phải dưới sườn', at: {x: 0.5, y: 0.45}, box: {x: 0.76, y: 0.22}, t: W('c3-2', 'nhất')}]}
    >
      <TheChu t={t} tu={W('c3-2', 'đau')} x={90} y={170} w={900} icon="bung" text="Đau bụng, ấn vào bụng thấy đau" co={36} sang dac />
      <TheChu t={t} tu={W('c3-2', 'nôn')} x={90} y={330} w={900} icon="canhBao" text="Nôn từ 3 lần trong 24 giờ" co={36} dac />
      <TheChu t={t} tu={W('c3-2', 'không')} x={90} y={490} w={900} icon="coc" gach text="Không ăn uống được" co={36} dac />
    </Phan>

    <Phan t={t} id="c3-3" src={IMG.chamXH} dim={0.3} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={3}
        co={38}
        vung={{x: 90, y: 160, w: 1740, h: 700}}
        muc={[
          {bieuTuong: 'giot', tieuDe: 'Chảy máu cam', t: W('c3-3', 'chảy')},
          {bieuTuong: 'giot', tieuDe: 'Chảy máu chân răng', t: W('c3-3', 'chân')},
          {bieuTuong: 'canhBao', tieuDe: 'Nôn ra máu', t: W('c3-3', 'nôn')},
          {bieuTuong: 'bung', tieuDe: 'Đi ngoài phân đen hoặc có máu', t: W('c3-3', 'đi')},
          {bieuTuong: 'nguoi', tieuDe: 'Li bì, mệt lả', t: W('c3-3', 'người')},
          {bieuTuong: 'canhBao', tieuDe: 'Bứt rứt, vật vã không yên', t: W('c3-3', 'bứt')},
        ]}
      />
    </Phan>

    {/* c3-4 NGHIÊM: thẻ cấp cứu viền đỏ dịu, nền ảnh mờ, không phụ đề đè lên thẻ */}
    <Phan t={t} id="c3-4" src={IMG.chamXH} dim={0.62} blur={6} from={{scale: 1.3, at: {x: 0.5, y: 0.5}}} to={{scale: 1.55, at: {x: 0.5, y: 0.5}}}>
      <DanhSachTick
        t={t}
        mau="do"
        x={330}
        y={160}
        w={1260}
        co={44}
        tieuDe="Có thể đã bắt đầu sốc: cấp cứu ngay"
        dong={[
          {text: 'Tay chân lạnh', t: W('c3-4', 'tay'), bieuTuong: 'canhBao'},
          {text: 'Thở nhanh', t: W('c3-4', 'thở'), bieuTuong: 'hitTho'},
          {text: 'Tiểu rất ít hoặc không tiểu', t: W('c3-4', 'tiểu'), bieuTuong: 'giot'},
        ]}
      />
    </Phan>

    <Phan t={t} id="c3-5" src={IMG.hanhLang} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.5}}}>
      <TheChu t={t} tu={W('c3-5', 'những')} x={90} y={170} w={1100} icon="dongHoCat" text="Có thể đến vào ban đêm hoặc cuối tuần" co={38} dac />
      <TheChu t={t} tu={W('c3-5', 'hãy')} x={90} y={340} w={1100} icon="xeCapCuu" text="Biết trước bệnh viện gần nhà nhất" co={40} sang dac />
      <TheChu t={t} tu={W('c3-5', 'đừng')} x={90} y={510} w={1100} icon="canhBao" text="Đừng chờ đến sáng" co={40} dac />
    </Phan>

    <Phan t={t} id="c3-6" src={IMG.hanhLang} from={{scale: 1.5, at: {x: 0.55, y: 0.5}}} to={{scale: 1.2, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={S('c3-6') + 0.3} x={90} y={170} w={1200} icon="canhBao" mau={MAU.do} text="Thể nặng là một cấp cứu y tế" co={44} dac />
      <TheChu t={t} tu={W('c3-6', 'nhưng')} x={90} y={350} w={1200} icon="tick" text="Đến viện đúng lúc, nguy cơ giảm đi rất nhiều" co={40} sang dac />
    </Phan>
  </>
);

/* ---------- chương 4 ---------- */
export const Canh4 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c4-1" src={IMG.oresol} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.5}}}>
      <Chuong t={t} id="c4-1" so={4} />
      <TheChu t={t} tu={W('c4-1', 'nhiều')} x={90} y={170} w={1100} icon="nha" text="Nhiều người bệnh nhẹ chăm sóc tại nhà, có hướng dẫn" co={36} dac />
      <TheChu t={t} tu={W('c4-1', 'hiện')} x={90} y={330} w={1100} icon="thuoc" gach text="Chưa có thuốc kháng virus đặc hiệu" co={38} sang dac />
      <BuocThe t={t} tu={W('c4-1', 'giảm')} x={90} y={500} w={400} icon="thuoc" text="Giảm triệu chứng" co={34} />
      <BuocThe t={t} tu={W('c4-1', 'bù')} x={520} y={500} w={400} icon="giot" text="Bù nước" co={34} />
      <BuocThe t={t} tu={W('c4-1', 'theo', 1)} x={950} y={500} w={460} icon="canhBao" text="Theo dõi dấu hiệu cảnh báo" co={34} sang />
    </Phan>

    <Phan t={t} id="c4-2" src={IMG.oresol} from={{scale: 1.5, at: {x: 0.55, y: 0.5}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c4-2', 'paracetamol')} x={90} y={170} w={1200} icon="tick" text="Paracetamol: đúng liều bác sĩ hoặc dược sĩ hướng dẫn" co={38} sang dac />
      <TheChu t={t} tu={W('c4-2', 'đừng')} x={90} y={350} w={1200} icon="gan" text="Quá liều paracetamol có hại cho gan" co={38} dac />
    </Phan>

    <Phan t={t} id="c4-3" src={IMG.giuongMan} dim={0.6} blur={5} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={4}
        co={44}
        vung={{x: 150, y: 160, w: 1620, h: 340}}
        muc={[
          {bieuTuong: 'thuoc', tieuDe: 'Aspirin', t: W('c4-3', 'aspirin'), gachCheo: true},
          {bieuTuong: 'thuoc', tieuDe: 'Ibuprofen', t: W('c4-3', 'ibuprofen'), gachCheo: true},
          {bieuTuong: 'thuoc', tieuDe: 'Diclofenac', t: W('c4-3', 'diclofenac'), gachCheo: true},
          {bieuTuong: 'thuoc', tieuDe: 'Meloxicam', t: W('c4-3', 'meloxicam'), gachCheo: true},
        ]}
      />
      <TheChu t={t} tu={W('c4-3', 'các', 1)} x={150} y={570} w={1620} icon="giot" mau={MAU.do} text="Có thể làm chảy máu nặng hơn, nhất là khi tiểu cầu giảm" co={38} dac />
      <TheChu t={t} tu={W('c4-3', 'trẻ')} x={150} y={730} w={1620} icon="canhBao" text="Trẻ em tuyệt đối không dùng aspirin" co={42} sang dac />
    </Phan>

    <Phan t={t} id="c4-4" src={IMG.oresol} dim={0.5} blur={4} from={{scale: 1.3, at: {x: 0.45, y: 0.5}}} to={{scale: 1.05, at: {x: 0.55, y: 0.5}}}>
      <TheChu t={t} tu={W('c4-4', 'một số')} x={90} y={170} w={1500} icon="thuoc" text="Thuốc cảm cúm, giảm đau tổng hợp có thể chứa aspirin hoặc ibuprofen" co={38} dac />
      <TheChu t={t} tu={W('c4-4', 'hãy')} x={90} y={350} w={1500} icon="sach" text="Đọc kỹ nhãn hoặc hỏi dược sĩ trước khi dùng" co={40} sang dac />
      <TheChu t={t} tu={W('c4-4', 'đừng')} x={90} y={530} w={1500} icon="giot" gach text="Không tự truyền dịch tại nhà" co={40} dac />
    </Phan>

    <Phan t={t} id="c4-5" src={IMG.oresol} from={{scale: 1.05, at: {x: 0.55, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        co={42}
        vung={{x: 150, y: 170, w: 1620, h: 300}}
        muc={[
          {bieuTuong: 'ly', tieuDe: 'Nước lọc', t: W('c4-5', 'nước lọc')},
          {bieuTuong: 'coc', tieuDe: 'Oresol pha đúng hướng dẫn', t: W('c4-5', 'nước oresol')},
          {bieuTuong: 'giot', tieuDe: 'Nước trái cây', t: W('c4-5', 'nước trái')},
        ]}
      />
      <TheChu t={t} tu={W('c4-5', 'theo')} x={150} y={560} w={1620} icon="tick" text="Chưa có dấu hiệu cảnh báo: uống đủ nước thường là đủ" co={40} sang dac />
      <Nguon t={t} tu={W('c4-5', 'theo')} text="CDC Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c4-6" src={IMG.nguoiSot} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.5}}}>
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={1000}
        co={40}
        tieuDe="Chăm sóc và theo dõi"
        dong={[
          {text: 'Nghỉ ngơi nhiều', t: W('c4-6', 'nghỉ'), bieuTuong: 'nguoi'},
          {text: 'Nằm màn cả ban ngày', t: W('c4-6', 'nằm'), bieuTuong: 'muoi'},
          {text: 'Được đánh giá lại mỗi ngày', t: W('c4-6', 'đánh'), bieuTuong: 'bacSi'},
          {text: 'Đừng chỉ ngồi chờ hết sốt', t: W('c4-6', 'đừng'), bieuTuong: 'canhBao'},
        ]}
      />
    </Phan>
  </>
);
