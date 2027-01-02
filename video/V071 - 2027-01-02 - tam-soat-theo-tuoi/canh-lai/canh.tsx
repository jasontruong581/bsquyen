/* Các cảnh của V071: mỗi cảnh lời đọc là một chuỗi ca ảnh/3D đổi theo chữ, thẻ chữ đứng một bên.
   Số trên thẻ khớp plans/270101-0016-bay-video-moi/kich-ban/v071.md. */
import type {ReactNode} from 'react';
import {Cat, LuoiThe, ManKetNgang, Nguon} from '../../src/common/khuon-lai';
import {TieuDe} from '../../src/common/khuon-lai-them';
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {P} from '../../src/timeline';
import {CoQuan3D, type CoQuan, type Dac} from './co-quan-3d';
import {CE, S, W} from './moc';
import {Chuoi, type Ben, type Ca} from './nhip';
import {BangTomTat, Chuong, GoiNam, MocTuoi, ThanhTuoi, Xep, type MucThe} from './the';

/** Mốc theo chữ, sớm hơn 0,12 s để hình vào trước lời một nhịp */
const w = (id: string, key: string, nth = 0) => W(id, key, nth) - 0.12;

const CTC = 'Bộ Y tế, QĐ 3792/QĐ-BYT (2024)';
const VU = 'Bộ Y tế, QĐ 3898/QĐ-BYT (2025)';
const VGB = 'Bộ Y tế, QĐ 1740/QĐ-BYT (2026)';
const GAN = 'Bộ Y tế, QĐ 3129/QĐ-BYT (2020)';
const DD = 'Bộ Y tế, QĐ 3127/QĐ-BYT (2020)';
const DTT = 'Hoa Kỳ: USPSTF, 2021';

/** Một cảnh chuẩn: ca ảnh + thẻ một bên + dòng nguồn */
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

/** Lớp 3D trong một ca; cơ quan nằm nửa khung đối diện thẻ */
const co3d = (t: number, loai: CoQuan, ben: Ben, d: Dac = {}) => (p: number) => <CoQuan3D t={t} p={p} loai={loai} d={d} ben={ben} />;
/** Ảnh làm nền cho đồ hoạ: tối và mờ */
const NEN = {dim: 0.55, blur: 9};

/* ---------- mở đầu ---------- */
const MoDau = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c0-1"
      ca={[
        {anh: 'bang-gia-goi-kham', ben: null, k: <MoDauManh t={t} text="Làm hết cho chắc?" phu="Gói tầm soát hàng chục loại ung thư" dai={3.6} top={90} />},
        {tu: w('c0-1', 'có'), anh: 'quay-dang-ky'},
      ]}
      y={330}
      co={48}
      muc={[{tu: w('c0-1', 'có') + 0.1, icon: 'dauHoi', text: 'Khỏe mạnh, có nên làm hết cho chắc?', sang: true}]}
    />
    <Canh
      t={t}
      id="c0-2"
      ben={null}
      ca={[{anh: 'quay-dang-ky', ...NEN}]}
      them={
        <>
          <TieuDe t={t} tu={S('c0-2') + 0.1} text="Không. Tầm soát đúng là:" top={200} co={72} />
          <LuoiThe
            t={t}
            cot={4}
            co={44}
            vung={{x: 140, y: 390, w: 1640, h: 340}}
            muc={[
              {bieuTuong: 'nguoi', tieuDe: 'Đúng người', t: w('c0-2', 'người')},
              {bieuTuong: 'lich', tieuDe: 'Đúng tuổi', t: w('c0-2', 'tuổi')},
              {bieuTuong: 'ongNghiem', tieuDe: 'Đúng xét nghiệm', t: w('c0-2', 'xét')},
              {bieuTuong: 'dongHoCat', tieuDe: 'Đúng hẹn', t: w('c0-2', 'khoảng') - 0.4},
            ]}
          />
        </>
      }
    />
    <Canh
      t={t}
      id="c0-3"
      ben={null}
      keo
      ca={[{anh: 'bon-the-he', dim: 0.45, blur: 4}, {tu: w('c0-3', 'sau'), anh: 'bon-the-he', dim: 0.5, blur: 6, at: {x: 0.62, y: 0.45}, z: 1.3}]}
      them={
        <>
          <MocTuoi t={t} y={150} moc={[w('c0-3', 'ba'), w('c0-3', 'bốn', 1), w('c0-3', 'năm'), w('c0-3', 'sáu')]} />
          <Xep
            t={t}
            b="l"
            x={460}
            w={1000}
            y={520}
            co={42}
            muc={[
              {tu: w('c0-3', 'người nguy'), icon: 'canhBao', text: 'Người nguy cơ cao: đi sớm hơn'},
              {tu: w('c0-3', 'những'), icon: 'ongNghiem', text: 'Xét nghiệm không nên dùng tràn lan', sang: true},
            ]}
          />
        </>
      }
    />
  </>
);

