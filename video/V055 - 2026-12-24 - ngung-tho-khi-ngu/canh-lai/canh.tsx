/* Các cảnh của V055 "Ngưng thở khi ngủ" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920). Thẻ và nhãn là `children` của CA nên tự tắt hẳn trước khi cảnh cắt.
   Mỗi cảnh là một khối trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Toạ độ nhãn/glow (coords="anh") là phân số của file ảnh 1024x1536
   (chủ thể các ảnh nằm nửa trên, nửa dưới là nền tối nên thẻ 2D đặt ở y 700–1100); hộp nhãn `box` là phân số khung.
   Vùng an toàn Reels (src/common/layout.ts): hình quan trọng y 250–1150, phụ đề 1150–1300, lề phải 160. Huy hiệu và thẻ chữ lớn ở y≈290. */
import {Cat, DanhSachTick, Hien, MAU, Nguon, The, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {CA, Huy, Ico, LuoiChip} from './chung';
import {anh, C, CE, E, S, W} from './moc';

const AM = 'rgba(255,190,70,0.8)';
const DO = 'rgba(255,60,50,0.75)';
const XANH = 'rgba(120,200,255,0.6)';
/** Cảnh 1: thẻ chữ mở đầu chiếm tới ~1,9 s, nhãn và thẻ khác chờ tới sau đó */
const SAU_MO = 2.1;

/* ---------- s1: sáng dậy vẫn mệt, rồi hơi thở dừng lại ---------- */
const Canh1 = ({t}: {t: number}) => {
  const cat = W(1, 'Đôi') - 0.15;
  return (
    <>
      <Cat t={t} tu={C(1)} den={cat}>
        <CA
          t={t}
          src={anh('05-sang-day-met-moi.png')} sangDeu={0.9}
          coords="anh"
          start={0}
          end={cat}
          moDau
          from={{scale: 1.1, at: {x: 0.5, y: 0.3}}}
          to={{scale: 1.65, at: {x: 0.6, y: 0.38}}}
          callouts={[{text: 'Ly cà phê', at: {x: 0.72, y: 0.43}, box: {x: 0.45, y: 0.52}, t: Math.max(W(1, 'mệt'), SAU_MO)}]}
        >
          <MoDauManh t={t} text="Ngủ đủ đêm mà vẫn mệt: vì sao?" />
          <LuoiChip t={t} cot={1} vung={{x: 40, y: 800, w: 880, h: 120}} kieu="ngang" muc={[{ico: 'giuong', tieuDe: 'NGỦ TRỌN ĐÊM, SÁNG VẪN MỆT', t: Math.max(W(1, 'mà'), SAU_MO)}]} />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(1)}>
        <CA
          t={t}
          src={anh('01-phong-ngu-ban-dem.png')}
          coords="anh"
          start={cat}
          end={CE(1)}
          from={{scale: 1.1, at: {x: 0.4, y: 0.3}}}
          to={{scale: 1.33, at: {x: 0.3, y: 0.25}}}
          glow={{x: 0.55, y: 0.27, radius: 0.18, color: AM, from: cat, pulse: true}}
          callouts={[{text: 'Người đang ngủ', at: {x: 0.25, y: 0.2}, box: {x: 0.66, y: 0.42}, t: W(1, 'thủ')}]}
        >
          <Huy t={t} tu={W(1, 'dừng') - 0.1} text="HƠI THỞ DỪNG" ico="song" mau={MAU.do} />
          <LuoiChip t={t} cot={1} vung={{x: 40, y: 800, w: 880, h: 120}} kieu="ngang" muc={[{ico: 'trang', tieuDe: 'MỖI ĐÊM, NHIỀU LẦN', t: W(1, 'mỗi')}]} />
        </CA>
      </Cat>
    </>
  );
};

