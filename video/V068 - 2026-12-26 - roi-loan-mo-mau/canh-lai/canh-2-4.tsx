/* V068, khung hình của chương 2 (LDL, HDL, triglyceride), chương 3 (Mỡ máu và xơ vữa động mạch) và chương 4 (Khi nào cần xét nghiệm).
   Cảnh NGHIÊM (số tử vong tim mạch, không SFX, máy chậm): từ khung tim/não ở c3-3 đến hết khung tim ở c3-4. */
import {MAU, Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {C, S, W} from './moc';
import {Cs, cut, IMG, xepKhung, type Khung} from './chung';
import {BieuDoCot, HangSo} from './thanh-phan';

const XANH = '#7fd8a0';
const DO = '#ff6b5e';
const X = 60; // cột chữ bên trái
const RONG = 840;

export const K24: Khung[] = xepKhung([
  /* ---------- chương 2 ---------- */
  // c2-1: con đường, xe chở, LDL bỏ lại, mảng bám
  {tu: C('c2-1'), src: IMG.duongXe, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-1', 'mạch'), 'duong', 'Mạch máu là con đường']]} />},
  {tu: cut('c2-1', 'còn'), src: IMG.xeTai, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-1', 'lipoprotein'), 'giot', 'Lipoprotein là xe chở cholesterol']]} />},
  {tu: cut('c2-1', 'ldl'), src: IMG.xeUn, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-1', 'ldl'), 'canhBao', 'LDL: bỏ cholesterol lại ở thành mạch', {sang: true}]]} />},
  {tu: cut('c2-1', 'tạo'), src: IMG.xoVua, z: [1.5, 1.15], ve: (t) => <Cs t={t} m={[[W('c2-1', 'vì'), 'giot', 'LDL là cholesterol “xấu”', {mau: DO, co: 42}]]} />},

  // c2-2: HDL
  {
    tu: C('c2-2'),
    src: IMG.xeThu,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c2-2', 'hdl'), 'giot', 'HDL: xe thu gom'],
          [W('c2-2', 'đưa'), 'giot', 'Chở bớt cholesterol thừa'],
        ]}
      />
    ),
  },
  {tu: cut('c2-2', 'trở'), src: IMG.gan, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-2', 'về'), 'gan', 'Về gan, thải đi', {sang: true}]]} />},
  {
    tu: cut('c2-2', 'theo'),
    src: IMG.tim,
    z: [1.05, 1.3],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c2-2', 'theo'), 'tim', 'HDL cao: nguy cơ bệnh tim và đột quỵ thấp hơn']]} />
        <Nguon t={t} tu={W('c2-2', 'theo')} text="CDC Hoa Kỳ" />
      </>
    ),
  },
  {tu: cut('c2-2', 'nhưng'), src: IMG.manhGhep, z: [1.1, 1.35], ve: (t) => <Cs t={t} m={[[W('c2-2', 'nhưng'), 'canhBao', 'Đừng chỉ nhìn riêng một chỉ số', {sang: true}]]} />},

  // c2-3: ngưỡng cholesterol, HDL (mg/dL), bảng nằm cột trái
  {
    tu: C('c2-3'),
    src: IMG.ongMau,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[S('c2-3') + 0.2, 'sach', 'Người trưởng thành: mg/dL (kèm mmol/L quy đổi)', {co: 36}]]} />
        <Nguon t={t} tu={S('c2-3') + 1} text="MedlinePlus (Thư viện Y khoa Quốc gia Hoa Kỳ)" />
      </>
    ),
  },
  {
    tu: cut('c2-3', 'cholesterol'),
    src: IMG.pipet,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <HangSo t={t} tu={W('c2-3', 'cholesterol')} x={X} y={170} w={RONG} nhan="Cholesterol toàn phần" so="dưới 200" phu="≈ dưới 5,2 mmol/L" mau={XANH} co={36} />
        <HangSo t={t} tu={W('c2-3', 'ldl')} x={X} y={320} w={RONG} nhan="LDL" so="dưới 100" phu="≈ dưới 2,6 mmol/L" mau={XANH} co={36} />
      </>
    ),
  },
  {
    tu: cut('c2-3', 'hdl'),
    src: IMG.lyTam,
    z: [1.1, 1.35],
    ve: (t) => (
      <>
        <HangSo t={t} tu={W('c2-3', 'hdl')} x={X} y={170} w={RONG} nhan="HDL" so="từ 60 là tốt nhất" phu="≈ từ 1,6 mmol/L" mau={XANH} co={34} />
        <HangSo t={t} tu={W('c2-3', 'dưới', 2)} x={X} y={320} w={RONG} nhan="HDL thấp" so="dưới 40 nam, 50 nữ" phu="≈ 1,0 và 1,3 mmol/L" mau={DO} co={34} />
        <Nguon t={t} tu={W('c2-3', 'hdl')} text="MedlinePlus (Thư viện Y khoa Quốc gia Hoa Kỳ)" />
      </>
    ),
  },

  // c2-4: triglyceride, ba ngưỡng, mỗi ngưỡng một ống máu
  {
    tu: C('c2-4'),
    src: IMG.tuongTrong,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[S('c2-4') + 0.2, 'giot', 'Triglyceride: mg/dL (kèm mmol/L)', {co: 38}]]} />
        <HangSo t={t} tu={W('c2-4', 'dưới')} x={X} y={300} w={RONG} nhan="Bình thường" so="dưới 150" phu="≈ dưới 1,7 mmol/L" mau={XANH} co={36} />
        <Nguon t={t} tu={S('c2-4') + 1} text="MedlinePlus (Thư viện Y khoa Quốc gia Hoa Kỳ)" />
      </>
    ),
  },
  {
    tu: cut('c2-4', 'từ'),
    src: IMG.tuongHoi,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[cut('c2-4', 'từ'), 'giot', 'Triglyceride: mg/dL (kèm mmol/L)', {co: 38}]]} />
        <HangSo t={t} tu={W('c2-4', 'từ')} x={X} y={300} w={RONG} nhan="Cận cao" so="150–199" phu="≈ 1,7–2,2 mmol/L" mau={MAU.ham} co={36} />
      </>
    ),
  },
  {
    tu: cut('c2-4', 'từ', 1),
    src: IMG.ongDuc,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[cut('c2-4', 'từ', 1), 'giot', 'Triglyceride: mg/dL (kèm mmol/L)', {co: 38}]]} />
        <HangSo t={t} tu={W('c2-4', 'từ', 1)} x={X} y={300} w={RONG} nhan="Cao" so="từ 200" phu="≈ từ 2,3 mmol/L · tăng nguy cơ tim mạch" mau={DO} co={36} />
        <Nguon t={t} tu={W('c2-4', 'từ', 1)} text="MedlinePlus (Thư viện Y khoa Quốc gia Hoa Kỳ)" />
      </>
    ),
  },

  // c2-5: mmol/L khác mg/dL
  {tu: C('c2-5'), src: IMG.toGiay, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-5', 'nhiều'), 'sach', 'mmol/L khác mg/dL: con số trông khác hẳn', {sang: true, co: 42}]]} />},
  {tu: cut('c2-5', 'nên'), src: IMG.kinhLup, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-5', 'đừng'), 'canhBao', 'Đừng so thẳng với các số vừa nêu']]} />},
  {tu: cut('c2-5', 'hãy'), src: IMG.tayBs, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-5', 'hãy'), 'bacSi', 'Xem cột khoảng tham chiếu trên phiếu, hỏi bác sĩ', {co: 38}]]} />},

  // c2-6: mục tiêu do bác sĩ đặt, các yếu tố nguy cơ
  {tu: C('c2-6'), src: IMG.theHen, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c2-6', 'mục'), 'bacSi', 'Mục tiêu từng người do bác sĩ đặt', {sang: true}]]} />},
  {
    tu: cut('c2-6', 'tuổi'),
    src: IMG.mayHa,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c2-6', 'tuổi'), 'tuoiGia', 'Tuổi'],
          [W('c2-6', 'huyết'), 'huyetAp', 'Huyết áp'],
          [W('c2-6', 'tiểu'), 'daDuong', 'Tiểu đường'],
        ]}
      />
    ),
  },
  {
    tu: cut('c2-6', 'hút'),
    src: IMG.thuocBe,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c2-6', 'hút'), 'thuocLa', 'Hút thuốc'],
          [W('c2-6', 'tiền'), 'tim', 'Tiền sử tim, đột quỵ'],
        ]}
      />
    ),
  },

  /* ---------- chương 3 ---------- */
  // c3-1: mạch khoẻ, xơ vữa, mạch hẹp dần
  {tu: C('c3-1'), src: IMG.machCat, z: [1.1, 1.4]},
  {
    tu: cut('c3-1', 'vì', 1),
    src: IMG.xoVua,
    z: [1.1, 1.4],
    callouts: [{text: 'Mảng bám', at: {x: 0.7, y: 0.38}, box: {x: 0.76, y: 0.64}, t: W('c3-1', 'một'), end: cut('c3-1', 'tích')}],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c3-1', 'vì', 1), 'tim', 'Mỡ máu liên quan đến xơ vữa động mạch', {sang: true}],
          [W('c3-1', 'xơ'), 'giot', 'Mảng bám: chất béo, cholesterol, canxi…', {co: 38}],
        ]}
      />
    ),
  },
  {tu: cut('c3-1', 'gồm'), src: IMG.tinhThe, z: [1.1, 1.4]},
  {
    tu: cut('c3-1', 'tích'),
    src: IMG.machHep,
    z: [1.1, 1.4],
    callouts: [{text: 'Lòng mạch hẹp dần', at: {x: 0.59, y: 0.4}, box: {x: 0.74, y: 0.66}, t: W('c3-1', 'làm')}],
  },

  // c3-2: tiếp nối video về mảng xơ vữa; ba yếu tố nguy cơ
  {tu: C('c3-2'), src: IMG.xoVua, z: [1.7, 1.95], a: [0.7, 0.38], ve: (t) => <Cs t={t} m={[[W('c3-2', 'nếu'), 'tick', 'Tiếp nối video về mảng xơ vữa trên kênh']]} />},
  {
    tu: cut('c3-2', 'theo'),
    src: IMG.ongDuc,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c3-2', 'cholesterol'), 'giot', 'Cholesterol máu cao', {sang: true}]]} />
        <Nguon t={t} tu={W('c3-2', 'theo')} text="Viện Tim, Phổi và Máu Quốc gia Hoa Kỳ (NHLBI)" />
      </>
    ),
  },
  {
    tu: cut('c3-2', 'thói'),
    src: IMG.buaCom,
    z: [1.1, 1.35],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c3-2', 'thói'), 'canhBao', 'Thói quen sống không lành mạnh', {co: 38}],
          [W('c3-2', 'gen'), 'diTruyen', 'Gen di truyền', {co: 38}],
        ]}
      />
    ),
  },

  // c3-3 NGHIÊM: tim rồi não, nhạc hạ, không SFX
  {tu: C('c3-3'), src: IMG.tim, z: [1.1, 1.25], ve: (t) => <Cs t={t} m={[[S('c3-3') + 0.3, 'canhBao', 'Mạch hẹp hoặc tắc: máu mang oxy giảm đi', {co: 38}]]} />},
  {
    tu: cut('c3-3', 'đau'),
    src: IMG.tim,
    z: [1.5, 1.65],
    a: [0.42, 0.45],
    callouts: [{text: 'Đau thắt ngực, nhồi máu cơ tim', at: {x: 0.42, y: 0.45}, box: {x: 0.76, y: 0.26}, t: W('c3-3', 'đau')}],
  },
  {
    tu: cut('c3-3', 'hoặc', 1),
    src: IMG.nao,
    z: [1.1, 1.25],
    callouts: [{text: 'Đột quỵ', at: {x: 0.59, y: 0.3}, box: {x: 0.78, y: 0.62}, t: W('c3-3', 'hoặc', 1) + 0.3}],
    ve: (t) => <Nguon t={t} tu={S('c3-4') + 1} text="Tổ chức Y tế Thế giới (WHO)" />,
  },

  // c3-4 NGHIÊM: số tử vong tim mạch, chữ hiện chậm
  {
    tu: cut('c3-4', 'hàng'),
    src: IMG.quaDat,
    z: [1.1, 1.25],
    ve: (t) => (
      <>
        <SoLon t={t} tu={W('c3-4', 'khoảng') - 0.1} so="19,8 triệu" moTa="người tử vong vì bệnh tim mạch" phu="năm 2022, nguyên nhân gây tử vong hàng đầu thế giới" x={X} y={230} w={900} co={108} />
        <Nguon t={t} tu={W('c3-4', 'khoảng') - 0.1} text="Tổ chức Y tế Thế giới (WHO)" />
      </>
    ),
  },
  {
    tu: cut('c3-4', 'và'),
    src: IMG.tim,
    z: [1.2, 1.35],
    a: [0.5, 0.3],
    ve: (t) => (
      <>
        <SoLon t={t} tu={W('c3-4', 'và')} so="85%" moTa="trong số đó do nhồi máu cơ tim và đột quỵ" phu="năm 2022" x={X} y={230} w={900} co={108} />
        <Nguon t={t} tu={W('c3-4', 'và')} text="Tổ chức Y tế Thế giới (WHO)" />
      </>
    ),
  },

  // c3-5: xơ vữa phát triển chậm, từ thời trẻ
  {tu: C('c3-5'), src: IMG.gioCat, z: [1.6, 1.9], a: [0.6, 0.35], ve: (t) => <Cs t={t} m={[[W('c3-5', 'qua'), 'dongHoCat', 'Qua nhiều năm', {phu: 'xơ vữa phát triển chậm'}]]} />},
  {tu: cut('c3-5', 'và'), src: IMG.treEm, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c3-5', 'từ'), 'nguoi', 'Từ thời trẻ', {phu: 'mảng bám bắt đầu hình thành'}]]} />},
  {tu: cut('c3-5', 'chính'), src: IMG.ongMau, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c3-5', 'trước'), 'canhBao', 'Triệu chứng muộn', {sang: true, phu: 'nên nhắc mỡ máu từ sớm'}]]} />},

  // c3-6: tin tốt
  {tu: C('c3-6'), src: IMG.xeDap, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c3-6', 'tin'), 'khienBaoVe', 'Lối sống lành mạnh: phòng hoặc làm chậm xơ vữa', {sang: true, co: 38}]]} />},
  {tu: cut('c3-6', 'và'), src: IMG.hopThuoc, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c3-6', 'và'), 'thuoc', 'Lối sống + thuốc: có thể giảm bớt mảng xơ vữa', {co: 38}]]} />},

  /* ---------- chương 4 ---------- */
  // c4-1: không triệu chứng, chỉ biết bằng xét nghiệm
  {tu: C('c4-1'), src: IMG.gianCo, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c4-1', 'mỡ'), 'canhBao', 'Thường không gây triệu chứng']]} />},
  {
    tu: cut('c4-1', 'theo'),
    src: IMG.lyTam,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c4-1', 'bạn'), 'ongNghiem', 'Chỉ biết bằng xét nghiệm máu', {sang: true, co: 44}]]} />
        <Nguon t={t} tu={W('c4-1', 'theo')} text="NHS (Anh)" />
      </>
    ),
  },
  {tu: cut('c4-1', 'vì'), src: IMG.gianCo, z: [1.7, 1.95], a: [0.4, 0.4], ve: (t) => <Cs t={t} m={[[W('c4-1', 'vì'), 'nguoi', 'Cảm giác khoẻ chưa đủ để loại trừ']]} />},

  // c4-2: bộ mỡ máu
  {tu: C('c4-2'), src: IMG.ongMau, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c4-2', 'xét'), 'ongNghiem', 'Bộ mỡ máu (lipid profile)', {sang: true, co: 42}]]} />},
  {
    tu: cut('c4-2', 'đo'),
    src: IMG.mayPt,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c4-2', 'cholesterol'), 'giot', 'Cholesterol toàn phần', {co: 36}],
          [W('c4-2', 'ldl'), 'giot', 'LDL', {co: 36}],
          [W('c4-2', 'hdl'), 'giot', 'HDL', {co: 36}],
          [W('c4-2', 'triglyceride'), 'giot', 'Triglyceride', {co: 36}],
        ]}
      />
    ),
  },
  {tu: cut('c4-2', 'tuỳ'), src: IMG.diaTrong, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c4-2', 'tuỳ'), 'dongHoCat', 'Có thể cần nhịn ăn 8–12 giờ: hỏi trước khi đi', {co: 38}]]} />},

  // c4-3: bao lâu một lần
  {tu: C('c4-3'), src: IMG.theHen, z: [1.1, 1.4]},
  {
    tu: cut('c4-3', 'theo'),
    src: IMG.soTay,
    z: [1.1, 1.4],
    ve: (t) => <Cs t={t} m={[[W('c4-3', 'theo'), 'lich', 'Mỗi 4–6 năm', {phu: 'Người trưởng thành khoẻ mạnh (CDC Hoa Kỳ)', co: 52, sang: true}]]} />,
  },
  {
    tu: cut('c4-3', 'medlineplus'),
    src: IMG.capDoi,
    z: [1.1, 1.4],
    ve: (t) => <Cs t={t} m={[[W('c4-3', 'medlineplus'), 'lich', 'Khoảng 5 năm một lần', {phu: '20–65 tuổi (MedlinePlus)', co: 48, sang: true}]]} />,
  },

  // c4-4: kiểm tra thường xuyên hơn
  {
    tu: C('c4-4'),
    src: IMG.mayDuong,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [S('c4-4') + 0.2, 'canhBao', 'Kiểm tra thường xuyên hơn nếu có', {sang: true, co: 38}],
          [W('c4-4', 'tiểu'), 'daDuong', 'Tiểu đường'],
          [W('c4-4', 'bệnh tim'), 'tim', 'Bệnh tim'],
        ]}
      />
    ),
  },
  {
    tu: cut('c4-4', 'huyết'),
    src: IMG.mayHa,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c4-4', 'huyết'), 'huyetAp', 'Huyết áp cao'],
          [W('c4-4', 'trong'), 'nha', 'Gia đình có người bệnh tim hoặc mỡ máu cao', {co: 38}],
        ]}
      />
    ),
  },
  {
    tu: cut('c4-4', 'nam'),
    src: IMG.ongTra,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c4-4', 'nam'), 'lich', 'Nam 45–65: 1–2 năm một lần', {sang: true}]]} />
        <Nguon t={t} tu={W('c4-4', 'theo')} text="MedlinePlus" />
      </>
    ),
  },
  {
    tu: cut('c4-4', 'nữ'),
    src: IMG.baVuon,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c4-4', 'nữ'), 'lich', 'Nữ 55–65: 1–2 năm một lần', {sang: true}]]} />
        <Nguon t={t} tu={W('c4-4', 'nữ')} text="MedlinePlus" />
      </>
    ),
  },

  // c4-5: trẻ em
  {
    tu: C('c4-5'),
    src: IMG.treEm,
    z: [1.1, 1.4],
    a: [0.5, 0.45],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c4-5', 'chín'), 'nguoi', '9–11 tuổi', {phu: 'Lần kiểm tra đầu tiên', co: 52, sang: true}]]} />
        <Nguon t={t} tu={S('c4-5') + 1} text="CDC Hoa Kỳ" />
      </>
    ),
  },
  {
    tu: cut('c4-5', 'mười bảy'),
    src: IMG.hocSinh,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c4-5', 'mười bảy'), 'nguoi', '17–21 tuổi', {phu: 'Kiểm tra lần nữa', co: 52, sang: true}]]} />
        <Nguon t={t} tu={W('c4-5', 'mười bảy')} text="CDC Hoa Kỳ" />
      </>
    ),
  },
  {tu: cut('c4-5', 'có'), src: IMG.adn, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c4-5', 'có'), 'diTruyen', 'Có thể sớm hơn nếu gia đình có mỡ máu cao di truyền', {sang: true, co: 38}]]} />},

  // c4-6: biểu đồ Việt Nam (cột trái), ảnh đổi theo ý
  {
    tu: C('c4-6'),
    src: IMG.pho,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[S('c4-6') + 0.3, 'tim', 'Ở Việt Nam: người 25–64 tuổi có cholesterol cao', {co: 36}]]} />
        <Nguon t={t} tu={S('c4-6') + 1} text="Điều tra yếu tố nguy cơ bệnh không lây, Bộ Y tế (STEPS Việt Nam)" />
      </>
    ),
  },
  {
    tu: cut('c4-6', 'ở', 1),
    src: IMG.quanNuong,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[cut('c4-6', 'ở', 1), 'tim', 'Ở Việt Nam: người 25–64 tuổi có cholesterol cao', {co: 36}]]} />
        <Nguon t={t} tu={cut('c4-6', 'ở', 1)} text="Điều tra yếu tố nguy cơ bệnh không lây, Bộ Y tế (STEPS Việt Nam)" />
      </>
    ),
  },
  {
    tu: cut('c4-6', 'tăng'),
    src: IMG.loThuoc,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[cut('c4-6', 'tăng'), 'tim', 'Ở Việt Nam: người 25–64 tuổi có cholesterol cao', {co: 36}]]} />
        <BieuDoCot
          t={t}
          x={X}
          y={385}
          w={RONG}
          h={280}
          max={16}
          cot={[
            {nhan: '2010', v: 4.5, hienThi: '4,5%', t: W('c4-6', 'bốn', 1)},
            {nhan: '2015', v: 10.3, hienThi: '10,3%', t: (W('c4-6', 'bốn', 1) + W('c4-6', 'mười lăm')) / 2},
            {nhan: '2020', v: 15.6, hienThi: '15,6%', t: W('c4-6', 'mười lăm'), sang: true},
          ]}
        />
        <Nguon t={t} tu={cut('c4-6', 'tăng')} text="Điều tra yếu tố nguy cơ bệnh không lây, Bộ Y tế (STEPS Việt Nam)" />
      </>
    ),
  },
  {
    tu: cut('c4-6', 'mười lăm', 0, -0.3),
    src: IMG.chien,
    z: [1.1, 1.35],
    ve: (t) => (
      <>
        <Cs t={t} m={[[cut('c4-6', 'mười lăm', 0, -0.3), 'tim', 'Ở Việt Nam: người 25–64 tuổi có cholesterol cao', {co: 36}]]} />
        <BieuDoCot
          t={t}
          x={X}
          y={385}
          w={RONG}
          h={280}
          max={16}
          cot={[
            {nhan: '2010', v: 4.5, hienThi: '4,5%', t: W('c4-6', 'bốn', 1)},
            {nhan: '2015', v: 10.3, hienThi: '10,3%', t: (W('c4-6', 'bốn', 1) + W('c4-6', 'mười lăm')) / 2},
            {nhan: '2020', v: 15.6, hienThi: '15,6%', t: W('c4-6', 'mười lăm'), sang: true},
          ]}
        />
        <Nguon t={t} tu={cut('c4-6', 'mười lăm', 0, -0.3)} text="Điều tra yếu tố nguy cơ bệnh không lây, Bộ Y tế (STEPS Việt Nam)" />
      </>
    ),
  },
]);
