/* V050, chương 4 (Chẩn đoán: hai xét nghiệm), khuôn v3. Thước eGFR (c4-3), thước UACR (c4-5), bảng giai đoạn rút gọn (c4-6) và đường xu hướng (c4-9)
   đứng trong khối bên phải, ảnh rõ ở 1/3 trái. Chỉ nêu mốc nguồn đã có: eGFR 60 và 15, UACR 30 mg/g, giai đoạn 1 đến 5 (giai đoạn 5 dưới 15), ba mức albumin. */
import {Hien, MAU, Nguon} from '../../src/common/khuon-lai';
import {TheNhe, ThuocDo} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {S, W} from './moc';
import {N} from './anh-moi';
import {Chuong, Dau, IMG} from './chung';
import {Chuoi, mw, Xep} from './nhip';

const HO_PHACH = 'rgba(255,190,90,0.6)';
const XANH_LA = 'rgba(79,184,128,0.92)';
const VANG = 'rgba(236,178,56,0.92)';
const DO = 'rgba(214,72,66,0.92)';

/** Tiêu đề của khối sơ đồ rộng bên phải */
const TenSoDo = ({t, tu, text}: {t: number; tu: number; text: string}) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 740, width: 1140, top: 190, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 900, fontSize: 44, lineHeight: 1.25, textShadow: '0 3px 14px #000'}}>
    {text}
  </Hien>
);

