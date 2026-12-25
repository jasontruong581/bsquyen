/* V050, chương 0 (Mở đầu) và chương 1 (Thận làm gì, bệnh thận mạn là gì). Mỗi cảnh có ảnh AI cắt gần + máy trôi + nhãn/ô ảnh/thẻ, không để nền tối trống.
   Toạ độ at/glow là phân số ảnh gốc, box là phân số khung. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {Hien, HangNguoi, LuoiThe, MAU, Nguon, Vien} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {dem, LuoiAnh, Mini, so, SoLon, TheNhe} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {anh, CE, S, W} from './moc';
import {Chuong, IMG, Phan} from './chung';

const HONG = 'rgba(255,90,100,0.6)';
const HO_PHACH = 'rgba(255,190,90,0.6)';

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c0-1"
      src={IMG.haiThan}
      moDau
      from={{scale: 1.1, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.6, at: {x: 0.5, y: 0.38}}}
      glow={{x: 0.5, y: 0.4, radius: 0.34, color: HONG, from: 3, pulse: true}}
      callouts={[
        {text: 'Hai quả thận', at: {x: 0.365, y: 0.43}, box: {x: 0.16, y: 0.56}, t: W('c0-1', 'thận')},
        {text: 'Cột sống ở giữa', at: {x: 0.5, y: 0.55}, box: {x: 0.5, y: 0.8}, t: W('c0-1', 'hai', 1)},
        {text: 'Lọc máu cho cả cơ thể', at: {x: 0.5, y: 0.3}, box: {x: 0.83, y: 0.3}, t: W('c0-1', 'lọc')},
      ]}
    >
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Cơ quan nào làm việc cả ngày mà chẳng kêu ca?" />
    </Phan>

    <Phan t={t} id="c0-2" src={IMG.haiThan} from={{scale: 1.8, at: {x: 0.5, y: 0.42}}} to={{scale: 2.2, at: {x: 0.4, y: 0.4}}} glow={{x: 0.4, y: 0.4, radius: 0.2, color: HONG, from: S('c0-2'), pulse: true}}>
      <Hien t={t} tu={S('c0-2') + 0.2} dy={0} style={{position: 'absolute', left: 130, top: 150, width: 1660}}>
        <TheNhe style={{height: 560, padding: '26px 40px'}}>
          <Chu style={{fontWeight: 800, fontSize: 44, textAlign: 'center'}}>Người trưởng thành ở Mỹ, bệnh thận mạn</Chu>
        </TheNhe>
      </Hien>
      <HangNguoi t={t} tu={S('c0-2') + 0.4} n={10} y={290} co={120} khoang={44} trangThai={(i, tt) => (tt >= W('c0-2', '9') ? (i < 9 ? 'hoi' : 'sang') : 'thuong')} />
      <Hien t={t} tu={W('c0-2', '9')} dy={14} style={{position: 'absolute', left: 130, width: 1660, top: 490, textAlign: 'center', fontFamily: FONT, color: '#fff'}}>
        <span style={{fontWeight: 900, fontSize: 96, color: MAU.ham}}>9 trong 10</span>
        <span style={{fontWeight: 800, fontSize: 50}}> người mắc bệnh mà không biết</span>
      </Hien>
      <Nguon t={t} tu={W('c0-2', 'Theo')} text="CDC (Mỹ), số liệu ở Mỹ" />
    </Phan>

    <Phan
      t={t}
      id="c0-3"
      src={IMG.xetNghiem}
      from={{scale: 1.5, at: {x: 0.42, y: 0.4}}}
      to={{scale: 1.6, at: {x: 0.78, y: 0.4}}}
      glow={{x: 0.8, y: 0.38, radius: 0.16, color: HO_PHACH, from: W('c0-3', 'thử'), pulse: true}}
      callouts={[
        {text: 'Xét nghiệm máu', at: {x: 0.44, y: 0.4}, box: {x: 0.2, y: 0.66}, t: W('c0-3', 'lấy')},
        {text: 'Xét nghiệm nước tiểu', at: {x: 0.8, y: 0.36}, box: {x: 0.76, y: 0.74}, t: W('c0-3', 'thử')},
      ]}
    >
      <Hien t={t} tu={S('c0-3') + 0.3} dy={0} style={{position: 'absolute', left: 70, top: 160, width: 700}}>
        <TheNhe sang style={{padding: '22px 34px', display: 'flex', alignItems: 'center', gap: 22}}>
          <BieuTuong ten="ongNghiem" size={78} color={MAU.ham} />
          <BieuTuong ten="coc" size={78} color={MAU.ham} />
          <Chu style={{fontWeight: 800, fontSize: 40, lineHeight: 1.2}}>Hai xét nghiệm đơn giản</Chu>
        </TheNhe>
      </Hien>
      <Hien t={t} tu={W('c0-3', 'khi')} dy={0} style={{position: 'absolute', right: 70, top: 160, width: 640}}>
        <TheNhe style={{padding: '22px 34px', display: 'flex', alignItems: 'center', gap: 22}}>
          <BieuTuong ten="khienBaoVe" size={78} color={MAU.xanh} />
          <Chu style={{fontWeight: 800, fontSize: 38, lineHeight: 1.2}}>Biết sớm: bảo vệ phần thận còn lại</Chu>
        </TheNhe>
      </Hien>
    </Phan>

    <Phan t={t} id="c0-4" src={IMG.bacSi} from={{scale: 1.3, at: {x: 0.3, y: 0.5}}} to={{scale: 1.3, at: {x: 0.7, y: 0.5}}}>
      <LuoiAnh
        t={t}
        cot={3}
        vung={{x: 90, y: 135, w: 1740, h: 800}}
        co={40}
        muc={[
          {src: anh(IMG.thanCat), pos: '55% 40%', zoom: 1.4, bieuTuong: 'than', tieuDe: 'Bệnh thận mạn là gì', t: W('c0-4', 'bệnh')},
          {src: anh(IMG.duongHuyet), pos: '50% 35%', zoom: 1.2, bieuTuong: 'dauHoi', tieuDe: 'Vì sao thận yếu dần', t: W('c0-4', 'vì')},
          {src: anh(IMG.phuChan), pos: '70% 30%', zoom: 1.3, bieuTuong: 'hoDai', tieuDe: 'Những dấu hiệu', t: W('c0-4', 'những')},
          {src: anh(IMG.xetNghiem), pos: '50% 42%', zoom: 1.5, bieuTuong: 'ongNghiem', tieuDe: 'Chẩn đoán và giai đoạn', t: W('c0-4', 'cách')},
          {src: anh(IMG.buaAn), pos: '50% 50%', zoom: 1.2, bieuTuong: 'tick', tieuDe: 'Việc người bệnh có thể làm', t: W('c0-4', 'việc')},
          {src: anh(IMG.bacSi), pos: '30% 50%', zoom: 1.5, bieuTuong: 'xeCapCuu', tieuDe: 'Khi nào đi khám, cấp cứu', t: W('c0-4', 'khi')},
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
      src={IMG.thanCat}
      from={{scale: 1.15, at: {x: 0.55, y: 0.4}}}
      to={{scale: 1.7, at: {x: 0.45, y: 0.5}}}
      glow={{x: 0.52, y: 0.47, radius: 0.18, color: HO_PHACH, from: W('c1-1', 'lọc'), pulse: true}}
      callouts={[
        {text: 'Máu vào thận (động mạch)', at: {x: 0.3, y: 0.44}, box: {x: 0.2, y: 0.22}, t: W('c1-1', 'lọc')},
        {text: 'Máu ra khỏi thận (tĩnh mạch)', at: {x: 0.27, y: 0.55}, box: {x: 0.2, y: 0.74}, t: W('c1-1', 'loại')},
        {text: 'Nước thừa theo niệu quản đi ra', at: {x: 0.5, y: 0.82}, box: {x: 0.8, y: 0.8}, t: W('c1-1', 'nước')},
      ]}
    >
      <Chuong t={t} id="c1-1" so={1} />
      <Nguon t={t} tu={S('c1-1') + 1.5} text="NIDDK (NIH)" />
    </Phan>

    <Phan
      t={t}
      id="c1-2"
      src={IMG.cauThan}
      from={{scale: 1.1, at: {x: 0.4, y: 0.4}}}
      to={{scale: 1.7, at: {x: 0.62, y: 0.42}}}
      glow={{x: 0.62, y: 0.42, radius: 0.2, color: HONG, from: S('c1-2'), pulse: true}}
      callouts={[
        {text: 'Máu vào bộ lọc', at: {x: 0.12, y: 0.2}, box: {x: 0.2, y: 0.5}, t: W('c1-2', 'bộ')},
        {text: 'Cầu thận: một bộ lọc li ti', at: {x: 0.62, y: 0.42}, box: {x: 0.5, y: 0.8}, t: W('c1-2', 'Mỗi')},
        {text: 'Phần thừa thành nước tiểu', at: {x: 0.9, y: 0.25}, box: {x: 0.8, y: 0.62}, t: W('c1-2', 'thải')},
      ]}
    >
      <Hien t={t} tu={W('c1-2', 'giữ')} dy={0} style={{position: 'absolute', left: 70, top: 160}}>
        <Vien text="GIỮ LẠI phần cần thiết" style={{fontSize: 36, padding: '8px 28px'}} />
      </Hien>
      <Hien t={t} tu={W('c1-2', 'thải')} dy={0} style={{position: 'absolute', left: 70, top: 250}}>
        <Vien text="THẢI RA phần thừa" style={{fontSize: 36, padding: '8px 28px'}} />
      </Hien>
    </Phan>

    <Phan
      t={t}
      id="c1-3"
      src={IMG.thanHaiBen}
      from={{scale: 1.6, at: {x: 0.24, y: 0.5}}}
      to={{scale: 1.6, at: {x: 0.62, y: 0.5}}}
      callouts={[
        {text: 'Thận khoẻ', at: {x: 0.22, y: 0.42}, box: {x: 0.2, y: 0.2}, t: S('c1-3') + 0.3},
        {text: 'Thận tổn thương, lọc kém hơn', at: {x: 0.62, y: 0.46}, box: {x: 0.5, y: 0.78}, t: W('c1-3', 'tổn')},
      ]}
    >
      <Hien t={t} tu={W('c1-3', 'CKD')} dy={0} style={{position: 'absolute', left: 70, top: 160}}>
        <Vien text="CKD = bệnh thận mạn" style={{fontSize: 40, padding: '10px 32px'}} />
      </Hien>
    </Phan>

    {/* c1-4: trục thời gian "mạn = kéo dài", hai ô ảnh xét nghiệm ở hai đầu */}
    <Phan t={t} id="c1-4" src={IMG.xetNghiem} from={{scale: 1.3, at: {x: 0.55, y: 0.42}}} to={{scale: 1.5, at: {x: 0.45, y: 0.4}}}>
      <Hien t={t} tu={S('c1-4') + 0.2} dy={0} style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center'}}>
        <TheNhe sang style={{padding: '12px 56px'}}>
          <span style={{fontWeight: 900, fontSize: 70}}>Mạn = </span>
          <span style={{fontWeight: 900, fontSize: 70, color: MAU.ham}}>kéo dài</span>
        </TheNhe>
      </Hien>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={300} y1={520} x2={300 + 1320 * P(t, W('c1-4', 'những'), 6)} y2={520} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        {t >= W('c1-4', 'quá') && (
          <g opacity={P(t, W('c1-4', 'quá'), 0.5)}>
            <path d="M 300 480 C 300 400 1620 400 1620 480" stroke={MAU.ham} strokeWidth={8} fill="none" strokeDasharray="22 14" strokeLinecap="round" />
            <text x={960} y={410} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={MAU.ham} stroke="#2a0810" strokeWidth={6} paintOrder="stroke">hơn 3 tháng</text>
          </g>
        )}
      </svg>
      {t >= W('c1-4', 'những') && (
        <Hien t={t} tu={W('c1-4', 'những')} dy={0} style={{position: 'absolute', left: 170, top: 570, width: 260, textAlign: 'center', fontFamily: FONT, color: '#fff'}}>
          <Mini src={anh(IMG.xetNghiem)} pos="42% 40%" zoom={2.4} style={{width: 150, height: 150, borderRadius: '50%', border: `5px solid ${MAU.do}`, margin: '0 auto', position: 'absolute', left: 55, top: -140}} />
          <Chu style={{fontWeight: 800, fontSize: 36, lineHeight: 1.2, textShadow: '0 2px 10px #000'}}>Xét nghiệm lần 1: bất thường</Chu>
        </Hien>
      )}
      {t >= W('c1-4', 'bác') && (
        <Hien t={t} tu={W('c1-4', 'bác')} dy={0} style={{position: 'absolute', left: 1490, top: 570, width: 260, textAlign: 'center', fontFamily: FONT, color: '#fff'}}>
          <Mini src={anh(IMG.xetNghiem)} pos="42% 40%" zoom={2.4} style={{width: 150, height: 150, borderRadius: '50%', border: `5px solid ${MAU.xanh}`, margin: '0 auto', position: 'absolute', left: 55, top: -140}} />
          <Chu style={{fontWeight: 800, fontSize: 36, lineHeight: 1.2, textShadow: '0 2px 10px #000'}}>Thử lại để chắc chắn</Chu>
        </Hien>
      )}
      <Hien t={t} tu={W('c1-4', 'Vì')} dy={0} style={{position: 'absolute', left: 260, right: 260, top: 760}}>
        <TheNhe sang style={{padding: '18px 40px', display: 'flex', alignItems: 'center', gap: 24, justifyContent: 'center'}}>
          <BieuTuong ten="canhBao" size={64} color={MAU.ham} />
          <Chu style={{fontWeight: 800, fontSize: 42}}>Một lần xét nghiệm bất thường chưa đủ để kết luận</Chu>
        </TheNhe>
      </Hien>
      <Nguon t={t} tu={W('c1-4', 'Theo')} text="KDIGO 2024" />
    </Phan>

    <Phan t={t} id="c1-5" src={IMG.thanHaiBen} from={{scale: 1.5, at: {x: 0.25, y: 0.45}}} to={{scale: 1.7, at: {x: 0.18, y: 0.45}}}>
      <SoLon t={t} tu={S('c1-5') + 0.2} so={so(dem(t, W('c1-5', 'khoảng'), 2.2, 788))} donVi="triệu" moTa="người trưởng thành trên thế giới có bệnh thận mạn" phu="Nghiên cứu Gánh nặng Bệnh tật Toàn cầu 2023" x={940} y={230} w={900} />
      <Nguon t={t} tu={S('c1-5') + 1} text="GBD 2023, The Lancet 2025" />
    </Phan>

    <Phan t={t} id="c1-6" src={IMG.thanCat} from={{scale: 1.7, at: {x: 0.75, y: 0.28}}} to={{scale: 1.9, at: {x: 0.7, y: 0.5}}}>
      <SoLon t={t} tu={S('c1-6') + 0.2} so={`${so(dem(t, W('c1-6', 'khoảng'), 1.8, 12.8, 1), 1)}%`} moTa="người trưởng thành ở Việt Nam, khoảng 8,7 triệu người" phu="Ước tính được Hội Lọc máu Việt Nam nêu năm 2026" x={900} y={170} w={940} />
      <HangNguoi t={t} tu={W('c1-6', 'tương')} n={8} y={640} co={110} khoang={30} cx={470} trangThai={(i) => (i === 0 ? 'sang' : 'thuong')} />
      <Hien t={t} tu={W('c1-6', 'tương')} dy={0} style={{position: 'absolute', left: 70, top: 780, width: 800, fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 40, textShadow: '0 2px 10px #000'}}>Xấp xỉ 1 trong 8 người trưởng thành</Hien>
      <Nguon t={t} tu={S('c1-6') + 1} text="Hội Lọc máu Việt Nam (báo Sức khỏe & Đời sống, 03/2026)" />
    </Phan>

    <Phan t={t} id="c1-7" src={IMG.haiThan} from={{scale: 1.7, at: {x: 0.55, y: 0.4}}} to={{scale: 1.15, at: {x: 0.5, y: 0.45}}}>
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={175}
        co={38}
        vung={{x: 70, y: 200, w: 620, h: 640}}
        muc={[
          {bieuTuong: 'hoSoNguoiThan', tieuDe: 'Rất phổ biến', t: W('c1-7', 'rất')},
          {bieuTuong: 'trang', tieuDe: 'Phần lớn âm thầm', t: W('c1-7', 'phần')},
          {bieuTuong: 'khienBaoVe', tieuDe: 'Vẫn làm được nhiều việc', phu: 'đi từng bước', t: W('c1-7', 'Nhưng')},
        ]}
      />
    </Phan>
  </>
);
