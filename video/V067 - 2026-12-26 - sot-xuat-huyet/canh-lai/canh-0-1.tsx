/* V067, chương 0 (Mở đầu) và chương 1 (Sốt xuất huyết là gì). Cảnh NGHIÊM (không SFX, máy chậm): c0-1, c1-6, c1-7.
   Hình: nhip.ts (nhiều khung ảnh mỗi cảnh). Ở đây chỉ còn lớp thẻ chữ chung của từng cảnh, đặt thành cột bên trái (x 70–910) để ảnh bên phải vẫn rõ.
   Toạ độ x/y/w là pixel khung 1920x1080 (phụ đề nằm ở đáy, từ y ≈ 940). */
import {Hien, LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {S, W} from './moc';
import {Anh, Chuong, Cot, MuiXuong, The1} from './chung';

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    <Anh t={t} id="c0-1" scrim={false}>
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Sốt xuất huyết: khi nào nguy hiểm?" />
    </Anh>

    <Anh t={t} id="c0-2">
      <LuoiThe
        t={t}
        cot={1}
        nhe
        kieu="ngang"
        co={36}
        cao={100}
        vung={{x: 70, y: 170, w: 840, h: 640}}
        muc={[
          {bieuTuong: 'dauHoi', tieuDe: 'Là bệnh gì?', t: W('c0-2', 'là')},
          {bieuTuong: 'dongHoCat', tieuDe: 'Diễn ra thế nào?', t: W('c0-2', 'mỗi')},
          {bieuTuong: 'canhBao', tieuDe: 'Dấu hiệu báo động?', t: W('c0-2', 'dấu')},
          {bieuTuong: 'thuoc', tieuDe: 'Thuốc nào không dùng?', t: W('c0-2', 'vì'), gachCheo: true},
          {bieuTuong: 'xeCapCuu', tieuDe: 'Khi nào vào viện?', t: W('c0-2', 'khi')},
        ]}
      />
      <Hien t={t} tu={W('c0-2', 'video')} dy={6} style={{position: 'absolute', left: 70, top: 840}}>
        <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 36, color: 'rgba(255,255,255,0.92)', background: 'rgba(26,5,10,0.7)', padding: '6px 22px', borderRadius: 16}}>Dựa trên các nguồn y khoa uy tín</span>
      </Hien>
    </Anh>

    <Anh t={t} id="c0-3">
      <Cot>
        <The1 t={t} tu={W('c0-3', 'phần')} icon="khienBaoVe" text="Phần lớn người bệnh hồi phục sau khoảng một tuần" co={40} sang />
        <The1 t={t} tu={W('c0-3', 'điều', 1)} icon="bacSi" text="Biết theo dõi đúng và đi khám đúng lúc" co={40} />
      </Cot>
    </Anh>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => {
  const chuoi = W('c1-2', 'bệnh') - 0.15;
  const chip = W('c1-3', 'từ') - 0.15;
  return (
    <>
      <Anh t={t} id="c1-1">
        <Chuong t={t} id="c1-1" so={1} />
        <Cot>
          <The1 t={t} tu={W('c1-1', 'muỗi')} icon="muoi" text="Lây qua muỗi vằn Aedes" co={42} sang />
        </Cot>
      </Anh>

      {/* c1-2: người mang virus → muỗi → người khác, rồi hai ý về cách lây */}
      <Anh t={t} id="c1-2">
        <Cot>
          <The1 t={t} tu={W('c1-2', 'một người')} den={chuoi} icon="nguoi" text="Người mang virus" co={36} />
          <MuiXuong t={t} tu={W('c1-2', 'mang virus', 1)} den={chuoi} />
          <The1 t={t} tu={W('c1-2', 'mang virus', 1)} den={chuoi} icon="muoi" text="Muỗi" co={36} />
          <MuiXuong t={t} tu={W('c1-2', 'đốt')} den={chuoi} />
          <The1 t={t} tu={W('c1-2', 'đốt')} den={chuoi} icon="nguoi" text="Người khác" co={36} sang />
          <The1 t={t} tu={chuoi + 0.15} icon="khienBaoVe" text="Không lây do ở chung hay chăm sóc người bệnh" co={38} sang />
          <The1 t={t} tu={W('c1-2', 'vì vậy')} icon="tick" text="Cho người bệnh nằm màn: bảo vệ cả nhà" co={38} />
        </Cot>
      </Anh>

      {/* c1-3: nơi muỗi đẻ trứng */}
      <Anh t={t} id="c1-3">
        <Cot w={560}>
          <The1 t={t} tu={W('c1-3', 'chum')} den={chip} icon="giot" text="Chum vại" co={38} sang />
          <The1 t={t} tu={W('c1-3', 'lọ')} den={chip} icon="loThuoc" text="Lọ hoa" co={38} />
          <The1 t={t} tu={W('c1-3', 'lốp')} den={chip} icon="xeMay" text="Lốp xe cũ" co={38} />
          <The1 t={t} tu={W('c1-3', 'chén')} den={chip} icon="coc" text="Chén kê chân tủ" co={38} />
        </Cot>
        <Cot w={840}>
          <The1 t={t} tu={W('c1-3', 'chỉ')} icon="dongHoCat" text="7–10 ngày: từ trứng đến muỗi" co={40} sang />
          <The1 t={t} tu={W('c1-3', 'và')} icon="dongHo" text="Đốt cả ban ngày lẫn ban đêm" co={40} />
        </Cot>
      </Anh>

      {/* c1-4: bốn týp virus */}
      <Anh t={t} id="c1-4">
        <div style={{position: 'absolute', left: 70, top: 170, width: 860, display: 'flex', flexWrap: 'wrap', gap: 16}}>
          {[1, 2, 3, 4].map((n) => (
            <The1 key={n} t={t} tu={W('c1-4', 'bốn') + 0.2 * (n - 1)} icon="virus" text={`Týp ${n}`} co={44} sang={n === 1} />
          ))}
        </div>
        <Cot y={420}>
          <The1 t={t} tu={W('c1-4', 'mắc')} icon="khienBaoVe" text="Đã mắc một týp: bảo vệ lâu dài với chính týp đó" co={36} sang />
          <The1 t={t} tu={W('c1-4', 'nhưng')} icon="canhBao" text="Chỉ bảo vệ ngắn hạn với ba týp còn lại" co={36} />
          <The1 t={t} tu={W('c1-4', 'nên')} icon="canhBao" text="Một người có thể mắc nhiều lần trong đời" co={38} sang />
        </Cot>
      </Anh>

      {/* c1-5: số ca toàn cầu */}
      <Anh t={t} id="c1-5">
        <SoLon t={t} tu={W('c1-5', 'với') - 0.15} so="hơn 14 triệu" moTa="ca sốt xuất huyết được báo cáo trên toàn cầu" phu="năm 2024, năm nhiều ca nhất từ trước tới nay" x={70} y={200} w={860} co={96} />
        <Nguon t={t} tu={W('c1-5', 'với')} text="Tổ chức Y tế Thế giới (WHO)" />
      </Anh>

      {/* c1-6 NGHIÊM: số ca ở phía Nam; thẻ chữ hiện chậm, im lặng */}
      <Anh t={t} id="c1-6">
        <SoLon t={t} tu={S('c1-6') + 0.4} den={W('c1-6', 'và ba') - 0.15} so="hơn 135.000" moTa="ca mắc ở khu vực phía Nam" phu="đến hết tuần 48 năm 2026" x={70} y={200} w={860} co={96} />
        <SoLon t={t} tu={W('c1-6', 'và ba')} den={W('c1-6', 'năm nay', 1) - 0.15} so="32" moTa="ca tử vong, trong đó 19 ca là người lớn" phu="phía Nam, đến hết tuần 48 năm 2026" x={70} y={200} w={860} co={96} />
        <Cot y={200}>
          <The1 t={t} tu={W('c1-6', 'năm nay', 1)} icon="virus" text="Có ca nhiễm týp 3, loại ít gặp trong 7 năm qua" co={40} sang />
        </Cot>
        <Nguon t={t} tu={S('c1-6') + 1} text="Viện Pasteur TP.HCM, qua báo Tuổi Trẻ (23/12/2026)" />
      </Anh>

      {/* c1-7 NGHIÊM: tỷ lệ tử vong */}
      <Anh t={t} id="c1-7">
        <SoLon t={t} tu={S('c1-7') + 0.4} so="2–3" moTa="ca tử vong trên 10.000 ca mắc" phu="phía Nam, 2026" x={70} y={170} w={860} co={96} />
        <Cot y={560}>
          <The1 t={t} tu={W('c1-7', 'thấp')} icon="tick" text="Thấp hơn mục tiêu của Bộ Y tế: dưới 9 trên 10.000" co={36} />
          <The1 t={t} tu={W('c1-7', 'nhưng')} icon="canhBao" text="Bệnh có thể nặng, kể cả người lớn khoẻ mạnh" co={38} sang />
        </Cot>
        <Nguon t={t} tu={S('c1-7') + 1} text="Viện Pasteur TP.HCM; Bộ Y tế (qua Tuổi Trẻ)" />
      </Anh>
    </>
  );
};

