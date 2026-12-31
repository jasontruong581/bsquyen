/* Các cảnh của V053 "Loãng xương âm thầm" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Thẻ và nhãn là `children` của CA nên tự tắt hẳn trước khi cảnh cắt.
   Mỗi cảnh là một khối trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Toạ độ nhãn/glow (coords="anh") là phân số của file ảnh 1024x1536
   (chủ thể các ảnh nằm nửa trên, nửa dưới là nền tối nên thẻ 2D đặt ở y 760–1100); hộp nhãn `box` là phân số khung.
   Vùng an toàn Reels: SAFE (src/common/layout.ts): hình quan trọng y 250–1150, phụ đề 1150–1300, lề phải 160. */
import {Cat, DanhSachTick, Hien, MAU, Nguon, The, TheChu} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {CA, Huy, Ico, LuoiChip} from './chung';
import {anh, C, CE, E, S, W} from './moc';

const AM = 'rgba(255,190,70,0.8)';
const DO = 'rgba(255,60,50,0.75)';
/** Cảnh 1: thẻ chữ mở đầu chiếm tới ~1,9 s, nhãn và thẻ khác chờ tới sau đó */
const SAU_MO = 2.1;

/* ---------- s1: xương không đứng yên, mà phá cũ xây mới ---------- */
const Canh1 = ({t}: {t: number}) => {
  const cat = W(1, 'Thật') - 0.15;
  return (
    <>
      <Cat t={t} tu={C(1)} den={cat}>
        <CA
          t={t}
          src={anh('01-xuong-dui-cat-doc.png')} sangDeu={1.85}
          coords="anh"
          start={0}
          end={cat}
          moDau
          from={{scale: 1.0, at: {x: 0.5, y: 0.4}}}
          to={{scale: 1.3, at: {x: 0.55, y: 0.25}}}
          callouts={[{text: 'Xương đùi', at: {x: 0.4, y: 0.35}, box: {x: 0.68, y: 0.58}, t: SAU_MO, end: cat - 0.1}]}
        >
          <MoDauManh t={t} text="Xương có đứng yên cả đời không?" />
          <LuoiChip t={t} cot={1} vung={{x: 40, y: 800, w: 880, h: 130}} kieu="ngang" co={38} muc={[{ico: 'dauHoi', tieuDe: 'XƯƠNG: CÂY CỘT ĐỨNG YÊN?', t: SAU_MO}]} />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(1)}>
        <CA
          t={t}
          src={anh('04-te-bao-pha-cu-xay-moi.png')}
          coords="anh"
          start={cat}
          end={CE(1)}
          from={{scale: 1.2, at: {x: 0.444, y: 0.25}}}
          to={{scale: 1.2, at: {x: 0.556, y: 0.27}}}
          glow={{x: 0.5, y: 0.25, radius: 0.3, color: AM, from: cat, pulse: true}}
          flows={[{from: {x: 0.2, y: 0.22}, to: {x: 0.74, y: 0.25}, t: W(1, 'xây'), cong: -0.3, color: '#FFB347'}]}
          callouts={[
            {text: 'Tế bào phá xương', at: {x: 0.15, y: 0.2}, box: {x: 0.35, y: 0.5}, t: W(1, 'phá')},
            {text: 'Tế bào xây xương', at: {x: 0.78, y: 0.25}, box: {x: 0.58, y: 0.42}, t: W(1, 'xây')},
          ]}
        >
          <Huy t={t} tu={W(1, 'mô') - 0.1} text="MÔ SỐNG" ico="tebao" />
          <LuoiChip t={t} cot={1} vung={{x: 140, y: 900, w: 640, h: 130}} kieu="ngang" co={40} muc={[{ico: 'tuanHoan', tieuDe: 'PHÁ CŨ, XÂY MỚI', t: W(1, 'liên')}]} />
        </CA>
      </Cat>
    </>
  );
};

/* ---------- s2: tổ ong ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CA
      t={t}
      src={anh('02-to-ong-xuong-khoe.png')} sangDeu={1.2}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
      to={{scale: 1.3, at: {x: 0.5, y: 0.4}}}
      glow={{x: 0.5, y: 0.42, radius: 0.2, color: AM, from: W(2, 'tổ'), pulse: true}}
      callouts={[{text: 'Cấu trúc tổ ong', at: {x: 0.5, y: 0.42}, box: {x: 0.38, y: 0.62}, t: W(2, 'tổ')}]}
    >
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 800, w: 880, h: 140}}
        kieu="ngang"
        muc={[
          {ico: 'kinhLup', tieuDe: 'DƯỚI KÍNH HIỂN VI', t: W(2, 'kính')},
          {ico: 'khien', tieuDe: 'VÁCH ĐAN CHẮC', t: W(2, 'các') - 0.1},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s3: đường cong độ chắc của xương theo tuổi (sơ đồ 2D, không số trên trục) ---------- */
