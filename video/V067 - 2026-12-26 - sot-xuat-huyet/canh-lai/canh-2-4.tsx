/* V067, chương 2 (Ba giai đoạn), chương 3 (Dấu hiệu cảnh báo) và chương 4 (Chăm sóc tại nhà).
   Cảnh NGHIÊM (không SFX, máy chậm): c2-4, c3-4, c3-6. Hình: nhip.ts. Thẻ chữ đặt thành cột bên trái (x 70–910), pixel khung 1920x1080. */
import {Hien, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {Chu} from '../../src/common/chu-the';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {S, W} from './moc';
import {Anh, Chuong, Cot, DanhSachTick, The1} from './chung';

/** Thanh ngày 1..10: đoạn `a`..`b` (ngày) tô màu, có nhãn; hiện lúc `tu` */
const ThanhNgay = ({t, tu, a, b, nhan, mau = MAU.ham, y = 720, x0 = 180, w = 730}: {t: number; tu: number; a: number; b: number; nhan: string; mau?: string; y?: number; x0?: number; w?: number}) => {
  const o = w / 10;
  const vao = P(t, tu + 0.2, 1.2);
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 0, top: y, width: 1920, height: 170, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: x0, top: 70, width: w, height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.22)'}} />
      <div style={{position: 'absolute', left: x0 + (a - 1) * o, top: 62, width: (b - a + 1) * o * vao, height: 34, borderRadius: 17, background: mau, boxShadow: `0 0 24px ${mau}`}} />
      {Array.from({length: 10}, (_, i) => (
        <Chu key={i} style={{position: 'absolute', left: x0 + i * o, top: 108, width: o, textAlign: 'center', fontWeight: 700, fontSize: 32, color: 'rgba(255,255,255,0.9)'}}>
          {String(i + 1)}
        </Chu>
      ))}
      <Chu style={{position: 'absolute', left: x0 + (a - 1) * o + ((b - a + 1) * o) / 2, top: 6, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontWeight: 900, fontSize: 34, color: '#fff', textShadow: '0 3px 12px #000'}}>{nhan}</Chu>
      <Chu style={{position: 'absolute', left: 70, top: 104, width: x0 - 90, textAlign: 'right', fontWeight: 700, fontSize: 32, color: 'rgba(255,255,255,0.9)'}}>Ngày</Chu>
    </Hien>
  );
};