/** Bảng giai đoạn rút gọn: 5 cột eGFR x 3 hàng albumin, màu đậm dần theo nguy cơ. Không nêu các mốc giữa. */
const BangGiaiDoan = ({t}: {t: number}) => {
  const tuCot = W('c4-6', 'năm');
  const tuHang = W('c4-6', 'albumin');
  const tuO = W('c4-6', 'ba');
  const mauO = (c: number, r: number) => [XANH_LA, 'rgba(160,190,70,0.92)', VANG, 'rgba(232,130,52,0.92)', DO, 'rgba(150,34,48,0.95)', 'rgba(110,20,38,0.95)'][c + r];
  const x0 = 730;
  const y0 = 210;
  const wH = 225; // cột nhãn hàng
  const wC = 184;
  const hH = 140;
  const hR = 130;
  return (
    <>
      <Hien t={t} tu={tuCot - 0.15} dy={0} style={{position: 'absolute', left: x0 - 18, top: y0 - 22, width: wH + 5 * wC + 26, height: 670}}>
        <TheNhe style={{width: '100%', height: '100%', background: 'rgba(26,5,10,0.78)'}}>{null}</TheNhe>
      </Hien>
      {Array.from({length: 5}, (_, c) => {
        const vao = P(t, tuCot + c * 0.35, 0.4);
        const sub = c === 0 ? {text: 'còn tốt', t: W('c4-6', 'còn')} : c === 4 ? {text: 'dưới 15', t: W('c4-6', 'dưới')} : null;
        return (
          <div key={c} style={{position: 'absolute', left: x0 + wH + c * wC, top: y0, width: wC - 10, height: hH, opacity: vao, transform: `translateY(${(1 - vao) * 20}px)`, background: 'rgba(255,255,255,0.12)', borderRadius: 18, border: '3px solid rgba(255,255,255,0.35)', boxSizing: 'border-box', fontFamily: FONT, color: '#fff', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', lineHeight: 1.1}}>
            <div style={{fontWeight: 800, fontSize: 30}}>Giai đoạn</div>
            <div style={{fontWeight: 900, fontSize: 40}}>{c + 1}</div>
            {sub && <div style={{fontWeight: 700, fontSize: 30, color: MAU.ham, opacity: P(t, sub.t, 0.3)}}>{sub.text}</div>}
          </div>
        );
      })}
      <Hien t={t} tu={tuCot} dy={0} style={{position: 'absolute', left: x0, top: y0, width: wH - 14, height: hH, fontFamily: FONT, color: MAU.ham, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', lineHeight: 1.2}}>
        Mức lọc eGFR →
      </Hien>
      {Array.from({length: 3}, (_, r) => {
        const vao = P(t, tuHang + r * 0.5, 0.4);
        return (
          <div key={r} style={{position: 'absolute', left: x0, top: y0 + hH + 14 + r * (hR + 10), width: wH - 14, height: hR, opacity: vao, transform: `translateX(${(1 - vao) * -30}px)`, background: 'rgba(255,255,255,0.12)', borderRadius: 18, border: '3px solid rgba(255,255,255,0.35)', boxSizing: 'border-box', fontFamily: FONT, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontWeight: 800, fontSize: 32, lineHeight: 1.2}}>
            Albumin
            <br />
            mức {r + 1}
          </div>
        );
      })}
      {Array.from({length: 3}, (_, r) =>
        Array.from({length: 5}, (_, c) => {
          const vao = P(t, tuO + (r * 5 + c) * 0.09, 0.4);
          if (vao <= 0) return null;
          return <div key={`${r}-${c}`} style={{position: 'absolute', left: x0 + wH + c * wC, top: y0 + hH + 14 + r * (hR + 10), width: wC - 10, height: hR, borderRadius: 18, background: mauO(c, r), opacity: vao, transform: `scale(${0.85 + 0.15 * vao})`, boxShadow: '0 6px 20px rgba(0,0,0,0.35)'}} />;
        }),
      )}
      <Hien t={t} tu={tuO + 1.8} dy={0} style={{position: 'absolute', left: x0, top: y0 + hH + 14 + 3 * (hR + 10) + 6, width: wH + 5 * wC - 10}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, color: '#fff', fontWeight: 700, fontSize: 32}}>
          <span>Nguy cơ thấp</span>
          <div style={{flex: 1, height: 22, borderRadius: 11, background: `linear-gradient(90deg, ${XANH_LA}, rgba(236,178,56,0.92), ${DO}, rgba(110,20,38,0.95))`}} />
          <span>Nguy cơ cao</span>
        </div>
      </Hien>
    </>
  );
};

/** Đường xu hướng minh hoạ (không phải số liệu thật) */
const XuHuong = ({t}: {t: number}) => {
  const hienTruc = P(t, S('c4-9') + 0.2, 0.4);
  return (
    <>
      <Hien t={t} tu={S('c4-9') + 0.1} dy={0} style={{position: 'absolute', left: 750, top: 170, width: 1110, height: 690}}>
        <TheNhe style={{width: '100%', height: '100%', background: 'rgba(26,5,10,0.78)'}}>{null}</TheNhe>
      </Hien>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 830 260 V 730 H 1780" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={hienTruc} />
        <text x={850} y={244} fontFamily={FONT} fontWeight={700} fontSize={32} fill="#fff" opacity={hienTruc}>
          Kết quả xét nghiệm
        </text>
        <text x={1780} y={778} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={32} fill="#fff" opacity={hienTruc}>
          Thời gian
        </text>
        <polyline points="940,360 1300,460 1660,580" stroke={MAU.ham} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - P(t, W('c4-9', 'xu'), 2.2))} />
        {[
          {x: 940, y: 360, t: S('c4-9') + 0.8},
          {x: 1300, y: 460, t: W('c4-9', 'so')},
          {x: 1660, y: 580, t: W('c4-9', 'xu') + 1.2},
        ].map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={20 * P(t, d.t, 0.4)} fill="#fff" stroke={MAU.ham} strokeWidth={6} />
        ))}
      </svg>
      <Hien t={t} tu={W('c4-9', 'so')} dy={0} style={{position: 'absolute', left: 970, top: 540, fontFamily: FONT, fontWeight: 800, fontSize: 38, color: '#fff', textShadow: '0 2px 10px #000'}}>
        So với lần trước
      </Hien>
      <Hien t={t} tu={W('c4-9', 'xu')} dy={0} style={{position: 'absolute', left: 1220, top: 300, fontFamily: FONT, fontWeight: 900, fontSize: 46, color: MAU.ham, textShadow: '0 2px 10px #000'}}>
        Xu hướng theo thời gian
      </Hien>
      <Hien t={t} tu={S('c4-9') + 0.8} dy={0} style={{position: 'absolute', left: 830, top: 800, fontFamily: FONT, fontWeight: 600, fontSize: 30, color: 'rgba(255,255,255,0.85)'}}>
        Sơ đồ minh họa, không phải số liệu thật
      </Hien>
    </>
  );
};

