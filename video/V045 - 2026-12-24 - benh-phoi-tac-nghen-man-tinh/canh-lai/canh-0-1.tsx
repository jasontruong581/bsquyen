/* V045, chương 0 (Mở đầu) và chương 1 (COPD là gì, chuyện gì trong phổi). Ảnh: 01 ông cụ leo cầu thang, 02 cây phế quản, 03 túi khí khoẻ,
   04 khí phế thũng, 05 mặt cắt phế quản viêm, 06 phổi bị căng. Toạ độ at/glow là phân số ảnh gốc, box là phân số khung. */
import {Img, staticFile} from 'remotion';
import {Hien, LuoiThe, MAU, Nguon, The, Vien} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {anh, CE, S, W} from './moc';
import {Chuong, Phan} from './chung';

const HONG = 'rgba(255,90,100,0.6)';

/** Thẻ tên bệnh ở c0-3 (nửa trái khung, nơi ảnh phổi để trống) */
const TheTenBenh = ({t}: {t: number}) => (
  <Hien t={t} tu={W('c0-3', 'Tên')} den={CE('c0-3')} style={{position: 'absolute', left: 70, top: 250, width: 560}}>
    <The sang style={{padding: '34px 40px'}}>
      <Chu style={{fontWeight: 800, fontSize: 44, color: 'rgba(255,255,255,0.85)', lineHeight: 1.2}}>Tên của bệnh</Chu>
      <Chu style={{fontWeight: 900, fontSize: 64, lineHeight: 1.12, marginTop: 10}}>Bệnh phổi tắc nghẽn mạn tính</Chu>
      <Chu style={{fontWeight: 900, fontSize: 110, lineHeight: 1.1, color: MAU.ham, marginTop: 12, letterSpacing: 4}}>COPD</Chu>
    </The>
  </Hien>
);

