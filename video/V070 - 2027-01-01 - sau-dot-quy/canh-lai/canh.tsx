/* Các cảnh của V070: mỗi cảnh lời đọc là một chuỗi ca ảnh/3D đổi theo chữ, thẻ chữ đứng một bên.
   Thẻ trái là mặc định; chương đổi bên thì ảnh tự lật để chủ thể nằm bên còn lại (xem nhip.tsx). */
import type {ReactNode} from 'react';
import {Cat, Nguon} from '../../src/common/khuon-lai';
import {LuoiAnh, SoLon} from '../../src/common/khuon-lai-them';
import {ManKetNgang} from '../../src/common/khuon-lai';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {P} from '../../src/timeline';
import {anh, CE, S, W} from './moc';
import {Mach3D} from './mach-3d';
import {GOC, Nao3D, type GocNao, type TrangThaiNao} from './nao-3d';
import {Chuoi, tep, type Ben, type Ca} from './nhip';
import {Chuong, DaiDienTim, DauHieu115, DuongHoiPhuc, GhiChu, LichTuan, MocThoiGian, TieuDeThe, TramNguoi, Xep, type MucThe} from './the';

/** Mốc theo chữ, sớm hơn 0,12 s để hình vào trước lời một nhịp */
const w = (id: string, key: string, nth = 0) => W(id, key, nth) - 0.12;
const src = (ten: string) => anh(tep(ten));

const BYT = 'Bộ Y tế, QĐ 5623/QĐ-BYT (2018)';
const AHA = 'Hội Tim mạch Hoa Kỳ (AHA/ASA), 2021';

/** Một cảnh chuẩn: ca ảnh + thẻ một bên + dòng nguồn (hiện từ `nguonTu`, mặc định 0,6 s sau đầu cảnh) */
const Canh = ({t, id, ben = 'l', ca, muc, y, co, nguon, nguonTu, vao, keo, them}: {t: number; id: string; ben?: Ben; ca: Ca[]; muc?: MucThe[]; y?: number; co?: number; nguon?: string; nguonTu?: number; vao?: boolean; keo?: boolean; them?: ReactNode}) => (
  <Chuoi
    t={t}
    id={id}
    ben={ben}
    ca={ca}
    vao={vao}
    keo={keo}
    the={
      <>
        {muc && ben ? <Xep t={t} b={ben} muc={muc.map((m) => ({...m, tu: Math.min(m.tu, (m.den ?? CE(id)) - 2.1)}))} y={y} co={co} /> : null}
        {them}
        {nguon ? <Nguon t={t} tu={nguonTu ?? S(id) + 0.4} den={CE(id)} text={nguon} /> : null}
      </>
    }
  />
);

const nao = (t: number, goc: GocNao, tt: TrangThaiNao) => (p: number) => <Nao3D t={t} goc={goc} p={p} tt={tt} />;
const mach = (t: number, kieu: 'tac' | 'vo' | 'mang', may: {x: number; y: number; z: number; tx: number; ty: number}) => () => <Mach3D t={t} kieu={kieu} may={may} />;

/* ---------- mở đầu ---------- */
const MoDau = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c0-1"
      ben={null}
      ca={[
        {anh: 've-nha', k: <MoDauManh t={t} text="Sau đột quỵ: đi lại được?" phu="Và có bị lần nữa không?" dai={3.9} top={90} />},
        {tu: w('c0-1', 'và'), anh: 'tap-dung-canh-ghe'},
      ]}
      them={
        <Xep
          t={t}
          b="l"
          y={340}
          co={52}
          muc={[
            {tu: w('c0-1', 'đi lại'), icon: 'dauHoi', text: 'Đi lại, nói năng được như trước không?', sang: true},
            {tu: w('c0-1', 'liệu', 1) - 0.6, icon: 'dauHoi', text: 'Có bị lần nữa không?', sang: true},
          ]}
        />
      }
    />
    <Canh
      t={t}
      id="c0-2"
      ca={[{anh: 'nam-tay'}, {tu: w('c0-2', 'nhưng'), anh: 'di-gay-phong-khach'}]}
      y={300}
      co={46}
      muc={[
        {tu: S('c0-2') + 0.2, icon: 'khienBaoVe', text: 'Không ai hứa trước được kết quả'},
        {tu: w('c0-2', 'rất'), icon: 'tick', text: 'Nhưng có việc để làm', phu: 'giúp hồi phục tốt hơn', sang: true},
        {tu: w('c0-2', 'giảm'), icon: 'tick', text: 'Giảm nguy cơ tái phát', sang: true},
      ]}
    />
    <Canh
      t={t}
      id="c0-3"
      keo
      ca={[
        {anh: 'tap-di'},
        {tu: S('c0-3') + 3.4, anh: 'bua-com'},
        {tu: S('c0-3') + 6.2, anh: 'do-huyet-ap-nha'},
      ]}
      y={160}
      co={40}
      muc={[
        {tu: w('c0-3', 'não'), icon: 'ngoiSao', text: 'Não học lại thế nào'},
        {tu: w('c0-3', 'tập'), icon: 'banTay', text: 'Tập phục hồi ra sao'},
        {tu: w('c0-3', 'phòng sặc'), icon: 'canhBao', text: 'Phòng sặc, phòng ngã'},
        {tu: w('c0-3', 'trầm') - 0.4, icon: 'mat', text: 'Để ý trầm cảm'},
        {tu: w('c0-3', 'con'), icon: 'huyetAp', text: 'Những con số cần giữ', phu: 'để phòng lần hai', sang: true},
      ]}
    />
  </>
);

