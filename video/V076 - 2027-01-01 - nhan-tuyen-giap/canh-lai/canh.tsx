/* Các cảnh của V076 "Nhân tuyến giáp": ảnh AI + thẻ 2D. Mỗi ảnh chỉ dùng trong một cảnh. */
import {MAU, Nguon} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {Chip, TheNgang} from './chung';
import {Anh, Chips} from './khung';
import {C, CE, E, S, W} from './moc';

const Canh1 = ({t}: {t: number}) => (
  <Anh t={t} file="s1-cam-ket-qua.png" a={0} b={CE(1)} moDau from={{scale: 1.3, at: {x: 0.4, y: 0.45}}} to={{scale: 1.08, at: {x: 0.45, y: 0.45}}}>
    <MoDauManh t={t} dai={W(1, 'Có', 1) - 0.1} top={720} text="Siêu âm thấy nhân tuyến giáp?" />
    <TheNgang t={t} tu={W(1, 'Có', 1) - 0.1} den={E(1) + 0.3} x={60} w={860} y={920} bieuTuong="dauHoi" text="CÓ PHẢI UNG THƯ?" mau={MAU.vang} co={64} />
  </Anh>
);

const Canh2 = ({t}: {t: number}) => {
  const da = W(2, 'Đa') - 0.15;
  return (
    <Anh t={t} file="s2-tuyen-giap.png" a={C(2)} b={CE(2)} from={{scale: 1.08, at: {x: 0.5, y: 0.5}}} to={{scale: 1.22, at: {x: 0.5, y: 0.5}}} callouts={[{text: 'Tuyến giáp', at: {x: 0.4, y: 0.4}, box: {x: 0.24, y: 0.29}, t: S(2) + 0.2, end: CE(2) - 0.1}]}>
      <Chip t={t} tu={S(2) - 0.05} den={CE(2)} text="NHÂN GIÁP RẤT PHỔ BIẾN" />
      <TheNgang t={t} tu={W(2, '19') - 0.1} den={W(2, 'gặp') - 0.15} x={60} w={860} y={880} bieuTuong="sieuAm" text="19–68 / 100 NGƯỜI" phu="siêu âm ngẫu nhiên có thể thấy nhân" mau={MAU.vang} co={58} cao={180} />
      <TheNgang t={t} tu={W(2, 'gặp') - 0.1} den={da} x={60} w={860} y={920} bieuTuong="nguoi" text="NỮ, NGƯỜI LỚN TUỔI: GẶP NHIỀU HƠN" mau={MAU.ham} co={42} />
      <TheNgang t={t} tu={da} den={CE(2)} x={60} w={860} y={860} bieuTuong="tick" text="ĐA SỐ KHÔNG GÂY KHÓ CHỊU" phu="chỉ tình cờ phát hiện" mau={MAU.xanh} co={48} cao={180} />
      <Nguon t={t} tu={W(2, '19')} text="Hiệp hội Tuyến giáp Hoa Kỳ 2015" />
    </Anh>
  );
};

const Canh3 = ({t}: {t: number}) => (
  <Anh t={t} file="s3-nhan-giap.png" a={C(3)} b={CE(3)} from={{scale: 1.08, at: {x: 0.55, y: 0.5}}} to={{scale: 1.24, at: {x: 0.6, y: 0.5}}} callouts={[{text: 'Nhân giáp', at: {x: 0.71, y: 0.4}, box: {x: 0.66, y: 0.17}, t: S(3) + 0.1, end: CE(3) - 0.1}]}>
    <TheNgang t={t} tu={S(3)} den={W(3, '4') - 0.2} x={60} w={860} y={900} bieuTuong="tick" text="PHẦN LỚN LÀNH TÍNH" mau={MAU.xanh} co={56} />
    <TheNgang t={t} tu={W(3, '4') - 0.15} den={CE(3)} x={60} w={860} y={880} bieuTuong="kinhHienVi" text="4–15 / 100 NHÂN" phu="là ung thư, tùy nghiên cứu" mau={MAU.vang} co={60} cao={170} />
    <Nguon t={t} tu={W(3, '4')} text="Hội Nội tiết Hoa Kỳ; ATA 2015" />
  </Anh>
);

