/* Các cảnh của V063 "Gout" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới).
   Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536; hộp nhãn `box` là phân số khung.
   Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150).
   s6 (nhiễm trùng khớp, đi khám) giọng nghiêm, không hiệu ứng vui (xem am-thanh.tsx). */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Cat, MAU, Nguon, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {anh, C, CE, E, S, W} from './moc';
import {Chip, ChuoiChip, TheNgang} from './chung';

const AM = 'rgba(255,170,60,0.7)';
const DO = 'rgba(255,70,50,0.65)';
const VANG = '#FFB347';

/** Parallax mạnh hơn mặc định (0,055) cho cảnh có bố cục tĩnh */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc parallax={false} {...p} />;

/** Danh sách xếp dọc: thẻ mới sáng đúng chữ, thẻ cũ mờ đi; đặt trong y 330–1130 */
type Dong = {bt: string; text: string; tu: number; mau?: string};
const DanhSach = ({t, dong, den, x = 60, w = 700, y0 = 330, buoc = 134, cao = 120}: {t: number; dong: Dong[]; den: number; x?: number; w?: number; y0?: number; buoc?: number; cao?: number}) => (
  <>
    {dong.map((d, i) => {
      const sang = t >= d.tu && (i === dong.length - 1 || t < dong[i + 1].tu);
      return <TheNgang key={i} t={t} tu={d.tu - 0.05} den={den} x={x} w={w} y={y0 + i * buoc} cao={cao} co={44} bieuTuong={d.bt} text={d.text} sang={sang} mau={d.mau ?? MAU.ham} />;
    })}
  </>
);