/* ---------- chương 1: não học lại ---------- */
const Chuong1 = ({t}: {t: number}) => {
  const tTon = w('c1-1', 'tổn') - 0.4;
  const tKetNoi = w('c1-2', 'thêm');
  const tThang = w('c1-3', 'ba');
  return (
    <>
      <Canh
        t={t}
        id="c1-1"
        vao
        ca={[
          {ve: nao(t, {...GOC.toan, xa: 40, lech: 0.42}, {ton: P(t, tTon, 1.4), moc: 0})},
          {tu: S('c1-1') + 2.35, ve: nao(t, GOC.canTon, {ton: 1, moc: 0})},
          {tu: S('c1-1') + 4.9, ve: nao(t, {...GOC.tren, xa: 42, lech: 0.44}, {ton: 1, moc: 0})},
        ]}
        y={250}
        co={48}
        muc={[
          {tu: w('c1-1', 'vùng'), icon: 'canhBao', text: 'Một vùng não bị tổn thương'},
          {tu: w('c1-1', 'tế'), icon: 'dauHoi', text: 'Tế bào đã chết thì khó thay lại'},
          {tu: w('c1-1', 'vậy'), icon: 'dauHoi', text: 'Vậy vì sao nhiều người tập lại được?', sang: true},
        ]}
        them={<Chuong t={t} id="c1-1" so={1} />}
      />
      <Canh
        t={t}
        id="c1-2"
        ca={[
          {ve: nao(t, GOC.canMoi, {ton: 1, moc: P(t, tKetNoi - 0.8, 3.2)})},
          {tu: S('c1-2') + 4.2, ve: nao(t, {...GOC.vong, lech: 0.34}, {ton: 1, moc: P(t, tKetNoi - 0.8, 3.2), sang: 0.5})},
        ]}
        y={260}
        co={50}
        muc={[
          {tu: w('c1-2', 'tính'), icon: 'ngoiSao', text: 'Não mềm dẻo', phu: 'tính mềm dẻo của não', sang: true},
          {tu: tKetNoi, icon: 'tick', text: 'Vùng còn lành tạo thêm đường nối'},
          {tu: w('c1-2', 'gánh'), icon: 'tick', text: 'Dần gánh một phần việc'},
        ]}
        nguon="Tổng quan về phục hồi sau đột quỵ (PMC5802378)"
      />
      <Canh
        t={t}
        id="c1-3"
        ca={[
          {ve: nao(t, {...GOC.toan, xa: 40, lech: 0.42}, {ton: 1, moc: 1, sang: P(t, S('c1-3'), 2.5)})},
          {tu: S('c1-3') + 3.3, ve: nao(t, GOC.canXung, {ton: 1, moc: 1, sang: 1})},
        ]}
        y={240}
        co={48}
        muc={[
          {tu: w('c1-3', 'giai'), icon: 'dongHo', text: 'Giai đoạn đầu: não dễ thay đổi hơn'},
          {tu: w('c1-3', 'đợt'), icon: 'lich', text: 'Đợt tự hồi phục nhanh', phu: 'ở người: kéo dài ít nhất khoảng 3 tháng', phuTu: tThang - 0.3, sang: true},
        ]}
        nguon="Tổng quan về phục hồi sau đột quỵ (PMC5802378)"
      />
      <Canh
        t={t}
        id="c1-4"
        ca={[
          {anh: 'cam-muong'},
          {tu: S('c1-4') + 2.5, anh: 'buoc-chan'},
          {tu: S('c1-4') + 5.1, anh: 'goi-ten-do-vat'},
        ]}
        y={240}
        co={48}
        muc={[
          {tu: w('c1-4', 'làm'), icon: 'tick', text: 'Não học bằng cách làm đi làm lại', sang: true},
          {tu: w('c1-4', 'cầm'), icon: 'banTay', text: 'Cầm muỗng, bước một bước, gọi tên đồ vật'},
          {tu: w('c1-4', 'mỗi'), icon: 'tick', text: 'Mỗi lần tập, đường nối được dùng', sang: true},
        ]}
      />
    </>
  );
};

/* ---------- chương 2: các mốc ---------- */
const Chuong2 = ({t}: {t: number}) => {
  const moc = [w('c2-2', 'hai mươi'), w('c2-2', 'từ'), w('c2-3', 'từ'), w('c2-3', 'sau')];
  const dang = moc.filter((m) => t >= m).length - 1;
  return (
    <>
      <Canh
        t={t}
        id="c2-1"
        ben={null}
        vao
        ca={[{anh: 'di-trong-vuon'}, {tu: S('c2-1') + 2.6, anh: 'phong-tap', dim: 0.45, blur: 6}]}
        them={
          <>
            <Chuong t={t} id="c2-1" so={2} />
            <TieuDeThe t={t} tu={w('c2-1', 'hồi')} den={w('c2-1', 'theo') - 0.2} x={360} y={760} w={1200} text="Hồi phục không đi theo đường thẳng" />
            <DuongHoiPhuc t={t} tu={w('c2-1', 'theo') - 0.1} tSom={w('c2-1', 'phần')} />
          </>
        }
        nguon={BYT}
        nguonTu={w('c2-1', 'theo')}
      />
      <Canh
        t={t}
        id="c2-2"
        ben={null}
        ca={[{anh: 'phong-cap-cuu', dim: 0.45}, {tu: w('c2-2', 'từ'), anh: 'tap-tai-nha', dim: 0.45}]}
        them={
          <>
            <TieuDeThe t={t} tu={S('c2-2') + 0.1} x={360} y={180} w={1200} text="Bốn chặng phục hồi" phu="theo Bộ Y tế" />
            <MocThoiGian t={t} moc={moc} dang={dang} />
          </>
        }
        nguon={BYT}
      />
      <Canh
        t={t}
        id="c2-3"
        ben={null}
        ca={[{anh: 'phong-tap', dim: 0.45}]}
        them={
          <>
            <TieuDeThe t={t} tu={0} x={360} y={180} w={1200} text="Bốn chặng phục hồi" phu="theo Bộ Y tế" />
            <MocThoiGian t={t} moc={moc} dang={dang} />
          </>
        }
        nguon={BYT}
        nguonTu={S('c2-3')}
      />
      <Canh
        t={t}
        id="c2-4"
        ben="r"
        ca={[
          {anh: 'ghe-da-cong-vien'},
          {tu: S('c2-4') + 4.2, anh: 'tu-muc-com'},
          {tu: S('c2-4') + 6.9, anh: 'cai-cuc-ao'},
        ]}
        y={190}
        co={46}
        muc={[
          {tu: w('c2-4', 'không'), icon: 'ngoiSao', text: 'Sau 6 tháng vẫn còn hy vọng', phu: 'nhiều người vẫn tiến bộ, dù chậm hơn', phuTu: w('c2-4', 'nhiều'), sang: true},
          {tu: w('c2-4', 'tự'), icon: 'tick', text: 'Tự ăn'},
          {tu: w('c2-4', 'tự', 1), icon: 'tick', text: 'Tự đi vệ sinh'},
          {tu: w('c2-4', 'nói'), icon: 'tick', text: 'Nói được điều mình cần'},
        ]}
      />
      <Canh
        t={t}
        id="c2-5"
        ben="r"
        ca={[{anh: 'hang-xom-tro-chuyen'}, {tu: w('c2-5', 'đừng') - 0.4, anh: 'hang-xom-tro-chuyen', at: {x: 0.66, y: 0.45}, z: 1.25}]}
        y={220}
        co={46}
        muc={[
          {tu: S('c2-5') + 0.1, icon: 'nguoi', text: 'Mỗi người một khác', phu: 'vùng não, mức độ nặng, tuổi, sức khỏe chung', phuTu: w('c2-5', 'vùng'), sang: true},
          {tu: w('c2-5', 'đừng'), icon: 'canhBao', text: 'Đừng so với người hàng xóm', sang: true},
        ]}
      />
    </>
  );
};

