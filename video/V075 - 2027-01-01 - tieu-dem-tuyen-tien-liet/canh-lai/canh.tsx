/* Các cảnh của V075 "Tiểu đêm: phì đại hay ung thư tuyến tiền liệt": ảnh AI + thẻ 2D. Mỗi ảnh chỉ dùng trong một cảnh. */
import {MAU, Nguon} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {Chip, TheNgang} from './chung';
import {Anh, Chips} from './khung';
import {C, CE, E, S, W} from './moc';

const Canh1 = ({t}: {t: number}) => (
  <Anh t={t} file="s1-phong-ngu-dem.png" a={0} b={CE(1)} moDau from={{scale: 1.3, at: {x: 0.4, y: 0.45}}} to={{scale: 1.08, at: {x: 0.45, y: 0.45}}}>
    <MoDauManh t={t} dai={W(1, 'phì') - 0.1} top={320} text="Đêm nào cũng dậy đi tiểu?" />
    <TheNgang t={t} tu={W(1, 'phì') - 0.1} den={E(1) + 0.3} x={60} w={860} y={920} bieuTuong="dauHoi" text="PHÌ ĐẠI HAY UNG THƯ?" mau={MAU.vang} co={60} />
  </Anh>
);

const Canh2 = ({t}: {t: number}) => {
  const het = W(2, 'nên') - 0.15;
  return (
    <Anh
      t={t}
      file="s2-giai-phau.png"
      a={C(2)}
      b={CE(2)}
      from={{scale: 1.16, at: {x: 0.5, y: 0.6}}}
      to={{scale: 1.26, at: {x: 0.5, y: 0.6}}}
      callouts={[
        {text: 'Tuyến tiền liệt', at: {x: 0.6, y: 0.54}, box: {x: 0.68, y: 0.5}, t: W(2, 'Tuyến'), end: het},
        {text: 'Bàng quang', at: {x: 0.6, y: 0.3}, box: {x: 0.27, y: 0.2}, t: W(2, 'bàng'), end: het},
        {text: 'Niệu đạo (ống tiểu)', at: {x: 0.5, y: 0.65}, box: {x: 0.27, y: 0.47}, t: W(2, 'ống'), end: het},
      ]}
    >
      <Chips
        t={t}
        y={860}
        muc={[
          {text: 'TIA YẾU', tu: W(2, 'tia')},
          {text: 'KHÓ ĐI', tu: W(2, 'khó')},
          {text: 'TIỂU KHÔNG HẾT', tu: W(2, 'tiểu', 1)},
          {text: 'ĐI NHIỀU LẦN', tu: W(2, 'phải')},
        ]}
      />
      <Chip t={t} tu={W(2, 'Tuổi') - 0.1} den={CE(2)} text="CÀNG LỚN TUỔI CÀNG DỄ GẶP" />
    </Anh>
  );
};

const Canh3 = ({t}: {t: number}) => {
  const khong = W(3, 'Nó') - 0.1;
  return (
    <Anh t={t} file="s3-ghe-da.png" a={C(3)} b={CE(3)} from={{scale: 1.06, at: {x: 0.5, y: 0.45}}} to={{scale: 1.24, at: {x: 0.5, y: 0.5}}} dim={0.25}>
      <Chip t={t} tu={S(3) - 0.05} den={CE(3)} text="PHÌ ĐẠI LÀNH TÍNH (MỸ)" />
      <TheNgang t={t} tu={W(3, '5') - 0.1} den={khong} x={60} w={860} y={520} bieuTuong="nguoi" text="5–6%" phu="nam 40–64 tuổi" mau={MAU.xanh} co={84} cao={180} />
      <TheNgang t={t} tu={W(3, '29') - 0.1} den={khong} x={60} w={860} y={760} bieuTuong="nguoi" text="29–33%" phu="nam từ 65 tuổi" mau={MAU.vang} co={84} cao={180} />
      <TheNgang t={t} tu={khong} den={CE(3)} x={60} w={860} y={820} bieuTuong="tick" text="PHÌ ĐẠI KHÔNG LÀ UNG THƯ" phu="cũng không làm tăng nguy cơ ung thư" mau={MAU.xanh} co={50} cao={180} />
      <Nguon t={t} tu={W(3, '5')} text={t < khong ? 'NIDDK (Hoa Kỳ)' : 'NHS (Anh)'} />
    </Anh>
  );
};

