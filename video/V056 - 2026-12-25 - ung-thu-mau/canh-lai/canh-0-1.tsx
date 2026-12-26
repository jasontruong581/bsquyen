/* V056, chương 0 (Mở đầu) và chương 1 (Ung thư máu là gì), nhịp cảnh bản 2: mỗi câu/ý một ảnh (xem canh-ke-hoach.md, "Nhịp cảnh bản 2").
   Cảnh NGHIÊM (không SFX, máy chậm): c0-1, c1-6. Thẻ nằm một bên (`ben`), ảnh rõ ở bên kia. x/y/w là pixel khung 1920x1080 (phụ đề nằm ở đáy, từ y ≈ 940). */
import {Nguon} from '../../src/common/khuon-lai';
import {SoLon, TheNhe, TieuDe} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {Hien, MAU} from '../../src/common/khuon-lai';
import {P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {C, S, W} from './moc';
import {ANH_MOI as N} from './anh-moi';
import {Chuong, IMG} from './chung';
import {Chuoi, mw, pn, Xep} from './nhip';

const HO_PHACH = 'rgba(255,190,90,0.5)';

/** Bảng bốn loại bệnh bạch cầu ở khối phải: hai cột (cấp/mạn) x hai hàng (dòng tủy/dòng lympho); c1-3 vẽ khung, c1-4 điền ô */
const BangBonLoai = ({t}: {t: number}) => {
  const cc = useCoChu();
  const xl = 1060;
  const x0 = 1220;
  const y0 = 420;
  const cw = 310;
  const ch = 210;
  const gap = 16;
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
      <TieuDe t={t} tu={W('c1-3', 'bệnh')} text="Bệnh bạch cầu: chia theo hai trục" top={190} co={40} style={{left: 1060, right: 60}} />
      {cot.map((c, i) => (
        <Hien key={i} t={t} tu={c.t} dy={0} style={{position: 'absolute', left: x0 + i * (cw + gap), top: y0 - 100, width: cw, textAlign: 'center', fontFamily: FONT}}>
          <Chu style={{fontWeight: 900, fontSize: cc(36), color: MAU.ham}}>{c.ten}</Chu>
          <Chu style={{fontWeight: 600, fontSize: cc(26), color: 'rgba(255,255,255,0.85)'}}>{c.phu}</Chu>
        </Hien>
      ))}
      {hang.map((h, r) => (
        <Hien key={r} t={t} tu={h.t} dy={0} style={{position: 'absolute', left: xl, top: y0 + r * (ch + gap), width: x0 - xl - 12, height: ch, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', fontFamily: FONT}}>
          <Chu style={{fontWeight: 900, fontSize: cc(32), textAlign: 'right', color: '#ffd9c2'}}>{h.ten}</Chu>
        </Hien>
      ))}
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <div key={`${r}${c}`} style={{position: 'absolute', left: x0 + c * (cw + gap), top: y0 + r * (ch + gap), width: cw, height: ch, borderRadius: 28, border: '3px dashed rgba(255,255,255,0.25)', opacity: P(t, W('c1-3', 'bệnh') + 0.4, 0.6)}} />
        )),
      )}
      {o.map((m) => {
        const sang = t >= m.t && t < m.t + 2.4;
        return (
          <Hien key={m.ma} t={t} tu={m.t - 0.1} dy={0} style={{position: 'absolute', left: x0 + m.c * (cw + gap), top: y0 + m.r * (ch + gap), width: cw, height: ch}}>
            <TheNhe sang={sang} style={{height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, background: 'rgba(26,5,10,0.84)', padding: '0 10px', textAlign: 'center'}}>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: cc(92), lineHeight: 1, color: sang ? MAU.ham : '#fff'}}>{m.ma}</div>
              <Chu style={{fontWeight: 600, fontSize: cc(25), color: 'rgba(255,255,255,0.9)'}}>{m.ten}</Chu>
            </TheNhe>
          </Hien>
        );
      })}
    </>
  );
};

