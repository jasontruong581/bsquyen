/* Các cảnh của V051 "Bàng quang giữ nước tiểu thế nào?" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Toạ độ nhãn/flows (coords="anh") là phân số của file ảnh 1024x1536;
   hộp nhãn `box` là phân số khung. Thẻ và nhãn là `children` của CanhAnh nên tự tắt hẳn trước khi cảnh cắt.
   Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150).
   Bốn bước (CHỨA, BÁO ĐẦY, GIỮ CỔNG, XẢ) có thanh bước ở mép trên; s9 (không tiểu được: cấp cứu) giọng trầm, không pop vui. */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Cat, Hien, MAU, Nguon, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {anh, C, CE, E, S, W} from './moc';
import {Bt, Chip, TheNgang, TheVuong} from './chung';

/** Mọi cảnh: tắt parallax (không còn xoay vòng), máy đi đều một chiều, sáng đều như trung bình bản cũ */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc sangDeu={1.45} {...p} parallax={false} tuyenTinh />;

const CAM = 'rgba(255,150,40,0.7)';
const DO = 'rgba(255,70,50,0.6)';
const VANG = '#FFC24A';
/** Cảnh 1: thẻ chữ mở đầu chiếm tới ~1,9 s, nhãn và thẻ khác chờ tới sau đó */
const SAU_MO = 2.1;