/** Đường cong nhiệt độ theo ngày (khung cột trái 860x320): sốt cao rồi hạ, đoạn ngày 3–6 tô đỏ nhạt "Giai đoạn nguy hiểm" */
const DuongNhietDo = ({t, tu}: {t: number; tu: number}) => {
  const vao = P(t, tu, 3.2);
  const pts = [
    [0, 360], [60, 330], [180, 90], [330, 70], [450, 100], [560, 250], [700, 330], [900, 350], [1150, 330], [1400, 320],
  ];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 50, top: 170, width: 900, height: 370, padding: '20px 20px', boxSizing: 'border-box', borderRadius: 28, background: 'rgba(26,5,10,0.78)', fontFamily: FONT}}>
      <svg width={860} height={330} viewBox="0 -60 1400 540" style={{overflow: 'visible'}}>
        <defs>
          <clipPath id="cp-nhiet">
            <rect x={0} y={-60} width={1400 * vao} height={540} />
          </clipPath>
        </defs>
        <rect x={280} y={20} width={560} height={380} rx={24} fill="rgba(255,80,70,0.18)" stroke="rgba(255,120,100,0.6)" strokeWidth={3} strokeDasharray="14 10" opacity={P(t, tu + 1.8, 0.8)} />
        <line x1={0} y1={400} x2={1400} y2={400} stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
        <path d={d} fill="none" stroke={MAU.ham} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" clipPath="url(#cp-nhiet)" />
        {[1, 3, 5, 7, 9].map((n) => (
          <text key={n} x={(n - 0.5) * 140} y={452} fontSize={50} fontWeight={700} fill="rgba(255,255,255,0.92)" textAnchor="middle" fontFamily="inherit">{`Ngày ${n}`}</text>
        ))}
        <text x={700} y={-8} fontSize={54} fontWeight={900} fill="#fff" textAnchor="middle" fontFamily="inherit" opacity={P(t, tu + 1.8, 0.8)}>Giai đoạn nguy hiểm: ngày 3–6</text>
        <g opacity={P(t, tu + 2.4, 0.8)}>
          <rect x={872} y={40} width={528} height={84} rx={20} fill="rgba(26,5,10,0.95)" stroke={MAU.ham} strokeWidth={3} />
          <text x={1136} y={100} fontSize={50} fontWeight={800} fill={MAU.ham} textAnchor="middle" fontFamily="inherit">Hay gặp: ngày 4–5</text>
        </g>
        <text x={30} y={46} fontSize={52} fontWeight={800} fill="#fff" fontFamily="inherit">Nhiệt độ</text>
      </svg>
    </Hien>
  );
};

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => (
  <>
    <Anh t={t} id="c2-1">
      <Chuong t={t} id="c2-1" so={2} />
      <Cot y={200}>
        <The1 t={t} tu={W('c2-1', 'sốt')} icon="lua" text="1 · Giai đoạn sốt" co={44} />
        <The1 t={t} tu={W('c2-1', 'nguy')} icon="canhBao" text="2 · Giai đoạn nguy hiểm" co={44} />
        <The1 t={t} tu={W('c2-1', 'hồi')} icon="tick" text="3 · Giai đoạn hồi phục" co={44} />
      </Cot>
    </Anh>

    <Anh t={t} id="c2-2">
      <LuoiThe
        t={t}
        cot={2}
        nhe
        kieu="ngang"
        co={32}
        cao={90}
        vung={{x: 70, y: 170, w: 840, h: 330}}
        muc={[
          {bieuTuong: 'lua', tieuDe: 'Sốt cao đột ngột', t: W('c2-2', 'sốt', 1)},
          {bieuTuong: 'canhBao', tieuDe: 'Đau đầu dữ dội', t: W('c2-2', 'đau')},
          {bieuTuong: 'xuong', tieuDe: 'Đau cơ, khớp', t: W('c2-2', 'đau', 1)},
          {bieuTuong: 'mat', tieuDe: 'Đau sau hốc mắt', t: W('c2-2', 'đau', 2)},
          {bieuTuong: 'giot', tieuDe: 'Có thể nổi ban', t: W('c2-2', 'nổi')},
        ]}
      />
      <Cot y={540}>
        <The1 t={t} tu={W('c2-2', 'cơ thể')} icon="nguoi" text="Cơ thể mệt lả, ăn uống kém" co={36} />
      </Cot>
      <ThanhNgay t={t} tu={S('c2-2') + 0.6} a={1} b={3} nhan="Giai đoạn sốt: ngày 1–3" y={700} />
    </Anh>

    <Anh t={t} id="c2-3">
      <DuongNhietDo t={t} tu={S('c2-3') + 0.3} />
      <Cot y={580}>
        <The1 t={t} tu={W('c2-3', 'nhiều')} icon="canhBao" text="Hạ sốt chưa phải là khỏi bệnh" co={44} sang />
      </Cot>
      <Nguon t={t} tu={S('c2-3') + 1} text="Bộ Y tế, QĐ 3848/QĐ-BYT (2026)" />
    </Anh>

    {/* c2-4 NGHIÊM: huyết tương thoát ra khỏi lòng mạch, im lặng */}
    <Anh t={t} id="c2-4">
      <Cot>
        <The1 t={t} tu={W('c2-4', 'máu cô')} icon="giot" text="Máu cô đặc lại" co={36} />
        <The1 t={t} tu={W('c2-4', 'huyết áp')} icon="huyetAp" text="Huyết áp có thể tụt" co={36} />
        <The1 t={t} tu={W('c2-4', 'dễ')} icon="giot" text="Dễ chảy máu hơn" co={36} />
        <The1 t={t} tu={W('c2-4', 'giai đoạn này', 1)} icon="dongHoCat" text="Thường kéo dài 1–2 ngày" co={36} />
        <The1 t={t} tu={W('c2-4', 'sốc')} icon="canhBao" text="Không bù dịch kịp thời có thể dẫn đến sốc" co={36} sang />
      </Cot>
    </Anh>

    <Anh t={t} id="c2-5">
      <Cot>
        <The1 t={t} tu={W('c2-5', 'đa')} icon="tick" text="Đa số người bệnh vượt qua giai đoạn này" co={38} sang />
        <The1 t={t} tu={W('c2-5', 'nhận biết')} icon="bacSi" text="Nhận biết sớm sốc + truyền dịch kịp thời" co={36} />
      </Cot>
      <SoLon t={t} tu={W('c2-5', 'giảm')} so="dưới 0,5%" moTa="nguy cơ tử vong của sốt xuất huyết nặng" phu="khi nhận biết sớm và bù dịch đúng" x={70} y={480} w={860} co={92} />
      <Nguon t={t} tu={W('c2-5', 'theo')} text="CDC Hoa Kỳ" />
    </Anh>

    <Anh t={t} id="c2-6">
      <Cot>
        <The1 t={t} tu={W('c2-6', 'phần')} icon="giot" text="Nước thoát ra được cơ thể hấp thu lại" co={38} />
        <The1 t={t} tu={W('c2-6', 'bạch')} icon="khienBaoVe" text="Bạch cầu tăng lại trước" co={38} />
        <The1 t={t} tu={W('c2-6', 'tiểu')} icon="giot" text="Tiểu cầu tăng lại sau" co={38} />
        <The1 t={t} tu={W('c2-6', 'nên')} icon="nguoi" text="Mệt có thể kéo dài thêm vài ngày" co={38} sang />
      </Cot>
    </Anh>
  </>
);

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    <Anh t={t} id="c3-1">
      <Chuong t={t} id="c3-1" so={3} />
      <Cot>
        <The1 t={t} tu={W('c3-1', 'dấu')} icon="canhBao" text="Dấu hiệu cảnh báo: bệnh có thể đang chuyển nặng" co={38} />
        <The1 t={t} tu={W('c3-1', 'chúng')} icon="dongHoCat" text="Thường xuất hiện 1–2 ngày sau khi hết sốt" co={38} />
        <The1 t={t} tu={W('c3-1', 'nên')} icon="canhBao" text="Hết sốt chưa phải hết bệnh" co={48} sang />
      </Cot>
      <Nguon t={t} tu={W('c3-1', 'theo')} text="CDC Hoa Kỳ" />
    </Anh>

    <Anh t={t} id="c3-2">
      <Cot>
        <The1 t={t} tu={W('c3-2', 'đau')} icon="bung" text="Đau bụng, ấn vào bụng thấy đau" co={36} sang />
        <The1 t={t} tu={W('c3-2', 'nôn')} icon="canhBao" text="Nôn từ 3 lần/1 giờ hoặc 4 lần/6 giờ" phu="CDC Hoa Kỳ: 3 lần trong 24 giờ" co={36} />
        <The1 t={t} tu={W('c3-2', 'không')} icon="coc" gach text="Không ăn uống được" co={36} />
      </Cot>
      <Nguon t={t} tu={S('c3-2') + 1} text="Bộ Y tế, QĐ 3848/QĐ-BYT (2026); CDC Hoa Kỳ" />
    </Anh>

    <Anh t={t} id="c3-3">
      <LuoiThe
        t={t}
        cot={2}
        co={34}
        vung={{x: 70, y: 170, w: 840, h: 720}}
        muc={[
          {bieuTuong: 'giot', tieuDe: 'Chảy máu cam', t: W('c3-3', 'chảy')},
          {bieuTuong: 'giot', tieuDe: 'Chảy máu chân răng', t: W('c3-3', 'chân')},
          {bieuTuong: 'canhBao', tieuDe: 'Nôn ra máu', t: W('c3-3', 'nôn')},
          {bieuTuong: 'bung', tieuDe: 'Đi ngoài phân đen hoặc có máu', t: W('c3-3', 'đi')},
          {bieuTuong: 'nguoi', tieuDe: 'Li bì, mệt lả', t: W('c3-3', 'người')},
          {bieuTuong: 'canhBao', tieuDe: 'Bứt rứt, vật vã không yên', t: W('c3-3', 'bứt')},
        ]}
      />
    </Anh>

    {/* c3-4 NGHIÊM: thẻ cấp cứu viền đỏ dịu, không phụ đề đè lên thẻ */}
    <Anh t={t} id="c3-4">
      <DanhSachTick
        t={t}
        mau="do"
        x={70}
        y={170}
        w={840}
        co={40}
        tieuDe="Dấu hiệu cần đi cấp cứu ngay"
        dong={[
          {text: 'Chân tay lạnh', t: W('c3-4', 'tay'), bieuTuong: 'canhBao'},
          {text: 'Thở nhanh', t: W('c3-4', 'thở'), bieuTuong: 'hitTho'},
          {text: 'Không đi tiểu quá 6 giờ', t: W('c3-4', 'tiểu'), bieuTuong: 'giot'},
        ]}
      />
      <Nguon t={t} tu={S('c3-4') + 1} text="Bộ Y tế, QĐ 3848/QĐ-BYT (2026)" />
    </Anh>

    <Anh t={t} id="c3-5">
      <Cot>
        <The1 t={t} tu={W('c3-5', 'những')} icon="dongHoCat" text="Có thể đến vào ban đêm hoặc cuối tuần" co={38} />
        <The1 t={t} tu={W('c3-5', 'hãy')} icon="xeCapCuu" text="Biết trước bệnh viện gần nhà nhất" co={40} sang />
        <The1 t={t} tu={W('c3-5', 'đừng')} icon="canhBao" text="Đừng chờ đến sáng" co={40} />
      </Cot>
    </Anh>

    <Anh t={t} id="c3-6">
      <Cot>
        <The1 t={t} tu={S('c3-6') + 0.3} icon="canhBao" mau={MAU.do} text="Thể nặng là một cấp cứu y tế" co={42} />
        <The1 t={t} tu={W('c3-6', 'nhưng')} icon="tick" text="Đến viện đúng lúc, nguy cơ giảm đi rất nhiều" co={38} sang />
      </Cot>
    </Anh>
  </>
);

