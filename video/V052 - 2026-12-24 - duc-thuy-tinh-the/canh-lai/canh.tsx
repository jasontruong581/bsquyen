/* Các cảnh của V052 "Đục thủy tinh thể" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một khối trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536
   (chủ thể các ảnh nằm nửa trên, nửa dưới là nền tối nên thẻ 2D đặt ở y 760–1100); hộp nhãn `box` là phân số khung.
   Thẻ và nhãn là `children` của CA nên tự tắt hẳn trước khi cảnh cắt.
   Vùng an toàn Reels: SAFE (src/common/layout.ts): hình quan trọng y 250–1150, phụ đề 1150–1300, lề phải 160. */
import {Cat, DanhSachTick, HangNguoi, Hien, MAU, Nguon, The, TheChu} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {CA, Huy, Ico, LuoiChip} from './chung';
import {anh, C, CE, E, S, W} from './moc';

const VANG = 'rgba(255,190,70,0.85)';
const SUA = 'rgba(255,255,255,0.6)';
const TIA = '#FFD27A';
/** Cảnh 1: thẻ chữ mở đầu chiếm tới ~1,9 s, nhãn và thẻ khác chờ tới sau đó */
const SAU_MO = 2.1;

/* ---------- s1: ống kính máy ảnh nửa mờ ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CA
      t={t}
      src={anh('01-ong-kinh-may-anh.png')}
      coords="anh"
      start={0}
      end={CE(1)}
      moDau
      from={{scale: 1.05, at: {x: 0.5, y: 0.36}}}
      to={{scale: 1.22, at: {x: 0.62, y: 0.34}}}
      glow={{x: 0.7, y: 0.32, radius: 0.18, color: SUA, from: Math.max(W(1, 'đục') - 0.1, SAU_MO), pulse: true}}
      callouts={[{text: 'Nửa đã mờ', at: {x: 0.7, y: 0.32}, box: {x: 0.3, y: 0.3}, t: Math.max(W(1, 'đục') - 0.1, SAU_MO)}]}
    >
      <MoDauManh t={t} text="Trong mắt bạn có một thấu kính" />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 770, w: 880, h: 150}}
        kieu="ngang"
        muc={[
          {ico: 'mat', tieuDe: 'TRONG MẮT BẠN', t: Math.max(W(1, 'mắt'), SAU_MO)},
          {ico: 'thauKinh', tieuDe: 'THẤU KÍNH TRONG SUỐT', t: Math.max(W(1, 'thấu'), SAU_MO + 0.35)},
          {ico: 'lich', tieuDe: 'TỪ KHOẢNG 40 TUỔI', t: Math.max(W(1, 'bốn'), SAU_MO + 0.7)},
          {ico: 'may', tieuDe: 'ĐỤC DẦN, LẶNG LẼ', t: Math.max(W(1, 'đục') - 0.1, SAU_MO + 1.05), mau: MAU.do},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s2: mặt cắt mắt, rồi thể thủy tinh hội tụ ánh sáng ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'Việc') - 0.1; // sang ảnh tia sáng hội tụ khi bắt đầu nói về việc của thể thủy tinh
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CA
          t={t}
          src={anh('02-mat-cat-doc.png')}
          coords="anh"
          start={C(2)}
          end={cat}
          from={{scale: 1.08, at: {x: 0.5, y: 0.32}}}
          to={{scale: 1.29, at: {x: 0.3, y: 0.36}}}
          glow={{x: 0.29, y: 0.37, radius: 0.14, color: VANG, from: W(2, 'thể thủy'), pulse: true}}
          callouts={[
            {text: 'Thể thủy tinh', at: {x: 0.29, y: 0.325}, box: {x: 0.6, y: 0.55}, t: W(2, 'thể thủy')},
            {text: 'Con ngươi', at: {x: 0.19, y: 0.35}, box: {x: 0.3, y: 0.26}, t: W(2, 'con ngươi') - 0.1},
          ]}
        >
          <LuoiChip t={t} cot={1} vung={{x: 40, y: 880, w: 640, h: 120}} kieu="ngang" muc={[{ico: 'mat', tieuDe: 'NGAY SAU CON NGƯƠI', t: W(2, 'nằm')}]} />
          <Huy t={t} tu={S(2)} den={W(2, 'nằm') - 0.1} text="THỂ THỦY TINH" ico="thauKinh" />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CA
          t={t}
          src={anh('03-the-thuy-tinh-trong.png')}
          coords="anh"
          start={cat}
          end={CE(2)}
          from={{scale: 1.0, at: {x: 0.5, y: 0.34}}}
          to={{scale: 1.16, at: {x: 0.6, y: 0.34}}}
          glow={{x: 0.87, y: 0.33, radius: 0.16, color: VANG, from: W(2, 'hội'), pulse: true}}
          flows={[{from: {x: 0.3, y: 0.3}, to: {x: 0.85, y: 0.33}, t: W(2, 'hội') - 0.2, color: TIA, cong: 0.12}]}
          callouts={[{text: 'Điểm hội tụ', at: {x: 0.87, y: 0.33}, box: {x: 0.55, y: 0.56}, t: W(2, 'hội') + 0.2}]}
        >
          <LuoiChip
            t={t}
            cot={2}
            vung={{x: 40, y: 880, w: 880, h: 130}}
            kieu="ngang"
            muc={[
              {ico: 'thauKinh', tieuDe: 'HỘI TỤ ÁNH SÁNG', t: W(2, 'hội') - 0.1},
              {ico: 'mat', tieuDe: 'NHÌN RÕ NÉT', t: W(2, 'nhìn')},
            ]}
          />
        </CA>
      </Cat>
    </>
  );
};

/* ---------- s3: protein vón cục ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CA
      t={t}
      src={anh('04-protein-von-cuc.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      from={{scale: 1.3, at: {x: 0.425, y: 0.36}}}
      to={{scale: 1.3, at: {x: 0.575, y: 0.38}}}
      glow={{x: 0.7, y: 0.36, radius: 0.14, color: 'rgba(255,120,60,0.6)', from: W(3, 'protein'), pulse: true}}
      callouts={[
        {text: 'Sợi protein còn trong', at: {x: 0.12, y: 0.34}, box: {x: 0.4, y: 0.55}, t: W(3, 'Theo') + 0.2, end: W(3, 'protein') - 0.1},
        {text: 'Protein vón cục', at: {x: 0.7, y: 0.36}, box: {x: 0.4, y: 0.58}, t: W(3, 'protein')},
      ]}
    >
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 820, w: 880, h: 130}}
        kieu="ngang"
        muc={[
          {ico: 'dongHo', tieuDe: 'THEO NĂM THÁNG', t: W(3, 'Theo')},
          {ico: 'canhBao', tieuDe: 'HỎNG VÀ VÓN CỤC', t: W(3, 'hỏng') - 0.1, mau: MAU.do},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s4: thể thủy tinh đục ---------- */
