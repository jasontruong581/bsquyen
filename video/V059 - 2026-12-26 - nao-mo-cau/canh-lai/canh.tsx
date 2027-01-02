/* Các cảnh của V059 "Viêm màng não do não mô cầu: ban xuất huyết và thử bằng ly" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một hàm nhận `t` (giây tuyệt đối), bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts, nên video.tsx chỉ liệt kê cảnh theo thứ tự.
   Thẻ và nhãn của cảnh là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới); thẻ trải qua nhiều cảnh bọc bằng LopPhu.
   Toạ độ nhãn/glow (coords="anh") đọc thẳng trên file ảnh 1024x1536: x, y là phân số của ảnh; hộp nhãn `box` là phân số khung. Vùng an toàn: SAFE trong src/common/layout.ts.
   Vùng nghiêm quanh "tử vong" (s7, s8): ảnh tĩnh nhịp chậm, không thẻ mới, không SFX vui. */
import {CanhAnh, type CameraPose, type Point} from '../../src/common/canh-anh';
import {Chu} from '../../src/common/chu-the';
import {BieuTuong} from '../../src/common/bieu-tuong';
import {Cat, DanhSachTick, Hien, MAU, Nguon, The, TheChu, Vien} from '../../src/common/khuon-lai';
import {LopPhu, MoDauManh} from '../../src/common/khuon-lai-dong';
import {SAFE} from '../../src/common/layout';
import {anh, C, CE, E, S, W} from './moc';

const DO_NHAT = 'rgba(255,90,70,0.6)';
const VANG = 'rgba(255,210,90,0.6)';
const PARALLAX = false;

/** Máy: đẩy vào ('vao') hoặc lùi ra ('ra') `d` mức phóng, lia ngang nhẹ quanh điểm `at` (phân số file ảnh) */
const may = (huong: 'vao' | 'ra', at: Point, d = 0.5, lia = 0.05): {from: CameraPose; to: CameraPose} => {
  const lo = 1.1;
  const nho = {scale: lo, at: {x: at.x - lia, y: at.y}};
  const lon = {scale: lo + d, at: {x: at.x + lia, y: at.y + lia * 0.5}};
  return huong === 'vao' ? {from: nho, to: lon} : {from: lon, to: nho};
};

/** Chip ở đầu khung, giữ từ `tu` đến `den` */
const Chip = ({t, tu, den, text, so, co = 46, y = SAFE.labelTop + 30}: {t: number; tu: number; den: number; text: string; so?: number; co?: number; y?: number}) => (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}>
    <Vien so={so} text={text} style={{fontSize: co}} />
  </Hien>
);

/* ---------- s1: đốm tím trên da, mở đầu mạnh ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh t={t} src={anh('01-dom-tim-tren-da.png')} coords="anh" start={0} end={CE(1)} moDau parallax={PARALLAX} {...may('ra', {x: 0.5, y: 0.25})} glow={{x: 0.67, y: 0.31, radius: 0.2, color: DO_NHAT, from: 3.0}}>
      <MoDauManh t={t} text="Đốm tím không mất đi?" />
      <Chip t={t} tu={2.1} den={E(1) + 0.1} text="ĐỐM TÍM KHÔNG MẤT" />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: vi khuẩn ở mũi họng ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CanhAnh
      t={t}
      src={anh('02-vi-khuan-mui-hong.png')}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.5, y: 0.25})}
      glow={{x: 0.57, y: 0.35, radius: 0.2, color: VANG, from: W(2, 'mang')}}
      callouts={[{text: 'Mũi họng', at: {x: 0.5, y: 0.28}, box: {x: 0.5, y: 0.5}, t: W(2, 'mũi') - 0.1, end: W(2, 'Nó') - 0.1}]}
    >
      <Chip t={t} tu={W(2, 'Khoảng') - 0.1} den={W(2, 'Nó') - 0.1} text="KHOẢNG 1/10 NGƯỜI MANG" co={42} />
      <Chip t={t} tu={W(2, 'Nó') - 0.05} den={E(2) + 0.1} text="LÂY QUA DỊCH HÔ HẤP" />
      <Nguon t={t} tu={W(2, 'Khoảng')} den={W(2, 'Nó') - 0.1} text="CDC" />
    </CanhAnh>
  </Cat>
);

/* ---------- s3: vào máu rồi lên màng não ---------- */
const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'màng') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(3)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('03-vi-khuan-vao-mau.png')}
          coords="anh"
          start={C(3)}
          end={cat}
          parallax={PARALLAX}
          {...may('vao', {x: 0.5, y: 0.25}, 0.4)}
          callouts={[{text: 'Vi khuẩn trong máu', at: {x: 0.58, y: 0.4}, box: {x: 0.45, y: 0.5}, t: C(3) + 0.15}]}
        />
      </Cat>
      <Cat t={t} tu={cat} den={CE(3)}>
        <CanhAnh
          t={t}
          src={anh('04-mang-nao-viem.png')}
          coords="anh"
          start={cat}
          end={CE(3)}
          parallax={PARALLAX}
          {...may('ra', {x: 0.5, y: 0.25}, 0.35)}
          callouts={[{text: 'Màng não', at: {x: 0.6, y: 0.1}, box: {x: 0.5, y: 0.5}, t: W(3, 'màng'), end: W(3, 'bệnh') + 0.6}]}
        />
      </Cat>
      <LopPhu t={t} den={CE(3) - 0.05}>
        <Chip t={t} tu={W(3, 'chỉ') - 0.1} den={CE(3) - 0.05} text="CHỈ TRONG VÀI GIỜ" />
      </LopPhu>
    </>
  );
};

