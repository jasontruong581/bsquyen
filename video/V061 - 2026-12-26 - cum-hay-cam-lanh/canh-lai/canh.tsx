/* Các cảnh của V061 "Cúm hay cảm lạnh: khác nhau thế nào" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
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

/* ---------- s1: đầu giường cảm cúm, mở đầu mạnh ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh t={t} src={anh('01-dau-giuong-cam-cum.png')} coords="anh" start={0} end={CE(1)} moDau parallax={PARALLAX} {...may('ra', {x: 0.4, y: 0.3})} glow={{x: 0.3, y: 0.3, radius: 0.3, color: VANG, from: 2.2}}>
      <MoDauManh t={t} text="Cúm hay cảm lạnh?" />
      <Chip t={t} tu={2.1} den={W(1, 'Hai') - 0.1} text="HẮT HƠI · SỔ MŨI · ĐAU HỌNG" co={40} />
      <Chip t={t} tu={W(1, 'Hai') - 0.05} den={E(1) + 0.1} text="ĐÔI KHI CHỈ XÉT NGHIỆM MỚI RÕ" co={38} />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: cảm lạnh từ từ, cúm ập đến như xe tải ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'xe') - 0.3;
  const cum = W(2, 'Cúm');
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CanhAnh t={t} src={anh('02-mui-nghet-cam-lanh.png')} coords="anh" start={C(2)} end={cat} parallax={PARALLAX} {...may('vao', {x: 0.5, y: 0.3}, 0.4)}>
          <Chip t={t} tu={S(2) + 0.1} den={cum - 0.3} text="CẢM LẠNH: TỪ TỪ, NHẸ" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CanhAnh t={t} src={anh('03-den-xe-tai-trong-suong-mu.png')} coords="anh" start={cat} end={CE(2)} parallax={PARALLAX} {...may('vao', {x: 0.5, y: 0.25}, 0.4)} glow={{x: 0.5, y: 0.2, radius: 0.3, color: VANG, from: cat}} />
      </Cat>
      <LopPhu t={t} den={CE(2) - 0.05}>
        <TheChu t={t} tu={cum - 0.1} den={Math.min(cum + 2.7, CE(2) - 0.1)} text="CÚM: ĐỘT NGỘT" />
      </LopPhu>
    </>
  );
};

/* ---------- s3: sốt, ớn lạnh, đau mỏi người ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CanhAnh
      t={t}
      src={anh('04-dau-moi-toan-than.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      parallax={PARALLAX}
      from={{scale: 1.35, at: {x: 0.42, y: 0.5}}}
      to={{scale: 1.75, at: {x: 0.5, y: 0.55}}}
      callouts={[{text: 'Đau mỏi người', at: {x: 0.36, y: 0.47}, box: {x: 0.62, y: 0.42}, t: W(3, 'đau') - 0.3, end: E(3)}]}
      glow={{x: 0.45, y: 0.3, radius: 0.26, color: DO_NHAT, from: W(3, 'sốt')}}
    >
      <Chip t={t} tu={S(3) + 0.05} den={E(3) + 0.1} text="SỐT · ỚN LẠNH · MỆT RÃ RỜI" co={42} />
    </CanhAnh>
  </Cat>
);

/* ---------- s4: biến chứng (vùng nghiêm: không SFX vui) ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cum = W(4, 'Cúm');
  return (
    <Cat t={t} tu={C(4)} den={CE(4)}>
      <CanhAnh
        t={t}
        src={anh('05-phoi-viem-bien-chung.png')}
        coords="anh"
        start={C(4)}
        end={CE(4)}
        parallax={PARALLAX}
        dim={0.2}
        {...may('vao', {x: 0.5, y: 0.45}, 0.3)}
        callouts={[{text: 'Viêm phổi', at: {x: 0.36, y: 0.5}, box: {x: 0.6, y: 0.5}, t: W(4, 'viêm') - 0.8, end: E(4)}]}
      >
        <Chip t={t} tu={S(4) + 0.05} den={cum - 0.2} text="CẢM LẠNH: ÍT BIẾN CHỨNG NẶNG" co={38} />
        <Chip t={t} tu={cum - 0.1} den={E(4) + 0.1} text="CÚM CÓ THỂ BIẾN CHỨNG" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s5: nhóm dễ nặng ---------- */
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CanhAnh t={t} src={anh('06-ba-the-he-ban-tay.png')} coords="anh" start={C(5)} end={CE(5)} parallax={PARALLAX} dim={0.3} {...may('vao', {x: 0.5, y: 0.35}, 0.35)}>
      <Chip t={t} tu={S(5) + 0.05} den={E(5) + 0.1} text="NHÓM DỄ NẶNG" />
      <Hien t={t} tu={W(5, 'người') - 0.3} den={E(5) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Cần chú ý hơn"
          x={60}
          y={430}
          w={860}
          co={36}
          dong={[
            {text: 'Từ 65 tuổi trở lên', t: W(5, 'người'), bieuTuong: 'tuoiGia'},
            {text: 'Trẻ dưới 5 tuổi', t: W(5, 'trẻ'), bieuTuong: 'nguoi'},
            {text: 'Mang thai, mới sinh trong 2 tuần', t: W(5, 'phụ'), bieuTuong: 'nguoi'},
            {text: 'Bệnh mạn tính', t: W(5, 'người', 1), bieuTuong: 'tim'},
            {text: 'Suy giảm miễn dịch', t: W(5, 'suy'), bieuTuong: 'khienBaoVe'},
          ]}
        />
      </Hien>
      <Nguon t={t} tu={W(5, 'người')} den={E(5)} text="Bộ Y tế" />
    </CanhAnh>
  </Cat>
);

