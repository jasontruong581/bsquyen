/* Các cảnh của V043 "Rượu bia đi đâu trong cơ thể?" (khuôn lai bản 2: ảnh AI 2.5D + thẻ 2D, khung dọc 1080x1920).
   Mỗi cảnh là một hàm nhận `t` (giây tuyệt đối), bọc trong <Cat> theo mốc cắt C(n)..CE(n) của moc.ts, nên video.tsx chỉ liệt kê cảnh theo thứ tự.
   Thẻ và nhãn của cảnh là `children` của CanhAnh (tự mờ hết trước mốc cắt, nhãn cũ tắt trước nhãn mới); thẻ trải qua nhiều cảnh bọc bằng LopPhu.
   Toạ độ nhãn/glow/flows (coords="anh") đọc thẳng trên file ảnh 1024x1536: x, y là phân số của ảnh; hộp nhãn `box` là phân số khung. Vùng an toàn: SAFE trong src/common/layout.ts. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {CanhAnh as CanhAnhGoc, type CanhAnhProps} from '../../src/common/canh-anh';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Cat, Hien, MAU, The, TheChu, Vien} from '../../src/common/khuon-lai';
import {LopPhu, MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {P} from '../../src/timeline';
import {anh, C, CE, E, S, W} from './moc';

/** Mọi cảnh: tắt parallax (không còn xoay vòng), máy đi đều một chiều, sáng đều như trung bình bản cũ */
const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc {...p} parallax={false} tuyenTinh sangDeu={1.45} />;

const HOHPHACH = 'rgba(255,170,40,0.7)';
const VANG = '#FFB347';

/** Chip "CHẶNG n: ..." ở đầu khung, giữ suốt chặng */
const Chang = ({t, tu, den, so, ten}: {t: number; tu: number; den: number; so?: number; ten: string}) => (
  <Hien t={t} tu={tu} den={den} style={{position: 'absolute', left: 0, right: 0, top: SAFE.labelTop + 30, display: 'flex', justifyContent: 'center'}}>
    <Vien so={so} text={ten} />
  </Hien>
);

/* ---------- s1: ly bia, hook ---------- */
const Canh1 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(1)} den={CE(1)}>
    <CanhAnh
      t={t}
      src={anh('s1-ly-bia.png')}
      coords="anh"
      start={0}
      end={CE(1)}
      moDau
      from={{scale: 1.05, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.28, at: {x: 0.55, y: 0.36}}}
      glow={{x: 0.5, y: 0.36, radius: 0.34, color: HOHPHACH, from: 2.0}}
    >
      <MoDauManh t={t} text="Ly bia đi đâu trong cơ thể?" />
      <TheChu t={t} tu={W(1, 'hành') - 0.1} den={E(1) + 0.2} text="HÀNH TRÌNH CỦA CỒN" />
    </CanhAnh>
  </Cat>
);