/* ---------- chương 1: hai điều cần biết ---------- */
const Chuong1 = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c1-1"
      vao
      ca={[{anh: 'gap-bac-si'}, {tu: w('c1-1', 'đang'), anh: 'so-thay-khoi'}]}
      y={230}
      co={44}
      muc={[
        {tu: w('c1-1', 'tầm'), icon: 'nguoi', text: 'Tầm soát: cho người chưa có triệu chứng'},
        {tu: w('c1-1', 'đang'), icon: 'canhBao', text: 'Đi cầu ra máu, sụt cân nhanh, sờ thấy u', do: true},
        {tu: w('c1-1', 'đừng'), icon: 'bacSi', text: 'Đi khám ngay, không chờ lịch', sang: true},
      ]}
      them={<Chuong t={t} id="c1-1" so={1} />}
    />
    <Canh
      t={t}
      id="c1-2"
      ca={[
        {anh: 'so-ghi-cau-hoi'},
        {tu: w('c1-2', 'chỗ'), anh: 'so-ghi-cau-hoi', at: {x: 0.7, y: 0.55}, z: 1.35},
        {tu: w('c1-2', 'chỗ', 1), anh: 'quay-dang-ky'},
        {tu: w('c1-2', 'đây'), anh: 'gap-bac-si', at: {x: 0.68, y: 0.4}, z: 1.25},
      ]}
      y={220}
      co={44}
      muc={[
        {tu: w('c1-2', 'các'), icon: 'nguoi', text: 'Mốc chung: người nguy cơ trung bình'},
        {tu: w('c1-2', 'bộ'), icon: 'tick', text: 'Ưu tiên số của Bộ Y tế Việt Nam', sang: true},
        {tu: w('c1-2', 'lấy'), icon: 'tick', text: 'Chưa có thì theo Hoa Kỳ, có ghi rõ'},
        {tu: w('c1-2', 'đây'), icon: 'bacSi', text: 'Gợi ý để hỏi bác sĩ, không phải y lệnh'},
      ]}
    />
    <Canh
      t={t}
      id="c1-3"
      ca={[{anh: 'mam-com'}, {tu: w('c1-3', 'câu'), anh: 'anh-gia-dinh', at: {x: 0.42, y: 0.55}, z: 1.2}]}
      y={230}
      co={44}
      muc={[
        {tu: w('c1-3', 'cha'), icon: 'hoSoNguoiThan', text: 'Cha mẹ, anh chị em ruột, con'},
        {tu: w('c1-3', 'loại'), icon: 'dauHoi', text: 'Ung thư gì, mắc lúc mấy tuổi?'},
        {tu: w('c1-3', 'sớm'), icon: 'lich', text: 'Lịch của bạn có thể phải sớm hơn', sang: true},
      ]}
    />
    <Canh
      t={t}
      id="c1-4"
      ca={[{anh: 'ghi-danh-sach'}, {tu: w('c1-4', 'từng'), anh: 'ghi-danh-sach', at: {x: 0.68, y: 0.6}, z: 1.35}]}
      y={130}
      co={40}
      muc={[
        {tu: w('c1-4', 'thuốc'), icon: 'thuocLa', text: 'Thuốc lá'},
        {tu: w('c1-4', 'rượu'), icon: 'ly', text: 'Rượu bia'},
        {tu: w('c1-4', 'viêm'), icon: 'gan', text: 'Viêm gan'},
        {tu: w('c1-4', 'polyp'), icon: 'ongSoi', text: 'Polyp, loét dạ dày'},
        {tu: w('c1-4', 'ghi'), icon: 'toDanhSach', text: 'Ghi ra giấy trước khi đi khám', sang: true},
      ]}
    />
  </>
);

/* ---------- chương 2: mốc 30 ---------- */
const Chuong2 = ({t}: {t: number}) => {
  const tVirus = w('c2-1', 'viêm', 1);
  const tQue = w('c2-2', 'từ', 1);
  return (
    <>
      <Canh
        t={t}
        id="c2-1"
        vao
        ca={[
          {anh: 'lay-mau'},
          {tu: tVirus, ve: co3d(t, 'gan', 'l', {virus: P(t, tVirus, 2.5)})},
          {tu: w('c2-1', 'nhất'), ve: co3d(t, 'gan', 'l', {virus: 1, xa: 0.8})},
          {tu: w('c2-1', 'viêm', 2), anh: 'ong-nghiem'},
        ]}
        y={200}
        co={42}
        muc={[
          {tu: w('c2-1', 'cả'), icon: 'nguoi', text: 'Cả nam lẫn nữ: xét nghiệm viêm gan', phu: 'nếu chưa từng làm'},
          {tu: tVirus, icon: 'gan', text: 'Viêm gan B: mọi người dân', phu: 'nhất là người sinh trước năm 2003 (Bộ Y tế)', phuTu: w('c2-1', 'nhất'), sang: true},
          {tu: w('c2-1', 'viêm', 2), icon: 'gan', text: 'Viêm gan C: 18–79 tuổi, một lần', phu: 'theo Hoa Kỳ', sang: true},
        ]}
        nguon={`${VGB}; Hoa Kỳ: USPSTF`}
        them={<Chuong t={t} id="c2-1" so={2} />}
      />
      <Canh
        t={t}
        id="c2-2"
        ca={[
          {anh: 'phong-cho-phu-nu'},
          {tu: tQue, ve: co3d(t, 'tuCung', 'l', {que: true})},
          {tu: w('c2-2', 'hoặc'), anh: 'tu-van-phu-khoa'},
        ]}
        y={220}
        co={44}
        muc={[
          {tu: w('c2-2', 'phụ'), icon: 'nguoi', text: 'Nữ đã quan hệ tình dục: 21–65 tuổi', sang: true},
          {tu: w('c2-2', 'phết'), icon: 'ongNghiem', text: 'Phết tế bào (Pap)'},
          {tu: w('c2-2', 'quan', 1), icon: 'kinhHienVi', text: 'Hoặc quan sát với axit axetic (VIA)'},
          {tu: w('c2-2', 'ba'), icon: 'lich', text: '3 năm một lần, từ 21 tuổi', sang: true},
        ]}
        nguon={CTC}
      />
      <Canh
        t={t}
        id="c2-3"
        ben={null}
        ca={[
          {anh: 'mau-hpv'},
          {tu: w('c2-3', 'cứ'), anh: 'mau-hpv', ...NEN},
          {tu: w('c2-3', 'bộ'), anh: 'xem-lich', ...NEN},
        ]}
        them={
          <ThanhTuoi
            t={t}
            tu={w('c2-3', 'cứ')}
            tu0={20}
            den0={70}
            moc={[21, 25, 30, 49, 65]}
            tieuDe="Tầm soát cổ tử cung theo tuổi (Bộ Y tế)"
            dong={[
              {nhan: 'Xét nghiệm HPV', tu: 25, den: 65, chu: '5 năm một lần, từ 25 tuổi', t: w('c2-3', 'cứ') + 0.2},
              {nhan: 'Chưa có HPV: phết tế bào', tu: 21, den: 65, chu: '3 năm một lần', t: w('c2-3', 'nơi'), mau: '#ffd9c2'},
              {nhan: 'Bộ Y tế ưu tiên nhất', tu: 30, den: 49, chu: '30–49 tuổi', t: w('c2-3', 'bộ'), mau: '#ff8a6a'},
            ]}
          />
        }
        nguon={CTC}
        nguonTu={w('c2-3', 'cứ')}
      />
      <Canh
        t={t}
        id="c2-4"
        ca={[{anh: 'tiem-vac-xin'}, {tu: w('c2-4', 'còn'), anh: 'tiem-vac-xin', at: {x: 0.68, y: 0.45}, z: 1.3}]}
        y={290}
        co={48}
        muc={[
          {tu: w('c2-4', 'đã'), icon: 'ongTiem', text: 'Tiêm vắc xin HPV rồi vẫn cần tầm soát', sang: true},
          {tu: w('c2-4', 'còn'), icon: 'bacSi', text: 'Chưa tiêm: hỏi bác sĩ tuổi mình có nên tiêm'},
        ]}
      />
      <Canh
        t={t}
        id="c2-5"
        ca={[{anh: 'truoc-guong'}, {tu: w('c2-5', 'đi'), anh: 'kham-vu-tu-van'}]}
        y={230}
        co={44}
        muc={[
          {tu: w('c2-5', 'từ'), icon: 'nguoi', text: 'Vú, nữ 25–39 tuổi'},
          {tu: w('c2-5', 'tự'), icon: 'banTay', text: 'Tự khám vú hàng tháng'},
          {tu: w('c2-5', 'đi'), icon: 'bacSi', text: 'Bác sĩ khám vú 1–3 năm một lần', sang: true},
          {tu: w('c2-5', 'thấy'), icon: 'canhBao', text: 'Thấy thay đổi: đi khám ngay', do: true},
        ]}
        nguon={VU}
      />
      <Canh
        t={t}
        id="c2-6"
        ca={[{ve: co3d(t, 'daDay', 'l', {viKhuan: P(t, S('c2-6') + 0.4, 2.5)})}, {tu: w('c2-6', 'thì'), anh: 'dau-bung-nhe'}]}
        y={230}
        co={44}
        muc={[
          {tu: w('c2-6', 'nhiễm'), icon: 'virus', text: 'Nhiễm vi khuẩn HP'},
          {tu: w('c2-6', 'viêm'), icon: 'canhBao', text: 'Viêm loét dạ dày kéo dài'},
          {tu: w('c2-6', 'hoặc'), icon: 'hoSoNguoiThan', text: 'Người nhà ung thư dạ dày'},
          {tu: w('c2-6', 'thì'), icon: 'bacSi', text: 'Để bác sĩ theo dõi sớm', sang: true},
        ]}
      />
      <Canh
        t={t}
        id="c2-7"
        ca={[{anh: 'chay-bo'}, {tu: w('c2-7', 'bỏ'), anh: 'bo-thuoc'}]}
        y={250}
        co={46}
        muc={[
          {tu: w('c2-7', 'còn'), icon: 'nguoi', text: 'Nam 30 tuổi, không có nguy cơ'},
          {tu: w('c2-7', 'thường'), icon: 'dauHoi', text: 'Thường chưa cần xét nghiệm ung thư khác'},
          {tu: w('c2-7', 'bỏ'), icon: 'tick', text: 'Bỏ thuốc lá, bớt rượu bia', sang: true},
        ]}
      />
    </>
  );
};

