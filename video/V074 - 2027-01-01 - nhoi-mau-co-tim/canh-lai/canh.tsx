/* Các cảnh của V074 "Nhồi máu cơ tim": ảnh AI + thẻ 2D, cảnh 2 là 3D (tim-3d.tsx). Ảnh chưa về lúc dựng khung này. */
import {MAU, Nguon} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {Chip, TheNgang} from './chung';
import {Anh, Chips} from './khung';
import {Canh3D} from './tim-3d';
import {C, CE, E, S, W} from './moc';

const Canh1 = ({t}: {t: number}) => (
  <Anh t={t} file="s1-mam-com.png" a={0} b={CE(1)} moDau from={{scale: 1.3, at: {x: 0.45, y: 0.4}}} to={{scale: 1.08, at: {x: 0.45, y: 0.45}}}>
    <MoDauManh t={t} dai={W(1, 'Khoan') - 0.1} top={720} text="Đau ngực, chờ chút là hết?" />
    <TheNgang t={t} tu={W(1, 'Khoan') - 0.1} den={E(1) + 0.3} x={60} w={860} y={920} bieuTuong="canhBao" text="ĐAU NGỰC: ĐỪNG CHỜ" mau={MAU.vang} co={60} />
  </Anh>
);

const Canh2 = ({t}: {t: number}) => <Canh3D t={t} />;

const Canh3 = ({t}: {t: number}) => (
  <Anh t={t} file="s3-tay-len-nguc.png" a={C(3)} b={CE(3)} from={{scale: 1.06, at: {x: 0.5, y: 0.4}}} to={{scale: 1.24, at: {x: 0.5, y: 0.4}}}>
    <Chip t={t} tu={S(3) - 0.05} den={CE(3)} text="DẤU HIỆU HAY GẶP NHẤT" />
    <TheNgang t={t} tu={W(3, 'đau') - 0.1} den={W(3, 'Cơn') - 0.15} x={60} w={860} y={900} bieuTuong="tim" text="ĐAU, ĐÈ NẶNG, KHÓ CHỊU" phu="giữa hoặc bên trái ngực" mau={MAU.vang} co={48} cao={180} />
    <TheNgang t={t} tu={W(3, 'Cơn') - 0.1} den={CE(3)} x={60} w={860} y={900} bieuTuong="dongHo" text="CÓ THỂ HẾT RỒI TRỞ LẠI" mau={MAU.ham} co={48} />
    <Nguon t={t} tu={S(3)} text="CDC (Hoa Kỳ)" />
  </Anh>
);

const Canh4 = ({t}: {t: number}) => {
  const kem = W(4, 'khó') - 0.1;
  return (
    <Anh t={t} file="s4-than-nguoi.png" a={C(4)} b={CE(4)} from={{scale: 1.22, at: {x: 0.5, y: 0.42}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}} dim={0.25}>
      <Chip t={t} tu={S(4) - 0.05} den={CE(4)} text={t < kem ? 'ĐAU CÓ THỂ LAN RA' : 'KÈM THEO'} />
      {t < kem && <Chips t={t} y={400} muc={[{text: 'TAY', tu: W(4, 'tay')}, {text: 'VAI', tu: W(4, 'vai')}, {text: 'LƯNG', tu: W(4, 'lưng')}, {text: 'CỔ', tu: W(4, 'cổ')}, {text: 'HÀM', tu: W(4, 'hàm')}]} />}
      {t >= kem && <Chips t={t} y={400} cot={1} muc={[{text: 'KHÓ THỞ', tu: W(4, 'khó')}, {text: 'VÃ MỒ HÔI LẠNH', tu: W(4, 'vã')}, {text: 'BUỒN NÔN, CHOÁNG VÁNG', tu: W(4, 'buồn')}]} />}
      <Nguon t={t} tu={S(4)} text="CDC; NHLBI (Hoa Kỳ)" />
    </Anh>
  );
};

const Canh5 = ({t}: {t: number}) => {
  const lon = W(5, 'Người') - 0.2;
  return (
    <>
      <Anh t={t} file="s5-phu-nu-met.png" a={C(5)} b={lon} from={{scale: 1.06, at: {x: 0.5, y: 0.45}}} to={{scale: 1.22, at: {x: 0.5, y: 0.45}}}>
        <Chip t={t} tu={S(5) - 0.05} den={lon} text="COI CHỪNG: CÓ KHI MƠ HỒ" />
        <TheNgang t={t} tu={W(5, 'phụ') - 0.1} den={lon} x={60} w={860} y={880} bieuTuong="nguoi" text="PHỤ NỮ: MỆT LẠ" phu="không giải thích được" mau={MAU.vang} co={58} cao={180} />
        <Nguon t={t} tu={S(5)} text="NHLBI (Hoa Kỳ)" />
      </Anh>
      <Anh t={t} file="s5-ong-dung-lai.png" a={lon} b={CE(5)} from={{scale: 1.22, at: {x: 0.5, y: 0.45}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}}>
        <TheNgang t={t} tu={lon + 0.05} den={CE(5)} x={60} w={860} y={660} bieuTuong="tuoiGia" text="LỚN TUỔI, TIỂU ĐƯỜNG" phu="có khi chỉ khó thở, khó chịu rất nhẹ" mau={MAU.vang} co={50} cao={180} />
        <TheNgang t={t} tu={W(5, 'Có') - 0.1} den={CE(5)} x={60} w={860} y={890} bieuTuong="dauHoi" text="CÓ CƠN GẦN NHƯ IM LẶNG" mau={MAU.ham} co={46} />
        <Nguon t={t} tu={lon + 0.1} text="NHLBI (Hoa Kỳ)" />
      </Anh>
    </>
  );
};