/* ---------- s2: Chặng 1, dạ dày rồi ruột non ---------- */
const Canh2 = ({t}: {t: number}) => {
  const cat = W(2, 'ruột', 1) - 0.15; // "thấm qua thành dạ dày và ruột": sang ảnh ruột đúng lúc nói tới ruột lần hai
  return (
    <>
      <Cat t={t} tu={C(2)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s2-duong-tieu-hoa.png')}
          coords="anh"
          start={C(2)}
          end={cat}
          from={{scale: 1.26, at: {x: 0.45, y: 0.42}}}
          to={{scale: 1.18, at: {x: 0.5, y: 0.5}}}
          callouts={[
            {text: 'Dạ dày', at: {x: 0.66, y: 0.5}, box: {x: 0.3, y: 0.33}, t: W(2, 'dạ'), end: W(2, 'ruột') - 0.1},
            {text: 'Ruột non', at: {x: 0.2, y: 0.72}, box: {x: 0.2, y: 0.5}, t: W(2, 'ruột'), end: cat - 0.1},
          ]}
          flows={[{from: {x: 0.5, y: 0.14}, to: {x: 0.62, y: 0.5}, t: C(2) + 0.4, end: W(2, 'ruột') - 0.1, color: VANG, cong: 0.1}]}
        />
      </Cat>
      <Cat t={t} tu={cat} den={CE(2)}>
        <CanhAnh
          t={t}
          src={anh('s2-ruot-non-hap-thu.png')}
          coords="anh"
          start={cat}
          end={CE(2)}
          from={{scale: 1.08, at: {x: 0.5, y: 0.45}}}
          to={{scale: 1.24, at: {x: 0.55, y: 0.5}}}
          glow={{x: 0.6, y: 0.64, radius: 0.22, color: HOHPHACH, from: cat + 0.5}}
          callouts={[{text: 'Vào máu', at: {x: 0.47, y: 0.42}, box: {x: 0.76, y: 0.3}, t: W(2, 'máu')}]}
          flows={[{from: {x: 0.36, y: 0.1}, to: {x: 0.55, y: 0.6}, t: cat + 0.3, color: VANG, cong: -0.15}]}
        />
      </Cat>
      {/* Chặng 1 kéo qua cả s3 (đến hết lời về não) */}
      <LopPhu t={t} den={E(3) + 0.1}>
        <Chang t={t} tu={S(2)} den={E(3) + 0.1} so={1} ten="VÀO MÁU" />
      </LopPhu>
    </>
  );
};

/* ---------- s3: lên não ---------- */
const Canh3 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(3)} den={CE(3)}>
    <CanhAnh
      t={t}
      src={anh('s3-nao-mach-mau.png')}
      coords="anh"
      start={C(3)}
      end={CE(3)}
      from={{scale: 1.08, at: {x: 0.5, y: 0.4}}}
      to={{scale: 1.32, at: {x: 0.5, y: 0.42}}}
      glow={{x: 0.55, y: 0.5, radius: 0.24, color: HOHPHACH, from: C(3) + 0.8, pulse: true}}
      callouts={[{text: 'Não', at: {x: 0.42, y: 0.22}, box: {x: 0.3, y: 0.3}, t: W(3, 'não'), end: W(3, 'làm') - 0.1}]}
      flows={[{from: {x: 0.56, y: 0.66}, to: {x: 0.52, y: 0.36}, t: C(3) + 0.5, color: VANG, cong: 0.12}]}
    />
  </Cat>
);

/* ---------- s4: Chặng 2, gan ---------- */
const Canh4 = ({t}: {t: number}) => {
  const cat = W(4, 'Một') - 0.3; // câu enzyme ADH: vào tế bào gan
  return (
    <>
      <Cat t={t} tu={C(4)} den={cat}>
        <CanhAnh
          t={t}
          src={anh('s4-gan-tinh-mach-cua.png')}
          coords="anh"
          start={C(4)}
          end={cat}
          from={{scale: 1.3, at: {x: 0.6, y: 0.5}}}
          to={{scale: 1.05, at: {x: 0.5, y: 0.34}}}
          callouts={[{text: 'Gan', at: {x: 0.62, y: 0.2}, box: {x: 0.82, y: 0.4}, t: W(4, 'gan'), end: W(4, 'Phần')}]}
          flows={[{from: {x: 0.7, y: 0.58}, to: {x: 0.48, y: 0.36}, t: W(4, 'Phần'), end: cat - 0.05, color: VANG, cong: 0.12}]}
        />
      </Cat>
      <Cat t={t} tu={cat} den={CE(4)}>
        <CanhAnh
          t={t}
          src={anh('s4-te-bao-gan.png')}
          coords="anh"
          start={cat}
          end={CE(4)}
          from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
          to={{scale: 1.28, at: {x: 0.5, y: 0.32}}}
          callouts={[{text: 'Enzyme ADH', at: {x: 0.5, y: 0.3}, box: {x: 0.76, y: 0.42}, t: W(4, 'ADH') - 0.3}]}
          flows={[{from: {x: 0.2, y: 0.13}, to: {x: 0.46, y: 0.29}, t: cat + 0.2, color: VANG, cong: -0.2}]}
        />
      </Cat>
      {/* Chặng 2 từ s4 hết s6 (đến câu "nhỏ") */}
      <LopPhu t={t} den={W(6, 'nhỏ') - 0.3}>
        <Chang t={t} tu={S(4)} den={W(6, 'nhỏ') - 0.3} so={2} ten="GAN XỬ LÝ" />
      </LopPhu>
    </>
  );
};

