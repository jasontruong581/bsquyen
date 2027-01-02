/* Các cảnh của V064 "Đau nửa đầu" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới).
   Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536; hộp nhãn `box` là phân số khung.
   Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150).
   s6 (dấu hiệu nguy hiểm, cấp cứu) giọng nghiêm, không hiệu ứng vui (xem am-thanh.tsx). */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Cat, MAU, Nguon, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {anh, C, CE, E, S, W} from './moc';
import {Chip, ChuoiChip, TheNgang} from './chung';

const AM = 'rgba(255,170,60,0.7)';
const DO = 'rgba(255,70,50,0.65)';

/** Parallax mạnh hơn mặc định (0,055) cho cảnh có bố cục tĩnh */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc parallax={false} {...p} />;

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

/* ---------- s1: hook, đầu nhói một bên, có thể là đau nửa đầu ---------- */
const Canh1 = ({t}: {t: number}) => {
  const sau = 2.0; // sau câu mở đầu (MoDauManh tắt lúc 1,9 s)
  const doDau = W(1, 'Đó');
  const co = W(1, 'Có', 1);
  return (
    <Cat t={t} tu={C(1)} den={CE(1)}>
      <CanhAnh
        t={t}
        src={anh('s1-dau-nhoi-mot-ben.png')}
        coords="anh"
        start={0}
        end={CE(1)}
        moDau
        from={{scale: 1.05, at: {x: 0.5, y: 0.3}}}
        to={{scale: 1.4, at: {x: 0.6, y: 0.27}}}
        glow={{x: 0.64, y: 0.23, radius: 0.26, color: DO, from: W(1, 'nhói'), pulse: true}}
        callouts={[{text: 'Chỗ đau nhói', at: {x: 0.64, y: 0.23}, box: {x: 0.3, y: 0.4}, t: sau, end: sau + 1.7}]}
      >
        <MoDauManh t={t} text="Đau đầu hay đau nửa đầu?" />
        <TheNgang t={t} tu={sau} den={W(1, 'phải') + 0.2} y={960} bieuTuong="tim" text="NHÓI THEO NHỊP, MỘT BÊN" co={44} />
        <TheNgang t={t} tu={W(1, 'phải') + 0.22} den={co - 0.1} y={960} bieuTuong="dauHoi" text="CHỈ LÀ ĐAU ĐẦU THƯỜNG?" mau={MAU.vang} co={44} />
        <TheChu t={t} tu={W(1, 'mà')} den={W(1, 'nửa') + 1.0} text="ĐAU NỬA ĐẦU" />
        <TheNgang t={t} tu={W(1, 'migraine') - 0.8} den={E(1) + 0.2} y={960} bieuTuong="bacSi" text="MIGRAINE" phu="Tên gọi khác của đau nửa đầu" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2: thay đổi ở dây thần kinh và mạch máu trong não ---------- */
const Canh2 = ({t}: {t: number}) => {
  const co = W(2, 'có');
  const con = W(2, 'Cơn', 1); // "Cơn thường đập", không phải "cơn đau" ở câu đầu
  const hay = W(2, 'hay');
  const va = W(2, 'và', 1);
  return (
    <Cat t={t} tu={C(2)} den={CE(2)}>
      <CanhAnh
        t={t}
        src={anh('s2-nao-mach-mau.png')}
        coords="anh"
        start={C(2)}
        end={CE(2)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
        to={{scale: 1.4, at: {x: 0.6, y: 0.32}}}
        glow={{x: 0.67, y: 0.3, radius: 0.24, color: AM, from: W(2, 'khi'), pulse: true}}
        callouts={[
          {text: 'Dây thần kinh', at: {x: 0.67, y: 0.3}, box: {x: 0.25, y: 0.2}, t: W(2, 'dây') - 0.7, end: W(2, 'mạch') - 0.1},
          {text: 'Mạch máu', at: {x: 0.5, y: 0.22}, box: {x: 0.25, y: 0.2}, t: W(2, 'mạch'), end: W(2, 'mạch') + 1.6},
        ]}
        flows={[{from: {x: 0.35, y: 0.5}, to: {x: 0.62, y: 0.3}, t: W(2, 'mạch'), end: con - 0.1, color: '#FFB347', cong: 0.15}]}
      >
        <TheNgang t={t} tu={S(2) + 0.05} den={co - 0.1} y={960} bieuTuong="dauHoi" text="CHƯA BIẾT RÕ NGUYÊN NHÂN" mau={MAU.vang} />
        <TheNgang t={t} tu={co} den={con - 0.1} y={960} bieuTuong="nhipTim" text="THAY ĐỔI Ở DÂY THẦN KINH, MẠCH MÁU" co={44} />
        <TheNgang t={t} tu={con} den={E(2) + 0.2} y={700} cao={130} bieuTuong="nhipTim" text="ĐAU ĐẬP THEO NHỊP" mau={MAU.do} />
        <TheNgang t={t} tu={hay - 0.1} den={E(2) + 0.2} y={850} cao={130} bieuTuong="mat" text="HAY Ở MỘT BÊN" />
        <TheNgang t={t} tu={va - 0.4} den={E(2) + 0.2} y={1000} cao={130} bieuTuong="nguoiLeoDoc" text="NẶNG HƠN KHI VẬN ĐỘNG" mau={MAU.vang} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s3: kèm buồn nôn, sợ ánh sáng, tiếng ồn; cơn 4 giờ đến 3 ngày; phòng tối ---------- */
const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'nên') - 0.25;
  const mot = W(3, 'Một');
  return (
    <>
      <Cat t={t} tu={C(3)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s3-anh-sang-choi.png')}
          coords="anh"
          start={C(3)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.55, y: 0.25}}}
          to={{scale: 1.4, at: {x: 0.58, y: 0.2}}}
          glow={{x: 0.58, y: 0.2, radius: 0.3, color: 'rgba(255,240,200,0.55)', from: W(3, 'sợ'), end: W(3, 'tiếng') + 0.3}}
        >
          <ChuoiChip
            t={t}
            y={800}
            den={cat}
            mui={false}
            co={40}
            muc={[
              {text: 'Buồn nôn', tu: W(3, 'buồn')},
              {text: 'Sợ ánh sáng', tu: W(3, 'sợ')},
              {text: 'Tiếng ồn', tu: W(3, 'tiếng')},
            ]}
          />
          <TheNgang t={t} tu={mot} den={cat} y={930} bieuTuong="dongHoCat" text="4 GIỜ ĐẾN 3 NGÀY" phu="Một cơn thường kéo dài" mau={MAU.vang} />
          <Nguon t={t} tu={mot} den={cat} text="NHS (Anh)" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(3)}>
        <CanhAnh
          t={t}
          src={anh('s3-phong-toi.png')}
          coords="anh"
          start={cat}
          end={CE(3)}
          from={{scale: 1.05, at: {x: 0.35, y: 0.4}}}
          to={{scale: 1.35, at: {x: 0.5, y: 0.45}}}
          glow={{x: 0.26, y: 0.22, radius: 0.18, color: 'rgba(255,170,100,0.45)', from: cat, pulse: true}}
        >
          <TheNgang t={t} tu={W(3, 'nên')} den={E(3) + 0.2} y={960} bieuTuong="nha" text="NẰM YÊN TRONG PHÒNG TỐI" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s4: aura, dấu hiệu báo trước cơn đau, không quá 1 giờ ---------- */
const Canh4 = ({t}: {t: number}) => {
  const dau = W(4, 'dấu');
  const chop = W(4, 'chớp');
  const thuong = W(4, 'Thường');
  const denList = W(4, 'không') + 0.3; // dòng cuối "nói khó" phải hiện đủ lâu
  const dong: Dong[] = [
    {bt: 'tiaChop', text: 'CHỚP SÁNG', tu: chop},
    {bt: 'mat', text: 'VỆT MỜ TRƯỚC MẮT', tu: W(4, 'vệt')},
    {bt: 'banTay', text: 'TÊ RÂM RAN', tu: W(4, 'tê')},
    {bt: 'bangHoi', text: 'NÓI KHÓ', tu: W(4, 'nói')},
  ];
  return (
    <Cat t={t} tu={C(4)} den={CE(4)}>
      <CanhAnh
        t={t}
        src={anh('s4-aura.png')}
        coords="anh"
        start={C(4)}
        end={CE(4)}
        from={{scale: 1.05, at: {x: 0.3, y: 0.25}}}
        to={{scale: 1.45, at: {x: 0.5, y: 0.32}}}
        glow={{x: 0.39, y: 0.24, radius: 0.3, color: 'rgba(150,200,255,0.5)', from: W(4, 'aura'), pulse: true}}
      >
        <TheChu t={t} tu={W(4, 'aura') - 0.1} den={dau + 0.8} text="AURA" />
        <Chip t={t} tu={dau + 0.85} den={denList} text="DẤU HIỆU BÁO TRƯỚC CƠN ĐAU" />
        <DanhSach t={t} dong={dong} den={denList} y0={420} buoc={120} cao={108} w={640} />
        <TheNgang t={t} tu={thuong} den={W(4, 'Lần') - 0.1} y={930} bieuTuong="dongHoCat" text="KHÔNG KÉO DÀI QUÁ 1 GIỜ" phu="Rồi hết" mau={MAU.xanh} />
        <TheNgang t={t} tu={W(4, 'Lần')} den={E(4) + 0.2} y={930} bieuTuong="canhBao" text="LẦN ĐẦU TÊ, NÓI KHÓ: CẤP CỨU NGAY" phu="Đừng tự cho là aura" mau={MAU.do} co={42} />
        <Nguon t={t} tu={thuong} den={E(4) + 0.2} text="NHS (Anh)" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s5: yếu tố khởi phát, ghi nhật ký ---------- */
const Canh5 = ({t}: {t: number}) => {
  const cat = W(5, 'Ghi') + 0.65; // dòng cuối "ít vận động" phải hiện đủ lâu
  const dong: Dong[] = [
    {bt: 'matNon', text: 'CĂNG THẲNG', tu: W(5, 'căng')},
    {bt: 'pin', text: 'MỆT MỎI', tu: W(5, 'mệt')},
    {bt: 'ly', text: 'BỎ BỮA', tu: W(5, 'bỏ')},
    {bt: 'coc', text: 'NHIỀU CAFFEINE', tu: W(5, 'nhiều')},
    {bt: 'lich', text: 'KỲ KINH NGUYỆT', tu: W(5, 'kỳ')},
    {bt: 'nguoi', text: 'ÍT VẬN ĐỘNG', tu: W(5, 'ít')},
  ];
  return (
    <>
      <Cat t={t} tu={C(5)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s5-yeu-to-khoi-phat.png')}
          coords="anh"
          start={C(5)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.3, y: 0.3}}}
          to={{scale: 1.3, at: {x: 0.32, y: 0.33}}}
          glow={{x: 0.28, y: 0.25, radius: 0.2, color: AM, from: W(5, 'nhiều')}}
        >
          <Chip t={t} tu={S(5) - 0.05} den={W(5, 'Hay') - 0.1} text="MỖI NGƯỜI MỘT KHÁC" />
          <DanhSach t={t} dong={dong} den={cat} x={400} w={520} y0={330} buoc={112} cao={98} co={40} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(5)}>
        <CanhAnh
          t={t}
          src={anh('s5-nhat-ky.png')}
          coords="anh"
          start={cat}
          end={CE(5)}
          from={{scale: 1.05, at: {x: 0.55, y: 0.4}}}
          to={{scale: 1.4, at: {x: 0.5, y: 0.44}}}
          glow={{x: 0.5, y: 0.44, radius: 0.26, color: 'rgba(255,200,120,0.45)', from: cat}}
          callouts={[{text: 'Nhật ký cơn đau', at: {x: 0.5, y: 0.44}, box: {x: 0.5, y: 0.22}, t: W(5, 'nhật'), end: E(5) + 0.1}]}
        >
          <TheNgang t={t} tu={W(5, 'Ghi')} den={E(5) + 0.2} y={960} bieuTuong="toDanhSach" text="GHI NHẬT KÝ CƠN ĐAU" phu="Tìm ra yếu tố của riêng bạn" mau={MAU.xanh} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s6: dấu hiệu nguy hiểm, đi cấp cứu ---------- */
const Canh6 = ({t}: {t: number}) => {
  const di = W(6, 'Đi');
  const dong: Dong[] = [
    {bt: 'canhBao', text: 'ĐAU ĐỘT NGỘT', tu: W(6, 'đột'), mau: MAU.do},
    {bt: 'canhBao', text: 'CỰC KỲ DỮ DỘI', tu: W(6, 'cực'), mau: MAU.do},
    {bt: 'nguoi', text: 'YẾU HOẶC TÊ MỘT BÊN', tu: W(6, 'yếu'), mau: MAU.do},
    {bt: 'bangHoi', text: 'NÓI KHÓ', tu: W(6, 'nói'), mau: MAU.do},
    {bt: 'mat', text: 'MẤT THỊ LỰC', tu: W(6, 'mất'), mau: MAU.do},
    {bt: 'tiaChop', text: 'CO GIẬT', tu: W(6, 'co'), mau: MAU.do},
    {bt: 'matNon', text: 'LÚ LẪN', tu: W(6, 'lú'), mau: MAU.do},
    {bt: 'nhietKe', text: 'SỐT CAO, CỨNG CỔ', tu: W(6, 'hay', 1) - 0.05, mau: MAU.do},
  ];
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <CanhAnh
        t={t}
        src={anh('s6-cap-cuu.png')}
        coords="anh"
        start={C(6)}
        end={CE(6)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.35, at: {x: 0.5, y: 0.3}}}
        glow={{x: 0.8, y: 0.22, radius: 0.2, color: DO, from: S(6), pulse: true}}
      >
        <TheNgang t={t} tu={S(6) + 0.1} den={di - 0.1} y={760} bieuTuong="dauHoi" text="KHÔNG PHẢI ĐAU ĐẦU NÀO CŨNG LÀ ĐAU NỬA ĐẦU" co={44} cao={190} mau={MAU.vang} />
        <Chip t={t} tu={di} den={E(6) + 0.2} text="ĐI CẤP CỨU NGAY NẾU" />
        <DanhSach t={t} dong={dong} den={E(6) + 0.2} x={60} w={820} y0={380} buoc={90} cao={82} co={40} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s7: thuốc giảm đau, không quá hai ngày mỗi tuần ---------- */
const Canh7 = ({t}: {t: number}) => {
  const dung = W(7, 'Dùng');
  const y = W(7, 'Y');
  const con = W(7, 'Đau', 2);
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh
        t={t}
        src={anh('s7-thuoc-giam-dau.png')}
        coords="anh"
        start={C(7)}
        end={CE(7)}
        from={{scale: 1.05, at: {x: 0.55, y: 0.3}}}
        to={{scale: 1.35, at: {x: 0.6, y: 0.4}}}
        glow={{x: 0.55, y: 0.28, radius: 0.28, color: DO, from: dung}}
      >
        <TheNgang t={t} tu={S(7) + 0.05} den={dung - 0.1} y={960} bieuTuong="thuoc" text="THUỐC GIẢM ĐAU THÌ SAO?" />
        <TheNgang t={t} tu={dung} den={y - 0.1} y={960} bieuTuong="canhBao" text="DÙNG NHIỀU QUÁ" phu="Lại gây đau đầu nhiều hơn" mau={MAU.do} />
        <TheNgang t={t} tu={y} den={con - 0.1} y={930} bieuTuong="lich" text="KHÔNG QUÁ 2 NGÀY MỖI TUẦN" phu="Khuyến cáo của Y tế Anh" mau={MAU.vang} co={44} />
        <Nguon t={t} tu={y} den={E(7) + 0.2} text="NHS (Anh)" />
        <TheNgang t={t} tu={con} den={E(7) + 0.2} y={890} bieuTuong="bacSi" text="HƠN 1 LẦN/TUẦN: GẶP BÁC SĨ" mau={MAU.xanh} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: điều trị giúp kiểm soát; khi nào nên đi khám ---------- */
const Canh8 = ({t}: {t: number}) => {
  const nhung = W(8, 'nhưng');
  const con = W(8, 'Cơn');
  const dong: Dong[] = [
    {bt: 'dongHoCat', text: 'CƠN KÉO DÀI HƠN 72 GIỜ', tu: con},
    {bt: 'tiaChop', text: 'AURA QUÁ 1 GIỜ', tu: W(8, 'hay')},
    {bt: 'nguoi', text: 'MANG THAI, MỚI SINH', tu: W(8, 'hay') + 0.45},
    {bt: 'bacSi', text: 'NÊN ĐI KHÁM SỚM', tu: W(8, 'giờ', 1) - 0.15, mau: MAU.xanh},
  ];
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh
        t={t}
        src={anh('s8-ban-bac-si.png')}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        from={{scale: 1.05, at: {x: 0.25, y: 0.5}}}
        to={{scale: 1.4, at: {x: 0.6, y: 0.5}}}
        glow={{x: 0.2, y: 0.1, radius: 0.2, color: 'rgba(255,200,120,0.5)', from: S(8)}}
      >
        <TheNgang t={t} tu={S(8) + 0.05} den={nhung - 0.1} y={960} bieuTuong="dauHoi" text="CHƯA CHỮA DỨT ĐƯỢC" mau={MAU.vang} />
        <TheNgang t={t} tu={nhung} den={con - 0.1} y={960} bieuTuong="tick" text="ĐIỀU TRỊ GIÚP KIỂM SOÁT TỐT HƠN" mau={MAU.xanh} co={44} />
        <DanhSach t={t} dong={dong} den={E(8) + 0.2} y0={420} w={720} />
        <Nguon t={t} tu={W(8, '72')} den={E(8) + 0.2} text="NHS (Anh)" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: kết ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CanhAnh
      t={t}
      src={anh('s1-dau-nhoi-mot-ben.png')}
      coords="anh"
      start={C(9)}
      end={CE(9)}
      hetCanh={CE(9) + 1}
      from={{scale: 1.4, at: {x: 0.6, y: 0.27}}}
      to={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
      glow={{x: 0.64, y: 0.23, radius: 0.26, color: 'rgba(255,150,120,0.5)', from: C(9), end: W(9, 'Follow') - 0.3}}
    >
      <Chip t={t} tu={S(9) - 0.05} den={E(9) + 0.2} text="ĐAU NỬA ĐẦU" />
      <TheNgang t={t} tu={W(9, 'Bộ')} den={W(9, 'Follow') - 0.1} y={960} bieuTuong="matNon" text="NÃO ĐANG XIN NGHỈ NGƠI" mau={MAU.xanh} />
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