/* ---------- chương 3: mốc 40 ---------- */
const Chuong3 = ({t}: {t: number}) => {
  const tDom = w('c3-3b', 'tiền') - 0.4;
  const tCat = w('c3-6', 'tìm');
  return (
    <>
      <Canh
        t={t}
        id="c3-1"
        vao
        ca={[{anh: 'phu-nu-40'}, {tu: w('c3-1', 'bác'), anh: 'may-nhu-anh'}]}
        y={230}
        co={44}
        muc={[
          {tu: w('c3-1', 'phụ'), icon: 'nguoi', text: 'Nữ 40–70 tuổi: tầm soát vú mỗi năm', sang: true},
          {tu: w('c3-1', 'bác'), icon: 'bacSi', text: 'Bác sĩ khám vú'},
          {tu: w('c3-1', 'chụp'), icon: 'xQuang', text: 'Chụp nhũ ảnh', phu: 'chụp X-quang tuyến vú', phuTu: w('c3-1', 'tức')},
        ]}
        nguon={VU}
        them={<Chuong t={t} id="c3-1" so={3} />}
      />
      <Canh
        t={t}
        id="c3-2"
        ca={[{anh: 'sieu-am-vu'}, {tu: w('c3-2', 'siêu', 1), anh: 'xem-phim'}]}
        y={290}
        co={48}
        muc={[
          {tu: w('c3-2', 'mô'), icon: 'sieuAm', text: 'Mô vú đặc: làm thêm siêu âm', sang: true},
          {tu: w('c3-2', 'không'), icon: 'canhBao', text: 'Siêu âm không thay cho nhũ ảnh'},
        ]}
        nguon={VU}
      />
      <Canh
        t={t}
        id="c3-3"
        ca={[{anh: 'lich-hen-lai'}, {tu: w('c3-3', 'hoặc'), anh: 'lich-hen-lai', at: {x: 0.68, y: 0.5}, z: 1.35}]}
        y={250}
        co={46}
        muc={[
          {tu: w('c3-3', 'xét'), icon: 'ongNghiem', text: 'Cổ tử cung, HPV: 5 năm một lần'},
          {tu: w('c3-3', 'phết'), icon: 'kinhHienVi', text: 'Hoặc phết tế bào: 3 năm một lần'},
          {tu: w('c3-3', 'làm', 0), icon: 'lich', text: 'Làm một lần rồi thôi là chưa đủ', sang: true},
        ]}
        nguon={CTC}
      />
      <Canh
        t={t}
        id="c3-3b"
        ca={[{anh: 'di-lam-khoe'}, {tu: tDom, ve: co3d(t, 'tuCung', 'l', {not: P(t, tDom + 0.4, 2), xa: 0.8, tam: [0, -2, 0]})}]}
        y={260}
        co={40}
        muc={[
          {tu: w('c3-3b', 'không'), icon: 'dauHoi', text: 'Không đau, không ra máu thì chắc không sao?'},
          {tu: w('c3-3b', 'tiền'), icon: 'canhBao', text: 'Tiền ung thư gần như không có triệu chứng', sang: true},
        ]}
      />
      <Canh
        t={t}
        id="c3-4"
        ca={[
          {anh: 'me-va-con-benh-vien'},
          {tu: w('c3-4', 'nên'), ve: co3d(t, 'daDay', 'l', {soi: true})},
          {tu: w('c3-4', 'người', 1), anh: 'phong-noi-soi'},
          {tu: w('c3-4', 'bao'), anh: 'phong-noi-soi', at: {x: 0.66, y: 0.45}, z: 1.35},
        ]}
        y={230}
        co={44}
        muc={[
          {tu: w('c3-4', 'ai'), icon: 'hoSoNguoiThan', text: 'Nhà có người ung thư dạ dày:', phu: 'nội soi thường xuyên từ 40 tuổi', phuTu: w('c3-4', 'nội'), sang: true},
          {tu: w('c3-4', 'người', 1), icon: 'nguoi', text: 'Người khác, nếu có điều kiện:', phu: 'nội soi kiểm tra từ 45–50 tuổi', phuTu: w('c3-4', 'nội', 1)},
          {tu: w('c3-4', 'bao'), icon: 'lich', text: 'Bao lâu làm lại: bác sĩ hẹn theo kết quả'},
        ]}
        nguon={DD}
      />
      <Canh
        t={t}
        id="c3-5"
        ca={[{anh: 'dan-ong-45'}, {tu: w('c3-5', 'cả'), anh: 'ca-nam-nu'}]}
        y={260}
        co={46}
        muc={[
          {tu: w('c3-5', 'từ'), icon: 'ongSoi', text: 'Đại trực tràng: 45–75 tuổi', phu: 'theo Hoa Kỳ', sang: true},
          {tu: w('c3-5', 'cả'), icon: 'nguoi', text: 'Cả nam và nữ'},
          {tu: w('c3-5', 'kể'), icon: 'tick', text: 'Kể cả khi đi cầu hoàn toàn bình thường'},
        ]}
        nguon={DTT}
      />
      <Canh
        t={t}
        id="c3-6"
        ca={[
          {ve: co3d(t, 'daiTrang', 'l', {not: P(t, S('c3-6') + 1.5, 4)})},
          {tu: w('c3-6', 'phải') - 0.2, anh: 'bac-si-giai-thich-polyp'},
          {tu: tCat, ve: co3d(t, 'daiTrang', 'l', {not: 1, cat: P(t, tCat + 0.4, 1.8), xa: 0.6, tam: [5.4, -0.6, 0]})},
        ]}
        y={260}
        co={46}
        muc={[
          {tu: w('c3-6', 'polyp'), icon: 'dauHoi', text: 'Polyp: khối nhỏ lành tính'},
          {tu: w('c3-6', 'phải'), icon: 'dongHoCat', text: 'Nhiều năm mới hóa ác'},
          {tu: tCat, icon: 'tick', text: 'Tìm thấy và cắt sớm là phòng bệnh', sang: true},
        ]}
      />
    </>
  );
};