/* ---------- s5: sơ đồ cồn → acetaldehyde → acetate → nước + khí cacbonic ---------- */
type Buoc = {tieuDe: string; phu?: string; mau: string; t: number; noi?: string};
const Canh5 = ({t}: {t: number}) => {
  const cc = useCoChu();
  const buoc: Buoc[] = [
    {tieuDe: 'Cồn', mau: MAU.ham, t: S(5), noi: 'enzyme ADH'},
    {tieuDe: 'Acetaldehyde', phu: 'chất độc với tế bào', mau: MAU.do, t: W(5, 'Acetaldehyde'), noi: 'enzyme thứ hai'},
    {tieuDe: 'Acetate', mau: '#ffd9a0', t: W(5, 'acetate'), noi: 'tiếp tục xử lý'},
    {tieuDe: 'Nước + khí cacbonic', mau: MAU.xanh, t: W(5, 'nước')},
  ];
  const top = 410;
  const cao = 140;
  const gap = 50;
  return (
    <Cat t={t} tu={C(5)} den={CE(5)}>
      <CanhAnh t={t} src={anh('s4-te-bao-gan.png')} coords="anh" start={C(5)} end={CE(5)} from={{scale: 1.3, at: {x: 0.42, y: 0.4}}} to={{scale: 1.3, at: {x: 0.58, y: 0.4}}} dim={0.55} blur={5}>
        {buoc.map((b, i) => {
          const y = top + i * (cao + gap);
          const dang = t >= b.t && (i === buoc.length - 1 || t < buoc[i + 1].t);
          const nhay = 8 * Math.abs(Math.sin((t - (buoc[i + 1]?.t ?? 0)) * 4));
          return (
            <div key={i}>
              <Hien t={t} tu={b.t} style={{position: 'absolute', left: 160, width: 760, top: y}}>
                <The sang={dang} style={{height: cao, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderColor: dang ? b.mau : 'rgba(255,255,255,0.16)'}}>
                  <Chu style={{fontWeight: 900, fontSize: b.tieuDe.length > 14 ? 54 : 66, color: b.mau, lineHeight: 1.1}}>{b.tieuDe}</Chu>
                  {b.phu && <Chu style={{fontWeight: 600, fontSize: cc(36), marginTop: 8}}>{b.phu}</Chu>}
                </The>
              </Hien>
              {b.noi && i < buoc.length - 1 && (
                <Hien t={t} tu={buoc[i + 1].t} dy={0} style={{position: 'absolute', left: 160, width: 760, top: y + cao, height: gap, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: FONT, fontWeight: 700, fontSize: cc(34), color: '#fff'}}>
                  <span style={{fontSize: 48, color: MAU.ham, lineHeight: 1, transform: `translateY(${nhay}px)`}}>↓</span>
                  <span style={{background: 'rgba(26,5,10,0.7)', borderRadius: 14, padding: '2px 14px', whiteSpace: 'nowrap'}}>{b.noi}</span>
                </Hien>
              )}
            </div>
          );
        })}
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s6: gan làm từng chút một ---------- */
const Canh6 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(6)} den={CE(6)}>
    <CanhAnh
      t={t}
      src={anh('s6-mau-chay-vong.png')}
      coords="anh"
      start={C(6)}
      end={CE(6)}
      from={{scale: 1.45, at: {x: 0.4, y: 0.4}}}
      to={{scale: 1.45, at: {x: 0.62, y: 0.44}}}
      glow={{x: 0.6, y: 0.4, radius: 0.3, color: HOHPHACH, from: S(6) + 3.5}}
      flows={[
        {from: {x: 0.2, y: 0.4}, to: {x: 0.72, y: 0.62}, t: W(6, 'chạy') - 0.2, color: VANG, cong: -0.18},
        {from: {x: 0.78, y: 0.3}, to: {x: 0.3, y: 0.2}, t: W(6, 'chạy') + 0.8, color: '#ff8a5c', cong: -0.2},
      ]}
    >
      <TheChu t={t} tu={W(6, 'nhỏ') - 0.2} den={E(6) + 0.1} text="GAN LÀM TỪNG CHÚT" />
      <Hien t={t} tu={W(6, 'nhỏ') + 0.2} den={E(6) + 0.1} style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center'}}>
        <div style={{width: 130, height: 130, borderRadius: '50%', background: 'rgba(26,5,10,0.8)', border: `3px solid ${MAU.ham}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${P(t, W(6, 'nhỏ'), 5) * 180}deg)`}}>
          <BieuTuong ten="dongHoCat" size={84} color={MAU.ham} />
        </div>
      </Hien>
    </CanhAnh>
  </Cat>
);

