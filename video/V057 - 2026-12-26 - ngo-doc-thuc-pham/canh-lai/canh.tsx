/* Các cảnh của V057 "Ngộ độc thực phẩm: vi khuẩn làm gì trong bụng?" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một hàm nhận `t` (giây tuyệt đối), bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts, nên video.tsx chỉ liệt kê cảnh theo thứ tự.
   Thẻ và nhãn của cảnh là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới); thẻ trải qua nhiều cảnh bọc bằng LopPhu.
   Toạ độ nhãn/glow/flows (coords="anh") đọc thẳng trên file ảnh 1024x1536: x, y là phân số của ảnh; hộp nhãn `box` là phân số khung. Vùng an toàn: SAFE trong src/common/layout.ts. */
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {CanhAnh, type CameraPose, type Point} from '../../src/common/canh-anh';
import {Chu} from '../../src/common/chu-the';
import {Cat, DanhSachTick, Hien, MAU, Nguon, The, TheChu, Vien} from '../../src/common/khuon-lai';
import {LopPhu, MoDauManh} from '../../src/common/khuon-lai-dong';
import {SAFE} from '../../src/common/layout';
import {anh, C, CE, E, S, W} from './moc';

const DO_NHAT = 'rgba(255,90,70,0.6)';
const VANG = 'rgba(255,210,90,0.6)';
const PARALLAX = false;

/** Máy: đẩy vào ('vao') hoặc lùi ra ('ra') 0,5 mức phóng, lia ngang nhẹ quanh điểm `at` (phân số file ảnh) */
const may = (huong: 'vao' | 'ra', at: Point, d = 0.5, lia = 0.05): {from: CameraPose; to: CameraPose} => {
  const lo = 1.1;
  const nho = {scale: lo, at: {x: at.x - lia, y: at.y}};
  const lon = {scale: lo + d, at: {x: at.x + lia, y: at.y + lia * 0.5}};
  return huong === 'vao' ? {from: nho, to: lon} : {from: lon, to: nho};
};

/** Chip ở đầu khung, giữ từ `tu` đến `den` */
const Chip = ({t, tu, den, text, so, y = SAFE.labelTop + 30}: {t: number; tu: number; den: number; text: string; so?: number; y?: number}) => (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}>
    <Vien so={so} text={text} />
  </Hien>
);