/* ---------- chương 4: mốc 50 ---------- */
const Chuong4 = ({t}: {t: number}) => {
  const tGoi = w('c4-3', 'tức');
  const tHai = w('c4-3', 'hoặc');
  return (
    <>
      <Canh
        t={t}
        id="c4-1"
        vao
        ca={[{anh: 'bo-lay-mau-tai-nha'}, {tu: w('c4-1', 'kết'), anh: 'nop-mau'}]}
        y={260}
        co={46}
        muc={[
          {tu: w('c4-1', 'một'), icon: 'ongNghiem', text: 'FIT: tìm máu ẩn trong phân'},
          {tu: w('c4-1', 'làm'), icon: 'lich', text: 'Làm mỗi năm', sang: true},
          {tu: w('c4-1', 'kết'), icon: 'ongSoi', text: 'Dương tính thì phải nội soi', do: true},
        ]}
        nguon={DTT}
        them={<Chuong t={t} id="c4-1" so={4} />}
      />
      <Canh
        t={t}
        id="c4-2"
        ca={[
          {anh: 'chuan-bi-noi-soi'},
          {tu: w('c4-2', 'mười') - 0.3, anh: 'hoi-tinh'},
          {tu: w('c4-2', 'thấy'), ve: co3d(t, 'daiTrang', 'l', {not: 1, cat: P(t, w('c4-2', 'cắt') - 0.3, 1.6), xa: 0.6, tam: [5.4, -0.6, 0]})},
        ]}
        y={250}
        co={46}
        muc={[
          {tu: w('c4-2', 'nội'), icon: 'ongSoi', text: 'Cách hai: nội soi đại tràng'},
          {tu: w('c4-2', 'mười'), icon: 'lich', text: 'Bình thường: 10 năm mới soi lại', sang: true},
          {tu: w('c4-2', 'thấy'), icon: 'tick', text: 'Có polyp: cắt ngay, hẹn sớm hơn'},
        ]}
        nguon={DTT}
      />
      <Canh
        t={t}
        id="c4-3"
        ben={null}
        ca={[
          {ben: 'l', ve: co3d(t, 'phoi', 'l', {xa: 0.8})},
          {tu: tGoi, anh: 'hut-thuoc', ...NEN},
          {tu: tHai, anh: 'nhieu-goi-thuoc', ...NEN},
        ]}
        them={
          <>
            <Xep
              t={t}
              b="l"
              y={280}
              co={46}
              muc={[
                {tu: w('c4-3', 'người'), den: tGoi, icon: 'phoi', text: 'Hút thuốc nhiều: hỏi thêm về phổi'},
                {tu: w('c4-3', 'từ'), den: tGoi, icon: 'nguoi', text: '50–80 tuổi, hút từ 20 gói-năm', sang: true},
              ]}
            />
            <GoiNam t={t} t20={tGoi} t10={tHai} />
          </>
        }
        nguon="Hoa Kỳ: USPSTF, 2021"
      />
      <Canh
        t={t}
        id="c4-4"
        ca={[{anh: 'may-ct'}, {tu: w('c4-4', 'chụp', 1), anh: 'xem-lat-cat'}]}
        y={230}
        co={44}
        muc={[
          {tu: w('c4-4', 'nếu'), icon: 'thuocLa', text: 'Còn hút, hoặc bỏ chưa quá 15 năm'},
          {tu: w('c4-4', 'chụp'), icon: 'mayCT', text: 'CT ngực liều thấp mỗi năm', sang: true},
          {tu: w('c4-4', 'chụp', 1), icon: 'xQuang', text: 'X-quang phổi thường không thay được', gach: true},
        ]}
        nguon="Hoa Kỳ: USPSTF, 2021"
      />
      <Canh
        t={t}
        id="c4-5"
        ca={[{anh: 'phong-cho-50'}, {tu: w('c4-5', 'mãn'), anh: 'hai-chi-em'}]}
        y={260}
        co={46}
        muc={[
          {tu: w('c4-5', 'vú'), icon: 'xQuang', text: 'Vú: vẫn chụp nhũ ảnh mỗi năm'},
          {tu: w('c4-5', 'cổ'), icon: 'lich', text: 'Cổ tử cung: vẫn đúng lịch'},
          {tu: w('c4-5', 'mãn'), icon: 'canhBao', text: 'Mãn kinh vẫn cần tầm soát', sang: true},
        ]}
        nguon={`${VU}; QĐ 3792/QĐ-BYT (2024)`}
      />
      <Canh
        t={t}
        id="c4-6"
        ca={[
          {anh: 'nam-tu-van'},
          {tu: w('c4-6', 'xét'), ve: co3d(t, 'tienLiet', 'l')},
          {tu: w('c4-6', 'nghe'), anh: 'ong-mau-nam'},
        ]}
        y={230}
        co={44}
        muc={[
          {tu: w('c4-6', 'PSA'), icon: 'ongNghiem', text: 'PSA: xét nghiệm máu về tuyến tiền liệt'},
          {tu: w('c4-6', 'từ'), icon: 'bacSi', text: '55–69 tuổi: nghe lợi, hại rồi tự quyết', sang: true},
          {tu: w('c4-6', 'từ', 1), icon: 'canhBao', text: 'Từ 70 tuổi: không khuyên làm'},
        ]}
        nguon="Hoa Kỳ: USPSTF, 2018 (đang được cập nhật)"
      />
    </>
  );
};

