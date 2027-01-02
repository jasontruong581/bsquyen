/* Các cảnh của V047 "Trào ngược dạ dày thực quản" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới);
   chip/thẻ kéo qua hai CanhAnh bọc bằng LopPhu. Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536;
   hộp nhãn `box` là phân số khung. Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150).
   Đoạn nghiêm túc s7–s8 (dấu hiệu báo động, đau ngực gọi 115): thẻ đỏ, không pop vui, nhạc hạ. */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Cat, Hien, MAU, Nguon, TheChu} from '../../src/common/khuon-lai';
import {LopPhu, MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {lerp, P} from '../../src/timeline';
import {anh, C, CE, E, S, W} from './moc';
import {Bt, Chip, TheNgang, TheVuong} from './chung';

const CAM = 'rgba(255,150,40,0.7)';
const DO = 'rgba(255,70,50,0.6)';
const VANG = '#FFB347';

/** Mọi cảnh: tắt parallax (không còn xoay vòng), máy đi đều một chiều, sáng đều như trung bình bản cũ */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc sangDeu={1.45} {...p} parallax={false} tuyenTinh />;

type Dong = {bt: string; text: string; tu: number; mau?: string};
/** Danh sách xếp dọc: thẻ mới hiện đúng chữ (sáng), thẻ cũ mờ bớt */
const DanhSach = ({t, dong, den, x = 60, w = 600, y0 = 430, buoc = 134, cao = 120, co = 44}: {t: number; dong: Dong[]; den: number; x?: number; w?: number; y0?: number; buoc?: number; cao?: number; co?: number}) => (
  <>
    {dong.map((d, i) => {
      const sang = t >= d.tu && (i === dong.length - 1 || t < dong[i + 1].tu);
      return <TheNgang key={i} t={t} tu={d.tu - 0.05} den={den} x={x} w={w} y={y0 + i * buoc} cao={cao} co={co} bieuTuong={d.bt} text={d.text} sang={sang} mau={d.mau ?? MAU.ham} />;
    })}
  </>
);

/* ---------- s1: hook, rát bỏng giữa ngực ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh
      t={t}
      src={anh('s1-nguc-rat-bong.png')}
      coords="anh"
      start={0}
      end={CE(1)}
      moDau
      from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.3, at: {x: 0.53, y: 0.5}}}
      glow={{x: 0.53, y: 0.46, radius: 0.24, color: CAM, from: 2.0, pulse: true}}
      callouts={[
        {text: 'Giữa ngực', at: {x: 0.5, y: 0.3}, box: {x: 0.76, y: 0.24}, t: 2.0, end: W(1, 'Vậy') - 0.1},
        {text: 'Dạ dày', at: {x: 0.6, y: 0.6}, box: {x: 0.76, y: 0.42}, t: W(1, 'dạ'), end: W(1, 'Vậy') - 0.1},
      ]}
      flows={[{from: {x: 0.6, y: 0.66}, to: {x: 0.54, y: 0.4}, t: W(1, 'cháy') - 0.3, end: E(1), color: VANG, cong: 0.15}]}
    >
      <MoDauManh t={t} text="Vì sao ngực rát bỏng sau bữa ăn?" />
      <TheNgang t={t} tu={W(1, 'Mà')} den={W(1, 'Vậy') - 0.1} y={960} bieuTuong="dauHoi" text="DẠ DÀY ĐÂU CÓ Ở ĐÓ?" />
      <TheNgang t={t} tu={W(1, 'Vậy')} den={W(1, 'Mình') - 0.1} y={960} bieuTuong="lua" text="CÁI GÌ ĐANG CHÁY?" mau={MAU.do} />
      <TheNgang t={t} tu={W(1, 'Mình')} den={E(1) + 0.2} y={960} bieuTuong="mui" text="CHUI XUỐNG XEM NHÉ" />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: thực quản và dạ dày ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CanhAnh
      t={t}
      src={anh('s2-thuc-quan-da-day.png')} sangDeu={0.95}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      from={{scale: 1.45, at: {x: 0.5, y: 0.12}}}
      to={{scale: 1.2, at: {x: 0.6, y: 0.52}}}
      glow={{x: 0.7, y: 0.6, radius: 0.2, color: CAM, from: W(2, 'Dạ', 1), pulse: true}}
      callouts={[
        {text: 'Thực quản', at: {x: 0.5, y: 0.2}, box: {x: 0.25, y: 0.3}, t: W(2, 'thực'), end: W(2, 'Dạ', 0) + 0.3},
        {text: 'Dạ dày', at: {x: 0.72, y: 0.58}, box: {x: 0.3, y: 0.52}, t: W(2, 'dạ'), end: W(2, 'Dạ', 1) + 1.5},
      ]}
      flows={[{from: {x: 0.52, y: 0.05}, to: {x: 0.58, y: 0.45}, t: W(2, 'xuống') - 0.1, end: W(2, 'Dạ', 1) - 0.2, color: VANG, cong: 0.08}]}
    >
      <TheNgang t={t} tu={W(2, 'Thức')} den={W(2, 'Dạ', 1) - 0.1} y={960} bieuTuong="mui" text="MIỆNG → THỰC QUẢN → DẠ DÀY" co={44} />
      <TheNgang t={t} tu={W(2, 'Dạ', 1)} den={E(2) + 0.2} y={960} bieuTuong="binhThi" text="DỊCH DẠ DÀY RẤT CHUA" phu="Để tiêu hóa thức ăn" mau={MAU.vang} />
    </CanhAnh>
  </Cat>
);

/* ---------- s3: cơ thắt thực quản dưới như cái van (mở rồi đóng) ---------- */
const Van = ({t}: {t: number}) => {
  const mo = P(t, W(3, 'mở'), 0.5) * (1 - P(t, W(3, 'rồi'), 0.4));
  const hien = P(t, W(3, 'Nó'), 0.4);
  const gap = 12 + 78 * mo;
  const roi = P(t, W(3, 'mở') + 0.2, 1.0) * (1 - P(t, W(3, 'rồi'), 0.3));
  return (
    <div style={{position: 'absolute', left: 340, top: 700, width: 400, height: 230, opacity: hien, transform: `translateY(${(1 - hien) * 24}px)`}}>
      <svg width={400} height={230} viewBox="0 0 400 230" style={{overflow: 'visible', filter: 'drop-shadow(0 10px 28px rgba(0,0,0,0.55))'}}>
        <rect x={0} y={0} width={400} height={230} rx={32} fill="rgba(26,5,10,0.82)" stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
        <rect x={50} y={90} width={150 - gap / 2} height={50} rx={25} fill="#e8836a" />
        <rect x={200 + gap / 2} y={90} width={150 - gap / 2} height={50} rx={25} fill="#e8836a" />
        <circle cx={200} cy={40 + roi * 140} r={16} fill="#ffd9a0" opacity={roi > 0 ? 1 : 0} />
        <text x={200} y={205} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill={mo > 0.5 ? '#7fe3a6' : '#ffb347'}>{mo > 0.5 ? 'MỞ' : 'ĐÓNG'}</text>
      </svg>
    </div>
  );
};
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CanhAnh
      t={t}
      src={anh('s3-co-that-dong.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.3}}}
      to={{scale: 1.4, at: {x: 0.47, y: 0.4}}}
      glow={{x: 0.47, y: 0.38, radius: 0.16, color: 'rgba(255,170,90,0.5)', from: W(3, 'vòng')}}
      callouts={[{text: 'Cơ thắt thực quản dưới', at: {x: 0.47, y: 0.4}, box: {x: 0.5, y: 0.22}, t: W(3, 'vòng'), end: W(3, 'Nó') - 0.1}]}
      flows={[{from: {x: 0.5, y: 0.1}, to: {x: 0.47, y: 0.33}, t: W(3, 'mở') - 0.2, end: W(3, 'rồi'), color: VANG, cong: 0.08}]}
    >
      <Van t={t} />
      <TheNgang t={t} tu={W(3, 'Ở')} den={W(3, 'Nó') - 0.1} y={960} bieuTuong="van" text="VÒNG CƠ Ở CHỖ NỐI" phu="Thực quản và dạ dày" />
      <TheNgang t={t} tu={W(3, 'Nó')} den={W(3, 'mở')} y={960} bieuTuong="van" text="NÓ NHƯ CÁI VAN" mau={MAU.vang} />
      <TheNgang t={t} tu={W(3, 'mở')} den={W(3, 'rồi') - 0.05} y={960} bieuTuong="mui" text="MỞ: THỨC ĂN XUỐNG" mau="#7fe3a6" />
      <TheNgang t={t} tu={W(3, 'rồi')} den={E(3) + 0.2} y={960} bieuTuong="khien" text="RỒI ĐÓNG LẠI" mau={MAU.xanh} />
    </CanhAnh>
  </Cat>
);

// ảnh s4 ghép hai khung tròn trên dưới, ngăn bằng một vạch ở hàng 636/1536: mỗi cảnh chỉ để một khung
const DAI_TREN: CanhAnhProps['dai'] = {tu: [-0.02, -0.01], den: [598 / 1536, 633 / 1536], nen: '#300101'};
const DAI_DUOI: CanhAnhProps['dai'] = {tu: [639 / 1536, 700 / 1536], den: [1.01, 1.02], nen: '#300101'};

/* ---------- s4: van yếu, dịch trào lên (ảnh hai nửa: bình thường / trào ngược) ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cat = W(4, 'cái') - 0.2;
  return (
    <>
      <Cat t={t} tu={C(4)} den={cat}>
        <CanhAnh t={t} dai={DAI_TREN} src={anh('s4-van-yeu-trao-nguoc.png')} coords="anh" start={C(4)} end={cat} from={{scale: 1.7, at: {x: 0.62, y: 0.2}}} to={{scale: 1.8, at: {x: 0.62, y: 0.2}}} glow={{x: 0.64, y: 0.1, radius: 0.18, color: 'rgba(255,200,120,0.4)', from: C(4) + 0.3, end: cat}} callouts={[{text: 'Bình thường: van đóng', at: {x: 0.64, y: 0.1}, box: {x: 0.4, y: 0.32}, t: W(4, 'người'), end: cat - 0.1}]} />
      </Cat>
      <Cat t={t} tu={cat} den={CE(4)}>
        <CanhAnh
          t={t}
          dai={DAI_DUOI}
          src={anh('s4-van-yeu-trao-nguoc.png')}
          coords="anh"
          start={cat}
          end={CE(4)}
          from={{scale: 1.7, at: {x: 0.62, y: 0.63}}}
          to={{scale: 1.9, at: {x: 0.62, y: 0.57}}}
          glow={{x: 0.64, y: 0.58, radius: 0.26, color: CAM, from: W(4, 'Dịch'), pulse: true}}
          callouts={[
            {text: 'Van yếu', at: {x: 0.64, y: 0.5}, box: {x: 0.28, y: 0.3}, t: W(4, 'van'), end: W(4, 'Dịch') - 0.1},
            {text: 'Dịch trào lên', at: {x: 0.65, y: 0.6}, box: {x: 0.28, y: 0.36}, t: W(4, 'Dịch'), end: W(4, 'Thế') - 0.1},
          ]}
          flows={[{from: {x: 0.64, y: 0.88}, to: {x: 0.64, y: 0.52}, t: W(4, 'Dịch') - 0.1, color: '#ff9a3c', cong: 0.1}]}
        />
      </Cat>
      <LopPhu t={t} den={CE(4)}>
        <Chip t={t} tu={W(4, 'trào') - 0.1} den={CE(4)} text="TRÀO NGƯỢC" />
        <TheNgang t={t} tu={W(4, 'cái')} den={W(4, 'hoặc') - 0.1} y={960} bieuTuong="van" text="VAN NÀY YẾU ĐI" mau={MAU.vang} />
        <TheNgang t={t} tu={W(4, 'hoặc')} den={W(4, 'Dịch') - 0.1} y={960} bieuTuong="van" text="HOẶC MỞ LÚC KHÔNG NÊN" mau={MAU.vang} />
        <TheNgang t={t} tu={W(4, 'Dịch')} den={W(4, 'Thế') - 0.1} y={960} bieuTuong="mui" text="DỊCH TRÀO LÊN THỰC QUẢN" mau={MAU.do} co={46} />
        <TheNgang t={t} tu={W(4, 'Thế')} den={E(4) + 0.2} y={960} bieuTuong="lua" text="KÍCH ỨNG → RÁT BỎNG" mau={MAU.do} />
      </LopPhu>
    </>
  );
};

/* ---------- s5: yếu tố làm trào ngược dễ xảy ra ---------- */
const Canh5 = ({t}: {t: number}) => {
  const cat = W(5, 'thoát') - 0.15;
  const dong: Dong[] = [
    {bt: 'canThang', text: 'THỪA CÂN', tu: W(5, 'Thừa')},
    {bt: 'mangThai', text: 'MANG THAI', tu: W(5, 'mang')},
    {bt: 'thuocLa', text: 'HÚT THUỐC', tu: W(5, 'hút')},
  ];
  return (
    <>
      <Cat t={t} tu={C(5)} den={cat}>
        <CanhAnh t={t} src={anh('s5-thoat-vi-hoanh.png')} coords="anh" start={C(5)} end={cat} from={{scale: 1.2, at: {x: 0.454, y: 0.45}}} to={{scale: 1.2, at: {x: 0.546, y: 0.45}}} dim={0.5} blur={4}>
          <DanhSach t={t} dong={dong} den={cat} x={110} w={800} y0={440} buoc={190} cao={160} co={56} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(5)}>
        <CanhAnh
          t={t}
          src={anh('s5-thoat-vi-hoanh.png')}
          coords="anh"
          start={cat}
          end={CE(5)}
          from={{scale: 1.15, at: {x: 0.5, y: 0.4}}}
          to={{scale: 1.34, at: {x: 0.5, y: 0.35}}}
          glow={{x: 0.52, y: 0.31, radius: 0.2, color: CAM, from: cat, pulse: true}}
          callouts={[{text: 'Dạ dày chui lên ngực', at: {x: 0.52, y: 0.28}, box: {x: 0.5, y: 0.2}, t: W(5, 'thoát') + 0.2, end: W(5, 'đều') - 0.1}]}
        >
          <TheNgang t={t} tu={W(5, 'thoát')} den={E(5) + 0.2} y={960} bieuTuong="hoanh" text="THOÁT VỊ HOÀNH" mau={MAU.vang} />
        </CanhAnh>
      </Cat>
      <LopPhu t={t} den={CE(5)}>
        <Chip t={t} tu={S(5) - 0.05} den={CE(5)} text="DỄ TRÀO NGƯỢC HƠN KHI" />
      </LopPhu>
    </>
  );
};

/* ---------- s6: triệu chứng không chỉ là ợ nóng; số liệu Mỹ ---------- */
const Canh6 = ({t}: {t: number}) => {
  const cc = useCoChu();
  const cat = W(6, 'Ở') - 0.25;
  const so = W(6, '20%');
  const dong: Dong[] = [
    {bt: 'lua', text: 'Ợ NÓNG', tu: W(6, 'ợ'), mau: MAU.do},
    {bt: 'giot', text: 'NƯỚC CHUA TRÀO LÊN MIỆNG', tu: W(6, 'nước')},
    {bt: 'dauHoi', text: 'KHÓ NUỐT', tu: W(6, 'khó')},
    {bt: 'hoDai', text: 'HO DAI DẲNG', tu: W(6, 'ho')},
    {bt: 'khoKhe', text: 'KHÀN GIỌNG', tu: W(6, 'khàn')},
  ];
  return (
    <>
      <Cat t={t} tu={C(6)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s6-nuoc-chua-len-hong.png')}
          coords="anh"
          start={C(6)}
          end={cat}
          from={{scale: 1.1, at: {x: 0.62, y: 0.6}}}
          to={{scale: 1.3, at: {x: 0.58, y: 0.41}}}
          glow={{x: 0.61, y: 0.55, radius: 0.22, color: CAM, from: W(6, 'nước'), pulse: true}}
          callouts={[{text: 'Dịch chua', at: {x: 0.61, y: 0.5}, box: {x: 0.8, y: 0.62}, t: W(6, 'trào'), end: cat - 0.1}]}
          flows={[{from: {x: 0.6, y: 0.78}, to: {x: 0.6, y: 0.3}, t: W(6, 'nước') - 0.2, end: cat - 0.05, color: '#ff9a3c', cong: 0.06}]}
        >
          <Chip t={t} tu={S(6) - 0.05} den={cat} text="KHÔNG CHỈ LÀ Ợ NÓNG" />
          <DanhSach t={t} dong={dong} den={cat} x={50} w={620} y0={430} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(6)}>
        <CanhAnh t={t} src={anh('s6-nuoc-chua-len-hong.png')} coords="anh" start={cat} end={CE(6)} from={{scale: 1.3, at: {x: 0.58, y: 0.41}}} to={{scale: 1.14, at: {x: 0.535, y: 0.46}}} dim={0.68} blur={5}>
          <Chip t={t} tu={cat} den={CE(6)} text="Ở MỸ" />
          <Hien t={t} tu={so} den={CE(6)} dy={20} style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 30, top: 400, textAlign: 'center'}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 230, color: MAU.ham, lineHeight: 1, textShadow: '0 6px 24px rgba(0,0,0,0.7)'}}>~20%</div>
            <Chu style={{fontFamily: FONT, fontWeight: 800, fontSize: cc(48), color: '#fff', lineHeight: 1.25, marginTop: 10, textShadow: '0 4px 18px rgba(0,0,0,0.7)'}}>người dân bị trào ngược mạn tính</Chu>
          </Hien>
          <Hien t={t} tu={so + 0.3} den={CE(6)} dy={0} style={{position: 'absolute', left: 120, width: 760, top: 840, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 22}}>
            {Array.from({length: 10}, (_, i) => (
              <div key={i} style={{opacity: i < 2 ? 1 : 0.4, transform: i < 2 ? `scale(${1 + 0.04 * Math.sin((t - so) * 5 + i)})` : undefined}}>
                <Bt ten="nguoi" size={110} color={i < 2 ? MAU.ham : '#ffffff'} width={i < 2 ? 4.5 : 3.5} />
              </div>
            ))}
          </Hien>
          <Nguon t={t} tu={so} den={CE(6)} text="NIDDK (Mỹ)" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s7: dấu hiệu báo động, đi khám (giọng trầm, thẻ đỏ) ---------- */