/* ---------- s4: dấu hiệu dễ nhầm với cúm ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cat = W(4, 'Tay') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(4)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('05-co-cung-dau-nhuc.png')}
          coords="anh"
          start={C(4)}
          end={cat}
          parallax={PARALLAX}
          {...may('vao', {x: 0.5, y: 0.3})}
          glow={{x: 0.5, y: 0.3, radius: 0.22, color: DO_NHAT, from: W(4, 'cứng') - 0.2}}
          callouts={[{text: 'Cứng gáy', at: {x: 0.5, y: 0.3}, box: {x: 0.75, y: 0.5}, t: W(4, 'cứng'), end: W(4, 'cứng') + 1.6}]}
        >
          <Chip t={t} tu={W(4, 'sốt') - 0.2} den={cat} text="SỐT · ĐAU ĐẦU · CỨNG GÁY" co={40} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(4)}>
        <CanhAnh t={t} src={anh('06-tay-chan-lanh-tim.png')} coords="anh" start={cat} end={CE(4)} parallax={PARALLAX} {...may('vao', {x: 0.45, y: 0.35})}>
          <Chip t={t} tu={cat + 0.05} den={W(4, 'ban') - 0.1} text="TAY CHÂN LẠNH · THỞ NHANH" co={40} />
          <Chip t={t} tu={W(4, 'ban') - 0.05} den={E(4) + 0.1} text="BAN ĐỎ TÍM ĐẾN MUỘN HƠN" co={40} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s5: thử bằng ly, rồi da sẫm màu ---------- */
const Canh5 = ({t}: {t: number}) => {
  const cat = W(5, 'Da') - 0.3;
  const the = W(5, 'Vết') - 0.1;
  return (
    <>
      <Cat t={t} tu={C(5)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('07-thu-bang-ly.png')}
          coords="anh"
          start={C(5)}
          end={cat}
          parallax={PARALLAX}
          {...may('vao', {x: 0.55, y: 0.3}, 0.4)}
          callouts={[
            {text: 'Ly thủy tinh', at: {x: 0.66, y: 0.28}, box: {x: 0.35, y: 0.55}, t: W(5, 'ly'), end: W(5, 'Vết') - 0.1},
            {text: 'Vết ban', at: {x: 0.52, y: 0.36}, box: {x: 0.35, y: 0.55}, t: W(5, 'vết') + 0.0, end: the - 0.1},
          ]}
        >
          <Chip t={t} tu={W(5, 'Thử') - 0.1} den={the - 0.1} text="THỬ BẰNG LY THỦY TINH" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(5)}>
        <CanhAnh
          t={t}
          src={anh('08-ban-tren-da-sam-mau.png')}
          coords="anh"
          start={cat}
          end={CE(5)}
          parallax={PARALLAX}
          {...may('vao', {x: 0.5, y: 0.37})}
          callouts={[{text: 'Lòng bàn tay', at: {x: 0.5, y: 0.37}, box: {x: 0.5, y: 0.55}, t: W(5, 'lòng') - 0.25}]}
        >
          <Chip t={t} tu={cat + 0.05} den={W(5, 'lòng') - 0.1} text="DA SẪM MÀU: KHÓ THẤY HƠN" co={40} />
        </CanhAnh>
      </Cat>
      {/* thẻ lớn #1 trải qua hai ảnh: giữ ≥ 2,5 giây */}
      <LopPhu t={t} den={the + 2.7}>
        <TheChu t={t} tu={the} den={the + 2.7} text="ĐỐM TÍM KHÔNG MẤT KHI ẤN" />
      </LopPhu>
    </>
  );
};

/* ---------- s6: đừng chờ có ban, dấu hiệu ở trẻ nhỏ ---------- */
const Canh6 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(6)} den={CE(6)}>
    <CanhAnh t={t} src={anh('09-binh-sua-khong-bu.png')} coords="anh" start={C(6)} end={CE(6)} parallax={PARALLAX} dim={0.25} {...may('vao', {x: 0.5, y: 0.3}, 0.4)}>
      <Chip t={t} tu={W(6, 'Ban') - 0.1} den={W(6, 'Trẻ') - 0.1} text="ĐỪNG CHỜ CÓ BAN" />
      <Hien t={t} tu={W(6, 'Trẻ') - 0.1} den={E(6) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Trẻ nhỏ: đi viện ngay"
          x={60}
          y={400}
          w={860}
          co={42}
          mau="do"
          dong={[
            {text: 'Bỏ bú, quấy khóc', t: W(6, 'bỏ')},
            {text: 'Người mềm nhũn', t: W(6, 'mềm')},
            {text: 'Thóp phồng', t: W(6, 'thóp')},
          ]}
        />
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s7: vùng nghiêm, ảnh tĩnh nhịp chậm, không thẻ mới ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CanhAnh t={t} src={anh('12-truyen-khang-sinh.png')} coords="anh" start={C(7)} end={CE(7)} parallax={PARALLAX} {...may('vao', {x: 0.55, y: 0.25}, 0.3)}>
      <Nguon t={t} tu={W(7, 'khoảng')} den={E(7)} text="CDC (Hoa Kỳ)" />
    </CanhAnh>
  </Cat>
);

