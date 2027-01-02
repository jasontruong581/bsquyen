/* Các cảnh của V060 "RSV ở trẻ nhỏ: khi cảm lạnh trở thành viêm tiểu phế quản" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một hàm nhận `t` (giây tuyệt đối), bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts, nên video.tsx chỉ liệt kê cảnh theo thứ tự.
   Thẻ và nhãn của cảnh là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới); thẻ trải qua nhiều cảnh bọc bằng LopPhu.
   Toạ độ nhãn/glow (coords="anh") đọc thẳng trên file ảnh 1024x1536: x, y là phân số của ảnh; hộp nhãn `box` là phân số khung. Vùng an toàn: SAFE trong src/common/layout.ts. */
import {GachCheo} from '../../src/common/bieu-tuong';
import {CanhAnh, type CameraPose, type Point} from '../../src/common/canh-anh';
import {Chu} from '../../src/common/chu-the';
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

/* ---------- s1: bàn tay bé, mở đầu mạnh ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh t={t} src={anh('01-ban-tay-be-nho.png')} coords="anh" start={0} end={CE(1)} moDau parallax={PARALLAX} {...may('ra', {x: 0.5, y: 0.25})} glow={{x: 0.53, y: 0.31, radius: 0.3, color: VANG, from: 2.2}}>
      <MoDauManh t={t} text="Bé ho sổ mũi: cảm hay RSV?" />
      <Chip t={t} tu={2.1} den={W(1, 'Thủ') - 0.1} text="HO · SỔ MŨI · KHÒ KHÈ" co={42} />
      <Chip t={t} tu={W(1, 'Thủ') - 0.05} den={E(1) + 0.1} text="RSV" />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: mùa RSV ở miền Bắc, thanh tháng 2D ---------- */
const THANG_CAO_DIEM = [10, 11, 12, 1, 2, 3];
const Canh2 = ({t}: {t: number}) => {
  const hetThang = W(2, 'Hầu') + 0.1;
  return (
    <Cat t={t} tu={C(2)} den={CE(2)}>
      <CanhAnh t={t} src={anh('02-virus-rsv-giot-ban.png')} coords="anh" start={C(2)} end={CE(2)} parallax={PARALLAX} {...may('vao', {x: 0.5, y: 0.3})} glow={{x: 0.49, y: 0.3, radius: 0.28, color: 'rgba(220,120,255,0.45)', from: S(2)}}>
        <Chip t={t} tu={W(2, 'cao') - 0.1} den={hetThang} text="MIỀN BẮC: CAO ĐIỂM" />
        <Hien t={t} tu={W(2, 'tháng') - 0.1} den={hetThang} dy={0} style={{position: 'absolute', left: 60, top: 470, width: 860}}>
          <The style={{padding: '24px 24px 20px'}}>
            <div style={{display: 'flex', gap: 8, justifyContent: 'center'}}>
              {Array.from({length: 12}, (_, i) => {
                const m = i + 1;
                const idx = THANG_CAO_DIEM.indexOf(m);
                const tuM = idx < 0 ? Infinity : idx < 3 ? W(2, 'mười') + idx * 0.12 : W(2, 'ba') - 0.3 + (idx - 3) * 0.2;
                const sang = idx >= 0 && t >= tuM;
                return (
                  <div key={m} style={{width: 62, height: 84, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 38, background: sang ? MAU.ham : 'rgba(255,255,255,0.12)', color: sang ? '#3a0a12' : 'rgba(255,255,255,0.75)', transform: `scale(${sang ? 1.06 : 1})`}}>
                    {m}
                  </div>
                );
              })}
            </div>
            <Chu style={{fontWeight: 700, fontSize: 38, textAlign: 'center', marginTop: 14, color: '#fff'}}>Tháng 10 đến tháng 3 năm sau</Chu>
          </The>
        </Hien>
        <Chip t={t} tu={W(2, 'Hầu') + 0.15} den={E(2) + 0.1} text="HẦU HẾT TRẺ NHIỄM TRƯỚC 2 TUỔI" co={36} />
        <Nguon t={t} tu={W(2, 'tháng')} den={E(2)} text="VietnamPlus, CDC" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s3: đường thở nhỏ như ống hút, tiểu phế quản bị bít ---------- */
const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'dễ') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(3)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('03-duong-tho-tre-nho.png')}
          coords="anh"
          start={C(3)}
          end={cat}
          parallax={PARALLAX}
          {...may('vao', {x: 0.5, y: 0.2})}
          callouts={[{text: 'Đường thở', at: {x: 0.53, y: 0.15}, box: {x: 0.72, y: 0.46}, t: W(3, 'Đường'), end: W(3, 'Virus') - 0.1}]}
          glow={{x: 0.44, y: 0.28, radius: 0.28, color: DO_NHAT, from: W(3, 'niêm')}}
        />
      </Cat>
      <Cat t={t} tu={cat} den={CE(3)}>
        <CanhAnh
          t={t}
          src={anh('04-tieu-phe-quan-viem-bit.png')}
          coords="anh"
          start={cat}
          end={CE(3)}
          parallax={PARALLAX}
          {...may('vao', {x: 0.5, y: 0.4}, 0.4)}
          callouts={[{text: 'Tiểu phế quản bị bít', at: {x: 0.47, y: 0.47}, box: {x: 0.5, y: 0.52}, t: W(3, 'bít') - 0.1}]}
        />
      </Cat>
      <LopPhu t={t} den={CE(3) - 0.05}>
        <Chip t={t} tu={W(3, 'đó') - 0.3} den={CE(3) - 0.05} text="VIÊM TIỂU PHẾ QUẢN" />
      </LopPhu>
    </>
  );
};

