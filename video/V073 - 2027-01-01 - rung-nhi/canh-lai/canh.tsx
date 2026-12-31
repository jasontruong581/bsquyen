/* Các cảnh của V073 "Rung nhĩ" (khuôn lai dọc 1080x1920): ảnh AI + thẻ 2D, cảnh 2 và 3 là 3D (tim-3d.tsx).
   Mỗi cảnh bọc trong <Cat> theo mốc cắt của moc.ts. Máy đi đều một chiều, không parallax, không quay vòng.
   Vùng an toàn: hình y 250–1150, phụ đề từ 1150; dòng nguồn ngay trên phụ đề nên thẻ có nguồn đặt ở y 900. */
import {anhSangKhung, CanhAnh as CanhAnhGoc, project, type CanhAnhProps} from '../../src/common/canh-anh';
import {Cat, Hien, HangNguoi, MAU, Nguon, The} from '../../src/common/khuon-lai';
import {ChamNhan, DuongNhan, MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT, NAVY} from '../../src/common/overlays';
import {anh, C, CE, E, S, W} from './moc';
import {Chip, ChuoiChip, TheNgang} from './chung';
import {Canh3D, chieu, DIEM_TAC, LA, mayNao, mayTim, NHIP, RA, T_CHAN, T_DONG, T_DOTQUY, T_NAO, T_RUNG, TUI, viTriCuc} from './tim-3d';

const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc {...p} parallax={false} tuyenTinh sangDeu={1.25} />;

/** Đường điện tim chạy từ phải sang trái. `loanTu`: giây từ đó nhịp không đều và mất sóng P (đường nền lăn tăn) */
const DienTim = ({t, y, nhip, loanTu, tieuDe, x = 60, w = 860, cao = 130}: {t: number; y: number; nhip: number[]; loanTu: number; tieuDe: string; x?: number; w?: number; cao?: number}) => {
  const pxs = 250;
  const moc = w - 40;
  const giua = cao * 0.68;
  const g = (d: number, m: number, r: number) => Math.exp(-(((d - m) / r) ** 2));
  let duong = '';
  for (let px = 0; px <= moc; px += 3) {
    const tt = t - (moc - px) / pxs;
    let v = 0;
    for (const b of nhip) {
      const d = tt - b;
      if (d < -0.3 || d > 0.45) continue;
      v += 1.0 * g(d, 0, 0.018) - 0.22 * g(d, 0.045, 0.018) - 0.16 * g(d, -0.04, 0.015) + 0.24 * g(d, 0.26, 0.06);
      if (b < loanTu) v += 0.16 * g(d, -0.17, 0.035);
    }
    if (tt >= loanTu) v += 0.07 * Math.sin(tt * 47) + 0.05 * Math.sin(tt * 71 + 1.3);
    duong += `${px ? 'L' : 'M'}${(px + 20).toFixed(0)} ${(giua - v * cao * 0.52).toFixed(1)}`;
  }
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: cao, background: 'rgba(14,3,8,0.82)', border: `3px solid ${MAU.ham}`, borderRadius: 26, overflow: 'hidden'}}>
      <svg width={w} height={cao}>
        <path d={duong} fill="none" stroke="#7dffb0" strokeWidth={5} strokeLinejoin="round" />
        <circle cx={moc + 20} cy={giua} r={0} />
      </svg>
      <div style={{position: 'absolute', left: 26, top: 6, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: '#fff', textShadow: '0 0 10px #000'}}>{tieuDe}</div>
    </div>
  );
};

