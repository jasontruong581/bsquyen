/* V054 "Ung thư gan", toàn bộ cảnh. Ảnh có hậu tố -trai/-phai = chủ thể nằm bên đó, thẻ chữ đặt bên đối diện; ảnh không hậu tố là ảnh giữa khung.
   Số liệu và khuyến cáo giữ đúng nguồn trong ../NGUON.md. */
import {Hien, Nguon} from '../../src/common/khuon-lai';
import {ManKetRuou, MoDauManh} from '../../src/common/khuon-lai-dong';
import {SoLon} from '../../src/common/khuon-lai-them';
import {IMG, Chuong} from './chung';
import {S, W} from './moc';
import {Chuoi, Cuon, Xep, mw, type Ben, type Ca, type MucThe} from './nhip';

/** Tên tệp trong public/ung-thu-gan/anh theo số thứ tự */
const TEN = `19-gan-nguoi-lam-viec-trai 20-bac-si-mo-hinh-gan-phai 21-khong-hay-biet 22-nhom-nguy-co-trai 23-theo-doi-rieng-phai 24-so-tay-noi-dung-trai 25-hai-video-truoc-phai 26-chi-vi-tri-gan-trai 27-bep-dinh-duong-phai 28-vet-thuong-nho-trai 29-ruou-thuoc-phai 30-phong-nghien-cuu-trai 31-kinh-lup-lam-phai 32-dia-cau-trai 33-dong-nguoi 34-pho-vn-nam-phai 35-cong-vien-vn-trai 36-seo-gan-bac-si-phai 37-nhieu-con-duong 38-lay-mau-trai 39-ong-mau-lab-phai 40-me-con-benh-vien-trai 41-thuoc-vien-c-phai 42-can-nang-trai 43-do-duong-phai 44-an-nhieu-dau-trai 45-ban-nhau 46-nang-ly-phai 47-hut-thuoc-trai 48-kho-ngu-coc-phai 49-dau-phong-moc-trai 50-bac-si-tu-van-phai 51-im-lang-san-vuon-trai 52-dau-bung-phai 53-vang-mat-tay-trai 54-chan-an-phai 55-met-moi-trai 56-dai-that-lung-phai 57-dat-lich-trai 58-di-kham-phai 59-ho-so-benh 60-to-lich-6-thang-trai 61-sieu-am-phong-phai 62-dau-do-sieu-am-trai 63-xem-ket-qua-phai 64-may-xet-nghiem-trai 65-cho-ket-qua-phai 66-thua-can-sieu-am-trai 67-may-ct-phai 68-may-mri-trai 69-doc-phim-phai 70-sinh-thiet-mau-trai 71-hoi-chan 72-ban-bac-phai 73-suc-khoe-chung-trai 74-phong-mo-phai 75-ghep-gan-trai 76-dot-u-phai 77-can-thiep-mach-trai 78-truyen-thuoc-phai 79-thuoc-uong-trai 80-cham-soc-giam-nhe-phai 81-gia-dinh-ben-giuong 82-doi-ngu-trai 83-vac-xin-phai 84-so-tiem-trai 85-tai-kham-phai 86-bot-ruou-trai 87-tra-thay-ruou-phai 88-di-bo-sang-trai 89-bo-thuoc-phai 90-bo-do-moc-trai 91-cap-cuu-xe-phai 92-goi-115-trai 93-cang-cuu-thuong-phai 94-nguoi-cham-soc-trai 95-chia-se-dt-phai 96-sieu-am-dung-luc-trai 97-hoang-hon`.split(' ');
const A = (n: number) => `${TEN.find((x) => x.startsWith(`${n}-`))}.png`;
const benCua = (f: string): Ben => (/-trai\.png$/.test(f) ? 'r' : /-phai\.png$/.test(f) ? 'l' : null);
/** Một ca: giây bắt đầu (bỏ trống ở ca đầu), ảnh (số hoặc tên tệp), phần thêm */
const c = (tu: number | undefined, f: number | string, them: Partial<Ca> = {}): Ca => {
  const anh = typeof f === 'number' ? A(f) : f;
  return {tu, anh, ben: benCua(anh), ...them};
};
const m = (tu: number, text: string, icon?: string, them: Partial<MucThe> = {}): MucThe => ({tu, text, icon, ...them});
/** Thẻ riêng của một ca (dùng khi các ca trong cảnh có chủ thể ở hai bên khác nhau) */
const The = (t: number, b: 'l' | 'r', muc: MucThe[], y = 260) => <Xep t={t} b={b} y={y} co={42} muc={muc} />;

