/* V045, chương 2 (Vì sao có COPD) và chương 3 (Những dấu hiệu nên để ý). Ảnh: 07 khói đường thở, 08 bếp củi, 10 nghe phổi, 01 ông cụ.
   c2-6 là cảnh NGHIÊM (tử vong): không SFX vui, nhạc hạ (am-thanh.tsx). */
import {DanhSachTick, Hien, HangNguoi, LuoiThe, MAU, Nguon, The, TheSo} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {S, W} from './moc';
import {Chuong, Phan} from './chung';

/** Thanh nửa: chạy từ 0 đến 50 % theo lời "một nửa" */
const ThanhNua = ({t}: {t: number}) => {
  const tu = W('c2-3', 'Trên');
  const p = P(t, tu + 0.3, W('c2-3', 'nửa') - tu - 0.3 + 0.3) * 0.5;
  return (
    <Hien t={t} tu={tu} style={{position: 'absolute', left: 260, right: 260, top: 640}}>
      <The style={{padding: '30px 50px'}}>
        <Chu style={{fontWeight: 800, fontSize: 44, marginBottom: 20}}>Toàn cầu: thuốc lá liên quan khoảng một nửa số ca</Chu>
        <div style={{position: 'relative', height: 64, borderRadius: 32, background: 'rgba(255,255,255,0.14)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${p * 100}%`, background: `linear-gradient(90deg, ${MAU.ham}, ${MAU.do})`}} />
          <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 4, background: '#fff'}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontWeight: 700, fontSize: 30, marginTop: 8, color: 'rgba(255,255,255,0.8)'}}>
          <span>0</span>
          <span style={{marginLeft: 280}}>50 %</span>
          <span>100 %</span>
        </div>
      </The>
    </Hien>
  );
};