/* ---------- chương 3: tập phục hồi ---------- */
const Chuong3 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c3-1"
      vao
      ca={[{anh: 'dieu-duong-do-day'}, {tu: w('c3-1', 'theo'), anh: 'phong-cap-cuu'}, {tu: S('c3-1') + 5.6, anh: 'dieu-duong-do-day', at: {x: 0.68, y: 0.42}, z: 1.3}]}
      y={240}
      co={48}
      muc={[
        {tu: w('c3-1', 'bắt'), icon: 'nha', text: 'Bắt đầu từ trong bệnh viện'},
        {tu: w('c3-1', 'vận'), icon: 'dongHo', text: 'Vận động sớm trong 24 giờ', sang: true},
        {tu: w('c3-1', 'trừ'), icon: 'bacSi', text: 'Trừ khi bác sĩ thấy chưa được'},
      ]}
      nguon={BYT}
      them={<Chuong t={t} id="c3-1" so={3} />}
    />
    <Canh
      t={t}
      id="c3-2"
      ca={[{anh: 'bac-si-trao-doi'}, {tu: w('c3-2', 'có nghiên'), anh: 'phong-tap-rong'}, {tu: S('c3-2') + 6.6, anh: 'bac-si-trao-doi', at: {x: 0.66, y: 0.4}, z: 1.25}]}
      y={240}
      co={46}
      muc={[
        {tu: w('c3-2', 'sớm'), icon: 'canhBao', text: 'Sớm không có nghĩa là tập thật nặng', sang: true},
        {tu: w('c3-2', 'tập cường'), icon: 'tim', text: 'Tập cường độ cao trong 24 giờ đầu', phu: 'có thể bất lợi', phuTu: w('c3-2', 'bất')},
        {tu: w('c3-2', 'mức'), icon: 'bacSi', text: 'Mức nào do ê kíp điều trị quyết định', sang: true},
      ]}
      nguon="Tổng quan PMC5802378 (thử nghiệm AVERT)"
    />
    <Canh
      t={t}
      id="c3-3"
      ben={null}
      ca={[{anh: 'hoat-dong-tri-lieu'}, {tu: w('c3-3', 'hoạt'), anh: 'di-buoi-tap-noi', dim: 0.5, blur: 8}]}
      them={
        <>
          <TieuDeThe t={t} tu={S('c3-3') + 0.1} x={360} y={160} w={1200} text="Đội phục hồi thường có" />
          <LuoiAnh
            t={t}
            cot={3}
            vung={{x: 90, y: 290, w: 1740, h: 560}}
            co={40}
            muc={[
              {src: src('thanh-song-song'), pos: '30% 55%', zoom: 1.15, tieuDe: 'Vật lý trị liệu', phu: 'vận động và thăng bằng', t: w('c3-3', 'vật')},
              {src: src('hoat-dong-tri-lieu'), pos: '50% 55%', zoom: 1.2, tieuDe: 'Hoạt động trị liệu', phu: 'việc hằng ngày', t: w('c3-3', 'hoạt')},
              {src: src('tap-noi-the-hinh'), pos: '68% 50%', zoom: 1.15, tieuDe: 'Ngôn ngữ trị liệu', phu: 'nói và nuốt', t: w('c3-3', 'ngôn') - 0.65},
            ]}
          />
        </>
      }
      nguon={BYT}
    />
    <Canh
      t={t}
      id="c3-4"
      ca={[{anh: 'phong-tap-rong', dim: 0.15}, {tu: w('c3-4', 'và', 0), anh: 'tap-chan-ghe', dim: 0.15}]}
      them={
        <>
          <LichTuan t={t} tu={w('c3-4', 'ít')} tNgay={w('c3-4', 'ít', 1)} tSuc={w('c3-4', 'nếu')} />
          <TieuDeThe t={t} tu={S('c3-4') + 0.1} den={w('c3-4', 'ít')} x={60} y={420} w={900} text="Sau giai đoạn cấp" />
        </>
      }
      nguon={BYT}
    />
    <Canh
      t={t}
      id="c3-5"
      ca={[{anh: 'bang-bai-tap'}, {tu: w('c3-5', 'người'), anh: 'hoc-cach-do'}]}
      y={190}
      co={48}
      muc={[
        {tu: w('c3-5', 'xin'), icon: 'toDanhSach', text: 'Xin bảng bài tập viết rõ', sang: true},
        {tu: w('c3-5', 'tập', 1), icon: 'tick', text: 'Tập gì, mấy lần'},
        {tu: w('c3-5', 'thấy'), icon: 'canhBao', text: 'Thấy gì thì ngừng'},
        {tu: w('c3-5', 'người'), icon: 'banTay', text: 'Người nhà học cách đỡ', phu: 'ngay khi còn ở bệnh viện', sang: true},
      ]}
      nguon={BYT}
    />
    <Canh
      t={t}
      id="c3-6"
      ca={[{anh: 'do-than-minh'}, {tu: w('c3-6', 'và') - 0.15, anh: 'tu-chai-toc'}, {tu: S('c3-6') + 6.8, anh: 'do-than-minh', at: {x: 0.68, y: 0.42}, z: 1.25}]}
      y={220}
      co={48}
      muc={[
        {tu: w('c3-6', 'đừng'), icon: 'canhBao', text: 'Đừng kéo mạnh tay bên yếu', phu: 'khớp vai lúc này dễ đau', phuTu: w('c3-6', 'vì'), do: true},
        {tu: w('c3-6', 'để người'), icon: 'tick', text: 'Để người bệnh tự làm', phu: 'phần làm được, dù chậm', sang: true},
        {tu: w('c3-6', 'làm thay'), icon: 'dauHoi', text: 'Làm thay hết: não mất cơ hội tập'},
      ]}
      nguon={`${BYT}, phần bảo vệ khớp vai`}
    />
    <Canh
      t={t}
      id="c3-7"
      ca={[{anh: 'ke-goi-tro'}, {tu: w('c3-7', 'để'), anh: 'ke-goi-tro', at: {x: 0.64, y: 0.5}, z: 1.25}]}
      them={
        <>
          <SoLon t={t} tu={w('c3-7', 'đổi')} x={60} y={200} w={760} co={170} so="2 giờ" moTa="Đổi tư thế một lần" phu="với người còn nằm nhiều" />
          <Xep
            t={t}
            b="l"
            y={620}
            co={36}
            muc={[{tu: w('c3-7', 'giảm'), icon: 'tick', text: 'Giảm nguy cơ loét do đè ép, cứng khớp, vấn đề hô hấp'}]}
          />
        </>
      }
      nguon={BYT}
    />
  </>
);