/* ---------- s6: khi nào đi khám ngay (vùng nghiêm) ---------- */
const Canh6 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(6)} den={CE(6)}>
    <CanhAnh t={t} src={anh('07-cap-cuu-benh-vien-dem.png')} coords="anh" start={C(6)} end={CE(6)} parallax={PARALLAX} dim={0.25} {...may('vao', {x: 0.45, y: 0.4}, 0.3)}>
      <TheChu t={t} tu={S(6) + 0.05} den={S(6) + 1.5} text="KHÓ THỞ · TỨC NGỰC: ĐI KHÁM NGAY" />
      <Hien t={t} tu={S(6) + 1.55} den={E(6) + 0.1} dy={0} style={{position: 'absolute', inset: 0}}>
        <DanhSachTick
          t={t}
          tieuDe="Đi khám ngay nếu"
          x={60}
          y={600}
          w={860}
          co={36}
          mau="do"
          dong={[
            {text: 'Khó thở, thở nhanh', t: W(6, 'khó')},
            {text: 'Tức ngực', t: W(6, 'tức')},
            {text: 'Lú lẫn', t: W(6, 'lú')},
            {text: 'Bệnh nền nặng lên nhanh', t: W(6, 'bệnh')},
          ]}
        />
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s7: kháng sinh không trị cúm, kháng virus trong 2 ngày đầu ---------- */
const Canh7 = ({t}: {t: number}) => {
  const khangVirus = W(7, 'kháng', 1);
  const hieu = W(7, 'hiệu');
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <CanhAnh t={t} src={anh('08-khang-sinh-khong-tri-cum.png')} coords="anh" start={C(7)} end={CE(7)} parallax={PARALLAX} {...may('vao', {x: 0.45, y: 0.5}, 0.35)}>
        <Chip t={t} tu={W(7, 'kháng') - 0.1} den={khangVirus - 0.35} text="KHÁNG SINH KHÔNG TRỊ CÚM" />
        <Hien t={t} tu={W(7, 'kháng')} den={khangVirus - 0.35} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'relative', width: 340, height: 340}}>
            <GachCheo size={340} />
          </div>
        </Hien>
        <Chip t={t} tu={khangVirus - 0.3} den={hieu - 0.1} text="KHÁNG VIRUS: BÁC SĨ CHỈ ĐỊNH" co={40} />
        <Chip t={t} tu={hieu - 0.05} den={E(7) + 0.1} text="HIỆU QUẢ NHẤT: 2 NGÀY ĐẦU" co={42} />
        <Hien t={t} tu={hieu + 0.2} den={E(7) + 0.1} dy={0} style={{position: 'absolute', left: 60, top: 450, width: 860}}>
          <The style={{padding: '24px 24px 20px'}}>
            <div style={{display: 'flex', gap: 10, justifyContent: 'center'}}>
              {Array.from({length: 7}, (_, i) => {
                const sang = i < 2 && t >= W(7, 'hai') + i * 0.35;
                return (
                  <div key={i} style={{width: 98, height: 100, borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 44, background: sang ? MAU.ham : 'rgba(255,255,255,0.12)', color: sang ? '#3a0a12' : 'rgba(255,255,255,0.75)', transform: `scale(${sang ? 1.06 : 1})`}}>
                    {i + 1}
                  </div>
                );
              })}
            </div>
            <Chu style={{fontWeight: 700, fontSize: 38, textAlign: 'center', marginTop: 14, color: '#fff'}}>Ngày kể từ lúc khởi bệnh</Chu>
          </The>
        </Hien>
        <Nguon t={t} tu={hieu} den={E(7)} text="CDC" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s8: chăm sóc ở nhà ---------- */
