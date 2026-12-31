/* Các cảnh của V044 "Sỏi thận hình thành thế nào?" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Thẻ và nhãn là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới);
   chip kéo qua nhiều CanhAnh bọc bằng LopPhu. Toạ độ nhãn/glow/flows (coords="anh") là phân số của file ảnh 1024x1536;
   hộp nhãn `box` là phân số khung. Vùng an toàn Reels: SAFE trong src/common/layout.ts (hình y 250–1150, phụ đề từ 1150). */
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Cat, Hien, MAU, Nguon, TheChu} from '../../src/common/khuon-lai';
import {LopPhu, MoDauManh} from '../../src/common/khuon-lai-dong';
import {SAFE} from '../../src/common/layout';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {anh, C, CE, E, S, W} from './moc';
import {Bt, Chip, TheNgang, TheVuong} from './chung';

/** Mọi cảnh: tắt parallax (không còn xoay vòng), máy đi đều một chiều, sáng đều như trung bình bản cũ */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc sangDeu={1.45} {...p} parallax={false} tuyenTinh />;

const DO_NHAT = 'rgba(255,70,50,0.7)';
const DO_AM = 'rgba(255,90,60,0.75)';
const VANG = '#FFB347';

/* ---------- s1: hook, viên sỏi nhỏ ---------- */
const Canh1 = ({t}: {t: number}) => {
  const sau = 1.95; // sau câu mở đầu (MoDauManh tắt lúc 1,9 s)
  return (
    <Cat t={t} tu={C(1)} den={CE(1)}>
      <CanhAnh
        t={t}
        src={anh('s1-vien-soi-nho.png')}
        coords="anh"
        start={0}
        end={CE(1)}
        moDau
        from={{scale: 1.05, at: {x: 0.5, y: 0.42}}}
        to={{scale: 1.35, at: {x: 0.3, y: 0.4}}}
        glow={{x: 0.28, y: 0.38, radius: 0.3, color: DO_NHAT, from: 2.0}}
        callouts={[{text: 'Viên sỏi', at: {x: 0.28, y: 0.4}, box: {x: 0.66, y: 0.26}, t: Math.max(W(1, 'sỏi'), 2.1), end: W(1, 'đâu')}]}
      >
        <MoDauManh t={t} text="Sỏi bằng hạt cát: sao lại đau?" />
        <TheChu t={t} tu={Math.max(W(1, 'hạt') - 0.1, sau)} den={W(1, 'Nó') - 0.1} text="BẰNG HẠT CÁT" />
        <TheNgang t={t} tu={Math.max(W(1, 'cơn'), sau)} den={W(1, 'Nó') - 0.15} y={960} bieuTuong="tiaChop" text="ĐAU NHÓI" phu="Từng đợt" mau={MAU.do} />
        <TheNgang t={t} tu={W(1, 'Nó')} den={W(1, 'Mình') - 0.15} y={960} bieuTuong="dauHoi" text="NÓ TỪ ĐÂU RA?" />
        <TheNgang t={t} tu={W(1, 'Mình')} den={E(1) + 0.2} y={960} bieuTuong="thanKhoe" text="CHUI VÀO THẬN" phu="Xem sỏi hình thành" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2: Bước 1, thận lọc máu, khoáng chất trong nước tiểu ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'Trong') - 0.2;
  const thap = W(2, 'Ở');
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s2-than-cat-doc.png')}
          coords="anh"
          start={C(2)}
          end={cat}
          from={{scale: 1.2, at: {x: 0.5, y: 0.35}}}
          to={{scale: 1.36, at: {x: 0.5, y: 0.4}}}
          glow={{x: 0.45, y: 0.4, radius: 0.2, color: DO_NHAT, from: W(2, 'lọc') - 0.1, end: cat}}
          callouts={[
            {text: 'Thận', at: {x: 0.74, y: 0.27}, box: {x: 0.72, y: 0.22}, t: W(2, 'thận'), end: cat - 0.1},
            {text: 'Nước tiểu', at: {x: 0.31, y: 0.7}, box: {x: 0.64, y: 0.5}, t: W(2, 'nước'), end: cat - 0.1},
          ]}
          flows={[
            {from: {x: 0.1, y: 0.28}, to: {x: 0.42, y: 0.38}, t: W(2, 'lọc') - 0.1, end: W(2, 'nước'), color: '#ff6a5c', cong: 0.12},
            {from: {x: 0.42, y: 0.5}, to: {x: 0.31, y: 0.76}, t: W(2, 'nước') + 0.1, end: cat - 0.05, color: VANG, cong: -0.15},
          ]}
        >
          <TheNgang t={t} tu={W(2, 'lọc')} den={W(2, 'nước') + 0.9} y={940} bieuTuong="giot" text="LỌC MÁU" phu="Thận tạo ra nước tiểu" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('s2-nuoc-tieu-khoang-chat.png')}
          coords="anh"
          start={cat}
          end={CE(2)}
          from={{scale: 1.1, at: {x: 0.35, y: 0.4}}}
          to={{scale: 1.3, at: {x: 0.65, y: 0.4}}}
          glow={{x: 0.78, y: 0.25, radius: 0.16, color: 'rgba(255,200,90,0.55)', from: W(2, 'khoáng'), end: thap}}
          callouts={[{text: 'Khoáng chất', at: {x: 0.78, y: 0.25}, box: {x: 0.4, y: 0.24}, t: W(2, 'khoáng'), end: thap - 0.1}]}
        >
          {/* ba khoáng chất hiện lần lượt, rồi nhường chỗ cho thẻ "mức thấp" */}
          <TheVuong t={t} tu={W(2, 'canxi')} den={thap - 0.1} x={70} y={880} w={270} cao={220} bieuTuong="hatPhan" text="Canxi" co={42} />
          <TheVuong t={t} tu={W(2, 'oxalate')} den={thap - 0.1} x={365} y={880} w={270} cao={220} bieuTuong="tinhThe" text="Oxalate" co={42} />
          <TheVuong t={t} tu={W(2, 'phosphorus')} den={thap - 0.1} x={660} y={880} w={270} cao={220} bieuTuong="binhThi" text="Phosphorus" co={38} />
          <TheNgang t={t} tu={thap} den={E(2) + 0.2} y={900} bieuTuong="khien" text="Ở MỨC THẤP: KHÔNG SAO" phu="Chưa gây vấn đề" mau={MAU.xanh} />
        </CanhAnh>
      </Cat>
      <LopPhu t={t} den={CE(2)}>
        <Chip t={t} tu={S(2) - 0.05} den={CE(2)} text="BƯỚC 1: KHOÁNG CHẤT TRONG NƯỚC TIỂU" />
      </LopPhu>
    </>
  );
};