/* ---------- chương 5: mốc 60 ---------- */
const Chuong5 = ({t}: {t: number}) => {
  const tBang = w('c5-1', 'theo');
  return (
    <>
      <Canh
        t={t}
        id="c5-1"
        ben={null}
        vao
        ca={[
          {anh: 'ong-ba-cong-vien'},
          {tu: tBang, anh: 'cu-ba-kham', ...NEN},
          {tu: w('c5-1', 'đại'), anh: 'ong-ba-cong-vien', ...NEN},
        ]}
        them={
          <>
            <Chuong t={t} id="c5-1" so={5} />
            <ThanhTuoi
              t={t}
              tu={tBang}
              tu0={20}
              den0={80}
              moc={[21, 40, 45, 65, 70, 75]}
              tieuDe="Lớn tuổi vẫn tầm soát: đến bao nhiêu tuổi?"
              dong={[
                {nhan: 'Vú, mỗi năm (Bộ Y tế)', tu: 40, den: 70, chu: 'đến 70 tuổi', t: w('c5-1', 'vú')},
                {nhan: 'Cổ tử cung (Bộ Y tế)', tu: 21, den: 65, chu: 'đến 65 tuổi', t: w('c5-1', 'cổ'), mau: '#ffd9c2'},
                {nhan: 'Đại trực tràng (Hoa Kỳ)', tu: 45, den: 75, chu: 'đến 75 tuổi', t: w('c5-1', 'đại'), mau: '#9fd0ff'},
              ]}
            />
          </>
        }
        nguon="Bộ Y tế, QĐ 3898 (2025), QĐ 3792 (2024); USPSTF, 2021"
        nguonTu={tBang}
      />
      <Canh
        t={t}
        id="c5-2"
        ca={[
          {anh: 'bac-si-xem-ho-so'},
          {tu: w('c5-2', 'trên'), anh: 'cu-ong-o-nha'},
          {tu: w('c5-2', 'hoặc'), anh: 'bac-si-xem-ho-so', at: {x: 0.64, y: 0.45}, z: 1.3},
          {tu: w('c5-2', 'còn', 1), anh: 'cu-ba-kham'},
        ]}
        y={200}
        co={42}
        muc={[
          {tu: w('c5-2', 'có'), icon: 'lich', text: 'Cổ tử cung, sau 65: có thể ngừng', phu: 'nếu 2 lần liền trước đúng hẹn, đều âm tính', phuTu: w('c5-2', 'nếu')},
          {tu: w('c5-2', 'trên'), icon: 'nguoi', text: 'Vú, trên 70: ngừng khi', phu: 'tuổi thọ ước tính dưới 10 năm, hoặc không còn điều trị được', phuTu: w('c5-2', 'khi')},
          {tu: w('c5-2', 'còn', 1), icon: 'bacSi', text: 'Đại trực tràng 76–85: cân nhắc từng người', sang: true},
        ]}
        nguon="Bộ Y tế, QĐ 3792 (2024), QĐ 3898 (2025); USPSTF, 2021"
      />
      <Canh
        t={t}
        id="c5-3"
        ca={[{anh: 'tui-ho-so'}, {tu: w('c5-3', 'người', 1), anh: 'vi-thuoc'}]}
        y={260}
        co={46}
        muc={[
          {tu: w('c5-3', 'mang'), icon: 'hoSo', text: 'Mang sổ khám, kết quả cũ'},
          {tu: w('c5-3', 'danh'), icon: 'toDanhSach', text: 'Danh sách thuốc đang uống'},
          {tu: w('c5-3', 'chống'), icon: 'thuoc', text: 'Thuốc chống đông: báo trước khi nội soi', do: true},
        ]}
      />
    </>
  );
};