const Canh3 = ({t}: {t: number}) => {
  const ve = P(t, S(3) + 0.2, W(3, 'Sau') - S(3));
  const dinh = W(3, 'ba');
  const duong = 'M 20 360 C 150 330, 220 70, 320 60 C 450 55, 600 120, 760 190';
  return (
    <Cat t={t} tu={C(3)} den={CE(3)}>
      <CA t={t} src={anh('04-te-bao-pha-cu-xay-moi.png')} coords="anh" start={C(3)} end={CE(3)} from={{scale: 1.2, at: {x: 0.445, y: 0.44}}} to={{scale: 1.3, at: {x: 0.58, y: 0.4}}} dim={0.62} blur={3}>
      <Hien t={t} tu={S(3) + 0.1} style={{position: 'absolute', left: 40, width: 880, top: 380}}>
        <The style={{padding: '24px 28px 20px'}}>
          <div style={{fontWeight: 800, fontSize: 38, color: MAU.ham, marginBottom: 8}}>Độ chắc của xương theo tuổi</div>
          <svg width={824} height={430} viewBox="0 0 824 430">
            <path d="M 20 10 V 390 H 800" stroke="rgba(255,255,255,0.4)" strokeWidth={3} fill="none" />
            <path d={duong} stroke={MAU.ham} strokeWidth={8} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ve} />
            {t >= dinh && (
              <>
                <circle cx={320} cy={60} r={14} fill="#fff" stroke={MAU.ham} strokeWidth={6} />
                <line x1={320} y1={60} x2={320} y2={390} stroke="rgba(255,255,255,0.45)" strokeWidth={3} strokeDasharray="8 8" />
              </>
            )}
            <text x={410} y={416} fill="rgba(255,255,255,0.8)" fontFamily={FONT} fontWeight={700} fontSize={34} textAnchor="middle">
              Tuổi
            </text>
          </svg>
        </The>
      </Hien>
      <Huy t={t} tu={dinh - 0.1} text="~30 TUỔI: CHẮC NHẤT" ico="xuong" top={290} />
      <LuoiChip t={t} cot={1} vung={{x: 40, y: 940, w: 880, h: 120}} kieu="ngang" co={36} muc={[{ico: 'giam', tieuDe: 'SAU ĐÓ: MẤT NHỈNH HƠN XÂY', t: W(3, 'Sau') - 0.1}]} />
      <Nguon t={t} tu={W(3, 'Sau')} den={E(3)} text="Mayo Clinic (Hoa Kỳ)" />
      </CA>
    </Cat>
  );
};