export const Canh4 = ({t}: {t: number}) => (
  <>
    <Chuoi
      t={t}
      id="c4-1"
      vao
      ca={[
        {anh: N.mayXn},
        {
          tu: mw('c4-1', 'được', 0, 0.3),
          anh: IMG.xetNghiem,
          callouts: [
            {text: 'Xét nghiệm máu', at: {x: 0.405, y: 0.39}, box: {x: 0.2, y: 0.68}, t: W('c4-1', 'xét')},
            {text: 'Xét nghiệm nước tiểu', at: {x: 0.67, y: 0.43}, box: {x: 0.78, y: 0.7}, t: W('c4-1', 'xét', 1)},
          ],
        },
      ]}
      the={<Nguon t={t} tu={S('c4-1') + 1} text="Dịch vụ Y tế Quốc gia Anh (NHS)" />}
      ruyBang={<Chuong t={t} id="c4-1" so={4} />}
    />

    <Chuoi
      t={t}
      id="c4-2"
      ben="l"
      ca={[{anh: N.layMau}, {tu: mw('c4-2', 'đo'), anh: N.bacSiXem}]}
      the={
        <>
          <Dau t={t} b="l" tu={S('c4-2') + 0.1} text="Xét nghiệm thứ nhất: eGFR, mức lọc cầu thận ước tính" co={38} />
          <Xep
            t={t}
            b="l"
            y={350}
            muc={[
              {tu: mw('c4-2', 'lấy'), icon: 'giot', text: 'Lấy một mẫu máu'},
              {tu: mw('c4-2', 'đo'), icon: 'ongNghiem', text: 'Đo creatinine'},
              {tu: mw('c4-2', 'tính'), icon: 'mayDoDuong', text: 'Tính ra mức lọc', phu: 'eGFR', sang: true},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c4-3"
      ben="r"
      rong
      ca={[{anh: N.cauThanGan}, {tu: mw('c4-3', 'theo'), anh: IMG.cauThan}, {tu: mw('c4-3', 'từ'), anh: N.thanTeo}, {tu: mw('c4-3', 'Mức'), anh: N.soiThan}]}
      the={
        <>
          <TenSoDo t={t} tu={S('c4-3') + 0.1} text="eGFR cho biết thận đang lọc máu tốt đến đâu" />
          <Hien t={t} tu={W('c4-3', 'từ') - 0.15} dy={0} style={{position: 'absolute', left: 0, top: 0}}>
          <ThuocDo
            t={t}
            x={770}
            y={470}
            w={1080}
            h={100}
            co={32}
            doan={[
              {tu: 0, den: 0.22, mau: DO, nhan: 'Suy thận', phu: 'dưới 15', t: W('c4-3', 'dưới', 1)},
              {tu: 0.22, den: 0.55, mau: VANG, nhan: 'Có thể là bệnh thận', phu: 'dưới 60', t: W('c4-3', 'dưới')},
              {tu: 0.55, den: 1, mau: XANH_LA, nhan: 'Trong giới hạn bình thường', phu: 'từ 60 trở lên', t: W('c4-3', 'từ')},
            ]}
            moc={[
              {v: 0.55, nhan: '60', t: W('c4-3', 'từ')},
              {v: 0.22, nhan: '15', t: W('c4-3', 'dưới', 1)},
            ]}
            con={{tuV: 0.9, denV: 0.07, t0: W('c4-3', 'từ'), dai: W('c4-3', 'dưới', 1) + 2.4 - W('c4-3', 'từ')}}
          />
          </Hien>
          <Hien t={t} tu={W('c4-3', 'từ')} dy={0} style={{position: 'absolute', left: 740, width: 1140, top: 300, textAlign: 'center', fontFamily: FONT, color: MAU.ham, fontWeight: 800, fontSize: 32, textShadow: '0 2px 10px #000'}}>
            eGFR tính bằng ml/phút/1,73 m²
          </Hien>
          <Dau t={t} b="r" tu={mw('c4-3', 'Mức')} y={710} text="Trên 60 mà nước tiểu có albumin: vẫn có thể là bệnh thận" co={38} />
          <Nguon t={t} tu={W('c4-3', 'Theo')} text="NIDDK (NIH); thước không vẽ đúng tỉ lệ" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c4-4"
      ca={[
        {anh: IMG.nuocTieuBot, ben: 'r', at: {x: 0.62, y: 0.5}, k: <Xep t={t} b="r" y={380} co={44} muc={[{tu: W('c4-4', 'đo'), icon: 'coc', text: 'UACR: albumin so với creatinine trong nước tiểu', sang: true}]} />},
        {
          tu: mw('c4-4', 'albumin', 1),
          anh: IMG.albumin,
          callouts: [
            {text: 'Albumin (một loại protein)', at: {x: 0.197, y: 0.22}, box: {x: 0.3, y: 0.62}, t: W('c4-4', 'Albumin', 1)},
            {text: 'Màng lọc giữ albumin lại trong máu', at: {x: 0.3, y: 0.4}, box: {x: 0.3, y: 0.78}, t: W('c4-4', 'Bình')},
          ],
        },
        {
          tu: mw('c4-4', 'khi'),
          anh: IMG.albumin,
          at: {x: 0.68, y: 0.45},
          glow: {x: 0.68, y: 0.42, radius: 0.12, color: HO_PHACH, from: W('c4-4', 'rò'), pulse: true},
          callouts: [{text: 'Bộ lọc tổn thương: albumin rò vào nước tiểu', at: {x: 0.68, y: 0.44}, box: {x: 0.6, y: 0.76}, t: W('c4-4', 'rò')}],
        },
      ]}
    />

    <Chuoi
      t={t}
      id="c4-5"
      ben="r"
      rong
      ca={[{anh: N.cocTrenBan}, {tu: mw('c4-5', 'từ'), anh: N.ongTrongMay}]}
      the={
        <>
          <TenSoDo t={t} tu={S('c4-5') + 0.1} text="UACR: albumin trong nước tiểu" />
          <Hien t={t} tu={W('c4-5', 'UACR') - 0.15} dy={0} style={{position: 'absolute', left: 0, top: 0}}>
          <ThuocDo
            t={t}
            x={770}
            y={470}
            w={1080}
            h={100}
            co={34}
            doan={[
              {tu: 0, den: 0.32, mau: XANH_LA, nhan: 'Mức 1', phu: 'dưới 30 mg/g', t: W('c4-5', 'UACR')},
              {tu: 0.32, den: 0.68, mau: VANG, nhan: 'Mức 2', phu: '30 đến 300 mg/g', t: W('c4-5', 'từ')},
              {tu: 0.68, den: 1, mau: DO, nhan: 'Mức 3', phu: 'trên 300 mg/g', t: W('c4-5', 'trên')},
            ]}
            moc={[{v: 0.32, nhan: '30', t: W('c4-5', 'từ')}, {v: 0.68, nhan: '300', t: W('c4-5', 'trên')}]}
          />
          </Hien>
          <Nguon t={t} tu={S('c4-5') + 0.8} text="Bộ Y tế, QĐ 2388/QĐ-BYT (2024); thước không vẽ đúng tỉ lệ" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c4-6"
      ben="r"
      rong
      ca={[{anh: IMG.bacSi, ben: null}, {tu: W('c4-6', 'năm') - 0.55, anh: N.kinhLup}, {tu: mw('c4-6', 'còn'), anh: IMG.thanHaiBen}, {tu: mw('c4-6', 'và'), anh: N.cauThanGan}]}
      the={
        <>
          <BangGiaiDoan t={t} />
          <Hien t={t} tu={S('c4-6') + 0.2} dy={0} style={{position: 'absolute', right: 60, top: 118, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: MAU.ham, textShadow: '0 2px 10px #000'}}>
            KDIGO 2024
          </Hien>
          <Nguon t={t} tu={S('c4-6') + 1} text="KDIGO 2024 (bảng rút gọn, minh họa)" />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c4-7"
      ca={[{anh: N.bacSiXem, ben: 'l'}, {tu: mw('c4-7', 'có'), anh: N.sieuAm, ben: 'r'}]}
      the={
        <>
          <Xep
            t={t}
            b="l"
            y={340}
            muc={[
              {tu: S('c4-7') + 0.2, den: mw('c4-7', 'có'), icon: 'mayDoDuong', text: 'eGFR', phu: 'mức lọc'},
              {tu: mw('c4-7', 'cả'), den: mw('c4-7', 'có'), icon: 'coc', text: 'UACR', phu: 'albumin trong nước tiểu'},
            ]}
          />
          <Xep
            t={t}
            b="r"
            y={340}
            muc={[
              {tu: mw('c4-7', 'siêu'), icon: 'than', text: 'Siêu âm thận'},
              {tu: mw('c4-7', 'các'), icon: 'ongNghiem', text: 'Xét nghiệm khác để tìm nguyên nhân'},
            ]}
          />
        </>
      }
    />

    <Chuoi
      t={t}
      id="c4-8"
      ben="r"
      ca={[{anh: N.doDuong}, {tu: mw('c4-8', 'tăng'), anh: N.doHaNhaLat}]}
      the={
        <>
          <Dau t={t} b="r" tu={mw('c4-8', 'Theo')} text="Thử máu và nước tiểu mỗi năm 1 lần nếu có" co={40} />
          <Xep
            t={t}
            b="r"
            y={370}
            co={44}
            muc={[
              {tu: mw('c4-8', 'đái'), icon: 'mayDoDuong', text: 'Đái tháo đường'},
              {tu: mw('c4-8', 'tăng'), icon: 'huyetAp', text: 'Tăng huyết áp'},
              {tu: mw('c4-8', 'yếu'), icon: 'dauHoi', text: 'Yếu tố nguy cơ khác'},
            ]}
          />
          <Nguon t={t} tu={mw('c4-8', 'Theo')} text="Bộ Y tế, QĐ 2388/QĐ-BYT (2024)" />
        </>
      }
    />

    <Chuoi t={t} id="c4-9" ben="r" rong keo ca={[{anh: N.hoSo}, {tu: mw('c4-9', 'điều'), anh: N.ghiChep}]} the={<XuHuong t={t} />} />
  </>
);
