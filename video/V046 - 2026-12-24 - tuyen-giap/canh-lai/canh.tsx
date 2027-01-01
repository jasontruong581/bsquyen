/* Các cảnh của V046 "Tuyến giáp nhỏ mà có võ" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới);
   chip kéo qua hai CanhAnh bọc bằng LopPhu. Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536;
   hộp nhãn `box` là phân số khung. Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150). */
import type {ReactNode} from 'react';
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Cat, Hien, MAU, Nguon, TheChu} from '../../src/common/khuon-lai';
import {LopPhu, MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {lerp, P} from '../../src/timeline';
import {anh, C, CE, E, S, W} from './moc';
import {Bt, Chip, TheNgang, TheVuong} from './chung';

const AM = 'rgba(255,170,60,0.7)';
const DO = 'rgba(255,70,50,0.65)';
const VANG = '#FFB347';

/** Mọi cảnh: tắt parallax (không còn xoay vòng), máy đi đều một chiều, sáng đều như trung bình bản cũ */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc sangDeu={1.45} {...p} parallax={false} tuyenTinh />;

/** Danh sách triệu chứng xếp dọc: thẻ mới hiện đúng chữ, thẻ cũ mờ dần; đặt trong y 450–1130 */
type Dong = {bt: string; text: string; tu: number; mau?: string};
const DanhSach = ({t, dong, den, x = 60, w = 600, y0 = 430, buoc = 134, cao = 120}: {t: number; dong: Dong[]; den: number; x?: number; w?: number; y0?: number; buoc?: number; cao?: number}) => (
  <>
    {dong.map((d, i) => {
      const sang = t >= d.tu && (i === dong.length - 1 || t < dong[i + 1].tu);
      return <TheNgang key={i} t={t} tu={d.tu - 0.05} den={den} x={x} w={w} y={y0 + i * buoc} cao={cao} co={44} bieuTuong={d.bt} text={d.text} sang={sang} mau={d.mau ?? MAU.ham} />;
    })}
  </>
);

/* ---------- s1: hook, tuyến giáp ở trước cổ ---------- */
const Canh1 = ({t}: {t: number}) => {
  const sau = 1.95; // sau câu mở đầu (MoDauManh tắt lúc 1,9 s)
  return (
    <Cat t={t} tu={C(1)} den={CE(1)}>
      <CanhAnh
        t={t}
        src={anh('s1-tuyen-giap-o-co.png')}
        coords="anh"
        start={0}
        end={CE(1)}
        moDau
        from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.3, at: {x: 0.5, y: 0.33}}}
        glow={{x: 0.5, y: 0.31, radius: 0.34, color: AM, from: 2.0}}
        callouts={[
          {text: 'Tuyến giáp', at: {x: 0.37, y: 0.32}, box: {x: 0.76, y: 0.3}, t: sau + 0.05, end: W(1, 'điều') + 1.0},
          {text: 'Khí quản', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.42}, t: sau + 0.3, end: W(1, 'điều') + 1.0},
        ]}
        flows={[{from: {x: 0.5, y: 0.36}, to: {x: 0.5, y: 0.8}, t: W(1, 'điều') + 0.2, end: W(1, 'Tuyến', 1) - 0.1, color: VANG, cong: 0.12}]}
      >
        <MoDauManh t={t} text="Tuyến nhỏ ở cổ điều khiển gì?" />
        <TheChu t={t} tu={sau} den={W(1, 'điều') + 0.3} text="TUYẾN GIÁP" />
        <TheNgang t={t} tu={W(1, 'điều')} den={W(1, 'Tuyến', 1) - 0.1} y={960} bieuTuong="tiaChop" text="ĐIỀU KHIỂN CÁCH CƠ THỂ DÙNG NĂNG LƯỢNG" co={44} />
        <TheNgang t={t} tu={W(1, 'Tuyến', 1)} den={E(1) + 0.2} y={960} bieuTuong="tuyenGiap" text="NHỎ MÀ CÓ VÕ" phu="Hình cánh bướm, trước cổ" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2: nằm trước khí quản; tạo hoóc môn giáp ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'Nó', 1) - 0.25;
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s2-tuyen-giap-gan-canh.png')}
          coords="anh"
          start={C(2)}
          end={cat}
          from={{scale: 1.12, at: {x: 0.5, y: 0.25}}}
          to={{scale: 1.25, at: {x: 0.5, y: 0.45}}}
          glow={{x: 0.5, y: 0.26, radius: 0.3, color: AM, from: W(2, 'nằm'), end: cat}}
          callouts={[
            {text: 'Tuyến giáp', at: {x: 0.22, y: 0.28}, box: {x: 0.3, y: 0.2}, t: W(2, 'Nó'), end: W(2, 'khí') - 0.1},
            {text: 'Khí quản', at: {x: 0.5, y: 0.66}, box: {x: 0.76, y: 0.55}, t: W(2, 'khí'), end: cat - 0.1},
          ]}
        >
          <TheNgang t={t} tu={W(2, 'nằm')} den={cat} y={960} bieuTuong="tuyenGiap" text="NGAY TRƯỚC KHÍ QUẢN, Ở CỔ" co={44} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('s2-te-bao-tuyen-giap.png')}
          coords="anh"
          start={cat}
          end={CE(2)}
          from={{scale: 1.1, at: {x: 0.4, y: 0.38}}}
          to={{scale: 1.35, at: {x: 0.3, y: 0.34}}}
          glow={{x: 0.24, y: 0.33, radius: 0.2, color: 'rgba(255,200,60,0.7)', from: W(2, 'hoóc'), pulse: true}}
          callouts={[{text: 'Hoóc môn giáp', at: {x: 0.24, y: 0.32}, box: {x: 0.64, y: 0.3}, t: W(2, 'hoóc'), end: W(2, 'nhịp') - 0.1}]}
          flows={[{from: {x: 0.26, y: 0.36}, to: {x: 0.55, y: 0.7}, t: W(2, 'hoóc') + 0.3, color: VANG, cong: -0.2}]}
        >
          <TheVuong t={t} tu={W(2, 'nhịp') - 0.05} den={E(2) + 0.2} x={70} y={880} w={270} cao={230} bieuTuong="tim" text="Nhịp tim" co={40} />
          <TheVuong t={t} tu={W(2, 'nhiệt') - 0.05} den={E(2) + 0.2} x={365} y={880} w={270} cao={230} bieuTuong="nhietKe" text="Nhiệt độ" co={40} />
          <TheVuong t={t} tu={W(2, 'cách') - 0.05} den={E(2) + 0.2} x={660} y={880} w={270} cao={230} bieuTuong="tiaChop" text="Năng lượng" co={36} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s3: nút chỉnh ga + đồng hồ kim (quá ít / vừa đủ / quá nhiều) ---------- */