/* ---------- chương 0 ---------- */
export const Canh0 = ({t}: {t: number}) => {
  const tHieu = mw('c0-2', 'video', 0, 0.1);
  const tNguon = mw('c0-2', 'dựa');
  const tRieng = mw('c0-2', 'video', 1, 0.1);
  const tVi = mw('c0-2', 'vì');
  const q = [mw('c0-2', 'ung', 0, 0.05), mw('c0-2', 'dấu'), mw('c0-2', 'khám'), mw('c0-2', 'điều')];
  const qMuc = [
    {icon: 'dauHoi', text: 'Ung thư máu là gì?'},
    {icon: 'canhBao', text: 'Dấu hiệu nào cần để ý?'},
    {icon: 'ongNghiem', text: 'Khám thế nào để biết chắc?'},
    {icon: 'thuoc', text: 'Điều trị ra sao?'},
  ];
  return (
    <>
      {/* c0-1 NGHIÊM: lời chia buồn chỉ có hình, không chữ; mở đầu mạnh bằng chữ to 1,9 giây đầu */}
      <Chuoi
        t={t}
        id="c0-1"
        nghiem
        ca={[
          {
            anh: IMG.tuy,
            moDau: true,
            from: {scale: 1.15, at: {x: 0.5, y: 0.45}},
            to: {scale: 1.3, at: {x: 0.5, y: 0.45}},
            glow: {x: 0.5, y: 0.45, radius: 0.34, color: HO_PHACH, from: 2.5, pulse: true},
            callouts: [{text: 'Tủy xương: nơi tạo ra máu', at: {x: 0.5, y: 0.45}, box: {x: 0.74, y: 0.22}, t: Math.max(W('c0-1', 'ung'), 2.4), end: mw('c0-1', 'giật', 0, 0.35)}],
            k: (
              <>
                <Chuong t={t} id="c0-1" so={0} />
                <MoDauManh t={t} text="Ung thư máu là gì?" />
              </>
            ),
          },
          {tu: mw('c0-1', 'giật', 0, 0.2), anh: N.tinTuc},
          {tu: mw('c0-1', 'xin', 0, 0.1), anh: N.neTrang},
        ]}
      />

      {/* c0-2: bốn câu hỏi nhanh, mỗi câu một ảnh; rồi từng ý một ảnh */}
      <Chuoi
        t={t}
        id="c0-2"
        ca={[
          {anh: IMG.mau, ben: 'l'},
          {tu: q[1], anh: IMG.metMoi, ben: 'l'},
          {tu: q[2], anh: IMG.ongMau, ben: 'l'},
          {tu: q[3], anh: IMG.hoaTri, ben: 'l'},
          {tu: tHieu, anh: IMG.banKham, ben: 'r'},
          {tu: tNguon, anh: N.banHoSo, ben: 'r'},
          {tu: tRieng, anh: N.cuaRiengTu, ben: 'r'},
          {tu: tVi, anh: IMG.giaDinh, ben: 'r'},
        ]}
        the={
          <>
            {qMuc.map((m, i) => (
              <Xep key={i} t={t} b="l" y={400} co={52} muc={[{tu: q[i], den: i < 3 ? q[i + 1] : tHieu, icon: m.icon, text: m.text, sang: true}]} />
            ))}
            <Xep t={t} b="r" y={400} co={46} muc={[{tu: tHieu, den: tNguon, icon: 'bacSi', text: 'Giải thích bằng ngôn ngữ dễ hiểu', sang: true}]} />
            <Xep t={t} b="r" y={400} co={46} muc={[{tu: tNguon, den: tRieng, icon: 'hoSo', text: 'Dựa trên các nguồn y khoa uy tín', sang: true}]} />
            <Xep t={t} b="r" y={400} co={46} muc={[{tu: tRieng, icon: 'khienBaoVe', text: 'Video không bàn về trường hợp của riêng ai', sang: true}]} />
          </>
        }
      />

      <Chuoi
        t={t}
        id="c0-3"
        ben="l"
        ca={[
          {anh: IMG.metMoi},
          {tu: mw('c0-3', 'phần'), anh: N.phoDong},
          {tu: mw('c0-3', 'mục'), anh: IMG.binhMinh, ben: null},
        ]}
        the={
          <Xep
            t={t}
            b="l"
            y={200}
            co={42}
            muc={[
              {tu: W('c0-3', 'các'), den: mw('c0-3', 'mục', 0, 0.2), icon: 'canhBao', text: 'Dấu hiệu rất giống bệnh thường gặp', sang: true},
              {tu: W('c0-3', 'phần'), den: mw('c0-3', 'mục', 0, 0.2), icon: 'khienBaoVe', text: 'Phần lớn người có dấu hiệu không bị ung thư máu', co: 38},
            ]}
          />
        }
      />
    </>
  );
};