/* ---------- chương 6: nguy cơ cao ---------- */
const Chuong6 = ({t}: {t: number}) => {
  const tBa = w('c6-1', 'riêng');
  return (
    <>
      <Canh
        t={t}
        id="c6-1"
        vao
        ca={[
          {ve: co3d(t, 'gan', 'l', {not: P(t, S('c6-1') + 1.5, 2)})},
          {tu: w('c6-1', 'bộ'), anh: 'sieu-am-bung'},
          {tu: tBa, anh: 'tai-kham-gan'},
        ]}
        y={220}
        co={44}
        muc={[
          {tu: w('c6-1', 'viêm'), icon: 'gan', text: 'Viêm gan B, C mạn, hoặc xơ gan'},
          {tu: w('c6-1', 'siêu'), icon: 'sieuAm', text: 'Siêu âm bụng + xét nghiệm máu (AFP)', phu: '6 tháng một lần', phuTu: w('c6-1', 'sáu'), sang: true},
          {tu: tBa, icon: 'dongHo', text: 'Xơ gan do viêm gan B, C:', phu: '3 tháng một lần', sang: true},
        ]}
        nguon={`${GAN}; QĐ 1740/QĐ-BYT (2026)`}
        them={<Chuong t={t} id="c6-1" so={6} />}
      />
      <Canh
        t={t}
        id="c6-2"
        ca={[
          {anh: 'anh-em'},
          {tu: w('c6-2', 'hướng'), ve: co3d(t, 'daiTrang', 'l', {not: 1, xa: 0.68, tam: [4.6, -0.2, 0]})},
          {tu: w('c6-2', 'hoặc'), anh: 'len-lich-soi'},
        ]}
        y={220}
        co={44}
        muc={[
          {tu: w('c6-2', 'cha'), icon: 'hoSoNguoiThan', text: 'Người thân mắc ung thư đại trực tràng trước 60 tuổi'},
          {tu: w('c6-2', 'nội'), icon: 'ongSoi', text: 'Nội soi từ 40 tuổi', phu: 'hoặc sớm hơn 10 năm so với tuổi người thân lúc phát hiện', phuTu: w('c6-2', 'hoặc'), sang: true},
          {tu: w('c6-2', 'cứ'), icon: 'lich', text: '5 năm một lần'},
        ]}
        nguon="Hoa Kỳ: US Multi-Society Task Force, 2017"
      />
      <Canh
        t={t}
        id="c6-3"
        ca={[
          {anh: 'me-con-gai'},
          {tu: w('c6-3', 'mang'), ve: co3d(t, 'adn', 'l')},
          {tu: w('c6-3', 'bộ'), anh: 'me-con-gai', at: {x: 0.42, y: 0.5}, z: 1.25},
        ]}
        y={150}
        co={42}
        muc={[
          {tu: w('c6-3', 'người'), icon: 'hoSoNguoiThan', text: 'Gia đình từng ung thư vú'},
          {tu: w('c6-3', 'mang'), icon: 'diTruyen', text: 'Mang gen làm tăng nguy cơ (như BRCA)'},
          {tu: w('c6-3', 'hoặc'), icon: 'tiaXa', text: 'Xạ trị ngực lúc 10–30 tuổi'},
          {tu: w('c6-3', 'tầm'), icon: 'bacSi', text: 'Nguy cơ cao: khám vú mỗi năm, từ 25 tuổi', sang: true},
        ]}
        nguon={VU}
      />
      <Canh
        t={t}
        id="c6-3b"
        ben={null}
        ca={[
          {anh: 'may-nhu-anh', ...NEN},
          {tu: w('c6-3b', 'chụp', 1), anh: 'may-nhu-anh', ...NEN, at: {x: 0.6, y: 0.45}, z: 1.25},
          {tu: w('c6-3b', 'từng'), anh: 'xem-phim', ...NEN},
          {tu: w('c6-3b', 'còn'), anh: 'may-mri'},
        ]}
        them={
          <>
            <Cat t={t} tu={S('c6-3b') - 0.2} den={w('c6-3b', 'còn')}>
              <ThanhTuoi
                t={t}
                tu={S('c6-3b')}
                tu0={20}
                den0={45}
                moc={[25, 30, 40]}
                tieuDe="Nguy cơ cao: bắt đầu chụp nhũ ảnh mỗi năm lúc nào?"
                dong={[
                  {nhan: 'Gia đình, gen: trước tuổi người thân trẻ nhất mắc 10 năm', tu: 30, den: 40, chu: 'từ 30, muộn nhất 40', t: w('c6-3b', 'nhà')},
                  {nhan: 'Đã xạ trị ngực lúc 10–30 tuổi: sau xạ trị 8 năm', tu: 25, den: 45, chu: 'không trước 25 tuổi', t: w('c6-3b', 'từng'), mau: '#ffd9c2'},
                ]}
              />
            </Cat>
            <Xep t={t} b="l" y={330} co={50} muc={[{tu: w('c6-3b', 'còn'), icon: 'bacSi', text: 'Cộng hưởng từ (MRI): theo chỉ định của bác sĩ', sang: true}]} />
          </>
        }
        nguon={VU}
      />
      <Canh
        t={t}
        id="c6-4"
        ca={[{anh: 'tu-van-rieng'}, {tu: w('c6-4', 'xét'), anh: 'mau-hpv'}, {tu: w('c6-4', 'người'), anh: 'uong-thuoc-deu'}]}
        y={250}
        co={46}
        muc={[
          {tu: w('c6-4', 'phụ'), icon: 'nguoi', text: 'Phụ nữ nhiễm HIV: từ 21 tuổi', sang: true},
          {tu: w('c6-4', 'xét'), icon: 'ongNghiem', text: 'Xét nghiệm HPV 3–5 năm một lần'},
          {tu: w('c6-4', 'người'), icon: 'khienBaoVe', text: 'Dùng thuốc ức chế miễn dịch lâu dài:', phu: 'hỏi bác sĩ lịch dày hơn', phuTu: w('c6-4', 'hỏi')},
        ]}
        nguon={CTC}
      />
      <Canh
        t={t}
        id="c6-5"
        ca={[{ve: co3d(t, 'daDay', 'l', {viKhuan: P(t, S('c6-5') + 0.4, 2), xa: 0.85})}, {tu: w('c6-5', 'hút'), anh: 'nhau-ruou'}]}
        y={200}
        co={44}
        muc={[
          {tu: w('c6-5', 'nhiễm'), icon: 'virus', text: 'Nhiễm HP, loét lâu năm'},
          {tu: w('c6-5', 'người'), icon: 'hoSoNguoiThan', text: 'Người nhà ung thư dạ dày'},
          {tu: w('c6-5', 'hút'), icon: 'thuocLa', text: 'Hút thuốc, uống nhiều rượu bia'},
          {tu: w('c6-5', 'thì'), icon: 'bacSi', text: 'Trao đổi để theo dõi sớm và kỹ hơn', sang: true},
        ]}
      />
    </>
  );
};