const Canh4 = ({t}: {t: number}) => (
  <Anh t={t} file="s4-phong-kham.png" a={C(4)} b={CE(4)} from={{scale: 1.24, at: {x: 0.5, y: 0.42}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}}>
    <TheNgang t={t} tu={S(4) + 0.05} den={CE(4)} x={60} w={860} y={620} bieuTuong="canhBao" text="UNG THƯ SỚM THƯỜNG IM LẶNG" mau={MAU.vang} co={46} />
    <TheNgang t={t} tu={W(4, 'một') - 0.1} den={CE(4)} x={60} w={860} y={780} bieuTuong="dauHoi" text="CÓ THỂ CÓ CẢ HAI" mau={MAU.ham} co={50} />
    <TheNgang t={t} tu={W(4, 'Nên') - 0.1} den={CE(4)} x={60} w={860} y={940} bieuTuong="bacSi" text="CẦN ĐI KHÁM" mau={MAU.xanh} co={60} />
    <Nguon t={t} tu={S(4)} text="NHS (Anh)" />
  </Anh>
);

const Canh5 = ({t}: {t: number}) => {
  const cat = W(5, 'thuốc') - 0.2;
  return (
    <>
      <Anh t={t} file="s5-do-uong-toi.png" a={C(5)} b={cat} from={{scale: 1.06, at: {x: 0.5, y: 0.5}}} to={{scale: 1.22, at: {x: 0.55, y: 0.55}}}>
        <Chip t={t} tu={S(5) - 0.05} den={cat} text="TIỂU ĐÊM CÒN DO" />
        <Chips
          t={t}
          y={520}
          cot={1}
          co={46}
          muc={[
            {text: 'UỐNG NHIỀU BUỔI TỐI', tu: W(5, 'uống')},
            {text: 'CÀ PHÊ', tu: W(5, 'cà')},
            {text: 'RƯỢU BIA', tu: W(5, 'rượu')},
          ]}
        />
      </Anh>
      <Anh t={t} file="s5-thuoc-duong.png" a={cat} b={CE(5)} from={{scale: 1.22, at: {x: 0.5, y: 0.55}}} to={{scale: 1.08, at: {x: 0.5, y: 0.55}}} dim={0.2}>
        <Chip t={t} tu={cat + 0.05} den={CE(5)} text="TIỂU ĐÊM CÒN DO" />
        <Chips
          t={t}
          y={460}
          cot={1}
          co={44}
          muc={[
            {text: 'THUỐC LỢI TIỂU', tu: W(5, 'thuốc')},
            {text: 'TIỂU ĐƯỜNG', tu: W(5, 'tiểu', 1)},
            {text: 'BỆNH TIM', tu: W(5, 'bệnh')},
            {text: 'BỆNH THẬN', tu: W(5, 'bệnh', 1)},
            {text: 'NGỦ NGÁY NGƯNG THỞ', tu: W(5, 'ngủ')},
          ]}
        />
      </Anh>
    </>
  );
};

const Canh6 = ({t}: {t: number}) => {
  const giam = W(6, 'Giảm') - 0.15;
  return (
    <Anh t={t} file="s6-so-tay.png" a={C(6)} b={CE(6)} from={{scale: 1.08, at: {x: 0.5, y: 0.45}}} to={{scale: 1.28, at: {x: 0.45, y: 0.55}}}>
      <Chip t={t} tu={S(6) - 0.05} den={CE(6)} text={t < giam ? 'GHI NHẬT KÝ 3 NGÀY' : 'BUỔI TỐI'} />
      {t < giam && (
        <Chips
          t={t}
          y={640}
          cot={1}
          co={46}
          muc={[
            {text: 'UỐNG GÌ', tu: W(6, 'uống')},
            {text: 'LÚC NÀO', tu: W(6, 'lúc')},
            {text: 'ĐI TIỂU MẤY LẦN', tu: W(6, 'đi')},
          ]}
        />
      )}
      {t >= giam && (
        <Chips
          t={t}
          y={640}
          cot={1}
          co={44}
          muc={[
            {text: 'GIẢM NƯỚC SÁT GIỜ NGỦ', tu: W(6, 'Giảm')},
            {text: 'BỚT RƯỢU VÀ CÀ PHÊ', tu: W(6, 'bớt')},
            {text: 'BAN NGÀY VẪN UỐNG ĐỦ', tu: W(6, 'ban')},
          ]}
        />
      )}
      <Nguon t={t} tu={S(6)} text={t < giam ? 'NICE (Anh)' : 'NHS (Anh)'} />
    </Anh>
  );
};