const Canh8 = ({t}: {t: number}) => {
  const qua = W(8, 'Quá');
  return (
    <Cat t={t} tu={C(8)} den={CE(8)}>
      <CanhAnh t={t} src={anh('09-nghi-ngoi-uong-nuoc.png')} coords="anh" start={C(8)} end={CE(8)} parallax={PARALLAX} dim={0.25} {...may('vao', {x: 0.6, y: 0.3}, 0.4)}>
        <Chip t={t} tu={S(8) + 0.05} den={qua - 0.15} text="CHĂM SÓC TẠI NHÀ" />
        <Chip t={t} tu={qua - 0.05} den={E(8) + 0.1} text="QUÁ 7 NGÀY KHÔNG ĐỠ: ĐI KHÁM" co={38} />
        <DanhSachTick
          t={t}
          tieuDe="Ở nhà"
          x={60}
          y={430}
          w={860}
          co={40}
          dong={[
            {text: 'Nghỉ ngơi', t: W(8, 'nghỉ'), bieuTuong: 'nha'},
            {text: 'Uống nhiều nước', t: W(8, 'uống'), bieuTuong: 'ly'},
            {text: 'Hạ sốt đúng liều', t: W(8, 'hạ'), bieuTuong: 'thuoc'},
          ]}
        />
        <Nguon t={t} tu={qua} den={E(8)} text="NHS" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s9: tiêm vắc xin cúm mỗi năm, giảm 40–60% ---------- */
const Canh9 = ({t}: {t: number}) => {
  const cat = W(9, 'Khi') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(9)} den={cat}>
        <CanhAnh t={t} src={anh('10-tiem-vac-xin-cum.png')} coords="anh" start={C(9)} end={cat} parallax={PARALLAX} {...may('vao', {x: 0.27, y: 0.25}, 0.4)}>
          <Chip t={t} tu={W(9, 'tiêm') - 0.1} den={cat} text="TIÊM VẮC XIN CÚM MỖI NĂM" co={42} />
          <Chip t={t} tu={W(9, 'sáu') - 0.1} den={cat} text="TỪ 6 THÁNG TUỔI TRỞ LÊN" co={42} y={SAFE.labelTop + 150} />
          <Nguon t={t} tu={W(9, 'sáu')} den={cat} text="CDC (Hoa Kỳ)" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(9)}>
        <CanhAnh t={t} src={anh('10-tiem-vac-xin-cum.png')} coords="anh" start={cat} end={CE(9)} parallax={PARALLAX} dim={0.3} {...may('ra', {x: 0.55, y: 0.3}, 0.45)}>
          <Hien t={t} tu={W(9, 'bốn') - 0.2} den={E(9) + 0.1} style={{position: 'absolute', left: 60, top: 400, width: 860}}>
            <The style={{padding: '30px 30px 26px', textAlign: 'center'}}>
              <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 14}}>
                <span style={{fontWeight: 900, fontSize: 150, lineHeight: 1, color: MAU.ham}}>40–60</span>
                <span style={{fontWeight: 800, fontSize: 80, color: '#fff'}}>%</span>
              </div>
              <Chu style={{fontWeight: 800, fontSize: 44, lineHeight: 1.25, marginTop: 10, color: '#fff'}}>giảm nguy cơ phải đi khám vì cúm</Chu>
              <Chu style={{fontWeight: 500, fontSize: 34, lineHeight: 1.3, marginTop: 10, color: 'rgba(255,255,255,0.85)'}}>khi vắc xin hợp chủng đang lưu hành</Chu>
            </The>
          </Hien>
          <Nguon t={t} tu={W(9, 'bốn')} den={E(9)} text="CDC" />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s10: cúm mùa tăng, đi lại tụ tập ---------- */
