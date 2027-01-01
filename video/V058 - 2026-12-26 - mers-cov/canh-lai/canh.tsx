/* Các cảnh của V058 "MERS-CoV là gì, vì sao Bộ Y tế cảnh báo" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một hàm nhận `t` (giây tuyệt đối), bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts, nên video.tsx chỉ liệt kê cảnh theo thứ tự.
   Thẻ và nhãn của cảnh là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới); thẻ trải qua nhiều cảnh bọc bằng LopPhu.
   Toạ độ nhãn/glow (coords="anh") đọc thẳng trên file ảnh 1024x1536: x, y là phân số của ảnh; hộp nhãn `box` là phân số khung. Vùng an toàn: SAFE trong src/common/layout.ts.
   Vùng nghiêm quanh "tử vong" (s2, s6): không SFX vui, thẻ không hiện trong lúc nói chữ đó. */
import {GachCheo} from '../../src/common/bieu-tuong';
import {CanhAnh, type CameraPose, type Point} from '../../src/common/canh-anh';
import {Chu} from '../../src/common/chu-the';
import {Cat, DanhSachTick, Hien, Nguon, The, TheChu, Vien} from '../../src/common/khuon-lai';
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

/* ---------- s1: hạt virus, mở đầu mạnh ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh t={t} src={anh('01-virus-corona-gai.png')} coords="anh" start={0} end={CE(1)} moDau parallax={PARALLAX} {...may('ra', {x: 0.45, y: 0.3})} glow={{x: 0.49, y: 0.33, radius: 0.3, color: DO_NHAT, from: 2.2}}>
      <MoDauManh t={t} text="MERS-CoV là gì?" />
      <Chip t={t} tu={2.1} den={E(1) + 0.1} text="MERS-CoV" />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: ca bệnh ở Tân Cương (vùng nghiêm: thẻ chỉ hiện sau câu "tử vong") ---------- */
const Canh2 = ({t}: {t: number}) => {
  const the = W(2, 'Việt') - 0.1;
  return (
    <>
      <Cat t={t} tu={C(2)} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('02-ca-benh-tan-cuong.png')}
          coords="anh"
          start={C(2)}
          end={CE(2)}
          parallax={PARALLAX}
          {...may('vao', {x: 0.4, y: 0.25}, 0.45)}
          glow={{x: 0.35, y: 0.23, radius: 0.12, color: DO_NHAT, from: W(2, 'Tân') - 0.4}}
          callouts={[{text: 'Tân Cương', at: {x: 0.35, y: 0.23}, box: {x: 0.3, y: 0.46}, t: W(2, 'Tân') - 0.3, end: W(2, 'tử') - 0.2}]}
        >
          <Chip t={t} tu={S(2)} den={W(2, 'một') - 0.15} text="THÁNG 12/2026" />
          <Chip t={t} tu={W(2, 'Sau') - 0.05} den={W(2, 'Đến') - 0.1} text="THÊM 1 NGƯỜI NHÀ DƯƠNG TÍNH" co={42} />
          <Chip t={t} tu={W(2, 'Đến') - 0.05} den={CE(2)} text="TÍNH ĐẾN CUỐI NĂM 2026" co={42} y={560} />
          <Nguon t={t} tu={W(2, 'ba')} den={E(2)} text="WHO, Bộ Y tế" />
        </CanhAnh>
      </Cat>
      {/* thẻ lớn #1 trải qua hết s2 và đầu s3 (≥ 2,5 giây) */}
      <LopPhu t={t} den={the + 2.7}>
        <TheChu t={t} tu={the} den={the + 2.7} text="CHƯA CÓ CA Ở VIỆT NAM" />
      </LopPhu>
    </>
  );
};

/* ---------- s3: lạc đà một bướu ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CanhAnh
      t={t}
      src={anh('03-lac-da-mot-buou.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.5, y: 0.3})}
      callouts={[{text: 'Lạc đà một bướu', at: {x: 0.44, y: 0.27}, box: {x: 0.5, y: 0.5}, t: W(3, 'lạc')}]}
    >
      <Chip t={t} tu={W(3, 'năm') - 0.1} den={W(3, 'Virus') - 0.1} text="TỪ NĂM 2012 · TRUNG ĐÔNG" co={42} y={SAFE.labelTop + 160} />
      <Nguon t={t} tu={W(3, 'năm')} den={W(3, 'Virus') - 0.1} text="CDC, WHO" />
    </CanhAnh>
  </Cat>
);

/* ---------- s4: lây hạn chế trong bệnh viện ---------- */
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CanhAnh
      t={t}
      src={anh('04-lay-gan-trong-benh-vien.png')}
      coords="anh"
      start={C(4)}
      end={CE(4)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.55, y: 0.32})}
      glow={{x: 0.57, y: 0.3, radius: 0.18, color: 'rgba(120,200,255,0.5)', from: W(4, 'qua')}}
    >
      <Chip t={t} tu={W(4, 'hạn') - 0.2} den={W(4, 'Chưa') - 0.1} text="LÂY HẠN CHẾ" />
      <Chip t={t} tu={W(4, 'Chưa') - 0.05} den={E(4) + 0.1} text="CHƯA LÂY LAN BỀN VỮNG" />
    </CanhAnh>
  </Cat>
);