/* ---------- khi lời nói khó khăn ---------- */
const Chuong4 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c3a-1"
      ben="r"
      vao
      ca={[
        {anh: 'noi-khong-ra'},
        {tu: w('c3a-1', 'đó'), ve: nao(t, {...GOC.ngonNgu, lech: -0.36}, {ton: 0, moc: 0, noi: P(t, w('c3a-1', 'vùng') - 0.4, 0.8)})},
      ]}
      y={260}
      co={48}
      muc={[
        {tu: w('c3a-1', 'hiểu'), icon: 'dauHoi', text: 'Hiểu hết mà nói không ra'},
        {tu: w('c3a-1', 'hoặc'), icon: 'dauHoi', text: 'Hoặc nghe mà khó hiểu'},
        {tu: w('c3a-1', 'mất'), icon: 'hoSo', text: 'Mất ngôn ngữ', phu: 'vùng não phụ trách lời nói bị tổn thương', phuTu: w('c3a-1', 'vùng'), sang: true},
      ]}
      nguon="Viện Quốc gia Hoa Kỳ NIDCD, Aphasia"
      them={<Chuong t={t} id="c3a-1" so={4} />}
    />
    <Canh
      t={t}
      id="c3a-2"
      ben="r"
      ca={[{anh: 'tat-tivi'}, {tu: S('c3a-2') + 2.7, anh: 'chi-vao-tranh'}, {tu: w('c3a-2', 'chỉ'), anh: 've-de-noi'}]}
      y={110}
      co={40}
      muc={[
        {tu: w('c3a-2', 'nói'), icon: 'tick', text: 'Nói câu ngắn'},
        {tu: w('c3a-2', 'tắt'), icon: 'tick', text: 'Tắt bớt tivi'},
        {tu: w('c3a-2', 'cho'), icon: 'tick', text: 'Cho họ nhiều thời gian'},
        {tu: w('c3a-2', 'đừng'), icon: 'tick', text: 'Đừng bắt bẻ từng chữ sai'},
        {tu: w('c3a-2', 'chỉ'), icon: 'banTay', text: 'Chỉ tay, vẽ, viết đều được', sang: true},
      ]}
      nguon="Viện Quốc gia Hoa Kỳ NIDCD, Aphasia"
    />
    <Canh
      t={t}
      id="c3a-3"
      ben="r"
      ca={[{anh: 'ca-nha-hoi-y'}, {tu: S('c3a-3') + 2.8, anh: 'di-buoi-tap-noi'}]}
      y={240}
      co={48}
      muc={[
        {tu: S('c3a-3') + 0.1, icon: 'nguoi', text: 'Nói như với người lớn', sang: true},
        {tu: w('c3a-3', 'hỏi'), icon: 'tick', text: 'Hỏi ý họ trong chuyện gia đình'},
        {tu: w('c3a-3', 'cùng') - 0.3, icon: 'tick', text: 'Cùng đi các buổi tập nói'},
      ]}
      nguon="Viện Quốc gia Hoa Kỳ NIDCD, Aphasia"
    />
  </>
);