const Canh7 = ({t}: {t: number}) => {
  const cat = W(7, 'nuốt') - 0.2;
  const kham = W(7, 'Gặp') - 0.1; // tiêu đề hiện từ đầu câu chốt để đọc kịp trước khi hết cảnh
  const dong: Dong[] = [
    {bt: 'dauHoi', text: 'NUỐT NGHẸN, ĐAU KHI NUỐT', tu: W(7, 'nuốt'), mau: MAU.do},
    {bt: 'matNon', text: 'NÔN DAI DẲNG', tu: W(7, 'nôn'), mau: MAU.do},
    {bt: 'canThang', text: 'SỤT CÂN KHÔNG RÕ LÝ DO', tu: W(7, 'sụt'), mau: MAU.do},
    {bt: 'giotDac', text: 'NÔN RA MÁU HOẶC BÃ CÀ PHÊ', tu: W(7, 'nôn', 1), mau: MAU.do},
    {bt: 'khoi', text: 'ĐI NGOÀI PHÂN ĐEN', tu: W(7, 'đi'), mau: MAU.do},
  ];
  return (
    <>
      <Cat t={t} tu={C(7)} den={cat}>
        <CanhAnh t={t} src={anh('s7-dau-hieu-bao-dong.png')} coords="anh" start={C(7)} end={cat} from={{scale: 1.05, at: {x: 0.4, y: 0.3}}} to={{scale: 1.16, at: {x: 0.38, y: 0.28}}} glow={{x: 0.38, y: 0.32, radius: 0.16, color: 'rgba(255,60,50,0.45)', from: W(7, 'có'), end: cat}}>
          <TheNgang t={t} tu={W(7, 'có')} den={cat} y={960} bieuTuong="khien" text="KHÔNG ĐƯỢC CHỦ QUAN" mau={MAU.vang} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(7)}>
        <CanhAnh t={t} src={anh('s7-dau-hieu-bao-dong.png')} coords="anh" start={cat} end={CE(7)} from={{scale: 1.3, at: {x: 0.5, y: 0.41}}} to={{scale: 1.15, at: {x: 0.5, y: 0.455}}} dim={0.55} blur={3} glow={{x: 0.38, y: 0.32, radius: 0.18, color: 'rgba(255,60,50,0.4)', from: cat}}>
          <DanhSach t={t} dong={dong} den={CE(7)} x={70} w={880} y0={420} buoc={140} cao={125} co={44} />
        </CanhAnh>
      </Cat>
      <LopPhu t={t} den={CE(7)}>
        <Chip t={t} tu={S(7) - 0.05} den={kham} text="DẤU HIỆU BÁO ĐỘNG" />
        <TheChu t={t} tu={kham} den={CE(7)} text="HÃY ĐI KHÁM" />
      </LopPhu>
    </>
  );
};

