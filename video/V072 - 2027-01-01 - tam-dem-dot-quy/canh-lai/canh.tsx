/* Các cảnh của V072 "Tắm đêm và đột quỵ": ảnh AI + thẻ 2D, cảnh 3 là 3D (mach-3d.tsx). */
import {anhSangKhung, project} from '../../src/common/canh-anh';
import {Hien, MAU, Nguon, The} from '../../src/common/khuon-lai';
import {FONT} from '../../src/common/overlays';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {Chip, TheNgang} from './chung';
import {Anh, Chips} from './khung';
import {Canh3D} from './mach-3d';
import {C, CE, E, S, W} from './moc';

const Canh1 = ({t}: {t: number}) => (
  <Anh t={t} file="s1-cua-phong-tam.png" a={0} b={CE(1)} moDau from={{scale: 1.3, at: {x: 0.4, y: 0.4}}} to={{scale: 1.08, at: {x: 0.45, y: 0.45}}}>
    <MoDauManh t={t} dai={W(1, 'đột') - 0.1} top={720} text="Tắm đêm có gây đột quỵ?" />
    <TheNgang t={t} tu={W(1, 'đột') - 0.1} den={E(1) + 0.3} x={60} w={860} y={920} bieuTuong="dauHoi" text="LỜI NHẮC ẤY ĐÚNG TỚI ĐÂU?" mau={MAU.vang} co={52} />
  </Anh>
);

const Canh2 = ({t}: {t: number}) => (
  <Anh t={t} file="s2-phong-tam-am.png" a={C(2)} b={CE(2)} from={{scale: 1.08, at: {x: 0.5, y: 0.45}}} to={{scale: 1.24, at: {x: 0.5, y: 0.45}}} dim={0.2}>
    <TheNgang t={t} tu={W(2, 'chưa') - 0.1} den={CE(2)} x={60} w={860} y={660} bieuTuong="canhBao" text="CHƯA CHỨNG MINH" phu="riêng việc tắm đêm tự gây đột quỵ" mau={MAU.vang} co={60} cao={200} />
    <TheNgang t={t} tu={W(2, 'Nhưng') - 0.1} den={CE(2)} x={60} w={860} y={900} bieuTuong="tick" text="CÁCH TẮM THÌ ĐÁNG ĐỂ Ý" mau={MAU.xanh} co={50} />
  </Anh>
);

const Canh3 = ({t}: {t: number}) => {
  const cat = W(3, 'làm') - 0.1;
  return t < cat ? (
    <Anh t={t} file="s3-nuoc-lanh.png" a={C(3)} b={cat} from={{scale: 1.08, at: {x: 0.5, y: 0.5}}} to={{scale: 1.2, at: {x: 0.5, y: 0.5}}}>
      <Chip t={t} tu={S(3) - 0.05} den={cat} text="NƯỚC RẤT LẠNH ĐỘT NGỘT" />
    </Anh>
  ) : (
    <Canh3D t={t} />
  );
};

const Canh4 = ({t}: {t: number}) => (
  <Anh t={t} file="s4-pho-dem-lanh.png" a={C(4)} b={CE(4)} from={{scale: 1.24, at: {x: 0.5, y: 0.42}}} to={{scale: 1.08, at: {x: 0.5, y: 0.45}}}>
    <Chip t={t} tu={S(4) - 0.05} den={CE(4)} text="CHỈ LÀ LIÊN QUAN" />
    <TheNgang t={t} tu={W(4, 'trời') - 0.1} den={CE(4)} x={60} w={860} y={700} bieuTuong="bangTuyet" text="TRỜI RẤT LẠNH" phu="đi kèm nhiều ca đột quỵ hơn" mau={MAU.xanh} co={56} cao={180} />
    <TheNgang t={t} tu={W(4, 'Đó') - 0.1} den={CE(4)} x={60} w={860} y={920} bieuTuong="dauHoi" text="CHƯA PHẢI NGUYÊN NHÂN" mau={MAU.vang} co={50} />
  </Anh>
);