const Canh10 = ({t}: {t: number}) => {
  const tet = W(10, 'Đi');
  return (
    <Cat t={t} tu={C(10)} den={CE(10)}>
      <CanhAnh t={t} src={anh('11-ban-an-tet-dong-nguoi.png')} coords="anh" start={C(10)} end={CE(10)} parallax={PARALLAX} {...may('vao', {x: 0.5, y: 0.3}, 0.4)}>
        <Chip t={t} tu={S(10) + 0.05} den={tet - 0.15} text="CUỐI 2026: CÚM MÙA TĂNG" co={42} />
        <Chip t={t} tu={tet - 0.05} den={E(10) + 0.1} text="TỤ TẬP ĐÔNG: DỄ LÂY HƠN" co={42} />
        <Nguon t={t} tu={W(10, 'Cục')} den={E(10)} text="Cục Phòng bệnh, Bộ Y tế" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s11: phòng lây ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CanhAnh t={t} src={anh('12-rua-tay-deo-khau-trang.png')} coords="anh" start={C(11)} end={CE(11)} parallax={PARALLAX} dim={0.3} {...may('vao', {x: 0.6, y: 0.3}, 0.4)}>
      <Chip t={t} tu={S(11) + 0.05} den={E(11) + 0.1} text="PHÒNG LÂY CÚM" />
      <DanhSachTick
        t={t}
        tieuDe="Giữ cho nhau"
        x={60}
        y={430}
        w={860}
        co={38}
        dong={[
          {text: 'Nghỉ ở nhà: đỡ và hết sốt đủ 24 giờ', t: W(11, 'nghỉ'), bieuTuong: 'nha'},
          {text: 'Che miệng khi ho, hắt hơi', t: W(11, 'che'), bieuTuong: 'hoDai'},
          {text: 'Rửa tay', t: W(11, 'rửa'), bieuTuong: 'banTay'},
          {text: 'Đeo khẩu trang', t: W(11, 'đeo'), bieuTuong: 'khienBaoVe'},
          {text: 'Đừng thăm người già, em bé', t: W(11, 'đừng'), bieuTuong: 'tuoiGia'},
        ]}
      />
      <Nguon t={t} tu={W(11, 'nghỉ')} den={W(11, 'che')} text="CDC (Hoa Kỳ)" />
    </CanhAnh>
  </Cat>
);

/* ---------- s12: đóng vòng về đầu giường ---------- */
const Canh12 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(12)} den={CE(12)}>
    <CanhAnh t={t} src={anh('01-dau-giuong-cam-cum.png')} coords="anh" start={C(12)} end={CE(12)} parallax={PARALLAX} {...may('ra', {x: 0.4, y: 0.3}, 0.4)} glow={{x: 0.3, y: 0.3, radius: 0.34, color: VANG, from: C(12)}}>
      <Chip t={t} tu={W(12, 'sốt') - 0.1} den={W(12, 'nghĩ') - 0.1} text="SỐT ĐỘT NGỘT · ĐAU MỎI NGƯỜI" co={40} />
      <Chip t={t} tu={W(12, 'nghĩ') - 0.05} den={W(12, 'Follow') - 0.1} text="NGHĨ ĐẾN CÚM" />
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
    <Canh12 t={t} />
  </>
);