/* ---------- s2: ngưng thở khi ngủ, thẻ chữ lớn thứ nhất ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CA
      t={t}
      src={anh('02-duong-tho-khi-thuc.png')}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      from={{scale: 1.18, at: {x: 0.5, y: 0.35}}}
      to={{scale: 1.57, at: {x: 0.55, y: 0.4}}}
      glow={{x: 0.62, y: 0.48, radius: 0.16, color: XANH, from: W(2, 'đường'), pulse: true}}
      flows={[{from: {x: 0.2, y: 0.25}, to: {x: 0.62, y: 0.5}, t: W(2, 'đường')}]}
      callouts={[{text: 'Đường thở thông thoáng', at: {x: 0.62, y: 0.48}, box: {x: 0.64, y: 0.5}, t: W(2, 'đường')}]}
    >
      <TheChu t={t} tu={W(2, 'ngưng') - 0.1} den={W(2, 'Loại') - 0.1} text="NGƯNG THỞ KHI NGỦ" />
      <Huy t={t} tu={W(2, 'Loại')} text="LOẠI TẮC NGHẼN" ico="khiVao" />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 690, w: 880, h: 120}}
        kieu="ngang"
        muc={[
          {ico: 'canhBao', tieuDe: 'ĐƯỜNG THỞ PHÍA TRÊN BỊ CHẶN', t: W(2, 'đường'), mau: MAU.vang},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s3: lưỡi tụt ra sau, họng hẹp ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CA
      t={t}
      src={anh('03-duong-tho-khi-ngu.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      from={{scale: 1.18, at: {x: 0.5, y: 0.35}}}
      to={{scale: 1.49, at: {x: 0.58, y: 0.38}}}
      glow={{x: 0.68, y: 0.33, radius: 0.13, color: DO, from: W(3, 'chặn'), pulse: true}}
      flows={[{from: {x: 0.15, y: 0.25}, to: {x: 0.68, y: 0.34}, t: W(3, 'chặn') - 0.3, color: DO}]}
      callouts={[
        {text: 'Lưỡi tụt ra sau', at: {x: 0.5, y: 0.33}, box: {x: 0.3, y: 0.46}, t: W(3, 'lưỡi'), end: W(3, 'Hay') + 0.2},
        {text: 'Họng bị hẹp', at: {x: 0.68, y: 0.33}, box: {x: 0.72, y: 0.46}, t: W(3, 'hẹp') - 0.2},
      ]}
    >
      <Huy t={t} tu={S(3) + 0.2} text="KHI NGỦ" ico="trang" />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 960, w: 880, h: 130}}
        kieu="ngang"
        muc={[
          {ico: 'giam', tieuDe: 'LƯỠI SỤP XUỐNG', t: W(3, 'tụt')},
          {ico: 'khiVao', tieuDe: 'KHÍ KHÔNG QUA ĐƯỢC', t: W(3, 'chặn'), mau: MAU.do},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s4: thiếu oxy (thanh oxy 2D hạ xuống, không số) ---------- */
const ThanhOxy = ({t, tu}: {t: number; tu: number}) => {
  const ha = P(t, tu, 1.4);
  const day = 1 - 0.68 * ha;
  const mau = ha > 0.55 ? MAU.do : MAU.xanh;
  return (
    <Hien t={t} tu={tu - 0.3} style={{position: 'absolute', left: 40, width: 880, top: 560}}>
      <The sang style={{height: 150, padding: '0 34px', display: 'flex', alignItems: 'center', gap: 26}}>
        <Ico ten="binhOxy" size={80} color={mau} />
        <div style={{flex: 1}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, marginBottom: 12}}>OXY TRONG MÁU</div>
          <div style={{height: 28, borderRadius: 14, background: 'rgba(255,255,255,0.18)', overflow: 'hidden'}}>
            <div style={{width: `${day * 100}%`, height: '100%', background: mau, borderRadius: 14}} />
          </div>
        </div>
      </The>
    </Hien>
  );
};
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CA
      t={t}
      src={anh('04-nhin-doc-duong-tho-bi-hep.png')} sangDeu={1.25}
      coords="anh"
      start={C(4)}
      end={CE(4)}
      from={{scale: 1.1, at: {x: 0.5, y: 0.3}}}
      to={{scale: 1.39, at: {x: 0.5, y: 0.33}}}
      glow={{x: 0.5, y: 0.33, radius: 0.14, color: DO, from: W(4, 'không khí'), pulse: true}}
      callouts={[{text: 'Khe họng hẹp', at: {x: 0.5, y: 0.33}, box: {x: 0.7, y: 0.5}, t: W(4, 'không khí')}]}
    >
      <Huy t={t} tu={S(4) + 0.1} den={W(4, 'thiếu') - 0.15} text="KHÔNG KHÍ KHÔNG QUA ĐƯỢC" ico="khiVao" mau={MAU.vang} />
      <Huy t={t} tu={W(4, 'thiếu') - 0.1} text="THIẾU OXY" ico="binhOxy" mau={MAU.do} />
      <ThanhOxy t={t} tu={W(4, 'thiếu') - 0.1} />
      <LuoiChip t={t} cot={1} vung={{x: 40, y: 800, w: 880, h: 120}} kieu="ngang" muc={[{ico: 'trang', tieuDe: 'GIẤC NGỦ KÉM CHẤT LƯỢNG', t: W(4, 'Giấc')}]} />
    </CA>
  </Cat>
);