/** Thanh bốn bước ở mép trên: bước đang nói sáng hổ phách */
const BUOC = ['1 · CHỨA', '2 · BÁO ĐẦY', '3 · GIỮ CỔNG', '4 · XẢ'];
const ThanhBuoc = ({t, tu, den}: {t: number; tu: number; den: number}) => {
  const dang = t < C(4) ? 0 : t < C(5) ? 1 : t < C(7) ? 2 : 3;
  return (
    <Hien t={t} tu={tu} den={den} dy={-14} style={{position: 'absolute', left: 70, width: 850, top: SAFE.labelTop + 30, display: 'flex', gap: 12}}>
      {BUOC.map((b, i) => (
        <div
          key={b}
          style={{
            flex: 1,
            textAlign: 'center',
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 30,
            padding: '12px 0',
            borderRadius: 999,
            whiteSpace: 'nowrap',
            background: i === dang ? MAU.ham : 'rgba(26,5,10,0.78)',
            color: i === dang ? '#3a0a12' : 'rgba(255,255,255,0.6)',
            border: `3px solid ${i === dang ? MAU.ham : 'rgba(255,255,255,0.22)'}`,
            boxShadow: i === dang ? '0 0 30px rgba(255,179,71,0.45)' : '0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          {b}
        </div>
      ))}
    </Hien>
  );
};

/* ---------- s1: hook, nhịn cả buổi họp mà không rò ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh
      t={t}
      src={anh('01-bang-quang-qua-bong.png')}
      coords="anh"
      start={0}
      end={CE(1)}
      moDau
      from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.3, at: {x: 0.5, y: 0.45}}}
      glow={{x: 0.5, y: 0.38, radius: 0.3, color: CAM, from: SAU_MO, pulse: true}}
      callouts={[{text: 'Bàng quang', at: {x: 0.5, y: 0.33}, box: {x: 0.74, y: 0.3}, t: Math.max(W(1, 'Bàng'), SAU_MO), end: W(1, 'Và') - 0.1}]}
    >
      <MoDauManh t={t} text="Bàng quang giữ nước tiểu thế nào?" />
      <Chip t={t} tu={SAU_MO} den={CE(1)} text="NHỊN MÀ KHÔNG RÒ" />
      <TheNgang t={t} tu={SAU_MO} den={W(1, 'Bàng') - 0.1} y={960} bieuTuong="dongHoCat" text="CẢ BUỔI HỌP DÀI" mau={MAU.ham} />
      <TheNgang t={t} tu={Math.max(W(1, 'Bàng'), SAU_MO)} den={W(1, 'Và') - 0.1} y={960} bieuTuong="bangQuang" text="BÀNG QUANG LÀM THẾ NÀO?" mau={MAU.vang} />
      <TheNgang t={t} tu={W(1, 'Và')} den={E(1) + 0.2} y={960} bieuTuong="giot" text="XẢ XONG: NHẸ NHÕM" mau={MAU.xanh} />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: hệ tiết niệu, hai thận, hai ống dẫn niệu, một bàng quang ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CanhAnh
      t={t}
      src={anh('02-he-tiet-nieu.png')} sangDeu={0.95}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      from={{scale: 1.3, at: {x: 0.5, y: 0.6}}}
      to={{scale: 1.05, at: {x: 0.5, y: 0.5}}}
      glow={{x: 0.5, y: 0.72, radius: 0.2, color: CAM, from: C(2), pulse: true}}
      flows={[{from: {x: 0.7, y: 0.26}, to: {x: 0.53, y: 0.68}, t: W(2, 'Nước'), color: VANG, cong: 0.1}]}
      callouts={[
        {text: 'Bàng quang', at: {x: 0.5, y: 0.72}, box: {x: 0.25, y: 0.4}, t: W(2, 'Bàng'), end: W(2, 'Nước') - 0.1},
        {text: 'Thận', at: {x: 0.72, y: 0.2}, box: {x: 0.76, y: 0.3}, t: W(2, 'thận'), end: W(2, 'ống') - 0.05},
        {text: 'Ống dẫn niệu', at: {x: 0.63, y: 0.5}, box: {x: 0.76, y: 0.42}, t: W(2, 'ống'), end: E(2) + 0.2},
      ]}
    >
      <TheNgang t={t} tu={W(2, 'Bàng')} den={W(2, 'nằm') - 0.1} y={960} bieuTuong="bangQuang" text="TÚI CƠ RỖNG HÌNH QUẢ BÓNG" mau={MAU.ham} co={46} />
      <TheNgang t={t} tu={W(2, 'nằm')} den={W(2, 'Nước') - 0.1} y={960} bieuTuong="daBung" text="NẰM Ở BỤNG DƯỚI" mau={MAU.vang} />
      <TheNgang t={t} tu={W(2, 'Nước')} den={E(2) + 0.2} y={960} bieuTuong="giot" text="2 THẬN → 2 ỐNG DẪN NIỆU" mau={MAU.xanh} />
    </CanhAnh>
  </Cat>
);

/* ---------- s3: bước 1, chứa; thành giãn như bóng bay; chừng hai cốc ---------- */
const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'Cơ') - 0.15;
  return (
    <>
      <Cat t={t} tu={C(3)} den={cat}>
        <CanhAnh t={t} src={anh('09-nuoc-tieu-xuong-bang-quang.png')} sangDeu={0.8} coords="anh" start={C(3)} end={cat} from={{scale: 1.05, at: {x: 0.6, y: 0.4}}} to={{scale: 1.11, at: {x: 0.55, y: 0.5}}} callouts={[{text: 'Nước tiểu từ ống dẫn xuống', at: {x: 0.39, y: 0.61}, box: {x: 0.5, y: 0.3}, t: W(3, 'chứa'), end: cat - 0.05}]}>
          <TheNgang t={t} tu={W(3, 'Bước')} den={cat} y={960} bieuTuong="bangQuang" text="CHỨA NƯỚC TIỂU" mau={MAU.ham} />
          <ThanhBuoc t={t} tu={C(3)} den={cat} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(3)}>
        <CanhAnh
          t={t}
          src={anh('03-thanh-bang-quang-gian.png')} sangDeu={1.2}
          coords="anh"
          start={cat}
          end={CE(3)}
          from={{scale: 1.0, at: {x: 0.5, y: 0.35}}}
          to={{scale: 1.3, at: {x: 0.6, y: 0.38}}}
          callouts={[{text: 'Thành bàng quang', at: {x: 0.9, y: 0.28}, box: {x: 0.5, y: 0.4}, t: W(3, 'thành') + 0.1, end: W(3, 'Một', 1) - 0.1}]}
        >
          <TheNgang t={t} tu={W(3, 'Cơ')} den={W(3, 'thành', 1) - 0.1} y={960} bieuTuong="hitTho" text="CƠ THÀNH THẢ LỎNG" mau={MAU.xanh} />
          <TheNgang t={t} tu={W(3, 'thành', 1)} den={W(3, 'Một', 1) - 0.1} y={960} bieuTuong="bangQuang" text="THÀNH GIÃN NHƯ BÓNG BAY" mau={MAU.ham} />
          <TheNgang t={t} tu={W(3, 'Một', 1)} den={E(3) + 0.2} y={960} bieuTuong="ly" text="CHỨA ĐƯỢC CHỪNG HAI CỐC" mau={MAU.vang} />
          <Hien t={t} tu={W(3, 'hai')} den={E(3) + 0.2} dy={14} style={{position: 'absolute', left: 70, width: 300, top: 760, display: 'flex', gap: 20, justifyContent: 'center', padding: '16px 0', borderRadius: 28, background: 'rgba(26,5,10,0.78)', border: '3px solid rgba(255,255,255,0.16)'}}>
            <Bt ten="ly" size={110} color={MAU.vang} />
            <Bt ten="ly" size={110} color={MAU.vang} />
          </Hien>
          <ThanhBuoc t={t} tu={cat} den={CE(3)} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s4: bước 2, báo đầy: tín hiệu chạy từ bàng quang lên não ---------- */
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CanhAnh
      t={t}
      src={anh('04-tin-hieu-len-nao.png')} sangDeu={2.3}
      coords="anh"
      start={C(4)}
      end={CE(4)}
      from={{scale: 1.35, at: {x: 0.47, y: 0.78}}}
      to={{scale: 1.35, at: {x: 0.47, y: 0.22}}}
      glow={{x: 0.52, y: 0.52, radius: 0.18, color: CAM, from: W(4, 'tín'), pulse: true}}
      flows={[{from: {x: 0.5, y: 0.78}, to: {x: 0.47, y: 0.14}, t: W(4, 'tín'), color: VANG, cong: 0.04, dai: 1.2}]}
      callouts={[
        {text: 'Tín hiệu', at: {x: 0.52, y: 0.52}, box: {x: 0.76, y: 0.4}, t: W(4, 'tín'), end: W(4, 'não') - 0.05},
        {text: 'Não', at: {x: 0.47, y: 0.09}, box: {x: 0.76, y: 0.3}, t: W(4, 'não'), end: E(4) + 0.2},
      ]}
    >
      <ThanhBuoc t={t} tu={C(4)} den={CE(4)} />
      <TheNgang t={t} tu={W(4, 'Khi')} den={W(4, 'tín') - 0.1} y={960} bieuTuong="bangQuang" text="KHI ĐẦY DẦN" mau={MAU.ham} />
      <TheNgang t={t} tu={W(4, 'tín')} den={E(4) + 0.2} y={960} bieuTuong="nao" text="TÍN HIỆU LÊN NÃO" phu="Nhắc bạn tìm nhà vệ sinh" mau={MAU.xanh} />
    </CanhAnh>
  </Cat>
);