/* ---------- s1: hook, ngón chân cái sưng đỏ, có thể là gout ---------- */
const Canh1 = ({t}: {t: number}) => {
  const sau = 2.0; // sau câu mở đầu (MoDauManh tắt lúc 1,9 s)
  const khong = W(1, 'Không');
  const gout = W(1, 'gout');
  const cung = W(1, 'Cùng');
  return (
    <Cat t={t} tu={C(1)} den={CE(1)}>
      <CanhAnh
        t={t}
        src={anh('s1-ngon-chan-cai.png')}
        coords="anh"
        start={0}
        end={CE(1)}
        moDau
        from={{scale: 1.05, at: {x: 0.55, y: 0.42}}}
        to={{scale: 1.4, at: {x: 0.68, y: 0.5}}}
        glow={{x: 0.68, y: 0.46, radius: 0.26, color: DO, from: W(1, 'sưng')}}
        callouts={[{text: 'Ngón chân cái', at: {x: 0.68, y: 0.45}, box: {x: 0.3, y: 0.3}, t: W(1, 'ngón'), end: khong - 0.15}]}
      >
        <MoDauManh t={t} text="Vì sao ngón chân sưng đỏ?" />
        <ChuoiChip
          t={t}
          y={820}
          den={gout - 0.1}
          mui={false}
          co={44}
          muc={[
            {text: 'Sưng', tu: W(1, 'sưng')},
            {text: 'Đỏ', tu: W(1, 'đỏ'), mau: MAU.do},
            {text: 'Nóng', tu: W(1, 'nóng'), mau: MAU.do},
            {text: 'Đau', tu: W(1, 'đau'), mau: MAU.do},
          ]}
        />
        <TheNgang t={t} tu={khong} den={gout - 0.1} y={960} bieuTuong="dauHoi" text="KHÔNG PHẢI VA ĐẬP" mau={MAU.vang} />
        <TheChu t={t} tu={gout - 0.05} den={gout + 1.45} text="GOUT" />
        <TheNgang t={t} tu={cung} den={E(1) + 0.2} y={960} bieuTuong="xuong" text="CÙNG XEM TRONG KHỚP" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2: axit uric kết tinh thành tinh thể urat quanh khớp ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'lắng') - 0.35;
  const nho = W(2, 'urat') - 0.5;
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s2-tinh-the-urat.png')}
          coords="anh"
          start={C(2)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
          to={{scale: 1.4, at: {x: 0.32, y: 0.42}}}
          glow={{x: 0.32, y: 0.42, radius: 0.3, color: 'rgba(200,170,255,0.55)', from: W(2, 'kết')}}
          callouts={[{text: 'Tinh thể urat', at: {x: 0.3, y: 0.36}, box: {x: 0.62, y: 0.2}, t: W(2, 'urat') - 0.3, end: cat - 0.1}]}
        >
          <Chip t={t} tu={S(2) - 0.05} den={W(2, 'Khi') - 0.1} text="TRONG MÁU CÓ AXIT URIC" />
          <TheNgang t={t} tu={W(2, 'Khi')} den={nho - 0.1} y={960} bieuTuong="tinhThe" text="QUÁ NHIỀU: KẾT TINH" phu="Thành tinh thể urat" mau={MAU.vang} />
          <TheNgang t={t} tu={nho} den={cat} y={960} bieuTuong="mui" text="NHỎ NHƯ MŨI KIM" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('s2-khop-ngon-chan-cai.png')}
          coords="anh"
          start={cat}
          end={CE(2)}
          hetCanh={CE(2) + 1}
          from={{scale: 1.1, at: {x: 0.35, y: 0.42}}}
          to={{scale: 1.45, at: {x: 0.5, y: 0.44}}}
          glow={{x: 0.5, y: 0.44, radius: 0.22, color: AM, from: cat}}
        >
          <TheNgang t={t} tu={cat} den={CE(2) + 1} y={960} bieuTuong="xuong" text="LẮNG QUANH KHỚP" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s3: hệ miễn dịch tấn công, viêm khớp; hay gặp ở ngón chân cái ---------- */
const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'hay') + 0.35;
  const viem = W(3, 'viêm');
  const thuong = W(3, 'thường');
  return (
    <>
      <Cat t={t} tu={C(3)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s3-khop-viem.png')}
          coords="anh"
          start={C(3)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.46}}}
          to={{scale: 1.45, at: {x: 0.5, y: 0.47}}}
          glow={{x: 0.5, y: 0.5, radius: 0.34, color: DO, from: W(3, 'Kết'), pulse: true}}
          callouts={[{text: 'Khớp bị viêm', at: {x: 0.5, y: 0.5}, box: {x: 0.5, y: 0.27}, t: viem, end: thuong - 0.1}]}
        >
          <TheNgang t={t} tu={W(3, 'Hệ')} den={W(3, 'Kết') - 0.1} y={960} bieuTuong="khienBaoVe" text="HỆ MIỄN DỊCH TẤN CÔNG" phu="Xem tinh thể là kẻ lạ" mau={MAU.xanh} />
          <TheChu t={t} tu={viem - 0.05} den={viem + 1.4} text="VIÊM" />
          <ChuoiChip
            t={t}
            y={820}
            den={cat}
            mui={false}
            co={44}
          co={44}
            muc={[
              {text: 'Nóng', tu: W(3, 'nóng'), mau: MAU.do},
              {text: 'Đỏ', tu: W(3, 'đỏ'), mau: MAU.do},
              {text: 'Sưng', tu: W(3, 'sưng'), mau: MAU.do},
              {text: 'Đau', tu: W(3, 'đau'), mau: MAU.do},
            ]}
          />
          <TheNgang t={t} tu={thuong} den={cat} y={960} bieuTuong="tiaChop" text="BÙNG LÊN ĐỘT NGỘT" mau={MAU.vang} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(3)}>
        <CanhAnh
          t={t}
          src={anh('s1-ngon-chan-cai.png')}
          coords="anh"
          start={cat}
          end={CE(3)}
          from={{scale: 1.4, at: {x: 0.68, y: 0.5}}}
          to={{scale: 1.1, at: {x: 0.6, y: 0.45}}}
          glow={{x: 0.68, y: 0.46, radius: 0.26, color: DO, from: cat, pulse: true}}
          callouts={[{text: 'Ngón chân cái', at: {x: 0.68, y: 0.45}, box: {x: 0.3, y: 0.3}, t: W(3, 'ngón') - 1.05, end: E(3) + 0.1}]}
        >
          <TheNgang t={t} tu={W(3, 'hay')} den={E(3) + 0.2} y={960} bieuTuong="canhBao" text="HAY GẶP NHẤT: NGÓN CHÂN CÁI" mau={MAU.vang} co={44} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s4: ăn nhậu, bia rượu, nội tạng, hải sản, nước ngọt, thiếu nước ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cutA = W(4, 'bia') - 0.25;
  const cutB = W(4, 'nước') + 0.5;
  const thieu = W(4, 'Thiếu');
  return (
    <>
      <Cat t={t} tu={C(4)} den={cutA}>
        <CanhAnh
          t={t}
          src={anh('s1-ban-tiec-tet.png')}
          coords="anh"
          start={C(4)}
          end={cutA}
          from={{scale: 1.05, at: {x: 0.4, y: 0.3}}}
          to={{scale: 1.4, at: {x: 0.5, y: 0.25}}}
          glow={{x: 0.5, y: 0.3, radius: 0.3, color: AM, from: C(4)}}
        >
          <TheNgang t={t} tu={S(4) + 0.1} den={cutA} y={960} bieuTuong="lich" text="SAU NHỮNG DỊP ĂN NHẬU" phu="Cơn đau hay bùng lên" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cutA} den={cutB}>
        <CanhAnh
          t={t}
          src={anh('s4-bia-hai-san.png')}
          coords="anh"
          start={cutA}
          end={cutB}
          from={{scale: 1.05, at: {x: 0.35, y: 0.3}}}
          to={{scale: 1.35, at: {x: 0.6, y: 0.5}}}
          glow={{x: 0.4, y: 0.3, radius: 0.28, color: AM, from: W(4, 'bia')}}
        >
          <ChuoiChip
            t={t}
            y={960}
            den={cutB}
            mui={false}
            co={44}
          co={44}
            muc={[
              {text: 'Bia rượu', tu: W(4, 'bia')},
              {text: 'Nội tạng', tu: W(4, 'nội')},
              {text: 'Hải sản', tu: W(4, 'hải') - 0.2},
            ]}
          />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cutB} den={CE(4)}>
        <CanhAnh
          t={t}
          src={anh('s4-nuoc-ngot.png')}
          coords="anh"
          start={cutB}
          end={CE(4)}
          from={{scale: 1.05, at: {x: 0.4, y: 0.25}}}
          to={{scale: 1.4, at: {x: 0.45, y: 0.3}}}
          glow={{x: 0.28, y: 0.22, radius: 0.24, color: AM, from: cutB}}
          callouts={[{text: 'Nước ngọt có đường', at: {x: 0.3, y: 0.22}, box: {x: 0.65, y: 0.15}, t: W(4, 'nước'), end: thieu - 0.1}]}
        >
          <TheNgang t={t} tu={W(4, 'nước')} den={thieu - 0.1} y={960} bieuTuong="ly" text="NƯỚC NGỌT CÓ ĐƯỜNG" phu="Fructose" mau={MAU.vang} />
          <TheNgang t={t} tu={thieu} den={E(4) + 0.2} y={960} bieuTuong="giot" text="THIẾU NƯỚC, ĐANG ỐM" phu="Cũng có thể kích hoạt" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s5: không chỉ do ăn uống: gia đình, nam, thừa cân, bệnh thận, thuốc lợi tiểu ---------- */