/* ---------- s4: loãng xương là gì, tổ ong thủng dần ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cat = W(4, 'Những') - 0.15;
  return (
    <>
      <Cat t={t} tu={C(4)} den={cat}>
        <CA t={t} src={anh('02-to-ong-xuong-khoe.png')} sangDeu={1.2} coords="anh" start={C(4)} end={cat} from={{scale: 1.1, at: {x: 0.5, y: 0.4}}} to={{scale: 1.3, at: {x: 0.5, y: 0.35}}}>
          <TheChu t={t} tu={W(4, 'Loãng') - 0.05} den={W(4, 'khi') - 0.1} text="LOÃNG XƯƠNG" />
          <LuoiChip
            t={t}
            cot={3}
            vung={{x: 40, y: 840, w: 880, h: 190}}
            co={34}
            muc={[
              {ico: 'giam', tieuDe: 'MẤT QUÁ NHIỀU XƯƠNG', t: W(4, 'mất')},
              {ico: 'xuong', tieuDe: 'LÀM RA QUÁ ÍT XƯƠNG', t: W(4, 'làm')},
              {ico: 'tuanHoan', tieuDe: 'HOẶC CẢ HAI', t: W(4, 'hoặc')},
            ]}
          />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(4)}>
        <CA
          t={t}
          src={anh('03-to-ong-xuong-thung-lo.png')}
          coords="anh"
          start={cat}
          end={CE(4)}
          from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
          to={{scale: 1.17, at: {x: 0.55, y: 0.33}}}
          glow={{x: 0.56, y: 0.3, radius: 0.16, color: DO, from: W(4, 'lỗ') - 0.4, pulse: true}}
          callouts={[{text: 'Xương xốp, rỗng', at: {x: 0.56, y: 0.3}, box: {x: 0.35, y: 0.6}, t: W(4, 'lỗ') - 0.4}]}
        >
          <Huy t={t} tu={cat + 0.1} text="LỖ TRONG XƯƠNG TO DẦN" ico="canhBao" mau={MAU.vang} />
        </CA>
      </Cat>
    </>
  );
};

/* ---------- s5: âm thầm ---------- */
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CA
      t={t}
      src={anh('05-cot-song-khoe.png')} sangDeu={1.75}
      coords="anh"
      start={C(5)}
      end={CE(5)}
      from={{scale: 1.05, at: {x: 0.6, y: 0.3}}}
      to={{scale: 1.3, at: {x: 0.62, y: 0.38}}}
      glow={{x: 0.62, y: 0.4, radius: 0.16, color: DO, from: W(5, 'yếu'), pulse: true}}
    >
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 640, w: 560, h: 420}}
        kieu="ngang"
        co={34}
        muc={[
          {ico: 'canhBao', tieuDe: 'KHÔNG THỂ CẢM THẤY', t: W(5, 'không')},
          {ico: 'xuong', tieuDe: 'XƯƠNG ĐANG YẾU ĐI', t: W(5, 'xương') - 0.1, mau: MAU.do},
          {ico: 'dongHo', tieuDe: 'CĂN BỆNH ÂM THẦM', t: W(5, 'âm') - 0.5},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s6: chỉ biết khi gãy xương; chỗ hay gãy ---------- */
const Canh6 = ({t}: {t: number}) => {
  const cat = W(6, 'hông') - 0.2;
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <Cat t={t} tu={C(6)} den={cat}>
        <CA
          t={t}
          src={anh('06-cot-song-xep-lun.png')}
          coords="anh"
          start={C(6)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.4, y: 0.35}}}
          to={{scale: 1.3, at: {x: 0.38, y: 0.4}}}
          glow={{x: 0.33, y: 0.42, radius: 0.16, color: DO, from: W(6, 'gãy'), pulse: true}}
          callouts={[{text: 'Đốt sống bị lún', at: {x: 0.33, y: 0.42}, box: {x: 0.62, y: 0.55}, t: W(6, 'gãy')}]}
        >
          <Huy t={t} tu={S(6)} text="CHỈ BIẾT KHI GÃY XƯƠNG" ico="canhBao" mau={MAU.vang} />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(6)}>
        <CA
          t={t}
          src={anh('07-khop-hong.png')}
          coords="anh"
          start={cat}
          end={CE(6)}
          from={{scale: 1.08, at: {x: 0.45, y: 0.35}}}
          to={{scale: 1.2, at: {x: 0.35, y: 0.38}}}
          glow={{x: 0.24, y: 0.37, radius: 0.16, color: DO, from: cat, pulse: true}}
          callouts={[{text: 'Xương hông', at: {x: 0.24, y: 0.37}, box: {x: 0.62, y: 0.4}, t: W(6, 'hông')}]}
        >
          <Huy t={t} tu={cat} text="CHỖ HAY GÃY" ico="xuong" />
          <LuoiChip
            t={t}
            cot={3}
            vung={{x: 40, y: 880, w: 880, h: 190}}
            co={34}
            muc={[
              {ico: 'xuong', tieuDe: 'XƯƠNG HÔNG', t: W(6, 'hông')},
              {ico: 'cotSong', tieuDe: 'ĐỐT SỐNG', t: W(6, 'đốt')},
              {ico: 'xuong', tieuDe: 'CỔ TAY', t: W(6, 'cổ')},
            ]}
          />
        </CA>
      </Cat>
    </Cat>
  );
};

