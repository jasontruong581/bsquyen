/* Các cảnh của V048 "Làn da chống nắng ra sao?" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một khối trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536;
   hộp nhãn `box` là phân số khung. Thẻ và nhãn là `children` của CA nên tự tắt hẳn trước khi cảnh cắt.
   Vùng an toàn Reels: SAFE (src/common/layout.ts): hình quan trọng y 250–1150, phụ đề 1150–1300, lề phải 160. */
import {Cat, Hien, MAU, Nguon, The, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {SAFE} from '../../src/common/layout';
import {FONT} from '../../src/common/overlays';
import {CA, Huy, LuoiChip} from './chung';
import {anh, C, CE, E, S, W} from './moc';

const NANG = 'rgba(255,190,70,0.85)';
const TIM = 'rgba(176,90,255,0.75)';
const NAU = 'rgba(190,110,40,0.8)';
const DO = 'rgba(255,60,50,0.7)';
const TIA = '#c98bff';
const VANG = '#FFB347';
/** Khối da 3 lớp nằm thấp trong ảnh: kéo ảnh lên để khối vào vùng an toàn (đáy ảnh lộ nền rượu vang tối, nằm dưới vùng phụ đề) */
const LEN = -0.2;
const NEN_DAY = '#340102'; // màu mép dưới của ảnh lát cắt da
/** Cảnh 1: thẻ chữ mở đầu chiếm tới ~1,9 s, nhãn và thẻ khác chờ tới sau đó */
const SAU_MO = 2.1;

/** Ghi chú nhỏ bổ sung con số (chỉ trên hình, không có trong lời đọc) */
const GhiChu = ({t, tu, den, top, text}: {t: number; tu: number; den: number; top: number; text: string}) => (
  <Hien t={t} tu={tu} den={den} dy={8} style={{position: 'absolute', left: 40, width: 880, top, textAlign: 'center'}}>
    <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: '#fff', background: 'rgba(26,5,10,0.86)', padding: '8px 24px', borderRadius: 18}}>{text}</span>
  </Hien>
);