/* ---------- s3: Bước 2, kết lại thành hạt cứng ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CanhAnh
      t={t}
      src={anh('s3-ket-lai-thanh-hat.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      from={{scale: 1.05, at: {x: 0.45, y: 0.4}}}
      to={{scale: 1.35, at: {x: 0.68, y: 0.42}}}
      glow={{x: 0.69, y: 0.4, radius: 0.28, color: DO_NHAT, from: W(3, 'chúng')}}
      callouts={[{text: 'Hạt cứng', at: {x: 0.7, y: 0.42}, box: {x: 0.3, y: 0.36}, t: W(3, 'hạt'), end: E(3)}]}
      flows={[{from: {x: 0.14, y: 0.3}, to: {x: 0.64, y: 0.4}, t: W(3, 'chúng') - 0.2, end: W(3, 'hạt'), color: VANG, cong: -0.15}]}
    >
      <Chip t={t} tu={S(3) - 0.05} den={CE(3)} text="BƯỚC 2: KẾT LẠI THÀNH HẠT CỨNG" />
      <TheNgang t={t} tu={W(3, 'khi')} den={W(3, 'chúng') - 0.1} y={940} bieuTuong="binhThi" text="KHOÁNG CHẤT LÊN QUÁ CAO" mau={MAU.vang} co={46} />
      <TheNgang t={t} tu={W(3, 'chúng')} den={W(3, 'hạt') - 0.1} y={940} bieuTuong="hatPhan" text="KẾT LẠI VỚI NHAU" />
      <TheNgang t={t} tu={W(3, 'hạt')} den={E(3) + 0.2} y={940} bieuTuong="vienSoi" text="HẠT CỨNG NHƯ ĐÁ" mau={MAU.ham} />
    </CanhAnh>
  </Cat>
);

/* ---------- s4: Bước 3, lớn dần (lia dọc theo ba cỡ) ---------- */
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CanhAnh
      t={t}
      src={anh('s4-ba-co-soi.png')}
      coords="anh"
      start={C(4)}
      end={CE(4)}
      from={{scale: 1.4, at: {x: 0.55, y: 0.2}}}
      to={{scale: 1.4, at: {x: 0.55, y: 0.52}}}
      callouts={[
        {text: 'Hạt cát', at: {x: 0.59, y: 0.15}, box: {x: 0.25, y: 0.3}, t: W(4, 'cát'), end: W(4, 'đậu')},
        {text: 'Hạt đậu', at: {x: 0.62, y: 0.31}, box: {x: 0.25, y: 0.45}, t: W(4, 'đậu'), end: W(4, 'golf') - 0.1},
        {text: 'Bóng golf', at: {x: 0.73, y: 0.56}, box: {x: 0.3, y: 0.4}, t: W(4, 'golf')},
      ]}
      flows={[{from: {x: 0.4, y: 0.14}, to: {x: 0.4, y: 0.62}, t: W(4, 'lớn'), end: W(4, 'cát') + 0.2, color: VANG, cong: 0.12}]}
    >
      <Chip t={t} tu={S(4) - 0.05} den={CE(4)} text="BƯỚC 3: LỚN DẦN" />
      <TheNgang t={t} tu={W(4, 'hạt')} den={W(4, 'Có') - 0.1} y={960} bieuTuong="mui" text="HẠT LỚN DẦN" mau={MAU.vang} />
      <TheNgang t={t} tu={W(4, 'Có')} den={W(4, 'hiếm') - 0.1} y={960} bieuTuong="vienSoi" text="BÉ NHƯ HẠT CÁT, TO BẰNG HẠT ĐẬU" co={42} />
      <TheNgang t={t} tu={W(4, 'hiếm')} den={E(4) + 0.2} y={960} bieuTuong="dauHoi" text="HIẾM HƠN: BẰNG QUẢ BÓNG GOLF" co={42} mau={MAU.do} />
    </CanhAnh>
  </Cat>
);