const Canh5 = ({t}: {t: number}) => {
  const dong: Dong[] = [
    {bt: 'nguoi', text: 'TÍNH GIA ĐÌNH', tu: W(5, 'gia')},
    {bt: 'nguoi', text: 'NAM GIỚI', tu: W(5, 'nam')},
    {bt: 'canNang', text: 'THỪA CÂN', tu: W(5, 'thừa')},
    {bt: 'than', text: 'BỆNH THẬN', tu: W(5, 'bệnh', 1)},
    {bt: 'thuoc', text: 'THUỐC LỢI TIỂU', tu: W(5, 'dùng')},
  ];
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CanhAnh
        t={t}
        src={anh('s5-than.png')}
        coords="anh"
        start={C(5)}
        end={CE(5)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.4, at: {x: 0.6, y: 0.3}}}
        glow={{x: 0.7, y: 0.25, radius: 0.26, color: AM, from: W(5, 'bệnh', 1)}}
        callouts={[{text: 'Thận', at: {x: 0.76, y: 0.25}, box: {x: 0.84, y: 0.45}, t: W(5, 'bệnh', 1), end: W(5, 'thuốc', 1) - 0.1}]}
      >
        <Chip t={t} tu={S(5) - 0.05} den={W(5, 'Bệnh') - 0.1} text="KHÔNG CHỈ DO ĂN UỐNG" />
        <DanhSach t={t} dong={dong} den={E(5) + 0.2} x={40} w={560} y0={400} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s6: nhiễm trùng khớp, đau tăng nhanh hoặc sốt: đi khám ---------- */