/* ---------- s1: móc câu ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CA
      t={t}
      src={anh('01-da-duoi-nang.png')} sangDeu={1.1}
      coords="anh"
      start={0}
      end={CE(1)}
      moDau
      from={{scale: 1.05, at: {x: 0.5, y: 0.55}}}
      to={{scale: 1.25, at: {x: 0.4, y: 0.42}}}
      glow={{x: 0.08, y: 0.07, radius: 0.5, color: NANG, from: 0, pulse: true}}
      flows={[{from: {x: 0.12, y: 0.1}, to: {x: 0.55, y: 0.48}, t: SAU_MO + 0.2, cong: -0.2, color: VANG}]}
      callouts={[{text: 'Da cẳng tay', at: {x: 0.6, y: 0.5}, box: {x: 0.36, y: 0.3}, t: Math.max(W(1, 'Da') + 0.2, SAU_MO), end: W(1, 'Bằng')}]}
    >
      <MoDauManh t={t} text="Da bạn chống nắng bằng cách nào?" />
      <LuoiChip
        t={t}
        cot={3}
        muc={[
          {ico: 'matTroi', tieuDe: 'NẮNG CẢ NGÀY', t: Math.max(W(1, 'chống'), SAU_MO)},
          {ico: 'dauHoi', tieuDe: 'BẰNG CÁCH NÀO?', t: Math.max(W(1, 'Bằng'), SAU_MO)},
          {ico: 'canhBao', tieuDe: 'DA ĐANG KÊU CỨU', t: Math.max(W(1, 'kêu') - 0.5, SAU_MO), mau: MAU.do},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s2: ba lớp da ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CA
      t={t}
      src={anh('02-mat-cat-da.png')}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      nenMep={NEN_DAY} from={{scale: 1.0, y: LEN}}
      to={{scale: 1.1, y: LEN - 0.02}}
      glow={[
        {x: 0.25, y: 0.55, radius: 0.12, color: NANG, from: W(2, 'biểu bì'), end: W(2, 'lớp bì') - 0.1},
        {x: 0.47, y: 0.66, radius: 0.12, color: NAU, from: W(2, 'lớp bì'), end: W(2, 'lớp mỡ') - 0.1},
        {x: 0.7, y: 0.84, radius: 0.12, color: 'rgba(255,230,160,0.7)', from: W(2, 'lớp mỡ')},
      ]}
      callouts={[
        {text: '1 · Biểu bì', at: {x: 0.25, y: 0.55}, box: {x: 0.19, y: 0.24}, t: W(2, 'biểu bì')},
        {text: '2 · Lớp bì', at: {x: 0.47, y: 0.66}, box: {x: 0.45, y: 0.31}, t: W(2, 'lớp bì') - 0.1},
        {text: '3 · Mỡ dưới da', at: {x: 0.7, y: 0.84}, box: {x: 0.71, y: 0.24}, t: W(2, 'lớp mỡ') - 0.1},
      ]}
    >
      <Huy t={t} tu={S(2)} den={CE(2)} text="DA CÓ BA LỚP" ico="layers" />
    </CA>
  </Cat>
);

/* ---------- s3: UVB và UVA ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CA
      t={t}
      src={anh('03-tia-uv-vao-da.png')} sangDeu={1.65}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      nenMep={NEN_DAY} from={{scale: 1.0, y: LEN}}
      to={{scale: 1.14, y: LEN - 0.02}}
      glow={{x: 0.42, y: 0.52, radius: 0.28, color: TIM, from: W(3, 'UVB'), pulse: true}}
      flows={[
        {from: {x: 0.3, y: 0.2}, to: {x: 0.34, y: 0.5}, t: W(3, 'UVB'), end: W(3, 'UVA') - 0.1, color: TIA, cong: 0.1},
        {from: {x: 0.66, y: 0.2}, to: {x: 0.62, y: 0.68}, t: W(3, 'UVA'), color: TIA, cong: -0.1},
      ]}
      callouts={[
        {text: 'UVB', at: {x: 0.34, y: 0.53}, box: {x: 0.2, y: 0.4}, t: W(3, 'UVB'), end: W(3, 'UVA') - 0.1},
        {text: 'UVA', at: {x: 0.6, y: 0.7}, box: {x: 0.7, y: 0.55}, t: W(3, 'UVA')},
      ]}
    >
      <Huy t={t} tu={S(3)} den={W(3, 'UVB') - 0.15} text="TIA CỰC TÍM TRONG NẮNG" ico="matTroi" top={330} />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 300, w: 880, h: 150}}
        kieu="ngang"
        co={34}
        muc={[
          {ico: 'tiaUV', tieuDe: 'UVB', phu: 'lớp biểu bì: cháy nắng', t: W(3, 'UVB') - 0.1, mau: '#d9a0ff'},
          {ico: 'tiaUV', tieuDe: 'UVA', phu: 'sâu tới lớp bì: lão hóa, nếp nhăn', t: W(3, 'UVA') - 0.1, mau: '#d9a0ff'},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s4: tế bào sắc tố và melanin ---------- */
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CA
      t={t}
      src={anh('04-te-bao-sac-to.png')} sangDeu={1.05}
      coords="anh"
      start={C(4)}
      end={CE(4)}
      from={{scale: 1.15, at: {x: 0.55, y: 0.45}}}
      to={{scale: 1.5, at: {x: 0.72, y: 0.52}}}
      glow={{x: 0.75, y: 0.52, radius: 0.22, color: NAU, from: W(4, 'melanin'), pulse: true}}
      callouts={[
        {text: 'Tế bào sắc tố', at: {x: 0.75, y: 0.55}, box: {x: 0.4, y: 0.33}, t: W(4, 'tế bào')},
        {text: 'Hạt melanin', at: {x: 0.72, y: 0.47}, box: {x: 0.52, y: 0.72}, t: W(4, 'melanin')},
      ]}
    >
      <LuoiChip
        t={t}
        cot={3}
        muc={[
          {ico: 'tebao', tieuDe: 'TẾ BÀO SẮC TỐ', phu: 'ở đáy biểu bì', t: W(4, 'tế bào')},
          {ico: 'giot', tieuDe: 'MELANIN', phu: 'sắc tố nâu', t: W(4, 'melanin'), mau: '#e0a060'},
          {ico: 'khien', tieuDe: 'HẤP THỤ BỚT', phu: 'tia cực tím', t: W(4, 'giúp')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s5: rám nắng ---------- */
const Canh5 = ({t}: {t: number}) => {
  const the = W(5, 'rám', 1) - 0.15;
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CA
        t={t}
        src={anh('05-da-ram-nang.png')}
        coords="anh"
        start={C(5)}
        end={CE(5)}
        from={{scale: 1.05, at: {x: 0.45, y: 0.5}}}
        to={{scale: 1.22, at: {x: 0.5, y: 0.6}}}
        glow={{x: 0.55, y: 0.75, radius: 0.16, color: NAU, from: W(5, 'sẫm'), end: the - 0.1, pulse: true}}
        callouts={[
          {text: 'Da sẫm lại', at: {x: 0.55, y: 0.75}, box: {x: 0.4, y: 0.62}, t: W(5, 'sẫm'), end: the - 0.1},
          {text: 'Vùng được che', at: {x: 0.42, y: 0.56}, box: {x: 0.5, y: 0.26}, t: W(5, 'rám'), end: the - 0.1},
        ]}
      >
        <LuoiChip
          t={t}
          cot={2}
          vung={{x: 40, y: 900, w: 880, h: 170}}
          kieu="ngang"
          muc={[
            {ico: 'tebao', tieuDe: 'TĂNG CA', phu: 'tế bào sắc tố', t: W(5, 'tăng')},
            {ico: 'matTroi', tieuDe: 'DA SẪM LẠI', phu: 'gọi là rám nắng', t: W(5, 'sẫm'), mau: '#e0a060'},
          ]}
          hetLuc={the}
        />
        <TheChu t={t} tu={the} den={E(5) + 0.15} text="RÁM NẮNG = TỔN THƯƠNG" />
        <Nguon t={t} tu={W(5, 'theo')} den={E(5)} text="CDC (Hoa Kỳ)" />
      </CA>
    </Cat>
  );
};

/* ---------- s6: DNA tổn thương (đoạn nghiêm: không huy hiệu/SFX mới quanh "ung thư da" ở 43,0 giây) ---------- */
const Canh6 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(6)} den={CE(6)}>
    <CA
      t={t}
      src={anh('06-dna-ton-thuong.png')} sangDeu={0.9}
      coords="anh"
      start={C(6)}
      end={CE(6)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.3, at: {x: 0.58, y: 0.5}}}
      glow={{x: 0.6, y: 0.47, radius: 0.2, color: DO, from: W(6, 'hỏng'), pulse: true}}
      flows={[{from: {x: 0.62, y: 0.12}, to: {x: 0.6, y: 0.43}, t: W(6, 'tia'), cong: 0.12, color: TIA}]}
      callouts={[{text: 'DNA bị tổn thương', at: {x: 0.6, y: 0.47}, box: {x: 0.4, y: 0.3}, t: W(6, 'DNA') - 0.1}]}
    >
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 330, w: 880, h: 150}}
        kieu="ngang"
        muc={[
          {ico: 'dongHo', tieuDe: 'CỘNG DỒN', phu: 'theo năm tháng', t: W(6, 'Tổn')},
          {ico: 'dna', tieuDe: 'TIA CỰC TÍM', phu: 'làm hỏng DNA', t: W(6, 'tia'), mau: '#d9a0ff'},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s7: bảo vệ mỗi ngày ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CA
      t={t}
      src={anh('07-che-chan-nang.png')}
      coords="anh"
      start={C(7)}
      end={CE(7)}
      from={{scale: 1.09, y: 0.04}}
      to={{scale: 1.18, at: {x: 0.55, y: 0.5}}}
      callouts={[
        {text: 'Mũ rộng vành', at: {x: 0.3, y: 0.32}, box: {x: 0.58, y: 0.27}, t: W(7, 'mũ')},
        {text: 'Kính chống UV', at: {x: 0.79, y: 0.38}, box: {x: 0.64, y: 0.36}, t: W(7, 'kính') - 0.1},
        {text: 'Áo dài tay', at: {x: 0.62, y: 0.66}, box: {x: 0.3, y: 0.42}, t: W(7, 'áo')},
      ]}
    >
      <Huy t={t} tu={S(7)} den={W(7, 'Tránh') - 0.15} text="TIN TỐT" ico="tick" top={SAFE.labelTop + 30} />
      <Huy t={t} tu={W(7, 'Tránh') - 0.1} den={W(7, 'che') - 0.2} text="TRÁNH NẮNG GẮT 10H–16H" ico="dongHo" mau={MAU.vang} />
      <Huy t={t} tu={W(7, 'che') - 0.1} text="CHE CHẮN" ico="khien" />
      <LuoiChip t={t} cot={1} vung={{x: 40, y: 960, w: 520, h: 120}} kieu="ngang" co={34} muc={[{ico: 'bongRam', tieuDe: 'BÓNG RÂM', t: W(7, 'bóng')}]} />
    </CA>
  </Cat>
);

/* ---------- s8: kem chống nắng ---------- */
const Canh8 = ({t}: {t: number}) => {
  const so = W(8, '97%');
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CA
        t={t}
        src={anh('09-lop-kem-tren-da.png')} sangDeu={1.85}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        nenMep={NEN_DAY} from={{scale: 1.0, y: LEN}}
        to={{scale: 1.12, y: LEN - 0.02}}
        glow={{x: 0.5, y: 0.47, radius: 0.3, color: TIM, from: so, pulse: true}}
        flows={[{from: {x: 0.3, y: 0.16}, to: {x: 0.42, y: 0.44}, t: so, end: W(8, 'phổ', 1) - 0.1, color: TIA, cong: 0.12}]}
        callouts={[{text: 'Lớp kem mỏng', at: {x: 0.5, y: 0.47}, box: {x: 0.3, y: 0.26}, t: W(8, 'lớp'), end: W(8, 'phổ') - 0.1}]}
      >
        <Huy t={t} tu={S(8)} den={W(8, 'Hội') - 0.1} text="KEM = LỚP BẢO VỆ THÊM" ico="tuyp" top={SAFE.labelTop + 30} />
        <LuoiChip
          t={t}
          cot={3}
          vung={{x: 40, y: 300, w: 880, h: 150}}
          co={34}
          muc={[
            {ico: 'tiaUV', tieuDe: 'PHỔ RỘNG', t: W(8, 'phổ')},
            {ico: 'matTroi', tieuDe: 'SPF 30+', t: W(8, 'SPF')},
            {ico: 'khien', tieuDe: 'CẢ UVA LẪN UVB', t: W(8, 'phổ', 1), mau: '#d9a0ff'},
          ]}
        />
        <Hien t={t} tu={so} den={W(8, 'phổ', 1) - 0.1} style={{position: 'absolute', left: 120, width: 700, top: 700}}>
          <The sang style={{padding: '24px 40px', textAlign: 'center', background: 'rgba(30,6,14,0.94)'}}>
            <div style={{fontWeight: 900, fontSize: 190, lineHeight: 1, color: MAU.ham}}>97%</div>
            <div style={{fontWeight: 800, fontSize: 46, lineHeight: 1.2, marginTop: 6}}>tia UVB được lọc bởi SPF 30</div>
          </The>
        </Hien>
        <Nguon t={t} tu={so} den={W(8, 'phổ', 1) - 0.1} text="Hội Da liễu Hoa Kỳ (AAD)" />
        <GhiChu t={t} tu={W(8, 'SPF') + 0.3} den={E(8) + 0.15} top={540} text="CDC, FDA: tối thiểu SPF 15" />
      </CA>
    </Cat>
  );
};