/* ---------- s5: dấu hiệu người nhà thấy: sóng âm 2D cuộn theo lời ---------- */
const SongAm = ({t}: {t: number}) => {
  const ngay = W(5, 'ngáy');
  const ngung = W(5, 'ngừng');
  const hon = W(5, 'hổn');
  const khit = W(5, 'khịt');
  const sac = W(5, 'sặc');
  const amp = (s: number) => {
    if (s < ngay) return 0.1;
    if (s < ngung) return 0.45 + 0.4 * Math.abs(Math.sin((s * Math.PI) / 0.9));
    if (s < hon) return 0.03;
    if (s < hon + 0.8) return 1.0 - ((s - hon) / 0.8) * 0.45;
    if (s >= khit && s < khit + 0.25) return 0.6;
    if (s >= sac && s < sac + 0.3) return 0.85;
    return 0.15;
  };
  const W_ = 824;
  const cao = 240;
  const cua = 3.2;
  const pts: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const s = t - cua + (i / 160) * cua;
    const y = cao / 2 - amp(s) * (cao / 2 - 14) * Math.sin(s * Math.PI * 2 * 5.5);
    pts.push(`${((i / 160) * W_).toFixed(1)},${y.toFixed(1)}`);
  }
  const phang = t >= ngung && t < hon;
  return (
    <Hien t={t} tu={S(5) + 0.15} style={{position: 'absolute', left: 40, width: 880, top: 470}}>
      <The sang={phang} style={{padding: '18px 28px 14px', borderColor: phang ? MAU.do : undefined}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, marginBottom: 6, color: phang ? MAU.do : '#fff'}}>{phang ? 'Hơi thở ngừng...' : 'Âm thanh trong lúc ngủ'}</div>
        <svg width={W_} height={cao} viewBox={`0 0 ${W_} ${cao}`}>
          <line x1={0} y1={cao / 2} x2={W_} y2={cao / 2} stroke="rgba(255,255,255,0.25)" strokeWidth={2} />
          <polyline points={pts.join(' ')} fill="none" stroke={phang ? MAU.do : MAU.ham} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </The>
    </Hien>
  );
};
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CA t={t} src={anh('02-duong-tho-khi-thuc.png')} coords="anh" start={C(5)} end={CE(5)} from={{scale: 1.23, at: {x: 0.4, y: 0.3}}} to={{scale: 1.58, at: {x: 0.6, y: 0.4}}} dim={0.2} flows={[{from: {x: 0.2, y: 0.25}, to: {x: 0.62, y: 0.5}, t: S(5) + 0.3, color: XANH}]} glow={{x: 0.62, y: 0.48, radius: 0.16, color: XANH, from: S(5), pulse: true}}>
      <Huy t={t} tu={S(5) + 0.1} text="NGƯỜI NHÀ DỄ THẤY" ico="nguoiNha" />
      <SongAm t={t} />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 840, w: 880, h: 230}}
        kieu="ngang"
        muc={[
          {ico: 'song', tieuDe: 'NGÁY TO', t: W(5, 'ngáy')},
          {ico: 'canhBao', tieuDe: 'NGỪNG THỞ', t: W(5, 'ngừng'), mau: MAU.do},
          {ico: 'khiVao', tieuDe: 'HỔN HỂN', t: W(5, 'hổn')},
          {ico: 'ho', tieuDe: 'KHỊT · SẶC', t: W(5, 'khịt')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s6: dấu hiệu ban ngày ---------- */
const Canh6 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(6)} den={CE(6)}>
    <CA t={t} src={anh('05-sang-day-met-moi.png')} sangDeu={0.7} coords="anh" start={C(6)} end={CE(6)} from={{scale: 1.2, at: {x: 0.5, y: 0.3}}} to={{scale: 1.45, at: {x: 0.45, y: 0.36}}} dim={0.15}>
      <Huy t={t} tu={S(6) + 0.1} text="BUỒN NGỦ BAN NGÀY" ico="matTroi" />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 520, w: 880, h: 360}}
        co={34}
        muc={[
          {ico: 'trang', tieuDe: 'BUỒN NGỦ', t: W(6, 'buồn')},
          {ico: 'giuong', tieuDe: 'MỆT MỎI', t: W(6, 'mệt')},
          {ico: 'dauHoi', tieuDe: 'KHÓ TẬP TRUNG', t: W(6, 'khó')},
          {ico: 'dauDau', tieuDe: 'ĐAU ĐẦU MỖI SÁNG', t: W(6, 'đau')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s7: yếu tố nguy cơ ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CA t={t} src={anh('11-nguoi-ngoi-mep-giuong.png')} coords="anh" glow={{x: 0.5, y: 0.3, radius: 0.22, color: AM, from: C(7), pulse: true}} start={C(7)} end={CE(7)} from={{scale: 1.2, at: {x: 0.5, y: 0.45}}} to={{scale: 1.65, at: {x: 0.5, y: 0.38}}} dim={0.4}>
      <Huy t={t} tu={S(7) + 0.1} text="YẾU TỐ NGUY CƠ" ico="canhBao" mau={MAU.vang} />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 470, w: 880, h: 340}}
        kieu="ngang"
        muc={[
          {ico: 'canNang', tieuDe: 'THỪA CÂN', t: W(7, 'thừa')},
          {ico: 'coTo', tieuDe: 'CỔ TO', t: W(7, 'cổ')},
          {ico: 'lich', tieuDe: 'LỚN TUỔI', t: W(7, 'lớn')},
          {ico: 'ly', tieuDe: 'RƯỢU BIA', t: W(7, 'uống')},
          {ico: 'thuocLa', tieuDe: 'HÚT THUỐC', t: W(7, 'hút')},
          {ico: 'nguoiNha', tieuDe: 'NGƯỜI NHÀ BỊ', t: W(7, 'hay')},
        ]}
      />
      <LuoiChip t={t} cot={1} vung={{x: 140, y: 930, w: 700, h: 120}} kieu="ngang" muc={[{ico: 'nguoi', tieuDe: 'KHÔNG THỪA CÂN VẪN CÓ THỂ BỊ', t: W(7, 'Người không'), mau: MAU.xanh}]} />
    </CA>
  </Cat>
);