/* ---------- chương 6b: kết quả bất thường ---------- */
const Chuong6b = ({t}: {t: number}) => (
  <>
    <Canh
      t={t}
      id="c6b-1"
      vao
      ca={[{anh: 'doc-phieu'}, {tu: w('c6b-1', 'xét'), anh: 'lo-lang'}, {tu: w('c6b-1', 'việc'), anh: 'doc-phieu', at: {x: 0.66, y: 0.45}, z: 1.3}]}
      y={230}
      co={44}
      muc={[
        {tu: w('c6b-1', 'kết'), icon: 'khienBaoVe', text: 'Bất thường chưa có nghĩa là ung thư', sang: true},
        {tu: w('c6b-1', 'xét'), icon: 'ongNghiem', text: 'HPV dương tính: rất thường gặp'},
        {tu: w('c6b-1', 'nốt'), icon: 'phoi', text: 'Nốt ở phổi: phần lớn lành tính'},
        {tu: w('c6b-1', 'việc'), icon: 'tick', text: 'Đi đúng bước tiếp theo bác sĩ hẹn', sang: true},
      ]}
      them={<Chuong t={t} id="c6b-1" so={7} />}
    />
    <Canh
      t={t}
      id="c6b-2"
      ca={[{anh: 'khoanh-lich'}, {tu: w('c6b-2', 'và'), ve: co3d(t, 'gan', 'l', {not: 1, xa: 0.82})}]}
      y={290}
      co={48}
      muc={[
        {tu: w('c6b-2', 'kết'), icon: 'lich', text: 'Bình thường hôm nay: vẫn giữ lịch lần sau', sang: true},
        {tu: w('c6b-2', 'và'), icon: 'sieuAm', text: 'Với gan: AFP bình thường không thay được siêu âm'},
      ]}
    />
    <Canh
      t={t}
      id="c6b-3"
      ca={[{anh: 'me-con-phong-cho'}, {tu: w('c6b-3', 'sợ'), anh: 've-nha-cung-nhau'}]}
      y={260}
      co={46}
      muc={[
        {tu: w('c6b-3', 'đừng'), icon: 'canhBao', text: 'Đừng bỏ dở giữa chừng'},
        {tu: w('c6b-3', 'rủ'), icon: 'nguoi', text: 'Rủ người thân đi cùng', sang: true},
        {tu: w('c6b-3', 'ghi'), icon: 'toDanhSach', text: 'Ghi sẵn câu hỏi'},
      ]}
    />
  </>
);

/* ---------- chương 7: không nên dùng tràn lan ---------- */
const Chuong7 = ({t}: {t: number}) => {
  const tNot = P(t, S('c7-4') + 1.2, 2);
  return (
    <>
      <Canh
        t={t}
        id="c7-1"
        vao
        ca={[{anh: 'chon-goi'}, {tu: w('c7-1', 'thứ'), anh: 'nhieu-ong-mau'}]}
        y={250}
        co={46}
        muc={[
          {tu: w('c7-1', 'dấu'), icon: 'ongNghiem', text: 'Dấu ấn ung thư trong máu', phu: 'CEA, CA 125…', phuTu: w('c7-1', 'CEA')},
          {tu: w('c7-1', 'đều'), icon: 'canhBao', text: 'Không nên dùng để tầm soát đại trà', do: true},
        ]}
        nguon="Viện Ung thư Quốc gia Hoa Kỳ (NCI)"
        them={<Chuong t={t} id="c7-1" so={8} />}
      />
      <Canh
        t={t}
        id="c7-2"
        ca={[
          {anh: 'lo-vi-ket-qua'},
          {tu: w('c7-2', 'và'), anh: 'bac-si-tran-an'},
          {tu: w('c7-2', 'riêng'), anh: 'nhieu-ong-mau', at: {x: 0.64, y: 0.5}, z: 1.3},
        ]}
        y={190}
        co={39}
        muc={[
          {tu: w('c7-2', 'tăng'), icon: 'dauHoi', text: 'Số cao chưa chắc có bệnh', phu: 'bệnh lành tính cũng làm tăng'},
          {tu: w('c7-2', 'bình'), icon: 'dauHoi', text: 'Số đẹp chưa chắc không bệnh'},
          {tu: w('c7-2', 'riêng'), icon: 'canhBao', text: 'CA 125: không dùng tầm soát ung thư buồng trứng', phu: 'ở phụ nữ không mang nguy cơ cao do di truyền', phuTu: w('c7-2', 'ở'), sang: true},
        ]}
        nguon="NCI; Hoa Kỳ: USPSTF"
      />
      <Canh
        t={t}
        id="c7-3"
        ca={[{anh: 'ct-toan-than'}, {tu: w('c7-3', 'cơ'), anh: 'ct-toan-than', at: {x: 0.68, y: 0.45}, z: 1.3}, {tu: w('c7-3', 'mà'), anh: 'may-ct'}]}
        y={230}
        co={44}
        muc={[
          {tu: w('c7-3', 'chụp'), icon: 'mayCT', text: 'CT toàn thân khi không có triệu chứng'},
          {tu: w('c7-3', 'chưa'), icon: 'dauHoi', text: 'Chưa thấy bằng chứng lợi hơn hại', sang: true},
          {tu: w('c7-3', 'mà'), icon: 'tiaXa', text: 'Vẫn bị phơi nhiễm phóng xạ', do: true},
        ]}
        nguon="Cơ quan Quản lý Dược và Thực phẩm Hoa Kỳ (FDA)"
      />
      <Canh
        t={t}
        id="c7-4"
        ca={[{ve: co3d(t, 'tuyenGiap', 'l', {not: tNot})}, {tu: w('c7-4', 'hoa'), anh: 'sieu-am-co', at: {x: 0.5, y: 0.34}, z: 1}]}
        y={230}
        co={44}
        muc={[
          {tu: w('c7-4', 'tầm'), icon: 'dauHoi', text: 'Tầm soát tuyến giáp khi không triệu chứng, không nguy cơ'},
          {tu: w('c7-4', 'khuyến'), icon: 'canhBao', text: 'Hoa Kỳ: khuyến cáo không làm', do: true},
          {tu: w('c7-4', 'vì'), icon: 'dauHoi', text: 'Dễ dẫn tới can thiệp không cần thiết'},
        ]}
        nguon="Hoa Kỳ: USPSTF, 2017"
      />
      <Canh
        t={t}
        id="c7-5"
        ca={[{anh: 'phieu-chi-dinh'}, {tu: w('c7-5', 'khi'), anh: 'co-trieu-chung'}]}
        y={290}
        co={48}
        muc={[
          {tu: w('c7-5', 'khuyên'), icon: 'dauHoi', text: 'Không tầm soát đại trà, không phải là cấm'},
          {tu: w('c7-5', 'khi'), icon: 'bacSi', text: 'Có triệu chứng, đang theo dõi bệnh: vẫn chỉ định', sang: true},
        ]}
        nguon="NCI; Hoa Kỳ: USPSTF"
      />
      <Canh
        t={t}
        id="c7-6"
        ca={[{anh: 'di-bo'}, {tu: w('c7-6', 'hạn'), anh: 'bua-com-rau'}, {tu: w('c7-6', 'giữ'), anh: 'can-nang'}, {tu: w('c7-6', 'tiêm') - 0.3, anh: 'tiem-vac-xin'}]}
        y={130}
        co={40}
        muc={[
          {tu: w('c7-6', 'bỏ'), icon: 'thuocLa', text: 'Bỏ thuốc lá', gach: true},
          {tu: w('c7-6', 'hạn'), icon: 'ly', text: 'Hạn chế rượu bia'},
          {tu: w('c7-6', 'giữ'), icon: 'canNang', text: 'Giữ cân'},
          {tu: w('c7-6', 'vận'), icon: 'tim', text: 'Vận động'},
          {tu: w('c7-6', 'tiêm'), icon: 'ongTiem', text: 'Tiêm viêm gan B nếu chưa có miễn dịch', sang: true},
        ]}
      />
    </>
  );
};