/* ---------- s9: bôi cho đủ ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CA
      t={t}
      src={anh('08-boi-kem-chong-nang.png')}
      coords="anh"
      start={C(9)}
      end={CE(9)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.22, at: {x: 0.5, y: 0.55}}}
      callouts={[{text: 'Kem trắng', at: {x: 0.45, y: 0.52}, box: {x: 0.3, y: 0.7}, t: W(9, 'Bôi'), end: W(9, 'người') + 0.5}]}
    >
      <Huy t={t} tu={S(9)} text="BÔI CHO ĐỦ" ico="tuyp" />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 380, w: 880, h: 600}}
        kieu="ngang"
        co={50}
        muc={[
          {ico: 'ly30', tieuDe: '30 ML', phu: 'khoảng một ly nhỏ, cho người lớn', t: W(9, '30') - 0.2},
          {ico: 'dongHo', tieuDe: '15 PHÚT', phu: 'bôi trước khi ra nắng', t: W(9, '15') - 0.2},
          {ico: 'lich', tieuDe: 'MỖI 2 GIỜ', phu: 'hoặc sau khi bơi, đổ mồ hôi', t: W(9, 'hai') - 0.2},
        ]}
      />
      <GhiChu t={t} tu={W(9, 'hai')} den={E(9) + 0.15} top={1015} text="Loại chống nước: 40 hoặc 80 phút, xem nhãn" />
    </CA>
  </Cat>
);

/* ---------- s10: đi khám khi nào ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CA
      t={t}
      src={anh('11-soi-nuot-ruoi-da.png')} sangDeu={1.75}
      coords="anh"
      start={C(10)}
      end={CE(10)}
      from={{scale: 1.0, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.18, at: {x: 0.5, y: 0.45}}}
      glow={{x: 0.5, y: 0.5, radius: 0.14, color: DO, from: W(10, 'Mảng') + 0.1, end: W(10, 'hãy')}}
      callouts={[{text: 'Nốt ruồi', at: {x: 0.5, y: 0.5}, box: {x: 0.27, y: 0.55}, t: W(10, 'Mảng') + 0.1, end: W(10, 'hãy')}]}
    >
      <Cat t={t} tu={S(10)} den={W(10, 'Mảng') - 0.2}>
        <LuoiChip t={t} cot={1} vung={{x: 40, y: 300, w: 880, h: 130}} kieu="ngang" co={38} muc={[{ico: 'matTroi', tieuDe: 'KHÔNG DÙNG GIƯỜNG TẮM NẮNG', t: S(10), gach: true, mau: MAU.do}]} />
      </Cat>
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 450, w: 880, h: 380}}
        kieu="ngang"
        co={40}
        muc={[
          {ico: 'kinhLup', tieuDe: 'Lớn dần, đổi màu', t: W(10, 'Mảng')},
          {ico: 'canhBao', tieuDe: 'Ngứa, chảy máu', t: W(10, 'ngứa')},
          {ico: 'lich', tieuDe: 'Đóng vảy quá 4 tuần', t: W(10, 'đóng')},
        ]}
      />
      <Huy t={t} tu={W(10, 'hãy') - 0.1} text="ĐI KHÁM DA LIỄU" ico="bacSi" />
    </CA>
  </Cat>
);

/* ---------- s11: kết ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CA t={t} src={anh('10-duong-co-bong-ram.png')} coords="anh" start={C(11)} end={CE(11)} hetCanh={E(11) + 0.2} from={{scale: 1.0, at: {x: 0.5, y: 0.5}}} to={{scale: 1.15, at: {x: 0.5, y: 0.45}}}>
      <Huy t={t} tu={W(11, 'lá') - 0.2} den={E(11) + 0.2} text="DA LÀ LÁ CHẮN ĐẦU TIÊN" ico="khien" />
      <LuoiChip t={t} cot={1} vung={{x: 140, y: 700, w: 640, h: 120}} kieu="ngang" co={38} muc={[{ico: 'chiaSe', tieuDe: 'FOLLOW ĐỂ HIỂU THÊM', t: W(11, 'Follow') - 0.1}]} hetLuc={E(11) + 0.2} />
    </CA>
  </Cat>
);

export const CacCanh = ({t}: {t: number}) => (
  <>
    <Canh1 t={t} />
    <Canh2 t={t} />
    <Canh3 t={t} />
    <Canh4 t={t} />
    <Canh5 t={t} />
    <Canh6 t={t} />
    <Canh7 t={t} />
    <Canh8 t={t} />
    <Canh9 t={t} />
    <Canh10 t={t} />
    <Canh11 t={t} />
  </>
);