/* ---------- s8: đau ngực có thể do tim: gọi 115 ---------- */
const Canh8 = ({t}: {t: number}) => {
  const goi = W(8, 'gọi') - 0.1;
  const dong: Dong[] = [
    {bt: 'hitTho', text: 'KÈM KHÓ THỞ', tu: W(8, 'khó'), mau: MAU.do},
    {bt: 'tiaChop', text: 'ĐAU LAN LÊN HÀM', tu: W(8, 'lan'), mau: MAU.do},
    {bt: 'tiaChop', text: 'LAN VAI, TAY', tu: W(8, 'vai'), mau: MAU.do},
  ];
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh
        t={t}
        src={anh('s8-dau-nguc-do-tim.png')}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.42}}}
        to={{scale: 1.25, at: {x: 0.55, y: 0.42}}}
        glow={{x: 0.64, y: 0.44, radius: 0.22, color: DO, from: S(8) + 0.2}}
        callouts={[{text: 'Tim', at: {x: 0.45, y: 0.3}, box: {x: 0.24, y: 0.26}, t: W(8, 'tim'), end: W(8, 'Đau', 1) - 0.1}]}
        flows={[{from: {x: 0.62, y: 0.42}, to: {x: 0.5, y: 0.08}, t: W(8, 'lan') - 0.1, end: E(8), color: '#ff6a5c', cong: 0.2}]}
      >
        <Chip t={t} tu={S(8) - 0.05} den={goi - 0.1} text="ĐAU NGỰC CŨNG CÓ THỂ DO TIM" />
        <DanhSach t={t} dong={dong} den={E(8) + 0.2} x={70} w={880} y0={470} buoc={140} cao={120} co={46} />
        <TheChu t={t} tu={goi} den={E(8) + 0.2} text="GỌI 115 NGAY" />
        <TheNgang t={t} tu={W(8, 'đừng')} den={E(8) + 0.2} y={930} bieuTuong="khien" text="ĐỪNG TỰ CHO LÀ Ợ NÓNG" mau={MAU.do} co={46} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: việc làm hằng ngày ---------- */