const Canh5 = ({t}: {t: number}) => (
  <Anh t={t} file="s5-voi-nuoc-am.png" a={C(5)} b={CE(5)} from={{scale: 1.06, at: {x: 0.55, y: 0.45}}} to={{scale: 1.24, at: {x: 0.6, y: 0.45}}} dim={0.2}>
    <Chip t={t} tu={S(5) - 0.05} den={CE(5)} text="MÙA LẠNH" />
    <Chips
      t={t}
      y={560}
      cot={1}
      co={44}
      muc={[
        {text: 'KHÔNG TẮM SAU 22 GIỜ', tu: W(5, '22') - 0.6},
        {text: 'KHÔNG TẮM QUÁ LÂU', tu: W(5, 'quá')},
        {text: 'TRÁNH NƠI GIÓ LÙA', tu: W(5, 'gió')},
        {text: 'DÙNG NƯỚC ẤM', tu: W(5, 'dùng')},
      ]}
    />
    <Nguon t={t} tu={S(5)} text="Bộ Y tế Việt Nam" />
  </Anh>
);

const Canh6 = ({t}: {t: number}) => {
  const ruou = W(6, 'Đừng') - 0.15;
  return (
    <Anh t={t} file="s6-bon-tam.png" a={C(6)} b={CE(6)} from={{scale: 1.22, at: {x: 0.5, y: 0.55}}} to={{scale: 1.08, at: {x: 0.5, y: 0.5}}} dim={0.2}>
      <Chip t={t} tu={S(6) - 0.05} den={CE(6)} text="NGÂM BỒN" />
      <TheNgang t={t} tu={W(6, '41') - 0.2} den={ruou} x={60} w={860} y={480} bieuTuong="nhietKe" text="KHÔNG QUÁ 41 ĐỘ" mau={MAU.vang} co={60} />
      <TheNgang t={t} tu={W(6, '10') - 0.2} den={ruou} x={60} w={860} y={660} bieuTuong="dongHo" text="KHOẢNG 10 PHÚT" mau={MAU.xanh} co={60} />
      <TheNgang t={t} tu={W(6, 'sưởi') - 0.1} den={ruou} x={60} w={860} y={840} bieuTuong="tick" text="SƯỞI ẤM PHÒNG TRƯỚC" mau={MAU.xanh} co={52} />
      <TheNgang t={t} tu={ruou} den={CE(6)} x={60} w={860} y={840} bieuTuong="canhBao" text="KHÔNG TẮM SAU ĂN, SAU RƯỢU" mau={MAU.vang} co={46} />
      <Nguon t={t} tu={S(6)} text="Cơ quan Người tiêu dùng Nhật Bản" />
    </Anh>
  );
};

const Canh7 = ({t}: {t: number}) => {
  const cat = W(7, 'Vừa') - 0.2;
  return (
    <>
      <Anh t={t} file="s7-lau-toc.png" a={C(7)} b={cat} from={{scale: 1.06, at: {x: 0.55, y: 0.45}}} to={{scale: 1.22, at: {x: 0.6, y: 0.45}}}>
        <Chip t={t} tu={S(7) - 0.05} den={cat} text="TẮM MUỘN" />
        <Chips
          t={t}
          y={720}
          muc={[
            {text: 'NƯỚC ẤM', tu: W(7, 'nước')},
            {text: 'ĐÓNG KÍN CỬA', tu: W(7, 'đóng')},
            {text: 'TẮM NHANH', tu: W(7, 'tắm', 1)},
            {text: 'LAU KHÔ, MẶC ẤM', tu: W(7, 'lau')},
          ]}
        />
      </Anh>
      <Anh t={t} file="s7-ly-bia.png" a={cat} b={CE(7)} from={{scale: 1.2, at: {x: 0.45, y: 0.55}}} to={{scale: 1.08, at: {x: 0.45, y: 0.55}}}>
        <TheNgang t={t} tu={cat + 0.05} den={CE(7)} x={60} w={860} y={930} bieuTuong="canhBao" text="VỪA UỐNG RƯỢU: KHOAN TẮM" mau={MAU.vang} co={48} />
      </Anh>
    </>
  );
};