/* ---------- s5: bốn loại sỏi (lưới 2D trên nền mờ) rồi sỏi canxi (ảnh) ---------- */
const Canh5 = ({t}: {t: number}) => {
  const cat = W(5, 'Nghe') - 0.25;
  const pho = W(5, 'Phổ');
  const loai = [
    {bt: 'hatPhan', ten: 'CANXI', tu: W(5, 'canxi'), x: 80, y: 440},
    {bt: 'binhThi', ten: 'AXIT URIC', tu: W(5, 'axit'), x: 520, y: 440},
    {bt: 'tinhThe', ten: 'STRUVITE', tu: W(5, 'struvite'), x: 80, y: 770},
    {bt: 'kimCuong', ten: 'CYSTINE', tu: W(5, 'cystine'), x: 520, y: 770},
  ];
  return (
    <>
      <Cat t={t} tu={C(5)} den={cat}>
        <CanhAnh t={t} src={anh('s5-soi-canxi.png')} coords="anh" start={C(5)} end={cat} from={{scale: 1.35, at: {x: 0.42, y: 0.4}}} to={{scale: 1.5, at: {x: 0.6, y: 0.45}}} dim={0.45} blur={4} sangDeu={1.3}>
          <Chip t={t} tu={S(5)} den={cat} text="4 LOẠI SỎI CHÍNH" />
          {loai.map((l, i) => (
            <TheVuong key={i} t={t} tu={l.tu - 0.05} den={cat} x={l.x} y={l.y} bieuTuong={l.bt} text={l.ten} sang={i === 0 && t >= pho} mau={i === 0 && t >= pho ? MAU.vang : MAU.ham} phu={i === 0 && t >= pho ? 'PHỔ BIẾN NHẤT' : undefined} />
          ))}
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(5)}>
        <CanhAnh
          t={t}
          src={anh('s5-soi-canxi.png')}
          coords="anh"
          start={cat}
          end={CE(5)}
          from={{scale: 1.05, at: {x: 0.5, y: 0.42}}}
          to={{scale: 1.3, at: {x: 0.5, y: 0.4}}}
          glow={{x: 0.5, y: 0.55, radius: 0.3, color: 'rgba(255,140,60,0.5)', from: cat + 0.4}}
          callouts={[{text: 'Sỏi canxi', at: {x: 0.62, y: 0.28}, box: {x: 0.74, y: 0.46}, t: cat + 0.2, end: W(5, 'nhưng') - 0.1}]}
        >
          <TheChu t={t} tu={W(5, 'nhưng') - 0.1} den={W(5, 'còn') - 0.2} text="CANXI KHÔNG PHẢI THỦ PHẠM" />
          <TheNgang t={t} tu={W(5, 'Canxi', 3)} den={E(5) + 0.2} y={940} bieuTuong="khien" text="CANXI VỪA ĐỦ: CHẶN CHẤT GÂY SỎI" co={44} mau={MAU.xanh} />
          <Nguon t={t} tu={W(5, 'nhưng')} den={E(5) + 0.2} text="NIDDK" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s6: Bước 4, đi xuống đường tiểu rồi sỏi kẹt ---------- */
const Canh6 = ({t}: {t: number}) => {
  const cat = W(6, 'Viên', 1) - 0.3;
  return (
    <>
      <Cat t={t} tu={C(6)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s6-duong-tiet-nieu.png')}
          coords="anh"
          start={C(6)}
          end={cat}
          from={{scale: 1.15, at: {x: 0.5, y: 0.2}}}
          to={{scale: 1.15, at: {x: 0.5, y: 0.55}}}
          callouts={[
            {text: 'Niệu quản', at: {x: 0.64, y: 0.5}, box: {x: 0.3, y: 0.38}, t: W(6, 'đường'), end: W(6, 'ra') - 0.1},
            {text: 'Bàng quang', at: {x: 0.5, y: 0.68}, box: {x: 0.76, y: 0.45}, t: W(6, 'ra'), end: cat - 0.1},
          ]}
          flows={[{from: {x: 0.76, y: 0.28}, to: {x: 0.52, y: 0.72}, t: C(6) + 0.5, end: cat - 0.05, color: VANG, cong: 0.1}]}
        >
          <TheNgang t={t} tu={W(6, 'Viên')} den={cat} y={960} bieuTuong="tick" text="VIÊN NHỎ: CÓ THỂ TỰ RA" phu="Ít hoặc không đau" mau={MAU.xanh} co={46} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(6)}>
        <CanhAnh
          t={t}
          src={anh('s6-soi-ket-nieu-quan.png')}
          coords="anh"
          start={cat}
          end={CE(6)}
          from={{scale: 1.12, at: {x: 0.4, y: 0.4}}}
          to={{scale: 1.43, at: {x: 0.5, y: 0.48}}}
          glow={{x: 0.56, y: 0.48, radius: 0.22, color: DO_NHAT, from: W(6, 'mắc')}}
          callouts={[{text: 'Sỏi kẹt', at: {x: 0.56, y: 0.48}, box: {x: 0.76, y: 0.5}, t: W(6, 'mắc'), end: E(6)}]}
          flows={[{from: {x: 0.45, y: 0.16}, to: {x: 0.54, y: 0.42}, t: W(6, 'chặn') - 0.1, end: W(6, 'đau', 1), color: VANG, cong: 0.08}]}
        >
          <TheNgang t={t} tu={W(6, 'chặn')} den={W(6, 'đau', 1) - 0.1} x={300} w={650} y={380} bieuTuong="giot" text="CHẶN DÒNG NƯỚC TIỂU" co={42} mau={MAU.vang} />
          <TheNgang t={t} tu={W(6, 'đau', 1)} den={E(6) + 0.2} x={300} w={650} y={380} bieuTuong="tiaChop" text="ĐAU NHÓI TỪNG ĐỢT" phu="Lưng · hông · bụng dưới" co={42} mau={MAU.do} />
        </CanhAnh>
      </Cat>
      <LopPhu t={t} den={CE(6)}>
        <Chip t={t} tu={S(6) - 0.05} den={CE(6)} text="BƯỚC 4: ĐI XUỐNG ĐƯỜNG TIỂU" />
      </LopPhu>
    </>
  );
};

/* ---------- s7: dấu hiệu cần đi khám ngay (giọng trấn an, chỉ một tiếng thump nhẹ) ---------- */
const Canh7 = ({t}: {t: number}) => {
  const kham = W(7, 'thì') - 0.1;
  const dau = [
    {bt: 'tiaChop', ten: 'ĐAU DỮ DỘI', tu: W(7, 'Đau'), x: 70, y: 380, mau: MAU.do},
    {bt: 'giotDac', ten: 'TIỂU RA MÁU', tu: W(7, 'tiểu'), x: 520, y: 380, mau: MAU.do},
    {bt: 'matNon', ten: 'BUỒN NÔN', tu: W(7, 'buồn'), x: 70, y: 710, mau: MAU.ham},
    {bt: 'nhietKe', ten: 'SỐT / ỚN LẠNH', tu: W(7, 'sốt'), x: 520, y: 710, mau: MAU.vang},
  ];
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh t={t} src={anh('s7-dau-lung-hong.png')} coords="anh" start={C(7)} end={CE(7)} from={{scale: 1.0, at: {x: 0.5, y: 0.5}}} to={{scale: 1.18, at: {x: 0.55, y: 0.5}}} glow={{x: 0.55, y: 0.47, radius: 0.24, color: DO_AM, from: S(7) + 0.5}} dim={0.25}>
        <Chip t={t} tu={S(7) - 0.05} den={kham} text="DẤU HIỆU CẦN LƯU Ý" />
        {dau.map((d, i) => (
          <TheVuong key={i} t={t} tu={d.tu - 0.05} den={kham} x={d.x} y={d.y} w={410} cao={290} bieuTuong={d.bt} text={d.ten} mau={d.mau} sang={t >= d.tu && (i === dau.length - 1 || t < dau[i + 1].tu)} co={44} />
        ))}
        <TheChu t={t} tu={W(7, 'khám') - 0.15} den={E(7) + 0.15} text="ĐI KHÁM NGAY" />
        <TheNgang t={t} tu={W(7, 'khám') - 0.1} den={E(7) + 0.15} y={900} bieuTuong="bacSi" text="ĐỪNG CHỜ" phu="Nhất là khi kèm sốt hoặc ớn lạnh" mau={MAU.xanh} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: phòng sỏi: uống đủ nước, bớt mặn, đạm động vật, hỏi bác sĩ ---------- */
const Canh8 = ({t}: {t: number}) => {
  const man = W(8, 'Ăn') - 0.1;
  const hoi = W(8, 'Muốn') - 0.1;
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh
        t={t}
        src={anh('s8-ly-nuoc.png')}
        coords="anh"
        start={C(8)}
        end={CE(8)}
        from={{scale: 1.0, at: {x: 0.5, y: 0.5}}}
        to={{scale: 1.2, at: {x: 0.4, y: 0.55}}}
        dim={t >= man ? 0.5 : 0}
        glow={{x: 0.7, y: 0.3, radius: 0.22, color: 'rgba(255,90,70,0.5)', from: W(8, 'nước') + 0.4, end: man}}
        callouts={[{text: 'Nước lọc', at: {x: 0.31, y: 0.57}, box: {x: 0.72, y: 0.7}, t: W(8, 'nước'), end: man - 0.1}]}
        flows={[{from: {x: 0.31, y: 0.56}, to: {x: 0.68, y: 0.32}, t: W(8, 'nước') + 0.3, end: man - 0.05, color: VANG, cong: -0.2}]}
      >
        <Chip t={t} tu={S(8) - 0.05} den={W(8, 'nước') - 0.35} text="PHÒNG SỎI" />
        <Chip t={t} tu={man} den={CE(8)} text="PHÒNG SỎI" />
        <TheChu t={t} tu={W(8, 'nước') - 0.3} den={man - 0.1} text="UỐNG ĐỦ NƯỚC" />
        <TheNgang t={t} tu={W(8, 'chủ')} den={man - 0.1} y={960} bieuTuong="giot" text="CHỦ YẾU LÀ NƯỚC LỌC" phu="Việc quan trọng nhất" mau={MAU.xanh} />
        <TheNgang t={t} tu={W(8, 'mặn')} den={hoi} y={400} bieuTuong="muoi" text="ĂN BỚT MẶN" phu="Giúp giảm nguy cơ" />
        <TheNgang t={t} tu={W(8, 'đạm')} den={hoi} y={620} bieuTuong="thit" text="ĐẠM ĐỘNG VẬT" phu="Đừng ăn quá nhiều" mau={MAU.vang} />
        <TheNgang t={t} tu={hoi} den={E(8) + 0.2} y={470} bieuTuong="bacSi" text="HỎI BÁC SĨ" phu="Nên uống bao nhiêu là đủ?" mau={MAU.xanh} cao={190} co={64} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: số liệu Mỹ, rồi câu kết ---------- */
const Canh9 = ({t}: {t: number}) => {
  const cc = useCoChu();
  const nam = W(9, '11%');
  const nu = W(9, '6%');
  const cao = 380;
  const day = 960;
  const cot = [
    {ten: 'ĐÀN ÔNG', so: '11%', v: 11, tu: nam, x: 230, mau: MAU.ham},
    {ten: 'PHỤ NỮ', so: '6%', v: 6, tu: nu, x: 580, mau: MAU.xanh},
  ];
  return (
    <Cat t={t} tu={C(9)} den={CE(9)}>
      <CanhAnh t={t} src={anh('s1-vien-soi-nho.png')} coords="anh" start={C(9)} end={CE(9)} from={{scale: 1.5, at: {x: 0.38, y: 0.4}}} to={{scale: 1.14, at: {x: 0.535, y: 0.46}}} dim={0.62} blur={5}>
        <Chip t={t} tu={S(9)} den={CE(9)} text="SỎI THẬN KHÁ THƯỜNG GẶP" />
        <Hien t={t} tu={W(9, 'Ở')} den={CE(9)} style={{position: 'absolute', left: 70, right: SAFE.rightMargin - 30, top: 372, textAlign: 'center'}}>
          <Chu style={{fontFamily: FONT, fontWeight: 800, fontSize: cc(40), color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,0.7)', lineHeight: 1.25}}>Ở Mỹ, từng bị ít nhất một lần trong đời</Chu>
        </Hien>
        {cot.map((c, i) => {
          const p = P(t, c.tu, 0.9);
          const h = (c.v / 11) * cao * p;
          return (
            <div key={i}>
              <Hien t={t} tu={c.tu} den={CE(9)} dy={10} style={{position: 'absolute', left: c.x - 40, width: 300, top: day - (c.v / 11) * cao - 125, textAlign: 'center'}}>
                <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 96, color: c.mau, lineHeight: 1, textShadow: '0 4px 18px rgba(0,0,0,0.7)'}}>{c.so}</div>
              </Hien>
              {t >= c.tu && <div style={{position: 'absolute', left: c.x, width: 220, top: day - h, height: h, borderRadius: '24px 24px 0 0', background: `linear-gradient(180deg, ${c.mau}, rgba(255,255,255,0.18))`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}} />}
              <Hien t={t} tu={c.tu} den={CE(9)} dy={0} style={{position: 'absolute', left: c.x - 40, width: 300, top: day + 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                <Bt ten="nguoi" size={64} color="#fff" />
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: '#fff'}}>{c.ten}</div>
              </Hien>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 150, width: 680, top: day, height: 4, background: 'rgba(255,255,255,0.5)'}} />
        <Nguon t={t} tu={nam} den={CE(9)} text="NIDDK (Mỹ)" />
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