/* ---------- s7: Chặng 3, từ gan nhiễm mỡ đến xơ gan ---------- */
const BUOC_GAN = [
  {dong1: 'GAN', dong2: 'NHIỄM MỠ', mau: MAU.vang, tu: 'nhiễm'},
  {dong1: 'VIÊM', dong2: 'GAN', mau: '#ff9a3c', tu: 'viêm'},
  {dong1: 'XƠ', dong2: 'GAN', mau: MAU.do, tu: 'xơ'},
] as const;
const Canh7 = ({t}: {t: number}) => {
  const doi = W(7, 'viêm') - 0.15; // trượt sang ảnh xơ gan trong lúc nói "viêm gan, rồi xơ gan"
  const p = P(t, doi, 0.9);
  const buoc = BUOC_GAN.map((b) => ({...b, t: W(7, b.tu)}));
  return (
    <Cat t={t} tu={C(7)} den={CE(7)}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${-p * 220}px)`}}>
          <CanhAnh t={t} src={anh('s7-gan-nhiem-mo.png')} coords="anh" start={C(7)} end={CE(7)} from={{scale: 1.15, at: {x: 0.5, y: 0.4}}} to={{scale: 1.28, at: {x: 0.5, y: 0.4}}} glow={{x: 0.5, y: 0.4, radius: 0.3, color: 'rgba(255,190,70,0.55)', from: W(7, 'nhiễm') - 0.2, end: doi + 0.3}} />
        </div>
        {p > 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - p) * 1080}px)`}}>
            <CanhAnh t={t} src={anh('s7-xo-gan.png')} coords="anh" start={doi} end={CE(7)} from={{scale: 1.14, at: {x: 0.5, y: 0.4}}} to={{scale: 1.22, at: {x: 0.5, y: 0.4}}} glow={{x: 0.5, y: 0.42, radius: 0.28, color: 'rgba(255,60,50,0.5)', from: W(7, 'xơ') - 0.1}} />
          </div>
        )}
      </div>
      <LopPhu t={t} den={CE(7)}>
        <Chang t={t} tu={S(7) - 0.05} den={CE(7)} so={3} ten="NGHIÊM TÚC" />
        <div style={{position: 'absolute', left: 40, right: 40, top: SAFE.labelTop + 160, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8}}>
          {buoc.map((b, i) => {
            const dang = t >= b.t && (i === buoc.length - 1 || t < buoc[i + 1].t);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8}}>
                {i > 0 && (
                  <Hien t={t} tu={b.t} dy={0}>
                    <span style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#fff', display: 'inline-block', transform: `translateX(${6 * Math.sin((t - b.t) * 6)}px)`}}>→</span>
                  </Hien>
                )}
                <Hien t={t} tu={b.t} dy={14}>
                  <The sang={dang} style={{width: 262, height: 130, borderColor: dang ? b.mau : 'rgba(255,255,255,0.16)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: b.mau}}>
                    <div>{b.dong1}</div>
                    <div>{b.dong2}</div>
                  </The>
                </Hien>
              </div>
            );
          })}
        </div>
      </LopPhu>
    </Cat>
  );
};

/* ---------- s8: tin tốt ---------- */
const Canh8 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(8)} den={CE(8)}>
    <CanhAnh t={t} src={anh('s8-gan-khoe.png')} coords="anh" start={C(8)} end={CE(8)} from={{scale: 1.0, at: {x: 0.5, y: 0.4}}} to={{scale: 1.14, at: {x: 0.5, y: 0.4}}} glow={{x: 0.5, y: 0.37, radius: 0.4, color: 'rgba(255,200,80,0.6)', from: C(8)}}>
      <Chang t={t} tu={S(8)} den={W(8, 'gan') + 0.5} ten="TIN TỐT" />
      <TheChu t={t} tu={W(8, 'thường') - 0.2} den={E(8) + 0.15} text="GAN CÓ THỂ HỒI PHỤC" />
    </CanhAnh>
  </Cat>
);

