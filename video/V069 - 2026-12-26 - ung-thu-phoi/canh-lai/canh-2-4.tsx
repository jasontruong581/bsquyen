/* V069, chương 2 (Nguyên nhân và yếu tố nguy cơ), chương 3 (Dấu hiệu cần để ý) và chương 4 (Tầm soát bằng CT liều thấp).
   Cảnh NGHIÊM (không SFX, máy chậm): c2-1, c3-1, c3-6 (riêng c3-6 còn một tiếng chuông trầm ở thẻ cấp cứu). Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {DanhSachTick, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {S, W} from './moc';
import {Chuong, HangTheLon, IMG, Phan, PhanCheo, TheChu} from './chung';
import {BieuDoCot} from './thanh-phan';

/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => {
  const tc4 = W('c2-4', 'khói') - 0.4;
  const tc6 = W('c2-6', 'giữ') - 0.3;
  return (
    <>
      <Phan t={t} id="c2-1" src={IMG.khoiThuoc} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.45}}}>
        <Chuong t={t} id="c2-1" so={2} />
        <TheChu t={t} tu={W('c2-1', 'nguyên')} x={90} y={170} w={1000} icon="thuocLa" text="Nguyên nhân lớn nhất: thuốc lá" co={42} sang dac />
        <TheChu t={t} tu={W('c2-1', 'khói')} x={90} y={340} w={1000} icon="canhBao" text="Khói thuốc chứa nhiều chất gây ung thư" co={38} dac />
        <SoLon t={t} tu={W('c2-1', 'khoảng')} so="khoảng 80%" moTa="ca tử vong vì ung thư phổi được cho là do hút thuốc" x={1000} y={450} w={860} co={110} />
        <Nguon t={t} tu={W('c2-1', 'theo')} text="Hội Ung thư Hoa Kỳ" />
      </Phan>

      <Phan t={t} id="c2-2" src={IMG.khoiThuoc} dim={0.5} blur={4} from={{scale: 1.4, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
        <TheChu t={t} tu={S('c2-2') + 0.3} x={90} y={150} w={1100} icon="nguoi" text="Người trưởng thành Việt Nam hút thuốc (2015)" co={38} dac />
        <BieuDoCot
          t={t}
          x={160}
          y={340}
          w={840}
          h={330}
          max={50}
          cot={[
            {nhan: 'Nam giới', v: 45, hienThi: 'hơn 45%', t: W('c2-2', 'hơn'), sang: true},
            {nhan: 'Nữ giới', v: 1, hienThi: 'khoảng 1%', t: W('c2-2', 'khoảng')},
          ]}
        />
        <TheChu t={t} tu={W('c2-2', 'hít')} x={1100} y={330} w={760} icon="thuocLa" text="Hít khói thuốc của người khác cũng có hại" co={38} sang dac />
        <Nguon t={t} tu={S('c2-2') + 1} text="Điều tra Thuốc lá Người trưởng thành Toàn cầu (GATS) Việt Nam 2015" />
      </Phan>

      <Phan t={t} id="c2-3" src={IMG.thanhPho} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
        <LuoiThe
          t={t}
          cot={5}
          nhe
          co={34}
          vung={{x: 70, y: 170, w: 1780, h: 360}}
          muc={[
            {bieuTuong: 'phoi', tieuDe: 'Radon (khí từ đất đá)', t: W('c2-3', 'radon')},
            {bieuTuong: 'khoi', tieuDe: 'Amiăng', t: W('c2-3', 'amiăng')},
            {bieuTuong: 'loThuoc', tieuDe: 'Asen', t: W('c2-3', 'asen')},
            {bieuTuong: 'khoi', tieuDe: 'Silic', t: W('c2-3', 'silic')},
            {bieuTuong: 'xeMay', tieuDe: 'Khí thải động cơ diesel', t: W('c2-3', 'khí thải')},
          ]}
        />
        <TheChu t={t} tu={W('c2-3', 'nguyên')} x={70} y={620} w={1780} icon="canhBao" text="Radon: nguyên nhân hàng đầu ở người không hút thuốc tại Hoa Kỳ" co={38} sang dac />
      </Phan>

      <PhanCheo
        t={t}
        id="c2-4"
        src={IMG.thanhPho}
        src2={IMG.bepThan}
        tCheo={tc4}
        dai={1.5}
        p1={{from: {scale: 1.5, at: {x: 0.5, y: 0.5}}, to: {scale: 1.15, at: {x: 0.5, y: 0.5}}}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.5, y: 0.45}}}}
        kids1={
          <>
            <TheChu t={t} tu={W('c2-4', 'xếp')} x={90} y={170} w={1500} icon="canhBao" text="Ô nhiễm không khí ngoài trời: nhóm gây ung thư (IARC, 2013)" co={38} dac />
            <Nguon t={t} tu={W('c2-4', 'xếp')} text="Cơ quan Nghiên cứu Ung thư Quốc tế (IARC)" />
          </>
        }
        kids2={
          <>
            <TheChu t={t} tu={tc4 + 1.8} x={90} y={170} w={1300} icon="khoi" text="Khói bếp than kém thông thoáng cũng đáng quan tâm" co={38} dac />
            <TheChu t={t} tu={W('c2-4', 'có yếu')} x={90} y={340} w={1700} icon="khienBaoVe" text="Có yếu tố nguy cơ không có nghĩa là chắc chắn bị bệnh" co={38} dac />
            <TheChu t={t} tu={W('c2-4', 'nhiều người')} x={90} y={510} w={1700} icon="nguoi" text="Người không hút thuốc vẫn có thể mắc ung thư phổi" co={40} sang dac />
          </>
        }
      />

      <PhanCheo
        t={t}
        id="c2-6"
        src={IMG.bepThan}
        src2={IMG.cuaSo}
        tCheo={tc6}
        dai={1.5}
        p1={{from: {scale: 1.5, at: {x: 0.5, y: 0.45}}, to: {scale: 1.15, at: {x: 0.5, y: 0.5}}}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.45, y: 0.45}}}}
        kids1={
          <>
            <TheChu t={t} tu={W('c2-6', 'không')} x={90} y={170} w={1000} icon="thuocLa" gach text="Không hút thuốc" co={40} sang dac />
            <TheChu t={t} tu={W('c2-6', 'bỏ')} x={90} y={330} w={1000} icon="tick" text="Bỏ thuốc nếu đang hút" co={40} dac />
            <TheChu t={t} tu={W('c2-6', 'tránh')} x={90} y={490} w={1000} icon="khoi" text="Tránh khói thuốc của người khác" co={40} dac />
          </>
        }
        kids2={
          <>
            <TheChu t={t} tu={tc6 + 1.6} x={90} y={170} w={1100} icon="nha" text="Giữ không gian sống thông thoáng" co={40} sang dac />
            <TheChu t={t} tu={W('c2-6', 'bỏ', 1)} x={90} y={340} w={1100} icon="khienBaoVe" text="Bỏ thuốc ở tuổi nào cũng có lợi" co={42} dac />
          </>
        }
      />
    </>
  );
};

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    {/* c3-1 NGHIÊM */}
    <Phan t={t} id="c3-1" src={IMG.notPQ} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
      <Chuong t={t} id="c3-1" so={3} />
      <TheChu t={t} tu={W('c3-1', 'hầu')} x={210} y={250} w={1500} icon="canhBao" text="Hầu hết ung thư phổi chưa gây triệu chứng cho đến khi đã lan" co={40} dac />
      <TheChu t={t} tu={W('c3-1', 'đó')} x={210} y={450} w={1500} icon="mayCT" text="Vì vậy: tầm soát có ý nghĩa với nhóm nguy cơ cao" co={40} sang dac />
      <Nguon t={t} tu={W('c3-1', 'theo')} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c3-2" src={IMG.nguoiHo} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.45}}}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        co={36}
        vung={{x: 90, y: 160, w: 1740, h: 560}}
        muc={[
          {bieuTuong: 'hitTho', tieuDe: 'Ho kéo dài hoặc nặng thêm', t: W('c3-2', 'ho')},
          {bieuTuong: 'canhBao', tieuDe: 'Ho ra máu hoặc đờm gỉ sắt', t: W('c3-2', 'ho ra')},
          {bieuTuong: 'phoi', tieuDe: 'Đau ngực khi hít sâu', t: W('c3-2', 'đau')},
          {bieuTuong: 'canhBao', tieuDe: 'Khàn tiếng', t: W('c3-2', 'khàn')},
          {bieuTuong: 'hitTho', tieuDe: 'Khó thở', t: W('c3-2', 'khó')},
          {bieuTuong: 'hitTho', tieuDe: 'Thở khò khè mới xuất hiện', t: W('c3-2', 'thở khò')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c3-3" src={IMG.pheQuan} dim={0.6} blur={5} from={{scale: 1.4, at: {x: 0.5, y: 0.5}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <DanhSachTick
        t={t}
        nhe
        x={50}
        y={150}
        w={900}
        co={34}
        tieuDe="Thường gặp"
        dong={[
          {text: 'Viêm phế quản, viêm phổi tái đi tái lại', t: W('c3-3', 'viêm'), bieuTuong: 'phoi'},
          {text: 'Chán ăn', t: W('c3-3', 'chán'), bieuTuong: 'coc'},
          {text: 'Sụt cân không rõ lý do', t: W('c3-3', 'sụt'), bieuTuong: 'canNang'},
          {text: 'Mệt mỏi', t: W('c3-3', 'mệt'), bieuTuong: 'nguoi'},
        ]}
      />
      <DanhSachTick
        t={t}
        nhe
        x={990}
        y={150}
        w={880}
        co={34}
        tieuDe="Khi bệnh lan"
        dong={[
          {text: 'Đau xương', t: W('c3-3', 'đau'), bieuTuong: 'xuong'},
          {text: 'Đau đầu', t: W('c3-3', 'đau', 1), bieuTuong: 'canhBao'},
          {text: 'Yếu hoặc tê một bên tay chân', t: W('c3-3', 'yếu'), bieuTuong: 'nguoi'},
          {text: 'Vàng da', t: W('c3-3', 'vàng'), bieuTuong: 'gan'},
          {text: 'Nổi hạch ở cổ', t: W('c3-3', 'nổi'), bieuTuong: 'nhiemTrung'},
        ]}
      />
    </Phan>

    <Phan t={t} id="c3-5" src={IMG.nguoiHo} from={{scale: 1.5, at: {x: 0.55, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={4}
        nhe
        co={36}
        vung={{x: 90, y: 160, w: 1740, h: 300}}
        muc={[
          {bieuTuong: 'phoi', tieuDe: 'Viêm phế quản', t: W('c3-5', 'viêm')},
          {bieuTuong: 'hitTho', tieuDe: 'Hen', t: W('c3-5', 'hen')},
          {bieuTuong: 'bung', tieuDe: 'Trào ngược dạ dày', t: W('c3-5', 'trào')},
          {bieuTuong: 'nhiemTrung', tieuDe: 'Lao phổi', t: W('c3-5', 'lao')},
        ]}
      />
      <TheChu t={t} tu={W('c3-5', 'phần', 1)} x={90} y={540} w={1740} icon="khienBaoVe" text="Phần lớn người bị ho không mắc ung thư phổi" co={46} sang dac />
    </Phan>

    {/* c3-6 NGHIÊM: lời khuyên đi khám, rồi thẻ cấp cứu viền đỏ dịu */}
    <Phan t={t} id="c3-6" src={IMG.nguoiHo} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.45}}}>
      <TheChu t={t} tu={W('c3-6', 'khi ho')} x={90} y={160} w={1740} icon="bacSi" text="Ho kéo dài trên 3 tuần, hoặc dấu hiệu kéo dài không rõ nguyên nhân: đi khám" co={36} sang dac />
      <TheChu t={t} tu={W('c3-6', 'nhất')} x={90} y={330} w={1740} icon="thuocLa" text="Nhất là nếu bạn hút thuốc hoặc đã từng hút" co={36} dac />
      <TheChu t={t} tu={W('c3-6', 'đừng')} x={90} y={490} w={1740} icon="lich" text="Đừng chờ đến lịch tầm soát" co={38} dac />
      <TheChu t={t} tu={W('c3-6', 'và hãy')} x={90} y={650} w={1740} icon="xeCapCuu" mau={MAU.do} text="Cấp cứu: ho ra máu nhiều, khó thở nặng" co={42} dac />
    </Phan>
  </>
);

/* ---------- chương 4 ---------- */
export const Canh4 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c4-1"
      src={IMG.mayCT}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.4, at: {x: 0.5, y: 0.45}}}
      callouts={[{text: 'CT ngực liều thấp', at: {x: 0.5, y: 0.45}, box: {x: 0.78, y: 0.24}, t: W('c4-1', 'chụp')}]}
    >
      <Chuong t={t} id="c4-1" so={4} />
      <TheChu t={t} tu={W('c4-1', 'tầm')} x={90} y={170} w={1100} icon="ongNghiem" text="Tầm soát: tìm bệnh ở người chưa có triệu chứng" co={36} dac />
      <TheChu t={t} tu={W('c4-1', 'và chỉ')} x={90} y={330} w={1100} icon="nguoi" text="Chỉ dành cho nhóm nguy cơ cao" co={40} sang dac />
      <TheChu t={t} tu={W('c4-1', 'x-quang')} x={90} y={490} w={1100} icon="xQuang" text="X-quang phổi thường không thay được" co={38} dac />
    </Phan>

    <Phan t={t} id="c4-2" src={IMG.mayCT} from={{scale: 1.4, at: {x: 0.45, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <HangTheLon
        t={t}
        x={150}
        y={170}
        w={1620}
        h={330}
        co={50}
        muc={[
          {icon: 'nguoi', text: '50–80 tuổi', t: W('c4-2', 'từ')},
          {icon: 'thuocLa', text: 'Từ 20 gói-năm trở lên', t: W('c4-2', 'có tiền')},
          {icon: 'tick', text: 'Đang hút hoặc đã bỏ thuốc', t: W('c4-2', 'đang')},
        ]}
      />
      <TheChu t={t} tu={W('c4-2', 'gói-năm', 1)} x={150} y={560} w={1620} icon="sach" text="Gói-năm = số bao mỗi ngày × số năm hút" co={38} dac />
      <TheChu t={t} tu={W('c4-2', 'một bao')} x={150} y={720} w={1620} icon="lich" text="Ví dụ: 1 bao mỗi ngày trong 20 năm = 20 gói-năm" co={38} sang dac />
      <Nguon t={t} tu={S('c4-2') + 1} text="Khuyến cáo USPSTF 2021 (Hoa Kỳ)" />
    </Phan>

    <Phan t={t} id="c4-3" src={IMG.bsPhim} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}>
      <HangTheLon
        t={t}
        x={150}
        y={170}
        w={1620}
        h={420}
        co={54}
        muc={[
          {icon: 'hoSo', text: 'Lực lượng Đặc nhiệm Hoa Kỳ', phu: 'Chỉ tính người đã bỏ thuốc trong 15 năm', t: W('c4-3', 'lực'), tPhu: W('c4-3', 'chỉ')},
          {icon: 'hoSo', text: 'Hội Ung thư Hoa Kỳ', phu: 'Từ 2023: không giới hạn số năm bỏ thuốc', t: W('c4-3', 'còn'), tPhu: W('c4-3', 'không')},
        ]}
      />
      <TheChu t={t} tu={W('c4-3', 'nên')} x={150} y={670} w={1620} icon="bacSi" text="Bác sĩ cân nhắc cho từng người" co={42} sang dac />
    </Phan>

    <Phan t={t} id="c4-4" src={IMG.bsPhim} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.15, at: {x: 0.5, y: 0.5}}}>
      <TheChu t={t} tu={W('c4-4', 'chụp')} x={90} y={170} w={900} icon="lich" text="Chụp mỗi năm một lần" co={42} sang dac />
      <SoLon t={t} tu={W('c4-4', 'khoảng')} so="khoảng 16%" moTa="giảm tử vong do ung thư phổi" phu="nhóm nguy cơ cao, thử nghiệm lớn, theo dõi kéo dài" x={900} y={330} w={960} co={110} />
      <Nguon t={t} tu={W('c4-4', 'theo')} text="Lực lượng Đặc nhiệm Dịch vụ Dự phòng Hoa Kỳ (USPSTF)" />
    </Phan>

    <Phan t={t} id="c4-5" src={IMG.teBao} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={4}
        nhe
        co={34}
        vung={{x: 70, y: 150, w: 1780, h: 340}}
        muc={[
          {bieuTuong: 'canhBao', tieuDe: 'Dương tính giả: thêm xét nghiệm', t: W('c4-5', 'kết')},
          {bieuTuong: 'ongNghiem', tieuDe: 'Chẩn đoán khối u vốn không gây hại', t: W('c4-5', 'chẩn')},
          {bieuTuong: 'tiaXa', tieuDe: 'Tia X liều thấp', t: W('c4-5', 'tiếp')},
          {bieuTuong: 'dauHoi', tieuDe: 'Lo lắng', t: W('c4-5', 'và lo')},
        ]}
      />
      <TheChu t={t} tu={W('c4-5', 'nếu')} x={70} y={580} w={1780} icon="khienBaoVe" text="Nốt phổi: phần lớn lành tính, thường hẹn chụp lại" co={40} sang dac />
      <TheChu t={t} tu={W('c4-5', 'hãy')} x={70} y={740} w={1780} icon="bacSi" text="Trao đổi với bác sĩ về lợi và hại trước khi quyết định" co={38} dac />
    </Phan>

    <Phan t={t} id="c4-7" src={IMG.mayCT} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.45}}}>
      <TheChu t={t} tu={W('c4-7', 'chụp')} x={90} y={170} w={1500} icon="mayCT" text="Việt Nam: CT liều thấp có trong hướng dẫn Bộ Y tế từ 2018" co={38} dac />
      <TheChu t={t} tu={W('c4-7', 'nhưng')} x={90} y={340} w={1500} icon="canhBao" text="Thực hành còn hạn chế" co={40} dac />
      <TheChu t={t} tu={W('c4-7', 'hãy')} x={90} y={510} w={1500} icon="bacSi" text="Hỏi bác sĩ: mình có thuộc nhóm nguy cơ cao không?" co={40} sang dac />
      <Nguon t={t} tu={W('c4-7', 'theo')} text="Chủ tịch Hội Phổi Việt Nam, qua báo Nhân Dân" />
    </Phan>
  </>
);