const Canh4 = ({t}: {t: number}) => {
  const the = W(4, 'Đó') - 0.05;
  return (
    <Cat t={t} tu={C(4)} den={CE(4)}>
      <CA
        t={t}
        src={anh('05-the-thuy-tinh-duc.png')} sangDeu={1.2}
        coords="anh"
        start={C(4)}
        end={CE(4)}
        from={{scale: 1.06, at: {x: 0.5, y: 0.34}}}
        to={{scale: 1.42, at: {x: 0.45, y: 0.34}}}
        glow={{x: 0.43, y: 0.33, radius: 0.22, color: SUA, from: W(4, 'vùng'), pulse: true}}
        callouts={[{text: 'Vùng mờ đục', at: {x: 0.43, y: 0.33}, box: {x: 0.55, y: 0.55}, t: W(4, 'vùng'), end: the - 0.1}]}
      >
        <Cat t={t} tu={S(4)} den={the}>
          <LuoiChip
            t={t}
            cot={2}
            vung={{x: 40, y: 850, w: 880, h: 130}}
            kieu="ngang"
            muc={[
              {ico: 'may', tieuDe: 'VÙNG MỜ ĐỤC', t: W(4, 'vùng')},
              {ico: 'dongHo', tieuDe: 'LỚN DẦN THEO THỜI GIAN', t: W(4, 'lớn')},
            ]}
          />
        </Cat>
        <TheChu t={t} tu={the} den={E(4) + 0.15} text="ĐỤC THỦY TINH THỂ" />
      </CA>
    </Cat>
  );
};

