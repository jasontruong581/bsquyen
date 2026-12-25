/* V056, chương 0 (Mở đầu) và chương 1 (Ung thư máu là gì). Cảnh NGHIÊM (không SFX, máy chậm): c0-1, c1-6.
   Toạ độ at/glow là phân số ảnh gốc, box là phân số khung, x/y/w là pixel khung 1920x1080 (phụ đề nằm ở đáy, từ y ≈ 940). */
import {Hien, LuoiThe, MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon, TheNhe, TieuDe} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {S, W} from './moc';
import {Chuong, HangTheLon, IMG, Phan, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.5)';

/** Bảng bốn loại bệnh bạch cầu: hai cột (cấp/mạn) x hai hàng (dòng tủy/dòng lympho), dùng cho c1-3 (khung) và c1-4 (điền ô) */
const BangBonLoai = ({t}: {t: number}) => {
  const cc = useCoChu();
  const x0 = 420;
  const y0 = 330;
  const cw = 600;
  const ch = 240;
  const gap = 28;
  const cot = [
    {ten: 'Cấp tính', phu: 'tiến triển nhanh', t: W('c1-3', 'cấp')},
    {ten: 'Mạn tính', phu: 'tiến triển chậm hơn', t: W('c1-3', 'mạn')},
  ];
  const hang = [
    {ten: 'Dòng tủy', t: W('c1-3', 'dòng tủy')},
    {ten: 'Dòng lympho', t: W('c1-3', 'dòng lympho')},
  ];
  const o = [
    {ma: 'AML', ten: 'Bạch cầu cấp dòng tủy', r: 0, c: 0, t: W('c1-4', 'aml')},
    {ma: 'ALL', ten: 'Bạch cầu cấp dòng lympho', r: 1, c: 0, t: W('c1-4', 'all')},
    {ma: 'CML', ten: 'Bạch cầu mạn dòng tủy', r: 0, c: 1, t: W('c1-4', 'cml')},
    {ma: 'CLL', ten: 'Bạch cầu mạn dòng lympho', r: 1, c: 1, t: W('c1-4', 'cll')},
  ];
  return (
    <>
      <TieuDe t={t} tu={S('c1-3') + 0.2} text="Bệnh bạch cầu: chia theo hai trục" top={150} co={50} />
      {cot.map((c, i) => (
        <Hien key={i} t={t} tu={c.t} dy={0} style={{position: 'absolute', left: x0 + i * (cw + gap), top: y0 - 110, width: cw, textAlign: 'center', fontFamily: FONT}}>
          <Chu style={{fontWeight: 900, fontSize: cc(46), color: MAU.ham}}>{c.ten}</Chu>
          <Chu style={{fontWeight: 600, fontSize: cc(32), color: 'rgba(255,255,255,0.85)'}}>{c.phu}</Chu>
        </Hien>
      ))}
      {hang.map((h, r) => (
        <Hien key={r} t={t} tu={h.t} dy={0} style={{position: 'absolute', left: 60, top: y0 + r * (ch + gap), width: x0 - 90, height: ch, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', fontFamily: FONT}}>
          <Chu style={{fontWeight: 900, fontSize: cc(44), textAlign: 'right', color: '#ffd9c2'}}>{h.ten}</Chu>
        </Hien>
      ))}
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <div key={`${r}${c}`} style={{position: 'absolute', left: x0 + c * (cw + gap), top: y0 + r * (ch + gap), width: cw, height: ch, borderRadius: 32, border: '3px dashed rgba(255,255,255,0.22)', opacity: P(t, S('c1-3') + 0.6, 0.6)}} />
        )),
      )}
      {o.map((m) => {
        const sang = t >= m.t && t < m.t + 2.6;
        return (
          <Hien key={m.ma} t={t} tu={m.t} dy={0} style={{position: 'absolute', left: x0 + m.c * (cw + gap), top: y0 + m.r * (ch + gap), width: cw, height: ch}}>
            <TheNhe sang={sang} style={{height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, background: 'rgba(26,5,10,0.78)'}}>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: cc(120), lineHeight: 1, color: sang ? MAU.ham : '#fff'}}>{m.ma}</div>
              <Chu style={{fontWeight: 600, fontSize: cc(32), color: 'rgba(255,255,255,0.9)'}}>{m.ten}</Chu>
            </TheNhe>
          </Hien>
        );
      })}
    </>
  );
};

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => (
  <>
    {/* c0-1 NGHIÊM: lời chia buồn chỉ có hình, không chữ; mở đầu mạnh bằng chữ to 1,9 giây đầu */}
    <Phan
      t={t}
      id="c0-1"
      src={IMG.tuy}
      moDau
      from={{scale: 1.15, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.4, at: {x: 0.5, y: 0.45}}}
      glow={{x: 0.5, y: 0.45, radius: 0.34, color: HO_PHACH, from: 2.5, pulse: true}}
      callouts={[{text: 'Tủy xương: nơi tạo ra máu', at: {x: 0.5, y: 0.45}, box: {x: 0.74, y: 0.22}, t: Math.max(W('c0-1', 'ung'), 2.4)}]}
    >
      <Chuong t={t} id="c0-1" so={0} />
      <MoDauManh t={t} text="Ung thư máu là gì?" />
    </Phan>

    <Phan
      t={t}
      id="c0-2"
      src={IMG.tuy}
      from={{scale: 1.4, at: {x: 0.5, y: 0.45}}}
      to={{scale: 1.75, at: {x: 0.46, y: 0.5}}}
    >
      <LuoiThe
        t={t}
        cot={4}
        nhe
        co={44}
        vung={{x: 110, y: 190, w: 1700, h: 400}}
        muc={[
          {bieuTuong: 'dauHoi', tieuDe: 'Là gì?', t: W('c0-2', 'là')},
          {bieuTuong: 'canhBao', tieuDe: 'Dấu hiệu?', t: W('c0-2', 'dấu')},
          {bieuTuong: 'ongNghiem', tieuDe: 'Khám thế nào?', t: W('c0-2', 'khám')},
          {bieuTuong: 'thuoc', tieuDe: 'Điều trị?', t: W('c0-2', 'điều')},
        ]}
      />
      <Hien t={t} tu={W('c0-2', 'video', 1)} dy={6} style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center'}}>
        <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 34, color: 'rgba(255,255,255,0.8)', background: 'rgba(26,5,10,0.55)', padding: '6px 22px', borderRadius: 16}}>Video không bàn về trường hợp của riêng ai</span>
      </Hien>
    </Phan>

    <Phan
      t={t}
      id="c0-3"
      src={IMG.metMoi}
      from={{scale: 1.1, at: {x: 0.5, y: 0.5}}}
      to={{scale: 1.3, at: {x: 0.46, y: 0.48}}}
      glow={{x: 0.5, y: 0.45, radius: 0.3, color: 'rgba(255,170,90,0.28)', from: S('c0-3') + 1}}
    >
      <TheChu t={t} tu={W('c0-3', 'các')} x={90} y={170} w={1000} icon="canhBao" text="Dấu hiệu rất giống bệnh thường gặp" co={42} sang />
      <TheChu t={t} tu={W('c0-3', 'phần')} x={90} y={350} w={1000} icon="khienBaoVe" text="Phần lớn người có dấu hiệu không bị ung thư máu" co={38} />
    </Phan>
  </>
);

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => (
  <>
    {/* c1-1 và c1-2 chung một ảnh nền mờ, một máy chạy suốt hai cảnh */}
    <Phan t={t} id="c1-1" denId="c1-2" src={IMG.mau} dim={0.4} blur={5} from={{scale: 1.05, at: {x: 0.5, y: 0.5}}} to={{scale: 1.25, at: {x: 0.55, y: 0.48}}}>
      <Chuong t={t} id="c1-1" so={1} />
      <TieuDe t={t} tu={S('c1-1') + 0.4} text="Ung thư máu = cách gọi chung" top={210} co={64} />
      <HangTheLon
        t={t}
        x={150}
        y={300}
        w={1620}
        h={470}
        co={54}
        tapTrung={W('c1-2', 'tập')}
        muc={[
          {icon: 'giot', text: 'Bệnh bạch cầu', phu: 'Máu và tủy xương', t: W('c1-1', 'bệnh bạch'), tPhu: W('c1-2', 'bệnh bạch')},
          {icon: 'nhiemTrung', text: 'U lympho', phu: 'Hạch bạch huyết', t: W('c1-1', 'lympho'), tPhu: W('c1-2', 'u lympho')},
          {icon: 'xuong', text: 'Đa u tủy', phu: 'Tế bào trong tủy xương', t: W('c1-1', 'đa u'), tPhu: W('c1-2', 'đa u')},
        ]}
      />
    </Phan>

    {/* c1-3 và c1-4: một bảng bốn loại, nền sơ đồ */}
    <Phan t={t} id="c1-3" denId="c1-4" src={IMG.phet} dim={0.62} blur={5} from={{scale: 1.15, at: {x: 0.4, y: 0.5}}} to={{scale: 1.6, at: {x: 0.6, y: 0.5}}}>
      <BangBonLoai t={t} />
      <Nguon t={t} tu={W('c1-4', 'aml')} text="Hội Ung thư Hoa Kỳ" />
    </Phan>

    <Phan t={t} id="c1-5" src={IMG.mau} from={{scale: 1.1, at: {x: 0.5, y: 0.5}}} to={{scale: 1.3, at: {x: 0.45, y: 0.5}}}>
      <TheChu t={t} tu={W('c1-5', 'trẻ')} x={90} y={170} w={1000} icon="nguoi" text="Ở trẻ em: ALL là loại hay gặp nhất" co={42} sang />
      <SoLon t={t} tu={W('c1-5', 'tuổi trung')} so="khoảng 68" moTa="tuổi trung bình khi chẩn đoán" phu="tính chung mọi lứa tuổi" x={90} y={380} w={1000} co={120} />
      <Nguon t={t} tu={W('c1-5', 'tuổi trung')} text="NCI SEER (2019–2023)" />
    </Phan>

    {/* c1-6 NGHIÊM: hai thẻ số nối tiếp, tắt hẳn trước phụ đề cảnh sau */}
    <Phan t={t} id="c1-6" src={IMG.mauBenh} dim={0.6} blur={6} from={{scale: 1.2, at: {x: 0.5, y: 0.5}}} to={{scale: 1.4, at: {x: 0.5, y: 0.5}}}>
      <SoLon t={t} tu={S('c1-6') + 0.4} den={W('c1-6', 'ở việt') - 0.15} so="hơn 480.000" moTa="ca bệnh bạch cầu mới trên thế giới" phu="năm 2022, ước tính GLOBOCAN của IARC (WHO)" x={260} y={250} w={1400} co={150} />
      <SoLon t={t} tu={W('c1-6', 'ở việt')} so="gần 8.000" moTa="ca ung thư huyết học mới ở Việt Nam" phu="năm 2024, ước tính GLOBOCAN; gồm bệnh bạch cầu, u lympho và đa u tủy" x={260} y={250} w={1400} co={150} />
      <Nguon t={t} tu={S('c1-6') + 1} text="GLOBOCAN, IARC/WHO (Global Cancer Observatory)" />
    </Phan>
  </>
);
