/* V056, chương 2 (Máu được tạo ra thế nào), chương 3 (Dấu hiệu cần để ý) và chương 4 (Chẩn đoán).
   Cảnh NGHIÊM (tế bào bất thường, không SFX, máy chậm): c2-2, c2-3. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {S, W} from './moc';
import {BuocThe, Chuong, HangTheLon, IMG, Mui, Phan, PhanCheo, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.5)';
const DO_DIU = 'rgba(255,90,80,0.45)';

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => {
  const tc1 = W('c2-1', 'trung');
  const tc2 = W('c2-2', 'biến');
  return (
    <>
      <PhanCheo
        t={t}
        id="c2-1"
        src={IMG.tuy}
        src2={IMG.chau}
        tCheo={tc1}
        dai={1.5}
        p1={{from: {scale: 1.3, at: {x: 0.5, y: 0.45}}, to: {scale: 1.1, at: {x: 0.5, y: 0.45}}}}
        p2={{
          from: {scale: 1.05, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.3, at: {x: 0.5, y: 0.45}},
          glow: {x: 0.5, y: 0.45, radius: 0.28, color: DO_DIU, from: tc1 + 1.6, pulse: true},
          callouts: [{text: 'Xương chậu', at: {x: 0.55, y: 0.42}, box: {x: 0.22, y: 0.3}, t: tc1 + 1.7}],
        }}
        kids1={<Chuong t={t} id="c2-1" so={2} />}
        kids2={
          <>
            <TheChu t={t} tu={W('c2-1', 'hồng')} x={1230} y={170} w={640} icon="binhOxy" text="Hồng cầu: mang oxy" co={36} />
            <TheChu t={t} tu={W('c2-1', 'bạch')} x={1230} y={330} w={640} icon="khienBaoVe" text="Bạch cầu: chống nhiễm trùng" co={36} />
            <TheChu t={t} tu={W('c2-1', 'tiểu')} x={1230} y={490} w={640} icon="giot" text="Tiểu cầu: giúp máu đông" co={36} />
          </>
        }
      />

      {/* c2-2 NGHIÊM: ảnh 03 chéo dần sang ảnh 04 đúng khung và màu, glow đỏ dịu quanh cụm tế bào non */}
      <PhanCheo
        t={t}
        id="c2-2"
        src={IMG.mau}
        src2={IMG.mauBenh}
        tCheo={tc2}
        dai={2}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.18, at: {x: 0.5, y: 0.5}}}}
        p2={{
          from: {scale: 1.18, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.35, at: {x: 0.5, y: 0.5}},
          glow: {x: 0.5, y: 0.5, radius: 0.3, color: DO_DIU, from: tc2 + 2, pulse: true},
          callouts: [{text: 'Tế bào non bất thường', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.22}, t: Math.max(W('c2-2', 'những'), tc2 + 2.2)}],
        }}
      />

      {/* c2-3 NGHIÊM: đẩy rất chậm, mũi tên chảy từ cụm tế bào sang phải */}
      <Phan
        t={t}
        id="c2-3"
        src={IMG.mauBenh}
        from={{scale: 1.3, at: {x: 0.5, y: 0.5}}}
        to={{scale: 1.45, at: {x: 0.55, y: 0.5}}}
        glow={{x: 0.5, y: 0.5, radius: 0.3, color: DO_DIU, from: S('c2-3') + 0.3, pulse: true}}
        flows={[{from: {x: 0.5, y: 0.5}, to: {x: 0.88, y: 0.42}, t: W('c2-3', 'tràn') - 0.6, cong: 0.14, color: 'rgba(255,120,100,0.9)'}]}
        callouts={[{text: 'Có thể tràn vào máu', at: {x: 0.86, y: 0.43}, box: {x: 0.76, y: 0.68}, t: W('c2-3', 'tràn')}]}
      />

      <Phan t={t} id="c2-4" src={IMG.mau} dim={0.5} blur={4} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.45, y: 0.5}}}>
        <HangTheLon
          t={t}
          x={150}
          y={240}
          w={1620}
          h={520}
          co={50}
          muc={[
            {icon: 'thieuMau', text: 'Thiếu hồng cầu', phu: 'Mệt, xanh xao', t: W('c2-4', 'thiếu hồng'), tPhu: W('c2-4', 'gây')},
            {icon: 'nhiemTrung', text: 'Thiếu bạch cầu khoẻ', phu: 'Dễ nhiễm trùng', t: W('c2-4', 'thiếu bạch'), tPhu: W('c2-4', 'làm dễ')},
            {icon: 'giot', text: 'Thiếu tiểu cầu', phu: 'Bầm tím, chảy máu', t: W('c2-4', 'thiếu tiểu'), tPhu: W('c2-4', 'gây', 1)},
          ]}
        />
        <Nguon t={t} tu={S('c2-4') + 1} text="Hội Ung thư Hoa Kỳ" />
      </Phan>

      <Phan t={t} id="c2-5" src={IMG.mau} from={{scale: 1.15, at: {x: 0.55, y: 0.5}}} to={{scale: 1.3, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c2-5', 'thể mạn')} x={90} y={170} w={1100} icon="dongHoCat" text="Thể mạn tính: tiến triển chậm, nhiều người chưa có triệu chứng" co={38} />
        <TheChu t={t} tu={W('c2-5', 'phát')} x={90} y={380} w={1100} icon="ongNghiem" text="Có thể phát hiện tình cờ khi xét nghiệm máu vì lý do khác" co={38} sang />
      </Phan>
    </>
  );
};

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => {
  const tc = W('c3-2', 'chảy');
  return (
    <>
      <Phan t={t} id="c3-1" src={IMG.metMoi} from={{scale: 1.05, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.52, y: 0.5}}}>
        <Chuong t={t} id="c3-1" so={3} />
        <TheChu t={t} tu={W('c3-1', 'do')} x={90} y={170} w={760} icon="thieuMau" text="Do thiếu hồng cầu" co={42} sang />
        <LuoiThe
          t={t}
          cot={5}
          nhe
          co={32}
          vung={{x: 90, y: 340, w: 1740, h: 300}}
          muc={[
            {bieuTuong: 'nguoiLeoDoc', tieuDe: 'Mệt mỏi', t: W('c3-1', 'mệt')},
            {bieuTuong: 'nguoi', tieuDe: 'Yếu người', t: W('c3-1', 'yếu')},
            {bieuTuong: 'thieuMau', tieuDe: 'Da xanh xao', t: W('c3-1', 'da')},
            {bieuTuong: 'mat', tieuDe: 'Hoa mắt', t: W('c3-1', 'hoa mắt')},
            {bieuTuong: 'hitTho', tieuDe: 'Khó thở', t: W('c3-1', 'khó')},
          ]}
        />
      </Phan>

      <PhanCheo
        t={t}
        id="c3-2"
        src={IMG.bamTim}
        src2={IMG.chayMau}
        tCheo={tc}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.25, at: {x: 0.48, y: 0.5}}, callouts: [{text: 'Bầm tím không rõ vì sao', at: {x: 0.5, y: 0.5}, box: {x: 0.72, y: 0.3}, t: W('c3-2', 'dễ')}]}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.25, at: {x: 0.5, y: 0.5}}, callouts: [{text: 'Chảy máu cam, chân răng', at: {x: 0.5, y: 0.5}, box: {x: 0.74, y: 0.28}, t: tc + 1.7}]}}
        kids1={
          <>
            <TheChu t={t} tu={W('c3-2', 'do')} x={90} y={170} w={900} icon="nhiemTrung" text="Thiếu bạch cầu khoẻ" co={40} sang />
            <TheChu t={t} tu={W('c3-2', 'hay sốt')} x={90} y={330} w={900} icon="canhBao" text="Hay sốt" co={38} />
            <TheChu t={t} tu={W('c3-2', 'nhiễm')} x={90} y={470} w={900} icon="nhiemTrung" text="Nhiễm trùng lâu khỏi, tái đi tái lại" co={38} />
            <TheChu t={t} tu={W('c3-2', 'do', 1)} x={90} y={640} w={900} icon="giot" text="Thiếu tiểu cầu: dễ bầm tím" co={38} sang />
          </>
        }
        kids2={<TheChu t={t} tu={tc + 1.7} x={90} y={170} w={1000} icon="giot" text="Chảy máu cam hoặc chân răng, nhiều hoặc lặp lại" co={38} sang />}
      />

      <Phan t={t} id="c3-3" src={IMG.chau} dim={0.5} blur={3} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.5, y: 0.5}}}>
        <LuoiThe
          t={t}
          cot={3}
          nhe
          co={40}
          vung={{x: 150, y: 170, w: 1620, h: 660}}
          muc={[
            {bieuTuong: 'xuong', tieuDe: 'Đau xương hoặc khớp', t: W('c3-3', 'đau')},
            {bieuTuong: 'bung', tieuDe: 'Bụng đầy tức', t: W('c3-3', 'bụng')},
            {bieuTuong: 'nhiemTrung', tieuDe: 'Hạch to ở cổ, nách, bẹn', t: W('c3-3', 'hạch')},
            {bieuTuong: 'giot', tieuDe: 'Đổ mồ hôi ban đêm', t: W('c3-3', 'đổ')},
            {bieuTuong: 'canNang', tieuDe: 'Sụt cân không rõ lý do', t: W('c3-3', 'sụt')},
          ]}
        />
      </Phan>

      <Phan t={t} id="c3-4" src={IMG.banKham} dim={0.3} blur={2} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c3-4', 'xin')} x={190} y={170} w={1540} icon="canhBao" text="Không dấu hiệu nào là riêng của bệnh bạch cầu" co={46} sang dac />
        <TheChu t={t} tu={W('c3-4', 'thiếu')} x={190} y={350} w={700} icon="thieuMau" text="Thiếu sắt" co={40} dac />
        <TheChu t={t} tu={W('c3-4', 'nhiễm')} x={930} y={350} w={800} icon="virus" text="Nhiễm virus" co={40} dac />
        <TheChu t={t} tu={W('c3-4', 'phần')} x={190} y={540} w={1540} icon="khienBaoVe" text="Phần lớn người có các dấu hiệu này không bị ung thư máu" co={44} sang dac />
      </Phan>

      <Phan t={t} id="c3-5" src={IMG.banKham} from={{scale: 1.2, at: {x: 0.45, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
        <DanhSachTick
          t={t}
          nhe
          x={70}
          y={170}
          w={900}
          co={36}
          tieuDe="Khi nào nên đi khám"
          dong={[
            {text: 'Dấu hiệu kéo dài', t: W('c3-5', 'kéo')},
            {text: 'Không đỡ dù đã nghỉ ngơi', t: W('c3-5', 'không')},
            {text: 'Nhiều dấu hiệu cùng lúc', t: W('c3-5', 'nhiều')},
          ]}
        />
        <BuocThe t={t} tu={W('c3-5', 'bác')} x={1010} y={230} w={250} icon="bacSi" text="Bác sĩ gia đình" co={30} />
        <Mui t={t} tu={W('c3-5', 'xét')} x={1262} y={330} size={56} />
        <BuocThe t={t} tu={W('c3-5', 'xét')} x={1330} y={230} w={250} icon="ongNghiem" text="Xét nghiệm" co={30} />
        <Mui t={t} tu={W('c3-5', 'chuyên')} x={1582} y={330} size={56} />
        <BuocThe t={t} tu={W('c3-5', 'chuyên')} x={1650} y={230} w={250} icon="hoSo" text="Chuyên khoa huyết học" co={30} sang />
      </Phan>

      {/* c3-6: thẻ cấp cứu viền đỏ trên nền sơ đồ */}
      <Phan t={t} id="c3-6" src={IMG.chayMau} dim={0.6} blur={4} from={{scale: 1.2, at: {x: 0.55, y: 0.5}}} to={{scale: 1.55, at: {x: 0.45, y: 0.5}}}>
        <DanhSachTick
          t={t}
          mau="do"
          x={330}
          y={150}
          w={1260}
          co={40}
          tieuDe="Đi cấp cứu ngay nếu có"
          dong={[
            {text: 'Sốt cao kèm rét run', t: W('c3-6', 'sốt'), bieuTuong: 'canhBao'},
            {text: 'Khó thở', t: W('c3-6', 'khó'), bieuTuong: 'hitTho'},
            {text: 'Chảy máu không cầm được', t: W('c3-6', 'chảy'), bieuTuong: 'giot'},
            {text: 'Đau đầu dữ dội', t: W('c3-6', 'đau'), bieuTuong: 'canhBao'},
            {text: 'Lú lẫn, nói ngọng, yếu một bên người', t: W('c3-6', 'lú'), bieuTuong: 'canhBao'},
          ]}
        />
        <Nguon t={t} tu={S('c3-6') + 1} text="Hội Ung thư Hoa Kỳ; Sức khoẻ & Đời sống" />
      </Phan>
    </>
  );
};

/* ---------- chương 4 ---------- */
export const Canh4 = ({t}: {t: number}) => {
  const tc1 = W('c4-1', 'soi');
  const tc3 = W('c4-3', 'thường');
  return (
    <>
      <PhanCheo
        t={t}
        id="c4-1"
        src={IMG.ongMau}
        src2={IMG.phet}
        tCheo={tc1}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.25, at: {x: 0.5, y: 0.5}}, callouts: [{text: 'Công thức máu', at: {x: 0.68, y: 0.47}, box: {x: 0.4, y: 0.2}, t: W('c4-1', 'xét')}]}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.25, at: {x: 0.5, y: 0.5}}, callouts: [{text: 'Phết máu ngoại vi', at: {x: 0.5, y: 0.55}, box: {x: 0.74, y: 0.3}, t: tc1 + 1.7}]}}
        kids1={<Chuong t={t} id="c4-1" so={4} />}
        kids2={<TheChu t={t} tu={W('c4-1', 'có tế')} x={90} y={170} w={1000} icon="kinhHienVi" text="Xem hình dạng tế bào, có tế bào non bất thường không" co={36} />}
      />

      <Phan t={t} id="c4-2" src={IMG.ongMau} from={{scale: 1.3, at: {x: 0.55, y: 0.5}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
        <BuocThe t={t} tu={W('c4-2', 'công')} x={150} y={190} w={640} icon="ongNghiem" text="Bước 1: Công thức máu" co={38} />
        <Mui t={t} tu={W('c4-2', 'khi bất')} x={830} y={290} size={90} />
        <BuocThe t={t} tu={W('c4-2', 'khi bất')} x={1000} y={190} w={700} icon="kinhHienVi" text="Bước 2: Xét nghiệm chuyên sâu" co={38} sang />
        <TheChu t={t} tu={W('c4-2', 'riêng')} x={150} y={560} w={1550} icon="canhBao" text="Riêng công thức máu chưa đủ để kết luận" co={42} dac />
        <Nguon t={t} tu={S('c4-2') + 1} text="Dân trí (ThS.BS Nguyễn Duy Anh)" />
      </Phan>

      <PhanCheo
        t={t}
        id="c4-3"
        src={IMG.chonHut}
        src2={IMG.chau}
        tCheo={tc3}
        dai={1.5}
        p1={{from: {scale: 1.05, at: {x: 0.5, y: 0.5}}, to: {scale: 1.2, at: {x: 0.5, y: 0.5}}, callouts: [{text: 'Chọc hút và sinh thiết tủy xương', at: {x: 0.42, y: 0.26}, box: {x: 0.72, y: 0.3}, t: W('c4-3', 'chọc')}]}}
        p2={{
          from: {scale: 1.05, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.3, at: {x: 0.5, y: 0.45}},
          glow: {x: 0.5, y: 0.45, radius: 0.22, color: HO_PHACH, from: tc3 + 1.6, pulse: true},
          callouts: [{text: 'Thường lấy ở phía sau xương chậu', at: {x: 0.5, y: 0.3}, box: {x: 0.25, y: 0.3}, t: tc3 + 1.7}],
        }}
        kids2={<TheChu t={t} tu={W('c4-3', 'với')} x={1000} y={170} w={870} icon="hoSo" text="Bạch cầu cấp: thường cần xem mẫu tủy mới chẩn đoán" co={34} dac />}
      />

      <Phan t={t} id="c4-4" src={IMG.diTruyen} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c4-4', 'dấu')} x={90} y={170} w={800} icon="kinhHienVi" text="Dấu ấn miễn dịch" co={40} />
        <TheChu t={t} tu={W('c4-4', 'di truyền')} x={90} y={330} w={800} icon="diTruyen" text="Xét nghiệm di truyền" co={40} />
        <Mui t={t} tu={W('c4-4', 'nhờ')} x={920} y={250} size={90} />
        <TheChu t={t} tu={W('c4-4', 'biết')} x={1040} y={170} w={830} icon="tick" text="Biết chính xác loại bệnh" co={40} sang />
        <TheChu t={t} tu={W('c4-4', 'chọn')} x={1040} y={330} w={830} icon="hoSo" text="Chọn hướng điều trị phù hợp" co={40} sang />
        <Nguon t={t} tu={S('c4-4') + 1} text="Hội Ung thư Hoa Kỳ" />
      </Phan>

      <Phan t={t} id="c4-5" src={IMG.banKham} from={{scale: 1.1, at: {x: 0.45, y: 0.5}}} to={{scale: 1.3, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c4-5', 'hiện')} x={90} y={170} w={1200} icon="canhBao" text="Chưa có xét nghiệm tầm soát cho người khoẻ mạnh (bạch cầu cấp)" co={38} dac />
        <TheChu t={t} tu={W('c4-5', 'cách')} x={90} y={400} w={1200} icon="bacSi" text="Cách tốt nhất: đi khám khi dấu hiệu kéo dài" co={42} sang dac />
        <Nguon t={t} tu={S('c4-5') + 1} text="Hội Ung thư Hoa Kỳ" />
      </Phan>
    </>
  );
};
