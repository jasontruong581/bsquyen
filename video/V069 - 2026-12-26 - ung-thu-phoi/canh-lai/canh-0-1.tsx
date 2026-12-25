/* V069, chương 0 (Mở đầu) và chương 1 (Ung thư phổi là gì, và con số). Chủ đề ung thư: giọng điệu nghiêm, SFX nhẹ, không SFX ở cảnh số liệu.
   Cảnh NGHIÊM (không SFX, máy chậm): c0-1, c1-1, c1-2, c1-4, c1-5. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080. */
import {LuoiThe, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {S, W} from './moc';
import {Chuong, HangTheLon, IMG, Phan, PhanCheo, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.5)';
const DO_DIU = 'rgba(255,90,80,0.4)';
/** Lớp riêng có thể tắt nếu bác sĩ muốn đổi số Việt Nam (c1-5) */
const HIEN_SO_VIET_NAM = true;

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    {/* c0-1 NGHIÊM: không số liệu trên hình, chỉ ba hướng việc có thể làm */}
    <Phan
      t={t}
      id="c0-1"
      src={IMG.phoi}
      moDau
      from={{scale: 1.15, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.45, at: {x: 0.5, y: 0.45}}}
      callouts={[{text: 'Phổi trong lồng ngực', at: {x: 0.5, y: 0.45}, box: {x: 0.78, y: 0.22}, t: Math.max(W('c0-1', 'ung'), 2.6)}]}
    >
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Ung thư phổi là gì?" />
      <TheChu t={t} tu={W('c0-1', 'tránh')} x={90} y={170} w={1000} icon="khienBaoVe" text="Tránh nguyên nhân" co={40} dac />
      <TheChu t={t} tu={W('c0-1', 'phát')} x={90} y={330} w={1000} icon="mayCT" text="Phát hiện sớm ở nhóm nguy cơ cao" co={40} dac />
      <TheChu t={t} tu={W('c0-1', 'điều')} x={90} y={490} w={1000} icon="bacSi" text="Điều trị: ngày càng nhiều lựa chọn" co={40} sang dac />
    </Phan>

    <Phan t={t} id="c0-2" src={IMG.phoi} from={{scale: 1.45, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.46, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={5}
        nhe
        co={34}
        vung={{x: 70, y: 190, w: 1780, h: 380}}
        muc={[
          {bieuTuong: 'phoi', tieuDe: 'Bắt đầu từ đâu?', t: W('c0-2', 'ung')},
          {bieuTuong: 'nguoi', tieuDe: 'Ai có nguy cơ?', t: W('c0-2', 'ai')},
          {bieuTuong: 'canhBao', tieuDe: 'Dấu hiệu?', t: W('c0-2', 'dấu')},
          {bieuTuong: 'mayCT', tieuDe: 'Ai nên tầm soát?', t: W('c0-2', 'ai', 1)},
          {bieuTuong: 'ongNghiem', tieuDe: 'Chẩn đoán, điều trị?', t: W('c0-2', 'chẩn')},
        ]}
      />
    </Phan>

    <Phan
      t={t}
      id="c0-3"
      src={IMG.cuaSo}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.45, at: {x: 0.45, y: 0.46}}}
      glow={{x: 0.5, y: 0.45, radius: 0.3, color: 'rgba(255,170,90,0.26)', from: S('c0-3') + 1}}
    >
      <TheChu t={t} tu={W('c0-3', 'các')} x={90} y={170} w={1300} icon="canhBao" text="Ho và các dấu hiệu khác thường có nguyên nhân thông thường" co={38} dac />
      <TheChu t={t} tu={W('c0-3', 'phần')} x={90} y={350} w={1300} icon="khienBaoVe" text="Phần lớn người bị ho không bị ung thư phổi" co={42} sang dac />
    </Phan>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => {
  const tc1 = W('c1-1', 'nhân') - 0.5;
  return (
    <>
      {/* c1-1 NGHIÊM: cây phế quản chéo sang nốt trong phế quản, glow dịu */}
      <PhanCheo
        t={t}
        id="c1-1"
        src={IMG.pheQuan}
        src2={IMG.notPQ}
        tCheo={tc1}
        dai={2}
        p1={{
          from: {scale: 1.15, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.35, at: {x: 0.5, y: 0.45}},
          callouts: [{text: 'Phế quản', at: {x: 0.5, y: 0.4}, box: {x: 0.78, y: 0.24}, t: W('c1-1', 'phế')}],
        }}
        p2={{
          from: {scale: 1.15, at: {x: 0.5, y: 0.5}},
          to: {scale: 1.4, at: {x: 0.5, y: 0.48}},
          glow: {x: 0.5, y: 0.5, radius: 0.22, color: DO_DIU, from: tc1 + 2.2, pulse: true},
          callouts: [{text: 'Khối u', at: {x: 0.5, y: 0.5}, box: {x: 0.78, y: 0.26}, t: Math.max(W('c1-1', 'tạo'), tc1 + 2.4)}],
        }}
        kids1={
          <>
            <Chuong t={t} id="c1-1" so={1} />
            <TheChu t={t} tu={S('c1-1') + 0.4} x={90} y={170} w={1200} icon="phoi" text="Tế bào ở phổi hoặc phế quản thay đổi" co={38} dac />
          </>
        }
      />

      <Phan t={t} id="c1-2" src={IMG.teBao} dim={0.5} blur={3} from={{scale: 1.3, at: {x: 0.5, y: 0.5}}} to={{scale: 1.05, at: {x: 0.5, y: 0.5}}}>
        <HangTheLon
          t={t}
          x={150}
          y={170}
          w={1620}
          h={400}
          co={58}
          muc={[
            {icon: 'phoi', text: 'Không tế bào nhỏ', phu: 'khoảng 80–85%', t: W('c1-2', 'không'), tPhu: W('c1-2', 'tám')},
            {icon: 'phoi', text: 'Tế bào nhỏ', phu: 'khoảng 10–15%', t: W('c1-2', 'tế bào nhỏ', 1), tPhu: W('c1-2', 'mười')},
          ]}
        />
        <TheChu t={t} tu={W('c1-2', 'loại')} x={150} y={660} w={1620} icon="nguoi" text="Biểu mô tuyến: hay gặp nhất ở người không hút thuốc" co={38} sang dac />
        <Nguon t={t} tu={S('c1-2') + 1} text="Hội Ung thư Hoa Kỳ" />
      </Phan>

      {/* c1-4 NGHIÊM: số thế giới, hai thẻ nối tiếp, chữ hiện chậm */}
      <Phan t={t} id="c1-4" src={IMG.phoi} dim={0.62} blur={6} from={{scale: 1.15, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
        <SoLon t={t} tu={S('c1-4') + 0.4} den={W('c1-4', 'và hơn') - 0.15} so="hơn 2,6 triệu" moTa="ca ung thư phổi mới trên thế giới" phu="ước tính GLOBOCAN 2024" x={260} y={200} w={1400} co={130} />
        <SoLon t={t} tu={W('c1-4', 'và hơn')} so="hơn 1,8 triệu" moTa="ca tử vong do ung thư phổi" phu="ước tính GLOBOCAN 2024" x={260} y={200} w={1400} co={130} />
        <TheChu t={t} tu={W('c1-4', 'cả')} x={260} y={620} w={1400} icon="canhBao" text="Cả hai đều đứng đầu trong các loại ung thư" co={40} dac />
        <Nguon t={t} tu={S('c1-4') + 1} text="GLOBOCAN 2024, IARC (WHO)" />
      </Phan>

      {/* c1-5 NGHIÊM: số Việt Nam, làm thành lớp riêng (HIEN_SO_VIET_NAM) */}
      <Phan t={t} id="c1-5" src={IMG.pheQuan} dim={0.62} blur={6} from={{scale: 1.3, at: {x: 0.5, y: 0.5}}} to={{scale: 1.05, at: {x: 0.5, y: 0.5}}}>
        {HIEN_SO_VIET_NAM && (
          <>
            <SoLon t={t} tu={S('c1-5') + 0.4} den={W('c1-5', 'và khoảng') - 0.15} so="khoảng 23.000" moTa="ca ung thư phổi mới ở Việt Nam, đứng thứ hai sau ung thư vú" phu="ước tính năm 2024" x={260} y={200} w={1400} co={120} />
            <SoLon t={t} tu={W('c1-5', 'và khoảng')} den={W('c1-5', 'ở nam') - 0.15} so="khoảng 21.300" moTa="ca tử vong do ung thư phổi, đứng đầu" phu="ước tính năm 2024" x={260} y={200} w={1400} co={120} />
            <TheChu t={t} tu={W('c1-5', 'ở nam')} x={260} y={330} w={1400} icon="nguoi" text="Ở nam giới, ung thư phổi đứng đầu về số ca mới" co={42} sang dac />
            <Nguon t={t} tu={S('c1-5') + 1} text="GLOBOCAN 2024, IARC (WHO)" />
          </>
        )}
      </Phan>

      <Phan t={t} id="c1-7" src={IMG.phoi} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.5, y: 0.45}}} glow={{x: 0.5, y: 0.5, radius: 0.34, color: HO_PHACH, from: S('c1-7') + 1}}>
        <TheChu t={t} tu={W('c1-7', 'ở')} x={90} y={170} w={1300} icon="tick" text="Hoa Kỳ: số ca mới và ca tử vong giảm dần" co={40} sang dac />
        <TheChu t={t} tu={W('c1-7', 'nhờ')} x={90} y={340} w={1300} icon="thuocLa" gach text="Ít người hút thuốc hơn" co={38} dac />
        <TheChu t={t} tu={W('c1-7', 'nhờ', 1)} x={90} y={500} w={1300} icon="mayCT" text="Phát hiện và điều trị tiến bộ" co={38} dac />
        <Nguon t={t} tu={W('c1-7', 'theo')} text="Hội Ung thư Hoa Kỳ" />
      </Phan>
    </>
  );
};