/* ---------- phòng sặc ---------- */
const Chuong5 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c4-1"
      vao
      ca={[{anh: 'ly-nuoc-bua-an'}, {tu: w('c4-1', 'thức'), anh: 'ly-nuoc-bua-an', at: {x: 0.68, y: 0.55}, z: 1.3}]}
      y={260}
      co={50}
      muc={[
        {tu: w('c4-1', 'khó'), icon: 'canhBao', text: 'Khó nuốt: nguy hiểm thầm lặng', sang: true},
        {tu: w('c4-1', 'thức'), icon: 'phoi', text: 'Thức ăn, nước đi lạc vào đường thở', phu: 'có thể gây viêm phổi', phuTu: w('c4-1', 'có')},
      ]}
      nguon={BYT}
      them={<Chuong t={t} id="c4-1" so={5} />}
    />
    <Canh
      t={t}
      id="c4-2"
      ca={[{anh: 'ho-khi-an'}, {tu: S('c4-2') + 3.1, anh: 'lau-mieng'}, {tu: S('c4-2') + 5.8, anh: 'can-sut-can'}]}
      y={140}
      co={40}
      muc={[
        {tu: w('c4-2', 'ho'), icon: 'canhBao', text: 'Ho hoặc sặc khi ăn uống'},
        {tu: w('c4-2', 'giọng'), icon: 'canhBao', text: 'Giọng ướt, ọc ọc sau khi nuốt'},
        {tu: w('c4-2', 'chảy'), icon: 'canhBao', text: 'Chảy nước dãi'},
        {tu: w('c4-2', 'thức'), icon: 'canhBao', text: 'Thức ăn đọng trong miệng hay cổ'},
        {tu: w('c4-2', 'sụt') - 0.6, icon: 'canNang', text: 'Sụt cân'},
      ]}
      nguon={`NHS (Anh); ${BYT}`}
    />
    <Canh
      t={t}
      id="c4-3"
      ca={[{anh: 'thu-nuot'}, {tu: w('c4-3', 'về'), anh: 'thu-nuot', at: {x: 0.66, y: 0.45}, z: 1.3}]}
      y={250}
      co={50}
      muc={[
        {tu: w('c4-3', 'kiểm'), icon: 'bacSi', text: 'Kiểm tra nuốt trước', phu: 'khi ăn, uống hay uống thuốc', phuTu: w('c4-3', 'trước'), sang: true},
        {tu: w('c4-3', 'thấy'), icon: 'dienThoai', text: 'Ăn uống khác đi thì hỏi lại', phu: 'nhân viên y tế'},
      ]}
      nguon={BYT}
    />
    <Canh
      t={t}
      id="c4-4"
      ca={[{anh: 'ngoi-thang-an'}, {tu: S('c4-4') + 2.7, anh: 'muong-nho'}, {tu: S('c4-4') + 5.6, anh: 'do-dac-thuc-an'}]}
      y={140}
      co={42}
      muc={[
        {tu: w('c4-4', 'cho'), icon: 'tick', text: 'Cho ngồi thẳng', sang: true},
        {tu: w('c4-4', 'tuyệt'), icon: 'canhBao', text: 'Tuyệt đối không đút khi nằm ngửa', do: true},
        {tu: w('c4-4', 'ăn', 1), icon: 'tick', text: 'Ăn lúc tỉnh táo, từng miếng nhỏ'},
        {tu: w('c4-4', 'không', 1), icon: 'tick', text: 'Không giục'},
        {tu: w('c4-4', 'độ'), icon: 'bacSi', text: 'Độ đặc theo hướng dẫn của chuyên viên'},
      ]}
      nguon={BYT}
    />
    <Canh
      t={t}
      id="c4-5"
      ca={[{anh: 'an-chao-vui'}, {tu: w('c4-5', 'nhưng') - 0.3, anh: 'dut-cham'}]}
      y={260}
      co={50}
      muc={[
        {tu: w('c4-5', 'khó'), icon: 'ngoiSao', text: 'Thường cải thiện dần trong vài tuần', sang: true},
        {tu: w('c4-5', 'nhưng'), icon: 'lich', text: 'Có người kéo dài hơn', phu: 'cần tập nuốt lâu dài', phuTu: w('c4-5', 'cần')},
      ]}
      nguon={BYT}
    />
  </>
);

/* ---------- phòng ngã ---------- */
const Chuong6 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c5-1"
      ben="r"
      vao
      ca={[{anh: 'hanh-lang-dem'}, {tu: S('c5-1') + 4.6, anh: 'ngap-ngung-bac-cua'}]}
      y={190}
      co={46}
      muc={[
        {tu: w('c5-1', 'người'), icon: 'canhBao', text: 'Ngã rất hay gặp sau đột quỵ', sang: true},
        {tu: w('c5-1', 'chân'), icon: 'dauHoi', text: 'Chân yếu, thăng bằng kém'},
        {tu: w('c5-1', 'mắt'), icon: 'mat', text: 'Mắt có khi không nhìn trọn một bên'},
        {tu: w('c5-1', 'rồi') - 0.1, icon: 'dauHoi', text: 'Ngã một lần là sợ, rồi ít dám tập'},
      ]}
      nguon={BYT}
      them={<Chuong t={t} id="c5-1" so={6} />}
    />
    <Canh
      t={t}
      id="c5-2"
      ben="r"
      ca={[{anh: 'don-loi-di'}, {tu: S('c5-2') + 2.4, anh: 'nha-tam-tay-vin'}, {tu: S('c5-2') + 5.9, anh: 'den-ngu-loi-di'}]}
      y={190}
      co={44}
      muc={[
        {tu: w('c5-2', 'dọn'), icon: 'tick', text: 'Dọn đồ dễ vấp'},
        {tu: w('c5-2', 'gắn'), icon: 'tick', text: 'Tay vịn nhà tắm, cạnh bồn cầu'},
        {tu: w('c5-2', 'làm tay'), icon: 'tick', text: 'Tay vịn hai bên cầu thang'},
        {tu: w('c5-2', 'thắp'), icon: 'tick', text: 'Đèn đủ sáng', phu: 'nhất là lối đi ban đêm', sang: true},
      ]}
      nguon="CDC Hoa Kỳ, phòng té ngã tại nhà"
    />
    <Canh
      t={t}
      id="c5-3"
      ben="r"
      ca={[{anh: 'tap-chan-ghe'}, {tu: S('c5-3') + 2.7, anh: 'khung-tap-di'}, {tu: S('c5-3') + 5.5, anh: 'goi-hoi-thuoc'}]}
      y={210}
      co={46}
      muc={[
        {tu: w('c5-3', 'tập'), icon: 'tick', text: 'Tập sức cơ và thăng bằng'},
        {tu: w('c5-3', 'dùng'), icon: 'tick', text: 'Gậy, khung tập đúng loại được chỉ định'},
        {tu: w('c5-3', 'thuốc'), icon: 'thuoc', text: 'Thuốc gây buồn ngủ: báo bác sĩ', phu: 'đừng tự ngừng', phuTu: w('c5-3', 'đừng'), sang: true},
      ]}
      nguon={BYT}
    />
  </>
);