/* ---------- s5: bước 3, giữ cổng: cơ thắt ở cổ bàng quang và niệu đạo ---------- */
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CanhAnh
      t={t}
      src={anh('05-co-that-dong.png')} sangDeu={0.95}
      coords="anh"
      start={C(5)}
      end={CE(5)}
      from={{scale: 1.1, at: {x: 0.5, y: 0.6}}}
      to={{scale: 1.45, at: {x: 0.48, y: 0.72}}}
      glow={{x: 0.48, y: 0.73, radius: 0.18, color: CAM, from: W(5, 'cơ'), pulse: true}}
      callouts={[
        {text: 'Niệu đạo', at: {x: 0.48, y: 0.82}, box: {x: 0.78, y: 0.4}, t: W(5, 'niệu'), end: W(5, 'cơ') - 0.05},
        {text: 'Cơ thắt', at: {x: 0.48, y: 0.72}, box: {x: 0.78, y: 0.4}, t: W(5, 'cơ'), end: E(5) + 0.2},
      ]}
    >
      <ThanhBuoc t={t} tu={C(5)} den={CE(5)} />
      <TheNgang t={t} tu={W(5, 'Ở')} den={W(5, 'như') - 0.1} y={960} bieuTuong="cong" text="CƠ THẮT Ở CỔ BÀNG QUANG" mau={MAU.ham} co={46} />
      <TheNgang t={t} tu={W(5, 'như')} den={W(5, 'Chúng') - 0.1} y={960} bieuTuong="cong" text="NHƯ MỘT CÁI CỔNG" mau={MAU.vang} />
      <TheNgang t={t} tu={W(5, 'Chúng')} den={W(5, 'cho') - 0.1} y={960} bieuTuong="khien" text="SIẾT CHẶT: GIỮ NƯỚC TIỂU" mau={MAU.xanh} />
      <TheNgang t={t} tu={W(5, 'cho')} den={E(5) + 0.2} y={960} bieuTuong="nao" text="ĐẾN KHI NÃO RA LỆNH" mau={MAU.xanh} />
    </CanhAnh>
  </Cat>
);