const MAN_HINH = {tl: {x: 0.704, y: 0.156}, tr: {x: 0.918, y: 0.176}, bl: {x: 0.566, y: 0.496}};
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

const Canh8 = ({t}: {t: number}) => {
  const goi = W(8, 'gọi') - 0.1;
  const from = {scale: 1.05, at: {x: 0.5, y: 0.45}};
  const to = {scale: 1.18, at: {x: 0.55, y: 0.45}};
  const dau = [
    {text: 'MÉO MẶT', tu: W(8, 'méo')},
    {text: 'YẾU MỘT TAY HAY CHÂN', tu: W(8, 'yếu')},
    {text: 'NÓI KHÓ', tu: W(8, 'nói')},
    {text: 'MẤT THĂNG BẰNG', tu: W(8, 'mất')},
    {text: 'MỜ MẮT, ĐAU ĐẦU DỮ DỘI', tu: W(8, 'mờ')},
  ];
  return (
    <Anh t={t} file="s8-goi-115.png" a={C(8)} b={CE(8)} from={from} to={to} dim={0.3}>
      <May115 t={t} tu={C(8)} den={CE(8)} from={from} to={to} />
      <Chip t={t} tu={S(8) - 0.05} den={CE(8)} text="ĐỘT NGỘT THẤY" />
      {dau.map((m, i) => (
        <Hien key={m.text} t={t} tu={m.tu - 0.05} dy={14} style={{position: 'absolute', left: 60, top: 410 + i * 96, width: 540}}>
          <The style={{height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(26,5,10,0.94)'}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 34, color: '#fff', whiteSpace: 'nowrap'}}>{m.text}</div>
          </The>
        </Hien>
      ))}
      <TheNgang t={t} tu={goi} den={CE(8)} x={60} w={860} y={950} bieuTuong="canhBao" text="GỌI 115 NGAY" phu="đừng chờ, đừng tự lái xe" mau={MAU.vang} co={64} cao={180} />
    </Anh>
  );
};

const Canh9 = ({t}: {t: number}) => {
  const cat = W(9, 'Đo') - 0.2;
  return (
    <>
      <Anh t={t} file="s9-di-bo.png" a={C(9)} b={cat} from={{scale: 1.22, at: {x: 0.5, y: 0.5}}} to={{scale: 1.06, at: {x: 0.5, y: 0.5}}} dim={0.2}>
        <TheNgang t={t} tu={W(9, 'huyết') - 0.1} den={cat} x={60} w={860} y={660} bieuTuong="huyetAp" text="HUYẾT ÁP CAO" phu="một thủ phạm hàng đầu của đột quỵ" mau={MAU.vang} co={58} cao={180} />
        <TheNgang t={t} tu={W(9, '5') - 0.4} den={cat} x={60} w={860} y={890} bieuTuong="khienBaoVe" text="4 TRONG 5 CA" phu="đột quỵ có thể phòng ngừa" mau={MAU.xanh} co={60} cao={170} />
        <Nguon t={t} tu={W(9, 'Theo')} text="CDC (Hoa Kỳ)" />
      </Anh>
      <Anh t={t} file="s9-do-huyet-ap.png" a={cat} b={CE(9)} from={{scale: 1.08, at: {x: 0.45, y: 0.5}}} to={{scale: 1.24, at: {x: 0.45, y: 0.55}}}>
        <TheNgang t={t} tu={cat + 0.05} den={E(9) + 0.4} x={60} w={860} y={930} bieuTuong="huyetAp" text="ĐO HUYẾT ÁP ĐỀU ĐẶN" phu="uống thuốc đúng lời dặn" mau={MAU.xanh} co={52} cao={180} />
      </Anh>
    </>
  );
};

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
  </>
);
