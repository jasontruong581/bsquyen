/* Các cảnh của V065 "Thiếu máu thiếu sắt" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới).
   Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536; hộp nhãn `box` là phân số khung.
   Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150).
   Con số WHO (s4) có thanh ngang mọc theo lời và nhãn nguồn. */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu} from '../../src/common/chu-the';
import {Cat, Hien, MAU, Nguon, The, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {P} from '../../src/timeline';
import {anh, C, CE, E, S, W} from './moc';
import {Chip, ChuoiChip, TheNgang} from './chung';

const AM = 'rgba(255,170,60,0.7)';
const DO = 'rgba(255,70,50,0.65)';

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

/** Hàng chip tự xuống dòng, mỗi chip hiện đúng lúc nói (thực phẩm giàu sắt) */
const LuoiChip = ({t, y, den, muc, co = 40}: {t: number; y: number; den: number; muc: {text: string; tu: number}[]; co?: number}) => (
  <div style={{position: 'absolute', left: 40, top: y, width: 1000, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14}}>
    {muc.map((m, i) => (
      <Hien key={m.text} t={t} tu={m.tu} den={den} dy={14}>
        <The sang={t >= m.tu && (i === muc.length - 1 || t < muc[i + 1].tu)} style={{padding: '12px 22px'}}>
          <Chu style={{fontWeight: 900, fontSize: co, whiteSpace: 'nowrap', color: '#fff', lineHeight: 1.1}}>{m.text}</Chu>
        </The>
      </Hien>
    ))}
  </div>
);

/* ---------- s1: hook, mệt, hụt hơi leo cầu thang, thiếu sắt ---------- */
const Canh1 = ({t}: {t: number}) => {
  const sau = 2.0; // sau câu mở đầu (MoDauManh tắt lúc 1,9 s)
  const vi = W(1, 'Vì');
  const thieu = W(1, 'thiếu');
  const duoi = W(1, 'đuối');
  return (
    <Cat t={t} tu={C(1)} den={CE(1)}>
      <CanhAnh
        t={t}
        src={anh('s1-cau-thang-met.png')}
        coords="anh"
        start={0}
        end={CE(1)}
        moDau
        from={{scale: 1.5, at: {x: 0.4, y: 0.52}}}
        to={{scale: 1.1, at: {x: 0.5, y: 0.3}}}
        glow={{x: 0.52, y: 0.04, radius: 0.3, color: 'rgba(255,220,170,0.5)', from: W(1, 'leo'), pulse: true}}
      >
        <MoDauManh t={t} text="Mệt hoài, có thể do thiếu sắt?" />
        <TheNgang t={t} tu={sau} den={vi - 0.1} y={960} bieuTuong="thieuMau" text="MỆT, DA XANH, HỤT HƠI" mau={MAU.vang} />
        <TheChu t={t} tu={thieu} den={duoi - 0.1} text="THIẾU SẮT" />
        <TheNgang t={t} tu={duoi} den={E(1) + 0.2} y={960} bieuTuong="pin" text="CƠ THỂ ĐUỐI PIN" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2: hồng cầu, huyết sắc tố chở oxy, sắt là nguyên liệu ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'chở') - 0.25;
  const sat = W(2, 'Sắt');
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s2-hong-cau.png')}
          coords="anh"
          start={C(2)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
          to={{scale: 1.35, at: {x: 0.5, y: 0.33}}}
          callouts={[
            {text: 'Hồng cầu', at: {x: 0.5, y: 0.35}, box: {x: 0.5, y: 0.22}, t: W(2, 'Trong') + 0.05, end: W(2, 'huyết') - 0.1},
            {text: 'Huyết sắc tố (hemoglobin)', at: {x: 0.5, y: 0.35}, box: {x: 0.55, y: 0.22}, t: W(2, 'huyết'), end: cat - 0.05},
          ]}
        >
          <TheNgang t={t} tu={S(2) + 0.05} den={cat} y={960} bieuTuong="giot" text="TRONG MẠCH MÁU CỦA BẠN" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('s2-oxy-tren-hong-cau.png')}
          coords="anh"
          start={cat}
          end={CE(2)}
          from={{scale: 1.05, at: {x: 0.55, y: 0.22}}}
          to={{scale: 1.45, at: {x: 0.55, y: 0.2}}}
          glow={{x: 0.55, y: 0.2, radius: 0.3, color: 'rgba(255,200,170,0.4)', from: W(2, 'chở'), pulse: true}}
        >
          <TheNgang t={t} tu={W(2, 'chở')} den={sat - 0.1} y={960} bieuTuong="binhOxy" text="CHỞ OXY ĐI KHẮP CƠ THỂ" />
          <TheNgang t={t} tu={sat} den={E(2) + 0.2} y={960} bieuTuong="tick" text="SẮT: NGUYÊN LIỆU LÀM RA NÓ" mau={MAU.xanh} co={44} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s3: thiếu sắt → ít huyết sắc tố → máu chở ít oxy; triệu chứng ---------- */
const Canh3 = ({t}: {t: number}) => {
  const co = W(3, 'Cơ');
  const nhe = W(3, 'Nhẹ');
  const dong: Dong[] = [
    {bt: 'pin', text: 'MỆT', tu: W(3, 'mệt,')},
    {bt: 'matNon', text: 'CHÓNG MẶT', tu: W(3, 'chóng')},
    {bt: 'tiaChop', text: 'NHỨC ĐẦU', tu: W(3, 'nhức')},
    {bt: 'thieuMau', text: 'DA XANH', tu: W(3, 'da')},
    {bt: 'khoKhe', text: 'KHÓ THỞ KHI GẮNG SỨC', tu: W(3, 'khó')},
  ];
  return (
    <Cat t={t} tu={C(3)} den={CE(3)}>
      <CanhAnh
        t={t}
        src={anh('s3-pin-yeu.png')}
        coords="anh"
        start={C(3)}
        end={CE(3)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
        to={{scale: 1.4, at: {x: 0.5, y: 0.4}}}
        glow={{x: 0.5, y: 0.46, radius: 0.18, color: DO, from: C(3), pulse: true}}
      >
        <ChuoiChip
          t={t}
          y={960}
          den={co - 0.1}
          muc={[
            {text: 'Thiếu sắt', tu: W(3, 'Thiếu')},
            {text: 'Ít huyết sắc tố', tu: W(3, 'ít')},
            {text: 'Máu chở ít oxy', tu: W(3, 'máu')},
          ]}
        />
        <DanhSach t={t} dong={dong} den={nhe - 0.1} y0={330} w={700} buoc={112} cao={98} co={40} />
        <TheNgang t={t} tu={nhe} den={E(3) + 0.2} y={960} bieuTuong="tick" text="NHẸ: CÓ THỂ CHƯA CÓ TRIỆU CHỨNG" mau={MAU.xanh} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s4: con số WHO, thanh ngang mọc theo lời ---------- */
const ThanhWho = ({t}: {t: number}) => {
  const hang = [
    {so: 30, nhan: 'Phụ nữ 15–49 tuổi', tu: W(4, '30%')},
    {so: 37, nhan: 'Phụ nữ mang thai', tu: W(4, '37%')},
    {so: 40, nhan: 'Trẻ nhỏ (6–59 tháng)', tu: W(4, '40%')},
  ];
  const rong = 840;
  return (
    <Hien t={t} tu={W(4, 'WHO')} den={W(4, 'và', 1) - 0.1} style={{position: 'absolute', left: 60, top: 340, width: 960}}>
      <The sang style={{padding: '26px 40px 30px'}}>
        <Chu style={{fontWeight: 900, fontSize: 44, color: '#fff', textAlign: 'center', marginBottom: 14}}>Thiếu máu trên thế giới</Chu>
        {hang.map((h) => {
          const p = P(t, h.tu, 0.9);
          const hien = P(t, h.tu - 0.1, 0.3);
          return (
            <div key={h.so} style={{marginTop: 18 * hien, opacity: hien, maxHeight: 140 * hien, overflow: 'hidden'}}>
              <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
                <Chu style={{fontWeight: 800, fontSize: 38, color: '#fff'}}>{h.nhan}</Chu>
                <Chu style={{fontWeight: 900, fontSize: 64, color: MAU.ham, whiteSpace: 'nowrap'}}>{`${h.so}%`}</Chu>
              </div>
              <div style={{position: 'relative', width: rong, height: 30, borderRadius: 15, background: 'rgba(255,255,255,0.18)', marginTop: 4}}>
                <div style={{position: 'absolute', left: 0, top: 0, height: 30, width: ((h.so / 50) * rong) * p, borderRadius: 15, background: MAU.ham}} />
              </div>
            </div>
          );
        })}
      </The>
    </Hien>
  );
};

const Canh4 = ({t}: {t: number}) => {
  const who = W(4, 'WHO');
  const va = W(4, 'và', 1);
  return (
    <Cat t={t} tu={C(4)} den={CE(4)}>
      <CanhAnh
        t={t}
        src={anh('s4-phu-nu-tre-em.png')}
        coords="anh"
        start={C(4)}
        end={CE(4)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
        to={{scale: 1.3, at: {x: 0.6, y: 0.5}}}
        glow={{x: 0.85, y: 0.6, radius: 0.16, color: 'rgba(255,200,120,0.5)', from: W(4, 'trẻ'), pulse: true}}
      >
        <TheNgang t={t} tu={S(4) + 0.05} den={who - 0.1} y={960} bieuTuong="thieuMau" text="THIẾU MÁU RẤT PHỔ BIẾN" />
        <ThanhWho t={t} />
        <Nguon t={t} tu={who} den={CE(4)} text="WHO" />
        <TheNgang t={t} tu={va} den={E(4) + 0.2} y={960} bieuTuong="tick" text="THIẾU SẮT: NGUYÊN NHÂN THƯỜNG GẶP" mau={MAU.vang} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s5: ai dễ thiếu sắt ---------- */
const Canh5 = ({t}: {t: number}) => {
  const dong: Dong[] = [
    {bt: 'lich', text: 'KINH NGUYỆT NHIỀU', tu: W(5, 'kinh')},
    {bt: 'nguoi', text: 'MANG THAI, CHO CON BÚ', tu: W(5, 'mang')},
    {bt: 'nguoi', text: 'TRẺ ĂN DẶM THIẾU SẮT', tu: W(5, 'trẻ')},
    {bt: 'giot', text: 'MẤT MÁU ÂM Ỉ', tu: W(5, 'mất')},
  ];
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CanhAnh
        t={t}
        src={anh('s5-an-dam.png')}
        coords="anh"
        start={C(5)}
        end={CE(5)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.3}}}
        to={{scale: 1.35, at: {x: 0.58, y: 0.36}}}
        glow={{x: 0.5, y: 0.42, radius: 0.2, color: 'rgba(255,210,150,0.45)', from: W(5, 'trẻ')}}
      >
        <Chip t={t} tu={S(5) - 0.05} den={E(5) + 0.2} text="NGƯỜI DỄ THIẾU SẮT" />
        <DanhSach t={t} dong={dong} den={E(5) + 0.2} x={60} w={820} y0={560} buoc={150} cao={110} co={42} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s6: thực phẩm giàu sắt, vitamin C, trà cà phê ---------- */
const Canh6 = ({t}: {t: number}) => {
  const cat = W(6, 'Ăn') - 0.25;
  const tra = W(6, 'Trà');
  return (
    <>
      <Cat t={t} tu={C(6)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s6-thuc-pham-giau-sat.png')}
          coords="anh"
          start={C(6)}
          end={cat}
          from={{scale: 1.2, at: {x: 0.3, y: 0.3}}}
          to={{scale: 1.2, at: {x: 0.7, y: 0.35}}}
        >
          <Chip t={t} tu={S(6) - 0.05} den={cat} text="THỰC PHẨM GIÀU SẮT" />
          <LuoiChip
            t={t}
            y={900}
            den={cat}
            muc={[
              {text: 'Thịt đỏ nạc', tu: W(6, 'thịt')},
              {text: 'Cá hồi', tu: W(6, 'cá')},
              {text: 'Trứng', tu: W(6, 'trứng')},
              {text: 'Đậu, đậu phụ', tu: W(6, 'đậu')},
              {text: 'Rau lá xanh đậm', tu: W(6, 'rau')},
            ]}
          />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(6)}>
        <CanhAnh
          t={t}
          src={anh('s6-cam-ca-chua.png')}
          coords="anh"
          start={cat}
          end={CE(6)}
          from={{scale: 1.05, at: {x: 0.4, y: 0.35}}}
          to={{scale: 1.4, at: {x: 0.55, y: 0.4}}}
          glow={{x: 0.7, y: 0.38, radius: 0.24, color: AM, from: W(6, 'cam')}}
          callouts={[
            {text: 'Cam', at: {x: 0.72, y: 0.37}, box: {x: 0.5, y: 0.22}, t: W(6, 'cam'), end: W(6, 'cà') - 0.05},
            {text: 'Cà chua', at: {x: 0.2, y: 0.47}, box: {x: 0.3, y: 0.22}, t: W(6, 'cà'), end: W(6, 'giàu') - 0.05},
          ]}
        >
          <TheChu t={t} tu={W(6, 'vitamin')} den={W(6, 'giúp') - 0.1} text="SẮT + VITAMIN C" />
          <TheNgang t={t} tu={W(6, 'giúp')} den={tra - 0.1} y={960} bieuTuong="tick" text="GIÚP HẤP THU TỐT HƠN" mau={MAU.xanh} />
          <TheNgang t={t} tu={tra} den={E(6) + 0.2} y={960} bieuTuong="coc" text="TRÀ, CÀ PHÊ SAU BỮA: NGƯỢC LẠI" mau={MAU.vang} co={44} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s7: đừng tự uống viên sắt kéo dài ---------- */
const Canh7 = ({t}: {t: number}) => {
  const can = W(7, 'Cần');
  const lieu = W(7, 'liều');
  const vien = W(7, 'Viên', 1);
  const phai = W(7, 'phải');
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh
        t={t}
        src={anh('s7-vien-sat.png')}
        coords="anh"
        start={C(7)}
        end={CE(7)}
        from={{scale: 1.1, at: {x: 0.45, y: 0.66}}}
        to={{scale: 1.4, at: {x: 0.4, y: 0.68}}}
        glow={{x: 0.32, y: 0.48, radius: 0.22, color: DO, from: W(7, 'đừng')}}
      >
        <TheNgang t={t} tu={W(7, 'đừng')} den={can - 0.1} y={960} bieuTuong="canhBao" text="KHÔNG TỰ UỐNG SẮT DÀI NGÀY" mau={MAU.do} co={44} />
        <TheNgang t={t} tu={can} den={lieu - 0.1} y={960} bieuTuong="ongNghiem" text="XÉT NGHIỆM MÁU TRƯỚC" />
        <TheNgang t={t} tu={lieu} den={vien - 0.1} y={960} bieuTuong="bacSi" text="LIỀU DO BÁC SĨ CHỈ ĐỊNH" mau={MAU.xanh} />
        <TheNgang t={t} tu={vien} den={phai - 0.1} y={960} bieuTuong="canhBao" text="VIÊN SẮT CÓ TÁC DỤNG PHỤ" mau={MAU.vang} />
        <TheNgang t={t} tu={phai} den={E(7) + 0.2} y={960} bieuTuong="nguoi" text="ĐỂ XA TẦM TAY TRẺ EM" mau={MAU.do} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: tìm nguyên nhân mất máu ---------- */
const Canh8 = ({t}: {t: number}) => {
  const thieu = W(8, 'Thiếu');
  const chua = W(8, 'Chưa');
  const dong: Dong[] = [
    {bt: 'lich', text: 'KINH NGUYỆT NHIỀU', tu: W(8, 'kinh')},
    {bt: 'bung', text: 'CHẢY MÁU ÂM Ỉ Ở DẠ DÀY, RUỘT', tu: W(8, 'chảy')},
  ];
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh
        t={t}
        src={anh('s8-xet-nghiem-mau.png')}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        from={{scale: 1.1, at: {x: 0.4, y: 0.3}}}
        to={{scale: 1.45, at: {x: 0.55, y: 0.3}}}
        glow={{x: 0.62, y: 0.3, radius: 0.2, color: 'rgba(255,170,100,0.45)', from: S(8), pulse: true}}
        callouts={[{text: 'Ống máu xét nghiệm', at: {x: 0.62, y: 0.3}, box: {x: 0.5, y: 0.2}, t: S(8) + 0.1, end: thieu - 0.1}]}
      >
        <TheNgang t={t} tu={S(8) + 0.05} den={thieu - 0.1} y={960} bieuTuong="dauHoi" text="TÌM NGUYÊN NHÂN" mau={MAU.vang} />
        <Chip t={t} tu={thieu} den={chua - 0.1} text="THIẾU SẮT THƯỜNG DO MẤT MÁU" />
        <DanhSach t={t} dong={dong} den={chua - 0.1} y0={440} w={880} buoc={130} cao={110} co={42} />
        <TheNgang t={t} tu={chua} den={E(8) + 0.2} y={960} bieuTuong="ongNghiem" text="CHƯA RÕ LÝ DO: LÀM THÊM XÉT NGHIỆM" mau={MAU.xanh} co={44} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: kết ---------- */
const Canh9 = ({t}: {t: number}) => {
  const di = W(9, 'Đi');
  const follow = W(9, 'Follow');
  return (
    <Cat t={t} tu={C(9)} den={CE(9)}>
      <CanhAnh
        t={t}
        src={anh('s1-cau-thang-met.png')}
        coords="anh"
        start={C(9)}
        end={CE(9)}
        hetCanh={CE(9) + 1}
        from={{scale: 1.3, at: {x: 0.45, y: 0.45}}}
        to={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
        glow={{x: 0.52, y: 0.04, radius: 0.34, color: 'rgba(255,225,180,0.55)', from: C(9), end: follow - 0.3}}
      >
        <TheNgang t={t} tu={S(9) + 0.05} den={di - 0.1} y={960} bieuTuong="thieuMau" text="MỆT KÉO DÀI, DA XANH" mau={MAU.vang} />
        <Chip t={t} tu={W(9, 'đừng')} den={di - 0.1} text="ĐỪNG ĐỔ LỖI CHO THỜI TIẾT" />
        <TheNgang t={t} tu={di} den={follow - 0.1} y={960} bieuTuong="bacSi" text="ĐI KHÁM, LÀM CÔNG THỨC MÁU" mau={MAU.xanh} co={44} />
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