/* ---------- s6: nhịn được cả buổi họp nhờ cánh cổng và bộ não chờ lệnh ---------- */
const Canh6 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(6)} den={CE(6)}>
    <CanhAnh
      t={t}
      src={anh('05-co-that-dong.png')} sangDeu={1.15}
      coords="anh"
      start={C(6)}
      end={CE(6)}
      from={{scale: 1.3, at: {x: 0.55, y: 0.65}}}
      to={{scale: 1.05, at: {x: 0.5, y: 0.55}}}
      glow={{x: 0.48, y: 0.72, radius: 0.16, color: CAM, from: W(6, 'cánh'), pulse: true}}
      callouts={[{text: 'Cánh cổng', at: {x: 0.48, y: 0.72}, box: {x: 0.76, y: 0.34}, t: W(6, 'cánh'), end: W(6, 'và') - 0.05}]}
    >
      <ThanhBuoc t={t} tu={C(6)} den={CE(6)} />
      <TheNgang t={t} tu={W(6, 'buổi')} den={W(6, 'nhờ') - 0.1} y={960} bieuTuong="dongHoCat" text="BUỔI HỌP DÀI: VẪN NHỊN ĐƯỢC" mau={MAU.ham} co={44} />
      <TheNgang t={t} tu={W(6, 'nhờ')} den={W(6, 'và') - 0.05} y={960} bieuTuong="cong" text="NHỜ CÁNH CỔNG NÀY" mau={MAU.vang} />
      <TheNgang t={t} tu={W(6, 'và')} den={E(6) + 0.2} y={960} bieuTuong="nao" text="VÀ NÃO BIẾT CHỜ LỆNH" mau={MAU.xanh} />
    </CanhAnh>
  </Cat>
);

