/* Các cảnh của V049 "Viêm ruột thừa: vì sao đau bụng phải?" (khuôn lai: ảnh AI + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một khối trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts. Toạ độ nhãn/glow (coords="anh") là phân số của file ảnh 1024x1536;
   hộp nhãn `box` là phân số khung. Ảnh 01 và 07: bên phải của người bệnh nằm ở NỬA TRÁI khung (nhìn thẳng từ phía trước), nên điểm đau ở x≈0.25.
   Vùng an toàn Reels (src/common/layout.ts): hình quan trọng y 250–1150, phụ đề 1150–1300, lề phải 160. Huy hiệu ở y≈290, thanh bước y≈392, thẻ 2D từ y≈470. */
import {Cat, Hien, MAU, TheChu} from '../../src/common/khuon-lai';
import {LopPhu, MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {CA, Huy, Ico, LuoiChip} from './chung';
import {anh, C, CE, E, S, W} from './moc';

const AM = 'rgba(255,190,70,0.8)';
const DO = 'rgba(255,60,50,0.75)';
const NAU = 'rgba(190,110,40,0.85)';
const AM_DAC = '#FFB347';

/** Thanh bốn bước (tắc, sưng, đau quanh rốn, đau dời chỗ): bước hiện tại sáng, bước đã qua viền vàng */
const ThanhBuoc = ({t, tu, den, buoc}: {t: number; tu: number; den: number; buoc: number}) => (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: 0, right: 0, top: 392, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
    <div style={{display: 'flex', alignItems: 'center', background: 'rgba(26,5,10,0.7)', borderRadius: 999, padding: '8px 22px', gap: 0}}>
      {[1, 2, 3, 4].map((n) => (
        <div key={n} style={{display: 'flex', alignItems: 'center'}}>
          <div style={{width: 54, height: 54, borderRadius: '50%', border: `3px solid ${n <= buoc ? MAU.ham : 'rgba(255,255,255,0.35)'}`, background: n === buoc ? MAU.ham : 'transparent', color: n === buoc ? '#3a0a12' : n < buoc ? MAU.ham : 'rgba(255,255,255,0.5)', fontFamily: FONT, fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
          {n < 4 && <div style={{width: 42, height: 4, background: n < buoc ? MAU.ham : 'rgba(255,255,255,0.3)'}} />}
        </div>
      ))}
    </div>
  </Hien>
);

/* ---------- s1: đau quanh rốn rồi dồn xuống bụng dưới bên phải ---------- */
const Canh1 = ({t}: {t: number}) => {
  const cat = W(1, 'dồn') - 0.3;
  return (
    <>
      <Cat t={t} tu={C(1)} den={cat}>
        <CA
          t={t}
          src={anh('01-than-nguoi-dau-bung.png')}
          coords="anh"
          start={0}
          end={cat}
          moDau
          from={{scale: 1.05, at: {x: 0.5, y: 0.5}}}
          to={{scale: 1.2, at: {x: 0.45, y: 0.58}}}
          glow={{x: 0.5, y: 0.56, radius: 0.16, color: AM, from: 0.1, pulse: true}}
          callouts={[{text: 'Quanh rốn', at: {x: 0.5, y: 0.56}, box: {x: 0.72, y: 0.5}, t: Math.max(W(1, 'quanh'), 2.0)}]}
        >
          <MoDauManh t={t} text="Đau từ rốn dồn xuống bụng phải: vì sao?" />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(1)}>
        <CA
          t={t}
          src={anh('01-than-nguoi-dau-bung.png')}
          coords="anh"
          start={cat}
          end={CE(1)}
          from={{scale: 1.2, at: {x: 0.45, y: 0.58}}}
          to={{scale: 1.32, at: {x: 0.3, y: 0.62}}}
          glow={{x: 0.26, y: 0.62, radius: 0.14, color: DO, from: cat, pulse: true}}
          callouts={[{text: 'Bụng dưới bên phải', at: {x: 0.26, y: 0.62}, box: {x: 0.6, y: 0.56}, t: W(1, 'bụng dưới')}]}
          flows={[{from: {x: 0.5, y: 0.56}, to: {x: 0.27, y: 0.62}, t: cat + 0.3, cong: -0.25, color: AM_DAC}]}
        />
      </Cat>
      <Cat t={t} tu={C(1)} den={CE(1)}>
        <LopPhu t={t} den={CE(1)}>
          <Huy t={t} tu={2.1} text="RỐN → BỤNG PHẢI" ico="giam" />
          <LuoiChip t={t} cot={1} vung={{x: 40, y: 470, w: 880, h: 110}} kieu="ngang" muc={[{ico: 'dongHo', tieuDe: 'VÀI GIỜ SAU: DỒN XUỐNG PHẢI', t: Math.max(W(1, 'vài'), 2.1)}]} />
        </LopPhu>
      </Cat>
    </>
  );
};

/* ---------- s2: ruột thừa ở đâu ---------- */
const Canh2 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(2)} den={CE(2)}>
    <CA
      t={t}
      src={anh('02-ruot-thua-vi-tri.png')} sangDeu={0.9}
      coords="anh"
      start={C(2)}
      end={CE(2)}
      from={{scale: 1.1, at: {x: 0.4, y: 0.6}}}
      to={{scale: 1.3, at: {x: 0.3, y: 0.72}}}
      glow={{x: 0.27, y: 0.8, radius: 0.1, color: AM, from: W(2, 'Ruột thừa'), pulse: true}}
      callouts={[
        {text: 'Ruột thừa', at: {x: 0.27, y: 0.8}, box: {x: 0.66, y: 0.52}, t: W(2, 'Ruột thừa')},
        {text: 'Ruột già', at: {x: 0.12, y: 0.52}, box: {x: 0.56, y: 0.36}, t: W(2, 'ruột già'), end: W(2, 'ở')},
      ]}
    >
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 330, w: 880, h: 100}}
        kieu="ngang"
        muc={[
          {ico: 'ongNho', tieuDe: 'ỐNG NHỎ CỠ NGÓN TAY', t: W(2, 'ống')},
          {ico: 'dauBung', tieuDe: 'DƯỚI BÊN PHẢI BỤNG', t: W(2, 'ở')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s3: bước 1, tắc ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CA
      t={t}
      src={anh('03-tac-ruot-thua.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.35, at: {x: 0.4, y: 0.42}}}
      glow={{x: 0.35, y: 0.4, radius: 0.12, color: NAU, from: W(3, 'cục') - 0.2, pulse: true}}
      callouts={[{text: 'Cục phân cứng', at: {x: 0.35, y: 0.4}, box: {x: 0.68, y: 0.38}, t: W(3, 'cục')}]}
    >
      <Huy t={t} tu={S(3) + 0.1} text="BƯỚC 1 · TẮC" ico="canhBao" mau={MAU.vang} />
      <ThanhBuoc t={t} tu={S(3) + 0.2} den={CE(3)} buoc={1} />
      <LuoiChip t={t} cot={1} vung={{x: 40, y: 490, w: 700, h: 100}} kieu="ngang" muc={[{ico: 'khien', tieuDe: 'LỐI VÀO BỊ CHẶN', t: W(3, 'chặn')}]} />
    </CA>
  </Cat>
);

/* ---------- s4: bước 2, sưng và nhiễm trùng ---------- */
const Canh4 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(4)} den={CE(4)}>
    <CA
      t={t}
      src={anh('04-ruot-thua-sung-viem.png')}
      coords="anh"
      start={C(4)}
      end={CE(4)}
      from={{scale: 1.0, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.25, at: {x: 0.6, y: 0.62}}}
      glow={{x: 0.63, y: 0.67, radius: 0.22, color: 'rgba(255,50,50,0.55)', from: S(4) + 0.2, pulse: true}}
      callouts={[{text: 'Ruột thừa sưng', at: {x: 0.63, y: 0.6}, box: {x: 0.3, y: 0.52}, t: W(4, 'viêm')}]}
    >
      <Huy t={t} tu={S(4) + 0.1} text="BƯỚC 2 · SƯNG, NHIỄM TRÙNG" ico="nhiemTrung" mau={MAU.vang} />
      <ThanhBuoc t={t} tu={S(4) + 0.2} den={CE(4)} buoc={2} />
      <LuoiChip
        t={t}
        cot={3}
        vung={{x: 40, y: 480, w: 880, h: 190}}
        muc={[
          {ico: 'nhiemTrung', tieuDe: 'VI KHUẨN SINH SÔI', t: W(4, 'Vi')},
          {ico: 'dauBung', tieuDe: 'VIÊM, SƯNG CĂNG', t: W(4, 'viêm')},
          {ico: 'apLuc', tieuDe: 'ÁP LỰC TĂNG DẦN', t: W(4, 'áp')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s5: bước 3, đau quanh rốn ---------- */
const Canh5 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(5)} den={CE(5)}>
    <CA
      t={t}
      src={anh('05-dau-quanh-ron.png')}
      coords="anh"
      start={C(5)}
      end={CE(5)}
      from={{scale: 1.05, at: {x: 0.5, y: 0.35}}}
      to={{scale: 1.25, at: {x: 0.5, y: 0.6}}}
      glow={{x: 0.52, y: 0.57, radius: 0.3, color: AM, from: S(5) + 0.6, pulse: true}}
      callouts={[{text: 'Quanh rốn', at: {x: 0.52, y: 0.57}, box: {x: 0.74, y: 0.55}, t: W(5, 'quanh') - 0.2}]}
    >
      <Huy t={t} tu={S(5) + 0.1} text="BƯỚC 3 · ĐAU QUANH RỐN" ico="dauBung" mau={MAU.vang} />
      <ThanhBuoc t={t} tu={S(5) + 0.2} den={CE(5)} buoc={3} />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 480, w: 880, h: 100}}
        kieu="ngang"
        muc={[
          {ico: 'thanKinh', tieuDe: 'THẦN KINH BÁO MƠ HỒ', t: W(5, 'Thần')},
          {ico: 'dauHoi', tieuDe: 'KHÔNG CHỈ RA ĐƯỢC CHỖ', t: W(5, 'không chỉ')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s6: bước 4, đau dời chỗ (ảnh 06 rồi ảnh 07) ---------- */
const Canh6 = ({t}: {t: number}) => {
  const cat = W(6, 'Giờ') - 0.15;
  return (
    <Cat t={t} tu={C(6)} den={CE(6)}>
      <Cat t={t} tu={C(6)} den={cat}>
        <CA
          t={t}
          src={anh('06-dau-lan-phuc-mac.png')} sangDeu={0.95}
          coords="anh"
          start={C(6)}
          end={cat}
          from={{scale: 1.05, at: {x: 0.5, y: 0.5}}}
          to={{scale: 1.3, at: {x: 0.47, y: 0.6}}}
          glow={{x: 0.47, y: 0.63, radius: 0.12, color: AM, from: W(6, 'màng') - 0.2, pulse: true}}
          callouts={[{text: 'Chạm màng lót thành bụng', at: {x: 0.47, y: 0.63}, box: {x: 0.5, y: 0.45}, t: W(6, 'màng')}]}
        >
          <LuoiChip t={t} cot={1} vung={{x: 40, y: 560, w: 880, h: 100}} kieu="ngang" muc={[{ico: 'thanKinh', tieuDe: 'THẦN KINH ĐỊNH VỊ CHÍNH XÁC', t: W(6, 'thần')}]} />
        </CA>
      </Cat>
      <Cat t={t} tu={cat} den={CE(6)}>
        <CA
          t={t}
          src={anh('07-dau-bung-phai-duoi.png')} sangDeu={0.95}
          coords="anh"
          start={cat}
          end={CE(6)}
          from={{scale: 1.1, at: {x: 0.4, y: 0.6}}}
          to={{scale: 1.35, at: {x: 0.28, y: 0.66}}}
          glow={{x: 0.23, y: 0.66, radius: 0.12, color: DO, from: cat, pulse: true}}
          callouts={[{text: 'Bụng dưới bên phải', at: {x: 0.23, y: 0.66}, box: {x: 0.62, y: 0.56}, t: W(6, 'bụng dưới')}]}
        >
          <LuoiChip
            t={t}
            cot={2}
            vung={{x: 40, y: 560, w: 880, h: 100}}
            kieu="ngang"
            muc={[
              {ico: 'giam', tieuDe: 'RÕ VÀ TĂNG DẦN', t: W(6, 'rõ')},
              {ico: 'ho', tieuDe: 'HO CŨNG ĐAU HƠN', t: W(6, 'Ho')},
            ]}
          />
        </CA>
      </Cat>
      <LopPhu t={t} den={CE(6)}>
        <Huy t={t} tu={S(6) + 0.1} text="BƯỚC 4 · ĐAU DỜI CHỖ" ico="dauBung" mau={MAU.vang} />
        <ThanhBuoc t={t} tu={S(6) + 0.2} den={CE(6)} buoc={4} />
      </LopPhu>
    </Cat>
  );
};

/* ---------- s7: dấu hiệu kèm theo (thẻ 2D trên nền ảnh mờ) ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CA t={t} src={anh('02-ruot-thua-vi-tri.png')} sangDeu={0.95} coords="anh" start={C(7)} end={CE(7)} from={{scale: 1.5, at: {x: 0.6, y: 0.35}}} to={{scale: 1.3, at: {x: 0.5, y: 0.5}}} dim={0.5} blur={3}>
      <Huy t={t} tu={S(7)} text="KÈM THEO" ico="canhBao" mau={MAU.vang} />
      <LuoiChip
        t={t}
        cot={3}
        vung={{x: 40, y: 560, w: 880, h: 220}}
        muc={[
          {ico: 'buonNon', tieuDe: 'BUỒN NÔN', t: W(7, 'buồn')},
          {ico: 'chanAn', tieuDe: 'CHÁN ĂN', t: W(7, 'chán')},
          {ico: 'nhietKe', tieuDe: 'SỐT NHẸ', t: W(7, 'sốt')},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s8: đừng chờ (đoạn nghiêm: không SFX vui, nhạc hạ ở "vỡ") ---------- */
const Canh8 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(8)} den={CE(8)}>
    <CA
      t={t}
      src={anh('07-dau-bung-phai-duoi.png')} sangDeu={0.95}
      coords="anh"
      start={C(8)}
      end={CE(8)}
      from={{scale: 1.2, at: {x: 0.35, y: 0.62}}}
      to={{scale: 1.4, at: {x: 0.3, y: 0.66}}}
      glow={{x: 0.23, y: 0.66, radius: 0.16, color: DO, from: C(8), pulse: true}}
    >
      <Huy t={t} tu={W(8, 'Đừng') - 0.1} den={W(8, 'Chậm') - 0.5} text="ĐỪNG CHỜ" ico="canhBao" mau={MAU.do} />
      <Huy t={t} tu={W(8, 'Tin') - 0.05} den={CE(8)} text="TIN TỐT" ico="tick" />
      {/* thẻ cảnh báo tắt hẳn trước khi nhóm thẻ tin tốt hiện ở cùng chỗ */}
      <Hien t={t} tu={W(8, 'lan')} den={W(8, 'Tin') - 0.1} style={{position: 'absolute', inset: 0}}>
        <LuoiChip t={t} cot={1} vung={{x: 40, y: 470, w: 880, h: 100}} kieu="ngang" muc={[{ico: 'nhiemTrung', tieuDe: 'NHIỄM TRÙNG LAN VÀO Ổ BỤNG', t: W(8, 'lan'), mau: MAU.do}]} hetLuc={W(8, 'Tin') - 0.1} />
      </Hien>
      <Cat t={t} tu={W(8, 'Tin') - 0.1} den={CE(8)}>
        <LuoiChip
          t={t}
          cot={1}
          vung={{x: 40, y: 470, w: 880, h: 220}}
          kieu="ngang"
          muc={[
            {ico: 'khien', tieuDe: 'KHÁM SỚM · ĐIỀU TRỊ NHANH', t: W(8, 'khám')},
            {ico: 'tick', tieuDe: 'PHÒNG ĐƯỢC PHẦN LỚN BIẾN CHỨNG', t: W(8, 'phòng')},
          ]}
        />
      </Cat>
    </CA>
  </Cat>
);

/* ---------- s9: việc nên làm, đi cấp cứu, gọi 115 ---------- */
const Canh9 = ({t}: {t: number}) => {
  const goi = W(9, 'gọi') - 0.2;
  return (
    <Cat t={t} tu={C(9)} den={CE(9)}>
      <CA
        t={t}
        src={anh('08-cap-cuu-dem.png')}
        coords="anh"
        start={C(9)}
        end={CE(9)}
        from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
        to={{scale: 1.3, at: {x: 0.5, y: 0.46}}}
        callouts={[{text: 'Cơ sở cấp cứu', at: {x: 0.5, y: 0.45}, box: {x: 0.7, y: 0.48}, t: W(9, 'cơ sở')}]}
      >
        <Huy t={t} tu={S(9)} den={goi - 0.1} text="VIỆC NÊN LÀM" ico="tick" />
        <TheChu t={t} tu={goi} den={W(10, 'tự') - 0.3} text="GỌI 115" />
        <LuoiChip
          t={t}
          cot={1}
          vung={{x: 40, y: 470, w: 880, h: 330}}
          kieu="ngang"
          muc={[
            {ico: 'dauBung', tieuDe: 'ĐAU BỤNG DƯỚI PHẢI TĂNG DẦN', t: W(9, 'đau bụng')},
            {ico: 'nhietKe', tieuDe: 'KÈM SỐT HOẶC BUỒN NÔN', t: W(9, 'kèm')},
            {ico: 'xeCapCuu', tieuDe: 'ĐẾN CƠ SỞ CẤP CỨU NGAY', t: W(9, 'hãy'), mau: MAU.do},
          ]}
          hetLuc={goi}
        />
      </CA>
    </Cat>
  );
};

/* ---------- s10: việc không nên làm (dấu chặn 2D) ---------- */
const Canh10 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(10)} den={CE(10)}>
    <CA
      t={t}
      src={anh('09-khong-chuom-khong-thuoc.png')}
      coords="anh"
      start={C(10)}
      end={CE(10)}
      from={{scale: 1.0, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.2, at: {x: 0.5, y: 0.5}}}
      callouts={[
        {text: 'Tấm chườm điện', at: {x: 0.37, y: 0.41}, box: {x: 0.3, y: 0.5}, t: W(10, 'chườm')},
        {text: 'Thuốc giảm đau', at: {x: 0.83, y: 0.42}, box: {x: 0.64, y: 0.56}, t: W(10, 'thuốc giảm')},
      ]}
    >
      <TheChu t={t} tu={W(10, 'tự') - 0.25} den={W(10, 'chờ') + 0.5} text="KHÔNG CHƯỜM · KHÔNG TỰ UỐNG THUỐC" />
      <Huy t={t} tu={W(10, 'che') - 0.1} text="THUỐC GIẢM ĐAU CHE DẤU HIỆU" ico="canhBao" mau={MAU.vang} top={430} />
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 545, w: 880, h: 300}}
        kieu="ngang"
        muc={[
          {ico: 'suoiAm', tieuDe: 'KHÔNG CHƯỜM NÓNG', t: W(10, 'chườm'), gach: true, mau: MAU.do},
          {ico: 'thuoc', tieuDe: 'KHÔNG TỰ UỐNG THUỐC GIẢM ĐAU', t: W(10, 'tự'), gach: true, mau: MAU.do},
          {ico: 'thuoc', tieuDe: 'KHÔNG THUỐC NHUẬN TRÀNG', t: W(10, 'nhuận'), gach: true, mau: MAU.do},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s11: điều trị, bác sĩ quyết định ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CA t={t} src={anh('10-dung-cu-phau-thuat.png')} sangDeu={0.8} coords="anh" start={C(11)} end={CE(11)} from={{scale: 1.0, at: {x: 0.5, y: 0.5}}} to={{scale: 1.2, at: {x: 0.5, y: 0.6}}}>
      <Huy t={t} tu={S(11) + 0.1} text="ĐIỀU TRỊ" ico="bacSi" />
      <LuoiChip
        t={t}
        cot={2}
        vung={{x: 40, y: 480, w: 880, h: 280}}
        kieu="ngang"
        muc={[
          {ico: 'dao', tieuDe: 'THƯỜNG LÀ CẮT RUỘT THỪA', t: W(11, 'phẫu')},
          {ico: 'ongTiem', tieuDe: 'KÈM KHÁNG SINH', t: W(11, 'kèm')},
          {ico: 'thuoc', tieuDe: 'CA NHẸ: CÓ THỂ CHỈ KHÁNG SINH', t: W(11, 'ca nhẹ')},
          {ico: 'bacSi', tieuDe: 'BÁC SĨ QUYẾT ĐỊNH', t: W(11, 'bác sĩ'), mau: MAU.vang},
        ]}
      />
    </CA>
  </Cat>
);

/* ---------- s12: kết ---------- */
const Canh12 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(12)} den={CE(12)}>
    <CA t={t} src={anh('01-than-nguoi-dau-bung.png')} coords="anh" start={C(12)} end={E(12)} hetCanh={E(12) + 0.2} from={{scale: 1.3, at: {x: 0.3, y: 0.62}}} to={{scale: 1.0, at: {x: 0.5, y: 0.5}}} glow={{x: 0.26, y: 0.62, radius: 0.14, color: DO, from: C(12), pulse: true}}>
      <LuoiChip
        t={t}
        cot={1}
        vung={{x: 40, y: 480, w: 880, h: 220}}
        kieu="ngang"
        muc={[
          {ico: 'dauBung', tieuDe: 'ĐAU TỪ RỐN DỒN XUỐNG BỤNG PHẢI', t: W(12, 'đau')},
          {ico: 'xeCapCuu', tieuDe: 'TÍN HIỆU NÊN ĐI KHÁM NGAY', t: W(12, 'tín'), mau: MAU.do},
        ]}
      />
      <Hien t={t} tu={W(12, 'Follow') - 0.1} style={{position: 'absolute', left: 140, top: 800, width: 640, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, background: 'rgba(26,5,10,0.86)', border: `3px solid ${MAU.ham}`, borderRadius: 999, padding: '10px 36px 10px 20px', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#fff'}}>
          <Ico ten="chiaSe" size={52} color={MAU.ham} />
          FOLLOW ĐỂ HIỂU THÊM
        </div>
      </Hien>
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
