/* Các cảnh của V062 "Rượu giả methanol" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới).
   Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536; hộp nhãn `box` là phân số khung.
   Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150).
   Chủ đề mù và tử vong: giọng nghiêm, không hiệu ứng vui từ s5 đến s7 (xem am-thanh.tsx). */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu} from '../../src/common/chu-the';
import {Cat, Hien, MAU, Nguon, The, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {lerp, P} from '../../src/timeline';
import {anh, C, CE, E, S, W} from './moc';
import {Chip, ChuoiChip, TheNgang} from './chung';

const AM = 'rgba(255,170,60,0.7)';
const DO = 'rgba(255,70,50,0.65)';
const XANH = 'rgba(90,150,255,0.6)';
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

/* ---------- s1: hook, ly rượu và chai trông bình thường ---------- */
const Canh1 = ({t}: {t: number}) => {
  const sau = 2.0; // sau câu mở đầu (MoDauManh tắt lúc 1,9 s)
  const methanol = W(1, 'methanol');
  const het = E(1);
  return (
    <Cat t={t} tu={C(1)} den={CE(1)}>
      <CanhAnh
        t={t}
        src={anh('s1-ly-ruou.png')}
        coords="anh"
        start={0}
        end={CE(1)}
        moDau
        from={{scale: 1.05, at: {x: 0.52, y: 0.45}}}
        to={{scale: 1.4, at: {x: 0.5, y: 0.42}}}
        glow={{x: 0.4, y: 0.58, radius: 0.28, color: AM, from: sau}}
        callouts={[
          {text: 'Ly rượu', at: {x: 0.37, y: 0.6}, box: {x: 0.26, y: 0.46}, t: sau + 0.1, end: W(1, 'Thủ') - 0.2},
          {text: 'Chai không nhãn', at: {x: 0.64, y: 0.42}, box: {x: 0.74, y: 0.3}, t: sau + 0.4, end: W(1, 'Thủ') - 0.2},
        ]}
      >
        <MoDauManh t={t} text="Rượu giả: nguy hiểm ở đâu?" />
        <TheNgang t={t} tu={sau} den={W(1, 'Thủ') - 0.2} y={960} bieuTuong="ly" text="MỘT NGỤM NHẦM" phu="Có thể gây hại nặng" />
        <TheChu t={t} tu={methanol - 0.72} den={het + 0.2} text="METHANOL" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2: ethanol và methanol, giống nhau khó phân biệt ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cutA = W(2, 'Còn') - 0.25;
  const cutB = W(2, 'Nó') - 0.25;
  return (
    <>
      <Cat t={t} tu={C(2)} den={cutA}>
        <CanhAnh
          t={t}
          src={anh('s2-hai-chai-giong-nhau.png')}
          coords="anh"
          start={C(2)}
          end={cutA}
          from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
          to={{scale: 1.35, at: {x: 0.35, y: 0.4}}}
          glow={{x: 0.33, y: 0.38, radius: 0.22, color: AM, from: W(2, 'chứa')}}
          callouts={[{text: 'Ethanol: rượu uống được', at: {x: 0.33, y: 0.4}, box: {x: 0.5, y: 0.2}, t: C(2) + 0.1, end: cutA - 0.1}]}
        >
          <TheNgang t={t} tu={W(2, 'Rượu')} den={cutA} y={960} bieuTuong="ly" text="RƯỢU UỐNG ĐƯỢC" phu="Chứa ethanol" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cutA} den={cutB}>
        <CanhAnh
          t={t}
          src={anh('s2-binh-cong-nghiep.png')}
          coords="anh"
          start={cutA}
          end={cutB}
          from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
          to={{scale: 1.35, at: {x: 0.45, y: 0.36}}}
          glow={{x: 0.36, y: 0.36, radius: 0.24, color: DO, from: W(2, 'methanol'), pulse: true}}
          callouts={[
            {text: 'Nước rửa kính', at: {x: 0.735, y: 0.37}, box: {x: 0.7, y: 0.2}, t: W(2, 'nước'), end: cutB - 0.1},
            {text: 'Chất chống đông', at: {x: 0.36, y: 0.34}, box: {x: 0.3, y: 0.2}, t: W(2, 'chất') - 0.75, end: cutB - 0.1},
          ]}
        >
          <TheNgang t={t} tu={W(2, 'methanol')} den={cutB} y={960} bieuTuong="binhThi" text="METHANOL: CỒN CÔNG NGHIỆP" phu="Không phải rượu để uống" mau={MAU.vang} co={44} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cutB} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('s2-hai-chai-giong-nhau.png')}
          coords="anh"
          start={cutB}
          end={CE(2)}
          from={{scale: 1.4, at: {x: 0.35, y: 0.4}}}
          to={{scale: 1.05, at: {x: 0.55, y: 0.42}}}
          glow={[
            {x: 0.33, y: 0.38, radius: 0.2, color: AM, from: cutB, pulse: true},
            {x: 0.65, y: 0.38, radius: 0.2, color: AM, from: cutB + 0.3, pulse: true},
          ]}
        >
          <TheNgang t={t} tu={W(2, 'Nó')} den={W(2, 'khó') - 0.05} y={960} bieuTuong="dauHoi" text="GIỐNG RƯỢU: MÙI, VỊ" />
          <TheNgang t={t} tu={W(2, 'khó') - 0.04} den={W(2, 'hay')} y={960} bieuTuong="mat" text="KHÓ NHẬN RA" mau={MAU.vang} />
          <TheNgang t={t} tu={W(2, 'hay') + 0.02} den={E(2) + 0.2} y={960} bieuTuong="canhBao" text="RƯỢU NẤU LẬU, KHÔNG RÕ NGUỒN GỐC" phu="Có thể bị lẫn methanol" mau={MAU.vang} co={44} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s3: gan biến methanol thành axit formic, hại dây thần kinh thị giác ---------- */
const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'Chính') + 0.25;
  const lam2 = W(3, 'làm', 1);
  return (
    <>
      <Cat t={t} tu={C(3)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s3-gan.png')}
          coords="anh"
          start={C(3)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
          to={{scale: 1.35, at: {x: 0.5, y: 0.4}}}
          glow={{x: 0.5, y: 0.34, radius: 0.34, color: AM, from: W(3, 'Vào')}}
          callouts={[{text: 'Gan', at: {x: 0.55, y: 0.33}, box: {x: 0.8, y: 0.22}, t: W(3, 'gan'), end: cat - 0.1}]}
          flows={[{from: {x: 0.5, y: 0.62}, to: {x: 0.5, y: 0.42}, t: W(3, 'nó'), end: cat - 0.1, color: VANG, cong: 0.1}]}
        >
          <Chip t={t} tu={S(3) - 0.05} den={W(3, 'Vào') - 0.1} text="METHANOL: CHƯA ĐỘC NGAY" />
          <ChuoiChip
            t={t}
            y={980}
            den={cat}
            muc={[
              {text: 'Methanol', tu: W(3, 'Vào')},
              {text: 'Formaldehyde', tu: W(3, 'formaldehyde')},
              {text: 'Axit formic', tu: W(3, 'axit'), mau: MAU.do},
            ]}
          />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(3)}>
        <CanhAnh
          t={t}
          src={anh('s3-day-than-kinh-thi-giac.png')}
          coords="anh"
          start={cat}
          end={CE(3)}
          from={{scale: 1.1, at: {x: 0.4, y: 0.37}}}
          to={{scale: 1.45, at: {x: 0.72, y: 0.39}}}
          glow={{x: 0.78, y: 0.39, radius: 0.22, color: DO, from: lam2, pulse: true}}
          callouts={[{text: 'Dây thần kinh thị giác', at: {x: 0.8, y: 0.39}, box: {x: 0.45, y: 0.22}, t: W(3, 'dây') - 0.35, end: E(3) + 0.1}]}
        >
          <TheChu t={t} tu={W(3, 'Chính') - 0.05} den={W(3, 'chất') + 0.1} text="AXIT FORMIC" />
          {/* ba ý hiện chồng dần, không thay nhau: lời đọc quá nhanh để thay thẻ */}
          <TheNgang t={t} tu={W(3, 'chất')} den={E(3) + 0.2} y={720} cao={120} co={44} bieuTuong="canhBao" text="CHẤT ĐỘC CHÍNH" mau={MAU.do} />
          <TheNgang t={t} tu={W(3, 'làm')} den={E(3) + 0.2} y={860} cao={120} co={44} bieuTuong="giot" text="MÁU BỊ TOAN HÓA" mau={MAU.vang} />
          <TheNgang t={t} tu={lam2 - 0.1} den={E(3) + 0.2} y={1000} cao={120} bieuTuong="mat" text="HẠI DÂY THẦN KINH THỊ GIÁC" mau={MAU.do} co={44} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s4: im lặng 12 đến 24 giờ, đôi khi 48 giờ ---------- */
const ThanhGio = ({t}: {t: number}) => {
  const rong = 760;
  const px = (h: number) => (h / 48) * rong;
  const p1 = P(t, W(4, '12'), 0.9);
  const p2 = P(t, W(4, '48'), 0.9);
  return (
    <Hien t={t} tu={W(4, 'im') - 0.05} den={CE(4)} style={{position: 'absolute', left: 60, top: 440, width: 860}}>
      <The sang style={{padding: '30px 50px 34px'}}>
        <Chu style={{fontWeight: 900, fontSize: 44, color: '#fff', textAlign: 'center', marginBottom: 26}}>Im lặng, chưa thấy gì</Chu>
        <div style={{position: 'relative', width: rong, height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.18)'}}>
          <div style={{position: 'absolute', left: px(12), width: px(12) * p1, height: 36, background: MAU.ham, borderRadius: 4}} />
          <div style={{position: 'absolute', left: px(24), width: px(24) * p2, height: 36, background: 'rgba(255,179,71,0.45)', borderRadius: '0 18px 18px 0'}} />
        </div>
        <div style={{position: 'relative', width: rong, height: 56, marginTop: 10, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: '#fff'}}>
          {[0, 12, 24, 48].map((h) => (
            <div key={h} style={{position: 'absolute', left: px(h), whiteSpace: 'nowrap', transform: `translateX(${h === 48 ? '-100%' : h === 0 ? '0' : '-50%'})`}}>
              {h} giờ
            </div>
          ))}
        </div>
        <Chu style={{fontWeight: 900, fontSize: 52, color: MAU.ham, textAlign: 'center', marginTop: 10, opacity: p1}}>{`12 – 24 giờ${p2 > 0.5 ? ', đôi khi 48' : ''}`}</Chu>
      </The>
    </Hien>
  );
};
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CanhAnh
      t={t}
      src={anh('s4-dem-khuya.png')}
      coords="anh"
      start={C(4)}
      end={CE(4)}
      from={{scale: 1.1, at: {x: 0.42, y: 0.35}}}
      to={{scale: 1.4, at: {x: 0.58, y: 0.42}}}
      dim={0.15}
      glow={{x: 0.4, y: 0.31, radius: 0.2, color: 'rgba(255,190,110,0.6)', from: S(4), pulse: true}}
    >
      <Chip t={t} tu={S(4) - 0.05} den={W(4, 'có') - 0.1} text="TRIỆU CHỨNG ĐẾN MUỘN" />
      <ThanhGio t={t} />
      <TheNgang t={t} tu={W(4, 'Lúc')} den={E(4) + 0.2} y={820} cao={130} bieuTuong="ly" text="LÚC ĐẦU GIỐNG SAY RƯỢU" mau={MAU.vang} co={44} />
      <TheNgang t={t} tu={W(4, 'nên') - 0.45} den={E(4) + 0.2} y={965} cao={120} bieuTuong="dauHoi" text="DỄ CHỦ QUAN" mau={MAU.vang} />
      <Nguon t={t} tu={W(4, 'có')} den={CE(4)} text="UKHSA (Anh)" />
    </CanhAnh>
  </Cat>
);

/* ---------- s5: nhìn mờ, mất thị lực; 4–10 ml ---------- */
const Canh5 = ({t}: {t: number}) => {
  const mo = P(t, W(5, 'nhìn'), W(5, 'có') - W(5, 'nhìn') + 0.8);
  const so = P(t, W(5, 'Chỉ'), 0.6);
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CanhAnh
        t={t}
        src={anh('s5-nhin-mo.png')}
        coords="anh"
        start={C(5)}
        end={CE(5)}
        from={{scale: 1.0, at: {x: 0.4, y: 0.3}}}
        to={{scale: 1.35, at: {x: 0.35, y: 0.3}}}
        dim={0.05 + 0.2 * so}
      >
        <div style={{position: 'absolute', inset: 0, backdropFilter: `blur(${lerp(0, 22, mo)}px)`, background: `radial-gradient(ellipse at 50% 38%, rgba(0,0,0,0) ${lerp(75, 30, mo)}%, rgba(0,0,0,${lerp(0, 0.6, mo)}) 100%)`}} />
        <Chip t={t} tu={S(5) - 0.05} den={W(5, 'Chỉ') - 0.15} text="ĐẾN MẮT" />
        <TheNgang t={t} tu={W(5, 'nhìn') - 0.3} den={W(5, 'có', 1) - 0.2} y={960} bieuTuong="mat" text="NHÌN MỜ NHƯ CÓ SƯƠNG" co={44} />
        <TheNgang t={t} tu={W(5, 'có', 1) - 0.2} den={W(5, 'mù')} y={960} bieuTuong="mat" text="CÓ THỂ MẤT THỊ LỰC" mau={MAU.vang} />
        <TheNgang t={t} tu={W(5, 'mù')} den={W(5, 'Chỉ')} y={960} bieuTuong="canhBao" text="MÙ, CÓ KHI KHÔNG HỒI PHỤC" mau={MAU.do} co={44} />
        <Hien t={t} tu={W(5, 'Chỉ')} den={CE(5)} style={{position: 'absolute', left: 60, top: 450, width: 860}}>
          <The sang style={{padding: '26px 30px 30px', textAlign: 'center'}}>
            <Chu style={{fontWeight: 700, fontSize: 40, color: '#fff'}}>Chỉ khoảng</Chu>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 190, lineHeight: 1.05, color: MAU.ham}}>
              4–10 <span style={{fontSize: 90}}>ml</span>
            </div>
            <Chu style={{fontWeight: 700, fontSize: 40, color: '#fff'}}>ở người lớn có thể gây tổn thương vĩnh viễn</Chu>
          </The>
        </Hien>
        <Nguon t={t} tu={W(5, 'Chỉ')} den={CE(5)} text="UKHSA (Anh)" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s6: triệu chứng, cấp cứu, gọi 115 ---------- */
const Canh6 = ({t}: {t: number}) => {
  const dong: Dong[] = [
    {bt: 'mat', text: 'NHÌN MỜ', tu: W(6, 'nhìn')},
    {bt: 'bacSi', text: 'NHỨC ĐẦU DỮ DỘI', tu: W(6, 'nhức')},
    {bt: 'dauHoi', text: 'BUỒN NÔN', tu: W(6, 'buồn')},
    {bt: 'matNon', text: 'LƠ MƠ', tu: W(6, 'lơ')},
  ];
  const den = W(6, 'đến') - 0.1;
  const denList = W(6, 'đừng') - 0.05; // dòng cuối "LƠ MƠ" phải hiện đủ lâu
  const noi = W(6, 'với') - 0.05;
  const bao = W(6, 'và') - 0.3;
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <CanhAnh
        t={t}
        src={anh('s6-den-cap-cuu.png')}
        coords="anh"
        start={C(6)}
        end={CE(6)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.35, at: {x: 0.5, y: 0.34}}}
        glow={[
          {x: 0.28, y: 0.37, radius: 0.25, color: DO, from: S(6), pulse: true},
          {x: 0.82, y: 0.37, radius: 0.25, color: XANH, from: S(6) + 0.4, pulse: true},
        ]}
      >
        <Chip t={t} tu={S(6) - 0.05} den={denList} text="UỐNG RƯỢU KHÔNG RÕ NGUỒN GỐC, RỒI…" />
        <DanhSach t={t} dong={dong} den={denList} y0={420} />
        <TheNgang t={t} tu={W(6, 'đến')} den={noi - 0.1} y={960} bieuTuong="xeCapCuu" text="ĐẾN CẤP CỨU NGAY" phu="Hoặc gọi 115" mau={MAU.do} co={56} cao={170} />
        <TheNgang t={t} tu={W(6, 'đừng')} den={noi - 0.1} y={760} bieuTuong="dongHoCat" text="ĐỪNG CHỜ ĐẾN SÁNG" mau={MAU.vang} />
        <TheNgang t={t} tu={noi} den={bao - 0.02} y={960} bieuTuong="bacSi" text="NÓI RÕ: NGHI METHANOL" mau={MAU.xanh} />
        <TheNgang t={t} tu={bao} den={E(6) + 0.2} y={960} bieuTuong="nguoi" text="BÁO CẢ NGƯỜI CÙNG UỐNG" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s7: không tự chữa ở nhà; bệnh viện có thuốc giải độc và lọc máu ---------- */
const Canh7 = ({t}: {t: number}) => {
  const dong: Dong[] = [
    {bt: 'canhBao', text: 'KHÔNG TỰ GÂY NÔN', tu: W(7, 'không'), mau: MAU.do},
    {bt: 'ly', text: 'KHÔNG UỐNG THÊM RƯỢU BIA', tu: W(7, 'không', 1), mau: MAU.do},
    {bt: 'thuoc', text: 'KHÔNG DÙNG MẸO GIẢI ĐỘC', tu: W(7, 'mẹo'), mau: MAU.do},
  ];
  const bv = W(7, 'Bệnh');
  const den = W(7, 'đến') - 0.1;
  const denList = W(7, 'thuốc') - 0.05; // dòng cuối "mẹo giải độc" phải hiện đủ lâu
  const het = E(7) + 0.2;
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh
        t={t}
        src={anh('s7-tay-bac-si.png')}
        coords="anh"
        start={C(7)}
        end={CE(7)}
        from={{scale: 1.05, at: {x: 0.62, y: 0.3}}}
        to={{scale: 1.35, at: {x: 0.64, y: 0.36}}}
        glow={{x: 0.62, y: 0.2, radius: 0.2, color: 'rgba(255,225,170,0.55)', from: bv, end: den}}
        callouts={[{text: 'Túi truyền', at: {x: 0.62, y: 0.17}, box: {x: 0.3, y: 0.3}, t: W(7, 'thuốc'), end: den - 0.1}]}
      >
        <Chip t={t} tu={S(7) - 0.05} den={denList} text="KHÔNG TỰ CHỮA Ở NHÀ" />
        <DanhSach t={t} dong={dong} den={denList} x={60} w={840} y0={430} />
        <Chip t={t} tu={denList} den={het} text="BỆNH VIỆN CÓ" />
        <TheNgang t={t} tu={denList} den={het} y={780} bieuTuong="thuoc" text="THUỐC GIẢI ĐỘC" mau={MAU.xanh} />
        <TheNgang t={t} tu={W(7, 'lọc') - 0.05} den={het} y={960} bieuTuong="mayLoc" text="LỌC MÁU" mau={MAU.xanh} />
        <TheNgang t={t} tu={W(7, 'đến')} den={het} y={590} bieuTuong="mat" text="ĐẾN CÀNG SỚM, CÀNG GIỮ ĐƯỢC THỊ LỰC" co={44} mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: phòng tránh, chọn rượu rõ nguồn gốc ---------- */
const Canh8 = ({t}: {t: number}) => {
  const nguon = W(8, 'nguồn');
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh
        t={t}
        src={anh('s8-ruou-co-nhan.png')}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        from={{scale: 1.0, at: {x: 0.4, y: 0.55}}}
        to={{scale: 1.35, at: {x: 0.78, y: 0.5}}}
        glow={{x: 0.85, y: 0.5, radius: 0.22, color: AM, from: W(8, 'chọn')}}
        callouts={[
          {text: 'Nhãn và tem', at: {x: 0.85, y: 0.56}, box: {x: 0.45, y: 0.42}, t: W(8, 'nhãn'), end: W(8, 'mua') - 0.1},
        ]}
      >
        <Chip t={t} tu={S(8) - 0.05} den={E(8) + 0.2} text="PHÒNG THÌ DỄ HƠN" />
        <TheNgang t={t} tu={nguon - 0.3} den={E(8) + 0.2} y={870} cao={120} co={48} bieuTuong="tick" text="NGUỒN GỐC RÕ RÀNG" mau={MAU.xanh} />
        <TheNgang t={t} tu={W(8, 'mua') - 0.5} den={E(8) + 0.2} y={1010} cao={120} co={48} bieuTuong="khienBaoVe" text="MUA NƠI UY TÍN" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: kết ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CanhAnh
      t={t}
      src={anh('s1-ly-ruou.png')}
      coords="anh"
      start={C(9)}
      end={CE(9)}
      hetCanh={CE(9) + 1}
      from={{scale: 1.4, at: {x: 0.5, y: 0.42}}}
      to={{scale: 1.05, at: {x: 0.52, y: 0.45}}}
      glow={{x: 0.5, y: 0.45, radius: 0.34, color: AM, from: C(9)}}
    >
      <Chip t={t} tu={S(9) - 0.05} den={W(9, 'Còn') - 0.1} text="RƯỢU BIA THƯỜNG" />
      <TheNgang t={t} tu={W(9, 'nam') - 0.1} den={W(9, 'Còn') - 0.1} y={800} bieuTuong="ly" text="NAM ≤ 2, NỮ ≤ 1 ĐƠN VỊ CỒN/NGÀY" phu="Tối đa 5 ngày/tuần · 1 đơn vị ≈ 3/4 lon bia 5% hoặc 30 ml rượu 40 độ" mau={MAU.vang} co={40} dem={30} />
      <Nguon t={t} tu={W(9, 'nam')} den={W(9, 'Còn') - 0.1} text="Bộ Y tế (qua VnEconomy)" />
      <TheNgang t={t} tu={W(9, 'Còn')} den={W(9, 'Follow') - 0.1} y={800} bieuTuong="canhBao" text="METHANOL: KHÔNG CÓ MỨC AN TOÀN" mau={MAU.do} co={42} />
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