/* ---------- s1: bàn tiệc để lâu, mở đầu mạnh ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh t={t} src={anh('01-ban-tiec-do-an-de-lau.png')} coords="anh" start={0} end={CE(1)} moDau parallax={PARALLAX} {...may('vao', {x: 0.5, y: 0.3})} glow={{x: 0.5, y: 0.3, radius: 0.3, color: VANG, from: 2.2}}>
      <MoDauManh t={t} text="Vi khuẩn làm gì trong bụng?" />
      <Chip t={t} tu={W(1, 'ngộ') - 0.1} den={E(1) + 0.1} text="NGỘ ĐỘC TẬP THỂ" />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: vi khuẩn sinh sôi trên thức ăn ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CanhAnh
      t={t}
      src={anh('02-vi-khuan-tren-thuc-an.png')}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.5, y: 0.4})}
      glow={{x: 0.6, y: 0.35, radius: 0.3, color: VANG, from: W(2, 'sinh')}}
      callouts={[
        {text: 'Salmonella', at: {x: 0.645, y: 0.273}, box: {x: 0.34, y: 0.42}, t: W(2, 'Salmonella') - 0.6, end: W(2, 'E.') - 0.1},
        {text: 'E. coli', at: {x: 0.4, y: 0.435}, box: {x: 0.55, y: 0.33}, t: W(2, 'E.') - 0.1, end: W(2, 'tụ') - 0.1},
        {text: 'Tụ cầu vàng', at: {x: 0.75, y: 0.29}, box: {x: 0.45, y: 0.36}, t: W(2, 'tụ')},
      ]}
    />
  </Cat>
);

/* ---------- s3: kiểu 1, nhiễm khuẩn ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CanhAnh
      t={t}
      src={anh('03-vi-khuan-bam-niem-mac-ruot.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      parallax={PARALLAX}
      {...may('ra', {x: 0.5, y: 0.3})}
      glow={{x: 0.6, y: 0.27, radius: 0.28, color: DO_NHAT, from: W(3, 'làm')}}
      callouts={[{text: 'Niêm mạc ruột', at: {x: 0.42, y: 0.33}, box: {x: 0.35, y: 0.48}, t: W(3, 'ruột')}]}
    >
      <Chip t={t} tu={W(3, 'nhiễm') - 0.1} den={W(3, 'ruột') - 0.2} so={1} text="NHIỄM KHUẨN" />
    </CanhAnh>
  </Cat>
);

/* ---------- s4: kiểu 2, độc tố (ảnh 04 rồi ảnh 05 lúc "Nấu chín") ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cat = W(4, 'Nấu') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(4)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('04-tu-cau-vang-tiet-doc-to.png')}
          coords="anh"
          start={C(4)}
          end={cat}
          parallax={PARALLAX}
          {...may('vao', {x: 0.4, y: 0.3})}
          glow={{x: 0.4, y: 0.3, radius: 0.28, color: VANG, from: W(4, 'tiết')}}
          callouts={[{text: 'Độc tố', at: {x: 0.56, y: 0.31}, box: {x: 0.62, y: 0.46}, t: W(4, 'tiết') + 0.1}]}
        />
      </Cat>
      <Cat t={t} tu={cat} den={CE(4)}>
        <CanhAnh
          t={t}
          src={anh('05-nau-chin-doc-to-van-con.png')}
          coords="anh"
          start={cat}
          end={CE(4)}
          parallax={PARALLAX}
          {...may('vao', {x: 0.5, y: 0.4}, 0.45)}
          glow={{x: 0.637, y: 0.39, radius: 0.16, color: VANG, from: W(4, 'độc', 2) - 0.1}}
          callouts={[{text: 'Độc tố vẫn còn', at: {x: 0.637, y: 0.39}, box: {x: 0.42, y: 0.29}, t: W(4, 'độc', 2)}]}
        />
      </Cat>
      <LopPhu t={t} den={CE(4) - 0.05}>
        <Chip t={t} tu={W(4, 'độc') - 0.1} den={CE(4) - 0.05} so={2} text="ĐỘC TỐ" />
      </LopPhu>
    </>
  );
};

/* ---------- s5: triệu chứng ---------- */
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CanhAnh
      t={t}
      src={anh('06-bung-quan-dau.png')}
      coords="anh"
      start={C(5)}
      end={CE(5)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.55, y: 0.3})}
      glow={[
        {x: 0.61, y: 0.19, radius: 0.18, color: DO_NHAT, from: W(5, 'buồn')},
        {x: 0.5, y: 0.41, radius: 0.24, color: DO_NHAT, from: W(5, 'đau')},
      ]}
    >
      <Hien t={t} tu={W(5, 'buồn')} den={E(5) + 0.1} style={{position: 'absolute', left: 0, right: 0, top: SAFE.labelTop + 30, display: 'flex', justifyContent: 'center', gap: 20}}>
        {[
          {text: 'NÔN', tu: W(5, 'buồn')},
          {text: 'ĐAU BỤNG', tu: W(5, 'đau')},
          {text: 'TIÊU CHẢY', tu: W(5, 'tiêu')},
        ].map((c, i) => (
          <div key={i} style={{opacity: t >= c.tu ? 1 : 0, transform: `scale(${t >= c.tu ? 1 : 0.8})`}}>
            <Vien text={c.text} style={{fontSize: 40, padding: '10px 28px'}} />
          </div>
        ))}
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s6: mất nước (nghiêm) ---------- */
const Canh6 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(6)} den={CE(6)}>
    <CanhAnh t={t} src={anh('07-coc-nuoc-can.png')} coords="anh" start={C(6)} end={CE(6)} parallax={PARALLAX} dim={0.25} {...may('ra', {x: 0.47, y: 0.33}, 0.28)}>
      <TheChu t={t} tu={W(6, 'Nguy') - 0.1} den={W(6, 'Nôn') + 0.5} text="MẤT NƯỚC" />
      <Hien t={t} tu={W(6, 'Khô') - 0.1} den={E(6) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Dấu hiệu cảnh báo"
          x={60}
          y={520}
          w={860}
          co={42}
          dong={[
            {text: 'Khô miệng', t: W(6, 'Khô'), bieuTuong: 'ly'},
            {text: 'Tiểu ít', t: W(6, 'tiểu'), bieuTuong: 'giot'},
            {text: 'Chóng mặt khi đứng dậy', t: W(6, 'chóng'), bieuTuong: 'dauHoi'},
          ]}
        />
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s7: bù nước ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CanhAnh t={t} src={anh('08-pha-oresol.png')} coords="anh" start={C(7)} end={CE(7)} parallax={PARALLAX} dim={0.2} {...may('vao', {x: 0.55, y: 0.3}, 0.35)} glow={{x: 0.61, y: 0.35, radius: 0.26, color: VANG, from: C(7)}}>
      <Chip t={t} tu={W(7, 'ngụm') - 0.2} den={E(7) + 0.1} text="UỐNG TỪNG NGỤM NHỎ" />
      <Hien t={t} tu={W(7, 'Uống') - 0.1} den={E(7) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Bù nước đúng cách"
          x={60}
          y={470}
          w={860}
          co={38}
          dong={[
            {text: 'Uống từng ngụm nhỏ, đều đặn', t: W(7, 'Uống')},
            {text: 'Có oresol: pha đúng hướng dẫn trên gói', t: W(7, 'Có')},
            {text: 'Nôn: nghỉ ít phút rồi uống tiếp, chậm hơn', t: W(7, 'Nôn')},
          ]}
        />
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s8: đi viện ngay (nghiêm) ---------- */
const Canh8 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(8)} den={CE(8)}>
    <CanhAnh t={t} src={anh('09-cap-cuu-benh-vien-dem.png')} coords="anh" start={C(8)} end={CE(8)} parallax={PARALLAX} dim={0.2} {...may('vao', {x: 0.5, y: 0.35}, 0.3)}>
      <TheChu t={t} tu={W(8, 'Đi') - 0.1} den={W(8, 'tiêu') + 0.35} text="ĐI VIỆN NGAY" />
      <Hien t={t} tu={W(8, 'tiêu') + 0.4} den={E(8) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Nếu có một trong các dấu hiệu"
          x={60}
          y={400}
          w={860}
          co={38}
          mau="do"
          dong={[
            {text: 'Tiêu chảy ra máu', t: W(8, 'tiêu')},
            {text: 'Sốt trên 38,9 độ', t: W(8, 'sốt')},
            {text: 'Nôn không giữ được nước', t: W(8, 'nôn')},
            {text: 'Tiêu chảy quá ba ngày', t: W(8, 'quá')},
            {text: 'Dấu hiệu mất nước', t: W(8, 'mất')},
            {text: 'Dưới 5 tuổi, từ 65, thai phụ: đừng chờ', t: W(8, 'Trẻ')},
          ]}
        />
      </Hien>
      <Nguon t={t} tu={W(8, 'mất')} den={E(8)} text="CDC, NHS" />
    </CanhAnh>
  </Cat>
);

/* ---------- s9: đừng tự dùng kháng sinh ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CanhAnh t={t} src={anh('10-khang-sinh-thuoc-cam-tieu-chay.png')} coords="anh" start={C(9)} end={CE(9)} parallax={PARALLAX} {...may('ra', {x: 0.45, y: 0.35})}>
      <Chip t={t} tu={W(9, 'Đừng') - 0.1} den={W(9, 'Hãy') - 0.1} text="KHÔNG TỰ DÙNG KHÁNG SINH" />
      <Hien t={t} tu={W(9, 'mua')} den={W(9, 'Hãy') - 0.1} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', width: 380, height: 380}}>
          <GachCheo size={380} />
        </div>
      </Hien>
      <Hien t={t} tu={W(9, 'Hãy')} den={E(9) + 0.1} style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 470}}>
        <The sang style={{display: 'flex', alignItems: 'center', gap: 30, padding: '30px 40px'}}>
          <BieuTuong ten="bacSi" size={110} color={MAU.ham} />
          <Chu style={{fontWeight: 900, fontSize: 64, lineHeight: 1.15}}>HÃY HỎI BÁC SĨ</Chu>
        </The>
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s10: năm điều an toàn thực phẩm ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CanhAnh t={t} src={anh('11-tach-do-song-do-chin.png')} coords="anh" start={C(10)} end={CE(10)} parallax={PARALLAX} dim={0.35} {...may('vao', {x: 0.5, y: 0.35}, 0.35)}>
      <Hien t={t} tu={W(10, 'giữ') - 0.1} den={E(10) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="5 điều an toàn"
          x={60}
          y={330}
          w={860}
          co={42}
          dong={[
            {text: 'Giữ sạch', t: W(10, 'giữ'), bieuTuong: 'banTay'},
            {text: 'Tách sống, chín', t: W(10, 'tách'), bieuTuong: 'latCat'},
            {text: 'Nấu kỹ', t: W(10, 'nấu'), bieuTuong: 'lua'},
            {text: 'Giữ nhiệt độ an toàn', t: W(10, 'giữ', 1), bieuTuong: 'khienBaoVe'},
            {text: 'Dùng nước sạch', t: W(10, 'dùng'), bieuTuong: 'giot'},
          ]}
        />
      </Hien>
      <Chip t={t} tu={W(10, 'giữ', 1)} den={E(10) + 0.1} text="VÙNG NGUY HIỂM: 4–60°C" y={960} />
      <Nguon t={t} tu={W(10, 'Tổ')} den={E(10)} text="WHO; mốc 4–60°C: CFS Hong Kong" />
    </CanhAnh>
  </Cat>
);

/* ---------- s11: cất tủ lạnh ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CanhAnh t={t} src={anh('12-tu-lanh-cat-do-an.png')} coords="anh" start={C(11)} end={CE(11)} parallax={PARALLAX} {...may('vao', {x: 0.5, y: 0.35})}>
      <Hien t={t} tu={W(11, 'quá') - 0.1} den={E(11) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Cất giữ"
          x={60}
          y={470}
          w={860}
          co={40}
          dong={[
            {text: 'Để ngoài không quá 2 giờ', t: W(11, 'quá'), bieuTuong: 'dongHoCat'},
            {text: 'Trời trên 32 độ C: 1 giờ', t: W(11, 'trời'), bieuTuong: 'lua'},
            {text: 'Tủ lạnh: từ 4 độ C trở xuống', t: W(11, 'tủ'), bieuTuong: 'tick'},
          ]}
        />
      </Hien>
      <Nguon t={t} tu={W(11, 'quá')} den={E(11)} text="CDC (Hoa Kỳ)" />
      <Chip t={t} tu={W(11, 'Nghi') - 0.05} den={E(11) + 0.1} text="NGHI NGỜ THÌ BỎ" />
    </CanhAnh>
  </Cat>
);

/* ---------- s12: đóng vòng về bàn tiệc ---------- */
const Canh12 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(12)} den={CE(12)}>
    <CanhAnh t={t} src={anh('01-ban-tiec-do-an-de-lau.png')} coords="anh" start={C(12)} end={CE(12)} parallax={PARALLAX} {...may('ra', {x: 0.5, y: 0.3}, 0.4)} glow={{x: 0.5, y: 0.3, radius: 0.34, color: VANG, from: C(12)}} />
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
    <Canh12 t={t} />
  </>
);