const Canh4 = ({t}: {t: number}) => {
  const cat = W(4, 'và') - 0.15;
  const mau = W(4, 'Thử') - 0.1;
  const neu = W(4, 'Nếu') - 0.15;
  return (
    <>
      <Anh t={t} file="s4-ong-mau.png" a={C(4)} b={cat} from={{scale: 1.06, at: {x: 0.55, y: 0.5}}} to={{scale: 1.22, at: {x: 0.6, y: 0.55}}}>
        <TheNgang t={t} tu={S(4) + 0.3} den={cat} x={60} w={860} y={880} bieuTuong="ongNghiem" text="THỬ MÁU TSH" phu="xem tuyến giáp làm việc ra sao" mau={MAU.xanh} co={58} cao={180} />
      </Anh>
      <Anh t={t} file="s4-sieu-am.png" a={cat} b={CE(4)} from={{scale: 1.22, at: {x: 0.5, y: 0.42}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}}>
        <TheNgang t={t} tu={cat + 0.05} den={mau} x={60} w={860} y={880} bieuTuong="sieuAm" text="SIÊU ÂM CỔ" phu="xem hình dạng nhân" mau={MAU.xanh} co={58} cao={180} />
        <TheNgang t={t} tu={mau} den={neu} x={60} w={860} y={880} bieuTuong="canhBao" text="THỬ MÁU BÌNH THƯỜNG" phu="chưa loại được ung thư" mau={MAU.vang} co={52} cao={180} />
        <TheNgang t={t} tu={neu} den={CE(4)} x={60} w={860} y={880} bieuTuong="tuyenGiap" text="TUYẾN GIÁP QUÁ MẠNH" phu="có thể làm thêm xạ hình" mau={MAU.ham} co={52} cao={180} />
      </Anh>
      {t >= C(4) && t < CE(4) && <Nguon t={t} tu={S(4) + 0.3} den={CE(4)} text="Hội Nội tiết Hoa Kỳ" />}
    </>
  );
};

const Canh5 = ({t}: {t: number}) => {
  const nho = W(5, 'ít') - 0.2;
  return (
    <Anh t={t} file="s5-phong-thu-thuat.png" a={C(5)} b={CE(5)} from={{scale: 1.06, at: {x: 0.5, y: 0.45}}} to={{scale: 1.24, at: {x: 0.55, y: 0.5}}} dim={0.2}>
      <Chip t={t} tu={S(5) - 0.05} den={CE(5)} text="CHỌC HÚT BẰNG KIM NHỎ?" />
      <TheNgang t={t} tu={W(5, 'tùy') - 0.1} den={CE(5)} x={60} w={860} y={500} bieuTuong="sieuAm" text="TÙY HÌNH SIÊU ÂM" phu="và kích thước nhân" mau={MAU.xanh} co={52} cao={170} />
      <TheNgang t={t} tu={W(5, '1') - 0.6} den={CE(5)} x={60} w={860} y={700} bieuTuong="ongTiem" text="ĐÁNG NGỜ: TỪ 1 CM" phu="thường được cân nhắc chọc" mau={MAU.vang} co={56} cao={170} />
      <TheNgang t={t} tu={nho} den={CE(5)} x={60} w={860} y={900} bieuTuong="ongTiem" text="ÍT ĐÁNG NGỜ" phu="ngưỡng kích thước lớn hơn" mau={MAU.ham} co={52} cao={170} />
      <Nguon t={t} tu={S(5)} text="Hiệp hội Tuyến giáp Hoa Kỳ 2015" />
    </Anh>
  );
};

const Canh6 = ({t}: {t: number}) => (
  <Anh t={t} file="s6-lich-hen.png" a={C(6)} b={CE(6)} from={{scale: 1.26, at: {x: 0.55, y: 0.55}}} to={{scale: 1.08, at: {x: 0.5, y: 0.5}}} dim={0.2}>
    <Chip t={t} tu={S(6) - 0.05} den={CE(6)} text="CHỌC RA LÀNH TÍNH: THEO DÕI" />
    <TheNgang t={t} tu={W(6, 'rất') - 0.1} den={CE(6)} x={60} w={860} y={640} bieuTuong="lich" text="RẤT ĐÁNG NGỜ" phu="siêu âm lại trong 12 tháng" mau={MAU.vang} co={56} cao={190} />
    <TheNgang t={t} tu={W(6, 'đáng', 1) - 0.1} den={CE(6)} x={60} w={860} y={870} bieuTuong="lich" text="ÍT ĐẾN VỪA" phu="siêu âm lại sau 12–24 tháng" mau={MAU.xanh} co={56} cao={190} />
    <Nguon t={t} tu={S(6)} text="Hiệp hội Tuyến giáp Hoa Kỳ 2015" />
  </Anh>
);