const Dong3 = ({t}: {t: number}) => {
  const hien = P(t, W(3, 'nút'), 0.4);
  const sangPhai = P(t, W(3, 'Quá'), 0.7);
  const sangTrai = P(t, W(3, 'ít'), 0.8);
  const goc = lerp(0, 58, sangPhai) + lerp(0, -116, sangTrai);
  const R = 250;
  const cx = 300;
  const cy = 290;
  const arc = (a0: number, a1: number, mau: string) => {
    const p = (a: number) => [cx + R * Math.sin((a * Math.PI) / 180), cy - R * Math.cos((a * Math.PI) / 180)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return <path d={`M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`} stroke={mau} strokeWidth={34} fill="none" strokeLinecap="butt" />;
  };
  // kim rung nhẹ để đồng hồ luôn "sống", rung mạnh hơn khi đã lệch (quá nhiều / quá ít)
  const rung = Math.sin(t * 9) * (1 + 3 * Math.max(sangPhai, sangTrai));
  return (
    <div style={{position: 'absolute', left: 240, top: 585, width: 600, height: 420, opacity: hien, transform: `translateY(${(1 - hien) * 24}px)`}}>
      <svg width={600} height={420} viewBox="0 0 600 420" style={{overflow: 'visible', filter: 'drop-shadow(0 10px 28px rgba(0,0,0,0.55))'}}>
        <circle cx={cx} cy={cy} r={R + 40} fill="rgba(26,5,10,0.78)" />
        {arc(-62, -21, '#5fb4ff')}
        {arc(-19, 19, '#7fe3a6')}
        {arc(21, 62, '#ff6a5a')}
        <g transform={`rotate(${goc + rung} ${cx} ${cy})`}>
          <path d={`M ${cx - 10} ${cy} L ${cx} ${cy - R + 20} L ${cx + 10} ${cy} Z`} fill="#ffffff" />
        </g>
        <circle cx={cx} cy={cy} r={20} fill="#ffffff" />
        <text x={cx - 215} y={cy + 52} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff" textAnchor="middle">QUÁ ÍT</text>
        <text x={cx} y={cy + 100} fontFamily={FONT} fontWeight={800} fontSize={38} fill="#7fe3a6" textAnchor="middle" opacity={t >= W(3, 'vừa') ? 1 : 0.4}>VỪA ĐỦ</text>
        <text x={cx + 195} y={cy + 52} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff" textAnchor="middle">QUÁ NHIỀU</text>
      </svg>
    </div>
  );
};
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CanhAnh t={t} src={anh('s3-nut-chinh-ga.png')} coords="anh" start={C(3)} end={CE(3)} from={{scale: 1.05, at: {x: 0.5, y: 0.35}}} to={{scale: 1.2, at: {x: 0.5, y: 0.45}}} glow={{x: 0.5, y: 0.73, radius: 0.22, color: AM, from: W(3, 'nút'), pulse: true}}>
      <TheChu t={t} tu={W(3, 'nút') - 0.1} den={W(3, 'Hoóc') - 0.1} text="NÚT CHỈNH GA" />
      <Dong3 t={t} />
      <TheNgang t={t} tu={W(3, 'Hoóc')} den={W(3, 'Quá') - 0.1} y={1000} x={150} w={780} cao={120} bieuTuong="tick" text="VỪA ĐỦ: CHẠY ÊM" mau="#7fe3a6" co={50} />
      <TheNgang t={t} tu={W(3, 'Quá')} den={E(3) + 0.2} y={1000} x={150} w={780} cao={120} bieuTuong="dauHoi" text="QUÁ NHIỀU HAY QUÁ ÍT: LỆCH NHỊP" mau={MAU.vang} co={44} />
    </CanhAnh>
  </Cat>
);