/** Nhãn trên hình 3D: hộp chữ tại `hop`, đường nối tới một hoặc nhiều điểm neo */
const Nhan = ({t, tu, den, text, hop, neo}: {t: number; tu: number; den: number; text: string; hop: {x: number; y: number}; neo: {x: number; y: number}[]}) => {
  if (t < tu || t > den) return null;
  return (
    <>
      {neo.map((p, i) => (
        <div key={i}>
          <DuongNhan t={t} tu={tu} den={den} x1={p.x} y1={p.y} x2={hop.x} y2={hop.y} />
          <ChamNhan t={t} tu={tu} den={den} x={p.x} y={p.y} />
        </div>
      ))}
      <Hien t={t} tu={tu + 0.1} den={den} dy={10} style={{position: 'absolute', left: hop.x, top: hop.y, width: 0, height: 0}}>
        <div style={{position: 'absolute', transform: 'translate(-50%, -50%)', background: 'rgba(255,255,255,0.96)', color: NAVY, fontFamily: FONT, fontWeight: 800, fontSize: 46, padding: '12px 28px', borderRadius: 24, whiteSpace: 'nowrap', boxShadow: '0 8px 30px rgba(0,0,0,0.4)'}}>{text}</div>
      </Hien>
    </>
  );
};

const HinhMinhHoa = () => (
  <div style={{position: 'absolute', top: 220, left: 40, background: 'rgba(0,0,0,0.62)', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 30, padding: '6px 18px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.35)'}}>Hình minh họa</div>
);

