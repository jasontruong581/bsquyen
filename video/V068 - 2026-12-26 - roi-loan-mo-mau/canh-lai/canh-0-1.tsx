/* V068, chương 0 (Mở đầu) và chương 1 (Mỡ máu là gì). Không có cảnh nghiêm trong hai chương này (chủ đề tim mạch, SFX nhẹ).
   Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080 (phụ đề nằm ở đáy, từ y ≈ 940). */
import {Hien, LuoiThe} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {S, W} from './moc';
import {Chuong, IMG, Phan, TheChu} from './chung';

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c0-1"
      src={IMG.machCat}
      moDau
      from={{scale: 1.2, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}
      callouts={[{text: 'Mặt cắt một mạch máu', at: {x: 0.5, y: 0.45}, box: {x: 0.78, y: 0.22}, t: Math.max(W('c0-1', 'nó'), 2.6)}]}
    >
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Mỡ máu cao: sao không đau?" />
      <TheChu t={t} tu={W('c0-1', 'xét')} x={90} y={170} w={1100} icon="ongNghiem" text="Chỉ xét nghiệm máu mới biết" co={44} sang dac />
    </Phan>

    <Phan t={t} id="c0-2" src={IMG.machCat} from={{scale: 1.5, at: {x: 0.5, y: 0.45}}} to={{scale: 1.1, at: {x: 0.46, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={5}
        nhe
        co={34}
        vung={{x: 70, y: 190, w: 1780, h: 380}}
        muc={[
          {bieuTuong: 'dauHoi', tieuDe: 'Mỡ máu là gì?', t: W('c0-2', 'mỡ')},
          {bieuTuong: 'giot', tieuDe: 'LDL, HDL, triglyceride?', t: W('c0-2', 'ldl')},
          {bieuTuong: 'tim', tieuDe: 'Liên quan tim, đột quỵ?', t: W('c0-2', 'vì')},
          {bieuTuong: 'ongNghiem', tieuDe: 'Ai nên xét nghiệm?', t: W('c0-2', 'ai')},
          {bieuTuong: 'thuoc', tieuDe: 'Thuốc dùng ra sao?', t: W('c0-2', 'thuốc')},
        ]}
      />
      <Hien t={t} tu={W('c0-2', 'video')} dy={6} style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center'}}>
        <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 36, color: 'rgba(255,255,255,0.9)', background: 'rgba(26,5,10,0.6)', padding: '6px 22px', borderRadius: 16}}>Dựa trên các nguồn y khoa uy tín</span>
      </Hien>
    </Phan>

    <Phan
      t={t}
      id="c0-3"
      src={IMG.cuaSo}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.45, at: {x: 0.45, y: 0.46}}}
      glow={{x: 0.5, y: 0.45, radius: 0.3, color: 'rgba(255,170,90,0.26)', from: S('c0-3') + 1}}
    >
      <TheChu t={t} tu={W('c0-3', 'mỡ')} x={90} y={170} w={1100} icon="khienBaoVe" text="Mỡ máu là yếu tố nguy cơ kiểm soát được" co={40} sang />
      <TheChu t={t} tu={W('c0-3', 'bằng')} x={90} y={350} w={1100} icon="tick" text="Bằng lối sống và, khi cần, bằng thuốc" co={40} />
    </Phan>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c1-1" src={IMG.lyTam} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.55, y: 0.45}}}>
      <Chuong t={t} id="c1-1" so={1} />
      <TheChu t={t} tu={W('c1-1', 'cholesterol')} x={90} y={170} w={800} icon="giot" text="Cholesterol" co={42} sang dac />
      <TheChu t={t} tu={W('c1-1', 'triglyceride')} x={90} y={330} w={800} icon="giot" text="Triglyceride" co={42} dac />
      <TheChu t={t} tu={W('c1-1', 'rối')} x={90} y={490} w={1100} icon="canhBao" text="Tăng bất thường: rối loạn lipid máu" co={38} dac />
    </Phan>

    <Phan t={t} id="c1-2" src={IMG.buaCom} dim={0.4} blur={3} from={{scale: 1.5, at: {x: 0.55, y: 0.45}}} to={{scale: 1.1, at: {x: 0.5, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        co={40}
        vung={{x: 150, y: 170, w: 1620, h: 320}}
        muc={[
          {bieuTuong: 'giot', tieuDe: 'Tạo hormone', t: W('c1-2', 'hormone')},
          {bieuTuong: 'ngoiSao', tieuDe: 'Tạo vitamin D', t: W('c1-2', 'vitamin')},
          {bieuTuong: 'bung', tieuDe: 'Chất giúp tiêu hoá', t: W('c1-2', 'các')},
        ]}
      />
      <TheChu t={t} tu={W('c1-2', 'cơ thể tự')} x={150} y={560} w={1620} icon="tick" text="Cơ thể tự làm ra đủ lượng cần thiết" co={40} sang dac />
      <TheChu t={t} tu={W('c1-2', 'thức')} x={150} y={720} w={1620} icon="bot" text="Thức ăn động vật đưa thêm cholesterol vào" co={40} dac />
    </Phan>

    <Phan t={t} id="c1-3" src={IMG.nuocNgot} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.5, at: {x: 0.45, y: 0.5}}}>
      <TheChu t={t} tu={W('c1-3', 'triglyceride')} x={90} y={170} w={1200} icon="giot" text="Triglyceride: chất béo cơ thể dùng làm năng lượng" co={38} dac />
      <TheChu t={t} tu={W('c1-3', 'khi')} x={90} y={340} w={1200} icon="canNang" text="Nạp nhiều năng lượng hơn mức đốt" co={40} sang dac />
      <TheChu t={t} tu={W('c1-3', 'phần')} x={90} y={510} w={1200} icon="canhBao" text="Phần dư dễ làm triglyceride tăng" co={40} dac />
    </Phan>

    <Phan
      t={t}
      id="c1-4"
      src={IMG.lipo}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.5, at: {x: 0.5, y: 0.45}}}
      callouts={[{text: 'Lipoprotein: hạt chất béo + đạm', at: {x: 0.5, y: 0.45}, box: {x: 0.76, y: 0.28}, t: W('c1-4', 'lipoprotein')}]}
    >
      <TheChu t={t} tu={W('c1-4', 'ldl')} x={90} y={170} w={600} icon="giot" text="LDL" co={46} sang dac />
      <TheChu t={t} tu={W('c1-4', 'hdl')} x={90} y={330} w={600} icon="giot" text="HDL" co={46} dac />
    </Phan>
  </>
);
