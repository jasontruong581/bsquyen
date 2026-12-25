/* V068, chương 2 (LDL, HDL, triglyceride), chương 3 (Mỡ máu và xơ vữa động mạch) và chương 4 (Khi nào cần xét nghiệm).
   Cảnh NGHIÊM (số tử vong tim mạch, không SFX, máy chậm): c3-3, c3-4. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {S, W} from './moc';
import {BuocThe, Chuong, HangTheLon, IMG, Mui, Phan, PhanCheo, TheChu} from './chung';
import {BieuDoCot, HangSo} from './thanh-phan';

const XANH = '#7fd8a0';
const DO = '#ff6b5e';

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c2-1" src={IMG.lipo} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.55, y: 0.5}}}>
      <Chuong t={t} id="c2-1" so={2} />
      <TheChu t={t} tu={W('c2-1', 'mạch')} x={90} y={170} w={1000} icon="duong" text="Mạch máu là con đường" co={38} dac />
      <TheChu t={t} tu={W('c2-1', 'lipoprotein')} x={90} y={320} w={1000} icon="giot" text="Lipoprotein là xe chở cholesterol" co={38} dac />
      <TheChu t={t} tu={W('c2-1', 'ldl')} x={90} y={470} w={1000} icon="canhBao" text="LDL: bỏ cholesterol lại ở thành mạch" co={38} sang dac />
      <TheChu t={t} tu={W('c2-1', 'vì')} x={90} y={620} w={1000} icon="giot" mau={DO} text="LDL là cholesterol “xấu”" co={42} dac />
    </Phan>

    <Phan t={t} id="c2-2" src={IMG.ongMau} dim={0.62} blur={6} from={{scale: 1.2, at: {x: 0.5, y: 0.5}}} to={{scale: 1.55, at: {x: 0.5, y: 0.5}}}>
      <BuocThe t={t} tu={W('c2-2', 'hdl')} x={90} y={170} w={400} icon="giot" text="HDL: xe thu gom" co={34} />
      <Mui t={t} tu={W('c2-2', 'đưa')} x={500} y={290} size={70} />
      <BuocThe t={t} tu={W('c2-2', 'đưa')} x={600} y={170} w={400} icon="giot" text="Chở bớt cholesterol thừa" co={34} />
      <Mui t={t} tu={W('c2-2', 'về')} x={1010} y={290} size={70} />
      <BuocThe t={t} tu={W('c2-2', 'về')} x={1110} y={170} w={400} icon="gan" text="Về gan, thải đi" co={34} sang />
      <TheChu t={t} tu={W('c2-2', 'theo')} x={90} y={500} w={1700} icon="tim" text="HDL cao: nguy cơ bệnh tim và đột quỵ thấp hơn" co={38} dac />
      <TheChu t={t} tu={W('c2-2', 'nhưng')} x={90} y={660} w={1700} icon="canhBao" text="Đừng chỉ nhìn riêng một chỉ số" co={40} sang dac />
      <Nguon t={t} tu={W('c2-2', 'theo')} text="CDC Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c2-3" src={IMG.ongMau} dim={0.5} blur={4} from={{scale: 1.5, at: {x: 0.5, y: 0.5}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={S('c2-3') + 0.2} x={400} y={150} w={1100} icon="sach" text="Người trưởng thành, đơn vị mg/dL" co={36} dac />
      <HangSo t={t} tu={W('c2-3', 'cholesterol')} x={400} y={290} w={1100} nhan="Cholesterol toàn phần" so="dưới 200" mau={XANH} />
      <HangSo t={t} tu={W('c2-3', 'ldl')} x={400} y={430} w={1100} nhan="LDL" so="dưới 100" mau={XANH} />
      <HangSo t={t} tu={W('c2-3', 'hdl')} x={400} y={570} w={1100} nhan="HDL" so="từ 60 là tốt nhất" mau={XANH} />
      <HangSo t={t} tu={W('c2-3', 'dưới', 2)} x={400} y={710} w={1100} nhan="HDL thấp" so="dưới 40 nam, 50 nữ" mau={DO} co={38} />
      <Nguon t={t} tu={S('c2-3') + 1} text="MedlinePlus (Thư viện Y khoa Quốc gia Hoa Kỳ)" />
    </Phan>

    <Phan t={t} id="c2-4" src={IMG.lyTam} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.5}}}>
      <TheChu t={t} tu={S('c2-4') + 0.2} x={400} y={150} w={1100} icon="giot" text="Triglyceride, đơn vị mg/dL" co={38} dac />
      <HangSo t={t} tu={W('c2-4', 'dưới')} x={400} y={310} w={1100} nhan="Bình thường" so="dưới 150" mau={XANH} />
      <HangSo t={t} tu={W('c2-4', 'từ')} x={400} y={470} w={1100} nhan="Cận cao" so="150–199" mau={MAU.ham} />
      <HangSo t={t} tu={W('c2-4', 'từ', 1)} x={400} y={630} w={1100} nhan="Cao" so="từ 200" phu="tăng nguy cơ bệnh tim mạch" mau={DO} />
      <Nguon t={t} tu={S('c2-4') + 1} text="MedlinePlus (Thư viện Y khoa Quốc gia Hoa Kỳ)" />
    </Phan>

    <Phan t={t} id="c2-5" src={IMG.ongMau} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.5}}}>
      <TheChu t={t} tu={W('c2-5', 'nhiều')} x={90} y={170} w={1500} icon="sach" text="mmol/L khác mg/dL: con số trông khác hẳn" co={46} sang dac />
      <TheChu t={t} tu={W('c2-5', 'đừng')} x={90} y={350} w={1500} icon="canhBao" text="Đừng so thẳng với các số vừa nêu" co={42} dac />
      <TheChu t={t} tu={W('c2-5', 'hãy')} x={90} y={520} w={1500} icon="bacSi" text="Xem cột khoảng tham chiếu trên phiếu, hỏi bác sĩ" co={40} dac />
    </Phan>

    <Phan t={t} id="c2-6" src={IMG.can} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c2-6', 'mục')} x={90} y={170} w={1100} icon="bacSi" text="Mục tiêu từng người do bác sĩ đặt" co={40} sang dac />
      <LuoiThe
        t={t}
        cot={5}
        nhe
        co={34}
        vung={{x: 70, y: 380, w: 1780, h: 340}}
        muc={[
          {bieuTuong: 'tuoiGia', tieuDe: 'Tuổi', t: W('c2-6', 'tuổi')},
          {bieuTuong: 'huyetAp', tieuDe: 'Huyết áp', t: W('c2-6', 'huyết')},
          {bieuTuong: 'daDuong', tieuDe: 'Tiểu đường', t: W('c2-6', 'tiểu')},
          {bieuTuong: 'thuocLa', tieuDe: 'Hút thuốc', t: W('c2-6', 'hút')},
          {bieuTuong: 'tim', tieuDe: 'Tiền sử tim, đột quỵ', t: W('c2-6', 'tiền')},
        ]}
      />
    </Phan>
  </>
);

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => {
  const tc1 = W('c3-1', 'tích') - 0.5;
  const tc3 = W('c3-3', 'hoặc') - 0.3;
  return (
    <>
      <PhanCheo
        t={t}
        id="c3-1"
        src={IMG.machCat}
        src2={IMG.xoVua}
        tCheo={tc1}
        dai={2}
        p1={{from: {scale: 1.2, at: {x: 0.5, y: 0.45}}, to: {scale: 1.5, at: {x: 0.5, y: 0.45}}}}
        p2={{
          from: {scale: 1.15, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.5, at: {x: 0.5, y: 0.45}},
          callouts: [
            {text: 'Mảng bám', at: {x: 0.5, y: 0.4}, box: {x: 0.78, y: 0.22}, t: tc1 + 2.2},
            {text: 'Lòng mạch hẹp dần', at: {x: 0.5, y: 0.5}, box: {x: 0.2, y: 0.62}, t: Math.max(W('c3-1', 'làm'), tc1 + 2.6)},
          ],
        }}
        kids1={
          <>
            <Chuong t={t} id="c3-1" so={3} />
            <TheChu t={t} tu={W('c3-1', 'vì', 1)} x={90} y={170} w={1200} icon="tim" text="Mỡ máu liên quan đến xơ vữa động mạch" co={40} sang dac />
            <TheChu t={t} tu={W('c3-1', 'xơ')} x={90} y={350} w={1200} icon="giot" text="Mảng bám: chất béo, cholesterol, canxi…" co={38} dac />
          </>
        }
      />

      <Phan t={t} id="c3-2" src={IMG.xoVua} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c3-2', 'nếu')} x={90} y={170} w={1200} icon="tick" text="Tiếp nối video về mảng xơ vữa trên kênh" co={38} dac />
        <TheChu t={t} tu={W('c3-2', 'cholesterol')} x={90} y={340} w={1200} icon="giot" text="Cholesterol máu cao" co={38} sang dac />
        <TheChu t={t} tu={W('c3-2', 'thói')} x={90} y={490} w={1200} icon="canhBao" text="Thói quen sống không lành mạnh" co={38} dac />
        <TheChu t={t} tu={W('c3-2', 'gen')} x={90} y={640} w={1200} icon="diTruyen" text="Gen di truyền" co={38} dac />
        <Nguon t={t} tu={W('c3-2', 'theo')} text="Viện Tim, Phổi và Máu Quốc gia Hoa Kỳ (NHLBI)" />
      </Phan>

      {/* c3-3 NGHIÊM: tim rồi não, im lặng, nhạc hạ */}
      <PhanCheo
        t={t}
        id="c3-3"
        src={IMG.tim}
        src2={IMG.nao}
        tCheo={tc3}
        dai={1.8}
        p1={{
          from: {scale: 1.15, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.4, at: {x: 0.5, y: 0.45}},
          callouts: [{text: 'Đau thắt ngực, nhồi máu cơ tim', at: {x: 0.5, y: 0.45}, box: {x: 0.76, y: 0.26}, t: W('c3-3', 'đau')}],
        }}
        p2={{
          from: {scale: 1.15, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.4, at: {x: 0.5, y: 0.45}},
          callouts: [{text: 'Đột quỵ', at: {x: 0.5, y: 0.45}, box: {x: 0.76, y: 0.26}, t: tc3 + 2}],
        }}
        kids1={<TheChu t={t} tu={S('c3-3') + 0.3} x={90} y={170} w={1100} icon="canhBao" text="Mạch hẹp hoặc tắc: máu mang oxy giảm đi" co={38} dac />}
      />

      {/* c3-4 NGHIÊM: hai thẻ số nối tiếp, chữ hiện chậm */}
      <Phan t={t} id="c3-4" src={IMG.tim} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
        <SoLon t={t} tu={S('c3-4') + 0.4} den={W('c3-4', 'và tám') - 0.15} so="19,8 triệu" moTa="người tử vong vì bệnh tim mạch" phu="năm 2022, nguyên nhân gây tử vong hàng đầu thế giới" x={260} y={250} w={1400} co={140} />
        <SoLon t={t} tu={W('c3-4', 'và tám')} so="85%" moTa="trong số đó do nhồi máu cơ tim và đột quỵ" phu="năm 2022" x={260} y={250} w={1400} co={140} />
        <Nguon t={t} tu={S('c3-4') + 1} text="Tổ chức Y tế Thế giới (WHO)" />
      </Phan>

      <Phan t={t} id="c3-5" src={IMG.xoVua} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
        <BuocThe t={t} tu={W('c3-5', 'từ')} x={90} y={170} w={460} icon="nguoi" text="Từ thời trẻ" phu="mảng bám bắt đầu hình thành" co={36} />
        <Mui t={t} tu={W('c3-5', 'qua')} x={570} y={290} size={70} />
        <BuocThe t={t} tu={W('c3-5', 'qua')} x={670} y={170} w={460} icon="dongHoCat" text="Qua nhiều năm" phu="xơ vữa phát triển chậm" co={36} />
        <Mui t={t} tu={W('c3-5', 'trước')} x={1150} y={290} size={70} />
        <BuocThe t={t} tu={W('c3-5', 'trước')} x={1250} y={170} w={460} icon="canhBao" text="Triệu chứng muộn" phu="nên nhắc mỡ máu từ sớm" co={36} sang />
      </Phan>

      <Phan t={t} id="c3-6" src={IMG.cuaSo} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.45}}} glow={{x: 0.5, y: 0.5, radius: 0.3, color: 'rgba(255,190,100,0.28)', from: S('c3-6') + 1}}>
        <TheChu t={t} tu={W('c3-6', 'tin')} x={90} y={170} w={1300} icon="khienBaoVe" text="Lối sống lành mạnh: phòng hoặc làm chậm xơ vữa" co={38} sang dac />
        <TheChu t={t} tu={W('c3-6', 'và đôi')} x={90} y={350} w={1300} icon="thuoc" text="Lối sống + thuốc: có thể giảm bớt mảng xơ vữa" co={38} dac />
      </Phan>
    </>
  );
};

