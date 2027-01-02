/* V045 "Bệnh phổi tắc nghẽn mạn tính", toàn bộ cảnh. Ảnh có hậu tố -trai/-phai = chủ thể nằm bên đó, thẻ chữ đặt bên đối diện; ảnh không hậu tố là ảnh giữa khung.
   Số liệu và khuyến cáo giữ đúng nguồn trong ../NGUON.md. */
import {Hien, HangNguoi, Nguon, TheSo} from '../../src/common/khuon-lai';
import {ManKetRuou, MoDauManh} from '../../src/common/khuon-lai-dong';
import {FONT} from '../../src/common/overlays';
import {Chuong} from './chung';
import {DoThi, TheTiSo} from './do-thi';
import {S, W} from './moc';
import {Chuoi, Cuon, Xep, mw, type Ben, type Ca, type MucThe} from './nhip';

/** Tên tệp trong public/benh-phoi-tac-nghen-man-tinh/anh */
const TEN = `01-leo-cau-thang 02-cay-phe-quan 03-tui-khi-khoe 04-khi-phe-thung 05-viem-phe-quan-man 06-phoi-bi-cang 07-khoi-thuoc-duong-tho 08-khoi-bep-bui 09-do-chuc-nang-ho-hap 10-nghe-phoi 11-thuoc-hit 12-mong-tay-xanh 13-di-bo-phuc-hoi 14-niem-mac-ton-thuong 15-phoi-trong-long-nguc 16-ban-tay-nang-do 17-xe-cap-cuu-dem 18-cau-thang-nha-trai 19-ho-buoi-sang-phai 20-ca-nha-an 21-tuoi-gia-ghe-trai 22-bac-si-mo-hinh-phoi-phai 23-tin-vui-cong-vien-trai 24-so-tay-noi-dung-phai 25-hit-tho-ban-cong-trai 26-ong-ba-nghe-giang 27-bong-bay-phai 28-mo-cua-so-trai 29-sach-giai-phau-phai 30-leo-doc-trai 31-khan-giay-dom-phai 32-nghi-tho-trai 33-phong-kham-cho-phai 34-gat-tan 35-hut-thuoc-ban-cong-trai 36-khoi-thuoc-ca-phe-phai 37-bo-thuoc-trai 38-khoi-thu-dong-phai 39-o-nhiem-pho 40-bep-than-to-ong-trai 41-xuong-bui-phai 42-cong-truong-trai 43-hoa-chat-phai 44-adn-phong-lab 45-tre-hen-trai 46-nguoi-40-phai 47-dia-cau-trai 48-vn-pho 49-so-lieu-cu-phai 50-khao-sat-trai 51-dong-nguoi 52-cham-rai-trai 53-nghi-ghe-sofa-phai 54-thay-dong-giay-trai 55-leo-cau-thang-chung-cu-phai 56-ho-dem-trai 57-kho-khe-phai 58-met-moi-trai 59-cam-lanh-phai 60-dat-lich-trai 61-to-lich-phai 62-bac-si-hoi 63-do-ho-hap-phong-trai 64-thoi-ong-phai 65-may-do-phe-dung 66-thuoc-gian-phe-trai 67-xem-ket-qua-phai 68-xquang-trai 69-may-ct-phai 70-nghe-nghiep-trai 71-hoi-benh-phai 72-bo-thuoc-gia-dinh 73-tu-van-bo-thuoc-trai 74-ong-hit-huong-dan-phai 75-hit-thuoc-nha-trai 76-tap-tho-phai 77-xe-dap-tap-trai 78-vac-xin-phai 79-lich-tiem-trai 80-may-loc-khi-phai 81-khau-trang-trai 82-bua-an-rau-phai 83-oxy-nha 84-khong-lua-trai 85-phong-mo-phai 86-sot-nhiet-ke-trai 87-dot-bung-phat-phai 88-mua-lanh 89-goi-bac-si-trai 90-ke-hoach-phai 91-tui-thuoc-trai 92-cap-cuu-xe-phai 93-dien-thoai-115-trai 94-khong-xe-may-phai 95-cang-cuu-thuong-trai 96-ong-di-bo-cau-phai 97-chia-se-dt-trai 98-ket-ban`.split(' ');
const A = (n: number) => `${TEN.find((x) => x.startsWith(`${String(n).padStart(2, '0')}-`))}.png`;
const benCua = (f: string): Ben => (/-trai\.png$/.test(f) ? 'r' : /-phai\.png$/.test(f) ? 'l' : null);
/** Một ca: giây bắt đầu (bỏ trống ở ca đầu), ảnh (số hoặc tên tệp), phần thêm */
const c = (tu: number | undefined, f: number | string, them: Partial<Ca> = {}): Ca => {
  const anh = typeof f === 'number' ? A(f) : f;
  return {tu, anh, ben: benCua(anh), ...them};
};
const m = (tu: number, text: string, icon?: string, them: Partial<MucThe> = {}): MucThe => ({tu, text, icon, ...them});
/** Thẻ riêng của một ca (dùng khi các ca trong cảnh có chủ thể ở hai bên khác nhau) */
const The = (t: number, b: 'l' | 'r', muc: MucThe[], y = 260) => <Xep t={t} b={b} y={y} co={42} muc={muc} />;

