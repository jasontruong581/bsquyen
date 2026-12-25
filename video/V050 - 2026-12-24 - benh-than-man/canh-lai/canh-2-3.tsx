/* V050, chương 2 (Vì sao thận yếu dần) và chương 3 (Dấu hiệu và biến chứng). c3-6 là cảnh NGHIÊM (tim và đột quỵ): không SFX. */
import {BieuTuong} from '../../src/common/bieu-tuong';
import {Hien, LuoiThe, MAU, Nguon, Vien} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {LuoiAnh, TheNhe, ThuocDo, TieuDe} from '../../src/common/khuon-lai-them';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {anh, S, W} from './moc';
import {Chuong, IMG, Phan, TheChu} from './chung';

const HO_PHACH = 'rgba(255,190,90,0.6)';
const HONG = 'rgba(255,90,100,0.55)';


/* ---------- chương 2 ---------- */
export const Canh2 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c2-1" src={IMG.thanCat} from={{scale: 1.2, at: {x: 0.55, y: 0.45}}} to={{scale: 1.4, at: {x: 0.55, y: 0.4}}}>
      <Chuong t={t} id="c2-1" so={2} />
      <TieuDe t={t} tu={S('c2-1') + 0.2} text="Hai nguyên nhân thường gặp nhất ở người lớn" top={150} co={50} />
      <LuoiAnh
        t={t}
        cot={2}
        vung={{x: 120, y: 250, w: 1680, h: 640}}
        co={46}
        muc={[
          {src: anh(IMG.duongHuyet), pos: '50% 35%', zoom: 1.3, bieuTuong: 'duong', tieuDe: 'Đái tháo đường', t: W('c2-1', 'đái')},
          {src: anh(IMG.machMau), pos: '30% 40%', zoom: 1.3, bieuTuong: 'huyetAp', tieuDe: 'Tăng huyết áp', t: W('c2-1', 'tăng')},
        ]}
      />
      <Hien t={t} tu={W('c2-1', 'tăng')} dy={0} style={{position: 'absolute', left: 960 - 85, top: 450}}>
        <div style={{width: 170, height: 170, borderRadius: '50%', background: 'rgba(54,12,22,0.92)', border: `5px solid ${MAU.ham}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(255,179,71,0.5)'}}>
          <BieuTuong ten="than" size={110} color={MAU.ham} width={4} />
        </div>
      </Hien>
      <Nguon t={t} tu={S('c2-1') + 1} text="NIDDK (NIH)" />
    </Phan>

    <Phan
      t={t}
      id="c2-2"
      src={IMG.duongHuyet}
      from={{scale: 1.15, at: {x: 0.5, y: 0.35}}}
      to={{scale: 1.8, at: {x: 0.42, y: 0.35}}}
      glow={{x: 0.45, y: 0.35, radius: 0.3, color: HO_PHACH, from: S('c2-2'), pulse: true}}
      callouts={[
        {text: 'Hạt đường dư trong máu', at: {x: 0.4, y: 0.3}, box: {x: 0.22, y: 0.7}, t: S('c2-2') + 0.2},
        {text: 'Thành mạch bị tổn thương', at: {x: 0.62, y: 0.55}, box: {x: 0.78, y: 0.7}, t: W('c2-2', 'hỏng')},
      ]}
    >
      <Hien t={t} tu={S('c2-2')} dy={0} style={{position: 'absolute', left: 70, top: 160}}>
        <Vien text="ĐƯỜNG HUYẾT CAO KÉO DÀI" style={{fontSize: 34, padding: '8px 28px'}} />
      </Hien>
    </Phan>

    <Phan
      t={t}
      id="c2-3"
      src={IMG.machMau}
      from={{scale: 1.15, at: {x: 0.5, y: 0.38}}}
      to={{scale: 1.7, at: {x: 0.55, y: 0.38}}}
      glow={{x: 0.82, y: 0.38, radius: 0.18, color: HONG, from: S('c2-3'), pulse: true}}
      callouts={[
        {text: 'Thành mạch dày lên', at: {x: 0.3, y: 0.28}, box: {x: 0.2, y: 0.68}, t: S('c2-3') + 0.2},
        {text: 'Lòng mạch hẹp lại', at: {x: 0.82, y: 0.38}, box: {x: 0.78, y: 0.7}, t: W('c2-3', 'mạch')},
      ]}
    >
      <Hien t={t} tu={S('c2-3')} dy={0} style={{position: 'absolute', left: 70, top: 160}}>
        <Vien text="HUYẾT ÁP CAO" style={{fontSize: 34, padding: '8px 28px'}} />
      </Hien>
    </Phan>

    <Phan t={t} id="c2-4" src={IMG.doHuyetAp} from={{scale: 1.4, at: {x: 0.3, y: 0.3}}} to={{scale: 1.7, at: {x: 0.4, y: 0.45}}}>
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={170}
        co={38}
        vung={{x: 1040, y: 160, w: 810, h: 700}}
        muc={[
          {bieuTuong: 'duong', tieuDe: 'Đái tháo đường', phu: 'âm thầm', t: S('c2-4') + 0.2},
          {bieuTuong: 'huyetAp', tieuDe: 'Tăng huyết áp', phu: 'âm thầm', t: W('c2-4', 'nên')},
          {bieuTuong: 'dienThoai', tieuDe: 'Xem thêm trên kênh', phu: 'video về đái tháo đường', t: W('c2-4', 'Kênh')},
          {bieuTuong: 'dienThoai', tieuDe: 'Xem thêm trên kênh', phu: 'video về tăng huyết áp', t: W('c2-4', 'một', 1)},
        ]}
      />
    </Phan>

    <Phan t={t} id="c2-5" src={IMG.thanHaiBen} from={{scale: 1.4, at: {x: 0.62, y: 0.5}}} to={{scale: 1.6, at: {x: 0.3, y: 0.5}}}>
      <LuoiThe
        t={t}
        cot={3}
        nhe
        cao={300}
        co={40}
        vung={{x: 100, y: 160, w: 1720, h: 640}}
        muc={[
          {bieuTuong: 'than', tieuDe: 'Bệnh của cầu thận', t: W('c2-5', 'cầu')},
          {bieuTuong: 'than', tieuDe: 'Thận đa nang', t: W('c2-5', 'đa')},
          {bieuTuong: 'hat', tieuDe: 'Sỏi thận', phu: 'có biến chứng', t: W('c2-5', 'sỏi')},
          {bieuTuong: 'nhiemTrung', tieuDe: 'Nhiễm trùng', t: W('c2-5', 'nhiễm')},
          {bieuTuong: 'loThuoc', tieuDe: 'Một số thuốc', phu: 'độc cho thận', t: W('c2-5', 'thuốc')},
          {bieuTuong: 'tim', tieuDe: 'Bệnh gan, bệnh tim', phu: 'làm hại thận', t: W('c2-5', 'gan')},
        ]}
      />
      <TheChu t={t} tu={W('c2-5', 'Sỏi', 1)} x={470} y={830} w={980} icon="dienThoai" text="Sỏi thận: có video ngắn trên kênh" co={38} />
    </Phan>

    <Phan t={t} id="c2-6" src={IMG.thanCat} from={{scale: 1.3, at: {x: 0.5, y: 0.4}}} to={{scale: 1.5, at: {x: 0.6, y: 0.45}}}>
      <TieuDe t={t} tu={S('c2-6') + 0.1} text="Nguy cơ cao hơn nếu có" top={130} co={50} />
      <LuoiAnh
        t={t}
        cot={4}
        vung={{x: 100, y: 210, w: 1720, h: 660}}
        co={38}
        muc={[
          {src: anh(IMG.duongHuyet), pos: '50% 35%', zoom: 1.7, bieuTuong: 'duong', tieuDe: 'Đái tháo đường', t: W('c2-6', 'đái')},
          {src: anh(IMG.doHuyetAp), pos: '35% 35%', zoom: 1.8, bieuTuong: 'huyetAp', tieuDe: 'Tăng huyết áp', t: W('c2-6', 'tăng')},
          {src: anh(IMG.machMau), pos: '28% 40%', zoom: 1.7, bieuTuong: 'tim', tieuDe: 'Bệnh tim mạch', t: W('c2-6', 'bệnh')},
          {src: anh(IMG.thanHaiBen), pos: '62% 50%', zoom: 1.9, bieuTuong: 'hoSoNguoiThan', tieuDe: 'Người nhà từng bị bệnh thận', t: W('c2-6', 'người')},
        ]}
      />
    </Phan>

    <Phan
      t={t}
      id="c2-7"
      src={IMG.bacSi}
      from={{scale: 1.1, at: {x: 0.55, y: 0.45}}}
      to={{scale: 1.6, at: {x: 0.35, y: 0.45}}}
      callouts={[{text: 'Hỏi bác sĩ về xét nghiệm thận', at: {x: 0.2, y: 0.5}, box: {x: 0.64, y: 0.28}, t: W('c2-7', 'hỏi')}]}
    >
      <TheChu t={t} tu={W('c2-7', 'dù')} x={70} y={760} w={920} icon="tick" text="Dù bạn thấy mình vẫn khoẻ" co={42} sang />
    </Phan>
  </>
);

/* ---------- chương 3 ---------- */
export const Canh3 = ({t}: {t: number}) => (
  <>
    <Phan t={t} id="c3-1" src={IMG.haiThan} from={{scale: 1.6, at: {x: 0.5, y: 0.42}}} to={{scale: 1.25, at: {x: 0.5, y: 0.42}}} glow={{x: 0.5, y: 0.4, radius: 0.3, color: HONG, from: S('c3-1'), pulse: true}}>
      <Chuong t={t} id="c3-1" so={3} />
      <ThuocDo
        t={t}
        x={160}
        y={450}
        w={1600}
        h={86}
        co={40}
        doan={[
          {tu: 0, den: 0.45, mau: 'rgba(95,200,150,0.9)', nhan: 'Giai đoạn đầu', phu: 'thường chưa có triệu chứng', t: S('c3-1') + 0.3},
          {tu: 0.45, den: 1, mau: 'rgba(217,138,58,0.55)', nhan: 'Khi thận yếu nhiều hơn', phu: 'triệu chứng có thể xuất hiện', t: S('c3-1') + 1.2},
        ]}
      />
      <TheChu t={t} tu={W('c3-1', 'Chính')} x={420} y={760} w={1080} icon="ongNghiem" text="Vì thế xét nghiệm mới quan trọng" sang />
      <Nguon t={t} tu={S('c3-1') + 1} text="NIDDK (NIH)" />
    </Phan>

    <Phan t={t} id="c3-2" src={IMG.nuocTieuBot} from={{scale: 1.15, at: {x: 0.3, y: 0.42}}} to={{scale: 1.35, at: {x: 0.34, y: 0.42}}} callouts={[{text: 'Lớp bọt trên nước tiểu', at: {x: 0.47, y: 0.3}, box: {x: 0.8, y: 0.3}, t: W('c3-2', 'nước')}]}>
      <LuoiThe
        t={t}
        cot={2}
        nhe
        cao={225}
        co={38}
        vung={{x: 70, y: 150, w: 1060, h: 740}}
        muc={[
          {bieuTuong: 'mat', tieuDe: 'Mệt mỏi', t: W('c3-2', 'mệt')},
          {bieuTuong: 'trang', tieuDe: 'Khó ngủ', t: W('c3-2', 'khó')},
          {bieuTuong: 'bot', tieuDe: 'Nước tiểu có bọt', t: W('c3-2', 'nước')},
          {bieuTuong: 'canNang', tieuDe: 'Sụt cân', t: W('c3-2', 'sụt')},
          {bieuTuong: 'khoKhe', tieuDe: 'Chán ăn, buồn nôn', t: W('c3-2', 'chán')},
          {bieuTuong: 'chuotRut', tieuDe: 'Chuột rút', t: W('c3-2', 'chuột')},
        ]}
      />
    </Phan>

    <Phan
      t={t}
      id="c3-3"
      src={IMG.phuChan}
      from={{scale: 1.35, at: {x: 0.55, y: 0.35}}}
      to={{scale: 1.7, at: {x: 0.68, y: 0.3}}}
      callouts={[
        {text: 'Phù ở mắt cá chân', at: {x: 0.7, y: 0.32}, box: {x: 0.3, y: 0.22}, t: W('c3-3', 'Phù')},
        {text: 'Bàn chân', at: {x: 0.5, y: 0.45}, box: {x: 0.22, y: 0.6}, t: W('c3-3', 'bàn')},
      ]}
    >
      <LuoiThe
        t={t}
        cot={1}
        kieu="ngang"
        nhe
        cao={165}
        co={38}
        vung={{x: 1320, y: 170, w: 540, h: 560}}
        muc={[
          {bieuTuong: 'khoKhe', tieuDe: 'Khó thở', t: W('c3-3', 'khó')},
          {bieuTuong: 'ngua', tieuDe: 'Ngứa da', t: W('c3-3', 'ngứa')},
          {bieuTuong: 'trang', tieuDe: 'Tiểu đêm nhiều', t: W('c3-3', 'tiểu')},
        ]}
      />
    </Phan>

    <Phan t={t} id="c3-4" src={IMG.xetNghiem} from={{scale: 1.5, at: {x: 0.45, y: 0.4}}} to={{scale: 1.5, at: {x: 0.72, y: 0.4}}}>
      <TheChu t={t} tu={W('c3-4', 'Những')} x={70} y={170} w={850} icon="mat" text="Có dấu hiệu" phu="chưa chắc là bệnh thận" co={48} />
      <TheChu t={t} tu={W('c3-4', 'không', 1)} x={1000} y={170} w={850} icon="than" text="Không có dấu hiệu" phu="chưa chắc là thận khoẻ" co={48} />
      <TheChu t={t} tu={W('c3-4', 'Xét')} x={430} y={560} w={1060} icon="ongNghiem" text="Xét nghiệm mới trả lời được" co={54} sang />
    </Phan>

    <Phan t={t} id="c3-5" src={IMG.thanCat} from={{scale: 1.1, at: {x: 0.5, y: 0.45}}} to={{scale: 1.25, at: {x: 0.5, y: 0.45}}}>
      <Hien t={t} tu={S('c3-5') + 0.1} dy={0} style={{position: 'absolute', left: 560, top: 140, width: 800}}>
        <TheNhe style={{padding: '14px 30px', display: 'flex', alignItems: 'center', gap: 20, justifyContent: 'center'}}>
          <BieuTuong ten="giot" size={60} color={MAU.xanh} />
          <Chu style={{fontWeight: 800, fontSize: 40}}>Chất thải và nước ứ lại trong cơ thể</Chu>
        </TheNhe>
      </Hien>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {[
          {x1: 630, y1: 330, x2: 880, y2: 470, t: W('c3-5', 'thiếu')},
          {x1: 630, y1: 710, x2: 880, y2: 560, t: W('c3-5', 'xương')},
          {x1: 1290, y1: 330, x2: 1040, y2: 470, t: W('c3-5', 'kali')},
          {x1: 1290, y1: 710, x2: 1040, y2: 560, t: W('c3-5', 'dễ')},
        ].map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x1 + (l.x2 - l.x1) * P(t, l.t, 0.5)} y2={l.y1 + (l.y2 - l.y1) * P(t, l.t, 0.5)} stroke={MAU.ham} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
        ))}
      </svg>
      <TheChu t={t} tu={W('c3-5', 'thiếu')} x={90} y={250} w={540} icon="thieuMau" text="Thiếu máu" />
      <TheChu t={t} tu={W('c3-5', 'xương')} x={90} y={630} w={540} icon="xuong" text="Xương yếu đi" />
      <TheChu t={t} tu={W('c3-5', 'kali')} x={1290} y={250} w={540} icon="kali" text="Kali máu tăng" />
      <TheChu t={t} tu={W('c3-5', 'dễ')} x={1290} y={630} w={540} icon="nhiemTrung" text="Dễ nhiễm trùng" />
    </Phan>

    {/* c3-6 NGHIÊM: không SFX */}
    <Phan t={t} id="c3-6" src={IMG.machMau} from={{scale: 1.5, at: {x: 0.5, y: 0.38}}} to={{scale: 1.35, at: {x: 0.5, y: 0.42}}} glow={{x: 0.5, y: 0.4, radius: 0.3, color: HONG, from: S('c3-6'), pulse: true}}>
      <Hien t={t} tu={S('c3-6') + 0.3} dy={0} style={{position: 'absolute', left: 100, top: 170, width: 560}}>
        <TheNhe sang style={{height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
          <BieuTuong ten="tim" size={200} color={MAU.do} width={3} />
          <Chu style={{fontWeight: 900, fontSize: 56}}>Tim, mạch máu</Chu>
        </TheNhe>
      </Hien>
      <Hien t={t} tu={S('c3-6') + 0.3} dy={0} style={{position: 'absolute', left: 1260, top: 170, width: 560}}>
        <TheNhe sang style={{height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
          <BieuTuong ten="than" size={200} color={MAU.ham} width={3} />
          <Chu style={{fontWeight: 900, fontSize: 56}}>Thận</Chu>
        </TheNhe>
      </Hien>
      <Hien t={t} tu={W('c3-6', 'Vì')} dy={0} style={{position: 'absolute', left: 660, top: 330, width: 600, display: 'flex', justifyContent: 'center'}}>
        <svg width={600} height={90} viewBox="0 0 600 90" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 45 H560 M90 10 L40 45 L90 80 M510 10 L560 45 L510 80" />
        </svg>
      </Hien>
      <TheChu t={t} tu={S('c3-6') + 0.4} x={260} y={610} w={1400} icon="canhBao" text="Bệnh thận mạn làm tăng nguy cơ bệnh tim và đột quỵ" co={44} />
      <TheChu t={t} tu={W('c3-6', 'Kênh')} x={560} y={790} w={800} icon="dienThoai" text="Xem thêm trên kênh: Đột quỵ" co={36} />
      <Nguon t={t} tu={S('c3-6') + 1} text="CDC (Mỹ)" />
    </Phan>
  </>
);