/* ---------- chương 8: lời kết ---------- */
export const tKet = () => w('c8-3', 'follow');
const Chuong8 = ({t}: {t: number}) => {
  const t115 = w('c8-1', 'chảy');
  const tGui = w('c8-3', 'gửi');
  return (
    <>
      <Canh
        t={t}
        id="c8-1"
        ben={null}
        vao
        ca={[{anh: 'di-cap-cuu', ...NEN}, {tu: w('c8-1', 'sụt') - 0.2, anh: 'goi-dien', ...NEN}]}
        them={
          <>
            <Chuong t={t} id="c8-1" so={9} />
            <TieuDe t={t} tu={S('c8-1') + 0.1} text="Dù mới tầm soát bình thường, đi khám ngay nếu:" top={130} co={50} />
            <LuoiThe
              t={t}
              cot={3}
              co={42}
              vung={{x: 150, y: 240, w: 1620, h: 500}}
              muc={[
                {bieuTuong: 'phoi', tieuDe: 'Ho ra máu', t: w('c8-1', 'ho')},
                {bieuTuong: 'giot', tieuDe: 'Nôn ra máu', t: w('c8-1', 'nôn')},
                {bieuTuong: 'canhBao', tieuDe: 'Đi cầu phân đen', t: w('c8-1', 'đi', 1)},
                {bieuTuong: 'canNang', tieuDe: 'Sụt cân nhanh', t: w('c8-1', 'sụt')},
                {bieuTuong: 'mat', tieuDe: 'Vàng da tăng nhanh', t: w('c8-1', 'vàng')},
                {bieuTuong: 'banTay', tieuDe: 'Hạch to nhanh kèm sốt', t: w('c8-1', 'hạch')},
              ]}
            />
            <Xep t={t} b="l" x={460} w={1000} y={770} co={46} muc={[{tu: t115, icon: 'xeCapCuu', text: 'Chảy máu nhiều: gọi 115', do: true, sang: true}]} />
          </>
        }
      />
      <Canh t={t} id="c8-2" ben={null} ca={[{anh: 'gia-dinh-san-nha', ...NEN}, {tu: w('c8-2', 'từ') - 0.1, anh: 'bon-the-he', ...NEN}]} />
      <Canh
        t={t}
        id="c8-3"
        ben={null}
        ca={[
          {anh: 'bon-the-he', ...NEN},
          {tu: tGui, anh: 'gui-cho-bo-me'},
          {tu: w('c8-3', 'chọn'), anh: 'goi-video'},
          {tu: w('c8-3', 'thông'), anh: 'gia-dinh-san-nha'},
        ]}
        them={
          <>
            <Xep t={t} b="l" y={300} co={46} muc={[{tu: tGui, den: w('c8-3', 'thông'), icon: 'chiaSe', text: 'Gửi cho cha mẹ, anh chị em', sang: true}, {tu: w('c8-3', 'chọn'), den: w('c8-3', 'thông'), icon: 'lich', text: 'Chọn một việc, đặt lịch trong tháng'}]} />
            <Xep t={t} b="l" y={150} co={42} muc={[{tu: w('c8-3', 'thông'), den: tKet(), icon: 'bacSi', text: 'Thông tin tham khảo, không thay tư vấn của bác sĩ'}]} />
          </>
        }
      />
      <Cat t={t} tu={S('c8-2') - 0.1} den={tGui}>
        <BangTomTat
          t={t}
          tu={S('c8-2')}
          hang={[
            {tuoi: '30 tuổi', viec: 'Xét nghiệm viêm gan B, C · Nữ: tầm soát cổ tử cung, khám vú', nguon: 'Bộ Y tế · viêm gan C: Hoa Kỳ', t: w('c8-2', 'tuổi')},
            {tuoi: '40 tuổi', viec: 'Nữ: khám vú và chụp nhũ ảnh mỗi năm', nguon: 'Bộ Y tế', t: w('c8-2', 'tuổi', 1)},
            {tuoi: 'Từ 45', viec: 'Tầm soát đại trực tràng · Hỏi nội soi dạ dày (45–50 nếu có điều kiện)', nguon: 'Hoa Kỳ · dạ dày: Bộ Y tế', t: w('c8-2', 'từ')},
            {tuoi: 'Từ 50', viec: 'Hút thuốc từ 20 gói-năm: CT phổi liều thấp mỗi năm', nguon: 'Hoa Kỳ', t: w('c8-2', 'từ', 1)},
          ]}
        />
      </Cat>
      <Cat t={t} tu={tKet()} den={CE('c8-3') + 1}>
        <ManKetNgang t={t} tu={tKet()} />
      </Cat>
    </>
  );
};

export const CacCanh = ({t}: {t: number}) => (
  <>
    <MoDau t={t} />
    <Chuong1 t={t} />
    <Chuong2 t={t} />
    <Chuong3 t={t} />
    <Chuong4 t={t} />
    <Chuong5 t={t} />
    <Chuong6 t={t} />
    <Chuong6b t={t} />
    <Chuong7 t={t} />
    <Chuong8 t={t} />
  </>
);