/* ---------- s5: triệu chứng ---------- */
const Canh5 = ({t}: {t: number}) => {
  const hang1 = [
    {text: 'SỐT', tu: W(5, 'sốt')},
    {text: 'HO', tu: W(5, 'ho')},
    {text: 'KHÓ THỞ', tu: W(5, 'khó')},
  ];
  const hang2 = [
    {text: 'TIÊU CHẢY', tu: W(5, 'tiêu')},
    {text: 'SAU 2–14 NGÀY', tu: W(5, 'Thường')},
  ];
  const hang = (ds: typeof hang1, top: number) => (
    <Hien t={t} tu={ds[0].tu} den={E(5) + 0.1} style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', gap: 20}}>
      {ds.map((c, i) => (
        <div key={i} style={{opacity: t >= c.tu ? 1 : 0, transform: `scale(${t >= c.tu ? 1 : 0.8})`}}>
          <Vien text={c.text} style={{fontSize: 40, padding: '10px 28px'}} />
        </div>
      ))}
    </Hien>
  );
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CanhAnh
        t={t}
        src={anh('05-phoi-viem-sot-ho-kho-tho.png')}
        coords="anh"
        start={C(5)}
        end={CE(5)}
        parallax={PARALLAX}
        {...may('vao', {x: 0.5, y: 0.38})}
        glow={[
          {x: 0.28, y: 0.48, radius: 0.18, color: DO_NHAT, from: W(5, 'khó')},
          {x: 0.72, y: 0.46, radius: 0.18, color: DO_NHAT, from: W(5, 'khó') + 0.2},
        ]}
        callouts={[{text: 'Phổi', at: {x: 0.72, y: 0.33}, box: {x: 0.8, y: 0.5}, t: W(5, 'khó'), end: W(5, 'có') - 0.1}]}
      >
        {hang(hang1, SAFE.labelTop + 30)}
        {hang(hang2, SAFE.labelTop + 130)}
        <Nguon t={t} tu={W(5, 'Thường')} den={E(5)} text="CDC" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s6: nhóm nguy cơ (vùng nghiêm: thẻ nhóm nguy cơ tắt trước "tử vong" 2 giây) ---------- */
const Canh6 = ({t}: {t: number}) => {
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <CanhAnh t={t} src={anh('06-nguoi-lon-tuoi-benh-nen.png')} coords="anh" start={C(6)} end={CE(6)} parallax={PARALLAX} dim={0.1} {...may('ra', {x: 0.4, y: 0.3}, 0.3)}>
        <Chip t={t} tu={W(6, 'nặng') - 0.1} den={W(6, 'Trong') - 0.1} text="NGƯỜI LỚN TUỔI · BỆNH NỀN" co={42} />
        <Hien t={t} tu={W(6, 'khoảng') - 0.1} den={W(6, 'nhưng') - 0.1} style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 470}}>
          <The sang style={{padding: '30px 40px', textAlign: 'center'}}>
            <Chu style={{fontWeight: 900, fontSize: 80, lineHeight: 1.1}}>KHOẢNG 1/3</Chu>
            <Chu style={{fontWeight: 700, fontSize: 46, lineHeight: 1.25, marginTop: 10}}>số ca ghi nhận tử vong</Chu>
          </The>
        </Hien>
        <Hien t={t} tu={W(6, 'nhưng') - 0.05} den={E(6) + 0.1} style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 470}}>
          <The style={{padding: '30px 40px', textAlign: 'center'}}>
            <Chu style={{fontWeight: 900, fontSize: 60, lineHeight: 1.15}}>CA NHẸ THƯỜNG BỊ BỎ SÓT</Chu>
          </The>
        </Hien>
        <Nguon t={t} tu={W(6, 'khoảng')} den={E(6)} text="WHO, CDC (số ca đã ghi nhận)" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s7: bình tĩnh, tăng giám sát ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CanhAnh
      t={t}
      src={anh('07-kiem-soat-cua-khau.png')}
      coords="anh"
      start={C(7)}
      end={CE(7)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.6, y: 0.3})}
      callouts={[{text: 'Máy đo thân nhiệt', at: {x: 0.75, y: 0.24}, box: {x: 0.38, y: 0.5}, t: W(7, 'cửa') - 0.2}]}
    >
      <Chip t={t} tu={W(7, 'Bình') - 0.1} den={W(7, 'ngành') - 0.1} text="BÌNH TĨNH" />
      <Chip t={t} tu={W(7, 'ngành') - 0.05} den={E(7) + 0.1} text="TĂNG GIÁM SÁT" />
    </CanhAnh>
  </Cat>
);

