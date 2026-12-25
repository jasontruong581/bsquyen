/* Các cảnh của V066 "Tầm soát ung thư cổ tử cung" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới).
   Toạ độ nhãn/glow (coords="anh") là phân số của file ảnh 1024x1536; hộp nhãn `box` là phân số khung.
   Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150).
   Chủ đề ung thư: giọng trấn an, không hiệu ứng vui quanh chữ "ung thư" (xem am-thanh.tsx). */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Cat, MAU, Nguon} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {anh, C, CE, E, S, W} from './moc';
import {Chip, TheNgang} from './chung';

const AM = 'rgba(255,170,60,0.7)';

/** Parallax mạnh hơn mặc định (0,055) cho cảnh có bố cục tĩnh */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc parallax={0.1} {...p} />;

/** Danh sách xếp dọc: thẻ mới sáng đúng chữ, thẻ cũ mờ đi; đặt trong y 300–1130 */
type Dong = {bt: string; text: string; tu: number; mau?: string};
const DanhSach = ({t, dong, den, x = 60, w = 700, y0 = 330, buoc = 134, cao = 120, co = 44}: {t: number; dong: Dong[]; den: number; x?: number; w?: number; y0?: number; buoc?: number; cao?: number; co?: number}) => (
  <>
    {dong.map((d, i) => {
      const sang = t >= d.tu && (i === dong.length - 1 || t < dong[i + 1].tu);
      return <TheNgang key={i} t={t} tu={d.tu - 0.05} den={den} x={x} w={w} y={y0 + i * buoc} cao={cao} co={co} bieuTuong={d.bt} text={d.text} sang={sang} mau={d.mau ?? MAU.ham} />;
    })}
  </>
);

/* ---------- s1: hook, phát hiện từ khi chưa thành ung thư ---------- */
const Canh1 = ({t}: {t: number}) => {
  const sau = 2.0; // sau câu mở đầu (MoDauManh tắt lúc 1,9 s)
  const tu = W(1, 'từ');
  const co = W(1, 'Có', 1);
  return (
    <Cat t={t} tu={C(1)} den={CE(1)}>
      <CanhAnh
        t={t}
        src={anh('s1-co-tu-cung.png')}
        coords="anh"
        start={0}
        end={CE(1)}
        moDau
        from={{scale: 1.7, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.1, at: {x: 0.5, y: 0.3}}}
        glow={{x: 0.5, y: 0.4, radius: 0.16, color: AM, from: 0, pulse: true}}
        callouts={[{text: 'Cổ tử cung', at: {x: 0.5, y: 0.4}, box: {x: 0.62, y: 0.42}, t: sau, end: co - 0.1}]}
      >
        <MoDauManh t={t} text="Phát hiện từ khi chưa thành ung thư?" />
        <TheNgang t={t} tu={tu} den={co - 0.1} y={960} bieuTuong="tiaXa" text="PHÁT HIỆN TỪ KHI CHƯA THÀNH UNG THƯ" mau={MAU.vang} co={44} />
        <TheNgang t={t} tu={co} den={E(1) + 0.2} y={960} bieuTuong="tick" text="CÓ, VÀ ĐƠN GIẢN HƠN BẠN NGHĨ" mau={MAU.xanh} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2: HPV nguy cơ cao, đa số tự được dọn sạch ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'Nhưng') - 0.25;
  const lay = W(2, 'lây');
  const duoc = W(2, 'được');
  const sau = W(2, 'sau');
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s2-virus-hpv.png')}
          coords="anh"
          start={C(2)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.55, y: 0.3}}}
          to={{scale: 1.4, at: {x: 0.65, y: 0.3}}}
          glow={{x: 0.67, y: 0.16, radius: 0.18, color: 'rgba(255,150,150,0.5)', from: W(2, 'HPV'), pulse: true}}
          callouts={[{text: 'Virus HPV', at: {x: 0.67, y: 0.16}, box: {x: 0.3, y: 0.45}, t: W(2, 'HPV'), end: lay - 0.1}]}
        >
          <Chip t={t} tu={W(2, 'HPV') - 0.05} den={cat} text="HPV" />
          <TheNgang t={t} tu={S(2) + 0.05} den={lay - 0.1} y={960} bieuTuong="virus" text="HẦU HẾT DO HPV NGUY CƠ CAO" mau={MAU.vang} />
          <TheNgang t={t} tu={lay} den={cat} y={960} bieuTuong="nguoi" text="LÂY QUA TIẾP XÚC DA KỀ DA" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('s2-te-bao-mien-dich.png')}
          coords="anh"
          start={cat}
          end={CE(2)}
          from={{scale: 1.05, at: {x: 0.5, y: 0.3}}}
          to={{scale: 1.4, at: {x: 0.35, y: 0.33}}}
          glow={{x: 0.28, y: 0.33, radius: 0.2, color: 'rgba(200,170,255,0.45)', from: duoc, pulse: true}}
          callouts={[{text: 'Tế bào miễn dịch', at: {x: 0.28, y: 0.33}, box: {x: 0.55, y: 0.45}, t: duoc, end: E(2) + 0.1}]}
        >
          <TheNgang t={t} tu={W(2, 'Nhưng')} den={duoc - 0.1} y={960} bieuTuong="virus" text="ĐA SỐ NHIỄM HPV" />
          <TheNgang t={t} tu={duoc} den={sau - 0.1} y={960} bieuTuong="khienBaoVe" text="CƠ THỂ TỰ DỌN SẠCH" mau={MAU.xanh} />
          <TheNgang t={t} tu={sau} den={E(2) + 0.2} y={960} bieuTuong="dongHoCat" text="SAU 1–2 NĂM" mau={MAU.xanh} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s3: virus ở lại lâu, tế bào biến đổi, 15–20 năm là cơ hội ---------- */
