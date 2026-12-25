/* V056, chương 5 (Điều trị ở mức tổng quát), chương 6 (Nguyên nhân và hiểu lầm) và chương 7 (Lời kết).
   Cảnh NGHIÊM (không SFX, máy chậm): c5-5, c5-6, c5-8, c5-9. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {SoLon, TieuDe} from '../../src/common/khuon-lai-them';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {CanhAnh} from '../../src/common/canh-anh';
import {Cat} from '../../src/common/khuon-lai';
import {P} from '../../src/timeline';
import {anh, C, CE, S, W} from './moc';
import {BuocThe, Chuong, HangTheLon, IMG, Mui, Phan, PhanCheo, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.5)';
/** Mốc bắt đầu màn kết (câu "Follow ..."); phụ đề tắt từ mốc này (xem video.tsx) */
export const tKet = () => W('c7-3', 'follow') - 0.3;

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => {
  const tSang = W('c5-9', 'điều có') - 0.1;
  const tc7 = C('c5-7') + 0.2;
  return (
    <>
      <Phan t={t} id="c5-1" src={IMG.hoaTri} from={{scale: 1.08, at: {x: 0.5, y: 0.5}}} to={{scale: 1.22, at: {x: 0.48, y: 0.5}}}>
        <Chuong t={t} id="c5-1" so={5} />
        <TheChu t={t} tu={W('c5-1', 'video')} x={90} y={170} w={1100} icon="bacSi" text="Chỉ là bức tranh chung. Không thay lời bác sĩ." co={40} sang dac />
        <TheChu t={t} tu={W('c5-1', 'quyết')} x={90} y={350} w={1100} icon="hoSo" text="Quyết định do bác sĩ và người bệnh cùng bàn" co={38} dac />
      </Phan>

      <Phan
        t={t}
        id="c5-2"
        src={IMG.hoaTri}
        from={{scale: 1.22, at: {x: 0.48, y: 0.5}}}
        to={{scale: 1.4, at: {x: 0.4, y: 0.5}}}
        callouts={[{text: 'Hóa trị', at: {x: 0.35, y: 0.5}, box: {x: 0.2, y: 0.25}, t: W('c5-2', 'hóa')}]}
      >
        <TheChu t={t} tu={W('c5-2', 'truyền')} x={1130} y={170} w={740} icon="giot" text="Truyền máu" co={38} />
        <TheChu t={t} tu={W('c5-2', 'kháng')} x={1130} y={320} w={740} icon="thuoc" text="Kháng sinh hỗ trợ" co={38} />
      </Phan>

      <Phan t={t} id="c5-3" src={IMG.thuoc} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.28, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c5-3', 'với')} x={90} y={170} w={900} icon="thuoc" text="CML: thuốc nhắm trúng đích" co={40} sang dac />
        <TheChu t={t} tu={W('c5-3', 'tế bào')} x={90} y={330} w={900} icon="diTruyen" text="Có một protein bất thường làm tế bào phát triển mất kiểm soát" co={34} dac />
        <TheChu t={t} tu={W('c5-3', 'thuốc dạng')} x={90} y={540} w={900} icon="thuoc" gach text="Thuốc uống mỗi ngày chặn đúng protein đó" co={34} sang dac />
        <TheChu t={t} tu={W('c5-3', 'theo')} x={1000} y={170} w={870} icon="tick" text="Đa số người bệnh đáp ứng, thường kéo dài nhiều năm" co={34} dac />
        <Nguon t={t} tu={S('c5-3') + 1} text="Hội Ung thư Hoa Kỳ" />
      </Phan>

      <Phan t={t} id="c5-4" src={IMG.ongMau} dim={0.5} blur={3} from={{scale: 1.15, at: {x: 0.35, y: 0.5}}} to={{scale: 1.6, at: {x: 0.65, y: 0.5}}}>
        <TheChu t={t} tu={S('c5-4') + 0.3} x={330} y={170} w={1260} icon="dongHoCat" text="CLL giai đoạn sớm, chưa có triệu chứng" co={44} sang dac />
        <TheChu t={t} tu={W('c5-4', 'theo')} x={330} y={350} w={1260} icon="lich" text="Nhiều người chỉ cần theo dõi định kỳ" phu="chưa cần điều trị ngay" co={44} dac />
        <BuocThe t={t} tu={W('c5-4', 'theo') + 0.8} x={330} y={580} w={350} icon="lich" text="Khám định kỳ" co={32} />
        <Mui t={t} tu={W('c5-4', 'theo') + 1.6} x={702} y={690} size={56} />
        <BuocThe t={t} tu={W('c5-4', 'theo') + 1.6} x={780} y={580} w={350} icon="ongNghiem" text="Xét nghiệm máu" co={32} />
        <Mui t={t} tu={W('c5-4', 'chưa') - 0.2} x={1152} y={690} size={56} />
        <BuocThe t={t} tu={W('c5-4', 'chưa') - 0.2} x={1230} y={580} w={350} icon="bacSi" text="Điều trị khi cần" co={32} sang />
        <Nguon t={t} tu={S('c5-4') + 1} text="Viện Ung thư Quốc gia Hoa Kỳ (NCI)" />
      </Phan>

      {/* c5-5 NGHIÊM: CAR-T, ba bước trên đáy ảnh, nhạc hạ nhẹ */}
      <Phan
        t={t}
        id="c5-5"
        src={IMG.carT}
        from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
        to={{scale: 1.28, at: {x: 0.5, y: 0.48}}}
        callouts={[
          {text: 'Tế bào T', at: {x: 0.32, y: 0.5}, box: {x: 0.16, y: 0.24}, t: W('c5-5', 'tế bào t') + 0.2},
          {text: 'Tế bào bệnh', at: {x: 0.66, y: 0.5}, box: {x: 0.84, y: 0.24}, t: W('c5-5', 'nhận')},
        ]}
      >
        <TheChu t={t} tu={W('c5-5', 'liệu pháp này')} x={90} y={170} w={1100} icon="canhBao" text="Chỉ cho một số người; có thể có tác dụng phụ nghiêm trọng" co={34} dac />
        <BuocThe t={t} tu={W('c5-5', 'tế bào t')} x={90} y={560} w={540} icon="giot" text="Bước 1: Lấy tế bào T từ máu người bệnh" co={36} />
        <BuocThe t={t} tu={W('c5-5', 'biến')} x={690} y={560} w={540} icon="diTruyen" text="Bước 2: Biến đổi trong phòng thí nghiệm" co={36} />
        <BuocThe t={t} tu={W('c5-5', 'truyền')} x={1290} y={560} w={540} icon="ongTiem" text="Bước 3: Truyền trở lại" co={36} sang />
      </Phan>

      {/* c5-6 NGHIÊM: ghép tế bào gốc */}
      <Phan t={t} id="c5-6" src={IMG.tteGoc} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c5-6', 'ghép')} x={90} y={170} w={900} icon="xuong" text="Ghép tế bào gốc (ghép tủy)" co={40} sang dac />
        <BuocThe t={t} tu={W('c5-6', 'sau')} x={90} y={560} w={540} icon="thuocGiot" text="Điều trị liều rất cao" co={36} />
        <BuocThe t={t} tu={W('c5-6', 'người hiến')} x={690} y={560} w={540} icon="giot" text="Truyền tế bào gốc khoẻ của người hiến" co={36} />
        <BuocThe t={t} tu={W('c5-6', 'dựng')} x={1290} y={560} w={540} icon="xuong" text="Dựng lại tủy xương" co={36} sang />
        <TheChu t={t} tu={W('c5-6', 'đây')} x={1000} y={170} w={870} icon="canhBao" text="Điều trị nặng, có biến chứng nghiêm trọng" co={34} dac />
      </Phan>

      <PhanCheo
        t={t}
        id="c5-7"
        src={IMG.tteGoc}
        src2={IMG.giaDinh}
        tCheo={tc7}
        dai={1.8}
        p1={{from: {scale: 1.25, at: {x: 0.5, y: 0.5}}, to: {scale: 1.3, at: {x: 0.5, y: 0.5}}}}
        p2={{from: {scale: 1.15, at: {x: 0.5, y: 0.5}}, to: {scale: 1.3, at: {x: 0.5, y: 0.52}}, glow: {x: 0.5, y: 0.55, radius: 0.34, color: HO_PHACH, from: tc7 + 1.8}}}
        kids2={
          <>
            <TheChu t={t} tu={S('c5-7') + 0.3} x={90} y={170} w={1100} icon="banTay" text="Điều trị hỗ trợ và chăm sóc giảm nhẹ" co={42} sang dac />
            <TheChu t={t} tu={W('c5-7', 'giúp')} x={90} y={350} w={1100} icon="tick" text="Bớt khó chịu, bớt lo lắng, hỗ trợ cả gia đình" co={36} dac />
          </>
        }
      />

      {/* c5-8 NGHIÊM: một con số, chữ hiện chậm, nền sơ đồ tối */}
      <Phan t={t} id="c5-8" src={IMG.carT} dim={0.62} blur={6} from={{scale: 1.2, at: {x: 0.45, y: 0.5}}} to={{scale: 1.4, at: {x: 0.55, y: 0.5}}}>
        <TieuDe t={t} tu={S('c5-8') + 0.5} text="Sống sau 5 năm: con số chung" top={150} co={54} />
        <SoLon t={t} tu={W('c5-8', 'sáu')} so="khoảng 69%" moTa="người mắc bệnh bạch cầu còn sống sau 5 năm" phu="tính chung mọi loại bệnh bạch cầu và mọi lứa tuổi, giai đoạn 2016–2022" x={160} y={260} w={1600} co={190} />
        <Nguon t={t} tu={S('c5-8') + 1} text="NCI SEER" />
      </Phan>

      {/* c5-9 NGHIÊM: hai số của trẻ em trên nền sơ đồ, rồi ảnh gia đình sáng dần khi nói "y học đã tiến bộ" */}
      <Phan t={t} id="c5-9" src={IMG.phet} dim={0.62} blur={6} from={{scale: 1.2, at: {x: 0.55, y: 0.5}}} to={{scale: 1.4, at: {x: 0.45, y: 0.5}}}>
        <TieuDe t={t} tu={S('c5-9') + 0.5} den={tSang - 0.1} text="Ở trẻ em, kết quả khác hơn" top={130} co={54} />
        <SoLon t={t} tu={W('c5-9', 'all')} den={tSang - 0.1} so="khoảng 90%" moTa="ALL ở trẻ em" x={120} y={240} w={820} co={130} />
        <SoLon t={t} tu={W('c5-9', 'aml')} den={tSang - 0.1} so="65–70%" moTa="AML ở trẻ em" x={980} y={240} w={820} co={130} />
        <TheChu t={t} tu={W('c5-9', 'đây')} den={tSang - 0.1} x={120} y={640} w={1680} icon="canhBao" text="Số trung bình của nhóm trẻ điều trị cách đây ít nhất 5 năm, không dự đoán cho riêng ai" co={34} dac />
        <Nguon t={t} tu={S('c5-9') + 1} den={tSang - 0.1} text="Hội Ung thư Hoa Kỳ" />
      </Phan>
      <Cat t={t} tu={tSang} den={CE('c5-9')}>
        <div style={{position: 'absolute', inset: 0, opacity: P(t, tSang, 2.2)}}>
          <CanhAnh t={t} src={anh(IMG.giaDinh)} coords="anh" aspect={3 / 2} start={tSang} end={CE('c5-9')} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.22, at: {x: 0.5, y: 0.5}}} glow={{x: 0.5, y: 0.55, radius: 0.36, color: HO_PHACH, from: tSang + 1.5}}>
            <TheChu t={t} tu={tSang + 1.8} x={90} y={170} w={1100} icon="tick" text="Y học đã tiến bộ, người bệnh có nhiều lựa chọn hơn" co={38} sang dac />
          </CanhAnh>
        </div>
      </Cat>
    </>
  );
};

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c6-1" src={IMG.tuy} dim={0.45} blur={4} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.3, at: {x: 0.5, y: 0.5}}}>
      <Chuong t={t} id="c6-1" so={6} />
      <TheChu t={t} tu={W('c6-1', 'câu')} x={190} y={300} w={1540} icon="dauHoi" text="Đa số người bệnh: chưa rõ nguyên nhân" co={52} sang dac />
      <Nguon t={t} tu={S('c6-1') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c6-2" src={IMG.diTruyen} dim={0.6} blur={4} from={{scale: 1.15, at: {x: 0.4, y: 0.5}}} to={{scale: 1.6, at: {x: 0.6, y: 0.5}}}>
      <TieuDe t={t} tu={S('c6-2') + 0.3} text="Những yếu tố có thể làm tăng nguy cơ" top={110} co={50} />
      <LuoiThe
        t={t}
        cot={3}
        co={40}
        vung={{x: 150, y: 210, w: 1620, h: 520}}
        muc={[
          {bieuTuong: 'thuocLa', tieuDe: 'Hút thuốc lá', t: W('c6-2', 'hút')},
          {bieuTuong: 'loThuoc', tieuDe: 'Benzen (hóa chất)', t: W('c6-2', 'benzen')},
          {bieuTuong: 'tiaXa', tieuDe: 'Bức xạ liều cao', t: W('c6-2', 'bức')},
          {bieuTuong: 'thuocGiot', tieuDe: 'Từng hóa trị hoặc xạ trị', t: W('c6-2', 'từng')},
          {bieuTuong: 'diTruyen', tieuDe: 'Một số hội chứng di truyền', t: W('c6-2', 'di truyền')},
          {bieuTuong: 'giot', tieuDe: 'Bệnh máu mạn tính', t: W('c6-2', 'bệnh máu')},
        ]}
      />
      <TheChu t={t} tu={W('c6-2', 'có yếu')} x={150} y={770} w={1620} icon="canhBao" text="Có yếu tố nguy cơ không có nghĩa là chắc chắn bị bệnh" co={42} sang dac />
    </Phan>

    <Phan t={t} id="c6-3" src={IMG.giaDinh} dim={0.5} blur={3} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.5, y: 0.5}}}>
      <HangTheLon
        t={t}
        x={150}
        y={200}
        w={1620}
        h={560}
        co={56}
        muc={[
          {icon: 'tick', text: 'Ung thư máu không lây', phu: 'Ăn chung, ở chung, chăm sóc người bệnh đều không lây', t: W('c6-3', 'thứ nhất'), tPhu: W('c6-3', 'bạn')},
          {icon: 'banTay', text: 'Người bệnh không có lỗi', phu: 'Ngoài hút thuốc lá, chưa có thói quen nào được chứng minh là gây bệnh bạch cầu', t: W('c6-3', 'thứ hai'), tPhu: W('c6-3', 'ngoài')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c6-4" src={IMG.binhMinh} dim={0.55} blur={4} from={{scale: 1.2, at: {x: 0.35, y: 0.55}}} to={{scale: 1.55, at: {x: 0.65, y: 0.5}}}>
      <TheChu t={t} tu={S('c6-4') + 0.3} x={330} y={150} w={1260} icon="canhBao" text="Chưa có cách phòng ngừa được chứng minh cho phần lớn các loại" co={36} dac />
      <div style={{opacity: P(t, W('c6-4', 'không') - 0.4, 0.4)}}>
      <DanhSachTick
        t={t}
        x={330}
        y={340}
        w={1260}
        co={40}
        tieuDe="Việc chủ động nhất"
        dong={[
          {text: 'Không hút thuốc lá', t: W('c6-4', 'không'), bieuTuong: 'thuocLa'},
          {text: 'Tránh hóa chất độc hại như benzen ở nơi làm việc', t: W('c6-4', 'tránh'), bieuTuong: 'loThuoc'},
          {text: 'Đi khám sớm khi dấu hiệu kéo dài', t: W('c6-4', 'đi khám'), bieuTuong: 'bacSi'},
        ]}
      />
      </div>
      <Nguon t={t} tu={S('c6-4') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => {
  const tc = W('c7-1', 'mệt') - 0.3;
  return (
    <>
      <PhanCheo
        t={t}
        id="c7-1"
        src={IMG.giaDinh}
        src2={IMG.binhMinh}
        tCheo={tc}
        dai={1.8}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.2, at: {x: 0.5, y: 0.5}}}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.25, at: {x: 0.5, y: 0.5}}, glow: {x: 0.5, y: 0.5, radius: 0.4, color: HO_PHACH, from: tc + 2}}}
        kids1={
          <>
            <Chuong t={t} id="c7-1" so={7} />
            <TheChu t={t} tu={S('c7-1') + 0.4} x={90} y={170} w={1300} icon="tick" text="Ung thư máu là tên gọi chung; bệnh bạch cầu là một nhóm" co={38} sang dac />
          </>
        }
        kids2={<TheChu t={t} tu={tc + 1.9} x={90} y={170} w={1300} icon="canhBao" text="Đừng tự chẩn đoán, cũng đừng bỏ qua khi dấu hiệu kéo dài" co={38} dac />}
      />

      <Phan t={t} id="c7-2" src={IMG.giaDinh} from={{scale: 1.8, at: {x: 0.3, y: 0.6}}} to={{scale: 1.5, at: {x: 0.4, y: 0.58}}}>
        <DanhSachTick
          t={t}
          nhe
          x={950}
          y={170}
          w={930}
          co={34}
          tieuDe="Điều cần nhớ"
          dong={[
            {text: 'Công thức máu: bước đầu', t: W('c7-2', 'công'), bieuTuong: 'ongNghiem'},
            {text: 'Chẩn đoán chắc chắn: bác sĩ huyết học', t: W('c7-2', 'chẩn'), bieuTuong: 'bacSi'},
            {text: 'Điều trị nhiều hướng, kèm chăm sóc hỗ trợ', t: W('c7-2', 'điều'), bieuTuong: 'banTay'},
          ]}
        />
      </Phan>

      <Phan t={t} id="c7-3" src={IMG.banKham} dim={0.35} blur={3} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.3, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c7-3', 'nếu')} den={tKet()} x={190} y={190} w={1540} icon="bacSi" text="Một buổi khám cho câu trả lời chắc chắn hơn mọi nỗi lo" co={42} sang dac />
        <TheChu t={t} tu={W('c7-3', 'hãy')} den={tKet()} x={190} y={380} w={1540} icon="chiaSe" text="Chia sẻ video này cho người thân đang băn khoăn" co={42} dac />
        <ManKetRuou t={t} tu={tKet()} />
      </Phan>
    </>
  );
};