/* ---------- s4: cường giáp (tim đập nhanh, mồ hôi) ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cat = W(4, 'ra') - 0.25;
  const nhip = 1 + 0.03 * Math.pow(Math.max(0, Math.sin(t * Math.PI * 4)), 8);
  const dong: Dong[] = [
    {bt: 'tim', text: 'TIM ĐẬP NHANH', tu: W(4, 'tim'), mau: MAU.do},
    {bt: 'canThang', text: 'SỤT CÂN, ĂN VẪN NGON', tu: W(4, 'sụt')},
    {bt: 'giot', text: 'RA NHIỀU MỒ HÔI', tu: W(4, 'ra')},
    {bt: 'nhietKe', text: 'SỢ NÓNG', tu: W(4, 'sợ'), mau: MAU.vang},
    {bt: 'matNon', text: 'BỒN CHỒN, KHÓ NGỦ', tu: W(4, 'hay')},
  ];
  return (
    <>
      <Cat t={t} tu={C(4)} den={cat}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${nhip})`}}>
          <CanhAnh t={t} hideTag src={anh('s4-tim-dap-nhanh.png')} coords="anh" start={C(4)} end={cat} from={{scale: 1.15, at: {x: 0.36, y: 0.38}}} to={{scale: 1.25, at: {x: 0.36, y: 0.38}}} glow={{x: 0.5, y: 0.38, radius: 0.36, color: DO, from: C(4), pulse: true}} />
        </div>
      </Cat>
      <Cat t={t} tu={cat} den={CE(4)}>
        <CanhAnh t={t} src={anh('s4-mo-hoi.png')} coords="anh" start={cat} end={CE(4)} from={{scale: 1.1, at: {x: 0.3, y: 0.3}}} to={{scale: 1.27, at: {x: 0.3, y: 0.28}}} dim={0.2} glow={{x: 0.3, y: 0.3, radius: 0.2, color: 'rgba(255,190,120,0.35)', from: cat + 0.3}} />
      </Cat>
      <LopPhu t={t} den={CE(4)}>
        <Chip t={t} tu={S(4) - 0.05} den={W(4, 'gọi') - 0.1} text="TUYẾN LÀM VIỆC QUÁ MẠNH" />
        <Chip t={t} tu={W(4, 'gọi')} den={CE(4)} text="CƯỜNG GIÁP" />
        <DanhSach t={t} dong={dong} den={CE(4)} x={380} w={580} y0={430} />
      </LopPhu>
    </>
  );
};

/* ---------- s5: suy giáp (chậm, lạnh, mệt), nhịp chậm đối lập với cảnh trước ---------- */
const Canh5 = ({t}: {t: number}) => {
  const dong: Dong[] = [
    {bt: 'pin', text: 'MỆT MỎI', tu: W(5, 'mệt')},
    {bt: 'canThang', text: 'TĂNG CÂN', tu: W(5, 'tăng')},
    {bt: 'bangTuyet', text: 'SỢ LẠNH', tu: W(5, 'sợ'), mau: MAU.xanh},
    {bt: 'daKho', text: 'DA KHÔ', tu: W(5, 'da')},
    {bt: 'tim', text: 'TIM ĐẬP CHẬM', tu: W(5, 'tim'), mau: MAU.xanh},
  ];
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CanhAnh
        t={t}
        src={anh('s5-lanh-met.png')}
        coords="anh"
        start={C(5)}
        end={CE(5)}
        from={{scale: 1.05, at: {x: 0.6, y: 0.45}}}
        to={{scale: 1.2, at: {x: 0.6, y: 0.5}}}
        glow={{x: 0.5, y: 0.2, radius: 0.26, color: 'rgba(120,170,255,0.6)', from: S(5), pulse: true}}
        callouts={[{text: 'Tuyến giáp', at: {x: 0.5, y: 0.22}, box: {x: 0.28, y: 0.3}, t: W(5, 'nó'), end: W(5, 'gọi') - 0.1}]}
        flows={[{from: {x: 0.5, y: 0.3}, to: {x: 0.48, y: 0.74}, t: W(5, 'mệt') - 0.2, color: '#7fb4ff', cong: 0.1}]}
      >
        <Chip t={t} tu={S(5) - 0.05} den={W(5, 'gọi') - 0.1} text="NGƯỢC LẠI: LÀM VIỆC YẾU" />
        <Chip t={t} tu={W(5, 'gọi')} den={CE(5)} text="SUY GIÁP" />
        <DanhSach t={t} dong={dong} den={CE(5)} x={50} w={560} y0={440} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s6: đến từ từ; số liệu Mỹ ---------- */
const Canh6 = ({t}: {t: number}) => {
  const cc = useCoChu();
  const cat = W(6, 'Ở') - 0.25;
  const suy = W(6, '5%');
  const cuong = W(6, 'Cường');
  const cao = 380;
  const day = 980;
  const cot = [
    {ten: 'SUY GIÁP', so: 'gần 5%', v: 5, tu: suy, x: 210, mau: MAU.xanh},
    {ten: 'CƯỜNG GIÁP', so: 'khoảng 1%', v: 1, tu: cuong, x: 600, mau: MAU.ham},
  ];
  return (
    <>
      <Cat t={t} tu={C(6)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s6-dong-ho-cat.png')} sangDeu={0.95}
          coords="anh"
          start={C(6)}
          end={cat}
          from={{scale: 1.14, at: {x: 0.47, y: 0.35}}}
          to={{scale: 1.41, at: {x: 0.47, y: 0.42}}}
          glow={{x: 0.5, y: 0.5, radius: 0.3, color: 'rgba(255,200,110,0.4)', from: W(6, 'đến'), end: cat}}
          callouts={[{text: 'Tuyến giáp', at: {x: 0.47, y: 0.28}, box: {x: 0.22, y: 0.22}, t: W(6, 'suy'), end: W(6, 'đến') - 0.1}]}
          flows={[{from: {x: 0.5, y: 0.45}, to: {x: 0.5, y: 0.74}, t: W(6, 'đến'), end: cat - 0.05, color: '#f2d9a0', cong: 0, day: 9}]}
        >
          <Chip t={t} tu={S(6) - 0.05} den={cat} text="SUY GIÁP THƯỜNG ĐẾN TỪ TỪ" />
          <TheNgang t={t} tu={W(6, 'đến')} den={W(6, 'nhiều') - 0.1} y={960} bieuTuong="dongHoCat" text="ĐẾN TỪ TỪ" phu="Khó nhận ra ngay" />
          <TheNgang t={t} tu={W(6, 'nhiều')} den={W(6, 'thậm') - 0.1} y={960} bieuTuong="lich" text="NHIỀU THÁNG" phu="Nhiều người không nhận ra" />
          <TheNgang t={t} tu={W(6, 'thậm')} den={cat} y={960} bieuTuong="lich" text="THẬM CHÍ NHIỀU NĂM" mau={MAU.vang} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(6)}>
        <CanhAnh t={t} src={anh('s6-dong-ho-cat.png')} coords="anh" start={cat} end={CE(6)} from={{scale: 1.41, at: {x: 0.47, y: 0.42}}} to={{scale: 1.14, at: {x: 0.5, y: 0.46}}} dim={0.65} blur={5}>
          <Chip t={t} tu={cat} den={CE(6)} text="Ở MỸ, TỪ 12 TUỔI TRỞ LÊN" />
          <Hien t={t} tu={W(6, 'phần')} den={CE(6)} style={{position: 'absolute', left: 70, right: SAFE.rightMargin - 30, top: 372, textAlign: 'center'}}>
            <Chu style={{fontFamily: FONT, fontWeight: 800, fontSize: cc(40), color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,0.7)'}}>Phần lớn suy giáp là nhẹ</Chu>
          </Hien>
          {cot.map((c, i) => {
            const p = P(t, c.tu, 0.9);
            const h = (c.v / 5) * cao * p;
            return (
              <div key={i}>
                <Hien t={t} tu={c.tu} den={CE(6)} dy={10} style={{position: 'absolute', left: c.x - 60, width: 340, top: day - (c.v / 5) * cao - 150, textAlign: 'center'}}>
                  <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 60, color: c.mau, lineHeight: 1.1, textShadow: '0 4px 18px rgba(0,0,0,0.7)'}}>{c.so}</div>
                </Hien>
                {t >= c.tu && <div style={{position: 'absolute', left: c.x, width: 220, top: day - h, height: h, borderRadius: '24px 24px 0 0', background: `linear-gradient(180deg, ${c.mau}, rgba(255,255,255,0.18))`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}} />}
                <Hien t={t} tu={c.tu} den={CE(6)} dy={0} style={{position: 'absolute', left: c.x - 60, width: 340, top: day + 12, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
                  <Bt ten={i === 0 ? 'bangTuyet' : 'tiaChop'} size={48} color="#fff" />
                  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff'}}>{c.ten}</div>
                </Hien>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 130, width: 740, top: day, height: 4, background: 'rgba(255,255,255,0.5)'}} />
          <Nguon t={t} tu={suy} den={CE(6)} text="NIDDK (Mỹ)" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s7: cổ sưng to, đi khám ---------- */
const Canh7 = ({t}: {t: number}) => {
  const kham = W(7, 'nên');
  const bs = W(7, 'Bác') - 0.1;
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh
        t={t}
        src={anh('s7-co-sung-to.png')}
        coords="anh"
        start={C(7)}
        end={CE(7)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.42}}}
        to={{scale: 1.3, at: {x: 0.5, y: 0.36}}}
        glow={{x: 0.5, y: 0.4, radius: 0.28, color: 'rgba(255,190,90,0.45)', from: W(7, 'sưng'), end: bs}}
        callouts={[{text: 'Cổ sưng to', at: {x: 0.32, y: 0.34}, box: {x: 0.74, y: 0.45}, t: W(7, 'sưng'), end: bs}]}
      >
        <Chip t={t} tu={S(7) - 0.05} den={kham - 0.1} text="DẤU HIỆU CẦN LƯU Ý" />
        <TheNgang t={t} tu={W(7, 'Cổ')} den={W(7, 'hoặc') - 0.1} y={960} bieuTuong="tuyenGiap" text="CỔ SƯNG TO" mau={MAU.vang} />
        <TheNgang t={t} tu={W(7, 'hoặc')} den={bs} y={960} bieuTuong="lich" text="DẤU HIỆU TRÊN KÉO DÀI" />
        <TheChu t={t} tu={kham} den={kham + 2.2} text="NÊN ĐI KHÁM" />
        <TheNgang t={t} tu={bs + 0.1} den={W(7, 'điều') - 0.1} y={960} bieuTuong="bacSi" text="BÁC SĨ TÌM NGUYÊN NHÂN" mau={MAU.xanh} co={46} />
        <TheNgang t={t} tu={W(7, 'điều')} den={W(7, 'Cách') - 0.1} y={960} bieuTuong="tick" text="ĐIỀU TRỊ CHO ĐÚNG" mau={MAU.xanh} />
        <TheNgang t={t} tu={W(7, 'Cách')} den={E(7) + 0.2} y={960} bieuTuong="bacSi" text="TÙY TỪNG NGƯỜI" phu="Bác sĩ quyết định cách điều trị" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: lời dặn, không tự dùng hoóc môn / i-ốt ---------- */
const Canh8 = ({t}: {t: number}) => {
  const b = W(8, 'Thừa') - 0.1;
  const c = W(8, 'Đang') - 0.1;
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh t={t} src={anh('s8-vien-nang-dung-lai.png')} coords="anh" start={C(8)} end={CE(8)} from={{scale: 1.05, at: {x: 0.5, y: 0.4}}} to={{scale: 1.2, at: {x: 0.5, y: 0.45}}} glow={{x: 0.5, y: 0.22, radius: 0.28, color: DO, from: S(8) + 0.5}}>
        <Chip t={t} tu={S(8) - 0.05} den={CE(8)} text="LỜI DẶN QUAN TRỌNG" />
        <TheNgang t={t} tu={W(8, 'đừng')} den={b} y={700} bieuTuong="vien" text="ĐỪNG TỰ UỐNG HOÓC MÔN GIÁP" mau={MAU.do} co={44} />
        <TheNgang t={t} tu={W(8, 'bổ')} den={b} y={880} bieuTuong="binhThi" text="ĐỪNG TỰ BỔ SUNG I-ỐT LIỀU CAO" mau={MAU.do} co={44} />
        <TheNgang t={t} tu={b + 0.1} den={c} y={700} bieuTuong="dauHoi" text="THỪA HAY THIẾU HOÓC MÔN" phu="Đều gây vấn đề" mau={MAU.vang} />
        <TheNgang t={t} tu={W(8, 'i-ốt', 1)} den={c} y={880} bieuTuong="binhThi" text="I-ỐT QUÁ NHIỀU" phu="Có thể làm tuyến giáp hoạt động kém đi" mau={MAU.vang} co={46} />
        <TheNgang t={t} tu={c + 0.1} den={W(8, 'hãy') - 0.1} y={700} bieuTuong="vien" text="ĐANG DÙNG THUỐC" phu="Không tự ngưng" mau={MAU.ham} />
        <TheNgang t={t} tu={W(8, 'hỏi') - 0.1} den={E(8) + 0.2} y={880} bieuTuong="bacSi" text="HỎI BÁC SĨ" mau={MAU.xanh} co={64} cao={170} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: kết ---------- */
const Canh9 = ({t}: {t: number}): ReactNode => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CanhAnh t={t} src={anh('s1-tuyen-giap-o-co.png')} coords="anh" start={C(9)} end={CE(9)} hetCanh={CE(9) + 1} from={{scale: 1.3, at: {x: 0.5, y: 0.33}}} to={{scale: 1.05, at: {x: 0.5, y: 0.4}}} glow={{x: 0.5, y: 0.31, radius: 0.34, color: AM, from: C(9)}}>
      <Chip t={t} tu={S(9) - 0.05} den={CE(9)} text="TUYẾN GIÁP" />
      <TheNgang t={t} tu={W(9, 'Tuyến')} den={W(9, 'nhưng') - 0.1} y={960} bieuTuong="tuyenGiap" text="NHỎ" mau={MAU.ham} />
      <TheNgang t={t} tu={W(9, 'nhưng')} den={E(9) + 0.2} y={960} bieuTuong="dongHoCat" text="GIỮ NHỊP CHO CẢ CƠ THỂ" mau={MAU.vang} />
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