const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'Quá') - 0.25;
  const te = W(3, 'tế');
  const dan = W(3, 'dần');
  const ton = W(3, 'tổn');
  const muoi = W(3, '15');
  const va = W(3, 'và');
  return (
    <>
      <Cat t={t} tu={C(3)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s3-te-bao-bien-doi.png')}
          coords="anh"
          start={C(3)}
          end={cat}
          from={{scale: 1.3, at: {x: 0.3, y: 0.4}}}
          to={{scale: 1.3, at: {x: 0.72, y: 0.4}}}
          callouts={[
            {text: 'Tế bào cổ tử cung', at: {x: 0.2, y: 0.4}, box: {x: 0.3, y: 0.3}, t: te, end: dan - 0.05},
            {text: 'Dần biến đổi', at: {x: 0.8, y: 0.4}, box: {x: 0.45, y: 0.3}, t: dan, end: ton - 0.05},
          ]}
        >
          <TheNgang t={t} tu={S(3) + 0.05} den={te - 0.1} y={960} bieuTuong="virus" text="VIRUS Ở LẠI LÂU" mau={MAU.vang} />
          <TheNgang t={t} tu={ton} den={cat} y={960} bieuTuong="canhBao" text="TỔN THƯƠNG TIỀN UNG THƯ" mau={MAU.vang} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(3)}>
        <CanhAnh
          t={t}
          src={anh('s3-con-duong-dai.png')}
          coords="anh"
          start={cat}
          end={CE(3)}
          from={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
          to={{scale: 1.4, at: {x: 0.7, y: 0.3}}}
          glow={{x: 0.74, y: 0.27, radius: 0.25, color: AM, from: cat, pulse: true}}
        >
          <TheNgang t={t} tu={W(3, 'Quá')} den={muoi - 0.1} y={960} bieuTuong="dongHoCat" text="QUÁ TRÌNH THƯỜNG RẤT CHẬM" />
          <TheNgang t={t} tu={muoi} den={va - 0.1} y={960} bieuTuong="lich" text="15–20 NĂM" mau={MAU.xanh} />
          <TheNgang t={t} tu={va} den={E(3) + 0.2} y={960} bieuTuong="tick" text="CƠ HỘI ĐỂ TẦM SOÁT" mau={MAU.xanh} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s4: hai xét nghiệm, Pap và HPV ---------- */
const Canh4 = ({t}: {t: number}) => {
  const pap = W(4, 'Pap,');
  const tim = W(4, 'tìm');
  const cat = W(4, 'Xét', 1) - 0.25;
  const hpv = W(4, 'HPV');
  const timHpv = W(4, 'tìm', 1);
  const ca = W(4, 'Cả');
  return (
    <>
      <Cat t={t} tu={C(4)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s4-ban-chai-lay-mau.png')}
          coords="anh"
          start={C(4)}
          end={cat}
          from={{scale: 1.15, at: {x: 0.45, y: 0.48}}}
          to={{scale: 1.3, at: {x: 0.4, y: 0.5}}}
          callouts={[{text: 'Xét nghiệm Pap', at: {x: 0.14, y: 0.54}, box: {x: 0.4, y: 0.25}, t: pap, end: cat - 0.05}]}
        >
          <TheNgang t={t} tu={S(4) + 0.05} den={pap - 0.1} y={960} bieuTuong="toDanhSach" text="CÓ HAI XÉT NGHIỆM CHÍNH" />
          <TheNgang t={t} tu={pap} den={cat} y={960} bieuTuong="ongNghiem" text="PAP: TÌM TẾ BÀO BẤT THƯỜNG" mau={MAU.vang} co={44} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(4)}>
        <CanhAnh
          t={t}
          src={anh('s4-kinh-hien-vi.png')}
          coords="anh"
          start={cat}
          end={CE(4)}
          from={{scale: 1.05, at: {x: 0.4, y: 0.4}}}
          to={{scale: 1.45, at: {x: 0.42, y: 0.46}}}
          glow={{x: 0.43, y: 0.47, radius: 0.16, color: 'rgba(255,200,130,0.5)', from: cat, pulse: true}}
          callouts={[{text: 'Xét nghiệm HPV', at: {x: 0.43, y: 0.47}, box: {x: 0.55, y: 0.25}, t: hpv, end: ca - 0.1}]}
        >
          <TheNgang t={t} tu={timHpv} den={ca - 0.1} y={960} bieuTuong="virus" text="HPV: TÌM CHÍNH VIRUS NGUY CƠ CAO" mau={MAU.vang} co={44} />
          <TheNgang t={t} tu={ca} den={E(4) + 0.2} y={960} bieuTuong="bacSi" text="MỘT LẦN KHÁM PHỤ KHOA" mau={MAU.xanh} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s5: làm khi nào (WHO) ---------- */
const Canh5 = ({t}: {t: number}) => {
  const ba = W(5, '30');
  const hoac = W(5, 'hoặc');
  const neu = W(5, 'Nếu', 1);
  const bac = W(5, 'Bác');
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CanhAnh
        t={t}
        src={anh('s5-phong-kham.png')}
        coords="anh"
        start={C(5)}
        end={CE(5)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
        to={{scale: 1.3, at: {x: 0.42, y: 0.5}}}
        glow={{x: 0.92, y: 0.1, radius: 0.2, color: 'rgba(255,200,150,0.5)', from: S(5), pulse: true}}
      >
        <Chip t={t} tu={S(5) - 0.05} den={neu - 0.1} text="KHI NÀO TẦM SOÁT?" />
        <TheNgang t={t} tu={ba} den={hoac - 0.1} y={960} bieuTuong="lich" text="TỪ 30 TUỔI" mau={MAU.xanh} />
        <TheNgang t={t} tu={hoac} den={neu - 0.1} y={960} bieuTuong="virus" text="25 TUỔI NẾU CÓ HIV" mau={MAU.vang} />
        <Nguon t={t} tu={W(5, 'WHO')} den={neu - 0.1} text="WHO" />
        <TheNgang t={t} tu={neu} den={bac - 0.1} y={960} bieuTuong="dongHoCat" text="KẾT QUẢ BÌNH THƯỜNG: VÀI NĂM LÀM LẠI" co={44} />
        <TheNgang t={t} tu={bac} den={E(5) + 0.2} y={960} bieuTuong="bacSi" text="BÁC SĨ TƯ VẤN LỊCH RIÊNG" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s6: vắc xin HPV vẫn cần tầm soát ---------- */
const Canh6 = ({t}: {t: number}) => {
  const nhung = W(6, 'Nhưng');
  const nguoi = W(6, 'người');
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <CanhAnh
        t={t}
        src={anh('s6-vacxin.png')}
        coords="anh"
        start={C(6)}
        end={CE(6)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.38}}}
        to={{scale: 1.35, at: {x: 0.5, y: 0.36}}}
        glow={{x: 0.5, y: 0.38, radius: 0.3, color: 'rgba(255,150,130,0.45)', from: S(6), pulse: true}}
      >
        <TheNgang t={t} tu={S(6) + 0.05} den={nhung - 0.1} y={960} bieuTuong="ongTiem" text="VẮC XIN HPV: PHÒNG NGỪA RẤT TỐT" mau={MAU.xanh} co={44} />
        <TheNgang t={t} tu={nhung} den={nguoi - 0.1} y={960} bieuTuong="canhBao" text="KHÔNG PHỦ HẾT MỌI CHỦNG NGUY CƠ CAO" mau={MAU.vang} co={44} />
        <TheNgang t={t} tu={nguoi} den={E(6) + 0.2} y={960} bieuTuong="tick" text="ĐÃ TIÊM VẪN CẦN TẦM SOÁT" mau={MAU.xanh} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s7: kết quả bất thường chưa có nghĩa là ung thư ---------- */
const Canh7 = ({t}: {t: number}) => {
  const thuong = W(7, 'Thường', 1);
  const va = W(7, 'và');
  const ton = W(7, 'Tổn');
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh
        t={t}
        src={anh('s7-nam-tay.png')}
        coords="anh"
        start={C(7)}
        end={CE(7)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.25, at: {x: 0.4, y: 0.35}}}
        glow={{x: 0.5, y: 0.38, radius: 0.3, color: 'rgba(255,190,140,0.4)', from: S(7)}}
      >
        <TheNgang t={t} tu={S(7) + 0.05} den={thuong - 0.1} y={960} bieuTuong="dauHoi" text="BẤT THƯỜNG CHƯA PHẢI UNG THƯ" mau={MAU.vang} co={44} />
        <TheNgang t={t} tu={thuong} den={va - 0.1} y={960} bieuTuong="ongNghiem" text="THƯỜNG CHỈ LÀ TẾ BÀO THAY ĐỔI HOẶC CÓ HPV" co={44} />
        <TheNgang t={t} tu={va} den={ton - 0.1} y={960} bieuTuong="bacSi" text="BÁC SĨ THEO DÕI HOẶC LÀM THÊM XÉT NGHIỆM" mau={MAU.xanh} co={44} />
        <TheNgang t={t} tu={ton} den={E(7) + 0.2} y={960} bieuTuong="tick" text="TIỀN UNG THƯ PHÁT HIỆN SỚM CÓ THỂ ĐIỀU TRỊ" mau={MAU.xanh} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: dấu hiệu bất thường, đi khám sớm ---------- */
const Canh8 = ({t}: {t: number}) => {
  const hay = W(8, 'hãy');
  const dong: Dong[] = [
    {bt: 'giot', text: 'RA MÁU ÂM ĐẠO BẤT THƯỜNG', tu: W(8, 'ra'), mau: MAU.vang},
    {bt: 'dauHoi', text: 'KHÍ HƯ THAY ĐỔI', tu: W(8, 'khí'), mau: MAU.vang},
    {bt: 'canhBao', text: 'ĐAU KHI QUAN HỆ', tu: W(8, 'đau'), mau: MAU.vang},
    {bt: 'bung', text: 'ĐAU VÙNG CHẬU', tu: W(8, 'vùng'), mau: MAU.vang},
  ];
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh
        t={t}
        src={anh('s5-phong-kham.png')}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        from={{scale: 1.4, at: {x: 0.35, y: 0.4}}}
        to={{scale: 1.4, at: {x: 0.65, y: 0.45}}}
      >
        <Chip t={t} tu={S(8) - 0.05} den={E(8) + 0.2} text="DÙ ĐÃ TẦM SOÁT" />
        <DanhSach t={t} dong={dong} den={E(8) + 0.2} y0={400} w={880} buoc={130} cao={110} co={42} />
        <TheNgang t={t} tu={hay} den={E(8) + 0.2} y={960} bieuTuong="bacSi" text="BẤT THƯỜNG: ĐI KHÁM SỚM" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: kết ---------- */
const Canh9 = ({t}: {t: number}) => {
  const ru = W(9, 'Rủ');
  const follow = W(9, 'Follow');
  return (
    <Cat t={t} tu={C(9)} den={CE(9)}>
      <CanhAnh
        t={t}
        src={anh('s7-nam-tay.png')}
        coords="anh"
        start={C(9)}
        end={CE(9)}
        hetCanh={CE(9) + 1}
        from={{scale: 1.3, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
        glow={{x: 0.5, y: 0.38, radius: 0.34, color: 'rgba(255,200,150,0.5)', from: C(9), end: follow - 0.3}}
      >
        <TheNgang t={t} tu={S(9) + 0.05} den={ru - 0.1} y={960} bieuTuong="bacSi" text="MỘT LẦN KHÁM GIÚP PHÁT HIỆN SỚM" mau={MAU.xanh} co={44} />
        <TheNgang t={t} tu={ru} den={follow - 0.1} y={960} bieuTuong="nguoi" text="RỦ MẸ, CHỊ, BẠN GÁI CÙNG ĐI" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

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
