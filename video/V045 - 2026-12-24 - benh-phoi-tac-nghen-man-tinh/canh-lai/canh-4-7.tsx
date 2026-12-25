/* V045, chương 4 (Chẩn đoán), 5 (Điều trị và sống chung), 6 (Khi nào đi khám, khi nào cấp cứu), 7 (Lời kết).
   Ảnh: 09 máy đo, 10 nghe phổi, 11 thuốc hít, 12 móng tay xanh, 13 đi dạo, 05 viêm phế quản, 01 ông cụ. c6-4 và c6-5 là cảnh NGHIÊM (cấp cứu). */
import {BieuTuong, GachCheo} from '../../src/common/bieu-tuong';
import {DanhSachTick, Hien, LuoiThe, MAU, Nguon, The} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {C, CE, S, W} from './moc';
import {Chuong, Phan} from './chung';

/* ---------- đồ thị minh hoạ "khí thổi ra theo thời gian" (c4-2 và c4-3, một đồ thị chạy xuyên hai cảnh) ---------- */
const DoThi = ({t}: {t: number}) => {
  const tu = C('c4-2');
  const den = CE('c4-3');
  if (t < tu || t >= den) return null;
  const sang = P(t, C('c4-3'), 0.8); // c4-3: đồ thị dời sang trái nhường chỗ cho thẻ tỉ số
  const x0 = 330 - sang * 230;
  const W_ = 1000;
  const H_ = 480;
  const y0 = 170;
  const dau = Math.min(1, 1 / 4); // giây đầu tiên = 1/4 trục 4 giây
  const duong = (tau: number) => Array.from({length: 61}, (_, i) => `${x0 + (i / 60) * W_},${y0 + H_ - Math.exp(-((i / 60) * 4) / tau) * (H_ - 30)}`).join(' ');
  const veBinhThuong = P(t, W('c4-2', 'Theo') + 0.3, 2.2);
  const veHep = P(t, W('c4-2', 'Theo') + 2.5, 2.2);
  const tauHep = 2.4 - 0.6 * P(t, W('c4-2', 'hít'), 1.2); // sau khi hít thuốc mở đường thở, đường cong thứ hai nhích xuống nhanh hơn
  const dai = 1500;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={x0 - 90} y={y0 - 50} width={W_ + 170} height={H_ + 170} rx={30} fill="rgba(26,5,10,0.82)" stroke="rgba(255,255,255,0.18)" strokeWidth={3} />
        <path d={`M ${x0} ${y0} V ${y0 + H_} H ${x0 + W_}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
        <text x={x0 - 10} y={y0 - 14} fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff" textAnchor="start">Khí thổi ra</text>
        <text x={x0 + W_} y={y0 + H_ + 60} fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff" textAnchor="end">Thời gian</text>
        <polyline points={duong(0.9)} fill="none" stroke={MAU.xanh} strokeWidth={9} strokeLinecap="round" strokeDasharray={dai} strokeDashoffset={dai * (1 - veBinhThuong)} />
        <polyline points={duong(tauHep)} fill="none" stroke={MAU.ham} strokeWidth={9} strokeLinecap="round" strokeDasharray={dai} strokeDashoffset={dai * (1 - veHep)} />
        {t >= W('c4-3', 'giây') && (
          <g opacity={P(t, W('c4-3', 'giây'), 0.5)}>
            <line x1={x0 + W_ * dau} y1={y0} x2={x0 + W_ * dau} y2={y0 + H_} stroke="#fff" strokeWidth={4} strokeDasharray="14 12" />
            <text x={x0 + W_ * dau + 14} y={y0 + 40} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">Giây đầu tiên</text>
          </g>
        )}
        {veBinhThuong > 0.5 && (
          <text x={x0 + W_ * 0.06} y={y0 + H_ * 0.92} fontFamily={FONT} fontWeight={800} fontSize={36} fill={MAU.xanh}>Bình thường</text>
        )}
        {veHep > 0.5 && (
          <text x={x0 + W_ * 0.55} y={y0 + H_ * 0.32} fontFamily={FONT} fontWeight={800} fontSize={36} fill={MAU.ham}>Đường thở hẹp</text>
        )}
        <text x={x0 - 90 + (W_ + 170) / 2} y={y0 + H_ + 110} fontFamily={FONT} fontWeight={600} fontSize={30} fill="rgba(255,255,255,0.78)" textAnchor="middle">Sơ đồ minh hoạ, không phải số đo thật</text>
      </svg>
    </>
  );
};

const TheTiSo = ({t}: {t: number}) => (
  <Hien t={t} tu={W('c4-3', 'tỉ')} dy={20} style={{position: 'absolute', left: 1260, width: 560, top: 190}}>
    <The sang style={{padding: '34px 36px', textAlign: 'center'}}>
      <Chu style={{fontWeight: 800, fontSize: 38, color: MAU.ham}}>Tỉ số</Chu>
      <Chu style={{fontWeight: 800, fontSize: 40, lineHeight: 1.3, marginTop: 10}}>khí thổi ra trong giây đầu</Chu>
      <div style={{width: '70%', height: 5, background: '#fff', margin: '10px auto'}} />
      <Chu style={{fontWeight: 800, fontSize: 40, lineHeight: 1.3}}>tổng lượng khí thổi ra</Chu>
      <Hien t={t} tu={W('c4-3', 'thấp')} dy={0}>
        <div style={{fontWeight: 900, fontSize: 130, lineHeight: 1, color: MAU.ham, marginTop: 22}}>{'< 0,7'}</div>
        <Chu style={{fontWeight: 600, fontSize: 30, marginTop: 8}}>sau khi dùng thuốc mở đường thở</Chu>
      </Hien>
    </The>
  </Hien>
);

export const Canh4 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c4-1"
      src="09-do-chuc-nang-ho-hap.png"
      from={{scale: 1.05, at: {x: 0.6, y: 0.4}}}
      to={{scale: 1.45, at: {x: 0.55, y: 0.3}}}
      callouts={[{text: 'Ống thổi nối với máy đo', at: {x: 0.5, y: 0.29}, box: {x: 0.22, y: 0.55}, t: W('c4-1', 'ống')}]}
    >
      <Chuong t={t} id="c4-1" so={4} />
    </Phan>

    <Phan t={t} id="c4-2" denId="c4-3" src="15-phoi-trong-long-nguc.png" from={{scale: 1.25, at: {x: 0.5, y: 0.4}}} to={{scale: 1.4, at: {x: 0.6, y: 0.4}}} dim={0.5} blur={0}>
      <DoThi t={t} />
      <TheTiSo t={t} />
      <Nguon t={t} tu={W('c4-3', 'GOLD')} text="Hướng dẫn quốc tế GOLD" />
    </Phan>

    <Phan t={t} id="c4-4" src="10-nghe-phoi.png" from={{scale: 1.3, at: {x: 0.4, y: 0.4}}} to={{scale: 1.3, at: {x: 0.7, y: 0.4}}} dim={0.45} blur={0}>
      <LuoiThe
        t={t}
        cot={3}
        cao={400}
        vung={{x: 140, y: 200, w: 1640, h: 400}}
        muc={[
          {bieuTuong: 'xQuang', tieuDe: 'X-quang ngực', t: W('c4-4', 'X-quang')},
          {bieuTuong: 'latCat', tieuDe: 'Chụp cắt lớp', t: W('c4-4', 'chụp')},
          {bieuTuong: 'bangHoi', tieuDe: 'Hỏi bệnh', phu: 'hút thuốc, nghề nghiệp, gia đình', t: W('c4-4', 'Bác')},
        ]}
      />
      <Hien t={t} tu={W('c4-4', 'nhưng') - 0.3} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 660, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 42, background: 'rgba(26,5,10,0.8)', border: `3px solid ${MAU.ham}`, borderRadius: 999, padding: '10px 44px'}}>X-quang, chụp cắt lớp: tìm bệnh khác, không chẩn đoán COPD</div>
      </Hien>
    </Phan>

    <Phan t={t} id="c4-5" src="09-do-chuc-nang-ho-hap.png" from={{scale: 1.3, at: {x: 0.7, y: 0.4}}} to={{scale: 1.3, at: {x: 0.55, y: 0.4}}} dim={0.62}>
      <DanhSachTick
        t={t}
        x={90}
        y={170}
        w={1160}
        co={42}
        tieuDe="Hỏi bác sĩ về đo chức năng hô hấp nếu"
        dong={[
          {text: 'Bạn từ 40 tuổi trở lên', t: W('c4-5', 'từ'), bieuTuong: 'lich'},
          {text: 'Từng hút thuốc hoặc hít khói bụi nhiều năm', t: W('c4-5', 'đã'), bieuTuong: 'thuocLa'},
          {text: 'Hay ho hoặc khó thở', t: W('c4-5', 'hay'), bieuTuong: 'hoDai'},
        ]}
      />
    </Phan>
  </>
);

/* ---------- chương 5 ---------- */
export const Canh5 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c5-1" src="13-di-bo-phuc-hoi.png" from={{scale: 1.0, at: {x: 0.6, y: 0.45}}} to={{scale: 1.35, at: {x: 0.76, y: 0.4}}}>
      <Chuong t={t} id="c5-1" so={5} />
    </Phan>

    {/* ảnh bàn tay nắm tay: hai bàn tay ở nửa trên, thẻ dồn xuống vùng tối phía dưới */}
    <Phan t={t} id="c5-2" src="16-ban-tay-nang-do.png" from={{scale: 1.1, at: {x: 0.55, y: 0.35}}} to={{scale: 1.25, at: {x: 0.6, y: 0.33}}} dim={0.15}>
      <Hien t={t} tu={S('c5-2')} dy={0} style={{position: 'absolute', left: 120, top: 560, width: 300, height: 300}}>
        <div style={{position: 'relative', width: 300, height: 300}}>
          <BieuTuong ten="thuocLa" size={300} color="#fff" width={3} />
          <GachCheo size={300} />
        </div>
      </Hien>
      <Hien t={t} tu={W('c5-2', 'Việc')} style={{position: 'absolute', left: 480, top: 540, width: 1340}}>
        <The sang style={{padding: '38px 48px'}}>
          <Chu style={{fontWeight: 900, fontSize: 58, lineHeight: 1.25}}>Bỏ thuốc: việc chính để cải thiện COPD</Chu>
          <Chu style={{fontWeight: 600, fontSize: 34, marginTop: 10, color: 'rgba(255,255,255,0.8)'}}>Cơ quan Y tế Anh (NHS)</Chu>
        </The>
      </Hien>
      <Hien t={t} tu={W('c5-2', 'Bác')} style={{position: 'absolute', left: 480, top: 770, width: 1340}}>
        <The style={{padding: '28px 48px', display: 'flex', alignItems: 'center', gap: 28}}>
          <BieuTuong ten="bacSi" size={84} color={MAU.ham} />
          <Chu style={{fontWeight: 800, fontSize: 46, lineHeight: 1.25}}>Bác sĩ có thể hỗ trợ, bạn không cần làm một mình</Chu>
        </The>
      </Hien>
    </Phan>

    <Phan
      t={t}
      id="c5-3"
      src="11-thuoc-hit.png"
      from={{scale: 1.1, at: {x: 0.6, y: 0.4}}}
      to={{scale: 1.4, at: {x: 0.45, y: 0.42}}}
      callouts={[
        {text: 'Mở rộng đường thở', at: {x: 0.3, y: 0.42}, box: {x: 0.2, y: 0.7}, t: W('c5-3', 'mở')},
        {text: 'Nhờ bác sĩ chỉ cách dùng', at: {x: 0.66, y: 0.4}, box: {x: 0.8, y: 0.75}, t: W('c5-3', 'nhờ')},
      ]}
    />

    <Phan t={t} id="c5-4" src="13-di-bo-phuc-hoi.png" from={{scale: 1.3, at: {x: 0.7, y: 0.4}}} to={{scale: 1.3, at: {x: 0.5, y: 0.4}}} dim={0.45} blur={0}>
      <Hien t={t} tu={S('c5-4')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 900, fontSize: 54, textShadow: '0 3px 12px #000'}}>Phục hồi chức năng phổi: chương trình có người hướng dẫn</Hien>
      <LuoiThe
        t={t}
        cot={3}
        cao={330}
        vung={{x: 140, y: 280, w: 1640, h: 330}}
        muc={[
          {bieuTuong: 'taDa', tieuDe: 'Tập luyện', t: W('c5-4', 'tập')},
          {bieuTuong: 'sach', tieuDe: 'Học về bệnh', t: W('c5-4', 'học')},
          {bieuTuong: 'hitTho', tieuDe: 'Kỹ thuật thở', t: W('c5-4', 'kỹ')},
        ]}
      />
      <Hien t={t} tu={W('c5-4', 'Ở')} style={{position: 'absolute', left: 340, right: 340, top: 690}}>
        <The style={{padding: '24px 44px'}}>
          <Chu style={{fontWeight: 800, fontSize: 40, marginBottom: 16}}>Ở Anh: thường một khoá từ 6 đến 8 tuần (NHS)</Chu>
          <div style={{display: 'flex', gap: 8}}>
            {Array.from({length: 8}, (_, i) => {
              const sang = P(t, W('c5-4', 'Ở') + 0.4 + i * 0.25, 0.3);
              return <div key={i} style={{flex: 1, height: 36, borderRadius: 10, background: i < 6 ? MAU.ham : 'rgba(255,179,71,0.35)', opacity: 0.25 + 0.75 * sang}} />;
            })}
          </div>
        </The>
      </Hien>
    </Phan>

    <Phan t={t} id="c5-5" src="11-thuoc-hit.png" from={{scale: 1.3, at: {x: 0.35, y: 0.4}}} to={{scale: 1.3, at: {x: 0.6, y: 0.4}}} dim={0.49} blur={0}>
      <Hien t={t} tu={S('c5-5')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 900, fontSize: 52, textShadow: '0 3px 12px #000'}}>Nhiễm trùng hô hấp dễ làm bệnh bùng lên: tiêm vắc-xin đầy đủ</Hien>
      <LuoiThe
        t={t}
        cot={3}
        cao={330}
        vung={{x: 140, y: 290, w: 1640, h: 330}}
        muc={[
          {bieuTuong: 'ongTiem', tieuDe: 'Cúm', t: W('c5-5', 'cúm')},
          {bieuTuong: 'ongTiem', tieuDe: 'COVID', t: W('c5-5', 'COVID')},
          {bieuTuong: 'ongTiem', tieuDe: 'Phế cầu', t: W('c5-5', 'phế')},
        ]}
      />
      <Hien t={t} tu={W('c5-5', 'Hãy')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 44, background: 'rgba(26,5,10,0.8)', border: `3px solid ${MAU.ham}`, borderRadius: 999, padding: '10px 44px'}}>Hỏi bác sĩ về lịch tiêm phù hợp với bạn</div>
      </Hien>
      <Nguon t={t} tu={W('c5-5', 'Hướng')} text="Viện Tim, Phổi và Máu Hoa Kỳ (NHLBI)" />
    </Phan>

    <Phan t={t} id="c5-6" src="13-di-bo-phuc-hoi.png" from={{scale: 1.3, at: {x: 0.5, y: 0.4}}} to={{scale: 1.3, at: {x: 0.8, y: 0.4}}} dim={0.37} blur={0}>
      <LuoiThe
        t={t}
        cot={4}
        cao={450}
        vung={{x: 100, y: 230, w: 1720, h: 450}}
        muc={[
          {bieuTuong: 'khoi', tieuDe: 'Tránh khói, bụi', phu: 'khói thuốc, khói bếp', gachCheo: true, t: W('c5-6', 'tránh')},
          {bieuTuong: 'nha', tieuDe: 'Ở trong nhà', phu: 'khi không khí ô nhiễm', t: W('c5-6', 'Những')},
          {bieuTuong: 'nguoiLeoDoc', tieuDe: 'Vận động', phu: 'giúp cơ hô hấp khoẻ hơn', t: W('c5-6', 'vận')},
          {bieuTuong: 'rau', tieuDe: 'Rau quả, cá', phu: 'ngũ cốc nguyên hạt', t: W('c5-6', 'ăn')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c5-7" src="11-thuoc-hit.png" from={{scale: 1.3, at: {x: 0.6, y: 0.4}}} to={{scale: 1.3, at: {x: 0.4, y: 0.4}}} dim={0.49} blur={0}>
      <LuoiThe
        t={t}
        cot={3}
        cao={440}
        vung={{x: 140, y: 220, w: 1640, h: 440}}
        muc={[
          {bieuTuong: 'binhOxy', tieuDe: 'Một số người cần thở oxy', phu: 'Oxy dễ gây cháy', t: S('c5-7')},
          {bieuTuong: 'lua', tieuDe: 'Không hút thuốc', phu: 'không để lửa gần chỗ dùng oxy', gachCheo: true, t: W('c5-7', 'không')},
          {bieuTuong: 'bacSi', tieuDe: 'Phẫu thuật', phu: 'chỉ cân nhắc cho số ít người, khi thuốc men chưa đủ', t: W('c5-7', 'Phẫu')},
        ]}
      />
    </Phan>
  </>
);

/* ---------- chương 6 ---------- */
export const Canh6 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c6-1"
      src="05-viem-phe-quan-man.png"
      from={{scale: 1.3, at: {x: 0.35, y: 0.4}}}
      to={{scale: 1.3, at: {x: 0.6, y: 0.4}}}
      glow={{x: 0.6, y: 0.4, radius: 0.3, color: 'rgba(255,60,50,0.45)', from: S('c6-1'), pulse: true}}
      callouts={[{text: 'Đờm vàng, xanh', at: {x: 0.64, y: 0.5}, box: {x: 0.8, y: 0.8}, t: W('c6-1', 'chuyển')}]}
    >
      <Chuong t={t} id="c6-1" so={6} />
      <DanhSachTick
        t={t}
        x={70}
        y={170}
        w={780}
        co={36}
        tieuDe="Đợt bùng phát: triệu chứng đột ngột nặng hơn"
        dong={[
          {text: 'Thở khó hơn', t: W('c6-1', 'thở')},
          {text: 'Tức ngực', t: W('c6-1', 'tức')},
          {text: 'Sốt', t: W('c6-1', 'sốt')},
          {text: 'Ho, khạc đờm nhiều hơn', t: W('c6-1', 'ho')},
          {text: 'Đờm chuyển vàng hoặc xanh', t: W('c6-1', 'đờm', 1)},
        ]}
      />
    </Phan>

    <Phan t={t} id="c6-2" src="05-viem-phe-quan-man.png" from={{scale: 1.4, at: {x: 0.6, y: 0.4}}} to={{scale: 1.4, at: {x: 0.4, y: 0.4}}} dim={0.47} blur={0}>
      <Hien t={t} tu={S('c6-2')} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 900, fontSize: 52, textShadow: '0 3px 12px #000'}}>Đợt bùng phát hay do</Hien>
      <LuoiThe
        t={t}
        cot={4}
        cao={400}
        vung={{x: 100, y: 260, w: 1720, h: 400}}
        muc={[
          {bieuTuong: 'nhiemTrung', tieuDe: 'Nhiễm trùng phổi', t: W('c6-2', 'nhiễm')},
          {bieuTuong: 'hoDai', tieuDe: 'Cảm lạnh, cúm', t: W('c6-2', 'cảm')},
          {bieuTuong: 'khoi', tieuDe: 'Khói, mùi nồng', t: W('c6-2', 'hít')},
          {bieuTuong: 'khoKhe', tieuDe: 'Không khí lạnh, ô nhiễm', t: W('c6-2', 'không')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c6-3" src="10-nghe-phoi.png" from={{scale: 1.25, at: {x: 0.45, y: 0.4}}} to={{scale: 1.25, at: {x: 0.65, y: 0.42}}} dim={0.35}>
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        cao={190}
        co={36}
        vung={{x: 70, y: 200, w: 760, h: 620}}
        muc={[
          {bieuTuong: 'dienThoai', tieuDe: 'Nặng lên: gọi bác sĩ ngay', t: S('c6-3')},
          {bieuTuong: 'bangHoi', tieuDe: 'Hỏi trước bác sĩ', phu: 'kế hoạch xử trí đợt bùng phát', t: W('c6-3', 'Hãy')},
          {bieuTuong: 'ongHit', tieuDe: 'Đừng tự ý dùng thuốc', phu: 'ngoài chỉ định', gachCheo: true, t: W('c6-3', 'Đừng')},
        ]}
      />
    </Phan>

    {/* c6-4 NGHIÊM: ảnh móng tay xanh bên trái, danh sách "Gọi 115" viền đỏ bên phải */}
    <Phan
      t={t}
      id="c6-4"
      src="12-mong-tay-xanh.png"
      from={{scale: 1.15, at: {x: 0.62, y: 0.36}}}
      to={{scale: 1.4, at: {x: 0.55, y: 0.4}}}
      callouts={[{text: 'Móng tay xanh hoặc xám', at: {x: 0.32, y: 0.52}, box: {x: 0.22, y: 0.82}, t: W('c6-4', 'móng')}]}
    >
      <DanhSachTick
        t={t}
        x={980}
        y={150}
        w={860}
        co={34}
        mau="do"
        tieuDe="Gọi 115 ngay nếu"
        dong={[
          {text: 'Khó thở nhiều hoặc không nói nổi', t: W('c6-4', 'khó')},
          {text: 'Môi, móng tay xanh hoặc xám', t: W('c6-4', 'môi')},
          {text: 'Đột nhiên lú lẫn', t: W('c6-4', 'đột')},
          {text: 'Tức ngực, đau lan ra tay, lưng, cổ, hàm', t: W('c6-4', 'tức')},
          {text: 'Tim đập rất nhanh', t: W('c6-4', 'tim')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c6-5" src="17-xe-cap-cuu-dem.png" from={{scale: 1.1, at: {x: 0.62, y: 0.5}}} to={{scale: 1.3, at: {x: 0.68, y: 0.45}}} glow={{x: 0.85, y: 0.14, radius: 0.12, color: 'rgba(80,120,255,0.4)', from: S('c6-5'), pulse: true}} dim={0.15}>
      <LuoiThe
        t={t}
        cot={2}
        cao={340}
        vung={{x: 200, y: 540, w: 1520, h: 340}}
        muc={[
          {bieuTuong: 'xeMay', tieuDe: 'Đừng tự chạy xe đưa đi', phu: 'không tự lái xe đến khoa cấp cứu (NHS)', gachCheo: true, mauBieuTuong: '#ffd9c2', t: S('c6-5')},
          {bieuTuong: 'xeCapCuu', tieuDe: 'Gọi xe cấp cứu 115', phu: 'hoặc nhờ người khác đưa đi', t: W('c6-5', 'Hãy')},
        ]}
      />
    </Phan>
  </>
);

/* ---------- chương 7 ---------- */
export const Canh7 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c7-1" src="01-leo-cau-thang.png" from={{scale: 1.5, at: {x: 0.66, y: 0.35}}} to={{scale: 1.1, at: {x: 0.6, y: 0.45}}}>
      <Chuong t={t} id="c7-1" so={7} />
    </Phan>

    <Phan
      t={t}
      id="c7-2"
      src="09-do-chuc-nang-ho-hap.png"
      from={{scale: 1.05, at: {x: 0.6, y: 0.4}}}
      to={{scale: 1.4, at: {x: 0.55, y: 0.35}}}
      callouts={[{text: 'Đo chức năng hô hấp', at: {x: 0.5, y: 0.29}, box: {x: 0.22, y: 0.6}, t: W('c7-2', 'đo')}]}
    />

    <Phan t={t} id="c7-3" src="13-di-bo-phuc-hoi.png" from={{scale: 1.25, at: {x: 0.45, y: 0.5}}} to={{scale: 1.25, at: {x: 0.75, y: 0.45}}}>
      <LuoiThe
        t={t}
        cot={5}
        cao={290}
        co={32}
        vung={{x: 90, y: 120, w: 1740, h: 290}}
        muc={[
          {bieuTuong: 'ongHit', tieuDe: 'Thuốc', phu: 'đúng hướng dẫn', t: W('c7-3', 'thuốc')},
          {bieuTuong: 'khoi', tieuDe: 'Tránh khói bụi', gachCheo: true, t: W('c7-3', 'tránh')},
          {bieuTuong: 'ongTiem', tieuDe: 'Tiêm vắc-xin', t: W('c7-3', 'tiêm')},
          {bieuTuong: 'nguoiLeoDoc', tieuDe: 'Vận động', phu: 'trong khả năng', t: W('c7-3', 'vận')},
          {bieuTuong: 'xeCapCuu', tieuDe: 'Nhớ dấu hiệu', phu: 'cần gọi cấp cứu', t: W('c7-3', 'nhớ')},
        ]}
      />
    </Phan>

    <Phan
      t={t}
      id="c7-4"
      src="16-ban-tay-nang-do.png"
      from={{scale: 1.1, at: {x: 0.55, y: 0.4}}}
      to={{scale: 1.4, at: {x: 0.6, y: 0.35}}}
      callouts={[{text: 'Bác sĩ hỗ trợ bỏ thuốc', at: {x: 0.5, y: 0.3}, box: {x: 0.72, y: 0.8}, t: W('c7-4', 'nhờ')}]}
    >
      <Hien t={t} tu={S('c7-4')} dy={0} style={{position: 'absolute', left: 70, top: 600, width: 480}}>
        <The style={{padding: '24px 32px', display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{position: 'relative', width: 90, height: 90, flexShrink: 0}}>
            <BieuTuong ten="thuocLa" size={90} color="#fff" />
            <GachCheo size={90} />
          </div>
          <Chu style={{fontWeight: 800, fontSize: 38, lineHeight: 1.25}}>Bỏ thuốc: quan trọng nhất</Chu>
        </The>
      </Hien>
    </Phan>

    <Phan t={t} id="c7-5" src="13-di-bo-phuc-hoi.png" from={{scale: 1.5, at: {x: 0.76, y: 0.4}}} to={{scale: 1.05, at: {x: 0.6, y: 0.45}}}>
      <Hien t={t} tu={W('c7-5', 'chia')} dy={0} style={{position: 'absolute', left: 70, top: 220, width: 760}}>
        <The sang style={{padding: '28px 36px', display: 'flex', alignItems: 'center', gap: 26}}>
          <BieuTuong ten="chiaSe" size={92} color={MAU.ham} />
          <Chu style={{fontWeight: 800, fontSize: 40, lineHeight: 1.25}}>Chia sẻ cho người thân hay ho kéo dài hoặc thở dốc</Chu>
        </The>
      </Hien>
    </Phan>

    <Phan t={t} id="c7-6" src="13-di-bo-phuc-hoi.png" from={{scale: 1.05, at: {x: 0.6, y: 0.45}}} to={{scale: 1.16, at: {x: 0.6, y: 0.45}}}>
      <ManKetRuou t={t} tu={S('c7-6') - 0.2} note="Ho kéo dài, thở dốc: hãy đi khám sớm" />
    </Phan>
  </>
);