export const Canh2 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c2-1"
      src="07-khoi-thuoc-duong-tho.png"
      from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.3, at: {x: 0.5, y: 0.38}}}
      callouts={[
        {text: 'Lông chuyển', at: {x: 0.4, y: 0.5}, box: {x: 0.2, y: 0.72}, t: W('c2-1', 'thường') },
        {text: 'Hạt khói', at: {x: 0.66, y: 0.33}, box: {x: 0.8, y: 0.15}, t: W('c2-1', 'thuốc')},
      ]}
    >
      <Chuong t={t} id="c2-1" so={2} />
      <HangNguoi t={t} tu={W('c2-1', 'ba') - 0.1} n={4} cx={1480} y={640} co={110} khoang={36} trangThai={(i) => (i < 3 ? 'khoi' : 'thuong')} />
      <Hien t={t} tu={W('c2-1', 'ba') - 0.1} dy={0} style={{position: 'absolute', left: 1180, width: 600, top: 790, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 36, textShadow: '0 2px 10px #000'}}>
        3 trong 4 người mắc COPD đang hút hoặc từng hút
      </Hien>
      <Nguon t={t} tu={W('c2-1', 'ba')} text="NHLBI (NIH)" />
    </Phan>

    <Phan t={t} id="c2-2" src="14-niem-mac-ton-thuong.png" from={{scale: 1.3, at: {x: 0.35, y: 0.4}}} to={{scale: 1.3, at: {x: 0.7, y: 0.4}}} glow={{x: 0.35, y: 0.3, radius: 0.22, color: 'rgba(255,170,80,0.35)', from: S('c2-2') + 1.5, pulse: true}} />

    <Phan t={t} id="c2-3" src="14-niem-mac-ton-thuong.png" from={{scale: 1.4, at: {x: 0.7, y: 0.35}}} to={{scale: 1.4, at: {x: 0.4, y: 0.4}}} dim={0.5} blur={0}>
      <HangNguoi t={t} tu={S('c2-3')} n={4} y={190} co={170} khoang={80} trangThai={(i, tt) => (i === 3 && tt >= W('c2-3', 'phần') ? 'sang' : 'thuong')} />
      <Hien t={t} tu={W('c2-3', 'Khoảng')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 46, textShadow: '0 2px 10px #000'}}>
        Khoảng một phần tư người bệnh <span style={{color: MAU.ham}}>chưa từng hút thuốc</span>
      </Hien>
      <ThanhNua t={t} />
      <Nguon t={t} tu={S('c2-3') + 1} text="NHLBI (NIH)" />
    </Phan>

    <Phan
      t={t}
      id="c2-4"
      src="08-khoi-bep-bui.png"
      from={{scale: 1.3, at: {x: 0.7, y: 0.45}}}
      to={{scale: 1.3, at: {x: 0.35, y: 0.4}}}
      callouts={[{text: 'Khói bếp củi, than', at: {x: 0.5, y: 0.2}, box: {x: 0.76, y: 0.62}, t: W('c2-4', 'khói', 1)}]}
    >
      <DanhSachTick
        t={t}
        x={70}
        y={170}
        w={760}
        co={36}
        tieuDe="Các nguyên nhân khác"
        dong={[
          {text: 'Hít khói thuốc của người khác', t: W('c2-4', 'hít')},
          {text: 'Ô nhiễm không khí', t: W('c2-4', 'ô')},
          {text: 'Khói bếp củi, bếp than trong nhà thiếu thông gió', t: W('c2-4', 'khói', 1)},
          {text: 'Bụi, hoá chất ở nơi làm việc', t: W('c2-4', 'bụi')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c2-5" src="07-khoi-thuoc-duong-tho.png" from={{scale: 1.35, at: {x: 0.35, y: 0.4}}} to={{scale: 1.35, at: {x: 0.65, y: 0.4}}} dim={0.47} blur={0}>
      <LuoiThe
        t={t}
        cot={3}
        cao={430}
        vung={{x: 140, y: 230, w: 1640, h: 430}}
        muc={[
          {bieuTuong: 'diTruyen', tieuDe: 'Di truyền (hiếm)', phu: 'thiếu một loại protein bảo vệ phổi', t: W('c2-5', 'di')},
          {bieuTuong: 'hatPhan', tieuDe: 'Hen suyễn từ nhỏ', phu: 'làm tăng nguy cơ', t: W('c2-5', 'Hen')},
          {bieuTuong: 'lich', tieuDe: 'Triệu chứng từ tuổi 40', phu: 'phần lớn người bệnh', t: W('c2-5', 'tuổi')},
        ]}
      />
    </Phan>

    {/* c2-6 NGHIÊM: thẻ lớn, đứng yên, không SFX vui */}
    <Phan t={t} id="c2-6" src="15-phoi-trong-long-nguc.png" from={{scale: 1.3, at: {x: 0.6, y: 0.4}}} to={{scale: 1.34, at: {x: 0.6, y: 0.4}}} dim={0.4} blur={0}>
      <Hien t={t} tu={S('c2-6')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', justifyContent: 'center'}}>
        <The style={{padding: '24px 60px', textAlign: 'center'}}>
          <Chu style={{fontWeight: 800, fontSize: 50}}>COPD: nguyên nhân tử vong đứng thứ ba trên thế giới</Chu>
        </The>
      </Hien>
      <TheSo t={t} tu={W('c2-6', '3,4') - 0.3} top={400} so="3,4" donVi="triệu ca" moTa="tử vong do COPD trên thế giới năm 2023" />
      <Nguon t={t} tu={S('c2-6') + 1} text="Tổ chức Y tế Thế giới (WHO)" />
    </Phan>

    <Phan t={t} id="c2-7" src="10-nghe-phoi.png" from={{scale: 1.2, at: {x: 0.55, y: 0.45}}} to={{scale: 1.3, at: {x: 0.6, y: 0.42}}} dim={0.35} blur={0}>
      <Hien t={t} tu={S('c2-7')} den={W('c2-7', '4,2%') - 0.2} dy={0} style={{position: 'absolute', left: 80, top: 210, width: 820}}>
        <The style={{padding: '28px 40px'}}>
          <Chu style={{fontWeight: 900, fontSize: 56, color: MAU.ham}}>Việt Nam</Chu>
          <Chu style={{fontWeight: 700, fontSize: 42, lineHeight: 1.3, marginTop: 8}}>Một nghiên cứu trong nước, công bố năm 2011</Chu>
        </The>
      </Hien>
      <TheSo t={t} tu={W('c2-7', '4,2%') - 0.3} top={190} so="4,2%" moTa="người từ 40 tuổi trở lên mắc COPD" phu="Việt Nam, số liệu 2006–2007, công bố 2011" />
      <Hien t={t} tu={W('c2-7', 'cũ') - 0.3} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center'}}>
        <Chu style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, background: MAU.ham, color: '#2a0810', borderRadius: 999, padding: '10px 36px'}}>Số liệu đã cũ, chỉ để hình dung COPD không hề hiếm</Chu>
      </Hien>
      <Nguon t={t} tu={W('c2-7', '4,2%')} text="Báo Pháp Luật dẫn nghiên cứu trong nước" />
    </Phan>

    <Phan t={t} id="c2-8" src="15-phoi-trong-long-nguc.png" from={{scale: 1.3, at: {x: 0.4, y: 0.4}}} to={{scale: 1.3, at: {x: 0.7, y: 0.4}}} dim={0.4} blur={0}>
      <HangNguoi
        t={t}
        tu={S('c2-8')}
        n={10}
        y={260}
        co={140}
        khoang={34}
        trangThai={(i, tt) => {
          const bi = [2, 4, 6, 9].indexOf(i);
          return bi >= 0 && tt >= W('c2-8', 'sót') + bi * 0.5 ? 'hoi' : 'thuong';
        }}
      />
      <Hien t={t} tu={W('c2-8', 'nghĩa')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
        <The style={{padding: '24px 60px', textAlign: 'center'}}>
          <Chu style={{fontWeight: 800, fontSize: 52}}>COPD bị bỏ sót ở mức cao trên khắp thế giới</Chu>
          <Chu style={{fontWeight: 600, fontSize: 38, marginTop: 8, color: 'rgba(255,255,255,0.85)'}}>nhiều người mắc bệnh mà chưa biết, nên cần nhận ra dấu hiệu sớm</Chu>
        </The>
      </Hien>
    </Phan>
  </>
);

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c3-1"
      src="01-leo-cau-thang.png"
      from={{scale: 1.15, at: {x: 0.62, y: 0.5}}}
      to={{scale: 1.3, at: {x: 0.64, y: 0.42}}}
      callouts={[{text: 'Do tuổi già?', at: {x: 0.6, y: 0.2}, box: {x: 0.3, y: 0.3}, t: W('c3-1', 'tưởng'), end: W('c3-1', 'thiếu')}]}
    >
      <Chuong t={t} id="c3-1" so={3} />
    </Phan>

    {/* c3-2 … c3-4: lưới bốn dấu hiệu giữ nguyên qua ba cảnh */}
    <Phan t={t} id="c3-2" denId="c3-4" src="05-viem-phe-quan-man.png" from={{scale: 1.4, at: {x: 0.4, y: 0.4}}} to={{scale: 1.4, at: {x: 0.75, y: 0.4}}} dim={0.47} blur={0}>
        <LuoiThe
          t={t}
          cot={2}
          cao={330}
          vung={{x: 190, y: 190, w: 1540, h: 700}}
          muc={[
            {bieuTuong: 'nguoiLeoDoc', tieuDe: 'Khó thở khi gắng sức', phu: 'Dấu hiệu 1 · đi bộ lên dốc, leo cầu thang', t: S('c3-2')},
            {bieuTuong: 'hoDai', tieuDe: 'Ho dai dẳng, có đờm', phu: 'Dấu hiệu 2 · thường là triệu chứng đầu tiên', t: W('c3-3', 'ho')},
            {bieuTuong: 'khoKhe', tieuDe: 'Khò khè, tức ngực, mệt', phu: 'Dấu hiệu 3', t: W('c3-4', 'thở')},
            {bieuTuong: 'nhiemTrung', tieuDe: 'Hay nhiễm trùng ngực', phu: 'Dấu hiệu 4', t: W('c3-4', 'hay')},
          ]}
        />
    </Phan>

    <Phan t={t} id="c3-5" src="10-nghe-phoi.png" from={{scale: 1.3, at: {x: 0.7, y: 0.4}}} to={{scale: 1.3, at: {x: 0.6, y: 0.4}}} dim={0.55}>
      <DanhSachTick
        t={t}
        x={90}
        y={190}
        w={1060}
        co={44}
        tieuDe="Đi khám bác sĩ nếu"
        dong={[
          {text: 'Ho từ 3 tuần trở lên', t: W('c3-5', 'ho'), bieuTuong: 'lich'},
          {text: 'Khó thở khi làm việc nhẹ mà trước đây không mệt', t: W('c3-5', 'khó'), bieuTuong: 'nguoiLeoDoc'},
          {text: 'Hay bị nhiễm trùng phổi', t: W('c3-5', 'hay'), bieuTuong: 'nhiemTrung'},
        ]}
      />
      <Nguon t={t} tu={S('c3-5') + 1} text="Cơ quan Y tế Anh (NHS)" />
    </Phan>

    <Phan
      t={t}
      id="c3-6"
      src="10-nghe-phoi.png"
      from={{scale: 1.1, at: {x: 0.55, y: 0.45}}}
      to={{scale: 1.55, at: {x: 0.6, y: 0.4}}}
      callouts={[{text: 'Chỉ bác sĩ mới chẩn đoán được', at: {x: 0.64, y: 0.3}, box: {x: 0.3, y: 0.72}, t: W('c3-6', 'Chỉ') - 0.2}]}
    />
  </>
);