/* ---------- s4: nhóm nguy cơ cao hơn ---------- */
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CanhAnh t={t} src={anh('05-tim-phoi-tre-nguy-co.png')} coords="anh" start={C(4)} end={CE(4)} parallax={PARALLAX} dim={0.3} {...may('vao', {x: 0.5, y: 0.3}, 0.4)}>
      <Chip t={t} tu={S(4) + 0.05} den={E(4) + 0.1} text="NGUY CƠ CAO HƠN" />
      <DanhSachTick
        t={t}
        tieuDe="Trẻ cần chú ý hơn"
        x={60}
        y={430}
        w={860}
        co={40}
        dong={[
          {text: 'Dưới 6 tháng tuổi', t: W(4, 'dưới'), bieuTuong: 'nguoi'},
          {text: 'Sinh non', t: W(4, 'sinh'), bieuTuong: 'canNang'},
          {text: 'Bệnh tim bẩm sinh', t: W(4, 'tim'), bieuTuong: 'tim'},
          {text: 'Bệnh phổi mạn', t: W(4, 'phổi'), bieuTuong: 'phoi'},
        ]}
      />
      {/* tách riêng khỏi bảng nguy cơ: không sốt không phải là nhóm nguy cơ */}
      <Hien t={t} tu={W(4, 'hơn') - 0.05} den={CE(4) + 0.5} style={{position: 'absolute', left: 60, top: 930, width: 860}}>
        <The sang style={{padding: '26px 30px', textAlign: 'center', borderColor: '#ffffff'}}>
          <Chu style={{fontWeight: 900, fontSize: 46, color: '#fff'}}>LƯU Ý: CÓ BÉ KHÔNG SỐT</Chu>
        </The>
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s5: dấu hiệu cần đi khám ---------- */
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CanhAnh
      t={t}
      src={anh('06-tho-nhanh-lom-nguc.png')}
      coords="anh"
      start={C(5)}
      end={CE(5)}
      parallax={PARALLAX}
      dim={0.2}
      {...may('vao', {x: 0.5, y: 0.25}, 0.4)}
      glow={{x: 0.46, y: 0.25, radius: 0.24, color: DO_NHAT, from: W(5, 'lõm') - 0.2}}
    >
      <TheChu t={t} tu={W(5, 'Cần') - 0.1} den={W(5, 'thở') + 0.35} text="THỞ NHANH · LÕM NGỰC · BỎ BÚ" />
      <Hien t={t} tu={W(5, 'thở') + 0.4} den={E(5) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Dấu hiệu cần đi khám"
          x={60}
          y={430}
          w={860}
          co={36}
          mau="do"
          dong={[
            {text: 'Thở nhanh bất thường', t: W(5, 'thở')},
            {text: 'Lõm ngực khi hít vào', t: W(5, 'lõm')},
            {text: 'Bú kém hoặc bỏ bú', t: W(5, 'bú')},
            {text: 'Li bì', t: W(5, 'li')},
            {text: 'Không ướt tã từ 12 giờ', t: W(5, 'không')},
            {text: 'Dưới 3 tháng, sốt từ 38 độ', t: W(5, 'dưới')},
          ]}
        />
      </Hien>
      <Nguon t={t} tu={W(5, 'không')} den={E(5)} text="NHS (Anh)" />
    </CanhAnh>
  </Cat>
);

