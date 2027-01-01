/* V068, khung hình của chương 5 (Vì sao mỡ máu tăng, và lối sống), chương 6 (Thuốc statin) và chương 7 (Lời kết).
   Toạ độ at là phân số ảnh gốc, x/y/w là pixel khung 1920x1080 (phụ đề nằm ở đáy, từ y ≈ 940). */
import {Nguon} from '../../src/common/khuon-lai';
import {SoLon} from '../../src/common/khuon-lai-them';
import {C, S, W} from './moc';
import {Cs, cut, IMG, xepKhung, type Khung} from './chung';

/** Mốc bắt đầu màn kết (câu "Follow ..."); phụ đề tắt từ mốc này (xem video.tsx) */
export const tKet = () => W('c7-3', 'follow') - 0.3;

const DO = '#ff6b5e';

export const K57: Khung[] = xepKhung([
  /* ---------- chương 5 ---------- */
  // c5-1: nhiều lý do cùng lúc
  {
    tu: C('c5-1'),
    src: IMG.buaCom,
    z: [1.1, 1.4],
    ve: (t) => <Nguon t={t} tu={W('c5-1', 'theo')} text="NHS (Anh); MedlinePlus" />,
  },
  {
    tu: cut('c5-1', 'chất'),
    src: IMG.chien,
    z: [1.1, 1.4],
    ve: (t) => <Cs t={t} m={[[W('c5-1', 'chất'), 'giot', 'Chất béo bão hoà']]} />,
  },
  {
    tu: cut('c5-1', 'ít'),
    src: IMG.can,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c5-1', 'ít'), 'nguoiLeoDoc', 'Ít vận động'],
          [W('c5-1', 'thừa'), 'canNang', 'Thừa cân'],
        ]}
      />
    ),
  },
  {
    tu: cut('c5-1', 'hút'),
    src: IMG.lyBia,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c5-1', 'hút'), 'thuocLa', 'Hút thuốc'],
          [W('c5-1', 'rượu'), 'ly', 'Rượu bia'],
        ]}
      />
    ),
  },
  {tu: cut('c5-1', 'và yếu'), src: IMG.adn, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-1', 'và yếu'), 'nha', 'Yếu tố gia đình cũng có vai trò', {sang: true}]]} />},

  // c5-2: di truyền, bệnh nền, thuốc
  {tu: C('c5-2'), src: IMG.caRau, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-2', 'có'), 'diTruyen', 'Di truyền: cholesterol có thể cao dù ăn lành mạnh', {sang: true, co: 38}]]} />},
  {tu: cut('c5-2', 'một'), src: IMG.mayDuong, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-2', 'tiểu'), 'daDuong', 'Tiểu đường kiểm soát kém']]} />},
  {
    tu: cut('c5-2', 'bệnh tuyến'),
    src: IMG.thanGan,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c5-2', 'bệnh tuyến'), 'canhBao', 'Bệnh tuyến giáp', {co: 36}],
          [W('c5-2', 'bệnh gan'), 'gan', 'Bệnh gan', {co: 36}],
          [W('c5-2', 'bệnh thận'), 'than', 'Bệnh thận', {co: 36}],
          [W('c5-2', 'một số', 1), 'thuoc', 'Một số loại thuốc', {co: 36}],
        ]}
      />
    ),
  },

  // c5-3: thay đổi giúp triglyceride
  {
    tu: C('c5-3'),
    src: IMG.can,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [S('c5-3') + 0.2, 'giot', 'Với triglyceride, hay giúp ích', {sang: true, co: 38}],
          [W('c5-3', 'kiểm'), 'canNang', 'Kiểm soát cân nặng'],
          [W('c5-3', 'vận'), 'nguoiLeoDoc', 'Vận động đều'],
        ]}
      />
    ),
  },
  {
    tu: cut('c5-3', 'không'),
    src: IMG.nuocNgot,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c5-3', 'không'), 'thuocLa', 'Không hút thuốc'],
          [W('c5-3', 'hạn'), 'ly', 'Hạn chế đường, đồ tinh chế, rượu bia', {co: 38}],
        ]}
      />
    ),
  },
  {tu: cut('c5-3', 'và thay'), src: IMG.olive, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-3', 'và thay'), 'giot', 'Thay chất béo bão hoà bằng chất béo lành mạnh', {co: 38}]]} />},

  // c5-4: giảm / tăng trong ăn uống
  {tu: C('c5-4'), src: IMG.moHeo, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-4', 'hãy'), 'bot', 'Giảm chất béo bão hoà', {mau: DO, sang: true}]]} />},
  {
    tu: cut('c5-4', 'bơ'),
    src: IMG.chien,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [cut('c5-4', 'bơ'), 'bot', 'Mỡ động vật, bơ, phô mai, kem', {mau: DO, co: 38}],
          [W('c5-4', 'bánh'), 'bot', 'Bánh ngọt, đồ chiên rán', {mau: DO, co: 38}],
          [W('c5-4', 'dầu'), 'bot', 'Dầu cọ, dầu dừa', {mau: DO, co: 38}],
        ]}
      />
    ),
  },
  {tu: cut('c5-4', 'ăn', 1), src: IMG.caThu, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-4', 'ăn', 1), 'ca', 'Tăng: cá béo, cá thu, cá hồi', {sang: true, co: 38}]]} />},
  {
    tu: cut('c5-4', 'rau'),
    src: IMG.caRau,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c5-4', 'rau'), 'rau', 'Rau, trái cây', {co: 38}],
          [W('c5-4', 'các'), 'hat', 'Các loại hạt', {co: 38}],
          [W('c5-4', 'gạo'), 'hat', 'Gạo lứt, ngũ cốc nguyên hạt', {co: 38}],
        ]}
      />
    ),
  },

  // c5-5: vận động
  {
    tu: C('c5-5'),
    src: IMG.giay,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <SoLon t={t} tu={W('c5-5', 'ít')} so="150 phút" moTa="mỗi tuần, ở mức vừa phải" phu="chia ra nhiều ngày" x={60} y={200} w={880} co={104} />
        <Nguon t={t} tu={S('c5-5') + 1} text="NHS (Anh)" />
      </>
    ),
  },
  {
    tu: cut('c5-5', 'đi'),
    src: IMG.diBo,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c5-5', 'đi'), 'nguoiLeoDoc', 'Đi bộ nhanh'],
          [W('c5-5', 'bơi'), 'giot', 'Bơi'],
        ]}
      />
    ),
  },
  {tu: cut('c5-5', 'đạp'), src: IMG.xeDap, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-5', 'đạp'), 'xeMay', 'Đạp xe']]} />},
  {tu: cut('c5-5', 'hãy'), src: IMG.duongSinh, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-5', 'hãy'), 'tick', 'Chọn môn bạn thích, duy trì lâu dài', {sang: true, co: 38}]]} />},

  // c5-6: bỏ thuốc, hạn chế rượu bia, giữ cân, kiên nhẫn
  {tu: C('c5-6'), src: IMG.thuocBe, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-6', 'bỏ'), 'thuocLa', 'Bỏ thuốc lá', {gach: true, sang: true}]]} />},
  {tu: cut('c5-6', 'hạn'), src: IMG.lyBia, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c5-6', 'hạn'), 'ly', 'Hạn chế rượu bia']]} />},
  {
    tu: cut('c5-6', 'giữ'),
    src: IMG.can,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c5-6', 'giữ'), 'canNang', 'Giữ cân nặng hợp lý', {sang: true}],
          [W('c5-6', 'thay'), 'dongHoCat', 'Cần thời gian: kiểm tra lại theo lịch bác sĩ hẹn', {co: 38}],
        ]}
      />
    ),
  },
  {tu: cut('c5-6', 'nên'), src: IMG.theHen, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[cut('c5-6', 'nên'), 'dongHoCat', 'Cần thời gian: kiểm tra lại theo lịch bác sĩ hẹn', {co: 38}]]} />},

  /* ---------- chương 6 ---------- */
  // c6-1: bác sĩ kê thuốc, statin, không nêu tên thuốc
  {tu: C('c6-1'), src: IMG.ghiChep, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-1', 'nếu'), 'bacSi', 'Lối sống chưa đủ: bác sĩ có thể kê thuốc', {co: 38}]]} />},
  {tu: cut('c6-1', 'nhóm'), src: IMG.vienThuoc, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-1', 'nhóm'), 'thuoc', 'Statin: nhóm thuốc phổ biến nhất', {sang: true, co: 42}]]} />},
  {tu: cut('c6-1', 'video'), src: IMG.loThuoc, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-1', 'video'), 'hoSo', 'Không nêu tên thuốc: bác sĩ chọn thuốc và liều', {co: 38}]]} />},

  // c6-2: statin làm gì
  {tu: C('c6-2'), src: IMG.gan, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-2', 'statin'), 'gan', 'Gan làm ra ít cholesterol hơn']]} />},
  {tu: cut('c6-2', 'giúp'), src: IMG.machCat, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-2', 'giúp'), 'tim', 'Ít tích tụ ở thành mạch', {sang: true}]]} />},
  {
    tu: cut('c6-2', 'theo'),
    src: IMG.vienThuoc,
    z: [1.5, 1.2],
    a: [0.4, 0.3],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c6-2', 'theo'), 'thuoc', 'Thường một viên mỗi ngày, dùng lâu dài']]} />
        <Nguon t={t} tu={W('c6-2', 'theo')} text="NHS (Anh)" />
      </>
    ),
  },

  // c6-3: ai được cân nhắc dùng thuốc
  {tu: C('c6-3'), src: IMG.mayDuong, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-3', 'tiểu'), 'daDuong', 'Tiểu đường']]} />},
  {
    tu: cut('c6-3', 'bệnh thận'),
    src: IMG.thanGan,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c6-3', 'bệnh thận'), 'than', 'Bệnh thận mạn'],
          [W('c6-3', 'mỡ'), 'diTruyen', 'Mỡ máu cao di truyền'],
        ]}
      />
    ),
  },
  {tu: cut('c6-3', 'và'), src: IMG.tim, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-3', 'đã'), 'tim', 'Đã từng bệnh tim mạch']]} />},
  {tu: cut('c6-3', 'quyết'), src: IMG.manhGhep, z: [1.1, 1.35], ve: (t) => <Cs t={t} m={[[W('c6-3', 'quyết'), 'canhBao', 'Quyết định theo nguy cơ tổng thể, không chỉ một con số', {sang: true, co: 38}]]} />},

  // c6-4: tác dụng phụ
  {
    tu: C('c6-4'),
    src: IMG.dauDau,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c6-4', 'đau'), 'canhBao', 'Đau đầu', {co: 36}],
          [W('c6-4', 'chóng'), 'canhBao', 'Chóng mặt', {co: 36}],
          [W('c6-4', 'buồn'), 'bung', 'Buồn nôn', {co: 36}],
        ]}
      />
    ),
  },
  {
    tu: cut('c6-4', 'mệt'),
    src: IMG.dauGiuong,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c6-4', 'mệt'), 'nguoi', 'Mệt', {co: 34}],
          [W('c6-4', 'đầy'), 'bung', 'Đầy hơi', {co: 34}],
          [W('c6-4', 'táo'), 'bung', 'Táo bón hoặc tiêu chảy', {co: 34}],
          [W('c6-4', 'đau', 1), 'xuong', 'Đau cơ', {co: 34}],
          [W('c6-4', 'khó'), 'dongHoCat', 'Khó ngủ', {co: 34}],
        ]}
      />
    ),
  },
  {tu: cut('c6-4', 'nếu'), src: IMG.tayBs, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-4', 'nếu'), 'bacSi', 'Thấy phiền: báo bác sĩ, có thể đổi thuốc hoặc liều', {co: 38}]]} />},
  {tu: cut('c6-4', 'đau', 2), src: IMG.xoaBop, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-4', 'đau', 2), 'canhBao', 'Đau cơ nhiều bất thường: báo sớm', {sang: true, co: 38}]]} />},

  // c6-5: bưởi, mang thai
  {tu: C('c6-5'), src: IMG.buoi, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-5', 'bưởi'), 'canhBao', 'Bưởi, nước ép bưởi: hỏi bác sĩ hoặc dược sĩ', {co: 38}]]} />},
  {tu: cut('c6-5', 'nên'), src: IMG.duocSi, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[cut('c6-5', 'nên'), 'canhBao', 'Bưởi, nước ép bưởi: hỏi bác sĩ hoặc dược sĩ', {co: 38}]]} />},
  {tu: cut('c6-5', 'phụ', 1), src: IMG.bau, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-5', 'phụ', 1), 'canhBao', 'Mang thai hoặc dự định mang thai: không dùng, báo bác sĩ', {mau: DO, sang: true, co: 38}]]} />},

  // c6-6: đừng tự ngưng thuốc
  {
    tu: C('c6-6'),
    src: IMG.hopThuoc,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c6-6', 'đừng'), 'thuoc', 'Không tự ngưng thuốc', {mau: DO, gach: true, co: 42}],
          [W('c6-6', 'đừng', 1), 'thuoc', 'Không tự tăng giảm liều', {mau: DO, gach: true, co: 42}],
        ]}
      />
    ),
  },
  {tu: cut('c6-6', 'kể'), src: IMG.gianCo, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-6', 'kể'), 'tick', 'Dù thấy khoẻ hoặc xét nghiệm đã đẹp']]} />},
  {
    tu: cut('c6-6', 'theo'),
    src: IMG.duocSi,
    z: [1.1, 1.4],
    ve: (t) => (
      <>
        <Cs t={t} m={[[W('c6-6', 'theo'), 'bacSi', 'Hỏi bác sĩ hoặc dược sĩ trước khi dừng', {sang: true}]]} />
        <Nguon t={t} tu={W('c6-6', 'theo')} text="NHS (Anh)" />
      </>
    ),
  },

  // c6-7: thuốc khác, sản phẩm quảng cáo, giữ lối sống (khung cuối kéo sang đầu chương 7)
  {tu: C('c6-7'), src: IMG.loThuoc, z: [1.4, 1.1], a: [0.4, 0.45], ve: (t) => <Cs t={t} m={[[W('c6-7', 'ngoài'), 'thuoc', 'Có thể phối hợp thuốc khác, tuỳ từng người', {co: 38}]]} />},
  {tu: cut('c6-7', 'đừng'), src: IMG.tpcn, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c6-7', 'đừng'), 'canhBao', 'Không thay thuốc đã kê bằng sản phẩm quảng cáo', {sang: true, co: 38}]]} />},
  {
    tu: cut('c6-7', 'khi'),
    src: IMG.duongSinh,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c6-7', 'khi'), 'tick', 'Vẫn giữ lối sống lành mạnh', {co: 38}],
        ]}
      />
    ),
  },

  /* ---------- chương 7 ---------- */
  {tu: C('c7-1'), src: IMG.machCat, z: [1.1, 1.3]},
  {tu: cut('c7-1', 'nhưng'), src: IMG.xoVua, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[cut('c7-1', 'nhưng'), 'canhBao', 'Không triệu chứng, nhưng tăng nguy cơ xơ vữa', {co: 38}]]} />},
  {
    tu: cut('c7-1', 'ldl'),
    src: IMG.lipo,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c7-1', 'ldl'), 'giot', 'LDL cao: cần hạ'],
          [W('c7-1', 'hdl'), 'giot', 'HDL cao: có lợi'],
        ]}
      />
    ),
  },
  {tu: cut('c7-1', 'triglyceride'), src: IMG.tinhThe, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c7-1', 'triglyceride'), 'giot', 'Triglyceride cao: nên kiểm soát', {sang: true}]]} />},

  // c7-2: điều cần nhớ
  {
    tu: C('c7-2'),
    src: IMG.ongMau,
    z: [1.1, 1.4],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [S('c7-2') + 0.2, 'sach', 'Điều cần nhớ', {sang: true, co: 36}],
          [W('c7-2', 'cách'), 'ongNghiem', 'Xét nghiệm máu: cách duy nhất để biết', {co: 38}],
        ]}
      />
    ),
  },
  {tu: cut('c7-2', 'ăn'), src: IMG.caRau, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c7-2', 'ăn'), 'nguoiLeoDoc', 'Ăn uống, vận động, bỏ thuốc lá', {co: 38}]]} />},
  {tu: cut('c7-2', 'khi'), src: IMG.hopThuoc, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c7-2', 'khi'), 'thuoc', 'Thuốc: dùng đúng, đều, không tự ngưng', {co: 38}]]} />},

  // c7-3: hẹn khám, chia sẻ; màn kết phủ từ tKet()
  {tu: C('c7-3'), src: IMG.ghe, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c7-3', 'nếu'), 'lich', 'Chưa xét nghiệm hoặc đã hơn 5 năm: hẹn một buổi khám', {sang: true, co: 40}]]} />},
  {tu: cut('c7-3', 'đây'), src: IMG.theHen, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[cut('c7-3', 'đây'), 'lich', 'Chưa xét nghiệm hoặc đã hơn 5 năm: hẹn một buổi khám', {sang: true, co: 40}]]} />},
  {tu: cut('c7-3', 'hãy'), src: IMG.dienThoai, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c7-3', 'hãy'), 'chiaSe', 'Chia sẻ video này cho người thân đã lâu chưa kiểm tra', {co: 40}]]} />},
  {tu: cut('c7-3', 'thông'), src: IMG.tayBs, z: [1.1, 1.3]},
]);