/* ---------- s1: hook ---------- */
const Canh1 = ({t}: {t: number}) => {
  const rung = W(1, 'rung');
  return (
    <Cat t={t} tu={0} den={CE(1)}>
      <CanhAnh t={t} src={anh('s1-om-nguc.png')} coords="anh" start={0} end={CE(1)} moDau from={{scale: 1.3, at: {x: 0.42, y: 0.3}}} to={{scale: 1.08, at: {x: 0.45, y: 0.36}}} glow={{x: 0.38, y: 0.2, radius: 0.2, color: 'rgba(255,80,60,0.6)', from: 0.6, pulse: true}}>
        <MoDauManh t={t} dai={2.6} top={720} text="Ngồi yên mà tim đập loạn?" />
        <Hien t={t} tu={2.45}>
          <DienTim t={t} y={790} nhip={[0.3, 0.85, 1.9, 2.35, 3.3, 4.2, 4.6, 5.5, 6.1, 7.2, 7.7, 8.4, 9.3]} loanTu={0} tieuDe="Lúc nhanh, lúc chậm" />
        </Hien>
        <TheNgang t={t} tu={rung - 0.05} den={E(1) + 0.3} x={60} w={860} y={950} bieuTuong="tim" text="RUNG NHĨ" mau={MAU.vang} co={72} />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s2, s3: 3D ---------- */
const Canh23 = ({t}: {t: number}) => {
  const hai = W(2, 'hai');
  const nhipTu = W(2, 'nhịp', 1);
  const cuc = W(3, 'cục');
  // chữ "cục" đầu tiên là lúc cục máu vừa thành trong tim; chữ thứ hai mở sang mạch não (T_NAO)
  const m = mayTim(t);
  const mn = mayNao(t);
  const c = viTriCuc(t);
  return (
    <Cat t={t} tu={C(2)} den={CE(3)}>
      {t < CE(2) && (
        <>
          <Chip t={t} tu={S(2) - 0.05} den={hai - 0.1} text="TIM CÓ 4 BUỒNG" />
          <Nhan t={t} tu={hai} den={CE(2)} text="Hai tâm nhĩ rung" hop={{x: 540, y: 390}} neo={[chieu(RA, m), chieu(LA, m)]} />
          <DienTim t={t} y={1390} nhip={NHIP} loanTu={T_RUNG} tieuDe={t < T_RUNG ? 'Điện tim: nhịp đều' : t < nhipTu ? 'Điện tim' : 'Nhịp không đều'} />
        </>
      )}
      {t >= CE(2) && t < T_NAO && (
        <>
          <Nhan t={t} tu={cuc < T_NAO - 0.4 ? cuc : T_DONG + 0.5} den={T_NAO} text="Cục máu đông" hop={{x: 620, y: 430}} neo={[chieu(TUI, m)]} />
          <Hien t={t} tu={S(3)} den={T_DONG - 0.05} style={{position: 'absolute', left: 60, width: 860, top: 1390}}>
            <The style={{padding: '18px 30px', textAlign: 'center'}}>
              <div style={{fontWeight: 900, fontSize: 48}}>MÁU Ứ LẠI TRONG TIM</div>
            </The>
          </Hien>
        </>
      )}
      {t >= T_NAO && (
        <>
          <Nhan t={t} tu={T_NAO + 0.15} den={T_CHAN + 0.2} text="Cục máu đông" hop={{x: 260, y: 440}} neo={[chieu(c, mn)]} />
          <Nhan t={t} tu={T_CHAN + 0.3} den={CE(3)} text="Mạch não bị chặn" hop={{x: 720, y: 1070}} neo={[chieu(DIEM_TAC, mn)]} />
          <Hien t={t} tu={T_DOTQUY} den={CE(3)} style={{position: 'absolute', left: 60, width: 860, top: 1370, display: 'flex', justifyContent: 'center'}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 90, color: '#fff', background: '#b3202c', borderRadius: 30, padding: '2px 60px'}}>ĐỘT QUỴ</div>
          </Hien>
        </>
      )}
      <ChuoiChip t={t} y={310} den={CE(3)} x={60} muc={[{text: 'MÁU Ứ', tu: T_DONG}, {text: 'CỤC MÁU ĐÔNG', tu: T_DONG + 0.5}, {text: 'LÊN NÃO', tu: T_NAO + 0.2}]} />
      <HinhMinhHoa />
      {t >= T_NAO && <div style={{position: 'absolute', top: 232, left: 340, fontFamily: FONT, fontWeight: 600, fontSize: 24, color: 'rgba(255,255,255,0.7)'}}>Mô hình não: BodyParts3D © DBCLS, CC BY 4.0</div>}
    </Cat>
  );
};

/* ---------- s4: nguy cơ ---------- */
const Canh4 = ({t}: {t: number}) => {
  const nam = W(4, '5') - 0.1;
  const bay = W(4, 'Cứ') - 0.1;
  return (
    <Cat t={t} tu={C(4)} den={CE(4)}>
      <CanhAnh t={t} src={anh('s4-nao-mach.png')} coords="anh" start={C(4)} end={CE(4)} from={{scale: 1.05, at: {x: 0.5, y: 0.3}}} to={{scale: 1.2, at: {x: 0.5, y: 0.33}}} dim={t >= bay ? 0.6 : 0.3}>
        <Chip t={t} tu={S(4) - 0.05} den={CE(4)} text="NGƯỜI BỊ RUNG NHĨ" />
        <TheNgang t={t} tu={S(4) + 0.05} den={nam - 0.05} x={60} w={860} y={900} bieuTuong="canhBao" text="ĐỘT QUỴ DO TẮC MẠCH" mau={MAU.vang} />
        <TheNgang t={t} tu={nam} den={CE(4)} x={60} w={860} y={900} bieuTuong="canhBao" text="NGUY CƠ CAO KHOẢNG 5 LẦN" mau={MAU.vang} co={48} />
        <HangNguoi t={t} tu={bay} n={7} co={104} khoang={16} cx={500} y={560} trangThai={(i, x) => (i === 3 && x >= W(4, '1') - 0.1 ? 'sang' : 'thuong')} />
        <Hien t={t} tu={W(4, '1') - 0.1} style={{position: 'absolute', left: 60, width: 860, top: 700}}>
          <The sang style={{padding: '14px 24px', textAlign: 'center'}}>
            <div style={{fontWeight: 900, fontSize: 42, lineHeight: 1.2, whiteSpace: 'nowrap'}}>KHOẢNG 1 TRONG 7 CA ĐỘT QUỴ</div>
            <div style={{fontWeight: 600, fontSize: 34, opacity: 0.9}}>có liên quan tới rung nhĩ</div>
          </The>
        </Hien>
        <Nguon t={t} tu={nam} text="CDC (Hoa Kỳ)" />
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s5: triệu chứng, yếu tố nguy cơ ---------- */
const Canh5 = ({t}: {t: number}) => {
  const coNguoi = W(5, 'Nhưng') - 0.1;
  const cat = W(5, 'Tuổi') - 0.25;
  const chips = (muc: {text: string; tu: number}[], y: number, rong = 420) => (
    <>
      {muc.map((m, i) => (
        <Hien key={m.text} t={t} tu={m.tu - 0.05} dy={14} style={{position: 'absolute', left: 60 + (i % 2) * 440, top: y + Math.floor(i / 2) * 104, width: rong}}>
          <The sang={t < (muc[i + 1]?.tu ?? Infinity)} style={{height: 88, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(26,5,10,0.94)', border: `3px solid ${t < (muc[i + 1]?.tu ?? Infinity) ? MAU.vang : MAU.ham}`}}>
            <div style={{fontWeight: 900, fontSize: 42, whiteSpace: 'nowrap'}}>{m.text}</div>
          </The>
        </Hien>
      ))}
    </>
  );
  return (
    <>
      <Cat t={t} tu={C(5)} den={cat}>
        <CanhAnh t={t} src={anh('s5-cau-thang.png')} coords="anh" start={C(5)} end={cat} from={{scale: 1.25, at: {x: 0.5, y: 0.42}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}}>
          <Chip t={t} tu={S(5) - 0.05} den={cat} text="CÓ THỂ THẤY" />
          {chips([{text: 'HỒI HỘP', tu: W(5, 'hồi') - 0.25}, {text: 'MỆT', tu: W(5, 'mệt')}, {text: 'KHÓ THỞ', tu: W(5, 'khó')}, {text: 'CHOÁNG VÁNG', tu: W(5, 'choáng')}], 760)}
          <TheNgang t={t} tu={coNguoi} den={cat} x={60} w={860} y={980} bieuTuong="dauHoi" text="CÓ NGƯỜI KHÔNG THẤY GÌ" mau={MAU.vang} co={50} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(5)}>
        <CanhAnh t={t} src={anh('s5-do-huyet-ap.png')} coords="anh" start={cat} end={CE(5)} from={{scale: 1.1, at: {x: 0.5, y: 0.36}}} to={{scale: 1.28, at: {x: 0.6, y: 0.36}}}>
          <Chip t={t} tu={cat + 0.05} den={CE(5)} text="DỄ BỊ HƠN KHI CÓ" />
          {chips(
            [
              {text: 'TUỔI CAO', tu: W(5, 'Tuổi')},
              {text: 'HUYẾT ÁP CAO', tu: W(5, 'huyết')},
              {text: 'TIỂU ĐƯỜNG', tu: W(5, 'tiểu')},
              {text: 'BỆNH TIM', tu: W(5, 'bệnh')},
              {text: 'THỪA CÂN', tu: W(5, 'thừa')},
              {text: 'NHIỀU RƯỢU', tu: W(5, 'uống')},
            ],
            820,
          )}
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s6: bắt mạch, điện tim ---------- */
const Canh6 = ({t}: {t: number}) => {
  const ngon = W(6, 'ngón');
  const phia = W(6, 'phía');
  const sau = W(6, '60') - 0.1;
  const cat = W(6, 'Bác') - 0.25;
  const dem = Math.round(60 * Math.min(1, Math.max(0, (t - sau) / Math.max(1, cat - 0.3 - sau))));
  return (
    <>
      <Cat t={t} tu={C(6)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s6-bat-mach.png')}
          coords="anh"
          start={C(6)}
          end={cat}
          from={{scale: 1.22, at: {x: 0.45, y: 0.32}}}
          to={{scale: 1.34, at: {x: 0.45, y: 0.33}}}
          callouts={[
            {text: 'Ngón trỏ + ngón giữa', at: {x: 0.43, y: 0.28}, box: {x: 0.5, y: 0.56}, t: ngon, end: sau - 0.1},
            {text: 'Phía ngón cái', at: {x: 0.66, y: 0.17}, box: {x: 0.66, y: 0.33}, t: phia, end: sau - 0.1},
          ]}
        >
          <Chip t={t} tu={S(6) - 0.05} den={cat} text="TỰ KIỂM TRA MẠCH" />
          {t >= sau && (
            <Hien t={t} tu={sau} style={{position: 'absolute', left: 330, top: 560}}>
              <svg width={340} height={340} viewBox="0 0 340 340">
                <circle cx={170} cy={170} r={150} fill="rgba(20,4,10,0.85)" stroke="rgba(255,255,255,0.2)" strokeWidth={22} />
                <circle cx={170} cy={170} r={150} fill="none" stroke={MAU.ham} strokeWidth={22} strokeLinecap="round" pathLength={60} strokeDasharray={`${dem} 60`} transform="rotate(-90 170 170)" />
                <text x={170} y={196} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill="#fff">{dem}</text>
                <text x={170} y={252} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={MAU.ham}>giây</text>
              </svg>
            </Hien>
          )}
          <TheNgang t={t} tu={sau} den={cat} x={60} w={860} y={910} bieuTuong="dongHoCat" text="MẠCH KHÔNG ĐỀU: ĐẾM ĐỦ 60 GIÂY" mau={MAU.vang} co={46} />
          <Nguon t={t} tu={sau} text="British Heart Foundation" />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(6)}>
        <CanhAnh t={t} src={anh('s6-may-dien-tim.png')} coords="anh" start={cat} end={CE(6)} from={{scale: 1.3, at: {x: 0.6, y: 0.45}}} to={{scale: 1.45, at: {x: 0.66, y: 0.45}}}>
          <DienTim t={t} y={790} cao={150} nhip={[cat - 0.4, cat + 0.15, cat + 1.1, cat + 1.5, cat + 2.4, cat + 3.3, cat + 3.8]} loanTu={0} tieuDe="Điện tim" />
          <TheNgang t={t} tu={W(6, 'điện') - 0.3} den={CE(6)} x={60} w={860} y={960} bieuTuong="bacSi" text="CHẨN ĐOÁN BẰNG ĐIỆN TIM" mau={MAU.xanh} co={48} />
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s7: từ 65 tuổi ---------- */
const Canh7 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(7)} den={CE(7)}>
    <CanhAnh t={t} src={anh('s7-nghe-tim.png')} coords="anh" start={C(7)} end={CE(7)} from={{scale: 1.05, at: {x: 0.5, y: 0.36}}} to={{scale: 1.3, at: {x: 0.6, y: 0.3}}}>
      <TheNgang t={t} tu={W(7, '65') - 0.1} den={CE(7)} x={60} w={860} y={890} bieuTuong="lich" text="TỪ 65 TUỔI: KIỂM TRA NHỊP MỖI LẦN KHÁM" mau={MAU.vang} co={48} />
      <Nguon t={t} tu={W(7, 'Hội')} text="Hội Tim mạch châu Âu (ESC) 2024" />
    </CanhAnh>
  </Cat>
);

/* ---------- s8: thuốc chống đông, lối sống ---------- */
const Canh8 = ({t}: {t: number}) => {
  const bacSi = W(8, 'bác');
  const vi = W(8, 'vì');
  const ngung = W(8, 'Đang');
  const cat = W(8, 'Giữ') - 0.25;
  const muc = [
    {bt: 'canThang', text: 'GIỮ HUYẾT ÁP ỔN', tu: W(8, 'Giữ')},
    {bt: 'nguoi', text: 'GIẢM CÂN NẾU THỪA', tu: W(8, 'giảm', 1)},
    {bt: 'giot', text: 'BỚT RƯỢU', tu: W(8, 'bớt')},
    {bt: 'tick', text: 'BỎ THUỐC LÁ', tu: W(8, 'bỏ')},
  ];
  return (
    <>
      <Cat t={t} tu={C(8)} den={cat}>
        <CanhAnh t={t} src={anh('s8-giai-thich-thuoc.png')} coords="anh" start={C(8)} end={cat} from={{scale: 1.05, at: {x: 0.5, y: 0.42}}} to={{scale: 1.3, at: {x: 0.65, y: 0.34}}}>
          <TheNgang t={t} tu={W(8, 'thuốc') - 0.1} den={bacSi - 0.15} x={60} w={860} y={950} bieuTuong="vien" text="CHỐNG ĐÔNG CÓ THỂ GIẢM NGUY CƠ ĐỘT QUỴ" mau={MAU.xanh} co={46} />
          <TheNgang t={t} tu={bacSi - 0.1} den={vi - 0.1} x={60} w={860} y={950} bieuTuong="bacSi" text="THUỐC CHỐNG ĐÔNG: BÁC SĨ QUYẾT ĐỊNH" mau={MAU.vang} co={46} />
          <TheNgang t={t} tu={vi} den={ngung - 0.1} x={60} w={860} y={950} bieuTuong="canhBao" text="THUỐC CŨNG LÀM DỄ CHẢY MÁU" mau={MAU.vang} co={46} />
          <TheNgang t={t} tu={ngung} den={cat} x={60} w={860} y={950} bieuTuong="vien" text="ĐANG UỐNG: ĐỪNG TỰ NGƯNG" mau={MAU.vang} co={48} />
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(8)}>
        <CanhAnh t={t} src={anh('s8-loi-song.png')} coords="anh" start={cat} end={CE(8)} from={{scale: 1.25, at: {x: 0.4, y: 0.62}}} to={{scale: 1.12, at: {x: 0.5, y: 0.55}}}>
          {muc.map((d, i) => (
            <TheNgang key={d.text} t={t} tu={d.tu - 0.05} den={CE(8)} x={60} w={720} y={310 + i * 128} cao={110} co={44} bieuTuong={d.bt} text={d.text} mau={MAU.xanh} sang={t < (muc[i + 1]?.tu ?? Infinity)} />
          ))}
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s9: cấp cứu, kết ---------- */
/** Màn hình quay số vẽ đè lên điện thoại trống của ảnh s9: tính theo đúng phép phóng của máy để dính vào ảnh.
    Góc màn hình đo trên ảnh gốc (phân số ảnh): trên trái, trên phải, dưới trái. */
const MAN_HINH = {tl: {x: 0.59, y: 0.137}, tr: {x: 0.874, y: 0.16}, bl: {x: 0.441, y: 0.537}};
const May115 = ({t, tu, den, from, to}: {t: number; tu: number; den: number; from: {scale: number; at: {x: number; y: number}}; to: {scale: number; at: {x: number; y: number}}}) => {
  const p = Math.max(0, Math.min(1, (t - tu) / (den - tu)));
  const pose = (q: typeof from) => {
    const c = anhSangKhung(q.at, 2 / 3, 1080, 1920);
    const lim = (q.scale - 1) / 2;
    const kep = (v: number) => Math.max(-lim, Math.min(lim, v));
    return {scale: q.scale, x: kep((0.5 - c.x) * q.scale), y: kep((0.5 - c.y) * q.scale), rot: 0};
  };
  const a = pose(from);
  const b = pose(to);
  const cam = {scale: a.scale + (b.scale - a.scale) * p, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, rot: 0};
  const [tl, tr, bl] = [MAN_HINH.tl, MAN_HINH.tr, MAN_HINH.bl].map((q) => project(anhSangKhung(q, 2 / 3, 1080, 1920), cam, 1080, 1920));
  const [w, h] = [400, 780];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `matrix(${(tr.x - tl.x) / w}, ${(tr.y - tl.y) / w}, ${(bl.x - tl.x) / h}, ${(bl.y - tl.y) / h}, ${tl.x}, ${tl.y})`, borderRadius: 44, background: '#f6f6f8', display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: FONT}}>
      <div style={{marginTop: 120, fontWeight: 900, fontSize: 190, color: '#14181f', letterSpacing: 4, lineHeight: 1}}>115</div>
      <div style={{marginTop: 14, fontWeight: 700, fontSize: 42, color: '#5b6270'}}>Cấp cứu</div>
      <div style={{marginTop: 56, width: 150, height: 150, borderRadius: '50%', background: '#1fa855', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(t * 7)})`}}>
        <svg width={84} height={84} viewBox="0 0 24 24" fill="#fff">
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
        </svg>
      </div>
    </div>
  );
};

const Canh9 = ({t}: {t: number}) => {
  const goi = W(9, 'gọi') - 0.1;
  const cat = W(9, 'Follow') - 0.25;
  const dau = [
    {text: 'ĐAU NGỰC', tu: W(9, 'đau')},
    {text: 'KHÓ THỞ', tu: W(9, 'khó')},
    {text: 'NGẤT', tu: W(9, 'ngất')},
    {text: 'MÉO MẶT', tu: W(9, 'méo')},
    {text: 'YẾU MỘT BÊN', tu: W(9, 'yếu')},
    {text: 'NÓI KHÓ', tu: W(9, 'nói')},
  ];
  return (
    <>
      <Cat t={t} tu={C(9)} den={cat}>
        <CanhAnh t={t} src={anh('s9-goi-cap-cuu.png')} coords="anh" start={C(9)} end={cat} from={{scale: 1.05, at: {x: 0.5, y: 0.45}}} to={{scale: 1.22, at: {x: 0.55, y: 0.45}}} dim={0.28}>
          <May115 t={t} tu={C(9)} den={cat} from={{scale: 1.05, at: {x: 0.5, y: 0.45}}} to={{scale: 1.22, at: {x: 0.55, y: 0.45}}} />
          <Chip t={t} tu={S(9) - 0.05} den={cat} text="TIM LOẠN NHỊP KÈM" />
          {dau.map((m, i) => (
            <Hien key={m.text} t={t} tu={m.tu - 0.05} dy={14} style={{position: 'absolute', left: 60, top: 390 + i * 90, width: 380}}>
              <The style={{height: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(26,5,10,0.92)'}}>
                <div style={{fontWeight: 900, fontSize: 40, whiteSpace: 'nowrap'}}>{m.text}</div>
              </The>
            </Hien>
          ))}
          <Hien t={t} tu={goi} den={cat} style={{position: 'absolute', left: 60, width: 860, top: 970, display: 'flex', justifyContent: 'center'}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 92, color: '#fff', background: '#c3202c', borderRadius: 32, padding: '4px 56px', border: '5px solid #fff'}}>GỌI 115 NGAY</div>
          </Hien>
        </CanhAnh>
      </Cat>
      <Cat t={t} tu={cat} den={CE(9)}>
        <CanhAnh t={t} src={anh('s9-gia-dinh.png')} coords="anh" start={cat} end={CE(9)} from={{scale: 1.25, at: {x: 0.45, y: 0.55}}} to={{scale: 1.08, at: {x: 0.45, y: 0.55}}}>
          <TheNgang t={t} tu={cat + 0.05} den={E(9) + 0.4} x={60} w={860} y={960} bieuTuong="tim" text="HIỂU CƠ THỂ, LO ĐÚNG CHỖ" mau={MAU.xanh} />
        </CanhAnh>
      </Cat>
    </>
  );
};

export const CacCanh = ({t}: {t: number}) => (
  <>
    <Canh3D t={t} />
    <Canh1 t={t} />
    <Canh23 t={t} />
    <Canh4 t={t} />
    <Canh5 t={t} />
    <Canh6 t={t} />
    <Canh7 t={t} />
    <Canh8 t={t} />
    <Canh9 t={t} />
  </>
);