/* ---------- s5: nhìn qua kính mờ ---------- */
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CA
      t={t}
      src={anh('06-nhin-qua-kinh-mo.png')}
      coords="anh"
      start={C(5)}
      end={CE(5)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
      to={{scale: 1.25, at: {x: 0.62, y: 0.3}}}
      glow={{x: 0.73, y: 0.18, radius: 0.28, color: VANG, from: W(5, 'chói'), pulse: true}}
      callouts={[{text: 'Quầng sáng', at: {x: 0.73, y: 0.18}, box: {x: 0.35, y: 0.3}, t: W(5, 'quầng')}]}
    >
      <Huy t={t} tu={S(5)} den={W(5, 'hình') - 0.1} text="NHƯ NHÌN QUA KÍNH MỜ" ico="may" />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 700, w: 880, h: 380}}
        kieu="ngang"
        muc={[
          {ico: 'mat', tieuDe: 'HÌNH NHÒE ĐI', t: W(5, 'nhòe')},
          {ico: 'giot', tieuDe: 'MÀU NHẠT BỚT', t: W(5, 'màu')},
          {ico: 'bongDen', tieuDe: 'ĐÈN CHÓI HƠN', t: W(5, 'chói')},
          {ico: 'quangSang', tieuDe: 'QUẦNG SÁNG QUANH ĐÈN', t: W(5, 'quầng') - 0.1},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s6: lúc đầu chưa triệu chứng, tiến triển chậm (thanh trượt trong → đục) ---------- */
const Canh6 = ({t}: {t: number}) => {
  const tt = P(t, S(6) + 0.3, E(6) - S(6) - 0.5);
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <CA t={t} src={anh('05-the-thuy-tinh-duc.png')} coords="anh" start={C(6)} end={CE(6)} from={{scale: 1.1, at: {x: 0.48, y: 0.475}}} to={{scale: 1.3, at: {x: 0.5, y: 0.4}}} dim={0.35} blur={3} glow={{x: 0.45, y: 0.33, radius: 0.24, color: SUA, from: S(6) + 0.2, pulse: true}}>
        <Huy t={t} tu={S(6)} den={W(6, 'Bệnh') - 0.1} text="LÚC ĐẦU: CHƯA TRIỆU CHỨNG" ico="tick" />
        <Huy t={t} tu={W(6, 'Bệnh') - 0.05} text="TIẾN TRIỂN CHẬM" ico="dongHo" />
        <Hien t={t} tu={S(6) + 0.2} style={{position: 'absolute', left: 60, width: 780, top: 800}}>
          <The style={{padding: '28px 40px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 36, marginBottom: 16}}>
              <span>TRONG</span>
              <span>ĐỤC</span>
            </div>
            <div style={{position: 'relative', height: 36, borderRadius: 18, background: 'linear-gradient(90deg, #e8f4ff 0%, #d9c9b8 55%, #8c8378 100%)'}}>
              <div style={{position: 'absolute', top: -8, left: `calc(${tt * 100}% - 26px)`, width: 52, height: 52, borderRadius: '50%', background: MAU.ham, border: '5px solid #fff', boxShadow: '0 4px 14px rgba(0,0,0,0.5)'}} />
            </div>
            <Chu style={{marginTop: 18, fontWeight: 600, fontSize: 34, lineHeight: 1.25, color: 'rgba(255,255,255,0.88)', textAlign: 'center'}}>đục dần qua nhiều năm, dễ bị bỏ qua</Chu>
          </The>
        </Hien>
      </CA>
    </Cat>
  );
};

/* ---------- s7: nguyên nhân ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CA t={t} src={anh('07-nguoi-lon-tuoi-duoi-nang.png')} sangDeu={1.7} coords="anh" start={C(7)} end={CE(7)} from={{scale: 1.05, at: {x: 0.45, y: 0.35}}} to={{scale: 1.25, at: {x: 0.4, y: 0.36}}}>
      <Huy t={t} tu={S(7)} text="VÌ SAO BỊ ĐỤC?" ico="dauHoi" />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 740, w: 880, h: 340}}
        kieu="ngang"
        muc={[
          {ico: 'lich', tieuDe: 'TUỔI TÁC', phu: 'phổ biến nhất', t: W(7, 'tuổi')},
          {ico: 'giot', tieuDe: 'TIỂU ĐƯỜNG', t: W(7, 'tiểu')},
          {ico: 'thuocLa', tieuDe: 'HÚT THUỐC LÁ', t: W(7, 'hút')},
          {ico: 'matTroi', tieuDe: 'NẮNG NHIỀU NĂM', t: W(7, 'phơi')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s8: 80 tuổi ---------- */
const Canh8 = ({t}: {t: number}) => {
  const da = W(8, 'đa');
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CA t={t} src={anh('07-nguoi-lon-tuoi-duoi-nang.png')} sangDeu={1.9} coords="anh" start={C(8)} end={CE(8)} from={{scale: 1.2, at: {x: 0.45, y: 0.44}}} to={{scale: 1.3, at: {x: 0.42, y: 0.41}}} dim={0.5} blur={4}>
        <TheChu t={t} tu={S(8) + 0.1} den={E(8) + 0.15} text="80 TUỔI: ĐA SỐ ĐÃ BỊ HOẶC ĐÃ MỔ" />
        <HangNguoi t={t} tu={S(8) + 0.4} n={10} y={600} co={74} khoang={12} cx={480} trangThai={(i, tt) => (tt >= da && i < 8 ? 'sang' : 'thuong')} />
        <LuoiChip t={t} cot={1} vung={{x: 40, y: 790, w: 760, h: 120}} kieu="ngang" muc={[{ico: 'tick', tieuDe: 'ĐÃ BỊ HOẶC ĐÃ PHẪU THUẬT', t: W(8, 'hoặc')}]} />
        <Nguon t={t} tu={S(8) + 0.4} den={E(8)} text="NEI/NIH (Hoa Kỳ)" />
      </CA>
    </Cat>
  );
};

/* ---------- s9: phẫu thuật, thấu kính nhân tạo; không phải lúc nào cũng mổ ---------- */
const Canh9 = ({t}: {t: number}) => {
  const cat = W(9, 'Nhưng') - 0.15;
  return (
    <>
      <Cat t={t} tu={C(9)} den={cat}>
        <CA
          t={t}
          src={anh('08-the-thuy-tinh-nhan-tao.png')}
          coords="anh"
          start={C(9)}
          end={cat}
          from={{scale: 1.0, at: {x: 0.5, y: 0.38}}}
          to={{scale: 1.3, at: {x: 0.52, y: 0.41}}}
          glow={{x: 0.52, y: 0.32, radius: 0.14, color: VANG, from: W(9, 'thấu'), pulse: true}}
          callouts={[{text: 'Thấu kính nhân tạo', at: {x: 0.52, y: 0.32}, box: {x: 0.42, y: 0.38}, t: W(9, 'thấu')}]}
        >
          <Huy t={t} tu={W(9, 'phẫu') - 0.1} text="PHẪU THUẬT" ico="bacSi" />
          <LuoiChip t={t} cot={1} vung={{x: 40, y: 800, w: 880, h: 130}} kieu="ngang" muc={[{ico: 'khien', tieuDe: 'CÁCH DUY NHẤT LOẠI BỎ VÙNG ĐỤC', t: W(9, 'Cách')}]} />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(9)}>
        <CA t={t} src={anh('08-the-thuy-tinh-nhan-tao.png')} coords="anh" start={cat} end={CE(9)} from={{scale: 1.3, at: {x: 0.52, y: 0.41}}} to={{scale: 1.15, at: {x: 0.5, y: 0.455}}} dim={0.55} blur={5}>
          <Huy t={t} tu={cat} text="KHÔNG PHẢI LÚC NÀO CŨNG MỔ NGAY" ico="canhBao" mau={MAU.vang} />
          <LuoiChip
            t={t}
            cot={1}
            vung={{x: 40, y: 480, w: 880, h: 440}}
            kieu="ngang"
            co={40}
            muc={[
              {ico: 'kinhLup', tieuDe: 'ĐỤC NHẸ: THEO DÕI', t: W(9, 'không') - 0.1},
              {ico: 'bacSi', tieuDe: 'ẢNH HƯỞNG SINH HOẠT: BÀN VỚI BÁC SĨ NHÃN KHOA', t: W(9, 'bác') - 0.2},
            ]}
          />
        </CA>
      </Cat>
    </>
  );
};

/* ---------- s10: phòng ngừa, rồi khám mắt từ 60 tuổi ---------- */
const Canh10 = ({t}: {t: number}) => {
  const cat = W(10, 'Từ') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(10)} den={cat}>
        <CA
          t={t}
          src={anh('09-kinh-ram-non-rong-vanh.png')}
          coords="anh"
          start={C(10)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.36}}}
          to={{scale: 1.22, at: {x: 0.5, y: 0.34}}}
          callouts={[
            {text: 'Nón rộng vành', at: {x: 0.6, y: 0.22}, box: {x: 0.3, y: 0.4}, t: W(10, 'nón')},
            {text: 'Kính râm', at: {x: 0.3, y: 0.5}, box: {x: 0.66, y: 0.44}, t: W(10, 'kính') - 0.1},
          ]}
        >
          <Huy t={t} tu={S(10)} text="BẢO VỆ MẮT" ico="khien" />
          <LuoiChip
            t={t}
            cot={3}
            vung={{x: 40, y: 900, w: 880, h: 180}}
            co={34}
            muc={[
              {ico: 'mu', tieuDe: 'NÓN RỘNG VÀNH', t: W(10, 'đội')},
              {ico: 'kinh', tieuDe: 'KÍNH RÂM', t: W(10, 'đeo')},
              {ico: 'thuocLa', tieuDe: 'KHÔNG HÚT THUỐC', t: W(10, 'Nói'), gach: true, mau: MAU.do},
            ]}
          />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(10)}>
        <CA
          t={t}
          src={anh('10-kham-mat.png')}
          coords="anh"
          start={cat}
          end={CE(10)}
          from={{scale: 1.0, at: {x: 0.55, y: 0.32}}}
          to={{scale: 1.22, at: {x: 0.6, y: 0.3}}}
          glow={{x: 0.62, y: 0.3, radius: 0.14, color: VANG, from: W(10, 'khám'), pulse: true}}
          callouts={[{text: 'Đèn khe khám mắt', at: {x: 0.62, y: 0.3}, box: {x: 0.3, y: 0.36}, t: W(10, 'khám')}]}
        >
          <LuoiChip
            t={t}
            cot={3}
            vung={{x: 40, y: 900, w: 880, h: 180}}
            co={34}
            muc={[
              {ico: 'lich', tieuDe: 'TỪ 60 TUỔI', t: W(10, 'sáu')},
              {ico: 'mat', tieuDe: 'NHỎ GIÃN ĐỒNG TỬ', t: W(10, 'nhỏ')},
              {ico: 'dongHo', tieuDe: 'MỖI 1–2 NĂM', t: W(10, 'mỗi')},
            ]}
          />
        </CA>
      </Cat>
    </>
  );
};