/* ---------- tâm trạng và người chăm sóc ---------- */
const Chuong7 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c6-1"
      vao
      ca={[{anh: 'nhin-ra-cua-so'}, {tu: w('c6-1', 'khoảng') - 0.1, anh: 'nhin-tu-cua'}]}
      them={
        <>
          <Chuong t={t} id="c6-1" so={7} />
          <SoLon t={t} tu={w('c6-1', 'một phần')} x={60} y={260} w={760} co={200} so="1/3" moTa="người sau đột quỵ bị trầm cảm" phu="và trầm cảm làm hồi phục chậm lại" />
          <Xep t={t} b="l" y={200} co={46} muc={[{tu: w('c6-1', 'nỗi'), den: w('c6-1', 'một phần'), icon: 'mat', text: 'Nỗi đau không thấy được: trầm cảm', sang: true}]} />
        </>
      }
      nguon={BYT}
      nguonTu={w('c6-1', 'theo')}
    />
    <Canh
      t={t}
      id="c6-2"
      ca={[{anh: 'mam-com-con-nguyen'}, {tu: S('c6-2') + 2.6, anh: 'thuc-dem'}, {tu: S('c6-2') + 5.2, anh: 'noi-voi-bac-si'}]}
      y={190}
      co={44}
      muc={[
        {tu: w('c6-2', 'buồn'), icon: 'dauHoi', text: 'Buồn, chán, không muốn tập'},
        {tu: w('c6-2', 'còn'), icon: 'dauHoi', text: 'Không còn thích điều gì'},
        {tu: w('c6-2', 'ngủ'), icon: 'dongHo', text: 'Ngủ rối loạn, tránh gặp người'},
        {tu: w('c6-2', 'nếu'), icon: 'bacSi', text: 'Gần cả ngày, hơn 2 tuần: nói với bác sĩ', sang: true},
      ]}
      nguon="NHS (Anh), triệu chứng trầm cảm"
    />
    <Canh
      t={t}
      id="c6-3"
      ca={[{anh: 'ngoi-sat-ben'}, {tu: S('c6-3') + 6.0, anh: 'cong-cap-cuu'}]}
      y={220}
      co={46}
      muc={[
        {tu: w('c6-3', 'không'), icon: 'khienBaoVe', text: 'Không phải lười hay yếu đuối', phu: 'và có cách hỗ trợ', phuTu: w('c6-3', 'và')},
        {tu: w('c6-3', 'nếu'), icon: 'canhBao', text: 'Nói muốn chết hoặc có ý tự làm hại mình', do: true},
        {tu: w('c6-3', 'đừng'), icon: 'nguoi', text: 'Đừng để họ một mình', do: true},
        {tu: w('c6-3', 'hãy'), icon: 'xeCapCuu', text: 'Đưa đi cấp cứu ngay', do: true, sang: true},
      ]}
      nguon="NHS (Anh), triệu chứng trầm cảm"
    />
    <Canh
      t={t}
      id="c6-4"
      ca={[{anh: 'nguoi-cham-nghi'}, {tu: S('c6-4') + 2.6, anh: 'doi-ca'}, {tu: S('c6-4') + 5.3, anh: 'tram-y-te'}]}
      y={200}
      co={46}
      muc={[
        {tu: w('c6-4', 'người'), icon: 'tim', text: 'Người chăm sóc cũng cần được chăm sóc', sang: true},
        {tu: w('c6-4', 'thay'), icon: 'tick', text: 'Thay nhau trông nom, nhờ thêm người phụ'},
        {tu: w('c6-4', 'ngủ'), icon: 'tick', text: 'Ngủ đủ'},
        {tu: w('c6-4', 'hỏi'), icon: 'nha', text: 'Hỏi về phục hồi tại cộng đồng', phu: 'ở cơ sở y tế'},
      ]}
      nguon="NHS (Anh), hồi phục sau đột quỵ"
    />
  </>
);