const Canh6 = ({t}: {t: number}) => {
  const nen = W(6, 'nên');
  const dau = W(6, 'Đau');
  const lan = W(6, 'Lần');
  const dong: Dong[] = [
    {bt: 'canhBao', text: 'ĐAU TĂNG NHANH', tu: dau, mau: MAU.do},
    {bt: 'nhietKe', text: 'KÈM SỐT CAO', tu: W(6, 'kèm'), mau: MAU.do},
  ];
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <CanhAnh
        t={t}
        src={anh('s6-kham-chan.png')}
        coords="anh"
        start={C(6)}
        end={CE(6)}
        from={{scale: 1.05, at: {x: 0.6, y: 0.3}}}
        to={{scale: 1.35, at: {x: 0.55, y: 0.32}}}
        glow={{x: 0.5, y: 0.3, radius: 0.24, color: DO, from: W(6, 'sưng')}}
        callouts={[{text: 'Khớp sưng đỏ nóng', at: {x: 0.5, y: 0.32}, box: {x: 0.3, y: 0.45}, t: W(6, 'sưng'), end: W(6, 'sưng') + 1.6}]}
      >
        <TheNgang t={t} tu={W(6, 'còn') - 0.3} den={nen - 0.32} y={960} bieuTuong="nhiemTrung" text="CÓ THỂ LÀ NHIỄM TRÙNG KHỚP" mau={MAU.vang} co={44} />
        <TheNgang t={t} tu={nen - 0.3} den={dau + 0.2} y={960} bieuTuong="dauHoi" text="ĐỪNG TỰ ĐOÁN" />
        <DanhSach t={t} dong={dong} den={lan - 0.1} y0={420} w={640} />
        <TheNgang t={t} tu={W(6, 'đi') - 0.2} den={E(6) + 0.2} y={960} bieuTuong="bacSi" text="ĐI KHÁM SỚM" mau={MAU.xanh} />
        <TheNgang t={t} tu={lan} den={E(6) + 0.2} y={800} bieuTuong="bacSi" text="LẦN ĐẦU BỊ CŨNG NÊN ĐI KHÁM" mau={MAU.xanh} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s7: gout kiểm soát được; thuốc do bác sĩ quyết ---------- */
const Canh7 = ({t}: {t: number}) => {
  const con = W(7, 'Cơn');
  const de = W(7, 'Để');
  const thuoc = W(7, 'Thuốc', 2);
  const dung = W(7, 'đừng');
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh
        t={t}
        src={anh('s7-thuoc.png')}
        coords="anh"
        start={C(7)}
        end={CE(7)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
        to={{scale: 1.3, at: {x: 0.45, y: 0.45}}}
        glow={{x: 0.67, y: 0.4, radius: 0.3, color: AM, from: S(7)}}
      >
        <TheChu t={t} tu={S(7) + 0.1} den={con - 0.15} text="KIỂM SOÁT ĐƯỢC" />
        <TheNgang t={t} tu={con} den={de - 0.1} y={960} bieuTuong="thuoc" text="CƠN CẤP: THUỐC CHỐNG VIÊM" co={44} />
        <TheNgang t={t} tu={de} den={thuoc - 0.1} y={960} bieuTuong="giot" text="NGỪA TÁI PHÁT: HẠ AXIT URIC" phu="Dùng đều, kể cả khi hết đau" mau={MAU.xanh} co={44} />
        <TheNgang t={t} tu={thuoc} den={E(7) + 0.2} y={810} bieuTuong="bacSi" text="BÁC SĨ QUYẾT ĐỊNH" phu="Thuốc nào, liều nào" mau={MAU.xanh} />
        <TheNgang t={t} tu={W(7, 'quyết') - 0.3} den={E(7) + 0.2} y={960} bieuTuong="canhBao" text="ĐỪNG TỰ DÙNG THUỐC" mau={MAU.do} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: mỗi ngày: uống đủ nước, bớt bia rượu và đồ ngọt, giữ cân; không nhịn ăn đột ngột ---------- */
const Canh8 = ({t}: {t: number}) => {
  const dung = W(8, 'Đừng');
  const denList = dung + 0.48; // dòng cuối "giữ cân nặng" phải hiện đủ lâu
  const dong: Dong[] = [
    {bt: 'giot', text: 'UỐNG ĐỦ NƯỚC', tu: W(8, 'uống')},
    {bt: 'ly', text: 'BỚT BIA RƯỢU, ĐỒ NGỌT', tu: W(8, 'bớt')},
    {bt: 'tick', text: 'CÓ NGÀY KHÔNG RƯỢU', tu: W(8, 'có')},
    {bt: 'canNang', text: 'GIỮ CÂN NẶNG', tu: W(8, 'giữ')},
  ];
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh
        t={t}
        src={anh('s8-nuoc-uong.png')}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        from={{scale: 1.05, at: {x: 0.3, y: 0.38}}}
        to={{scale: 1.4, at: {x: 0.68, y: 0.4}}}
        glow={{x: 0.31, y: 0.32, radius: 0.24, color: 'rgba(255,230,160,0.5)', from: S(8)}}
      >
        <Chip t={t} tu={S(8) - 0.05} den={denList} text="MỖI NGÀY" />
        <DanhSach t={t} dong={dong} den={denList} y0={400} buoc={118} cao={104} w={760} x={60} />
        <TheNgang t={t} tu={W(8, 'bớt')} den={dung - 0.1} y={885} bieuTuong="ly" text="NAM ≤ 2, NỮ ≤ 1 ĐƠN VỊ CỒN/NGÀY" phu="Tối đa 5 ngày/tuần" mau={MAU.vang} co={40} cao={130} dem={18} />
        <Nguon t={t} tu={W(8, 'bớt')} den={dung - 0.1} text="Bộ Y tế (qua VnEconomy)" />
        <TheNgang t={t} tu={dung} den={E(8) + 0.2} y={960} bieuTuong="canhBao" text="ĐỪNG NHỊN ĂN ĐỘT NGỘT" phu="Để giảm cân nhanh" mau={MAU.do} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: kết ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CanhAnh
      t={t}
      src={anh('s2-tinh-the-urat.png')}
      coords="anh"
      start={C(9)}
      end={CE(9)}
      hetCanh={CE(9) + 1}
      from={{scale: 1.4, at: {x: 0.32, y: 0.42}}}
      to={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
      glow={{x: 0.4, y: 0.42, radius: 0.34, color: 'rgba(200,170,255,0.5)', from: C(9)}}
    >
      <Chip t={t} tu={S(9) - 0.05} den={E(9) + 0.2} text="GOUT" />
      <TheNgang t={t} tu={W(9, 'Tinh')} den={W(9, 'Follow') + 0.8} y={820} bieuTuong="tinhThe" text="TINH THỂ NHỎ XÍU" />
      <TheNgang t={t} tu={W(9, 'gây') - 0.15} den={W(9, 'Follow') + 0.8} y={960} bieuTuong="canhBao" text="GÂY ĐAU LỚN" mau={MAU.vang} />
    </CanhAnh>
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
  </>
);

void VANG;
void E;