/* ---------- chương 4 ---------- */
export const Canh4 = ({t}: {t: number}) => (
  <>
    <Anh t={t} id="c4-1">
      <Chuong t={t} id="c4-1" so={4} />
      <Cot>
        <The1 t={t} tu={W('c4-1', 'nhiều')} icon="nha" text="Nhiều người bệnh nhẹ chăm sóc tại nhà, có hướng dẫn" co={36} />
        <The1 t={t} tu={W('c4-1', 'hiện')} icon="thuoc" gach text="Chưa có thuốc kháng virus đặc hiệu" co={38} sang />
        <The1 t={t} tu={W('c4-1', 'giảm')} icon="thuoc" text="Giảm triệu chứng" co={36} />
        <The1 t={t} tu={W('c4-1', 'bù')} icon="giot" text="Bù nước" co={36} />
        <The1 t={t} tu={W('c4-1', 'theo', 1)} icon="canhBao" text="Theo dõi dấu hiệu cảnh báo" co={36} sang />
      </Cot>
    </Anh>

    <Anh t={t} id="c4-2">
      <Cot>
        <The1 t={t} tu={W('c4-2', 'paracetamol')} icon="tick" text="Paracetamol: đúng liều bác sĩ hoặc dược sĩ hướng dẫn" co={38} sang />
        <The1 t={t} tu={W('c4-2', 'đừng')} icon="gan" text="Quá liều paracetamol có hại cho gan" co={38} />
      </Cot>
    </Anh>

    <Anh t={t} id="c4-3">
      <LuoiThe
        t={t}
        cot={2}
        co={40}
        cao={150}
        vung={{x: 70, y: 170, w: 840, h: 340}}
        muc={[
          {bieuTuong: 'thuoc', tieuDe: 'Aspirin', t: W('c4-3', 'aspirin'), gachCheo: true},
          {bieuTuong: 'thuoc', tieuDe: 'Ibuprofen', t: W('c4-3', 'ibuprofen'), gachCheo: true},
          {bieuTuong: 'thuoc', tieuDe: 'Diclofenac', t: W('c4-3', 'diclofenac'), gachCheo: true},
          {bieuTuong: 'thuoc', tieuDe: 'Meloxicam', t: W('c4-3', 'meloxicam'), gachCheo: true},
        ]}
      />
      <Cot y={540}>
        <The1 t={t} tu={W('c4-3', 'các', 1)} icon="giot" mau={MAU.do} text="Có thể làm chảy máu nặng hơn, nhất là khi tiểu cầu giảm" co={34} />
        <The1 t={t} tu={W('c4-3', 'trẻ')} icon="canhBao" text="Trẻ em tuyệt đối không dùng aspirin" co={38} sang />
      </Cot>
    </Anh>

    <Anh t={t} id="c4-4">
      <Cot>
        <The1 t={t} tu={W('c4-4', 'một số')} icon="thuoc" text="Thuốc cảm cúm, giảm đau tổng hợp có thể chứa aspirin hoặc ibuprofen" co={36} />
        <The1 t={t} tu={W('c4-4', 'hãy')} icon="sach" text="Đọc kỹ nhãn hoặc hỏi dược sĩ trước khi dùng" co={38} sang />
        <The1 t={t} tu={W('c4-4', 'đừng')} icon="giot" gach text="Không tự truyền dịch tại nhà" co={38} />
      </Cot>
    </Anh>

    <Anh t={t} id="c4-5">
      <LuoiThe
        t={t}
        cot={1}
        nhe
        kieu="ngang"
        co={38}
        cao={96}
        vung={{x: 70, y: 170, w: 840, h: 360}}
        muc={[
          {bieuTuong: 'ly', tieuDe: 'Nước lọc', t: W('c4-5', 'nước lọc')},
          {bieuTuong: 'coc', tieuDe: 'Oresol pha đúng hướng dẫn', t: W('c4-5', 'nước oresol')},
          {bieuTuong: 'giot', tieuDe: 'Nước trái cây', t: W('c4-5', 'nước trái')},
        ]}
      />
      <Cot y={560}>
        <The1 t={t} tu={W('c4-5', 'theo')} icon="tick" text="Chưa có dấu hiệu cảnh báo: uống đủ nước thường là đủ" co={36} sang />
      </Cot>
      <Nguon t={t} tu={W('c4-5', 'theo')} text="CDC Hoa Kỳ" />
    </Anh>

    <Anh t={t} id="c4-6">
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={860}
        co={38}
        tieuDe="Chăm sóc và theo dõi"
        dong={[
          {text: 'Nghỉ ngơi nhiều', t: W('c4-6', 'nghỉ'), bieuTuong: 'nguoi'},
          {text: 'Nằm màn cả ban ngày', t: W('c4-6', 'nằm'), bieuTuong: 'muoi'},
          {text: 'Được đánh giá lại mỗi ngày', t: W('c4-6', 'đánh'), bieuTuong: 'bacSi'},
          {text: 'Đừng chỉ ngồi chờ hết sốt', t: W('c4-6', 'đừng'), bieuTuong: 'canhBao'},
        ]}
      />
    </Anh>
  </>
);