const Canh7 = ({t}: {t: number}) => {
  const tho = W(7, 'Khó') - 0.1;
  return (
    <Anh t={t} file="s7-so-co.png" a={C(7)} b={CE(7)} from={{scale: 1.06, at: {x: 0.5, y: 0.4}}} to={{scale: 1.22, at: {x: 0.55, y: 0.4}}} dim={0.3}>
      <Chip t={t} tu={S(7) - 0.05} den={CE(7)} text="ĐI KHÁM SỚM NẾU" />
      <Chips
        t={t}
        y={410}
        cot={1}
        co={42}
        muc={[
          {text: 'CỤC TO NHANH HAY CỨNG', tu: W(7, 'cục')},
          {text: 'KHÀN TIẾNG KHÔNG HẾT', tu: W(7, 'khàn')},
          {text: 'NUỐT VƯỚNG TĂNG DẦN', tu: W(7, 'nuốt')},
          {text: 'NGƯỜI RUỘT THỊT BỊ UNG THƯ GIÁP', tu: W(7, 'có')},
          {text: 'TỪNG XẠ TRỊ VÙNG CỔ', tu: W(7, 'hoặc')},
        ]}
      />
      <TheNgang t={t} tu={tho} den={CE(7)} x={60} w={860} y={940} bieuTuong="canhBao" text="KHÓ THỞ: ĐI CẤP CỨU" mau={MAU.vang} co={52} />
      <Nguon t={t} tu={S(7)} text="NHS (Anh); USPSTF" />
    </Anh>
  );
};

const Canh8 = ({t}: {t: number}) => {
  const da = W(8, 'Đã') - 0.15;
  return (
    <Anh t={t} file="s8-bac-si-tran-an.png" a={C(8)} b={CE(8)} from={{scale: 1.22, at: {x: 0.5, y: 0.45}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}} dim={0.2}>
      <Chip t={t} tu={S(8) - 0.05} den={da} text="CHƯA PHÁT HIỆN NHÂN" />
      <TheNgang t={t} tu={W(8, 'không') - 0.1} den={da} x={60} w={860} y={660} bieuTuong="tick" text="KHÔNG TRIỆU CHỨNG, KHÔNG NGUY CƠ" mau={MAU.xanh} co={42} />
      <TheNgang t={t} tu={W(8, 'khuyên') - 0.1} den={da} x={60} w={860} y={880} bieuTuong="canhBao" text="KHÔNG TẦM SOÁT ĐẠI TRÀ" phu="để tránh can thiệp thừa" mau={MAU.vang} co={48} cao={180} />
      <TheNgang t={t} tu={da} den={CE(8)} x={60} w={860} y={880} bieuTuong="sieuAm" text="ĐÃ CÓ NHÂN" phu="vẫn theo dõi như trên" mau={MAU.ham} co={58} cao={180} />
      <Nguon t={t} tu={S(8)} text="USPSTF (Hoa Kỳ) 2017" />
    </Anh>
  );
};

const Canh9 = ({t}: {t: number}) => {
  const cat = W(9, 'đừng') - 0.2;
  return (
    <>
      <Anh t={t} file="s9-dua-ho-so.png" a={C(9)} b={cat} from={{scale: 1.06, at: {x: 0.5, y: 0.55}}} to={{scale: 1.2, at: {x: 0.5, y: 0.55}}}>
        <TheNgang t={t} tu={S(9)} den={cat} x={60} w={860} y={920} bieuTuong="hoSo" text="MANG KẾT QUẢ ĐẾN BÁC SĨ" mau={MAU.xanh} co={48} />
      </Anh>
      <Anh t={t} file="s9-khong-dap-la.png" a={cat} b={CE(9)} from={{scale: 1.24, at: {x: 0.5, y: 0.5}}} to={{scale: 1.08, at: {x: 0.5, y: 0.5}}}>
        <TheNgang t={t} tu={cat + 0.05} den={E(9) + 0.4} x={60} w={860} y={950} bieuTuong="canhBao" text="ĐỪNG TỰ UỐNG THUỐC, ĐẮP LÁ" mau={MAU.vang} co={46} />
      </Anh>
    </>
  );
};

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