const Canh9 = ({t}: {t: number}) => {
  const hoi = W(9, 'Triệu') - 0.1;
  const the = [
    {bt: 'canThang', text: 'GIẢM CÂN', phu: 'Nếu đang thừa cân', tu: W(9, 'giảm'), x: 70, y: 700},
    {bt: 'thuocLa', text: 'BỎ THUỐC LÁ', tu: W(9, 'bỏ'), x: 520, y: 700},
    {bt: 'nem', text: 'KÊ CAO ĐẦU', phu: 'Khi ngủ', tu: W(9, 'kê'), x: 70, y: 920},
    {bt: 'rau', text: 'THÓI QUEN ĂN UỐNG', tu: W(9, 'để'), x: 520, y: 920},
  ];
  return (
    <Cat t={t} tu={C(9)} den={CE(9)}>
      <CanhAnh
        t={t}
        src={anh('s9-ke-cao-dau-giuong.png')}
        coords="anh"
        start={C(9)}
        end={CE(9)}
        from={{scale: 1.15, at: {x: 0.5, y: 0.5}}}
        to={{scale: 1.25, at: {x: 0.5, y: 0.48}}}
        glow={{x: 0.53, y: 0.41, radius: 0.14, color: 'rgba(255,170,70,0.5)', from: W(9, 'kê'), end: hoi}}
        callouts={[{text: 'Gối nêm', at: {x: 0.27, y: 0.37}, box: {x: 0.72, y: 0.25}, t: W(9, 'kê'), end: hoi}]}
      >
        <Chip t={t} tu={S(9) - 0.05} den={CE(9)} text="HẰNG NGÀY" />
        {the.map((c, i) => (
          <TheVuong key={i} t={t} tu={c.tu - 0.05} den={hoi} x={c.x} y={c.y} w={410} cao={200} bieuTuong={c.bt} text={c.text} phu={c.phu} co={c.text.length > 11 ? 34 : 40} sang={t >= c.tu && (i === the.length - 1 || t < the[i + 1].tu)} />
        ))}
        <TheNgang t={t} tu={hoi + 0.1} den={E(9) + 0.2} y={900} bieuTuong="bacSi" text="CỨ QUAY LẠI: HỎI BÁC SĨ" mau={MAU.xanh} co={48} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s10: kết, chuyện của một cái van nhỏ ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CanhAnh t={t} src={anh('s2-thuc-quan-da-day.png')} coords="anh" start={C(10)} end={CE(10)} hetCanh={CE(10) + 1} from={{scale: 1.3, at: {x: 0.55, y: 0.42}}} to={{scale: 1.05, at: {x: 0.5, y: 0.45}}} glow={{x: 0.52, y: 0.47, radius: 0.2, color: CAM, from: C(10)}} callouts={[{text: 'Cái van nhỏ', at: {x: 0.52, y: 0.47}, box: {x: 0.76, y: 0.3}, t: W(10, 'van'), end: E(10)}]}>
      <Chip t={t} tu={S(10) - 0.05} den={CE(10)} text="CHUYỆN CỦA MỘT CÁI VAN NHỎ" />
      <TheNgang t={t} tu={W(10, 'chuyện')} den={W(10, 'Follow') - 0.1} y={960} bieuTuong="lua" text="CHÁY Ở NGỰC" phu="Hóa ra là chuyện của một cái van" mau={MAU.ham} />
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
    <Canh10 t={t} />
  </>
);
void lerp;