/* ---------- s8: con số lớn (thẻ chữ lớn thứ hai) + quả địa cầu 2D chấm sáng dần ---------- */
const Cau = ({t, tu, den}: {t: number; tu: number; den: number}) => {
  const n = Math.floor(P(t, tu, den - tu) * 70);
  const dots = Array.from({length: n}, (_, i) => {
    const a = (i * 2.399963) % (Math.PI * 2);
    const r = Math.sqrt(((i * 0.6180339) % 1) * 0.86 + 0.06) * 150;
    return {x: 170 + Math.cos(a) * r, y: 170 + Math.sin(a) * r};
  });
  return (
    <Hien t={t} tu={tu - 0.2} style={{position: 'absolute', left: 200, width: 340, top: 470}}>
      <svg width={340} height={340} viewBox="0 0 340 340" fill="none">
        <circle cx="170" cy="170" r="156" stroke="rgba(255,255,255,0.55)" strokeWidth="4" fill="rgba(26,5,10,0.55)" />
        <ellipse cx="170" cy="170" rx="156" ry="64" stroke="rgba(255,255,255,0.22)" strokeWidth="3" />
        <ellipse cx="170" cy="170" rx="70" ry="156" stroke="rgba(255,255,255,0.22)" strokeWidth="3" />
        <path d="M14 170 H326 M170 14 V326" stroke="rgba(255,255,255,0.22)" strokeWidth="3" />
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={6} fill={MAU.ham} opacity={0.9} />
        ))}
      </svg>
    </Hien>
  );
};
const Canh8 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(8)} den={CE(8)}>
    <CA t={t} src={anh('03-duong-tho-khi-ngu.png')} coords="anh" start={C(8)} end={CE(8)} from={{scale: 1.2, at: {x: 0.4, y: 0.3}}} to={{scale: 1.7, at: {x: 0.6, y: 0.38}}} dim={0.3} flows={[{from: {x: 0.15, y: 0.25}, to: {x: 0.68, y: 0.34}, t: S(8) + 0.5, color: AM}]} glow={{x: 0.68, y: 0.33, radius: 0.14, color: AM, from: S(8), pulse: true}}>
      <Huy t={t} tu={S(8) + 0.1} den={W(8, 'hơn') - 0.25} text="MỘT NGHIÊN CỨU NĂM 2019" ico="sach" />
      <TheChu t={t} tu={W(8, 'hơn') - 0.1} den={W(8, 'mắc') - 0.2} text="> 900 TRIỆU NGƯỜI" />
      <Cau t={t} tu={W(8, 'hơn')} den={W(8, 'tuổi') + 0.8} />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 580, y: 520, w: 340, h: 240}}
        muc={[
          {ico: 'lich', tieuDe: '30–69 TUỔI', t: W(8, 'từ ba'), phu: 'trên thế giới'},
          {ico: 'canhBao', tieuDe: 'NHẸ → NẶNG', t: W(8, 'nhẹ')},
        ]}
      />
      <Nguon t={t} tu={W(8, 'hơn')} den={E(8)} text="Lancet Respir Med 2019 (ước tính)" />
    </CA>
  </Cat>
);

