/* V067, chương 0 (Mở đầu) và chương 1 (Sốt xuất huyết là gì). Cảnh NGHIÊM (không SFX, máy chậm): c0-1, c1-6, c1-7.
   Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080 (phụ đề nằm ở đáy, từ y ≈ 940). */
import {Hien, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {S, W} from './moc';
import {BuocThe, Chuong, HangTheLon, IMG, Mui, Phan, PhanCheo, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.5)';

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    {/* c0-1: mở đầu mạnh bằng chữ to 1,9 giây đầu, rồi lùi ra */}
    <Phan
      t={t}
      id="c0-1"
      src={IMG.muoi}
      moDau
      from={{scale: 1.2, at: {x: 0.5, y: 0.48}}}
      to={{scale: 1.5, at: {x: 0.5, y: 0.48}}}
      callouts={[{text: 'Muỗi vằn Aedes', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.22}, t: Math.max(W('c0-1', 'muỗi'), 2.4)}]}
    >
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Sốt xuất huyết: khi nào nguy hiểm?" />
    </Phan>

    <Phan t={t} id="c0-2" src={IMG.muoi} from={{scale: 1.5, at: {x: 0.5, y: 0.48}}} to={{scale: 1.1, at: {x: 0.46, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={5}
        nhe
        co={36}
        vung={{x: 70, y: 190, w: 1780, h: 380}}
        muc={[
          {bieuTuong: 'dauHoi', tieuDe: 'Là bệnh gì?', t: W('c0-2', 'là')},
          {bieuTuong: 'dongHoCat', tieuDe: 'Diễn ra thế nào?', t: W('c0-2', 'mỗi')},
          {bieuTuong: 'canhBao', tieuDe: 'Dấu hiệu báo động?', t: W('c0-2', 'dấu')},
          {bieuTuong: 'thuoc', tieuDe: 'Thuốc nào không dùng?', t: W('c0-2', 'vì'), gachCheo: true},
          {bieuTuong: 'xeCapCuu', tieuDe: 'Khi nào vào viện?', t: W('c0-2', 'khi')},
        ]}
      />
      <Hien t={t} tu={W('c0-2', 'video')} dy={6} style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center'}}>
        <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 36, color: 'rgba(255,255,255,0.9)', background: 'rgba(26,5,10,0.6)', padding: '6px 22px', borderRadius: 16}}>Dựa trên các nguồn y khoa uy tín</span>
      </Hien>
    </Phan>

    <Phan
      t={t}
      id="c0-3"
      src={IMG.giuongMan}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.4, at: {x: 0.44, y: 0.46}}}
      glow={{x: 0.5, y: 0.45, radius: 0.3, color: 'rgba(255,170,90,0.26)', from: S('c0-3') + 1}}
    >
      <TheChu t={t} tu={W('c0-3', 'phần')} x={90} y={170} w={1100} icon="khienBaoVe" text="Phần lớn người bệnh hồi phục sau khoảng một tuần" co={40} sang />
      <TheChu t={t} tu={W('c0-3', 'điều')} x={90} y={350} w={1100} icon="bacSi" text="Biết theo dõi đúng và đi khám đúng lúc" co={40} />
    </Phan>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => {
  const tc2 = W('c1-2', 'vì') - 0.3;
  const tc3 = W('c1-3', 'từ') - 0.3;
  return (
    <>
      <Phan
        t={t}
        id="c1-1"
        src={IMG.virus}
        from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
        to={{scale: 1.45, at: {x: 0.52, y: 0.48}}}
        callouts={[{text: 'Virus dengue', at: {x: 0.5, y: 0.5}, box: {x: 0.76, y: 0.28}, t: W('c1-1', 'virus')}]}
      >
        <Chuong t={t} id="c1-1" so={1} />
        <TheChu t={t} tu={W('c1-1', 'muỗi')} x={90} y={170} w={1000} icon="muoi" text="Lây qua muỗi vằn Aedes" co={42} sang />
      </Phan>

      {/* c1-2: muỗi truyền virus rồi chéo sang giường nằm màn */}
      <PhanCheo
        t={t}
        id="c1-2"
        src={IMG.muoiHut}
        src2={IMG.giuongMan}
        tCheo={tc2}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.45, at: {x: 0.5, y: 0.5}}}}
        p2={{from: {scale: 1.4, at: {x: 0.5, y: 0.5}}, to: {scale: 1.1, at: {x: 0.5, y: 0.5}}}}
        kids1={
          <>
            <BuocThe t={t} tu={W('c1-2', 'một người')} x={90} y={170} w={360} icon="nguoi" text="Người mang virus" co={34} />
            <Mui t={t} tu={W('c1-2', 'mang virus', 1)} x={462} y={290} size={70} />
            <BuocThe t={t} tu={W('c1-2', 'mang virus', 1)} x={560} y={170} w={360} icon="muoi" text="Muỗi" co={34} />
            <Mui t={t} tu={W('c1-2', 'đốt')} x={932} y={290} size={70} />
            <BuocThe t={t} tu={W('c1-2', 'đốt')} x={1030} y={170} w={360} icon="nguoi" text="Người khác" co={34} sang />
            <TheChu t={t} tu={W('c1-2', 'bệnh')} x={90} y={520} w={1300} icon="khienBaoVe" text="Không lây do ở chung hay chăm sóc người bệnh" co={38} dac />
          </>
        }
        kids2={<TheChu t={t} tu={tc2 + 1.8} x={90} y={170} w={1200} icon="tick" text="Cho người bệnh nằm màn: bảo vệ cả nhà" co={40} sang dac />}
      />

      {/* c1-3: nơi muỗi đẻ trứng, rồi lăng quăng trong nước */}
      <PhanCheo
        t={t}
        id="c1-3"
        src={IMG.chumVai}
        src2={IMG.langQuang}
        tCheo={tc3}
        dai={1.5}
        p1={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.4, y: 0.5}}}}
        p2={{from: {scale: 1.1, at: {x: 0.5, y: 0.5}}, to: {scale: 1.5, at: {x: 0.55, y: 0.5}}}}
        kids1={
          <>
            <TheChu t={t} tu={W('c1-3', 'chum')} x={90} y={170} w={760} icon="giot" text="Chum vại" co={38} sang />
            <TheChu t={t} tu={W('c1-3', 'lọ')} x={90} y={310} w={760} icon="loThuoc" text="Lọ hoa" co={38} />
            <TheChu t={t} tu={W('c1-3', 'lốp')} x={90} y={450} w={760} icon="xeMay" text="Lốp xe cũ" co={38} />
            <TheChu t={t} tu={W('c1-3', 'chén')} x={90} y={590} w={760} icon="coc" text="Chén kê chân tủ" co={38} />
          </>
        }
        kids2={
          <>
            <TheChu t={t} tu={W('c1-3', 'chỉ')} x={90} y={170} w={1000} icon="dongHoCat" text="7–10 ngày: từ trứng đến muỗi" co={40} sang dac />
            <TheChu t={t} tu={W('c1-3', 'và')} x={90} y={350} w={1000} icon="dongHo" text="Đốt cả ban ngày lẫn ban đêm" co={40} dac />
          </>
        }
      />

      {/* c1-4: bốn týp virus, ảnh virus làm nền mờ */}
      <Phan t={t} id="c1-4" src={IMG.virus} dim={0.55} blur={5} from={{scale: 1.3, at: {x: 0.45, y: 0.5}}} to={{scale: 1.05, at: {x: 0.55, y: 0.5}}}>
        <HangTheLon
          t={t}
          x={150}
          y={190}
          w={1620}
          h={520}
          co={56}
          tapTrung={W('c1-4', 'mắc')}
          muc={[
            {icon: 'virus', text: 'Týp 1', phu: 'Đã mắc: bảo vệ lâu dài', t: W('c1-4', 'bốn'), tPhu: W('c1-4', 'mắc')},
            {icon: 'virus', text: 'Týp 2', phu: 'Chỉ bảo vệ ngắn hạn', t: W('c1-4', 'bốn') + 0.3, tPhu: W('c1-4', 'ngắn')},
            {icon: 'virus', text: 'Týp 3', phu: 'Chỉ bảo vệ ngắn hạn', t: W('c1-4', 'bốn') + 0.6, tPhu: W('c1-4', 'ngắn')},
            {icon: 'virus', text: 'Týp 4', phu: 'Chỉ bảo vệ ngắn hạn', t: W('c1-4', 'bốn') + 0.9, tPhu: W('c1-4', 'ngắn')},
          ]}
        />
        <TheChu t={t} tu={W('c1-4', 'nên')} x={150} y={770} w={1620} icon="canhBao" text="Một người có thể mắc nhiều lần trong đời" co={42} sang dac />
      </Phan>

      {/* c1-5: số ca toàn cầu */}
      <Phan t={t} id="c1-5" src={IMG.muoi} dim={0.5} blur={4} from={{scale: 1.1, at: {x: 0.45, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.5}}}>
        <SoLon t={t} tu={W('c1-5', 'với')} so="hơn 14 triệu" moTa="ca sốt xuất huyết được báo cáo trên toàn cầu" phu="năm 2024, năm nhiều ca nhất từ trước tới nay" x={260} y={260} w={1400} co={140} />
        <Nguon t={t} tu={W('c1-5', 'với')} text="Tổ chức Y tế Thế giới (WHO)" />
      </Phan>

      {/* c1-6 NGHIÊM: số ca ở phía Nam; thẻ chữ hiện chậm, im lặng */}
      <Phan t={t} id="c1-6" src={IMG.hanhLang} dim={0.62} blur={6} from={{scale: 1.25, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.5}}}>
        <SoLon t={t} tu={S('c1-6') + 0.4} den={W('c1-6', 'và ba') - 0.15} so="hơn 135.000" moTa="ca mắc ở khu vực phía Nam" phu="đến hết tuần 48 năm 2026" x={260} y={260} w={1400} co={140} />
        <SoLon t={t} tu={W('c1-6', 'và ba')} den={W('c1-6', 'năm nay', 1) - 0.15} so="32" moTa="ca tử vong, trong đó 19 ca là người lớn" phu="phía Nam, đến hết tuần 48 năm 2026" x={260} y={260} w={1400} co={140} />
        <TheChu t={t} tu={W('c1-6', 'năm nay', 1)} x={260} y={330} w={1400} icon="virus" text="Có ca nhiễm týp 3, loại ít gặp trong 7 năm qua" co={42} sang dac />
        <Nguon t={t} tu={S('c1-6') + 1} text="Viện Pasteur TP.HCM, qua báo Tuổi Trẻ (23/12/2026)" />
      </Phan>

      {/* c1-7 NGHIÊM: tỷ lệ tử vong */}
      <Phan t={t} id="c1-7" src={IMG.doHA} dim={0.62} blur={6} from={{scale: 1.2, at: {x: 0.5, y: 0.5}}} to={{scale: 1.45, at: {x: 0.5, y: 0.5}}}>
        <SoLon t={t} tu={S('c1-7') + 0.4} so="2–3" moTa="ca tử vong trên 10.000 ca mắc" phu="phía Nam, 2026" x={260} y={160} w={1400} co={120} />
        <TheChu t={t} tu={W('c1-7', 'thấp')} x={260} y={560} w={1400} icon="tick" text="Thấp hơn mục tiêu của Bộ Y tế: dưới 9 trên 10.000" co={38} dac />
        <TheChu t={t} tu={W('c1-7', 'nhưng')} x={260} y={730} w={1400} icon="canhBao" text="Bệnh có thể nặng, kể cả người lớn khoẻ mạnh" co={42} sang dac />
        <Nguon t={t} tu={S('c1-7') + 1} text="Viện Pasteur TP.HCM; Bộ Y tế (qua Tuổi Trẻ)" />
      </Phan>
    </>
  );
};
