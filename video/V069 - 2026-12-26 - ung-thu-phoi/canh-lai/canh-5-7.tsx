/* V069, chương 5 (Chẩn đoán), chương 6 (Điều trị) và chương 7 (Lời kết).
   Cảnh NGHIÊM: c5-6, c5-7 (số sống còn: không SFX), c6-1, c6-6, c7-* giọng trầm. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {SoLon, TieuDe} from '../../src/common/khuon-lai-them';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {BuocThe, Chuong, HangTheLon, IMG, Phan, PhanCheo, TheChu} from './chung';

/** Mốc bắt đầu màn kết (câu "Follow ..."); phụ đề tắt từ mốc này (xem video.tsx) */
export const tKet = () => W('c7-3', 'follow') - 0.3;

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => {
  const tc2 = W('c5-2', 'bác') - 0.3;
  return (
    <>
      <Phan t={t} id="c5-1" src={IMG.mayCT} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
        <Chuong t={t} id="c5-1" so={5} />
        <BuocThe t={t} tu={W('c5-1', 'x-quang')} x={90} y={170} w={560} icon="xQuang" text="X-quang ngực" co={36} />
        <BuocThe t={t} tu={W('c5-1', 'cắt')} x={720} y={170} w={560} icon="mayCT" text="CT ngực cắt lớp" co={36} sang />
        <TheChu t={t} tu={W('c5-1', 'nhưng')} x={90} y={400} w={1500} icon="canhBao" text="Hình ảnh cho thấy khối bất thường, chưa đủ để kết luận" co={38} dac />
        <TheChu t={t} tu={W('c5-1', 'theo')} x={90} y={570} w={1500} icon="ongNghiem" text="Cần lấy mô hoặc tế bào để xác định" co={40} sang dac />
        <Nguon t={t} tu={W('c5-1', 'theo')} text="Hội Ung thư Hoa Kỳ" />
      </Phan>

      <PhanCheo
        t={t}
        id="c5-2"
        src={IMG.noiSoi}
        src2={IMG.mauMo}
        tCheo={tc2}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.5, y: 0.45}}}}
        p2={{from: {scale: 1.5, at: {x: 0.5, y: 0.45}}, to: {scale: 1.1, at: {x: 0.5, y: 0.5}}}}
        kids1={
          <TheChu t={t} tu={S('c5-2') + 0.4} x={90} y={170} w={1300} icon="ongSoi" text="Nội soi phế quản: nhìn vào bên trong đường thở" co={40} dac />
        }
        kids2={
          <TheChu t={t} tu={tc2 + 1.2} x={90} y={170} w={1300} icon="ongNghiem" text="Sinh thiết: lấy một mẫu nhỏ để xem dưới kính hiển vi" co={40} sang dac />
        }
      />

      <Phan t={t} id="c5-3" src={IMG.mauMo} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
        <BuocThe t={t} tu={W('c5-3', 'egfr')} x={60} y={170} w={540} icon="diTruyen" text="EGFR" co={44} />
        <BuocThe t={t} tu={W('c5-3', 'alk')} x={660} y={170} w={540} icon="diTruyen" text="ALK" co={44} sang />
        <BuocThe t={t} tu={W('c5-3', 'pd')} x={1260} y={170} w={540} icon="khienBaoVe" text="PD-L1" co={44} />
        <TheChu t={t} tu={W('c5-3', 'kết')} x={90} y={420} w={1700} icon="ongNghiem" text="Kết quả xét nghiệm giúp bác sĩ chọn hướng điều trị" co={38} dac />
        <TheChu t={t} tu={W('c5-3', 'sinh')} x={90} y={580} w={1700} icon="hoSo" text="Sinh thiết cũng cho biết loại ung thư phổi" co={38} sang dac />
      </Phan>

      <Phan t={t} id="c5-4" src={IMG.bsPhim} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
        <BuocThe t={t} tu={W('c5-4', 'pet')} x={60} y={170} w={540} icon="mayCT" text="PET/CT: xem bệnh lan chưa" co={34} />
        <BuocThe t={t} tu={W('c5-4', 'cộng')} x={660} y={170} w={540} icon="mayCT" text="MRI não: xem não có bị ảnh hưởng không" co={34} sang />
        <LuoiThe
          t={t}
          cot={4}
          nhe
          co={34}
          vung={{x: 60, y: 400, w: 1760, h: 240}}
          muc={[
            {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 1', t: W('c5-4', 'giai')},
            {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 2', t: W('c5-4', 'giai') + 0.3},
            {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 3', t: W('c5-4', 'giai') + 0.6},
            {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn 4', t: W('c5-4', 'giai') + 0.9},
          ]}
        />
        <TheChu t={t} tu={W('c5-4', 'cho')} x={90} y={700} w={1700} icon="bacSi" text="Giai đoạn giúp bác sĩ chọn cách điều trị phù hợp" co={38} sang dac />
      </Phan>

      {/* c5-6 NGHIÊM: số sống còn, không SFX */}
      <Phan t={t} id="c5-6" src={IMG.bsPhim} dim={0.6} blur={5} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
        <TieuDe t={t} tu={S('c5-6') + 0.3} text="Tỷ lệ sống thêm sau 5 năm" x={90} y={140} w={1740} co={42} />
        <SoLon t={t} tu={W('c5-6', 'khoảng')} den={W('c5-6', 'khi đã') - 0.15} so="khoảng 65%" moTa="khi bệnh còn khu trú" x={90} y={260} w={1740} co={130} />
        <SoLon t={t} tu={W('c5-6', 'khi đã')} so="khoảng 10%" moTa="khi bệnh đã lan xa" x={90} y={260} w={1740} co={130} />
        <Nguon t={t} tu={W('c5-6', 'theo')} text="Hoa Kỳ, 2016–2022, NCI SEER" />
      </Phan>

      {/* c5-7 NGHIÊM */}
      <Phan t={t} id="c5-7" src={IMG.teBao} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
        <HangTheLon
          t={t}
          x={150}
          y={170}
          w={1620}
          h={380}
          co={52}
          muc={[
            {icon: 'nguoi', text: 'Khoảng 1/4 phát hiện khi còn khu trú', t: W('c5-7', 'hiện')},
            {icon: 'canhBao', text: 'Hơn 1/2 đã lan xa lúc chẩn đoán', t: W('c5-7', 'và hơn')},
          ]}
        />
        <TheChu t={t} tu={W('c5-7', 'đây')} x={150} y={650} w={1620} icon="khienBaoVe" text="Số trung bình, không dự đoán cho riêng ai" co={42} sang dac />
        <Nguon t={t} tu={S('c5-7') + 1} text="NCI SEER" />
      </Phan>
    </>
  );
};

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => {
  const tc3 = W('c6-3', 'xạ') - 0.3;
  const tc4 = W('c6-4', 'liệu') - 0.3;
  return (
    <>
      <Phan t={t} id="c6-1" src={IMG.cuaSo} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.45}}}>
        <Chuong t={t} id="c6-1" so={6} />
        <TheChu t={t} tu={W('c6-1', 'video')} x={90} y={170} w={1300} icon="hoSo" text="Video không thay bác sĩ chọn cách điều trị" co={38} dac />
        <TheChu t={t} tu={W('c6-1', 'mỗi')} x={90} y={340} w={1300} icon="nguoi" text="Mỗi người một hướng, theo loại bệnh và giai đoạn" co={38} sang dac />
        <TheChu t={t} tu={W('c6-1', 'quyết')} x={90} y={510} w={1300} icon="bacSi" text="Quyết định cùng bác sĩ điều trị" co={40} dac />
      </Phan>

      <Phan t={t} id="c6-2" src={IMG.xaTri} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
        <LuoiThe
          t={t}
          cot={4}
          nhe
          co={34}
          vung={{x: 70, y: 150, w: 1780, h: 340}}
          muc={[
            {bieuTuong: 'nutChiSe', tieuDe: 'Giai đoạn bệnh', t: W('c6-2', 'giai')},
            {bieuTuong: 'phoi', tieuDe: 'Loại ung thư phổi', t: W('c6-2', 'loại')},
            {bieuTuong: 'diTruyen', tieuDe: 'Đặc điểm sinh học của khối u', t: W('c6-2', 'đặc')},
            {bieuTuong: 'nguoi', tieuDe: 'Sức khoẻ chung', t: W('c6-2', 'sức')},
          ]}
        />
        <TheChu t={t} tu={W('c6-2', 'thường')} x={70} y={580} w={1780} icon="khienBaoVe" text="Thường phối hợp nhiều cách" co={42} sang dac />
      </Phan>

      <PhanCheo
        t={t}
        id="c6-3"
        src={IMG.phongMo}
        src2={IMG.xaTri}
        tCheo={tc3}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.5, y: 0.45}}}}
        p2={{from: {scale: 1.5, at: {x: 0.5, y: 0.45}}, to: {scale: 1.1, at: {x: 0.5, y: 0.5}}}}
        kids1={
          <TheChu t={t} tu={W('c6-3', 'phẫu')} x={90} y={170} w={1300} icon="bacSi" text="Phẫu thuật: cắt bỏ khối u khi còn khu trú" co={40} dac />
        }
        kids2={
          <TheChu t={t} tu={tc3 + 1.0} x={90} y={170} w={1300} icon="tiaXa" text="Xạ trị: dùng tia năng lượng cao" co={40} sang dac />
        }
      />

      <PhanCheo
        t={t}
        id="c6-4"
        src={IMG.thuocNT}
        src2={IMG.mienDich}
        tCheo={tc4}
        dai={1.5}
        p1={{from: {scale: 1.5, at: {x: 0.5, y: 0.45}}, to: {scale: 1.15, at: {x: 0.5, y: 0.5}}}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.5, y: 0.45}}}}
        kids1={
          <>
            <TheChu t={t} tu={W('c6-4', 'hoá')} x={90} y={170} w={1300} icon="thuocGiot" text="Hoá trị: thuốc tác động lên tế bào đang phân chia" co={38} dac />
            <TheChu t={t} tu={W('c6-4', 'thuốc')} x={90} y={340} w={1300} icon="diTruyen" text="Thuốc nhắm trúng đích: dùng khi có đột biến phù hợp" co={38} sang dac />
          </>
        }
        kids2={
          <TheChu t={t} tu={tc4 + 1.2} x={90} y={170} w={1300} icon="khienBaoVe" text="Liệu pháp miễn dịch: giúp hệ miễn dịch nhận ra tế bào ung thư" co={38} dac />
        }
      />

      {/* c6-6 NGHIÊM: chăm sóc giảm nhẹ, không số sống còn, không SFX */}
      <Phan t={t} id="c6-6" src={IMG.tayNam} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.45, at: {x: 0.5, y: 0.45}}}>
        <TheChu t={t} tu={W('c6-6', 'song')} x={90} y={150} w={1740} icon="nhipTim" text="Chăm sóc giảm nhẹ: song song với điều trị, từ sớm" co={38} sang dac />
        <LuoiThe
          t={t}
          cot={3}
          nhe
          co={36}
          vung={{x: 90, y: 300, w: 1740, h: 260}}
          muc={[
            {bieuTuong: 'hitTho', tieuDe: 'Bớt khó thở', t: W('c6-6', 'bớt')},
            {bieuTuong: 'canhBao', tieuDe: 'Bớt đau', t: W('c6-6', 'bớt', 1)},
            {bieuTuong: 'nguoi', tieuDe: 'Bớt lo lắng', t: W('c6-6', 'bớt', 2)},
          ]}
        />
        <TheChu t={t} tu={W('c6-6', 'và hỗ')} x={90} y={640} w={1740} icon="nha" text="Hỗ trợ cả gia đình" co={40} dac />
        <TheChu t={t} tu={W('c6-6', 'trong')} x={90} y={790} w={1740} icon="sach" text="Một nghiên cứu nhỏ (NEJM, 2010) ghi nhận chất lượng sống tốt hơn" co={32} sang dac />
      </Phan>

      <Phan t={t} id="c6-7" src={IMG.mienDich} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={W('c6-7', 'điều')} x={90} y={170} w={1500} icon="khienBaoVe" text="Điều trị ngày càng nhiều lựa chọn hơn trước" co={40} sang dac />
        <TheChu t={t} tu={W('c6-7', 'nhưng')} x={90} y={340} w={1500} icon="bacSi" text="Vẫn cần bác sĩ cân nhắc cho từng người" co={40} dac />
      </Phan>
    </>
  );
};

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c7-1" src={IMG.cuaSo} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <Chuong t={t} id="c7-1" so={7} />
      <TheChu t={t} tu={W('c7-1', 'ung')} x={90} y={170} w={1500} icon="phoi" text="Ung thư phổi thường không có triệu chứng sớm" co={40} dac />
      <TheChu t={t} tu={W('c7-1', 'thuốc')} x={90} y={340} w={1500} icon="thuocLa" text="Thuốc lá là nguyên nhân lớn nhất, tránh được" co={40} sang dac />
      <TheChu t={t} tu={W('c7-1', 'và người')} x={90} y={510} w={1500} icon="mayCT" text="Nhóm nguy cơ cao: hỏi bác sĩ về CT liều thấp" co={40} dac />
    </Phan>

    <Phan t={t} id="c7-2" src={IMG.nguoiHo} from={{scale: 1.5, at: {x: 0.55, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <DanhSachTick
        t={t}
        nhe
        x={70}
        y={170}
        w={1300}
        co={38}
        tieuDe="Đi khám khi"
        dong={[
          {text: 'Ho kéo dài trên 3 tuần', t: W('c7-2', 'ho'), bieuTuong: 'hitTho'},
          {text: 'Ho ra máu', t: W('c7-2', 'ho ra'), bieuTuong: 'canhBao'},
          {text: 'Sụt cân không rõ lý do', t: W('c7-2', 'sụt'), bieuTuong: 'canNang'},
        ]}
      />
      <TheChu t={t} tu={W('c7-2', 'với')} x={70} y={620} w={1300} icon="khienBaoVe" text="Phát hiện sớm giúp có nhiều lựa chọn điều trị hơn" co={38} sang dac />
    </Phan>

    <Phan t={t} id="c7-3" src={IMG.tayNam} dim={0.35} blur={3} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c7-3', 'nếu')} den={tKet()} x={190} y={150} w={1540} icon="thuocLa" text="Nếu bạn đang hút thuốc: bỏ thuốc là việc tốt nhất cho phổi" co={40} sang dac />
      <TheChu t={t} tu={W('c7-3', 'và bác')} den={tKet()} x={190} y={310} w={1540} icon="mayCT" text="Thuộc nhóm nguy cơ cao: hỏi bác sĩ về tầm soát" co={40} dac />
      <TheChu t={t} tu={W('c7-3', 'xin')} den={tKet()} x={190} y={470} w={1540} icon="nha" text="Xin đừng kỳ thị người bệnh ung thư phổi" co={40} dac />
      <TheChu t={t} tu={W('c7-3', 'hãy')} den={tKet()} x={190} y={630} w={1540} icon="chiaSe" text="Chia sẻ video này cho người thân" co={40} sang dac />
      <ManKetRuou t={t} tu={tKet()} />
    </Phan>
  </>
);