const Canh6 = ({t}: {t: number}) => {
  const cho = W(6, 'Cho') - 0.15;
  return (
    <>
      <Anh t={t} file="s6-goi-dien.png" a={C(6)} b={cho} from={{scale: 1.06, at: {x: 0.5, y: 0.45}}} to={{scale: 1.22, at: {x: 0.5, y: 0.45}}} dim={0.25}>
        <TheNgang t={t} tu={W(6, 'gọi') - 0.1} den={cho} x={60} w={860} y={660} bieuTuong="canhBao" text="GỌI 115 NGAY" phu="kể cả khi chưa chắc" mau={MAU.vang} co={72} cao={200} />
        <TheNgang t={t} tu={W(6, 'Đừng') - 0.1} den={cho} x={60} w={860} y={910} bieuTuong="canhBao" text="KHÔNG TỰ LÁI, KHÔNG ĐI XE MÁY" mau={MAU.ham} co={44} />
      </Anh>
      <Anh t={t} file="s6-xe-cap-cuu.png" a={cho} b={CE(6)} from={{scale: 1.22, at: {x: 0.5, y: 0.5}}} to={{scale: 1.08, at: {x: 0.5, y: 0.5}}} dim={0.25}>
        <Chip t={t} tu={cho + 0.05} den={CE(6)} text="TRONG LÚC CHỜ" />
        <Chips t={t} y={700} cot={1} muc={[{text: 'NGỒI NGHỈ, NỚI QUẦN ÁO', tu: W(6, 'Cho')}, {text: 'Ở BÊN CẠNH', tu: W(6, 'ở')}, {text: 'BÁO TRIỆU CHỨNG', tu: W(6, 'triệu')}, {text: 'GIỜ BẮT ĐẦU, ĐỊA CHỈ', tu: W(6, 'giờ')}]} />
      </Anh>
    </>
  );
};

const Canh7 = ({t}: {t: number}) => (
  <Anh t={t} file="s7-tu-thuoc.png" a={C(7)} b={CE(7)} from={{scale: 1.06, at: {x: 0.5, y: 0.45}}} to={{scale: 1.22, at: {x: 0.55, y: 0.45}}}>
    <TheNgang t={t} tu={S(7)} den={CE(7)} x={60} w={860} y={680} bieuTuong="vien" text="ĐỪNG TỰ Ý UỐNG THUỐC" phu="kể cả aspirin" mau={MAU.vang} co={52} cao={180} />
    <TheNgang t={t} tu={W(7, 'Uống') - 0.1} den={CE(7)} x={60} w={860} y={910} bieuTuong="bacSi" text="BÁC SĨ, CẤP CỨU HƯỚNG DẪN" mau={MAU.xanh} co={46} />
    <Nguon t={t} tu={S(7)} text="MedlinePlus (Hoa Kỳ)" />
  </Anh>
);

const Canh8 = ({t}: {t: number}) => {
  const may = W(8, 'Có') - 0.15;
  return (
    <>
      <Anh t={t} file="s8-ep-tim.png" a={C(8)} b={may} from={{scale: 1.06, at: {x: 0.5, y: 0.45}}} to={{scale: 1.2, at: {x: 0.5, y: 0.45}}} dim={0.25}>
        <TheNgang t={t} tu={S(8)} den={may} x={60} w={860} y={320} bieuTuong="canhBao" text="KHÔNG ĐÁP, KHÔNG THỞ BÌNH THƯỜNG" phu="thở ngáp cũng tính" mau={MAU.vang} co={44} cao={180} />
        <TheNgang t={t} tu={W(8, 'ép') - 0.1} den={may} x={60} w={860} y={530} bieuTuong="tim" text="ÉP TIM GIỮA NGỰC" mau={MAU.ham} co={54} />
        <TheNgang t={t} tu={W(8, '100') - 0.2} den={may} x={60} w={860} y={700} bieuTuong="nhipTim" text="100–120 LẦN / PHÚT" phu="đến khi cấp cứu tới" mau={MAU.vang} co={58} cao={180} />
        <Nguon t={t} tu={W(8, '100')} text="St John Ambulance" />
      </Anh>
      <Anh t={t} file="s8-may-aed.png" a={may} b={CE(8)} from={{scale: 1.2, at: {x: 0.5, y: 0.5}}} to={{scale: 1.08, at: {x: 0.5, y: 0.5}}}>
        <TheNgang t={t} tu={may + 0.05} den={CE(8)} x={60} w={860} y={430} bieuTuong="tiaChop" text="CÓ MÁY SỐC TIM: LÀM THEO MÁY" mau={MAU.xanh} co={44} />
      </Anh>
    </>
  );
};

const Canh9 = ({t}: {t: number}) => (
  <Anh t={t} file="s9-gia-dinh.png" a={C(9)} b={CE(9)} from={{scale: 1.25, at: {x: 0.5, y: 0.5}}} to={{scale: 1.06, at: {x: 0.5, y: 0.5}}}>
    <TheNgang t={t} tu={S(9)} den={E(9) + 0.4} x={60} w={860} y={930} bieuTuong="tim" text="THÀ KIỂM TRA CÒN HƠN ĐẾN MUỘN" phu="gửi video này cho người nhà" mau={MAU.xanh} co={44} cao={180} />
  </Anh>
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
  </>
);