/* ---------- s9: hậu quả nghiêm (không SFX vui, nhạc hạ) ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CA
      t={t}
      src={anh('08-tim-va-nao.png')}
      coords="anh"
      start={C(9)}
      end={CE(9)}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.35, at: {x: 0.5, y: 0.42}}}
      glow={{x: 0.43, y: 0.3, radius: 0.14, color: DO, from: W(9, 'đột'), pulse: true}}
      flows={[{from: {x: 0.5, y: 0.6}, to: {x: 0.47, y: 0.18}, t: W(9, 'đột') - 0.3, color: DO}]}
      callouts={[{text: 'Động mạch cảnh', at: {x: 0.43, y: 0.3}, box: {x: 0.66, y: 0.34}, t: W(9, 'nguy')}]}
    >
      <Huy t={t} tu={S(9) + 0.1} text="KHÔNG ĐIỀU TRỊ" ico="canhBao" mau={MAU.do} />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 30, y: 480, w: 440, h: 640}}
        kieu="ngang"
        muc={[
          {ico: 'nao', tieuDe: 'ĐỘT QUỴ', t: W(9, 'đột'), mau: MAU.do},
          {ico: 'traiTim', tieuDe: 'NHỒI MÁU CƠ TIM', t: W(9, 'nhồi'), mau: MAU.do},
          {ico: 'apLuc', tieuDe: 'HUYẾT ÁP CAO', t: W(9, 'huyết')},
          {ico: 'giot', tieuDe: 'TIỂU ĐƯỜNG', t: W(9, 'tiểu')},
          {ico: 'xeHoi', tieuDe: 'TAI NẠN VÌ BUỒN NGỦ', t: W(9, 'tai')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s10: tin tốt, chẩn đoán được ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CA
      t={t}
      src={anh('07-do-giac-ngu-tai-nha.png')} sangDeu={0.8}
      coords="anh"
      start={C(10)}
      end={CE(10)}
      from={{scale: 1.1, at: {x: 0.45, y: 0.35}}}
      to={{scale: 1.44, at: {x: 0.42, y: 0.4}}}
      glow={{x: 0.32, y: 0.43, radius: 0.12, color: AM, from: W(10, 'nghiên'), pulse: true}}
      callouts={[
        {text: 'Kẹp đo ở ngón tay', at: {x: 0.32, y: 0.43}, box: {x: 0.68, y: 0.52}, t: W(10, 'nghiên')},
        {text: 'Đai đo ở ngực', at: {x: 0.6, y: 0.38}, box: {x: 0.3, y: 0.44}, t: W(10, 'giấc')},
      ]}
    >
      <Huy t={t} tu={S(10) + 0.1} den={W(10, 'Bác') - 0.15} text="TIN TỐT" ico="tick" />
      <Huy t={t} tu={W(10, 'Bác') - 0.1} text="NGHIÊN CỨU GIẤC NGỦ" ico="trang" />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 470, w: 880, h: 300}}
        kieu="ngang"
        co={34}
        muc={[
          {ico: 'khien', tieuDe: 'CHẨN ĐOÁN ĐƯỢC', t: W(10, 'chẩn')},
          {ico: 'bacSi', tieuDe: 'BÁC SĨ CHO LÀM NGHIÊN CỨU GIẤC NGỦ', t: W(10, 'nghiên')},
          {ico: 'nha', tieuDe: 'ĐÔI KHI LÀM NGAY TẠI NHÀ', t: W(10, 'đôi')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s11: điều trị tùy mức độ, hỏi bác sĩ ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CA t={t} src={anh('10-may-tho-cpap.png')} coords="anh" glow={{x: 0.5, y: 0.45, radius: 0.22, color: AM, from: C(11), pulse: true}} start={C(11)} end={CE(11)} from={{scale: 1.2, at: {x: 0.5, y: 0.4}}} to={{scale: 1.7, at: {x: 0.5, y: 0.33}}} dim={0.4}>
      <Huy t={t} tu={S(11) + 0.1} den={W(11, 'hãy') - 0.1} text="TÙY MỨC ĐỘ" ico="song" />
      <Huy t={t} tu={W(11, 'hãy') - 0.05} text="HỎI BÁC SĨ" ico="bacSi" />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 560, w: 880, h: 500}}
        kieu="ngang"
        co={34}
        muc={[
          {ico: 'bacSi', tieuDe: 'BÁC SĨ CHỌN CÙNG BẠN', t: W(11, 'bác')},
          {ico: 'canNang', tieuDe: 'GIỮ CÂN NẶNG HỢP LÝ', t: W(11, 'Giữ'), phu: 'bỏ thuốc lá, bớt rượu bia'},
          {ico: 'thuoc', tieuDe: 'ĐỪNG TỰ DÙNG THUỐC NGỦ', t: W(11, 'Đừng'), gach: true, mau: MAU.do},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s12: khi nào đi khám ---------- */