/* ---------- phòng lần hai ---------- */
const Chuong8 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c7-1"
      ben={null}
      vao
      ca={[{anh: 'di-bo-hem'}, {tu: w('c7-1', 'một phân') - 0.2, anh: 'di-bo-hem', dim: 0.55, blur: 8}, {tu: S('c7-1') + 6.8, anh: 've-nha', dim: 0.55, blur: 8}]}
      them={
        <>
          <Chuong t={t} id="c7-1" so={8} />
          <Xep t={t} b="l" y={330} co={52} muc={[{tu: w('c7-1', 'đã'), den: w('c7-1', 'một phân') - 0.2, icon: 'canhBao', text: 'Đã đột quỵ thì nguy cơ bị lại cao hơn', sang: true}]} />
          <TramNguoi t={t} tu={w('c7-1', 'một phân') - 0.1} t11={w('c7-1', 'mười một')} t39={w('c7-1', 'ba mươi')} />
        </>
      }
      nguon="Ước tính; Mohan và cs., Stroke 2011 (phân tích gộp)"
      nguonTu={w('c7-1', 'một phân')}
    />
    <Canh
      t={t}
      id="c7-2"
      ben="r"
      ca={[{anh: 'lich-treo-tuong'}, {tu: w('c7-2', 'điều') - 0.1, anh: 'di-gay-phong-khach'}]}
      y={240}
      co={48}
      muc={[
        {tu: w('c7-2', 'con'), icon: 'lich', text: 'Lấy từ nghiên cứu cũ, khác nhau nhiều'},
        {tu: w('c7-2', 'không'), icon: 'dauHoi', text: 'Không đoán được cho riêng ai'},
        {tu: w('c7-2', 'phòng'), icon: 'khienBaoVe', text: 'Phòng lần hai là việc lâu dài', sang: true},
      ]}
      nguon="Mohan và cs., Stroke 2011"
    />
    <Canh
      t={t}
      id="c7-2b"
      ca={[{anh: 'roi-dua'}, {tu: w('c7-2b', 'đừng') - 0.1, anh: 'goi-dien'}]}
      y={220}
      co={46}
      muc={[
        {tu: w('c7-2b', 'cơn'), icon: 'canhBao', text: 'Cơn thiếu máu não thoáng qua', sang: true},
        {tu: w('c7-2b', 'dấu'), icon: 'dongHo', text: 'Giống đột quỵ rồi tự hết'},
        {tu: w('c7-2b', 'đừng'), icon: 'canhBao', text: 'Đừng coi là may mắn cho qua'},
        {tu: w('c7-2b', 'đó'), icon: 'xeCapCuu', text: 'Đó là cảnh báo: đi khám ngay', do: true, sang: true},
      ]}
      nguon={`CDC Hoa Kỳ; ${BYT}`}
    />
    <Canh
      t={t}
      id="c7-3"
      ben="r"
      ca={[
        {ve: mach(t, 'tac', {x: 0, y: 3, z: 40, tx: 7, ty: 0})},
        {tu: S('c7-3') + 3.9, ve: mach(t, 'tac', {x: -3, y: 2, z: 29, tx: 6, ty: 0})},
        {tu: w('c7-3', 'riêng') - 0.1, ve: mach(t, 'vo', {x: 0, y: 3, z: 40, tx: 7, ty: 0})},
      ]}
      y={230}
      co={46}
      muc={[
        {tu: w('c7-3', 'sau'), icon: 'hoSo', text: 'Mục tiêu theo Hội Tim mạch Hoa Kỳ'},
        {tu: w('c7-3', 'đột'), icon: 'giot', text: 'Dành cho tắc mạch (nhồi máu não)', phu: 'hoặc cơn thiếu máu não thoáng qua', phuTu: w('c7-3', 'cơn'), sang: true},
        {tu: w('c7-3', 'riêng'), icon: 'bacSi', text: 'Xuất huyết não: bác sĩ đặt mục tiêu riêng', do: true},
      ]}
      nguon={AHA}
    />
    <Canh
      t={t}
      id="c7-4"
      ben="r"
      ca={[{anh: 'may-do-huyet-ap'}, {tu: S('c7-4') + 3.9, anh: 'do-huyet-ap-nha'}]}
      them={
        <>
          <SoLon t={t} tu={w('c7-4', 'huyết')} x={1100} y={220} w={760} co={128} so="< 130/80" moTa="1 · Huyết áp (mmHg)" phu="với phần lớn người bị tăng huyết áp" />
          <Xep t={t} b="r" y={660} co={42} muc={[{tu: w('c7-4', 'đo') - 0.6, icon: 'toDanhSach', text: 'Đo ở nhà và ghi lại', sang: true}]} />
        </>
      }
      nguon={AHA}
    />
    <Canh
      t={t}
      id="c7-5"
      ben="r"
      ca={[
        {ve: mach(t, 'mang', {x: 0, y: 3, z: 36, tx: 7, ty: 0})},
        {tu: S('c7-5') + 4.9, anh: 'ong-mau-mo-mau'},
      ]}
      them={
        <>
          <SoLon t={t} tu={w('c7-5', 'mỡ')} x={1100} y={220} w={760} co={150} so="< 70" donVi="mg/dL" moTa="2 · LDL (mỡ máu xấu)" phu="≈ 1,8 mmol/L" />
          <Xep t={t} b="r" y={640} co={40} muc={[{tu: w('c7-5', 'do'), icon: 'giot', text: 'Mốc này cho đột quỵ do xơ vữa'}]} />
        </>
      }
      nguon={AHA}
    />
    <Canh
      t={t}
      id="c7-6"
      ben="r"
      ca={[{anh: 'may-thu-duong'}, {tu: w('c7-6', 'người', 1) - 0.1, anh: 'bac-si-xem-ket-qua'}]}
      them={
        <>
          <SoLon t={t} tu={w('c7-6', 'đường')} x={1100} y={200} w={760} co={160} so="≤ 7%" moTa="3 · HbA1c (đường huyết)" phu="người có đái tháo đường" />
          <Xep t={t} b="r" y={610} co={40} muc={[{tu: w('c7-6', 'cao'), icon: 'tuoiGia', text: 'Cao tuổi, sức yếu: bác sĩ có thể nới hơn', sang: true}]} />
        </>
      }
      nguon={AHA}
    />
    <Canh
      t={t}
      id="c7-7"
      ben={null}
      ca={[{anh: 'com-nhieu-rau', dim: 0.55, blur: 8}, {tu: S('c7-7') + 4.6, anh: 'ghe-da-cong-vien', dim: 0.55, blur: 8}]}
      them={
        <>
          <TieuDeThe t={t} tu={S('c7-7') + 0.1} x={360} y={160} w={1200} text="4 · Lối sống" />
          <LuoiAnh
            t={t}
            cot={3}
            vung={{x: 90, y: 280, w: 1740, h: 560}}
            co={40}
            muc={[
              {src: src('bo-thuoc-la'), pos: '68% 50%', zoom: 1.15, tieuDe: 'Ngừng hút thuốc lá', phu: 'hạn chế rượu bia', t: w('c7-7', 'ngừng')},
              {src: src('com-nhieu-rau'), pos: '50% 55%', zoom: 1.15, tieuDe: 'Ăn bớt mặn', phu: 'nhiều rau', t: w('c7-7', 'ăn')},
              {src: src('di-bo-hem'), pos: '68% 50%', zoom: 1.15, tieuDe: 'Vận động vừa phải', phu: 'ít nhất 10 phút, 4 lần/tuần, rồi tăng dần', t: w('c7-7', 'vận') - 0.6},
            ]}
          />
        </>
      }
      nguon={AHA}
    />
    <Canh
      t={t}
      id="c7-8"
      ben="r"
      ca={[{anh: 'bat-mach'}, {tu: w('c7-8', 'và') - 0.2, anh: 'do-dien-tim'}]}
      y={150}
      co={40}
      muc={[
        {tu: w('c7-8', 'kiểm'), icon: 'nhipTim', text: '5 · Kiểm tra nhịp tim', sang: true},
        {tu: w('c7-8', 'rung'), icon: 'canhBao', text: 'Rung nhĩ: loạn nhịp dễ sinh cục máu đông'},
        {tu: w('c7-8', 'cách'), icon: 'thuoc', text: 'Cách phòng khác người không rung nhĩ'},
      ]}
      them={<DaiDienTim t={t} tu={w('c7-8', 'rung')} x={1100} y={625} w={754} />}
      nguon={AHA}
    />
  </>
);