/* ---------- s6: ngưỡng thở nhanh theo tuổi ---------- */
const Canh6 = ({t}: {t: number}) => {
  const hang = [
    {tuoi: 'DƯỚI 2 THÁNG', so: '≥ 60', tu: W(6, 'dưới')},
    {tuoi: '2–11 THÁNG', so: '≥ 50', tu: W(6, 'hai', 1)},
    {tuoi: '1–5 TUỔI', so: '≥ 40', tu: W(6, 'một', 2)},
  ];
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <CanhAnh t={t} src={anh('07-dem-nhip-tho.png')} coords="anh" start={C(6)} end={CE(6)} parallax={PARALLAX} dim={0.3} {...may('vao', {x: 0.42, y: 0.25}, 0.4)}>
        <Chip t={t} tu={W(6, 'Đếm') - 0.1} den={E(6) + 0.1} text="ĐẾM NHỊP THỞ 1 PHÚT" />
        {hang.map((h, i) => {
          const dang = t >= h.tu && (i === hang.length - 1 || t < hang[i + 1].tu);
          return (
            <Hien key={i} t={t} tu={h.tu - 0.1} den={E(6) + 0.1} style={{position: 'absolute', left: 60, width: 860, top: 430 + i * 190}}>
              <The sang={dang} style={{height: 160, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px'}}>
                <Chu style={{fontWeight: 800, fontSize: 46, lineHeight: 1.15}}>{h.tuoi}</Chu>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
                  <span style={{fontWeight: 900, fontSize: 92, color: MAU.ham, lineHeight: 1}}>{h.so}</span>
                  <span style={{fontWeight: 700, fontSize: 36, color: '#fff'}}>lần/phút</span>
                </div>
              </The>
            </Hien>
          );
        })}
        <Nguon t={t} tu={W(6, 'dưới')} den={E(6)} text="WHO (IMCI)" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s7: cấp cứu (vùng nghiêm) ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CanhAnh t={t} src={anh('08-cap-cuu-benh-vien-dem.png')} coords="anh" start={C(7)} end={CE(7)} parallax={PARALLAX} dim={0.2} {...may('vao', {x: 0.55, y: 0.4}, 0.3)}>
      <TheChu t={t} tu={W(7, 'Tím') - 0.1} den={W(7, 'Tím') + 1.4} text="CẤP CỨU: GỌI 115" />
      <Hien t={t} tu={W(7, 'Tím') + 1.45} den={E(7) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Dấu hiệu nặng"
          x={60}
          y={600}
          w={860}
          co={40}
          mau="do"
          dong={[
            {text: 'Tím môi', t: W(7, 'Tím')},
            {text: 'Ngừng thở từng cơn', t: W(7, 'ngừng')},
            {text: 'Rên rỉ', t: W(7, 'rên')},
            {text: 'Khó đánh thức', t: W(7, 'khó')},
          ]}
        />
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s8: khi bé còn ổn ---------- */
const Canh8 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(8)} den={CE(8)}>
    <CanhAnh t={t} src={anh('09-nho-mui-nuoc-muoi.png')} coords="anh" start={C(8)} end={CE(8)} parallax={PARALLAX} dim={0.2} {...may('vao', {x: 0.5, y: 0.25})}>
      <Chip t={t} tu={S(8) + 0.1} den={E(8) + 0.1} text="ĂN UỐNG ÍT MỘT · NHỎ MŨI" co={40} />
      <Hien t={t} tu={W(8, 'cho') - 0.3} den={E(8) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Khi bé còn ổn"
          x={60}
          y={430}
          w={860}
          co={38}
          dong={[
            {text: 'Cho bú, uống ít một, thường xuyên', t: W(8, 'cho')},
            {text: 'Nhỏ nước muối sinh lý làm sạch mũi', t: W(8, 'nhỏ')},
            {text: 'Hạ sốt đúng liều theo hướng dẫn', t: W(8, 'dùng')},
          ]}
        />
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s9: không tự dùng kháng sinh; bệnh viện hỗ trợ oxy ---------- */
const Canh9 = ({t}: {t: number}) => {
  const cat = W(9, 'bệnh') + 0.5;
  const chua = W(9, 'Chưa') - 0.1;
  return (
    <>
      <Cat t={t} tu={C(9)} den={cat}>
        <CanhAnh t={t} src={anh('10-khang-sinh-khong-tri-virus.png')} coords="anh" start={C(9)} end={cat} parallax={PARALLAX} {...may('vao', {x: 0.4, y: 0.35})}>
          <Chip t={t} tu={W(9, 'Đừng') - 0.1} den={chua} text="KHÔNG TỰ DÙNG KHÁNG SINH" />
          <Chip t={t} tu={chua + 0.05} den={cat} text="CHƯA CÓ THUỐC ĐẶC HIỆU" />
          <Hien t={t} tu={W(9, 'kháng')} den={chua} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}>
            <div style={{position: 'relative', width: 340, height: 340}}>
              <GachCheo size={340} />
            </div>
          </Hien>
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(9)}>
        <CanhAnh
          t={t}
          src={anh('12-oxy-ho-tro-tho.png')}
          coords="anh"
          start={cat}
          end={CE(9)}
          parallax={PARALLAX}
          {...may('vao', {x: 0.4, y: 0.3})}
          callouts={[{text: 'Oxy hỗ trợ thở', at: {x: 0.28, y: 0.2}, box: {x: 0.5, y: 0.5}, t: W(9, 'oxy') - 0.2}]}
        >
          <Chip t={t} tu={cat + 0.05} den={E(9) + 0.1} text="HỖ TRỢ OXY · BÙ DỊCH" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s10: phòng bệnh ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CanhAnh
      t={t}
      src={anh('11-rua-tay-lau-do-choi.png')}
      coords="anh"
      start={C(10)}
      end={CE(10)}
      parallax={PARALLAX}
      {...may('vao', {x: 0.55, y: 0.3})}
      callouts={[
        {text: 'Rửa tay', at: {x: 0.8, y: 0.22}, box: {x: 0.7, y: 0.5}, t: W(10, 'rửa'), end: W(10, 'tránh') + 0.8},
        {text: 'Lau đồ chơi', at: {x: 0.33, y: 0.3}, box: {x: 0.3, y: 0.52}, t: W(10, 'lau'), end: W(10, 'tránh') + 0.8},
      ]}
    >
      <Chip t={t} tu={S(10) + 0.05} den={W(10, 'tránh') - 0.46} text="RỬA TAY · LAU ĐỒ CHƠI" />
      <Chip t={t} tu={W(10, 'tránh') - 0.41} den={W(10, 'không') + 0.09} text="TRÁNH NƠI ĐÔNG NGƯỜI" />
      <Chip t={t} tu={W(10, 'không') + 0.095} den={E(10) + 0.1} text="NGƯỜI ĐANG HO: TRÁNH XA BÉ" co={38} />
    </CanhAnh>
  </Cat>
);

/* ---------- s11: đóng vòng về bàn tay bé ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CanhAnh t={t} src={anh('01-ban-tay-be-nho.png')} coords="anh" start={C(11)} end={CE(11)} parallax={PARALLAX} {...may('ra', {x: 0.5, y: 0.25}, 0.4)} glow={{x: 0.53, y: 0.31, radius: 0.34, color: VANG, from: C(11)}}>
      <Chip t={t} tu={W(11, 'thở') - 0.1} den={W(11, 'đi') - 0.1} text="THỞ NHANH · LÕM NGỰC · BỎ BÚ" co={40} />
      <Chip t={t} tu={W(11, 'đi') - 0.05} den={W(11, 'Follow') + 0.6} text="ĐI KHÁM NGAY" />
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