/* ---------- s7: bước 4, xả: cơ thắt thả lỏng, thành co bóp, nước tiểu ra ngoài ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CanhAnh
      t={t}
      src={anh('06-co-that-mo-xa.png')} sangDeu={1.15}
      coords="anh"
      start={C(7)}
      end={CE(7)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.55}}}
      to={{scale: 1.3, at: {x: 0.5, y: 0.72}}}
      glow={{x: 0.5, y: 0.85, radius: 0.16, color: CAM, from: W(7, 'ép'), pulse: true}}
      flows={[{from: {x: 0.5, y: 0.74}, to: {x: 0.5, y: 0.93}, t: W(7, 'ép'), color: VANG, cong: 0}]}
      callouts={[
        {text: 'Cơ thắt thả lỏng', at: {x: 0.5, y: 0.72}, box: {x: 0.76, y: 0.42}, t: W(7, 'cơ'), end: W(7, 'rồi') - 0.05},
        {text: 'Thành co bóp', at: {x: 0.14, y: 0.45}, box: {x: 0.3, y: 0.3}, t: W(7, 'thành'), end: W(7, 'ép') - 0.05},
        {text: 'Ra ngoài', at: {x: 0.5, y: 0.9}, box: {x: 0.76, y: 0.4}, t: W(7, 'ép') + 0.2, end: E(7) + 0.2},
      ]}
    >
      <ThanhBuoc t={t} tu={C(7)} den={CE(7)} />
      <TheNgang t={t} tu={W(7, 'Vào')} den={W(7, 'não') - 0.1} y={960} bieuTuong="nha" text="VÀO NHÀ VỆ SINH" mau={MAU.ham} />
      <TheNgang t={t} tu={W(7, 'não')} den={W(7, 'cơ') - 0.1} y={960} bieuTuong="nao" text="NÃO RA LỆNH" mau={MAU.xanh} />
      <TheNgang t={t} tu={W(7, 'cơ')} den={W(7, 'rồi') - 0.05} y={960} bieuTuong="cong" text="CƠ THẮT THẢ LỎNG" mau={MAU.xanh} />
      <TheNgang t={t} tu={W(7, 'rồi')} den={W(7, 'ép') - 0.1} y={960} bieuTuong="bangQuang" text="THÀNH CO BÓP" mau={MAU.ham} />
      <TheNgang t={t} tu={W(7, 'ép')} den={E(7) + 0.2} y={960} bieuTuong="giot" text="ÉP NƯỚC TIỂU RA NGOÀI" mau={MAU.vang} />
    </CanhAnh>
  </Cat>
);

/* ---------- s8: bao lâu đi một lần; nhịn quá lâu thường xuyên làm yếu cơ; buồn thì nên đi ---------- */
const Canh8 = ({t}: {t: number}) => {
  const cat = W(8, 'Bạn', 1) - 0.15;
  return (
    <>
      <Cat t={t} tu={C(8)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('02-he-tiet-nieu.png')} sangDeu={0.9}
          coords="anh"
          start={C(8)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
          to={{scale: 1.25, at: {x: 0.5, y: 0.5}}}
          glow={{x: 0.72, y: 0.2, radius: 0.14, color: CAM, from: W(8, 'thận'), end: W(8, 'và') - 0.1, pulse: true}}
          callouts={[
            {text: 'Thận lọc nhanh hay chậm', at: {x: 0.72, y: 0.2}, box: {x: 0.58, y: 0.3}, t: W(8, 'thận'), end: W(8, 'và') - 0.1},
            {text: 'Chứa được bao nhiêu', at: {x: 0.5, y: 0.72}, box: {x: 0.28, y: 0.4}, t: W(8, 'bàng'), end: cat - 0.05},
          ]}
        >
          <TheNgang t={t} tu={W(8, 'Bao')} den={W(8, 'và') - 0.1} y={960} bieuTuong="dongHoCat" text="BAO LÂU ĐI MỘT LẦN" phu="Tùy thận lọc nhanh hay chậm" mau={MAU.ham} />
          <TheNgang t={t} tu={W(8, 'và')} den={cat} y={960} bieuTuong="bangQuang" text="BÀNG QUANG CHỨA BAO NHIÊU" mau={MAU.vang} co={44} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(8)}>
        <CanhAnh
          t={t}
          src={anh('07-bang-quang-qua-cang.png')} sangDeu={1.2}
          coords="anh"
          start={cat}
          end={CE(8)}
          from={{scale: 1.0, at: {x: 0.5, y: 0.5}}}
          to={{scale: 1.25, at: {x: 0.45, y: 0.55}}}
          glow={{x: 0.3, y: 0.5, radius: 0.28, color: CAM, from: W(8, 'làm'), pulse: true}}
          callouts={[{text: 'Cơ bàng quang yếu đi', at: {x: 0.15, y: 0.5}, box: {x: 0.55, y: 0.3}, t: W(8, 'yếu'), end: W(8, 'Buồn') - 0.1}]}
        >
          <Chip t={t} tu={W(8, 'nhịn')} den={W(8, 'Buồn') - 0.1} text="ĐỪNG NHỊN QUÁ LÂU" />
          <TheNgang t={t} tu={W(8, 'Bạn', 1)} den={W(8, 'làm') - 0.1} y={960} bieuTuong="dongHoCat" text="NHỊN QUÁ LÂU, THƯỜNG XUYÊN" mau={MAU.vang} co={44} />
          <TheNgang t={t} tu={W(8, 'làm')} den={W(8, 'khiến') - 0.1} y={960} bieuTuong="bangQuang" text="CƠ BÀNG QUANG YẾU ĐI" mau={MAU.ham} />
          <TheNgang t={t} tu={W(8, 'khiến')} den={W(8, 'Buồn') - 0.1} y={960} bieuTuong="giot" text="KHÓ XẢ HẾT NƯỚC TIỂU" mau={MAU.ham} />
          <TheNgang t={t} tu={W(8, 'Buồn')} den={E(8) + 0.2} y={960} bieuTuong="khien" text="BUỒN THÌ NÊN ĐI" mau={MAU.xanh} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s9: không tiểu được hoặc đau dữ dội bụng dưới: cấp cứu (giọng trầm, không pop vui) ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CanhAnh
      t={t}
      src={anh('08-dau-bung-duoi.png')} sangDeu={0.75}
      coords="anh"
      start={C(9)}
      end={CE(9)}
      hetCanh={CE(9)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.2, at: {x: 0.5, y: 0.6}}}
      glow={{x: 0.5, y: 0.62, radius: 0.24, color: DO, from: W(9, 'Không'), pulse: true}}
      callouts={[{text: 'Bụng dưới', at: {x: 0.48, y: 0.3}, box: {x: 0.76, y: 0.3}, t: W(9, 'bụng'), end: E(9) + 0.2}]}
    >
      <Chip t={t} tu={C(9) + 0.1} den={W(9, 'Không') - 0.1} text="KHI NÀO CẦN ĐI KHÁM?" />
      <TheChu t={t} tu={W(9, 'Không')} den={CE(9)} text="KHÔNG TIỂU ĐƯỢC: CẤP CỨU" size={92} />
      <TheNgang t={t} tu={W(9, 'Không')} den={W(9, 'hoặc') - 0.1} y={960} bieuTuong="giot" text="KHÔNG ĐI TIỂU ĐƯỢC" mau={MAU.do} />
      <TheNgang t={t} tu={W(9, 'hoặc')} den={CE(9)} y={960} bieuTuong="daBung" text="ĐAU DỮ DỘI Ở BỤNG DƯỚI" mau={MAU.do} />
    </CanhAnh>
  </Cat>
);