const Canh7 = ({t}: {t: number}) => {
  const cat = W(7, 'Người') - 0.2;
  return (
    <>
      <Anh t={t} file="s7-ong-mau.png" a={C(7)} b={cat} from={{scale: 1.06, at: {x: 0.55, y: 0.4}}} to={{scale: 1.24, at: {x: 0.6, y: 0.4}}}>
        <Chip t={t} tu={S(7) - 0.05} den={cat} text="XÉT NGHIỆM MÁU PSA" />
        <TheNgang t={t} tu={W(7, 'chưa') - 0.1} den={cat} x={60} w={860} y={880} bieuTuong="ongNghiem" text="PSA TĂNG CHƯA CHẮC LÀ UNG THƯ" phu="phì đại hay viêm cũng làm tăng" mau={MAU.vang} co={46} cao={180} />
        <Nguon t={t} tu={S(7)} text="Viện Ung thư Quốc gia Hoa Kỳ" />
      </Anh>
      <Anh t={t} file="s7-bac-si-giai-thich.png" a={cat} b={CE(7)} from={{scale: 1.22, at: {x: 0.5, y: 0.45}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}} dim={0.3}>
        <Chip t={t} tu={cat + 0.05} den={CE(7)} text="TẦM SOÁT: BÀN VỚI BÁC SĨ" />
        <TheNgang t={t} tu={W(7, '50') - 0.15} den={CE(7)} x={60} w={860} y={460} bieuTuong="lich" text="TỪ 50 TUỔI" phu="người không triệu chứng, muốn tầm soát" mau={MAU.xanh} co={60} cao={170} />
        <TheNgang t={t} tu={W(7, '2') - 0.15} den={CE(7)} x={60} w={860} y={660} bieuTuong="dongHo" text="2 NĂM MỘT LẦN" phu="đến 69 tuổi" mau={MAU.xanh} co={60} cao={170} />
        <TheNgang t={t} tu={W(7, 'cha') - 0.15} den={CE(7)} x={60} w={860} y={860} bieuTuong="hoSoNguoiThan" text="TỪ 45 TUỔI" phu="nếu cha hay anh em ruột mắc bệnh" mau={MAU.vang} co={60} cao={170} />
        <Nguon t={t} tu={cat + 0.1} text="Hội Ung thư Hoa Kỳ (ACS)" />
      </Anh>
    </>
  );
};

const Canh8 = ({t}: {t: number}) => {
  const lung = W(8, 'Đau', 1) - 0.2;
  return (
    <Anh t={t} file="s8-cap-cuu.png" a={C(8)} b={CE(8)} from={{scale: 1.06, at: {x: 0.5, y: 0.45}}} to={{scale: 1.22, at: {x: 0.45, y: 0.5}}} dim={0.3}>
      <TheNgang t={t} tu={S(8)} den={CE(8)} x={60} w={860} y={440} bieuTuong="canhBao" text="BÍ TIỂU HOÀN TOÀN" phu="đến bệnh viện ngay" mau={MAU.vang} co={54} cao={180} />
      <TheNgang t={t} tu={W(8, 'Tiểu') - 0.1} den={CE(8)} x={60} w={860} y={650} bieuTuong="giot" text="TIỂU RA MÁU, ĐAU KÈM SỐT" phu="khám ngay" mau={MAU.vang} co={46} cao={180} />
      <TheNgang t={t} tu={lung} den={CE(8)} x={60} w={860} y={860} bieuTuong="bacSi" text="ĐAU LƯNG DƯỚI, SỤT CÂN" phu="không rõ lý do: đi khám sớm" mau={MAU.xanh} co={46} cao={180} />
      <Nguon t={t} tu={S(8)} text={t < lung ? 'NIDDK (Hoa Kỳ)' : 'NHS (Anh)'} />
    </Anh>
  );
};

const Canh9 = ({t}: {t: number}) => (
  <Anh t={t} file="s9-di-bo.png" a={C(9)} b={CE(9)} from={{scale: 1.25, at: {x: 0.45, y: 0.5}}} to={{scale: 1.06, at: {x: 0.45, y: 0.5}}}>
    <TheNgang t={t} tu={S(9)} den={E(9) + 0.4} x={60} w={860} y={950} bieuTuong="bacSi" text="ĐỪNG NGẠI ĐI KHÁM" phu="chuyện này bác sĩ nghe hằng ngày" mau={MAU.xanh} co={56} cao={180} />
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