/** Câu chốt giữa khung: nằm phía trên, có nền tối để không đụng phụ đề và dễ đọc trên ảnh sáng */
const Chu = (t: number, tu: number, text: string, top = 170) => (
  <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: FONT, color: '#fff', fontWeight: 800, fontSize: 48, textShadow: '0 3px 12px #000'}}>
    <span style={{display: 'inline-block', padding: '14px 34px', borderRadius: 22, background: 'rgba(26,5,10,0.78)'}}>{text}</span>
  </Hien>
);
const Nhan = (text: string, at: [number, number], box: [number, number], tu: number) => ({text, at: {x: at[0], y: at[1]}, box: {x: box[0], y: box[1]}, t: tu});

export const Canh = ({t}: {t: number}) => (
  <>
    {/* ---------- mở đầu ---------- */}
    <Chuoi t={t} id="c0-1"
      ca={[c(undefined, 18, {dau: true, k: <MoDauManh t={t} text="Leo một tầng cầu thang đã phải dừng lại thở?" />}), c(mw('c0-1', 'Sáng'), 19), c(mw('c0-1', 'Cả'), 20)]}
      ruyBang={<Chuong t={t} id="c0-1" so={0} />} />

    <Chuoi t={t} id="c0-2"
      ca={[
        c(undefined, 21, {k: The(t, 'r', [m(mw('c0-2', 'đôi'), 'Đôi khi đó không chỉ là tuổi tác', 'dauHoi', {sang: true})])}),
        c(mw('c0-2', 'Đó', 1), 15, {callouts: [Nhan('Phổi tổn thương từ từ, qua nhiều năm', [0.4, 0.45], [0.75, 0.7], W('c0-2', 'phổi'))]}),
      ]} />

    <Chuoi t={t} id="c0-3"
      ca={[
        c(undefined, 23, {k: The(t, 'r', [m(mw('c0-3', 'cách'), 'Có cách phát hiện bệnh này', 'kinhHienVi'), m(mw('c0-3', 'những'), 'Và có việc làm được để sống tốt hơn', 'tick', {sang: true})])}),
        c(mw('c0-3', 'Tên'), 22, {k: The(t, 'l', [m(mw('c0-3', 'bệnh', 1), 'Bệnh phổi tắc nghẽn mạn tính', 'phoi', {sang: true, co: 54, phu: 'gọi tắt là COPD'})])}),
      ]} />

    <Chuoi t={t} id="c0-4" ben="l" keo
      ca={[c(undefined, 24), c(mw('c0-4', 'vì'), 29), c(mw('c0-4', 'chẩn'), 33), c(mw('c0-4', 'khi'), 92)]}
      the={<Cuon t={t} b="l" y={230} muc={[m(mw('c0-4', 'COPD'), 'COPD là gì, chuyện gì trong phổi', 'phoi'), m(mw('c0-4', 'vì'), 'Vì sao có bệnh', 'dauHoi'), m(mw('c0-4', 'những'), 'Dấu hiệu nên để ý', 'hoDai'), m(mw('c0-4', 'chẩn'), 'Chẩn đoán', 'doHoHap'), m(mw('c0-4', 'điều'), 'Điều trị và phòng ngừa', 'ongHit'), m(mw('c0-4', 'khi', 0, 0.7), 'Khi nào cấp cứu', 'xeCapCuu', {sang: true})]} />} />

    {/* ---------- chương 1 ---------- */}
    <Chuoi t={t} id="c1-1" vao
      ca={[c(undefined, 25), c(mw('c1-1', 'rồi'), 2, {callouts: [Nhan('Khí quản', [0.615, 0.17], [0.2, 0.28], W('c1-1', 'quản')), Nhan('Cây phế quản', [0.56, 0.3], [0.2, 0.52], W('c1-1', 'cây')), Nhan('Túi khí li ti', [0.8, 0.55], [0.85, 0.74], W('c1-1', 'túi'))]})]}
      ruyBang={<Chuong t={t} id="c1-1" so={1} />} />

    <Chuoi t={t} id="c1-2"
      ca={[
        c(undefined, 3, {callouts: [Nhan('Túi khí (phế nang)', [0.6, 0.45], [0.18, 0.24], S('c1-2') + 0.6)]}),
        c(mw('c1-2', 'Hít'), 27, {k: The(t, 'l', [m(mw('c1-2', 'Hít'), 'Hít vào: túi khí căng ra', 'hitTho'), m(mw('c1-2', 'thở'), 'Thở ra: xẹp lại, đẩy khí ra ngoài', 'khoKhe')])}),
        c(mw('c1-2', 'Cả'), 28, {k: The(t, 'r', [m(mw('c1-2', 'Cả'), 'Khí đi vào và đi ra thông thoáng', 'tick', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c1-3"
      ca={[
        c(undefined, 22, {k: <>{The(t, 'l', [m(mw('c1-3', 'COPD'), 'COPD: tổn thương đường thở hoặc các phần khác của phổi', 'phoi', {sang: true})])}<Nguon t={t} tu={S('c1-3') + 1} text="Viện Tim, Phổi và Máu Hoa Kỳ (NHLBI)" /></>}),
        c(mw('c1-3', 'Hai'), 29, {k: The(t, 'l', [m(mw('c1-3', 'khí'), 'Khí phế thũng', 'phoi', {phu: 'túi khí bị tổn thương'}), m(mw('c1-3', 'viêm'), 'Viêm phế quản mạn tính', 'hoDai', {phu: 'đường thở viêm, nhiều đờm'}), m(mw('c1-3', 'nhiều', 0, 0.5), 'Nhiều người có cả hai', 'tick', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c1-4"
      ca={[
        c(undefined, 4, {callouts: [Nhan('Thành túi khí bị tổn thương', [0.5, 0.33], [0.84, 0.22], W('c1-4', 'thành')), Nhan('Các túi gộp thành khoang lớn', [0.5, 0.62], [0.82, 0.66], W('c1-4', 'thành') + 1)]}),
        c(mw('c1-4', 'nên'), 27, {k: The(t, 'l', [m(mw('c1-4', 'nên'), 'Mất đàn hồi: phổi khó đẩy hết không khí ra', 'khoKhe', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c1-5"
      ca={[
        c(undefined, 5, {callouts: [Nhan('Niêm mạc viêm, sưng', [0.53, 0.3], [0.2, 0.34], W('c1-5', 'niêm'))]}),
        c(mw('c1-5', 'Đường', 1), 31, {k: The(t, 'l', [m(mw('c1-5', 'đờm'), 'Sinh nhiều đờm đặc', 'hoDai'), m(mw('c1-5', 'và', 1, 0.3), 'Lòng ống bị hẹp lại', 'hoDai', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c1-6"
      ca={[
        c(undefined, 6, {callouts: [Nhan('Không khí đi ra khó hơn', [0.52, 0.4], [0.2, 0.4], W('c1-6', 'Kết'))]}),
        c(mw('c1-6', 'Người'), 30, {k: The(t, 'r', [m(mw('c1-6', 'thở'), 'Thở dốc', 'khoKhe'), m(mw('c1-6', 'phổi'), 'Phổi phải làm việc vất vả hơn', 'phoi', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c1-7" ben="r" keo
      ca={[c(undefined, 32), c(mw('c1-7', 'Theo', 2), 60), c(mw('c1-7', 'nhưng'), 58)]}
      the={<>
        <Xep t={t} b="r" muc={[m(mw('c1-7', 'nặng'), 'Nặng dần theo thời gian', 'lich', {phu: 'CDC'}), m(mw('c1-7', 'chưa'), 'Chưa có cách chữa khỏi hẳn', 'bacSi', {phu: 'Cơ quan Y tế Anh (NHS)'}), m(mw('c1-7', 'nhưng'), 'Nhưng điều trị giúp dễ chịu hơn', 'tick', {sang: true})]} />
        <Nguon t={t} tu={S('c1-7') + 1} text="CDC; NHS" />
      </>} />

    {/* ---------- chương 2 ---------- */}
    <Chuoi t={t} id="c2-1" vao
      ca={[
        c(undefined, 34, {k: Chu(t, S('c2-1') + 0.5, 'Nguyên nhân thường gặp nhất: hút thuốc lá')}),
        c(mw('c2-1', 'Theo'), 35, {k: <>{The(t, 'r', [m(mw('c2-1', 'ba'), '3 trong 4 người mắc COPD đang hút hoặc từng hút thuốc', 'thuocLa', {sang: true})])}<HangNguoi t={t} tu={W('c2-1', 'ba')} n={4} cx={1480} y={520} co={110} khoang={36} trangThai={(i) => (i < 3 ? 'khoi' : 'thuong')} /><Nguon t={t} tu={W('c2-1', 'ba')} text="NHLBI (NIH)" /></>}),
      ]}
      ruyBang={<Chuong t={t} id="c2-1" so={2} />} />

    <Chuoi t={t} id="c2-2"
      ca={[
        c(undefined, 7, {callouts: [Nhan('Lông chuyển', [0.4, 0.5], [0.18, 0.72], S('c2-2') + 0.8), Nhan('Hạt khói', [0.66, 0.33], [0.82, 0.18], S('c2-2') + 0.4)]}),
        c(mw('c2-2', 'từng'), 14, {callouts: [Nhan('Đường thở và túi khí tổn thương dần', [0.35, 0.3], [0.76, 0.7], W('c2-2', 'từng') + 0.1)]}),
        c(mw('c2-2', 'Nói'), 36, {k: The(t, 'l', [m(mw('c2-2', 'Nói'), 'Nói điều này không phải để trách ai', 'banTay', {sang: true})])}),
        c(mw('c2-2', 'Nhiều', 1), 37, {k: The(t, 'r', [m(mw('c2-2', 'Nhiều', 1), 'Nhiều người chỉ thấy triệu chứng khi đã bỏ thuốc từ lâu', 'lich')])}),
      ]} />

    <Chuoi t={t} id="c2-3"
      ca={[
        c(undefined, 15, {dim: 0.5, k: <><HangNguoi t={t} tu={S('c2-3')} n={4} y={260} co={190} khoang={90} trangThai={(i, tt) => (i === 3 && tt >= W('c2-3', 'phần') ? 'sang' : 'thuong')} />{Chu(t, mw('c2-3', 'Khoảng'), 'Khoảng một phần tư người bệnh chưa từng hút thuốc', 560)}<Nguon t={t} tu={S('c2-3') + 1} text="NHLBI (NIH)" /></>}),
        c(mw('c2-3', 'Trên'), 47, {k: <>{The(t, 'r', [m(mw('c2-3', 'thuốc', 1), 'Toàn cầu: thuốc lá liên quan khoảng một nửa số ca', 'thuocLa', {sang: true})])}<Nguon t={t} tu={W('c2-3', 'Trên')} text="NHLBI (NIH)" /></>}),
      ]} />

    <Chuoi t={t} id="c2-4"
      ca={[
        c(undefined, 38, {k: The(t, 'l', [m(mw('c2-4', 'hít'), 'Hít khói thuốc của người khác', 'thuocLa'), m(mw('c2-4', 'ô'), 'Ô nhiễm không khí', 'khoi')])}),
        c(mw('c2-4', 'bếp'), 40, {k: The(t, 'r', [m(mw('c2-4', 'bếp'), 'Khói bếp củi, bếp than trong nhà thiếu thông gió', 'lua')])}),
        c(mw('c2-4', 'bụi'), 41, {k: The(t, 'l', [m(mw('c2-4', 'bụi'), 'Bụi, hoá chất ở nơi làm việc', 'canhBao')])}),
      ]} />

    <Chuoi t={t} id="c2-5"
      ca={[
        c(undefined, 44, {k: The(t, 'l', [m(mw('c2-5', 'di'), 'Di truyền (hiếm)', 'diTruyen', {phu: 'thiếu một loại protein bảo vệ phổi'})])}),
        c(mw('c2-5', 'Hen'), 45, {k: The(t, 'r', [m(mw('c2-5', 'Hen'), 'Hen suyễn từ nhỏ làm tăng nguy cơ', 'hatPhan')])}),
        c(mw('c2-5', 'Phần'), 46, {k: The(t, 'l', [m(mw('c2-5', 'Phần'), 'Phần lớn có triệu chứng từ tuổi 40 trở lên', 'lich', {sang: true})])}),
      ]} />

    {/* c2-6 NGHIÊM: không SFX vui */}
    <Chuoi t={t} id="c2-6"
      ca={[
        c(undefined, 51, {dim: 0.3, k: Chu(t, S('c2-6') + 0.4, 'COPD: nguyên nhân tử vong đứng thứ ba trên thế giới', 240)}),
        c(mw('c2-6', 'với'), 6, {dim: 0.45, k: <><TheSo t={t} tu={W('c2-6', 'với')} top={300} so="3,4" donVi="triệu ca" moTa="tử vong do COPD trên thế giới năm 2023" /><Nguon t={t} tu={W('c2-6', 'với')} text="Tổ chức Y tế Thế giới (WHO)" /></>}),
      ]} />

    <Chuoi t={t} id="c2-7"
      ca={[
        c(undefined, 48, {k: Chu(t, S('c2-7') + 0.4, 'Việt Nam: nghiên cứu dịch tễ học năm 2009', 200)}),
        c(mw('c2-7', 'cho'), 49, {dim: 0.25, k: <><TheSo t={t} tu={W('c2-7', 'cho')} top={250} so="4,2%" moTa="người trên 40 tuổi mắc COPD" phu="Việt Nam, nghiên cứu dịch tễ học năm 2009" /><Nguon t={t} tu={W('c2-7', 'cho')} text="Bộ Y tế, QĐ 2131/QĐ-BYT (2026)" /></>}),
        c(mw('c2-7', 'Con'), 53, {k: The(t, 'l', [m(mw('c2-7', 'Con'), 'Số liệu đã cũ', 'canhBao'), m(mw('c2-7', 'rằng'), 'Chỉ để hình dung COPD không hề hiếm', 'tick', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c2-8" keo
      ca={[
        c(undefined, 50, {k: The(t, 'r', [m(mw('c2-8', 'COPD'), 'COPD bị bỏ sót ở mức cao trên khắp thế giới', 'dauHoi', {sang: true})])}),
        c(mw('c2-8', 'nghĩa'), 26, {k: Chu(t, mw('c2-8', 'nghĩa'), 'Nhiều người mắc bệnh mà chưa biết')}),
        c(mw('c2-8', 'Vì'), 62, {k: Chu(t, mw('c2-8', 'Vì'), 'Cần nhận ra dấu hiệu sớm')}),
      ]} />

    {/* ---------- chương 3 ---------- */}
    <Chuoi t={t} id="c3-1" ben="l" vao
      ca={[c(undefined, 53), c(mw('c3-1', 'từ'), 55)]}
      the={<>
        <Xep t={t} b="l" muc={[m(S('c3-1') + 0.4, 'COPD thường đến chậm', 'lich', {sang: true}), m(mw('c3-1', 'triệu'), 'Triệu chứng xuất hiện từ từ, nặng dần', 'toDanhSach'), m(mw('c3-1', 'nên'), 'Dễ tưởng do tuổi già hoặc thiếu rèn luyện', 'dauHoi')]} />
        <Nguon t={t} tu={mw('c3-1', 'Theo')} text="Cơ quan Y tế Anh (NHS)" />
      </>}
      ruyBang={<Chuong t={t} id="c3-1" so={3} />} />

    <Chuoi t={t} id="c3-2"
      ca={[
        c(undefined, 54, {k: The(t, 'r', [m(S('c3-2') + 0.3, 'Dấu hiệu 1: khó thở khi gắng sức', 'nguoiLeoDoc', {sang: true})])}),
        c(mw('c3-2', 'như'), 1, {ben: 'l', k: The(t, 'l', [m(mw('c3-2', 'như'), 'Đi bộ lên dốc, leo cầu thang', 'nguoiLeoDoc')])}),
      ]} />

    <Chuoi t={t} id="c3-3"
      ca={[
        c(undefined, 56, {k: The(t, 'r', [m(mw('c3-3', 'Dấu'), 'Dấu hiệu 2: ho dai dẳng, có đờm', 'hoDai', {sang: true})])}),
        c(mw('c3-3', 'Theo'), 19, {k: <>{The(t, 'l', [m(mw('c3-3', 'thường', 0, 0.8), 'Thường là triệu chứng đầu tiên', 'hoDai')])}<Nguon t={t} tu={W('c3-3', 'Theo')} text="Viện Tim, Phổi và Máu Hoa Kỳ (NHLBI)" /></>}),
      ]} />

    <Chuoi t={t} id="c3-4"
      ca={[
        c(undefined, 57, {k: The(t, 'l', [m(mw('c3-4', 'thở'), 'Dấu hiệu 3: khò khè, tức ngực, mệt', 'khoKhe', {sang: true}), m(mw('c3-4', 'hay', 0, 0.9), 'Dấu hiệu 4: hay nhiễm trùng ở ngực', 'nhiemTrung', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c3-5" ben="r"
      ca={[c(undefined, 58), c(mw('c3-5', 'hoặc'), 60)]}
      the={<>
        <Xep t={t} b="r" muc={[m(mw('c3-5', 'ho'), 'Đi khám nếu ho từ 3 tuần trở lên', 'lich', {sang: true}), m(mw('c3-5', 'khó'), 'Khó thở khi làm việc nhẹ mà trước đây không mệt', 'nguoiLeoDoc'), m(mw('c3-5', 'hay', 0, 0.8), 'Hay bị nhiễm trùng phổi', 'nhiemTrung')]} />
        <Nguon t={t} tu={S('c3-5') + 1} text="Cơ quan Y tế Anh (NHS)" />
      </>} />

    <Chuoi t={t} id="c3-6" keo
      ca={[c(undefined, 62, {callouts: [Nhan('Chỉ bác sĩ mới chẩn đoán được', [0.5, 0.4], [0.5, 0.74], W('c3-6', 'Chỉ'))]})]} />

    {/* ---------- chương 4 ---------- */}
    <Chuoi t={t} id="c4-1" vao
      ca={[
        c(undefined, 63, {k: The(t, 'r', [m(mw('c4-1', 'Xét'), 'Xét nghiệm chính: đo chức năng hô hấp', 'doHoHap', {sang: true})])}),
        c(mw('c4-1', 'Bạn'), 64, {k: The(t, 'l', [m(mw('c4-1', 'Bạn'), 'Hít thật sâu rồi thổi mạnh vào ống', 'hitTho')])}),
        c(mw('c4-1', 'Máy', 1), 65, {callouts: [Nhan('Đo lượng khí thổi ra và tốc độ', [0.47, 0.25], [0.28, 0.8], W('c4-1', 'bao'))]}),
      ]}
      ruyBang={<Chuong t={t} id="c4-1" so={4} />} />

    <Chuoi t={t} id="c4-2" denId="c4-3"
      ca={[
        c(undefined, 67, {k: <>{The(t, 'l', [m(mw('c4-2', 'xét'), 'Có thể phát hiện bệnh trước cả khi triệu chứng được nhận ra', 'kinhHienVi', {sang: true})])}<Nguon t={t} tu={S('c4-2') + 0.6} text="Viện Tim, Phổi và Máu Hoa Kỳ (NHLBI)" /></>}),
        c(mw('c4-2', 'Có', 1), 2, {dim: 0.55}),
        c(mw('c4-3', 'Bộ'), 3, {dim: 0.55}),
        c(mw('c4-3', 'thấp'), 14, {dim: 0.55}),
      ]}
      the={<>
        <DoThi t={t} />
        <TheTiSo t={t} />
        <Nguon t={t} tu={W('c4-3', 'Bộ')} text="Bộ Y tế, QĐ 2131/QĐ-BYT (2026)" />
      </>} />

    <Chuoi t={t} id="c4-4"
      ca={[
        c(undefined, 68, {k: The(t, 'r', [m(mw('c4-4', 'X-quang'), 'X-quang, chụp cắt lớp: không chẩn đoán được COPD', 'xQuang', {sang: true})])}),
        c(mw('c4-4', 'nhưng'), 69, {k: The(t, 'l', [m(mw('c4-4', 'nhưng'), 'Nhưng giúp tìm bệnh khác gây khó thở', 'latCat')])}),
        c(mw('c4-4', 'Bác'), 71, {k: The(t, 'l', [m(mw('c4-4', 'hỏi'), 'Bác sĩ hỏi: bạn có hút thuốc không', 'bangHoi')])}),
        c(mw('c4-4', 'làm'), 70, {k: The(t, 'r', [m(mw('c4-4', 'làm'), 'Nghề nghiệp', 'bangHoi'), m(mw('c4-4', 'trong'), 'Trong nhà có ai bị bệnh phổi', 'nha')])}),
      ]} />

    <Chuoi t={t} id="c4-5" ben="l" keo
      ca={[c(undefined, 61), c(mw('c4-5', 'hay'), 64)]}
      the={<Cuon t={t} b="l" y={230} muc={[m(mw('c4-5', 'từ'), 'Bạn từ 40 tuổi trở lên', 'lich'), m(mw('c4-5', 'đã'), 'Từng hút thuốc hoặc hít khói bụi nhiều năm', 'thuocLa'), m(mw('c4-5', 'hay'), 'Hay ho hoặc khó thở', 'hoDai'), m(mw('c4-5', 'hãy'), 'Hỏi bác sĩ về đo chức năng hô hấp', 'bacSi', {sang: true})]} />} />

    {/* ---------- chương 5 ---------- */}
    <Chuoi t={t} id="c5-1" ben="r" vao
      ca={[c(undefined, 75), c(mw('c5-1', 'Nhưng'), 77)]}
      the={<Xep t={t} b="r" muc={[m(mw('c5-1', 'chưa'), 'COPD chưa có cách chữa khỏi hẳn', 'bacSi'), m(mw('c5-1', 'điều'), 'Điều trị đúng và đổi vài thói quen', 'tick'), m(mw('c5-1', 'thở'), 'Giúp thở dễ hơn, sinh hoạt tốt hơn', 'hitTho', {sang: true})]} />}
      ruyBang={<Chuong t={t} id="c5-1" so={5} />} />

    <Chuoi t={t} id="c5-2" ben="r"
      ca={[c(undefined, 37), c(mw('c5-2', 'Cơ'), 73), c(mw('c5-2', 'Bác'), 72)]}
      the={<>
        <Xep t={t} b="r" muc={[m(mw('c5-2', 'bỏ'), 'Còn hút thuốc: việc quan trọng nhất là bỏ thuốc', 'thuocLa', {gach: true, sang: true}), m(mw('c5-2', 'điều'), 'Đây là điều chính để cải thiện COPD', 'tick'), m(mw('c5-2', 'Bác'), 'Bác sĩ có thể hỗ trợ, bạn không cần làm một mình', 'bacSi')]} />
        <Nguon t={t} tu={mw('c5-2', 'Cơ')} text="Cơ quan Y tế Anh (NHS)" />
      </>} />

    <Chuoi t={t} id="c5-3"
      ca={[
        c(undefined, 66, {k: The(t, 'r', [m(mw('c5-3', 'mở'), 'Thuốc hít giúp mở rộng đường thở', 'ongHit', {sang: true}), m(mw('c5-3', 'và'), 'Có loại giúp giảm viêm', 'phoi')])}),
        c(mw('c5-3', 'Dùng'), 67, {k: The(t, 'l', [m(mw('c5-3', 'Dùng'), 'Loại nào, bao nhiêu lần: bác sĩ quyết định', 'bacSi')])}),
        c(mw('c5-3', 'Hãy'), 74, {k: The(t, 'l', [m(mw('c5-3', 'nhờ'), 'Nhờ bác sĩ hoặc dược sĩ chỉ cách dùng ống hít', 'ongHit', {sang: true})])}),
      ]} />

    <Chuoi t={t} id="c5-4"
      ca={[
        c(undefined, 76, {k: The(t, 'l', [m(S('c5-4') + 0.3, 'Phục hồi chức năng phổi: có người hướng dẫn', 'nguoi', {sang: true}), m(mw('c5-4', 'gồm'), 'Tập luyện', 'taDa'), m(mw('c5-4', 'học'), 'Học về bệnh', 'sach'), m(mw('c5-4', 'các', 0, 0.45), 'Kỹ thuật thở', 'hitTho')], 220)}),
        c(mw('c5-4', 'Theo'), 77, {k: <>{The(t, 'r', [m(mw('c5-4', 'kéo'), 'Tập ngoại trú: 6 đến 8 tuần', 'lich', {sang: true}), m(mw('c5-4', 'mỗi'), 'Khoảng 3 buổi mỗi tuần', 'lich'), m(mw('c5-4', 'mỗi', 1), 'Mỗi buổi khoảng 20 đến 30 phút', 'taDa')])}<Nguon t={t} tu={W('c5-4', 'Theo')} text="Bộ Y tế, QĐ 2131/QĐ-BYT (2026)" /></>}),
      ]} />

    <Chuoi t={t} id="c5-5" ben="l"
      ca={[c(undefined, 78), c(mw('c5-5', 'Theo'), 61), c(mw('c5-5', 'cúm'), 59), c(mw('c5-5', 'Phế'), 46), c(mw('c5-5', 'Nếu'), 74), c(mw('c5-5', 'Vi'), 53), c(mw('c5-5', 'Đã'), 33)]}
      the={<>
        <Cuon t={t} b="l" y={230} muc={[m(mw('c5-5', 'Tiêm'), 'Tiêm vắc-xin: nhiễm trùng hô hấp dễ làm bệnh bùng lên', 'ongTiem', {sang: true}), m(mw('c5-5', 'cúm'), 'Cúm: tiêm mỗi năm', 'ongTiem'), m(mw('c5-5', 'Phế'), 'Phế cầu: mắc COPD từ 19 tuổi', 'ongTiem', {phu: 'chưa tiêm bao giờ: 1 mũi loại 20 hoặc 21 chủng', phuTu: mw('c5-5', 'chưa')}), m(mw('c5-5', 'dùng'), 'Loại 15 chủng: thêm 1 mũi 23 chủng sau ít nhất 1 năm', 'ongTiem'), m(mw('c5-5', 'Vi'), 'RSV: mắc COPD từ 50 tuổi, 1 mũi duy nhất', 'ongTiem'), m(mw('c5-5', 'Đã'), 'Đã từng tiêm: lịch có thể khác, hỏi bác sĩ', 'bacSi', {sang: true, phu: 'hỏi thêm về vắc-xin COVID'})]} />
        <Nguon t={t} tu={W('c5-5', 'CDC')} text="CDC Hoa Kỳ (2024–2026)" />
      </>} />

    <Chuoi t={t} id="c5-6"
      ca={[
        c(undefined, 81, {k: The(t, 'r', [m(mw('c5-6', 'tránh'), 'Tránh khói thuốc, khói bếp và bụi', 'khoi', {sang: true})])}),
        c(mw('c5-6', 'Những'), 80, {k: The(t, 'l', [m(mw('c5-6', 'Những'), 'Ngày ô nhiễm: ở trong nhà, có thể dùng máy lọc không khí', 'nha')])}),
        c(mw('c5-6', 'Vận'), 96, {k: The(t, 'l', [m(mw('c5-6', 'Vận'), 'Vận động giúp cơ hô hấp khoẻ hơn', 'nguoiLeoDoc', {sang: true})])}),
        c(mw('c5-6', 'ăn'), 82, {k: The(t, 'l', [m(mw('c5-6', 'ăn'), 'Rau quả, ngũ cốc nguyên hạt, cá có thể giúp bảo vệ phổi', 'rau')])}),
      ]} />

    <Chuoi t={t} id="c5-7" keo
      ca={[
        c(undefined, 83, {k: The(t, 'l', [m(S('c5-7') + 0.3, 'Một số người cần thở oxy', 'binhOxy', {sang: true})])}),
        c(mw('c5-7', 'Oxy', 1), 84, {k: The(t, 'r', [m(mw('c5-7', 'Oxy', 1), 'Oxy dễ gây cháy', 'lua', {do: true}), m(mw('c5-7', 'không'), 'Không hút thuốc, không để lửa gần chỗ dùng oxy', 'thuocLa', {gach: true, do: true})])}),
        c(mw('c5-7', 'Phẫu'), 85, {k: The(t, 'l', [m(mw('c5-7', 'Phẫu'), 'Phẫu thuật: chỉ cân nhắc cho số ít người, khi thuốc men chưa đủ', 'bacSi')])}),
      ]} />

    {/* ---------- chương 6 ---------- */}
    <Chuoi t={t} id="c6-1" ben="l" vao
      ca={[c(undefined, 87), c(mw('c6-1', 'Dấu'), 57), c(mw('c6-1', 'ho'), 31)]}
      the={<Cuon t={t} b="l" y={200} muc={[m(mw('c6-1', 'đợt'), 'Đợt bùng phát: triệu chứng đột ngột nặng hơn', 'canhBao', {sang: true}), m(mw('c6-1', 'thở'), 'Thở khó hơn', 'khoKhe'), m(mw('c6-1', 'tức', 1), 'Tức ngực', 'phoi'), m(mw('c6-1', 'sốt'), 'Sốt', 'nhiemTrung'), m(mw('c6-1', 'ho'), 'Ho, khạc đờm nhiều hơn', 'hoDai'), m(mw('c6-1', 'đờm', 1), 'Đờm chuyển vàng hoặc xanh', 'canhBao')]} />}
      ruyBang={<Chuong t={t} id="c6-1" so={6} />} />

    <Chuoi t={t} id="c6-2"
      ca={[
        c(undefined, 59, {k: The(t, 'l', [m(mw('c6-2', 'nhiễm'), 'Hay do nhiễm trùng phổi', 'nhiemTrung', {sang: true}), m(mw('c6-2', 'cảm'), 'Cảm lạnh, cúm', 'hoDai'), m(mw('c6-2', 'hít'), 'Khói hoặc mùi nồng', 'khoi')])}),
        c(mw('c6-2', 'không'), 88, {k: Chu(t, mw('c6-2', 'không'), 'Không khí lạnh hay ô nhiễm')}),
      ]} />

    <Chuoi t={t} id="c6-3" ben="r"
      ca={[c(undefined, 89), c(mw('c6-3', 'Hãy', 1), 75), c(mw('c6-3', 'Đừng'), 91)]}
      the={<Xep t={t} b="r" muc={[m(S('c6-3') + 0.4, 'Nặng lên: gọi bác sĩ ngay', 'dienThoai', {sang: true}), m(mw('c6-3', 'Hãy', 1), 'Hỏi trước bác sĩ kế hoạch xử trí đợt bùng phát', 'bangHoi'), m(mw('c6-3', 'Đừng'), 'Đừng tự ý dùng thuốc ngoài chỉ định', 'ongHit', {gach: true})]} />} />

    {/* c6-4 NGHIÊM: cấp cứu, cả danh sách cùng hiện */}
    <Chuoi t={t} id="c6-4" ben="r"
      ca={[c(undefined, 93), c(mw('c6-4', 'môi'), 12), c(mw('c6-4', 'đột'), 95)]}
      the={<Xep t={t} b="r" y={140} gap={14} co={36} muc={[m(S('c6-4') + 0.2, 'Gọi 115 ngay nếu', 'xeCapCuu', {do: true}), m(mw('c6-4', 'khó'), 'Khó thở nhiều hoặc không nói nổi', undefined, {do: true}), m(mw('c6-4', 'môi'), 'Môi, móng tay xanh hoặc xám', undefined, {do: true}), m(mw('c6-4', 'đột'), 'Đột nhiên lú lẫn', undefined, {do: true}), m(mw('c6-4', 'tức'), 'Tức ngực, đau lan ra tay, lưng, cổ, hàm', undefined, {do: true}), m(mw('c6-4', 'tim'), 'Tim đập rất nhanh', undefined, {do: true})]} />} />

    <Chuoi t={t} id="c6-5" ben="l" keo
      ca={[c(undefined, 94), c(mw('c6-5', 'Hãy'), 92)]}
      the={<>
        <Xep t={t} b="l" muc={[m(S('c6-5') + 0.3, 'Đừng tự chạy xe máy hay lái xe nhà đưa đi', 'xeMay', {gach: true, do: true}), m(mw('c6-5', 'khuyên'), 'Không tự lái xe đến khoa cấp cứu', 'canhBao', {phu: 'Cơ quan Y tế Anh (NHS)'}), m(mw('c6-5', 'Hãy'), 'Gọi xe cấp cứu 115, hoặc nhờ người khác đưa đi', 'xeCapCuu', {sang: true})]} />
      </>} />

    {/* ---------- chương 7 ---------- */}
    <Chuoi t={t} id="c7-1" ben="r" vao
      ca={[c(undefined, 18), c(mw('c7-1', 'Thở'), 21)]}
      the={<Xep t={t} b="r" muc={[m(mw('c7-1', 'Thở'), 'Thở dốc và ho kéo dài: đừng bỏ qua chỉ vì nghĩ do tuổi', 'canhBao', {sang: true})]} />}
      ruyBang={<Chuong t={t} id="c7-1" so={7} />} />

    <Chuoi t={t} id="c7-2" ben="r"
      ca={[c(undefined, 56), c(mw('c7-2', 'hãy'), 63)]}
      the={<Xep t={t} b="r" muc={[m(mw('c7-2', 'ho'), 'Hay ho kéo dài, khó thở khi làm việc nhẹ', 'hoDai'), m(mw('c7-2', 'nhất'), 'Nhất là từng hút thuốc, hít khói bụi nhiều năm', 'thuocLa'), m(mw('c7-2', 'hãy'), 'Đến khám, hỏi về đo chức năng hô hấp', 'doHoHap', {sang: true})]} />} />

    <Chuoi t={t} id="c7-3" ben="r"
      ca={[c(undefined, 91), c(mw('c7-3', 'tiêm'), 81)]}
      the={<Cuon t={t} b="r" y={230} muc={[m(mw('c7-3', 'thuốc'), 'Dùng thuốc đúng hướng dẫn', 'ongHit'), m(mw('c7-3', 'tránh'), 'Tránh khói bụi', 'khoi', {gach: true}), m(mw('c7-3', 'tiêm'), 'Tiêm vắc-xin', 'ongTiem'), m(mw('c7-3', 'vận'), 'Vận động trong khả năng', 'nguoiLeoDoc'), m(mw('c7-3', 'nhớ'), 'Nhớ dấu hiệu cần gọi cấp cứu', 'xeCapCuu', {sang: true})]} />} />

    <Chuoi t={t} id="c7-4" ben="r"
      ca={[c(undefined, 73), c(mw('c7-4', 'Hãy'), 72)]}
      the={<Xep t={t} b="r" muc={[m(mw('c7-4', 'bỏ'), 'Đang hút: bỏ thuốc là việc quan trọng nhất', 'thuocLa', {gach: true, sang: true}), m(mw('c7-4', 'Hãy'), 'Nhờ bác sĩ giúp, bạn không phải làm một mình', 'bacSi')]} />} />

    <Chuoi t={t} id="c7-5" ben="r"
      ca={[c(undefined, 97)]}
      the={<Xep t={t} b="r" y={300} muc={[m(mw('c7-5', 'chia'), 'Chia sẻ cho người thân hay ho kéo dài hoặc thở dốc', 'chiaSe', {sang: true})]} />} />

    <Chuoi t={t} id="c7-6"
      ca={[c(undefined, 98, {dim: 0.25})]}
      the={<Hien t={t} tu={S('c7-6') - 0.2} dy={0} style={{position: 'absolute', inset: 0}}><ManKetRuou t={t} tu={S('c7-6') - 0.2} note="Ho kéo dài, thở dốc: hãy đi khám sớm" /></Hien>} />
  </>
);