export const Canh = ({t}: {t: number}) => (
  <>
    {/* ---------- mở đầu ---------- */}
    <Chuoi t={t} id="c0-1" keo={false}
      ca={[c(undefined, IMG.gan, {dau: true, callouts: [{text: 'Gan', at: {x: 0.5, y: 0.25}, box: {x: 0.76, y: 0.2}, t: 2.1}], k: <MoDauManh t={t} text="Vì sao gan có chuyện mà ít ai hay?" />}), c(mw('c0-1', 'lọc'), 27), c(mw('c0-1', 'Chính'), 20)]}
      the={<Xep t={t} b="l" y={300} co={48} muc={[m(mw('c0-1', 'lọc'), 'Lọc', 'giot'), m(mw('c0-1', 'dự'), 'Dự trữ', 'rau'), m(mw('c0-1', 'sản'), 'Sản xuất', 'gan')]} />}
      ruyBang={<Chuong t={t} id="c0-1" so={0} />} />

    <Chuoi t={t} id="c0-2" ben="r"
      ca={[c(undefined, 51), c(mw('c0-2', 'nhưng'), 22), c(mw('c0-2', 'Có', 2), 60)]}
      the={<Xep t={t} b="r" muc={[m(mw('c0-2', 'giai'), 'Giai đoạn đầu: thường chưa có dấu hiệu gì', 'trang'), m(mw('c0-2', 'nhưng'), 'Nhưng không có nghĩa là bất lực', 'khienBaoVe', {sang: true}), m(mw('c0-2', 'nhóm'), 'Có nhóm nguy cơ, và có cách theo dõi riêng cho họ', 'lich')]} />} />

    <Chuoi t={t} id="c0-3" ben="r"
      ca={[c(undefined, 26), c(mw('c0-3', 'những'), 62), c(mw('c0-3', 'các'), 82)]}
      the={<Cuon t={t} b="r" y={220} muc={[m(mw('c0-3', 'gan'), 'Gan và ung thư gan là gì', 'gan'), m(mw('c0-3', 'ai'), 'Ai có nguy cơ cao hơn', 'dauHoi'), m(mw('c0-3', 'những'), 'Dấu hiệu cần để ý', 'canhBao'), m(mw('c0-3', 'việc'), 'Tầm soát và chẩn đoán', 'sieuAm'), m(mw('c0-3', 'các'), 'Điều trị ở mức tổng quát', 'bacSi'), m(mw('c0-3', 'giữ', 0, 1), 'Giữ gan khoẻ', 'khienBaoVe')]} />} />

    <Chuoi t={t} id="c0-4" ben="r" keo
      ca={[c(undefined, 24), c(mw('c0-4', 'về'), 30), c(mw('c0-4', 'Hai', 1), 42), c(mw('c0-4', 'Xem'), 88)]}
      the={<Xep t={t} b="r" muc={[m(S('c0-4') + 0.4, 'Hai video trước trên kênh', 'dienThoai'), m(mw('c0-4', 'về'), 'Viêm gan B và gan nhiễm mỡ', 'gan'), m(mw('c0-4', 'Xem'), 'Xem hết, bạn sẽ thấy vì sao biết sớm lại quan trọng', 'tick', {sang: true})]} />} />

    {/* ---------- chương 1 ---------- */}
    <Chuoi t={t} id="c1-1" vao
      ca={[c(undefined, IMG.viTri, {callouts: [{text: 'Gan', at: {x: 0.42, y: 0.54}, box: {x: 0.76, y: 0.62}, t: W('c1-1', 'Gan')}, {text: 'Xương sườn phải', at: {x: 0.33, y: 0.4}, box: {x: 0.14, y: 0.46}, t: W('c1-1', 'xương')}, {text: 'Phổi phải', at: {x: 0.34, y: 0.2}, box: {x: 0.14, y: 0.2}, t: W('c1-1', 'phổi')}]})]}
      ruyBang={<Chuong t={t} id="c1-1" so={1} />} />

    <Chuoi t={t} id="c1-2"
      ca={[
        c(undefined, IMG.tieuThuy, {callouts: [{text: 'Tế bào gan', at: {x: 0.4, y: 0.5}, box: {x: 0.14, y: 0.5}, t: S('c1-2') + 0.5}]}),
        c(mw('c1-2', 'trữ'), 27, {k: The(t, 'l', [m(mw('c1-2', 'phân'), 'Phân giải và dự trữ chất dinh dưỡng', 'rau')])}),
        c(mw('c1-2', 'đông') - 1.2, 28, {k: The(t, 'r', [m(mw('c1-2', 'đông') - 1, 'Tạo yếu tố đông máu', 'giot', {phu: 'giúp không chảy máu quá nhiều'})])}),
        c(mw('c1-2', 'cũng'), 29, {k: The(t, 'l', [m(mw('c1-2', 'rượu'), 'Phân giải rượu, thuốc, chất độc', 'ly')])}),
      ]} />

    <Chuoi t={t} id="c1-3"
      ca={[
        c(undefined, 26, {k: <>{The(t, 'r', [m(S('c1-3') + 0.4, 'Ung thư gan: khởi phát từ chính gan', 'gan', {sang: true})])}<Nguon t={t} tu={S('c1-3') + 1} text="Hội Ung thư Hoa Kỳ" /></>}),
        c(mw('c1-3', 'bắt'), IMG.teBao, {callouts: [{text: 'Cụm tế bào tăng trưởng ngoài tầm kiểm soát', at: {x: 0.52, y: 0.5}, box: {x: 0.74, y: 0.74}, t: W('c1-3', 'tăng')}]}),
      ]} />

    <Chuoi t={t} id="c1-4" ben="l"
      ca={[c(undefined, 20), c(mw('c1-4', 'tức'), 36)]}
      the={<Xep t={t} b="l" muc={[m(S('c1-4') + 0.4, 'Ung thư biểu mô tế bào gan (HCC)', 'gan', {sang: true}), m(mw('c1-4', 'loại') + 0.3, 'Gặp nhiều nhất ở người lớn', 'nguoi'), m(mw('c1-4', 'Video'), 'Video này nói chủ yếu về loại đó', 'sach')]} />} />

    <Chuoi t={t} id="c1-6" ben="r"
      ca={[c(undefined, 32), c(mw('c1-6', 'ung'), 64)]}
      the={<>
        <SoLon t={t} tu={S('c1-6') + 0.3} so="thứ 6" moTa="Ung thư gan: về số ca ung thư mới trên toàn thế giới" phu="Ước tính GLOBOCAN 2022, IARC (Tổ chức Y tế Thế giới)" x={1060} y={250} w={800} co={170} />
        <Nguon t={t} tu={S('c1-6') + 1} text="GLOBOCAN 2022, IARC/WHO" />
      </>} />

    <Chuoi t={t} id="c1-7" ben="r" keo
      ca={[c(undefined, 35), c(mw('c1-7', 'nhiều'), 51), c(mw('c1-7', 'đứng'), 88), c(mw('c1-7', 'Chủ'), 21)]}
      the={<>
        <SoLon t={t} tu={W('c1-7', 'nam', 1) - 0.3} so="Số 1" moTa="Nam giới: được ghi nhận nhiều nhất" phu="Việt Nam, 2022" x={1060} y={150} w={800} co={105} />
        <SoLon t={t} tu={W('c1-7', 'đứng') - 0.2} so="Số 2" moTa="Cả nam và nữ: đứng thứ hai" phu="Việt Nam, 2022" x={1060} y={500} w={800} co={105} />
        <Nguon t={t} tu={S('c1-7') + 1} text="GLOBOCAN 2022, IARC/WHO" />
      </>} />

    {/* ---------- chương 2 ---------- */}
    <Chuoi t={t} id="c2-1" ben="l" vao
      ca={[c(undefined, IMG.xoGan), c(mw('c2-1', 'Theo'), 36), c(mw('c2-1', 'tức'), 50), c(mw('c2-1', 'Xơ', 1), 37)]}
      the={<>
        <Xep t={t} b="l" muc={[m(mw('c2-1', 'đa'), 'Đa số người ung thư gan đã có xơ gan từ trước', 'canhBao', {sang: true}), m(mw('c2-1', 'tức'), 'Xơ gan: gan bị sẹo hoá sau nhiều năm tổn thương', 'gan'), m(mw('c2-1', 'Xơ', 1), 'Xơ gan đến từ nhiều con đường', 'dauHoi')]} />
        <Nguon t={t} tu={mw('c2-1', 'Theo')} text="Hội Ung thư Hoa Kỳ" />
      </>}
      ruyBang={<Chuong t={t} id="c2-1" so={2} />} />

    <Chuoi t={t} id="c2-3" ben="l"
      ca={[c(undefined, IMG.virus, {callouts: [{text: 'Virus viêm gan B', at: {x: 0.49, y: 0.45}, box: {x: 0.72, y: 0.72}, t: S('c2-3') + 0.6}]}), c(mw('c2-3', 'nhiễm'), 39), c(mw('c2-3', 'Video'), 25)]}
      the={<>
        <Xep t={t} b="l" muc={[m(mw('c2-3', 'Theo'), 'Con đường thứ nhất: viêm gan B mạn', 'virus', {sang: true}), m(mw('c2-3', 'nguyên'), 'Nguyên nhân hàng đầu ở châu Á và châu Phi', 'nhiemTrung'), m(mw('c2-3', 'Video'), 'Xem lại: video Viêm gan B trên kênh', 'dienThoai')]} />
        <Nguon t={t} tu={mw('c2-3', 'Theo')} text="Viện Ung thư Quốc gia Hoa Kỳ" />
      </>} />

    <Chuoi t={t} id="c2-4" ben="l"
      ca={[c(undefined, IMG.virus, {at: {x: 0.5, y: 0.4}}), c(mw('c2-4', 'Cùng'), 31), c(mw('c2-4', 'Hiện'), 72), c(mw('c2-4', 'thuốc'), 41)]}
      the={<>
        <Xep t={t} b="l" muc={[m(mw('c2-4', 'Cùng'), 'Con đường thứ hai: viêm gan C mạn', 'virus', {sang: true, phu: 'nguyên nhân hàng đầu ở Bắc Mỹ, châu Âu, Nhật Bản'}), m(mw('c2-4', 'chưa'), 'Chưa có vắc xin phòng viêm gan C', 'ongTiem', {gach: true}), m(mw('c2-4', 'nhưng'), 'Đã có thuốc điều trị, thường loại bỏ được virus', 'thuoc')]} />
        <Nguon t={t} tu={mw('c2-4', 'Cùng')} text="Viện Ung thư Quốc gia và Hội Ung thư Hoa Kỳ" />
      </>} />

    <Chuoi t={t} id="c2-5" ben="l"
      ca={[c(undefined, IMG.nhiemMo, {callouts: [{text: 'Gan nhiễm mỡ', at: {x: 0.5, y: 0.35}, box: {x: 0.76, y: 0.72}, t: S('c2-5') + 0.6}]}), c(mw('c2-5', 'thể'), 56), c(mw('c2-5', 'hay'), 63), c(mw('c2-5', 'Kênh'), 95)]}
      the={<>
        <Xep t={t} b="l" muc={[m(mw('c2-5', 'Theo'), 'Con đường thứ ba: gan nhiễm mỡ', 'gan', {sang: true}), m(mw('c2-5', 'viêm'), 'Thể có viêm có thể dẫn đến xơ gan, rồi ung thư gan', 'canhBao'), m(mw('c2-5', 'hay'), 'Hay đi cùng thừa cân và tiểu đường', 'canNang'), m(mw('c2-5', 'Kênh'), 'Xem lại: video Gan nhiễm mỡ trên kênh', 'dienThoai')]} />
        <Nguon t={t} tu={mw('c2-5', 'Theo')} text="NIDDK (NIH)" />
      </>} />

    <Chuoi t={t} id="c2-6" ben="l"
      ca={[c(undefined, 46)]}
      the={<Xep t={t} b="l" muc={[m(S('c2-6') + 0.3, 'Con đường thứ tư: uống nhiều rượu bia trong thời gian dài', 'ly', {sang: true}), m(mw('c2-6', 'một'), 'Một nguyên nhân hàng đầu gây xơ gan', 'gan')]} />} />

    <Chuoi t={t} id="c2-7" ben="r"
      ca={[c(undefined, 47), c(mw('c2-7', 'aflatoxin'), 49), c(mw('c2-7', 'Nguy'), 38)]}
      the={<Cuon t={t} b="r" y={220} muc={[m(mw('c2-7', 'hút'), 'Hút thuốc lá', 'thuocLa'), m(mw('c2-7', 'thừa'), 'Thừa cân', 'canNang'), m(mw('c2-7', 'tiểu'), 'Tiểu đường típ hai', 'duong'), m(mw('c2-7', 'aflatoxin'), 'Aflatoxin: độc tố do nấm mốc', 'hat'), m(mw('c2-7', 'Nguy'), 'Nguy cơ tăng thêm nếu cùng nhiễm viêm gan B hoặc C', 'canhBao', {sang: true})]} />} />

    <Chuoi t={t} id="c2-8" ben="r" keo
      ca={[c(undefined, 22), c(mw('c2-8', 'Nó'), 57), c(mw('c2-8', 'phần'), 96)]}
      the={<Xep t={t} b="r" muc={[m(S('c2-8') + 0.3, 'Có nguy cơ không có nghĩa là chắc chắn sẽ bị bệnh', 'khienBaoVe', {sang: true}), m(mw('c2-8', 'nhóm'), 'Đây là nhóm cần theo dõi kỹ hơn', 'lich'), m(mw('c2-8', 'phần'), 'Phần sau: theo dõi như thế nào', 'tick')]} />} />

    {/* ---------- chương 3 ---------- */}
    <Chuoi t={t} id="c3-1" ben="r" vao
      ca={[c(undefined, IMG.ganImLang, {callouts: [{text: 'Thuỳ phải', at: {x: 0.34, y: 0.3}, box: {x: 0.2, y: 0.74}, t: S('c3-1') + 1}]}), c(mw('c3-1', 'Theo'), 19), c(mw('c3-1', 'bệnh'), 73)]}
      the={<>
        <Xep t={t} b="r" muc={[m(mw('c3-1', 'Theo'), 'Giai đoạn đầu: thường rất im lặng', 'trang', {sang: true}), m(mw('c3-1', 'chưa'), 'Có thể chưa có triệu chứng nhìn thấy hay cảm nhận được', 'mat')]} />
        <Nguon t={t} tu={mw('c3-1', 'Theo')} text="CDC; NHS" />
      </>}
      ruyBang={<Chuong t={t} id="c3-1" so={3} />} />

    {(() => {
      const bung = [m(mw('c3-2', 'đau'), 'Khó chịu, đau tức bụng trên bên phải', 'bung'), m(mw('c3-2', 'chướng'), 'Bụng chướng', 'canNang'), m(mw('c3-2', 'sờ'), 'Sờ thấy khối dưới sườn phải', 'khoi')];
      return (
        <Chuoi t={t} id="c3-2"
          ca={[
            c(undefined, IMG.khoiU, {callouts: [{text: 'Khối u lớn dần', at: {x: 0.28, y: 0.36}, box: {x: 0.14, y: 0.8}, t: S('c3-2') + 0.4}]}),
            c(mw('c3-2', 'đau') - 0.6, 52, {k: The(t, 'l', bung)}),
            c(mw('c3-2', 'vàng'), 53, {k: The(t, 'r', [m(mw('c3-2', 'vàng'), 'Vàng da, vàng mắt', 'thieuMau'), m(mw('c3-2', 'mệt'), 'Mệt mỏi bất thường', 'mat')])}),
            c(mw('c3-2', 'chán'), 54, {k: The(t, 'l', [m(mw('c3-2', 'chán'), 'Chán ăn', 'dauHoi'), m(mw('c3-2', 'sụt'), 'Sụt cân không rõ lý do', 'canNang')])}),
          ]} />
      );
    })()}

    <Chuoi t={t} id="c3-3" ben="l"
      ca={[c(undefined, 23), c(mw('c3-3', 'Vì'), 65), c(mw('c3-3', 'Có'), 58)]}
      the={<Cuon t={t} b="l" y={240} muc={[m(mw('c3-3', 'không'), 'Không riêng gì ung thư gan', 'canhBao'), m(mw('c3-3', 'tự'), 'Không tự chẩn đoán', 'bacSi', {gach: true}), m(mw('c3-3', 'tự', 1), 'Cũng không tự yên tâm', 'khienBaoVe', {gach: true}), m(mw('c3-3', 'hãy'), 'Hãy đi khám để bác sĩ tìm nguyên nhân', 'bacSi', {sang: true})]} />} />

    <Chuoi t={t} id="c3-5" ben="r" keo
      ca={[c(undefined, 40), c(mw('c3-5', 'hay'), 60), c(mw('c3-5', 'Ở'), 62)]}
      the={<Xep t={t} b="r" muc={[m(mw('c3-5', 'viêm'), 'Đã biết có viêm gan B, viêm gan C hay xơ gan', 'virus'), m(mw('c3-5', 'đừng'), 'Đừng chờ có triệu chứng mới đi khám', 'canhBao'), m(mw('c3-5', 'theo'), 'Khoảng 6 tháng một lần (nhóm nguy cơ cao)', 'lich', {sang: true, phu: 'xơ gan do viêm gan virus: 3 tháng một lần (Bộ Y tế)'})]} />} />

    {/* ---------- chương 4 ---------- */}
    <Chuoi t={t} id="c4-1" ben="l" vao
      ca={[c(undefined, 61), c(mw('c4-1', 'không'), 85)]}
      the={<Xep t={t} b="l" muc={[m(mw('c4-1', 'nghĩa'), 'Tầm soát: kiểm tra khi chưa có triệu chứng', 'sieuAm', {sang: true}), m(mw('c4-1', 'không'), 'Không dành cho tất cả mọi người', 'nguoi', {gach: true}), m(mw('c4-1', 'nhóm', 0, 0.8), 'Dành cho nhóm có nguy cơ cao', 'khienBaoVe')]} />}
      ruyBang={<Chuong t={t} id="c4-1" so={4} />} />

    <Chuoi t={t} id="c4-2" ben="l"
      ca={[c(undefined, 39), c(mw('c4-2', 'dù'), 41), c(mw('c4-2', 'không'), 69), c(mw('c4-2', 'Nhóm', 2), IMG.xoGan), c(mw('c4-2', 'Cách'), 61)]}
      the={<>
        <Cuon t={t} b="l" y={190} co={38} muc={[
          m(mw('c4-2', 'viêm'), 'Nguy cơ cao: viêm gan B, C mạn', 'virus', {phu: 'dù chưa, đang hay đã ngưng điều trị'}),
          m(mw('c4-2', 'không'), 'Nguy cơ cao: xơ gan không do virus', 'gan'),
          m(mw('c4-2', 'sáu'), 'Nguy cơ cao: 6 tháng một lần', 'lich', {sang: true}),
          m(mw('c4-2', 'rất'), 'Nguy cơ rất cao: xơ gan do viêm gan B, C', 'gan', {do: true}),
          m(mw('c4-2', 'ba'), 'Nguy cơ rất cao: 3 tháng một lần', 'lich', {do: true}),
          m(mw('c4-2', 'siêu'), 'Siêu âm bụng + xét nghiệm máu (AFP, AFP-L3, PIVKA II)', 'sieuAm'),
        ]} />
        <Nguon t={t} tu={S('c4-2') + 1} text="Bộ Y tế, QĐ 3129/QĐ-BYT (2020)" />
      </>} />

    <Chuoi t={t} id="c4-4" ben="r"
      ca={[c(undefined, 64), c(mw('c4-4', 'siêu'), 96), c(mw('c4-4', 'Riêng'), 66), c(mw('c4-4', 'Người', 3), 57)]}
      the={<>
        <Xep t={t} b="r" muc={[m(mw('c4-4', 'xơ'), 'Người xơ gan, và một số người viêm gan B mạn', 'gan'), m(mw('c4-4', 'siêu'), 'Siêu âm gan kèm AFP, khoảng 6 tháng một lần', 'lich', {sang: true, phu: 'Hội Bệnh gan Hoa Kỳ'}), m(mw('c4-4', 'Riêng'), 'Xơ gan do viêm gan B, C: 3 tháng một lần', 'lich', {do: true, phu: 'Bộ Y tế Việt Nam'}), m(mw('c4-4', 'nhịp') - 0.6, 'Ai cần, theo dõi ra sao: bác sĩ quyết định', 'bacSi')]} />
        <Nguon t={t} tu={S('c4-4') + 1} text="AASLD 2023; Bộ Y tế, QĐ 3129/QĐ-BYT (2020)" />
      </>} />

    <Chuoi t={t} id="c4-5" ben="l"
      ca={[c(undefined, 31), c(mw('c4-5', 'Theo'), 50), c(mw('c4-5', 'cũng'), 72), c(mw('c4-5', 'Vì'), 65)]}
      the={<>
        <Cuon t={t} b="l" y={220} muc={[m(S('c4-5') + 0.4, 'AFP: xét nghiệm máu, hữu ích nhưng chưa hoàn hảo', 'ongNghiem', {sang: true}), m(mw('c4-5', 'nhiều'), 'Nhiều người ung thư gan giai đoạn sớm vẫn có AFP bình thường', 'gan'), m(mw('c4-5', 'cũng'), 'Bệnh gan mạn không ung thư cũng có thể tăng AFP', 'gan'), m(mw('c4-5', 'Vì'), 'AFP luôn đi kèm siêu âm', 'sieuAm'), m(mw('c4-5', 'kết', 0, 0.8), 'Kết quả cần bác sĩ đọc', 'bacSi', {sang: true})]} />
        <Nguon t={t} tu={mw('c4-5', 'Theo')} text="Hội Ung thư Hoa Kỳ" />
      </>} />

    <Chuoi t={t} id="c4-6" ben="r"
      ca={[c(undefined, 66), c(mw('c4-6', 'Vì'), 68)]}
      the={<Xep t={t} b="r" muc={[m(mw('c4-6', 'phụ'), 'Kết quả phụ thuộc người thực hiện', 'bacSi'), m(mw('c4-6', 'khó'), 'Khó nhìn rõ hơn ở người béo phì', 'canNang'), m(mw('c4-6', 'chụp'), 'Đôi khi chụp thêm cắt lớp hoặc cộng hưởng từ', 'mayCT', {sang: true})]} />} />

    <Chuoi t={t} id="c4-7" ben="l"
      ca={[c(undefined, 69), c(mw('c4-7', 'chụp'), 67)]}
      the={<Xep t={t} b="l" muc={[m(mw('c4-7', 'siêu'), 'Bước đầu: siêu âm', 'sieuAm'), m(mw('c4-7', 'chụp'), 'Chụp CT hoặc MRI để xem rõ khối u', 'mayCT', {sang: true}), m(mw('c4-7', 'Xét'), 'Xét nghiệm máu hỗ trợ, nhưng không tự đưa ra kết luận', 'ongNghiem')]} />} />

    <Chuoi t={t} id="c4-8" ben="r" keo
      ca={[c(undefined, 70), c(mw('c4-8', 'Nhưng'), 30)]}
      the={<Xep t={t} b="r" muc={[m(mw('c4-8', 'sinh'), 'Sinh thiết: lấy một mẫu nhỏ để xét nghiệm', 'kinhHienVi', {sang: true}), m(mw('c4-8', 'Nhưng'), 'Hình ảnh đã đủ rõ: có khi không cần sinh thiết', 'tick'), m(mw('c4-8', 'Việc'), 'Bác sĩ quyết định', 'bacSi')]} />} />

    {/* ---------- chương 5 ---------- */}
    <Chuoi t={t} id="c5-1" ben="r" vao
      ca={[c(undefined, 82), c(mw('c5-1', 'vì'), 24)]}
      the={<Xep t={t} b="r" muc={[m(mw('c5-1', 'chỉ'), 'Chỉ giới thiệu bức tranh chung', 'toDanhSach'), m(mw('c5-1', 'vì'), 'Mỗi người một khác', 'nguoi'), m(mw('c5-1', 'Quyết'), 'Bác sĩ và người bệnh cùng bàn, cùng quyết định', 'bacSi', {sang: true})]} />}
      ruyBang={<Chuong t={t} id="c5-1" so={5} />} />

    <Chuoi t={t} id="c5-2" ben="l"
      ca={[c(undefined, 71), c(mw('c5-2', 'mà'), 78)]}
      the={<>
        <Xep t={t} b="l" muc={[m(mw('c5-2', 'giai'), 'Giai đoạn của ung thư', 'kinhHienVi'), m(mw('c5-2', 'gan'), 'Gan còn làm việc tốt đến đâu', 'gan'), m(mw('c5-2', 'tình'), 'Sức khoẻ chung của người bệnh', 'nguoi')]} />
        <Nguon t={t} tu={S('c5-2') + 1} text="Hội Ung thư Hoa Kỳ" />
      </>} />

    <Chuoi t={t} id="c5-3"
      ca={[
        c(undefined, IMG.khoiU, {callouts: [{text: 'Phát hiện sớm: nhiều lựa chọn hơn', at: {x: 0.28, y: 0.36}, box: {x: 0.72, y: 0.3}, t: W('c5-3', 'sớm')}]}),
        c(mw('c5-3', 'phẫu') - 0.4, 74, {k: The(t, 'l', [m(mw('c5-3', 'phẫu'), 'Phẫu thuật cắt phần gan có khối u', 'gan', {phu: 'nếu phần gan còn lại đủ khoẻ', sang: true})])}),
        c(mw('c5-3', 'ghép') - 0.4, 75, {k: The(t, 'r', [m(mw('c5-3', 'ghép'), 'Ghép gan', 'ghepThan', {phu: 'khi phần gan khoẻ còn lại không đủ', sang: true})])}),
        c(mw('c5-3', 'Hoặc'), 76, {k: The(t, 'l', [m(mw('c5-3', 'đốt'), 'Đốt khối u bằng nhiệt hay năng lượng', 'lua', {phu: 'cho những khối u nhỏ', sang: true})])}),
      ]} />

    <Chuoi t={t} id="c5-5"
      ca={[
        c(undefined, 77, {k: The(t, 'r', [m(mw('c5-5', 'nút'), 'Nút mạch', 'giot', {phu: 'chặn dòng máu nuôi khối u', sang: true})])}),
        c(mw('c5-5', 'Có', 1), 79, {k: The(t, 'r', [m(mw('c5-5', 'nhắm'), 'Thuốc nhắm trúng đích', 'tiaXa', {sang: true})])}),
        c(mw('c5-5', 'giúp'), IMG.teBao, {callouts: [{text: 'Thuốc miễn dịch giúp cơ thể nhận ra tế bào ung thư', at: {x: 0.52, y: 0.5}, box: {x: 0.68, y: 0.74}, t: W('c5-5', 'miễn')}]}),
        c(mw('c5-5', 'Các'), 78, {k: The(t, 'l', [m(mw('c5-5', 'Các'), 'Khi bệnh đã lan ra ngoài gan hoặc không phẫu thuật được', 'dauHoi'), m(mw('c5-5', 'nếu'), 'Nếu gan còn đủ khả năng làm việc', 'gan', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c5-6" ben="l"
      ca={[c(undefined, 80), c(mw('c5-6', 'là'), 81)]}
      the={<>
        <Xep t={t} b="l" muc={[m(mw('c5-6', 'điều'), 'Điều trị nội khoa kết hợp chăm sóc giảm nhẹ ở giai đoạn muộn', 'toDanhSach', {sang: true}), m(mw('c5-6', 'đau'), 'Chăm sóc giảm nhẹ: bớt đau, bớt mệt', 'khienBaoVe'), m(mw('c5-6', 'hỗ', 0, 0.9), 'Hỗ trợ cả gia đình', 'banTay')]} />
        <Nguon t={t} tu={S('c5-6') + 1} text="Bộ Y tế, QĐ 3129/QĐ-BYT (2020)" />
      </>} />

    <Chuoi t={t} id="c5-7" ben="r" keo
      ca={[c(undefined, 73), c(mw('c5-7', 'biết'), 94)]}
      the={<Xep t={t} b="r" muc={[m(S('c5-7') + 0.3, 'Kết quả khác nhau ở từng người', 'nguoi'), m(mw('c5-7', 'biết'), 'Biết sớm: nhiều lựa chọn hơn', 'tick', {sang: true}), m(mw('c5-7', 'đơn'), 'Không đơn độc: có cả đội ngũ y tế đồng hành', 'bacSi')]} />} />

    {/* ---------- chương 6 ---------- */}
    <Chuoi t={t} id="c6-1" ben="r" vao
      ca={[c(undefined, 40), c(mw('c6-1', 'Theo'), 84), c(mw('c6-1', 'Hãy'), 38)]}
      the={<>
        <Xep t={t} b="r" muc={[m(mw('c6-1', 'Thứ'), 'Thứ nhất: tiêm vắc xin viêm gan B', 'ongTiem', {sang: true}), m(mw('c6-1', 'giúp'), 'Giảm nguy cơ viêm gan B mạn và ung thư gan', 'khienBaoVe'), m(mw('c6-1', 'Hãy'), 'Hỏi bác sĩ: mình cần tiêm hay đã đủ mũi?', 'bacSi')]} />
        <Nguon t={t} tu={mw('c6-1', 'Theo')} text="Hội Ung thư Hoa Kỳ" />
      </>}
      ruyBang={<Chuong t={t} id="c6-1" so={6} />} />

    <Chuoi t={t} id="c6-2" ben="l"
      ca={[c(undefined, 58), c(mw('c6-2', 'dõi'), 83), c(mw('c6-2', 'giúp'), 23)]}
      the={<>
        <Cuon t={t} b="l" y={240} muc={[m(mw('c6-2', 'nhiễm'), 'Thứ hai: đã nhiễm viêm gan B hoặc C, hãy khám và theo dõi đều', 'virus'), m(mw('c6-2', 'theo'), 'Khoảng 6 tháng một lần (nhóm nguy cơ cao)', 'lich', {sang: true, phu: 'xơ gan do viêm gan virus: 3 tháng (Bộ Y tế)'}), m(mw('c6-2', 'giúp'), 'Điều trị giúp chậm tổn thương gan, giảm nguy cơ ung thư gan', 'khienBaoVe'), m(mw('c6-2', 'Thuốc'), 'Thuốc cụ thể do bác sĩ chỉ định', 'loThuoc')]} />
        <Nguon t={t} tu={mw('c6-2', 'Hội')} text="Hội Ung thư Hoa Kỳ; Bộ Y tế, QĐ 3129/QĐ-BYT" />
      </>} />

    <Chuoi t={t} id="c6-4"
      ca={[c(undefined, 86, {k: The(t, 'r', [m(S('c6-4') + 0.3, 'Thứ ba: hạn chế rượu bia', 'ly'), m(mw('c6-4', 'Càng'), 'Càng ít càng tốt', 'tick', {sang: true})])}), c(mw('c6-4', 'nếu'), 87, {k: The(t, 'l', [m(mw('c6-4', 'nếu'), 'Đã có bệnh gan: hỏi bác sĩ có nên bỏ hẳn không', 'bacSi', {sang: true})])})]} />

    <Chuoi t={t} id="c6-5"
      ca={[
        c(undefined, 35, {k: The(t, 'r', [m(mw('c6-5', 'giữ'), 'Giữ cân nặng hợp lý', 'canNang'), m(mw('c6-5', 'kiểm'), 'Kiểm soát đường huyết', 'duong'), m(mw('c6-5', 'vì'), 'Thừa cân, tiểu đường liên quan đến gan nhiễm mỡ và ung thư gan', 'dauHoi')])}),
        c(mw('c6-5', 'Thứ', 1), 89, {k: The(t, 'l', [m(mw('c6-5', 'không'), 'Không hút thuốc lá', 'thuocLa', {gach: true, sang: true})])}),
        c(mw('c6-5', 'sáu'), 90, {k: The(t, 'r', [m(mw('c6-5', 'tránh', 0, 0.9), 'Tránh thực phẩm bị mốc', 'hat', {gach: true, sang: true})])}),
      ]} />

    <Chuoi t={t} id="c6-6" ben="r"
      ca={[c(undefined, 53), c(mw('c6-6', 'sờ'), 55)]}
      the={<Cuon t={t} b="r" y={260} muc={[m(mw('c6-6', 'vàng'), 'Vàng da, vàng mắt', 'thieuMau'), m(mw('c6-6', 'đau'), 'Đau tức bụng trên bên phải kéo dài', 'bung'), m(mw('c6-6', 'sờ'), 'Sờ thấy khối ở bụng', 'khoi'), m(mw('c6-6', 'sụt'), 'Sụt cân không rõ lý do', 'canNang'), m(mw('c6-6', 'nôn', 0, 1.1), 'Nôn kéo dài', 'canhBao', {sang: true})]} />} />

    <Chuoi t={t} id="c6-7" ben="l" keo
      ca={[c(undefined, 91), c(mw('c6-7', 'phân'), 93)]}
      the={<>
        <Xep t={t} b="l" y={170} co={42} muc={[m(S('c6-7') + 0.2, 'Đã xơ gan: gọi cấp cứu 115 ngay nếu', 'xeCapCuu', {do: true}), m(mw('c6-7', 'nôn'), 'Nôn ra máu', 'canhBao', {do: true}), m(mw('c6-7', 'phân'), 'Đi ngoài phân đen sẫm', 'canhBao', {do: true}), m(mw('c6-7', 'lú'), 'Đột ngột lú lẫn, nói ngọng', 'canhBao', {do: true}), m(mw('c6-7', 'đừng'), 'Đừng tự lái xe đến bệnh viện', 'xeCapCuu', {sang: true})]} />
        <Nguon t={t} tu={S('c6-7') + 1} text="NHS" />
      </>} />

    {/* ---------- chương 7 ---------- */}
    <Chuoi t={t} id="c7-2" ben="l" vao
      ca={[c(undefined, 29), c(mw('c7-2', 'Nếu'), 46), c(mw('c7-2', 'hãy'), 63)]}
      the={<Cuon t={t} b="l" y={240} muc={[m(mw('c7-2', 'viêm'), 'Viêm gan B', 'virus'), m(mw('c7-2', 'viêm', 1), 'Viêm gan C', 'virus'), m(mw('c7-2', 'xơ'), 'Xơ gan', 'gan'), m(mw('c7-2', 'nhiễm'), 'Gan nhiễm mỡ', 'gan'), m(mw('c7-2', 'uống'), 'Uống nhiều rượu bia', 'ly'), m(mw('c7-2', 'hãy'), 'Hỏi bác sĩ về theo dõi định kỳ', 'bacSi', {sang: true, phu: 'siêu âm và xét nghiệm máu'})]} />}
      ruyBang={<Chuong t={t} id="c7-2" so={7} />} />

    <Chuoi t={t} id="c7-3" ben="l"
      ca={[c(undefined, 80), c(mw('c7-3', 'Hãy'), 95)]}
      the={<Xep t={t} b="l" muc={[m(mw('c7-3', 'không'), 'Người bệnh không cô đơn', 'banTay', {sang: true}), m(mw('c7-3', 'gia'), 'Gia đình cũng cần được hỗ trợ', 'nguoi'), m(mw('c7-3', 'Hãy'), 'Hỏi bác sĩ về mọi lựa chọn, kể cả chăm sóc giảm nhẹ', 'bacSi')]} />} />

    <Chuoi t={t} id="c7-4" ben="l"
      ca={[c(undefined, 25), c(mw('c7-4', 'Một'), 81)]}
      the={<Cuon t={t} b="l" y={240} muc={[m(mw('c7-4', 'chia'), 'Chia sẻ video này cho người thân', 'chiaSe'), m(mw('c7-4', 'viêm'), 'Người có viêm gan B, gan nhiễm mỡ', 'virus'), m(mw('c7-4', 'xơ'), 'Nhà có người bị xơ gan', 'nguoi'), m(mw('c7-4', 'Một'), 'Một buổi siêu âm đúng lúc có thể giúp biết sớm hơn', 'sieuAm', {sang: true})]} />} />

    <Chuoi t={t} id="c7-5"
      ca={[c(undefined, 97, {dim: 0.25})]}
      the={<Hien t={t} tu={S('c7-5') - 0.2} dy={0} style={{position: 'absolute', inset: 0}}><ManKetRuou t={t} tu={S('c7-5') - 0.2} /></Hien>} />
  </>
);