/* ---------- s7: số liệu (đoạn nghiêm: không SFX vui, nhạc hạ) ---------- */
const Hang = ({t, tu, y, so, nhan, n, nhoi}: {t: number; tu: number; y: number; so: string; nhan: string; n: number; nhoi: number}) => (
  <Hien t={t} tu={tu} style={{position: 'absolute', left: 40, width: 880, top: y}}>
    <The style={{height: 220, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px'}}>
      <div style={{width: 250, flexShrink: 0}}>
        <div style={{fontWeight: 900, fontSize: 104, lineHeight: 1, color: MAU.ham}}>{so}</div>
        <div style={{fontWeight: 800, fontSize: 38, marginTop: 4}}>{nhan}</div>
      </div>
      <div style={{display: 'flex', gap: 10}}>
        {Array.from({length: n}, (_, i) => (
          <Ico key={i} ten="nguoi" size={n > 3 ? 64 : 84} color={i < nhoi ? MAU.ham : '#ffffff'} width={i < nhoi ? 5 : 3} />
        ))}
      </div>
    </The>
  </Hien>
);
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CA t={t} src={anh('11-nhom-nguoi-lon-tuoi.png')} coords="anh" start={C(7)} end={CE(7)} from={{scale: 1.15, at: {x: 0.5, y: 0.45}}} to={{scale: 1.3, at: {x: 0.5, y: 0.4}}} dim={0.4}>
      <TheChu t={t} tu={W(7, 'từ') - 0.1} den={E(7) + 0.2} text="TỪ 50 TUỔI TRỞ LÊN" />
      <Hang t={t} tu={W(7, 'ba') - 0.1} y={480} so="1/3" nhan="phụ nữ" n={3} nhoi={1} />
      <Hang t={t} tu={W(7, 'năm đàn') - 0.1} y={730} so="1/5" nhan="đàn ông" n={5} nhoi={1} />
      <Nguon t={t} tu={W(7, 'ba') - 0.1} den={E(7)} text="IOF (ước tính toàn cầu)" />
    </CA>
  </Cat>
);

/* ---------- s8: tin tốt ---------- */
const Canh8 = ({t}: {t: number}) => {
  const cat = W(8, 'Tập') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(8)} den={cat}>
        <CA
          t={t}
          src={anh('10-thuc-pham-giau-canxi.png')} sangDeu={1.15}
          coords="anh"
          start={C(8)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.3}}}
          to={{scale: 1.25, at: {x: 0.5, y: 0.3}}}
          callouts={[
            {text: 'Rau xanh', at: {x: 0.45, y: 0.2}, box: {x: 0.3, y: 0.52}, t: W(8, 'thực')},
            {text: 'Sữa', at: {x: 0.82, y: 0.24}, box: {x: 0.66, y: 0.52}, t: W(8, 'canxi')},
            {text: 'Đậu phụ', at: {x: 0.2, y: 0.34}, box: {x: 0.25, y: 0.6}, t: W(8, 'giàu')},
          ]}
        >
          <Huy t={t} tu={S(8)} den={W(8, 'nhiều') - 0.1} text="TIN TỐT" ico="tick" />
          <Huy t={t} tu={W(8, 'nhiều') - 0.1} text="VIỆC LÀM ĐƯỢC" ico="khien" />
          <LuoiChip
            t={t}
            cot={2}
            vung={{x: 40, y: 820, w: 880, h: 140}}
            kieu="ngang"
            muc={[
              {ico: 'tebao', tieuDe: 'THỰC PHẨM GIÀU CANXI', t: W(8, 'Ăn')},
              {ico: 'matTroi', tieuDe: 'VITAMIN D', t: W(8, 'vitamin')},
            ]}
          />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(8)}>
        <CA t={t} src={anh('09-di-bo-buoi-sang.png')} coords="anh" start={cat} end={CE(8)} from={{scale: 1.05, at: {x: 0.5, y: 0.3}}} to={{scale: 1.3, at: {x: 0.5, y: 0.32}}}>
          <Huy t={t} tu={cat + 0.1} text="TẬP CHỊU LỰC, TĂNG SỨC CƠ" ico="diBo" />
          <LuoiChip
            t={t}
            cot={3}
            vung={{x: 40, y: 860, w: 880, h: 190}}
            co={34}
            muc={[
              {ico: 'diBo', tieuDe: 'ĐI BỘ', t: W(8, 'đi')},
              {ico: 'thuocLa', tieuDe: 'KHÔNG HÚT THUỐC', t: W(8, 'Không'), gach: true, mau: MAU.do},
              {ico: 'ly', tieuDe: 'HẠN CHẾ RƯỢU BIA', t: W(8, 'rượu') - 0.3},
            ]}
          />
        </CA>
      </Cat>
    </>
  );
};