/* ---------- chương 4 ---------- */
export const Canh4 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c4-1" src={IMG.ongMau} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.45}}}>
      <Chuong t={t} id="c4-1" so={4} />
      <TheChu t={t} tu={W('c4-1', 'mỡ')} x={90} y={170} w={1200} icon="canhBao" text="Thường không gây triệu chứng" co={40} dac />
      <TheChu t={t} tu={W('c4-1', 'bạn')} x={90} y={340} w={1200} icon="ongNghiem" text="Chỉ biết bằng xét nghiệm máu" co={48} sang dac />
      <TheChu t={t} tu={W('c4-1', 'vì')} x={90} y={520} w={1200} icon="nguoi" text="Cảm giác khoẻ chưa đủ để loại trừ" co={40} dac />
      <Nguon t={t} tu={W('c4-1', 'theo')} text="NHS (Anh)" />
    </Phan>

    <Phan t={t} id="c4-2" src={IMG.lyTam} dim={0.45} blur={3} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c4-2', 'xét')} x={90} y={170} w={1100} icon="ongNghiem" text="Bộ mỡ máu (lipid profile)" co={42} sang dac />
      <LuoiThe
        t={t}
        cot={4}
        nhe
        co={34}
        vung={{x: 70, y: 330, w: 1780, h: 300}}
        muc={[
          {bieuTuong: 'giot', tieuDe: 'Cholesterol toàn phần', t: W('c4-2', 'cholesterol')},
          {bieuTuong: 'giot', tieuDe: 'LDL', t: W('c4-2', 'ldl')},
          {bieuTuong: 'giot', tieuDe: 'HDL', t: W('c4-2', 'hdl')},
          {bieuTuong: 'giot', tieuDe: 'Triglyceride', t: W('c4-2', 'triglyceride')},
        ]}
      />
      <TheChu t={t} tu={W('c4-2', 'tuỳ')} x={90} y={700} w={1700} icon="dongHoCat" text="Có thể cần nhịn ăn 8–12 giờ: hỏi trước khi đi" co={38} dac />
    </Phan>

    <Phan t={t} id="c4-3" src={IMG.theHen} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <HangTheLon
        t={t}
        x={150}
        y={200}
        w={1620}
        h={420}
        co={58}
        muc={[
          {icon: 'lich', text: 'Mỗi 4–6 năm', phu: 'Người trưởng thành khoẻ mạnh (CDC Hoa Kỳ)', t: W('c4-3', 'theo'), tPhu: W('c4-3', 'theo') + 0.5},
          {icon: 'lich', text: 'Khoảng 5 năm một lần', phu: '20–65 tuổi (MedlinePlus)', t: W('c4-3', 'medlineplus'), tPhu: W('c4-3', 'medlineplus') + 0.5},
        ]}
      />
    </Phan>

    <Phan t={t} id="c4-4" src={IMG.buaCom} dim={0.5} blur={4} from={{scale: 1.3, at: {x: 0.45, y: 0.5}}} to={{scale: 1.05, at: {x: 0.55, y: 0.5}}}>
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={1100}
        co={38}
        tieuDe="Kiểm tra thường xuyên hơn nếu có"
        dong={[
          {text: 'Tiểu đường', t: W('c4-4', 'tiểu'), bieuTuong: 'daDuong'},
          {text: 'Bệnh tim', t: W('c4-4', 'bệnh tim'), bieuTuong: 'tim'},
          {text: 'Huyết áp cao', t: W('c4-4', 'huyết'), bieuTuong: 'huyetAp'},
          {text: 'Gia đình có người bệnh tim hoặc mỡ máu cao', t: W('c4-4', 'trong'), bieuTuong: 'nha'},
        ]}
      />
      <TheChu t={t} tu={W('c4-4', 'theo')} x={70} y={690} w={1500} icon="lich" text="Nam 45–65, nữ 55–65: 1–2 năm một lần" co={40} sang dac />
      <Nguon t={t} tu={W('c4-4', 'theo')} text="MedlinePlus" />
    </Phan>

    <Phan t={t} id="c4-5" src={IMG.theHen} dim={0.6} blur={6} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
      <HangTheLon
        t={t}
        x={150}
        y={190}
        w={1620}
        h={400}
        co={60}
        muc={[
          {icon: 'nguoi', text: '9–11 tuổi', phu: 'Lần kiểm tra đầu tiên', t: W('c4-5', 'chín'), tPhu: W('c4-5', 'chín') + 0.5},
          {icon: 'nguoi', text: '17–21 tuổi', phu: 'Kiểm tra lần nữa', t: W('c4-5', 'mười bảy'), tPhu: W('c4-5', 'mười bảy') + 0.5},
        ]}
      />
      <TheChu t={t} tu={W('c4-5', 'có thể')} x={150} y={680} w={1620} icon="diTruyen" text="Có thể sớm hơn nếu gia đình có mỡ máu cao di truyền" co={38} sang dac />
      <Nguon t={t} tu={S('c4-5') + 1} text="CDC Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c4-6" src={IMG.can} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={S('c4-6') + 0.3} x={260} y={150} w={1400} icon="tim" text="Ở Việt Nam: người 25–64 tuổi có cholesterol cao" co={36} dac />
      <BieuDoCot
        t={t}
        x={360}
        y={260}
        w={1200}
        h={440}
        max={16}
        cot={[
          {nhan: '2010', v: 4.5, hienThi: '4,5%', t: W('c4-6', 'bốn')},
          {nhan: '2015', v: 10.3, hienThi: '10,3%', t: (W('c4-6', 'bốn') + W('c4-6', 'mười lăm')) / 2},
          {nhan: '2020', v: 15.6, hienThi: '15,6%', t: W('c4-6', 'mười lăm'), sang: true},
        ]}
      />
      <Nguon t={t} tu={S('c4-6') + 1} text="Điều tra yếu tố nguy cơ bệnh không lây, Bộ Y tế (STEPS Việt Nam)" />
    </Phan>
  </>
);