/* ---------- s8: tin tốt, đã có vắc xin ---------- */
const Canh8 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(8)} den={CE(8)}>
    <CanhAnh
      t={t}
      src={anh('10-vac-xin-ong-tiem.png')}
      coords="anh"
      start={C(8)}
      end={CE(8)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.43, y: 0.32})}
      glow={{x: 0.43, y: 0.3, radius: 0.22, color: 'rgba(160,210,255,0.45)', from: W(8, 'đã')}}
      callouts={[{text: 'Lọ vắc xin', at: {x: 0.43, y: 0.3}, box: {x: 0.6, y: 0.5}, t: W(8, 'vắc'), end: W(8, 'vắc') + 1.6}]}
    >
      {/* Chip vui tắt trước "tử vong" (W 'tử' ≈ 58,9 s) hơn 1 s và chỉ hiện lại sau khi câu ấy đã đọc xong */}
      <Chip t={t} tu={W(8, 'Tin') - 0.05} den={W(8, 'sớm') + 0.1} text="TIN TỐT" />
      <Chip t={t} tu={W(8, 'đã') + 0.05} den={W(8, 'Ở') - 0.1} text="ĐÃ CÓ VẮC XIN" />
      <Chip t={t} tu={W(8, 'Ở') - 0.05} den={W(8, 'mỗi') - 0.1} text="VIỆT NAM CÓ: NHÓM A, B, C, Y, W-135" co={38} />
        <Nguon t={t} tu={W(8, 'Ở')} den={E(8)} text="VnExpress (Viện Pasteur TP.HCM)" />
      <Chip t={t} tu={W(8, 'mỗi') - 0.05} den={E(8) + 0.1} text="MỖI LOẠI: MỘT SỐ NHÓM" co={42} />
    </CanhAnh>
  </Cat>
);

/* ---------- s9: hỏi bác sĩ về vắc xin ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CanhAnh t={t} src={anh('10-vac-xin-ong-tiem.png')} coords="anh" start={C(9)} end={CE(9)} parallax={PARALLAX} {...may('vao', {x: 0.72, y: 0.35}, 0.55)}>
      <Chip t={t} tu={W(9, 'không') - 0.1} den={W(9, 'Hỏi') - 0.1} text="KHÔNG PHÒNG ĐƯỢC MỌI CA" co={42} />
      <Chip t={t} tu={W(9, 'Hỏi') - 0.05} den={E(9) + 0.1} text="HỎI BÁC SĨ VỀ VẮC XIN" />
    </CanhAnh>
  </Cat>
);

/* ---------- s10: người tiếp xúc gần ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CanhAnh t={t} src={anh('02-vi-khuan-mui-hong.png')} coords="anh" start={C(10)} end={CE(10)} parallax={PARALLAX} dim={0.35} {...may('ra', {x: 0.4, y: 0.42}, 0.45)}>
      <Hien t={t} tu={S(10)} den={E(10) + 0.1} style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 470}}>
        <The sang style={{display: 'flex', alignItems: 'center', gap: 30, padding: '30px 40px'}}>
          <BieuTuong ten="bacSi" size={110} color={MAU.ham} />
          <div>
            <Chu style={{fontWeight: 900, fontSize: 56, lineHeight: 1.15}}>TIẾP XÚC GẦN VỚI CA BỆNH</Chu>
            <Chu style={{fontWeight: 600, fontSize: 42, lineHeight: 1.25, marginTop: 8, color: 'rgba(255,255,255,0.92)'}}>đi y tế càng sớm càng tốt để được tư vấn kháng sinh phòng ngừa</Chu>
          </div>
        </The>
      </Hien>
      <Nguon t={t} tu={S(10)} den={E(10)} text="CDC (Hoa Kỳ)" />
    </CanhAnh>
  </Cat>
);

/* ---------- s11: đi cấp cứu ngay ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CanhAnh t={t} src={anh('11-cap-cuu-benh-vien-dem.png')} coords="anh" start={C(11)} end={CE(11)} parallax={PARALLAX} {...may('vao', {x: 0.51, y: 0.4}, 0.4)} glow={{x: 0.51, y: 0.41, radius: 0.24, color: 'rgba(255,230,160,0.5)', from: C(11)}}>
      <Chip t={t} tu={W(11, 'sốt') - 0.1} den={W(11, 'đi') - 0.35} text="SỐT + BAN KHÔNG MẤT KHI ẤN" co={40} />
      <TheChu t={t} tu={W(11, 'đi') - 0.1} den={W(11, 'đi') + 2.6} text="ĐI CẤP CỨU NGAY" />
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