/* ---------- thuốc ---------- */
const Chuong9 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c8-1"
      vao
      ca={[{anh: 'hop-thuoc-bay-ngay'}, {tu: S('c8-1') + 3.0, anh: 'day-thuoc-ra'}]}
      y={240}
      co={50}
      muc={[
        {tu: w('c8-1', 'thấy'), icon: 'dauHoi', text: 'Thấy khỏe, huyết áp đẹp, rồi tự bỏ thuốc'},
        {tu: w('c8-1', 'huyết', 1), icon: 'huyetAp', text: 'Đẹp có thể là nhờ đang uống thuốc', sang: true},
      ]}
      nguon={AHA}
      them={<Chuong t={t} id="c8-1" so={9} />}
    />
    <Canh
      t={t}
      id="c8-2"
      ca={[{anh: 'duoc-si-giai-thich'}, {tu: w('c8-2', 'loại') - 0.1, anh: 'doc-don-thuoc'}]}
      y={100}
      co={35}
      muc={[
        {tu: S('c8-2') + 0.1, icon: 'thuoc', text: 'Thuốc chống kết tập tiểu cầu'},
        {tu: w('c8-2', 'thuốc', 1), icon: 'thuoc', text: 'Thuốc chống đông'},
        {tu: w('c8-2', 'thuốc', 2), icon: 'thuoc', text: 'Thuốc mỡ máu'},
        {tu: w('c8-2', 'thuốc', 3), icon: 'thuoc', text: 'Thuốc huyết áp'},
        {tu: w('c8-2', 'loại'), icon: 'bacSi', text: 'Loại nào, bao lâu: tùy nguyên nhân', sang: true},
        {tu: w('c8-2', 'đừng'), icon: 'canhBao', text: 'Không tự thêm, bớt, mượn đơn', do: true},
      ]}
      nguon={AHA}
    />
    <Canh
      t={t}
      id="c8-3"
      ca={[{anh: 'bam-tay'}, {tu: w('c8-3', 'hãy') - 0.1, anh: 'goi-bac-si'}, {tu: w('c8-3', 'đi ngoài') - 0.1, anh: 'xe-cap-cuu'}]}
      y={220}
      co={44}
      muc={[
        {tu: w('c8-3', 'nếu'), icon: 'canhBao', text: 'Bầm nhiều, chảy máu lạ, đau cơ, khó chịu'},
        {tu: w('c8-3', 'gọi'), icon: 'dienThoai', text: 'Gọi bác sĩ để đổi hướng', phu: 'đừng âm thầm ngưng thuốc', phuTu: w('c8-3', 'chứ'), sang: true},
        {tu: w('c8-3', 'đi ngoài'), icon: 'xeCapCuu', text: 'Phân đen hoặc nôn ra máu: đi cấp cứu', do: true},
      ]}
    />
    <Canh
      t={t}
      id="c8-4"
      ben={null}
      ca={[{anh: 'tu-van-xuat-vien', dim: 0.5, blur: 8}, {tu: w('c8-4', 'mục') - 0.1, anh: 'tui-xuat-vien', dim: 0.5, blur: 8}]}
      them={<GhiChu t={t} tu={S('c8-4') + 0.1} moc={[w('c8-4', 'đột'), w('c8-4', 'nguyên'), w('c8-4', 'mục'), w('c8-4', 'và')]} />}
      nguon={BYT}
    />
  </>
);

/* ---------- 115 và lời kết ---------- */
export const tKet = () => w('c9-4', 'thông');
const Chuong10 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c9-1"
      ben={null}
      vao
      ca={[{anh: 'nhan-dau-hieu'}, {tu: w('c9-1', 'đột') - 0.2, anh: 'xe-cap-cuu', dim: 0.5, blur: 6}, {tu: S('c9-1') + 5.6, anh: 'bat-mach', dim: 0.55, blur: 8}]}
      them={
        <>
          <Chuong t={t} id="c9-1" so={10} />
          <TieuDeThe t={t} tu={S('c9-1') + 0.1} den={w('c9-1', 'đột') - 0.2} x={360} y={760} w={1200} text="Điều cả nhà phải thuộc" />
          <DauHieu115
            t={t}
            moc={[w('c9-1', 'méo'), w('c9-1', 'yếu'), w('c9-1', 'nói'), w('c9-1', 'mờ'), w('c9-1', 'mất'), w('c9-1', 'đau')]}
            t115={w('c9-1', 'gọi')}
          />
        </>
      }
      nguon="CDC Hoa Kỳ; cấp cứu Việt Nam: 115"
      nguonTu={w('c9-1', 'đột')}
    />
    <Canh
      t={t}
      id="c9-2"
      ca={[{anh: 'dong-ho-treo-tuong'}, {tu: w('c9-2', 'không') - 0.1, anh: 'cong-cap-cuu'}]}
      y={170}
      co={44}
      muc={[
        {tu: w('c9-2', 'kể'), icon: 'canhBao', text: 'Tự hết sau vài phút vẫn phải đi khám ngay', sang: true},
        {tu: w('c9-2', 'ghi'), icon: 'dongHo', text: 'Ghi lại giờ bắt đầu'},
        {tu: w('c9-2', 'không'), icon: 'canhBao', text: 'Không tự chở đi', do: true},
        {tu: w('c9-2', 'không', 1), icon: 'canhBao', text: 'Không cho ăn uống', do: true},
        {tu: w('c9-2', 'không', 2), icon: 'canhBao', text: 'Không tự cho uống thuốc', do: true},
      ]}
      nguon={`CDC Hoa Kỳ; ${BYT}`}
    />
    <Canh
      t={t}
      id="c9-3"
      ben="r"
      ca={[{anh: 'ca-nha-di-dao'}, {tu: S('c9-3') + 4.9, anh: 'ca-nha-di-dao', at: {x: 0.66, y: 0.45}, z: 1.25}]}
      y={100}
      co={36}
      muc={[
        {tu: w('c9-3', 'tập'), icon: 'tick', text: 'Tập sớm và đều'},
        {tu: w('c9-3', 'phòng'), icon: 'tick', text: 'Phòng sặc, phòng ngã'},
        {tu: w('c9-3', 'để'), icon: 'tick', text: 'Để ý tâm trạng'},
        {tu: w('c9-3', 'giữ'), icon: 'tick', text: 'Giữ các con số'},
        {tu: w('c9-3', 'uống'), icon: 'tick', text: 'Uống thuốc đúng hẹn'},
        {tu: w('c9-3', 'đi'), icon: 'tim', text: 'Từng bước nhỏ, cả nhà cùng đi', sang: true},
      ]}
    />
    <Canh
      t={t}
      id="c9-4"
      ben="l"
      ca={[{anh: 'gui-video'}]}
      y={300}
      co={48}
      muc={[{tu: w('c9-4', 'gửi'), den: tKet(), icon: 'chiaSe', text: 'Gửi cho người đang chăm người thân', sang: true}]}
    />
    <Cat t={t} tu={tKet()} den={CE('c9-4') + 1}>
      <ManKetNgang t={t} tu={tKet()} />
    </Cat>
  </>
);

export const CacCanh = ({t}: {t: number}) => (
  <>
    <MoDau t={t} />
    <Chuong1 t={t} />
    <Chuong2 t={t} />
    <Chuong3 t={t} />
    <Chuong4 t={t} />
    <Chuong5 t={t} />
    <Chuong6 t={t} />
    <Chuong7 t={t} />
    <Chuong8 t={t} />
    <Chuong9 t={t} />
    <Chuong10 t={t} />
  </>
);