/* ---------- chương 1 ---------- */
export const Canh1 = ({t}: {t: number}) => {
  const tTap = W('c1-2', 'tập');
  const tt = t >= tTap;
  const tBen = 'r' as const;
  return (
    <>
      {/* c1-1 và c1-2: ba nhóm bệnh, thẻ đứng yên bên phải, ảnh đổi theo từng ý */}
      <Chuoi
        t={t}
        id="c1-1"
        denId="c1-2"
        ben="r"
        ca={[
          {anh: IMG.mau, k: <Chuong t={t} id="c1-1" so={1} />},
          {tu: mw('c1-1', 'chứ'), anh: N.balamKinh},
          {tu: mw('c1-1', 'người'), anh: IMG.tuy},
          {tu: C('c1-2'), anh: IMG.mau},
          {tu: mw('c1-2', 'u lympho'), anh: N.hachBachHuyet},
          {tu: mw('c1-2', 'đa u'), anh: IMG.chau},
          {tu: mw('c1-2', 'mỗi'), anh: IMG.banKham},
          {tu: mw('c1-2', 'tập'), anh: IMG.phet},
        ]}
        the={
          <Xep
            t={t}
            b={tBen}
            y={190}
            gap={18}
            co={40}
            muc={[
              {tu: W('c1-1', 'ung') + 0.2, icon: 'dauHoi', text: 'Ung thư máu = cách gọi chung', sang: true, co: 42, h: 150},
              {tu: W('c1-1', 'bệnh bạch'), icon: 'giot', text: 'Bệnh bạch cầu', phu: 'Máu và tủy xương', phuTu: W('c1-2', 'bệnh bạch'), sang: tt, mo: 1, h: 150},
              {tu: W('c1-1', 'lympho'), icon: 'nhiemTrung', text: 'U lympho', phu: 'Hạch bạch huyết', phuTu: W('c1-2', 'u lympho'), mo: tt ? 0.4 : 1, h: 150},
              {tu: W('c1-1', 'đa u'), icon: 'xuong', text: 'Đa u tủy', phu: 'Tế bào trong tủy xương', phuTu: W('c1-2', 'đa u'), mo: tt ? 0.4 : 1, h: 150},
            ]}
          />
        }
      />

      {/* c1-3 và c1-4: một bảng bốn loại; mỗi loại một ảnh tế bào */}
      <Chuoi
        t={t}
        id="c1-3"
        denId="c1-4"
        ben="r"
        ca={[
          {anh: IMG.mauBenh},
          {tu: mw('c1-3', 'còn'), anh: N.manTinhRaiRac},
          {tu: mw('c1-3', 'và'), anh: IMG.phet},
          {tu: mw('c1-3', 'thuộc'), anh: N.haiDongTeBao},
          {tu: C('c1-4'), anh: IMG.ongMau},
          {tu: mw('c1-4', 'bạch', 0), anh: N.aml},
          {tu: mw('c1-4', 'bạch', 1), anh: N.all},
          {tu: mw('c1-4', 'bạch', 2), anh: N.cml},
          {tu: mw('c1-4', 'bạch', 3), anh: N.cll},
        ]}
        the={
          <>
            <BangBonLoai t={t} />
            <Nguon t={t} tu={W('c1-4', 'aml')} text="Hội Ung thư Hoa Kỳ" />
          </>
        }
      />

      <Chuoi
        t={t}
        id="c1-5"
        ben="l"
        ca={[
          {anh: N.giaDinhBaThe},
          {tu: mw('c1-5', 'ở trẻ'), anh: N.treCamBut},
          {tu: mw('c1-5', 'tính'), anh: N.phoDong},
          {tu: mw('c1-5', 'theo'), anh: N.banHoSo},
          {tu: mw('c1-5', 'tuổi trung'), anh: IMG.giaDinh},
        ]}
        the={
          <>
            <Xep t={t} b="l" y={190} muc={[{tu: W('c1-5', 'ở trẻ'), icon: 'nguoi', text: 'Ở trẻ em: ALL là loại hay gặp nhất', sang: true, co: 42, h: 170}]} />
            <SoLon t={t} tu={W('c1-5', 'tuổi trung')} so="khoảng 68" moTa="tuổi trung bình khi chẩn đoán" phu="tính chung mọi lứa tuổi" x={60} y={410} w={760} co={104} />
            <Nguon t={t} tu={W('c1-5', 'tuổi trung')} text="NCI SEER (2019–2023)" />
          </>
        }
      />

      {/* c1-6 NGHIÊM: hai thẻ số nối tiếp, tắt hẳn trước phụ đề cảnh sau */}
      <Chuoi
        t={t}
        id="c1-6"
        nghiem
        ben="r"
        ca={[
          {anh: N.quaDiaCau},
          {tu: mw('c1-6', 'thế giới'), anh: N.thanhPhoDem},
          {tu: mw('c1-6', 'ở việt'), anh: N.saiGonHoangHon},
          {tu: mw('c1-6', 'gần', 0, 0.15), anh: N.phongChoDongHo},
          {tu: mw('c1-6', 'gồm'), anh: N.hachBachHuyet},
        ]}
        the={
          <>
            <SoLon t={t} tu={S('c1-6') + 0.4} den={W('c1-6', 'ở việt') - 0.15} so="hơn 480.000" moTa="ca bệnh bạch cầu mới trên thế giới" phu="năm 2022, ước tính GLOBOCAN của IARC (WHO)" x={1100} y={260} w={760} co={96} />
            <SoLon t={t} tu={W('c1-6', 'ở việt')} so="gần 8.000" moTa="ca ung thư huyết học mới ở Việt Nam" phu="năm 2024, ước tính GLOBOCAN; gồm bệnh bạch cầu, u lympho và đa u tủy" x={1100} y={260} w={760} co={104} />
            <Nguon t={t} tu={S('c1-6') + 1} text="GLOBOCAN, IARC/WHO (Global Cancer Observatory)" />
          </>
        }
      />
    </>
  );
};