/* ---------- s11: dấu hiệu thì đi khám ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CA t={t} src={anh('10-kham-mat.png')} coords="anh" start={C(11)} end={CE(11)} from={{scale: 1.22, at: {x: 0.6, y: 0.3}}} to={{scale: 1.0, at: {x: 0.55, y: 0.34}}} dim={0.3}>
      <DanhSachTick
        t={t}
        tieuDe="Nếu bạn thấy"
        x={40}
        y={420}
        w={880}
        co={40}
        dong={[
          {text: 'Nhìn mờ', t: W(11, 'Nhìn')},
          {text: 'Chói', t: W(11, 'chói')},
          {text: 'Quầng sáng quanh đèn', t: W(11, 'quầng')},
        ]}
      />
      <Huy t={t} tu={W(11, 'hãy') - 0.1} den={W(11, 'Vì') - 0.1} text="HÃY ĐI KHÁM MẮT" ico="bacSi" top={820} />
      <Huy t={t} tu={W(11, 'Vì') - 0.05} text="CÓ THỂ LÀ BỆNH MẮT KHÁC" ico="canhBao" mau={MAU.vang} top={820} />
    </CA>
  </Cat>
);

/* ---------- s12: ống kính lau được, thể thủy tinh thì không ---------- */
const Canh12 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(12)} den={CE(12)}>
    <CA t={t} src={anh('01-ong-kinh-may-anh.png')} sangDeu={1.7} coords="anh" start={C(12)} end={E(12)} hetCanh={E(12) + 0.5} from={{scale: 1.25, at: {x: 0.6, y: 0.34}}} to={{scale: 1.05, at: {x: 0.5, y: 0.36}}}>
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 620, w: 880, h: 340}}
        kieu="ngang"
        co={38}
        muc={[
          {ico: 'kinhLup', tieuDe: 'ỐNG KÍNH ĐỤC: LAU ĐƯỢC', t: W(12, 'Ống')},
          {ico: 'mat', tieuDe: 'THỂ THỦY TINH: KHÔNG', t: W(12, 'thể'), gach: true, mau: MAU.do},
          {ico: 'tick', tieuDe: 'ĐỪNG CHỜ MỜ HẲN MỚI ĐI KHÁM', t: W(12, 'Nên')},
        ]}
      />
      <Hien t={t} tu={W(12, 'Follow') - 0.1} style={{position: 'absolute', left: 140, top: 1000, width: 640, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, background: 'rgba(26,5,10,0.86)', border: `3px solid ${MAU.ham}`, borderRadius: 999, padding: '10px 36px 10px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#fff'}}>
          <Ico ten="chiaSe" size={52} color={MAU.ham} />
          FOLLOW ĐỂ HIỂU THÊM
        </div>
      </Hien>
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
    <Canh12 t={t} />
  </>
);