const Canh12 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(12)} den={CE(12)}>
    <CA t={t} src={anh('06-lai-xe-ban-dem.png')} sangDeu={2.2} coords="anh" glow={{x: 0.5, y: 0.55, radius: 0.22, color: DO, from: C(12), pulse: true}} start={C(12)} end={CE(12)} from={{scale: 1.1, at: {x: 0.5, y: 0.4}}} to={{scale: 1.45, at: {x: 0.5, y: 0.45}}}>
    <DanhSachTick
      t={t}
      tieuDe="Hãy đi khám nếu"
      x={40}
      y={470}
      w={880}
      co={34}
      dong={[
        {text: 'Ngáy to kèm ngừng thở', t: W(12, 'Ngáy')},
        {text: 'Hay buồn ngủ ban ngày', t: W(12, 'buồn ngủ ban')},
        {text: 'Buồn ngủ khi đang lái xe', t: W(12, 'Buồn ngủ khi'), },
      ]}
    />
    <Huy t={t} tu={S(12) + 0.1} den={W(12, 'Buồn ngủ khi') - 0.15} text="ĐI KHÁM" ico="bacSi" />
    <Huy t={t} tu={W(12, 'Buồn ngủ khi') - 0.1} text="CẨN THẬN KHI LÁI XE" ico="xeHoi" mau={MAU.vang} />
    </CA>
  </Cat>
);

/* ---------- s13: kết ---------- */
const Canh13 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(13)} den={CE(13)}>
    <CA t={t} src={anh('09-ngu-yen-binh-buoi-sang.png')} coords="anh" start={C(13)} end={E(13)} hetCanh={E(13) + 0.5} from={{scale: 1.55, at: {x: 0.7, y: 0.3}}} to={{scale: 1.05, at: {x: 0.5, y: 0.4}}} glow={{x: 0.8, y: 0.2, radius: 0.3, color: AM, from: C(13), pulse: true}}>
    <Cat t={t} tu={C(13)} den={E(13) + 0.45}>
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 800, w: 880, h: 250}}
        kieu="ngang"
        co={34}
        muc={[
          {ico: 'trang', tieuDe: 'NGỦ ĐỦ KHÔNG CHỈ LÀ ĐỦ GIỜ', t: W(13, 'Ngủ')},
          {ico: 'khiVao', tieuDe: 'THỞ ĐỀU SUỐT ĐÊM', t: W(13, 'thở')},
        ]}
      />
      <Hien t={t} tu={W(13, 'Follow') - 0.1} style={{position: 'absolute', left: 140, top: 480, width: 640, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, background: 'rgba(26,5,10,0.86)', border: `3px solid ${MAU.ham}`, borderRadius: 999, padding: '10px 36px 10px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#fff'}}>
          <Ico ten="chiaSe" size={52} color={MAU.ham} />
          FOLLOW ĐỂ HIỂU THÊM
        </div>
      </Hien>
    </Cat>
    </CA>
  </Cat>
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
    <Canh10 t={t} />
    <Canh11 t={t} />
    <Canh12 t={t} />
    <Canh13 t={t} />
  </>
);