/* ---------- s9: nhóm nguy cơ ---------- */
const Canh9 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(9)} den={CE(9)}>
    <CA t={t} src={anh('11-nhom-nguoi-lon-tuoi.png')} coords="anh" start={C(9)} end={CE(9)} from={{scale: 1.3, at: {x: 0.55, y: 0.4}}} to={{scale: 1.12, at: {x: 0.45, y: 0.5}}} dim={0.45}>
      <Huy t={t} tu={S(9)} text="NHÓM NGUY CƠ CAO HƠN" ico="canhBao" mau={MAU.vang} />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 400, w: 880, h: 560}}
        kieu="ngang"
        co={34}
        muc={[
          {ico: 'lich', tieuDe: 'NGƯỜI LỚN TUỔI', t: W(9, 'lớn')},
          {ico: 'nguoi', tieuDe: 'PHỤ NỮ SAU MÃN KINH', t: W(9, 'phụ')},
          {ico: 'nguoiGay', tieuDe: 'NGƯỜI GẦY', t: W(9, 'gầy')},
          {ico: 'thuocLa', tieuDe: 'HÚT THUỐC', t: W(9, 'hút')},
          {ico: 'ly', tieuDe: 'RƯỢU BIA NHIỀU', t: W(9, 'uống')},
          {ico: 'ghe', tieuDe: 'ÍT VẬN ĐỘNG', t: W(9, 'ít')},
        ]}
      />
      <LuoiChip t={t} cot={1} vung={{x: 140, y: 1000, w: 640, h: 110}} kieu="ngang" co={38} muc={[{ico: 'bacSi', tieuDe: 'HỎI BÁC SĨ', t: W(9, 'Hỏi') - 0.1}]} />
    </CA>
  </Cat>
);

/* ---------- s10: đo mật độ xương ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CA
      t={t}
      src={anh('08-may-do-mat-do-xuong.png')} sangDeu={1.1}
      coords="anh"
      start={C(10)}
      end={CE(10)}
      from={{scale: 1.0, at: {x: 0.5, y: 0.35}}}
      to={{scale: 1.3, at: {x: 0.5, y: 0.34}}}
      glow={{x: 0.5, y: 0.33, radius: 0.16, color: AM, from: W(10, 'đo'), pulse: true}}
      callouts={[{text: 'Máy đo mật độ xương', at: {x: 0.5, y: 0.33}, box: {x: 0.4, y: 0.6}, t: W(10, 'đo')}]}
    >
      <LuoiChip
        t={t}
        cot={3}
        vung={{x: 40, y: 840, w: 880, h: 190}}
        co={34}
        muc={[
          {ico: 'bacSi', tieuDe: 'BÁC SĨ CÓ THỂ CHO LÀM', t: W(10, 'bác')},
          {ico: 'xuong', tieuDe: 'ĐO MẬT ĐỘ XƯƠNG', t: W(10, 'đo')},
          {ico: 'kinhLup', tieuDe: 'MỘT LẦN QUÉT', t: W(10, 'một')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s11: dấu hiệu thì đi khám ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CA t={t} src={anh('06-cot-song-xep-lun.png')} sangDeu={1.9} coords="anh" start={C(11)} end={CE(11)} from={{scale: 1.1, at: {x: 0.48, y: 0.475}}} to={{scale: 1.3, at: {x: 0.42, y: 0.45}}} dim={0.4} blur={2}>
    <DanhSachTick
      t={t}
      tieuDe="Hãy đi khám nếu"
      x={40}
      y={400}
      w={880}
      co={38}
      dong={[
        {text: 'Đau lưng không đỡ sau vài tuần', t: W(11, 'Đau')},
        {text: 'Lưng còng dần', t: W(11, 'lưng còng')},
        {text: 'Thấy mình thấp đi', t: W(11, 'thấy')},
      ]}
    />
    <Huy t={t} tu={W(11, 'hãy') - 0.1} text="ĐI KHÁM" ico="bacSi" top={880} />
    </CA>
  </Cat>
);

/* ---------- s12: kết ---------- */
const Canh12 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(12)} den={CE(12)}>
    <CA t={t} src={anh('01-xuong-dui-cat-doc.png')} coords="anh" start={C(12)} end={E(12)} hetCanh={E(12) + 0.5} from={{scale: 1.3, at: {x: 0.55, y: 0.25}}} to={{scale: 1.0, at: {x: 0.5, y: 0.4}}} glow={{x: 0.7, y: 0.12, radius: 0.3, color: AM, from: C(12), pulse: true}}>
    <Cat t={t} tu={C(12)} den={E(12) + 0.45}>
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 700, w: 880, h: 250}}
        kieu="ngang"
        co={38}
        muc={[
          {ico: 'tebao', tieuDe: 'XƯƠNG LÀ MÔ SỐNG', t: W(12, 'Xương')},
          {ico: 'tick', tieuDe: 'CHĂM XƯƠNG KHÔNG BAO GIỜ QUÁ SỚM', t: W(12, 'chăm') - 0.1},
        ]}
      />
      <Hien t={t} tu={W(12, 'Follow') - 0.1} style={{position: 'absolute', left: 140, top: 1000, width: 640, display: 'flex', justifyContent: 'center'}}>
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
  </>
);