/* ---------- s8: chưa có vắc xin ---------- */
const Canh8 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(8)} den={CE(8)}>
    <CanhAnh t={t} src={anh('08-chua-co-vac-xin.png')} coords="anh" start={C(8)} end={CE(8)} parallax={PARALLAX} {...may('vao', {x: 0.45, y: 0.3})} glow={{x: 0.39, y: 0.33, radius: 0.3, color: 'rgba(160,200,255,0.4)', from: W(8, 'vắc')}}>
      <Chip t={t} tu={W(8, 'vắc') - 0.2} den={W(8, 'điều') - 0.1} text="CHƯA CÓ VẮC XIN" />
      <Chip t={t} tu={W(8, 'điều') - 0.05} den={E(8) + 0.1} text="ĐIỀU TRỊ: HỖ TRỢ" />
    </CanhAnh>
  </Cat>
);

/* ---------- s9: phòng bệnh (ảnh 09 rửa tay → 10 khẩu trang → ảnh 03 lạc đà cận) ---------- */
const Canh9 = ({t}: {t: number}) => {
  const catA = W(9, 'đeo') - 0.3;
  const catB = W(9, 'Đi') - 0.25;
  return (
    <>
      <Cat t={t} tu={C(9)} den={catA}>
        <CanhAnh t={t} src={anh('09-rua-tay-xa-phong.png')} coords="anh" start={C(9)} end={catA} parallax={PARALLAX} {...may('vao', {x: 0.5, y: 0.37})} glow={{x: 0.52, y: 0.37, radius: 0.22, color: 'rgba(255,255,255,0.35)', from: W(9, 'rửa')}}>
          <Chip t={t} tu={W(9, 'rửa') - 0.1} den={catA} text="RỬA TAY · CHE MIỆNG KHI HO" co={42} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={catA} den={catB}>
        <CanhAnh t={t} src={anh('10-khau-trang-nhiet-ke.png')} coords="anh" start={catA} end={catB} parallax={PARALLAX} {...may('ra', {x: 0.45, y: 0.35})} callouts={[{text: 'Khẩu trang', at: {x: 0.42, y: 0.5}, box: {x: 0.6, y: 0.5}, t: W(9, 'khẩu')}]}>
          <Chip t={t} tu={catA + 0.05} den={catB} text="ĐEO KHẨU TRANG KHI CHĂM NGƯỜI ỐM" co={34} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={catB} den={CE(9)}>
        <CanhAnh t={t} src={anh('03-lac-da-mot-buou.png')} coords="anh" start={catB} end={CE(9)} parallax={PARALLAX} {...may('vao', {x: 0.4, y: 0.25}, 0.55)}>
          <Chip t={t} tu={catB + 0.05} den={W(9, 'không') - 0.1} text="TRÁNH TIẾP XÚC GẦN" />
          <Chip t={t} tu={W(9, 'không') - 0.05} den={E(9) + 0.1} text="KHÔNG UỐNG SỮA SỐNG" />
          <Hien t={t} tu={W(9, 'uống')} den={E(9) + 0.1} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
            <div style={{position: 'relative', width: 340, height: 340}}>
              <GachCheo size={340} />
            </div>
          </Hien>
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s10: về từ vùng có ca bệnh ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CanhAnh t={t} src={anh('11-theo-doi-suc-khoe-14-ngay.png')} coords="anh" start={C(10)} end={CE(10)} parallax={PARALLAX} dim={0.3} {...may('vao', {x: 0.5, y: 0.4}, 0.35)}>
      <Chip t={t} tu={W(10, 'Theo') - 0.1} den={W(10, 'Sốt') - 0.1} text="THEO DÕI 14 NGÀY" />
      <Hien t={t} tu={W(10, 'Sốt') - 0.05} den={E(10) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Nếu sốt, ho, khó thở"
          x={60}
          y={330}
          w={860}
          co={42}
          dong={[
            {text: 'Đeo khẩu trang', t: W(10, 'đeo'), bieuTuong: 'bacSi'},
            {text: 'Gọi cơ sở y tế trước khi đến', t: W(10, 'gọi'), bieuTuong: 'dienThoai'},
            {text: 'Khai rõ lịch sử đi lại', t: W(10, 'khai'), bieuTuong: 'hoSo'},
          ]}
        />
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s11: không hoang mang, không chủ quan ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CanhAnh t={t} src={anh('01-virus-corona-gai.png')} coords="anh" start={C(11)} end={CE(11)} parallax={PARALLAX} {...may('ra', {x: 0.5, y: 0.3}, 0.4)} glow={{x: 0.49, y: 0.33, radius: 0.34, color: VANG, from: C(11)}}>
      <TheChu t={t} tu={W(11, 'Không') - 0.1} den={W(11, 'Không') + 2.7} text="KHÔNG HOANG MANG · KHÔNG CHỦ QUAN" />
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
