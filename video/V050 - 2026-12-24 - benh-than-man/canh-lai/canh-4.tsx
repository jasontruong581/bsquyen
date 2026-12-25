/* V050, chương 4 (Chẩn đoán: hai xét nghiệm). Thước eGFR (c4-3), thước UACR (c4-5), bảng giai đoạn rút gọn (c4-6) và đường xu hướng (c4-9) vẽ bằng SVG/div,
   chồng lên ảnh AI. Chỉ nêu mốc nguồn đã có: eGFR 60 và 15, UACR 30 mg/g, giai đoạn 1 đến 5 (giai đoạn 5 dưới 15), ba mức albumin. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {Hien, LuoiThe, MAU, Nguon, Vien} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {TheNhe, ThuocDo, TieuDe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {S, W} from './moc';
import {Chuong, IMG, Phan} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.6)';
const XANH_LA = 'rgba(79,184,128,0.92)';
const VANG = 'rgba(236,178,56,0.92)';
const DO = 'rgba(214,72,66,0.92)';

const Buoc = ({t, tu, x, y, w, icon, text, phu}: {t: number; tu: number; x: number; y: number; w: number; icon: string; text: string; phu?: string}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
    <TheNhe sang style={{padding: '26px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center'}}>
      <BieuTuong ten={icon} size={110} color={MAU.ham} />
      <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.2}}>{text}</div>
      {phu && <div style={{fontWeight: 500, fontSize: 30, color: 'rgba(255,255,255,0.85)'}}>{phu}</div>}
    </TheNhe>
  </Hien>
);

const Mui = ({t, tu, x, y}: {t: number; tu: number; x: number; y: number}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y}}>
    <BieuTuong ten="nutChiSe" size={90} color="#fff" width={5} />
  </Hien>
);

/** Bảng giai đoạn rút gọn: 5 cột eGFR x 3 hàng albumin, màu đậm dần theo nguy cơ. Không nêu các mốc giữa. */
const BangGiaiDoan = ({t}: {t: number}) => {
  const tuCot = W('c4-6', 'năm');
  const tuHang = W('c4-6', 'albumin');
  const tuO = W('c4-6', 'ba');
  const mauO = (c: number, r: number) => [XANH_LA, 'rgba(160,190,70,0.92)', VANG, 'rgba(232,130,52,0.92)', DO, 'rgba(150,34,48,0.95)', 'rgba(110,20,38,0.95)'][c + r];
  const x0 = 120;
  const y0 = 170;
  const wH = 310; // cột nhãn hàng
  const wC = 262;
  const hH = 120;
  const hR = 150;
  return (
    <>
      <Hien t={t} tu={S('c4-6') + 0.1} dy={0} style={{position: 'absolute', left: 90, top: 140, width: 1740, height: 700}}>
        <TheNhe style={{width: '100%', height: '100%'}}>{null}</TheNhe>
      </Hien>
      {Array.from({length: 5}, (_, c) => {
        const tt = tuCot + c * 0.35;
        const vao = P(t, tt, 0.4);
        const sub = c === 0 ? {text: 'còn tốt', t: W('c4-6', 'còn')} : c === 4 ? {text: 'dưới 15', t: W('c4-6', 'dưới')} : null;
        return (
          <div key={c} style={{position: 'absolute', left: x0 + wH + c * wC, top: y0, width: wC - 12, height: hH, opacity: vao, transform: `translateY(${(1 - vao) * 20}px)`, background: 'rgba(255,255,255,0.12)', borderRadius: 18, border: '3px solid rgba(255,255,255,0.35)', fontFamily: FONT, color: '#fff', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            <div style={{fontWeight: 800, fontSize: 34, lineHeight: 1.15}}>Giai đoạn {c + 1}</div>
            {sub && <div style={{fontWeight: 700, fontSize: 30, color: MAU.ham, opacity: P(t, sub.t, 0.3)}}>{sub.text}</div>}
          </div>
        );
      })}
      <Hien t={t} tu={tuCot} dy={0} style={{position: 'absolute', left: x0, top: y0, width: wH - 16, height: hH, fontFamily: FONT, color: MAU.ham, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', lineHeight: 1.2}}>Mức lọc eGFR →</Hien>
      {Array.from({length: 3}, (_, r) => {
        const vao = P(t, tuHang + r * 0.5, 0.4);
        return (
          <div key={r} style={{position: 'absolute', left: x0, top: y0 + hH + 16 + r * (hR + 12), width: wH - 16, height: hR, opacity: vao, transform: `translateX(${(1 - vao) * -30}px)`, background: 'rgba(255,255,255,0.12)', borderRadius: 18, border: '3px solid rgba(255,255,255,0.35)', fontFamily: FONT, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontWeight: 800, fontSize: 32, lineHeight: 1.2}}>
            Albumin<br />mức {r + 1}
          </div>
        );
      })}
      {Array.from({length: 3}, (_, r) =>
        Array.from({length: 5}, (_, c) => {
          const vao = P(t, tuO + (r * 5 + c) * 0.09, 0.4);
          if (vao <= 0) return null;
          return <div key={`${r}-${c}`} style={{position: 'absolute', left: x0 + wH + c * wC, top: y0 + hH + 16 + r * (hR + 12), width: wC - 12, height: hR, borderRadius: 18, background: mauO(c, r), opacity: vao, transform: `scale(${0.85 + 0.15 * vao})`, boxShadow: '0 6px 20px rgba(0,0,0,0.35)'}} />;
        })
      )}
      <Hien t={t} tu={tuO + 1.8} dy={0} style={{position: 'absolute', left: x0, top: 776, width: 1700}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, color: '#fff', fontWeight: 700, fontSize: 32}}>
          <span>Nguy cơ thấp</span>
          <div style={{flex: 1, height: 22, borderRadius: 11, background: `linear-gradient(90deg, ${XANH_LA}, rgba(236,178,56,0.92), ${DO}, rgba(110,20,38,0.95))`}} />
          <span>Nguy cơ cao</span>
        </div>
      </Hien>
    </>
  );
};

export const Canh4 = ({t}: {t: number}) => (
  <>
    <Phan
      t={t}
      id="c4-1"
      src={IMG.xetNghiem}
      from={{scale: 1.2, at: {x: 0.55, y: 0.4}}}
      to={{scale: 1.6, at: {x: 0.6, y: 0.4}}}
      callouts={[
        {text: 'Xét nghiệm máu', at: {x: 0.42, y: 0.4}, box: {x: 0.2, y: 0.68}, t: W('c4-1', 'xét')},
        {text: 'Xét nghiệm nước tiểu', at: {x: 0.8, y: 0.36}, box: {x: 0.78, y: 0.7}, t: W('c4-1', 'xét', 1)},
      ]}
    >
      <Chuong t={t} id="c4-1" so={4} />
      <Nguon t={t} tu={S('c4-1') + 1} text="Dịch vụ Y tế Quốc gia Anh (NHS)" />
    </Phan>

    <Phan t={t} id="c4-2" src={IMG.xetNghiem} from={{scale: 1.9, at: {x: 0.45, y: 0.38}}} to={{scale: 1.9, at: {x: 0.6, y: 0.4}}}>
      <TieuDe t={t} tu={S('c4-2') + 0.1} text="Xét nghiệm thứ nhất: eGFR, mức lọc cầu thận ước tính" top={150} co={46} />
      <Buoc t={t} tu={W('c4-2', 'lấy')} x={90} y={330} w={520} icon="giot" text="Lấy một mẫu máu" />
      <Mui t={t} tu={W('c4-2', 'đo')} x={700} y={470} />
      <Buoc t={t} tu={W('c4-2', 'đo')} x={700} y={330} w={520} icon="ongNghiem" text="Đo creatinine" />
      <Mui t={t} tu={W('c4-2', 'tính')} x={1300} y={470} />
      <Buoc t={t} tu={W('c4-2', 'tính')} x={1310} y={330} w={520} icon="mayDoDuong" text="Tính ra mức lọc" phu="eGFR" />
    </Phan>

    <Phan t={t} id="c4-3" src={IMG.cauThan} from={{scale: 1.15, at: {x: 0.5, y: 0.4}}} to={{scale: 1.35, at: {x: 0.5, y: 0.45}}}>
      <TieuDe t={t} tu={S('c4-3') + 0.1} text="eGFR cho biết thận đang lọc máu tốt đến đâu" top={150} co={50} />
      <ThuocDo
        t={t}
        x={160}
        y={450}
        w={1600}
        h={100}
        co={42}
        doan={[
          {tu: 0, den: 0.2, mau: DO, nhan: 'Suy thận', phu: 'từ 15 trở xuống', t: W('c4-3', 'từ', 1)},
          {tu: 0.2, den: 0.55, mau: VANG, nhan: 'Có thể là bệnh thận', phu: 'dưới 60', t: W('c4-3', 'dưới')},
          {tu: 0.55, den: 1, mau: XANH_LA, nhan: 'Trong giới hạn bình thường', phu: 'từ 60 trở lên', t: W('c4-3', 'từ')},
        ]}
        moc={[
          {v: 0.55, nhan: '60', t: W('c4-3', 'từ')},
          {v: 0.2, nhan: '15', t: W('c4-3', 'từ', 1)},
        ]}
        con={{tuV: 0.9, denV: 0.07, t0: W('c4-3', 'từ'), dai: W('c4-3', 'từ', 1) + 2.4 - W('c4-3', 'từ')}}
      />
      <Nguon t={t} tu={W('c4-3', 'Theo')} text="NIDDK (NIH); thước không vẽ đúng tỉ lệ" />
    </Phan>

    <Phan
      t={t}
      id="c4-4"
      src={IMG.albumin}
      from={{scale: 1.4, at: {x: 0.3, y: 0.3}}}
      to={{scale: 1.6, at: {x: 0.65, y: 0.38}}}
      glow={{x: 0.68, y: 0.42, radius: 0.12, color: HO_PHACH, from: W('c4-4', 'rò'), pulse: true}}
      callouts={[
        {text: 'Albumin (một loại protein)', at: {x: 0.4, y: 0.14}, box: {x: 0.3, y: 0.62}, t: W('c4-4', 'Albumin', 1)},
        {text: 'Màng lọc giữ albumin lại trong máu', at: {x: 0.3, y: 0.4}, box: {x: 0.22, y: 0.78}, t: W('c4-4', 'Bình')},
        {text: 'Bộ lọc tổn thương: albumin rò vào nước tiểu', at: {x: 0.68, y: 0.44}, box: {x: 0.74, y: 0.72}, t: W('c4-4', 'rò')},
      ]}
    >
      <Hien t={t} tu={W('c4-4', 'đo')} dy={0} style={{position: 'absolute', left: 70, top: 160, width: 1020}}>
        <TheNhe sang style={{padding: '16px 28px', display: 'flex', alignItems: 'center', gap: 20}}>
          <BieuTuong ten="coc" size={64} color={MAU.ham} />
          <Chu style={{fontWeight: 800, fontSize: 40, lineHeight: 1.2}}>UACR: albumin so với creatinine trong nước tiểu</Chu>
        </TheNhe>
      </Hien>
    </Phan>

    <Phan t={t} id="c4-5" src={IMG.xetNghiem} from={{scale: 1.9, at: {x: 0.8, y: 0.38}}} to={{scale: 1.7, at: {x: 0.72, y: 0.4}}}>
      <TieuDe t={t} tu={S('c4-5') + 0.1} text="UACR: albumin trong nước tiểu" top={150} co={50} />
      <ThuocDo
        t={t}
        x={160}
        y={450}
        w={1600}
        h={100}
        co={42}
        doan={[
          {tu: 0, den: 0.3, mau: XANH_LA, nhan: 'Bình thường', phu: '30 mg/g trở xuống', t: W('c4-5', 'UACR')},
          {tu: 0.3, den: 1, mau: VANG, nhan: 'Cao hơn mức này', phu: 'hỏi bác sĩ để được đánh giá', t: W('c4-5', 'trở')},
        ]}
        moc={[{v: 0.3, nhan: '30', t: W('c4-5', 'từ')}]}
        con={{tuV: 0.95, denV: 0.12, t0: W('c4-5', 'từ'), dai: 2.2}}
      />
      <Nguon t={t} tu={S('c4-5') + 0.8} text="NIDDK (NIH); thước không vẽ đúng tỉ lệ" />
    </Phan>

    <Phan t={t} id="c4-6" src={IMG.cauThan} from={{scale: 1.3, at: {x: 0.5, y: 0.4}}} to={{scale: 1.5, at: {x: 0.62, y: 0.42}}}>
      <BangGiaiDoan t={t} />
      <Hien t={t} tu={S('c4-6') + 0.2} dy={0} style={{position: 'absolute', left: 1530, top: 100}}>
        <Vien text="KDIGO 2024" style={{fontSize: 30, padding: '6px 24px'}} />
      </Hien>
      <Nguon t={t} tu={S('c4-6') + 1} text="KDIGO 2024 (bảng rút gọn, minh họa)" />
    </Phan>

    <Phan
      t={t}
      id="c4-7"
      src={IMG.thanCat}
      from={{scale: 1.2, rot: -1.5, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.55, rot: 2, at: {x: 0.5, y: 0.45}}}
      callouts={[
        {text: 'Siêu âm thận', at: {x: 0.5, y: 0.45}, box: {x: 0.24, y: 0.72}, t: W('c4-7', 'siêu')},
        {text: 'Xét nghiệm khác để tìm nguyên nhân', at: {x: 0.72, y: 0.22}, box: {x: 0.72, y: 0.7}, t: W('c4-7', 'các')},
      ]}
    >
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={150}
        co={36}
        vung={{x: 70, y: 170, w: 560, h: 330}}
        muc={[
          {bieuTuong: 'mayDoDuong', tieuDe: 'eGFR', phu: 'mức lọc', t: S('c4-7') + 0.2},
          {bieuTuong: 'coc', tieuDe: 'UACR', phu: 'albumin trong nước tiểu', t: W('c4-7', 'cả')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c4-8" src={IMG.bacSi} from={{scale: 1.3, at: {x: 0.72, y: 0.5}}} to={{scale: 1.5, at: {x: 0.3, y: 0.5}}}>
      <Hien t={t} tu={W('c4-8', 'đái')} dy={0} style={{position: 'absolute', left: 70, top: 150, width: 1100}}>
        <TheNhe sang style={{padding: '22px 34px', display: 'flex', alignItems: 'center', gap: 26}}>
          <BieuTuong ten="lich" size={110} color={MAU.ham} />
          <div>
            <Chu style={{fontWeight: 800, fontSize: 44, lineHeight: 1.2}}>Đái tháo đường: kiểm tra thận mỗi năm</Chu>
            <Chu style={{fontWeight: 500, fontSize: 30, marginTop: 6, color: 'rgba(255,255,255,0.85)'}}>NIDDK (NIH)</Chu>
          </div>
        </TheNhe>
      </Hien>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={290}
        co={38}
        vung={{x: 70, y: 450, w: 1780, h: 290}}
        muc={[
          {bieuTuong: 'huyetAp', tieuDe: 'Tăng huyết áp', phu: 'hỏi bác sĩ bao lâu xét nghiệm một lần', t: W('c4-8', 'tăng')},
          {bieuTuong: 'tim', tieuDe: 'Bệnh tim', phu: 'hỏi bác sĩ bao lâu xét nghiệm một lần', t: W('c4-8', 'tim')},
          {bieuTuong: 'hoSoNguoiThan', tieuDe: 'Người nhà bị bệnh thận', phu: 'hỏi bác sĩ bao lâu xét nghiệm một lần', t: W('c4-8', 'nhà')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c4-9" src={IMG.thanHaiBen} from={{scale: 1.3, at: {x: 0.3, y: 0.5}}} to={{scale: 1.5, at: {x: 0.25, y: 0.5}}}>
      <Hien t={t} tu={S('c4-9') + 0.1} dy={0} style={{position: 'absolute', left: 620, top: 140, width: 1230, height: 700}}>
        <TheNhe style={{width: '100%', height: '100%'}}>{null}</TheNhe>
      </Hien>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 720 220 V 740 H 1760" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={P(t, S('c4-9') + 0.2, 0.4)} />
        <text x={740} y={214} fontFamily={FONT} fontWeight={700} fontSize={32} fill="#fff" opacity={P(t, S('c4-9') + 0.2, 0.4)}>Kết quả xét nghiệm</text>
        <text x={1760} y={790} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={32} fill="#fff" opacity={P(t, S('c4-9') + 0.2, 0.4)}>Thời gian</text>
        <polyline points="840,330 1240,430 1640,560" stroke={MAU.ham} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - P(t, W('c4-9', 'xu'), 2.2))} />
        {[
          {x: 840, y: 330, t: S('c4-9') + 0.8},
          {x: 1240, y: 430, t: W('c4-9', 'so')},
          {x: 1640, y: 560, t: W('c4-9', 'xu') + 1.2},
        ].map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={20 * P(t, d.t, 0.4)} fill="#fff" stroke={MAU.ham} strokeWidth={6} />
        ))}
      </svg>
      <Hien t={t} tu={W('c4-9', 'so')} dy={0} style={{position: 'absolute', left: 1010, top: 500, fontFamily: FONT, fontWeight: 800, fontSize: 38, color: '#fff', textShadow: '0 2px 10px #000'}}>So với lần trước</Hien>
      <Hien t={t} tu={W('c4-9', 'xu')} dy={0} style={{position: 'absolute', left: 1240, top: 260, fontFamily: FONT, fontWeight: 900, fontSize: 46, color: MAU.ham, textShadow: '0 2px 10px #000'}}>Xu hướng theo thời gian</Hien>
      <Hien t={t} tu={S('c4-9') + 0.8} dy={0} style={{position: 'absolute', left: 740, top: 800, fontFamily: FONT, fontWeight: 600, fontSize: 30, color: 'rgba(255,255,255,0.85)'}}>Sơ đồ minh họa, không phải số liệu thật</Hien>
    </Phan>
  </>
);