/* ---------- s9: tim, rồi thẻ nghiêm túc về rượu bia và ung thư ---------- */
const Canh9 = ({t}: {t: number}) => {
  const the = W(9, 'Và') - 0.1;
  return (
    <>
      <Cat t={t} tu={C(9)} den={the}>
        <CanhAnh
          t={t}
          src={anh('s9-tim.png')}
          coords="anh"
          start={C(9)}
          end={CE(9)}
          hetCanh={the}
          from={{scale: 1.05, at: {x: 0.5, y: 0.4}}}
          to={{scale: 1.28, at: {x: 0.5, y: 0.42}}}
          glow={{x: 0.5, y: 0.48, radius: 0.2, color: 'rgba(255,60,50,0.5)', from: W(9, 'tim') - 0.1, end: the}}
          callouts={[{text: 'Cơ tim', at: {x: 0.5, y: 0.48}, box: {x: 0.3, y: 0.28}, t: W(9, 'tim') - 0.15, end: the - 0.1}]}
        />
      </Cat>
      <Cat t={t} tu={the} den={CE(9)}>
        <CanhAnh t={t} src={anh('s9-tim.png')} coords="anh" start={the} end={CE(9)} from={{scale: 1.24, at: {x: 0.5, y: 0.42}}} to={{scale: 1.36, at: {x: 0.5, y: 0.42}}} dim={0.9} blur={10}>
          <Hien t={t} tu={the} dy={0} style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 300, transform: `scale(${1 + 0.035 * P(t, the, CE(9) - the, (x) => x)})`}}>
            <The style={{padding: '56px 48px', textAlign: 'center', borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(14,2,6,0.9)'}}>
              <div style={{fontWeight: 800, fontSize: 52, color: MAU.ham, letterSpacing: 2}}>RƯỢU BIA</div>
              <Chu style={{fontWeight: 900, fontSize: 84, lineHeight: 1.18, marginTop: 18}}>CHẤT GÂY UNG THƯ ĐÃ BIẾT Ở NGƯỜI</Chu>
              <div style={{width: 120 + 24 * Math.sin(t * 2.2), height: 8, borderRadius: 4, background: MAU.ham, margin: '36px auto 28px'}} />
              <Chu style={{fontWeight: 600, fontSize: 44, lineHeight: 1.35, color: 'rgba(255,255,255,0.9)'}}>Nguy cơ một số loại ung thư tăng ở bất kỳ mức uống nào</Chu>
              <div style={{fontWeight: 600, fontSize: 36, marginTop: 20, color: 'rgba(255,255,255,0.7)'}}>Nguồn: CDC</div>
            </The>
          </Hien>
        </CanhAnh>
      </Cat>
    </>
  );
};

/* ---------- s10: việc nên làm ---------- */
const Canh10 = ({t}: {t: number}) => {
  const the = [
    {bieuTuong: 'ly', chu: 'ÍT HƠN', t: W(10, 'Uống')},
    {bieuTuong: 'lich', chu: 'THƯA HƠN', t: W(10, 'thưa')},
    {bieuTuong: 'bacSi', chu: 'NÓI VỚI BÁC SĨ', t: W(10, 'hãy') - 0.2},
  ];
  return (
    <Cat t={t} tu={C(10)} den={CE(10)}>
      <CanhAnh t={t} src={anh('s8-gan-khoe.png')} coords="anh" start={C(10)} end={CE(10)} from={{scale: 1.25, at: {x: 0.35, y: 0.4}}} to={{scale: 1.25, at: {x: 0.65, y: 0.4}}} dim={0.3} glow={{x: 0.5, y: 0.37, radius: 0.36, color: 'rgba(255,200,80,0.45)', from: C(10)}}>
        <Hien t={t} tu={S(10)} den={E(10) + 0.3} style={{position: 'absolute', left: 0, right: 0, top: SAFE.labelTop + 30, display: 'flex', justifyContent: 'center'}}>
          <Vien text="VẬY MÌNH LÀM GÌ?" />
        </Hien>
        {the.map((c, i) => {
          const dang = t >= c.t && (i === the.length - 1 || t < the[i + 1].t);
          return (
            <Hien key={i} t={t} tu={c.t} style={{position: 'absolute', left: 70, right: SAFE.rightMargin - 30, top: 430 + i * 240}}>
              <The sang={dang} style={{height: 200, display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px'}}>
                <div style={{width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,179,71,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${dang ? 1 + 0.05 * Math.sin((t - c.t) * 5) : 1})`}}>
                  <BieuTuong ten={c.bieuTuong} size={92} color={MAU.ham} />
                </div>
                <Chu style={{fontWeight: 900, fontSize: c.chu.length > 10 ? 62 : 78, lineHeight: 1.1}}>{c.chu}</Chu>
              </The>
            </Hien>
          );
        })}
      </CanhAnh>
    </Cat>
  );
};

/* ---------- s11: đóng vòng về ly bia ---------- */
const Canh11 = ({t}: {t: number}) => (
  <Cat t={t} tu={C(11)} den={CE(11)}>
    <CanhAnh t={t} src={anh('s1-ly-bia.png')} coords="anh" start={C(11)} end={CE(11)} hetCanh={CE(11) + 1} from={{scale: 1.28, at: {x: 0.55, y: 0.36}}} to={{scale: 1.05, at: {x: 0.5, y: 0.45}}} glow={{x: 0.5, y: 0.36, radius: 0.34, color: HOHPHACH, from: C(11)}} />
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
  </>
);