export const Canh01 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c0-1" src="01-leo-cau-thang.png" moDau from={{scale: 1.12, at: {x: 0.6, y: 0.46}}} to={{scale: 1.3, at: {x: 0.62, y: 0.42}}}>
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Leo một tầng cầu thang đã phải dừng lại thở?" />
    </Phan>
    <Phan t={t} id="c0-2" src="01-leo-cau-thang.png" from={{scale: 1.7, at: {x: 0.6, y: 0.3}}} to={{scale: 1.95, at: {x: 0.6, y: 0.4}}} glow={{x: 0.6, y: 0.52, radius: 0.16, color: HONG, from: S('c0-2') + 3.5, pulse: true}} />
    <Phan t={t} id="c0-3" src="02-cay-phe-quan.png" from={{scale: 1.0, at: {x: 0.6, y: 0.45}}} to={{scale: 1.18, at: {x: 0.6, y: 0.42}}}>
      <TheTenBenh t={t} />
    </Phan>
    <Phan t={t} id="c0-4" src="15-phoi-trong-long-nguc.png" from={{scale: 1.15, at: {x: 0.6, y: 0.42}}} to={{scale: 1.3, at: {x: 0.64, y: 0.4}}} dim={0.3} blur={0}>
      <LuoiThe
        t={t}
        cot={3}
        muc={[
          {bieuTuong: 'phoi', tieuDe: 'COPD là gì', phu: 'chuyện gì trong phổi', t: W('c0-4', 'COPD')},
          {bieuTuong: 'dauHoi', tieuDe: 'Vì sao có bệnh', t: W('c0-4', 'vì')},
          {bieuTuong: 'hoDai', tieuDe: 'Dấu hiệu nên để ý', t: W('c0-4', 'những')},
          {bieuTuong: 'doHoHap', tieuDe: 'Chẩn đoán', t: W('c0-4', 'chẩn')},
          {bieuTuong: 'ongHit', tieuDe: 'Điều trị', phu: 'và phòng ngừa', t: W('c0-4', 'điều')},
          {bieuTuong: 'xeCapCuu', tieuDe: 'Khi nào cấp cứu', t: W('c0-4', 'khi')},
        ]}
      />
    </Phan>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c1-1"
      src="02-cay-phe-quan.png"
      from={{scale: 1.05, at: {x: 0.6, y: 0.4}}}
      to={{scale: 1.4, at: {x: 0.64, y: 0.4}}}
      glow={{x: 0.8, y: 0.55, radius: 0.12, color: 'rgba(255,200,120,0.7)', from: W('c1-1', 'túi'), pulse: true}}
      flows={[{from: {x: 0.615, y: 0.06}, to: {x: 0.58, y: 0.3}, t: W('c1-1', 'khí'), cong: 0.05}]}
      callouts={[
        {text: 'Khí quản', at: {x: 0.615, y: 0.1}, box: {x: 0.2, y: 0.28}, t: W('c1-1', 'quản') - 0.3},
        {text: 'Cây phế quản', at: {x: 0.56, y: 0.3}, box: {x: 0.2, y: 0.5}, t: W('c1-1', 'phế') },
        {text: 'Túi khí li ti', at: {x: 0.8, y: 0.55}, box: {x: 0.84, y: 0.78}, t: W('c1-1', 'túi')},
      ]}
    >
      <Chuong t={t} id="c1-1" so={1} />
    </Phan>

    <Phan
      t={t}
      id="c1-2"
      src="03-tui-khi-khoe.png"
      from={{scale: 1.0, at: {x: 0.62, y: 0.45}}}
      to={{scale: 1.3, at: {x: 0.62, y: 0.42}}}
      glow={{x: 0.6, y: 0.45, radius: 0.2, color: 'rgba(255,120,130,0.5)', from: S('c1-2'), pulse: true}}
      callouts={[{text: 'Túi khí (phế nang)', at: {x: 0.6, y: 0.45}, box: {x: 0.2, y: 0.2}, t: W('c1-2', 'Túi') + 0.1}]}
    >
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        cao={190}
        co={38}
        vung={{x: 70, y: 330, w: 560, h: 420}}
        muc={[
          {bieuTuong: 'hitTho', tieuDe: 'Hít vào', phu: 'túi khí căng ra', t: W('c1-2', 'Hít')},
          {bieuTuong: 'khoKhe', tieuDe: 'Thở ra', phu: 'xẹp lại, đẩy khí ra ngoài', t: W('c1-2', 'thở')},
        ]}
      />
    </Phan>

    {/* c1-3: hai dạng chính, ảnh 02 làm nền tối */}
    <Phan t={t} id="c1-3" src="02-cay-phe-quan.png" from={{scale: 1.3, at: {x: 0.7, y: 0.4}}} to={{scale: 1.3, at: {x: 0.5, y: 0.4}}} dim={0.45} blur={0}>
      <Hien t={t} tu={S('c1-3')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 180, display: 'flex', justifyContent: 'center'}}>
        <The style={{padding: '22px 56px', textAlign: 'center'}}>
          <Chu style={{fontWeight: 900, fontSize: 56, color: MAU.ham}}>COPD</Chu>
          <Chu style={{fontWeight: 700, fontSize: 40, marginTop: 4}}>tổn thương đường thở hoặc các phần khác của phổi</Chu>
        </The>
      </Hien>
      <LuoiThe
        t={t}
        cot={2}
        cao={400}
        vung={{x: 180, y: 410, w: 1560, h: 400}}
        muc={[
          {bieuTuong: 'phoi', tieuDe: 'Khí phế thũng', phu: 'túi khí bị tổn thương', t: W('c1-3', 'khí')},
          {bieuTuong: 'hoDai', tieuDe: 'Viêm phế quản mạn tính', phu: 'đường thở viêm, nhiều đờm', t: W('c1-3', 'viêm')},
        ]}
      />
      <Hien t={t} tu={W('c1-3', 'cả')} dy={0} style={{position: 'absolute', left: 940, top: 570, width: 40}}>
        <Chu style={{fontFamily: FONT, fontWeight: 900, fontSize: 84, color: MAU.ham, lineHeight: 1, marginLeft: -4}}>+</Chu>
      </Hien>
      <Nguon t={t} tu={S('c1-3') + 1} text="Viện Tim, Phổi và Máu Hoa Kỳ (NHLBI)" />
    </Phan>

    <Phan
      t={t}
      id="c1-4"
      src="04-khi-phe-thung.png"
      from={{scale: 1.05, at: {x: 0.62, y: 0.45}}}
      to={{scale: 1.35, at: {x: 0.6, y: 0.45}}}
      callouts={[
        {text: 'Thành túi khí bị phá', at: {x: 0.5, y: 0.33}, box: {x: 0.84, y: 0.22}, t: W('c1-4', 'thành')},
        {text: 'Các túi gộp thành khoang lớn', at: {x: 0.5, y: 0.62}, box: {x: 0.82, y: 0.62}, t: W('c1-4', 'Túi')},
      ]}
    >
      <Hien t={t} tu={S('c1-4')} dy={0} style={{position: 'absolute', left: 70, top: 160}}>
        <div style={{width: 400, height: 266, borderRadius: 20, overflow: 'hidden', border: '4px solid #fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
          <Img src={staticFile(anh('03-tui-khi-khoe.png'))} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '62% 45%'}} />
        </div>
        <Chu style={{marginTop: 10, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff', textAlign: 'center', textShadow: '0 2px 8px #000'}}>Khoẻ mạnh</Chu>
      </Hien>
      <Hien t={t} tu={S('c1-4')} dy={0} style={{position: 'absolute', left: 70, top: 500}}>
        <Vien text="KHÍ PHẾ THŨNG" style={{fontSize: 34, padding: '8px 28px'}} />
      </Hien>
    </Phan>

    <Phan
      t={t}
      id="c1-5"
      src="05-viem-phe-quan-man.png"
      from={{scale: 1.05, at: {x: 0.62, y: 0.42}}}
      to={{scale: 1.4, at: {x: 0.62, y: 0.4}}}
      glow={{x: 0.6, y: 0.4, radius: 0.3, color: 'rgba(255,60,50,0.45)', from: S('c1-5'), pulse: true}}
      callouts={[
        {text: 'Thành sưng, viêm', at: {x: 0.46, y: 0.22}, box: {x: 0.2, y: 0.28}, t: W('c1-5', 'sưng')},
        {text: 'Đờm đặc', at: {x: 0.64, y: 0.5}, box: {x: 0.85, y: 0.78}, t: W('c1-5', 'đờm')},
        {text: 'Lòng ống hẹp lại', at: {x: 0.62, y: 0.36}, box: {x: 0.85, y: 0.25}, t: W('c1-5', 'lòng')},
      ]}
    >
      <Hien t={t} tu={S('c1-5')} dy={0} style={{position: 'absolute', left: 70, top: 160}}>
        <Vien text="VIÊM PHẾ QUẢN MẠN TÍNH" style={{fontSize: 34, padding: '8px 28px'}} />
      </Hien>
    </Phan>

    <Phan t={t} id="c1-6" src="06-phoi-bi-cang.png" from={{scale: 1.5, at: {x: 0.65, y: 0.25}}} to={{scale: 1.5, at: {x: 0.65, y: 0.6}}} glow={{x: 0.65, y: 0.45, radius: 0.3, color: 'rgba(255,150,160,0.35)', from: S('c1-6'), pulse: true}}>
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        cao={190}
        co={38}
        vung={{x: 70, y: 300, w: 560, h: 420}}
        muc={[
          {bieuTuong: 'khoKhe', tieuDe: 'Khí ra khó hơn', t: W('c1-6', 'không')},
          {bieuTuong: 'phoi', tieuDe: 'Thở dốc', phu: 'phổi làm việc vất vả hơn', t: W('c1-6', 'thấy')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c1-7" src="06-phoi-bi-cang.png" from={{scale: 1.3, at: {x: 0.65, y: 0.45}}} to={{scale: 1.0, at: {x: 0.6, y: 0.45}}}>
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        cao={170}
        co={34}
        vung={{x: 70, y: 260, w: 600, h: 400}}
        muc={[
          {bieuTuong: 'lich', tieuDe: 'Nặng dần theo thời gian', phu: 'CDC', t: W('c1-7', 'COPD', 0)},
          {bieuTuong: 'bacSi', tieuDe: 'Chưa chữa khỏi hẳn', phu: 'nhưng điều trị giúp dễ chịu hơn (NHS)', t: W('c1-7', 'hiện')},
        ]}
      />
    </Phan>
  </>
);
