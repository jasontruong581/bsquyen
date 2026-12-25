/* V054, chương 0 (Mở đầu) và chương 1 (Gan và ung thư gan là gì). Mỗi cảnh có ảnh AI cắt gần + máy trôi + nhãn/ô ảnh/thẻ, không để nền tối trống.
   Cảnh NGHIÊM (nói thẳng về ung thư): c0-2, c1-3, c1-4, c1-6, c1-7. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung. */
import {Hien, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {LuoiAnh, Mini, SoLon, TheNhe} from '../../src/common/khuon-lai-them';
import {BieuTuong} from '../../src/common/bieu-tuong';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {anh, S, W} from './moc';
import {Chuong, IMG, Khoi, Mui, Phan, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.55)';
const DO_DIU = 'rgba(255,90,80,0.45)';

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c0-1"
      src={IMG.gan}
      moDau
      from={{scale: 1.15, at: {x: 0.45, y: 0.36}}}
      to={{scale: 1.55, at: {x: 0.42, y: 0.34}}}
      glow={{x: 0.47, y: 0.34, radius: 0.34, color: HO_PHACH, from: 2.5, pulse: true}}
      callouts={[
        {text: 'Gan', at: {x: 0.5, y: 0.25}, box: {x: 0.72, y: 0.2}, t: Math.max(W('c0-1', 'gan'), 2.1)},
        {text: 'Túi mật', at: {x: 0.27, y: 0.57}, box: {x: 0.14, y: 0.78}, t: W('c0-1', 'dự')},
      ]}
    >
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Vì sao gan có chuyện mà ít ai hay?" />
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={150}
        co={40}
        vung={{x: 1320, y: 170, w: 540, h: 480}}
        muc={[
          {bieuTuong: 'giot', tieuDe: 'Lọc', t: W('c0-1', 'lọc')},
          {bieuTuong: 'rau', tieuDe: 'Dự trữ', t: W('c0-1', 'dự')},
          {bieuTuong: 'gan', tieuDe: 'Sản xuất', t: W('c0-1', 'sản')},
        ]}
      />
    </Phan>

    {/* c0-2 NGHIÊM: ảnh gan trong bóng tối, chấm nhỏ nhạt ở mép thùy phải (nửa trái ảnh) = giai đoạn đầu im lặng; thẻ dồn sang phải */}
    <Phan
      t={t}
      id="c0-2"
      src={IMG.ganImLang}
      from={{scale: 1.2, at: {x: 0.45, y: 0.42}}}
      to={{scale: 1.4, at: {x: 0.36, y: 0.48}}}
      glow={{x: 0.16, y: 0.59, radius: 0.1, color: DO_DIU, from: S('c0-2') + 1, pulse: true}}
      callouts={[{text: 'Tổn thương nhỏ, chưa gây triệu chứng', at: {x: 0.16, y: 0.59}, box: {x: 0.27, y: 0.7}, t: W('c0-2', 'giai')}]}
    >
      <TheChu t={t} tu={W('c0-2', 'giai')} x={960} y={160} w={910} icon="trang" text="Giai đoạn đầu: thường chưa có dấu hiệu gì" co={40} />
      <TheChu t={t} tu={W('c0-2', 'nhưng')} x={960} y={340} w={910} icon="khienBaoVe" text="Nhưng không có nghĩa là bất lực" co={40} sang />
      <TheChu t={t} tu={W('c0-2', 'nhóm')} x={960} y={520} w={910} icon="lich" text="Có nhóm nguy cơ, và có cách theo dõi riêng cho họ" co={40} />
    </Phan>

    <Phan t={t} id="c0-3" src={IMG.viTri} from={{scale: 1.4, at: {x: 0.5, y: 0.35}}} to={{scale: 1.7, at: {x: 0.35, y: 0.35}}}>
      <LuoiAnh
        t={t}
        cot={3}
        vung={{x: 90, y: 150, w: 1740, h: 780}}
        co={38}
        muc={[
          {src: anh(IMG.viTri), pos: '42% 50%', zoom: 1.7, bieuTuong: 'gan', tieuDe: 'Gan và ung thư gan là gì', t: W('c0-3', 'gan')},
          {src: anh(IMG.xoGan), pos: '50% 40%', zoom: 1.3, bieuTuong: 'dauHoi', tieuDe: 'Ai có nguy cơ cao hơn', t: W('c0-3', 'ai')},
          {src: anh(IMG.virus), pos: '45% 40%', zoom: 1.5, bieuTuong: 'canhBao', tieuDe: 'Dấu hiệu cần để ý', t: W('c0-3', 'những')},
          {src: anh(IMG.sieuAm), pos: '40% 40%', zoom: 1.5, bieuTuong: 'sieuAm', tieuDe: 'Tầm soát và chẩn đoán', t: W('c0-3', 'việc')},
          {src: anh(IMG.doiNgu), pos: '50% 20%', zoom: 1.4, bieuTuong: 'bacSi', tieuDe: 'Điều trị ở mức tổng quát', t: W('c0-3', 'các')},
          {src: anh(IMG.vacXin), pos: '40% 40%', zoom: 1.5, bieuTuong: 'khienBaoVe', tieuDe: 'Giữ gan khoẻ', t: W('c0-3', 'giữ')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c0-4" src={IMG.xoGan} from={{scale: 1.7, at: {x: 0.3, y: 0.3}}} to={{scale: 1.5, at: {x: 0.6, y: 0.35}}}>
      <Khoi t={t} tu={S('c0-4') + 0.3} x={90} y={190} w={520} h={470} src={anh(IMG.virus)} pos="45% 40%" zoom={1.5} nhan="Viêm gan B" icon="virus" />
      <Mui t={t} tu={W('c0-4', 'nhiễm')} x={640} y={380} />
      <Khoi t={t} tu={W('c0-4', 'nhiễm')} x={760} y={190} w={520} h={470} src={anh(IMG.nhiemMo)} pos="50% 45%" zoom={1.3} nhan="Gan nhiễm mỡ" icon="gan" />
      <Mui t={t} tu={W('c0-4', 'chủ')} x={1310} y={380} />
      <Khoi t={t} tu={W('c0-4', 'chủ')} x={1430} y={190} w={400} h={470} src={anh(IMG.khoiU)} pos="30% 38%" zoom={1.8} nhan="Ung thư gan" icon="gan" sang />
      <TheChu t={t} tu={S('c0-4') + 0.6} x={90} y={720} w={1190} icon="dienThoai" text="Hai video trước trên kênh" co={38} />
      <TheChu t={t} tu={W('c0-4', 'xem')} x={90} y={860} w={1740} icon="tick" text="Xem hết, bạn sẽ thấy vì sao biết sớm lại quan trọng" co={38} sang />
    </Phan>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c1-1"
      src={IMG.viTri}
      from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.6, at: {x: 0.42, y: 0.46}}}
      glow={{x: 0.42, y: 0.52, radius: 0.16, color: HO_PHACH, from: S('c1-1') + 0.3, pulse: true}}
      callouts={[
        {text: 'Gan', at: {x: 0.42, y: 0.54}, box: {x: 0.72, y: 0.65}, t: W('c1-1', 'gan')},
        {text: 'Xương sườn phải', at: {x: 0.33, y: 0.4}, box: {x: 0.16, y: 0.44}, t: W('c1-1', 'xương')},
        {text: 'Phổi phải', at: {x: 0.34, y: 0.2}, box: {x: 0.16, y: 0.18}, t: W('c1-1', 'phổi')},
      ]}
    >
      <Chuong t={t} id="c1-1" so={1} />
      <TheChu t={t} tu={S('c1-1') + 0.3} x={1090} y={170} w={780} icon="gan" text="Gan nằm dưới xương sườn bên phải" co={38} sang />
    </Phan>

    <Phan
      t={t}
      id="c1-2"
      src={IMG.tieuThuy}
      from={{scale: 1.2, at: {x: 0.4, y: 0.35}}}
      to={{scale: 1.8, at: {x: 0.5, y: 0.35}}}
      flows={[
        {from: {x: 0.2, y: 0.66}, to: {x: 0.46, y: 0.35}, t: W('c1-2', 'phân'), cong: 0.12},
        {from: {x: 0.8, y: 0.66}, to: {x: 0.53, y: 0.35}, t: W('c1-2', 'phân') + 0.3, cong: -0.12},
      ]}
      callouts={[
        {text: 'Tĩnh mạch trung tâm', at: {x: 0.49, y: 0.32}, box: {x: 0.27, y: 0.2}, t: W('c1-2', 'phân')},
        {text: 'Tế bào gan', at: {x: 0.4, y: 0.5}, box: {x: 0.1, y: 0.5}, t: W('c1-2', 'tạo')},
      ]}
    >
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={170}
        co={36}
        vung={{x: 1180, y: 170, w: 690, h: 560}}
        muc={[
          {bieuTuong: 'rau', tieuDe: 'Phân giải và dự trữ chất dinh dưỡng', t: W('c1-2', 'dự')},
          {bieuTuong: 'giot', tieuDe: 'Tạo yếu tố đông máu', phu: 'giúp không chảy máu quá nhiều', t: W('c1-2', 'đông')},
          {bieuTuong: 'ly', tieuDe: 'Phân giải rượu, thuốc, chất độc', t: W('c1-2', 'rượu')},
        ]}
      />
    </Phan>

    {/* c1-3 NGHIÊM: nói về ung thư, không SFX */}
    <Phan
      t={t}
      id="c1-3"
      src={IMG.teBao}
      from={{scale: 1.3, at: {x: 0.5, y: 0.4}}}
      to={{scale: 2.0, at: {x: 0.52, y: 0.48}}}
      glow={{x: 0.52, y: 0.48, radius: 0.14, color: DO_DIU, from: W('c1-3', 'tế'), pulse: true}}
      callouts={[{text: 'Cụm tế bào bất thường', at: {x: 0.52, y: 0.5}, box: {x: 0.75, y: 0.76}, t: W('c1-3', 'tăng')}]}
    >
      <TheChu t={t} tu={S('c1-3') + 0.3} x={70} y={160} w={1050} icon="gan" text="Ung thư gan: khởi phát từ chính gan" co={40} />
      <TheChu t={t} tu={W('c1-3', 'tăng')} x={70} y={340} w={1050} icon="dauHoi" text="Tế bào tăng trưởng ngoài tầm kiểm soát" co={40} />
      <Nguon t={t} tu={S('c1-3') + 1} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    {/* c1-4 NGHIÊM */}
    <Phan t={t} id="c1-4" src={IMG.teBao} from={{scale: 1.5, at: {x: 0.45, y: 0.45}}} to={{scale: 1.7, at: {x: 0.55, y: 0.5}}}>
      <TheChu t={t} tu={S('c1-4') + 0.3} x={70} y={160} w={1000} icon="gan" text="Ung thư biểu mô tế bào gan (HCC)" co={40} sang />
      <TheChu t={t} tu={W('c1-4', 'loại')} x={70} y={340} w={1000} icon="nguoi" text="Gặp nhiều nhất ở người lớn" co={40} />
      <TheChu t={t} tu={W('c1-4', 'video')} x={70} y={520} w={1000} icon="sach" text="Video này nói chủ yếu về loại đó" co={40} />
      <Hien t={t} tu={W('c1-4', 'tức')} dy={0} style={{position: 'absolute', left: 1270, top: 170, width: 560}}>
        <Mini src={anh(IMG.teBao)} pos="52% 48%" zoom={3.4} t={t} tu={W('c1-4', 'tức')} troi={0.05} style={{width: 560, height: 560, borderRadius: '50%', border: `6px solid ${MAU.do}`, boxShadow: '0 0 40px rgba(255,90,77,0.35)'}} />
        <div style={{textAlign: 'center', marginTop: 14}}>
          <TheNhe style={{padding: '12px 24px', display: 'inline-flex', alignItems: 'center', gap: 14}}>
            <BieuTuong ten="kinhHienVi" size={56} color={MAU.ham} />
            <span style={{fontWeight: 800, fontSize: 36}}>Tế bào gan bất thường</span>
          </TheNhe>
        </div>
      </Hien>
    </Phan>

    {/* c1-6 NGHIÊM */}
    {/* trái đất ban đêm nằm ở nửa PHẢI ảnh: số liệu dồn sang trái, nhãn "Gan" bỏ (ảnh này không có gan) */}
    <Phan t={t} id="c1-6" src={IMG.traiDat} from={{scale: 1.05, at: {x: 0.6, y: 0.45}}} to={{scale: 1.4, at: {x: 0.68, y: 0.45}}} glow={{x: 0.66, y: 0.42, radius: 0.34, color: 'rgba(255,170,70,0.35)', from: S('c1-6') + 0.4, pulse: true}}>
      <SoLon t={t} tu={S('c1-6') + 0.2} so="thứ 6" moTa="về số ca ung thư mới trên toàn thế giới (2022)" phu="Ước tính GLOBOCAN 2022, Cơ quan Nghiên cứu Ung thư Quốc tế (WHO)" x={70} y={190} w={900} co={170} />
      <TheChu t={t} tu={W('c1-6', 'ung')} x={70} y={690} w={900} icon="gan" text="Ung thư gan" co={40} sang />
      <Nguon t={t} tu={S('c1-6') + 1} text="GLOBOCAN 2022, IARC/WHO" />
    </Phan>

    {/* c1-7 NGHIÊM: vùng sáng đèn Đông Nam Á, hai số dồn bên trái, không chỉ đích danh một nước trên quả cầu minh hoạ */}
    <Phan t={t} id="c1-7" src={IMG.traiDat} from={{scale: 1.7, at: {x: 0.7, y: 0.48}}} to={{scale: 1.3, at: {x: 0.66, y: 0.45}}} glow={{x: 0.68, y: 0.46, radius: 0.22, color: 'rgba(255,190,90,0.42)', from: S('c1-7') + 0.3, pulse: true}} callouts={[{text: 'Đông Nam Á', at: {x: 0.68, y: 0.46}, box: {x: 0.83, y: 0.62}, t: W('c1-7', 'nam', 1)}]}>
      <SoLon t={t} tu={W('c1-7', 'nam', 1) - 0.2} so="Số 1" moTa="Nam giới: được ghi nhận nhiều nhất" phu="Việt Nam, 2022" x={70} y={150} w={900} co={105} />
      <SoLon t={t} tu={W('c1-7', 'đứng') - 0.2} so="Số 2" moTa="Cả nam và nữ: đứng thứ hai" phu="Việt Nam, 2022" x={70} y={510} w={900} co={105} />
      <TheChu t={t} tu={W('c1-7', 'chủ')} x={70} y={880} w={900} icon="tick" text="Chủ đề này rất đáng được biết rõ" co={38} sang />
      <Nguon t={t} tu={S('c1-7') + 1} text="GLOBOCAN 2022, IARC/WHO" />
    </Phan>
  </>
);