/* ---------- s10: bốn dấu hiệu nên hẹn bác sĩ sớm (lưới 2D, không ảnh AI) ---------- */
const Canh10 = ({t}: {t: number}) => {
  const the = [
    {bt: 'lua', text: 'TIỂU BUỐT', tu: W(10, 'buốt') - 0.15, x: 70, y: 540},
    {bt: 'giotDac', text: 'TIỂU RA MÁU', tu: W(10, 'ra') - 0.1, x: 520, y: 540},
    {bt: 'dauHoi', text: 'TIỂU KHÔNG HẾT', tu: W(10, 'mãi') - 0.1, x: 70, y: 770},
    {bt: 'dongHoCat', text: 'TIỂU NHIỀU LẦN', phu: 'Bất thường', tu: W(10, 'nhiều') - 0.1, x: 520, y: 770},
  ];
  const nhip = 1 + 0.05 * Math.pow(0.5 + 0.5 * Math.sin(t * 5.6), 2);
  return (
    <Cat t={t} tu={C(10)} den={CE(10)}>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 38%, #5a1226 0%, #2a0810 55%, #1a0508 100%)'}} />
      <Hien t={t} tu={C(10)} den={CE(10)} dy={0} style={{position: 'absolute', left: 0, right: SAFE.rightMargin, top: 330, display: 'flex', justifyContent: 'center', opacity: 0.12, transform: `scale(${nhip})`}}>
        <Bt ten="bangQuang" size={760} color={MAU.ham} width={2} />
      </Hien>
      <TheChu t={t} tu={W(10, 'ra') - 0.1} den={CE(10)} text="TIỂU RA MÁU: ĐI KHÁM" size={92} />
      {the.map((c, i) => (
        <TheVuong key={i} t={t} tu={c.tu} den={CE(10)} x={c.x} y={c.y} w={410} cao={210} bieuTuong={c.bt} text={c.text} phu={c.phu} co={c.text.length > 12 ? 36 : 40} sang={t >= c.tu && (i === the.length - 1 || t < the[i + 1].tu)} mau={c.bt === 'giotDac' ? MAU.do : MAU.ham} />
      ))}
      <TheNgang t={t} tu={W(10, 'hãy')} den={E(10) + 0.2} y={990} cao={140} bieuTuong="bacSi" text="HẸN GẶP BÁC SĨ SỚM" mau={MAU.xanh} />
      <Nguon t={t} tu={C(10) + 0.3} den={CE(10)} text="Cleveland Clinic, NIDDK (NIH)" />
    </Cat>
  );
};

/* ---------- s11: kết, bàng quang âm thầm giữ cổng cả ngày ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CanhAnh
      t={t}
      src={anh('01-bang-quang-qua-bong.png')}
      coords="anh"
      start={C(11)}
      end={CE(11)}
      hetCanh={E(11) + 0.5}
      from={{scale: 1.3, at: {x: 0.5, y: 0.42}}}
      to={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
      glow={{x: 0.5, y: 0.38, radius: 0.3, color: CAM, from: C(11), pulse: true}}
      callouts={[{text: 'Cổng giữ nước tiểu', at: {x: 0.5, y: 0.78}, box: {x: 0.72, y: 0.4}, t: W(11, 'giữ'), end: W(11, 'Đi') - 0.1}]}
    >
      <Chip t={t} tu={S(11) - 0.05} den={CE(11)} text="BÀNG QUANG ÂM THẦM GIỮ CỔNG" />
      <TheNgang t={t} tu={W(11, 'Đi')} den={W(11, 'Follow') - 0.1} y={960} bieuTuong="bangQuang" text="ĐI TIỂU KHI BUỒN" phu="Cách thương cơ bàng quang" mau={MAU.xanh} />
      <TheNgang t={t} tu={W(11, 'Follow')} den={E(11) + 0.2} y={960} bieuTuong="bacSi" text="FOLLOW ĐỂ HIỂU CƠ THỂ MÌNH" mau={MAU.ham} co={46} />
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
    <Canh11 t={t} />
  </>
);
