// Quy tắc công cụ "Tôi nên tầm soát gì?" — bản code của bảng đã được bác sĩ duyệt ở
// docs/quy-tac-cong-cu-tam-soat.md. Chữ ở đây phải khớp nguyên văn với cột "Người dùng
// thấy" trong bảng; scripts/tam-soat-quy-tac.test.mjs đọc file docs để so từng dòng.
//
// Chạy trên trình duyệt (window.TamSoatQuyTac) và trong Node (module.exports) để test.
// Không có hàm nào gửi dữ liệu đi đâu.
(function (goc) {
  var BAI = {
    'dau-hieu': { url: '/kien-thuc/dau-hieu-canh-bao-ung-thu/', ten: '10 dấu hiệu cảnh báo ung thư' },
    'vac-xin': { url: '/kien-thuc/vac-xin-phong-ung-thu/', ten: 'Vắc-xin phòng ung thư' },
    vu: { url: '/kien-thuc/tam-soat-ung-thu-vu/', ten: 'Tầm soát ung thư vú' },
    'co-tu-cung': { url: '/kien-thuc/tam-soat-ung-thu-co-tu-cung/', ten: 'Tầm soát ung thư cổ tử cung' },
    'dai-truc-trang': { url: '/kien-thuc/tam-soat-ung-thu-dai-truc-trang/', ten: 'Tầm soát ung thư đại trực tràng' },
    gan: { url: '/kien-thuc/tam-soat-ung-thu-gan/', ten: 'Tầm soát ung thư gan' },
    'da-day': { url: '/kien-thuc/tam-soat-ung-thu-da-day/', ten: 'Tầm soát ung thư dạ dày' }
  };

  var CHU = {
    R0: 'Những dấu hiệu bạn chọn nên được bác sĩ khám sớm, không nên chờ tới lịch tầm soát. Chúng có thể do bệnh lành tính, nhưng dù nguyên nhân là gì thì bản thân triệu chứng cũng cần được xử trí. Nếu triệu chứng nặng hoặc xuất hiện đột ngột, hãy đến cơ sở cấp cứu gần nhất hoặc gọi 115.',
    T0: 'Ở tuổi của bạn, thường chưa cần tầm soát ung thư: cơ thể còn khỏe và các hướng dẫn tầm soát đều bắt đầu từ tuổi trưởng thành. Chỉ nên đi khám khi có dấu hiệu bất thường rõ. Nếu bạn đang có bệnh mạn tính (ví dụ viêm gan B) và được bác sĩ theo dõi, hãy tiếp tục tái khám đều đặn theo lịch. Việc đáng làm lúc này là tiêm phòng: vắc-xin HPV và viêm gan B giúp phòng một số bệnh ung thư về sau.',
    V1: 'Nên trao đổi với bác sĩ về tầm soát vú định kỳ. Theo Bộ Y tế, từ 40 đến 70 tuổi: mỗi năm một lần khám vú và chụp nhũ ảnh (X-quang vú); mô vú đặc thì siêu âm thêm.',
    V2: 'Chưa cần chụp nhũ ảnh định kỳ. Việc nên làm là biết vú mình bình thường thế nào để nhận ra ngay khi có thay đổi, và đi khám khi thấy bất thường.',
    V6: 'Chưa cần chụp nhũ ảnh định kỳ. Theo Bộ Y tế, từ 25 đến 39 tuổi nên tự khám vú hằng tháng và được bác sĩ khám vú 1–3 năm một lần. Thấy bất thường thì đi khám ngay.',
    V3: 'Bạn thuộc nhóm cần được đánh giá kỹ hơn, có thể phải tầm soát sớm hơn. Theo Bộ Y tế, người có người thân mắc ung thư vú, mang gen nguy cơ hoặc từng xạ trị ngực thì tầm soát từ 25 tuổi, mỗi năm một lần; tuổi bắt đầu chụp nhũ ảnh và MRI tùy yếu tố. Riêng người thân mắc ung thư buồng trứng: hướng dẫn Hoa Kỳ (USPSTF 2019) khuyên đánh giá nguy cơ gen BRCA1/2. Hãy mang thông tin tiền sử của bạn và gia đình tới gặp bác sĩ để có kế hoạch riêng, thay vì tự đặt lịch theo bài viết.',
    V5: 'Bạn thuộc nhóm cần được theo dõi kỹ hơn. Theo Bộ Y tế, người có người thân mắc ung thư vú, mang gen nguy cơ hoặc từng xạ trị ngực nên khám vú và chụp nhũ ảnh mỗi năm; bác sĩ có thể đề nghị chụp thêm MRI tuyến vú. Riêng người thân mắc ung thư buồng trứng: hướng dẫn Hoa Kỳ (USPSTF 2019) khuyên đánh giá nguy cơ gen BRCA1/2. Hãy mang thông tin tiền sử của bạn và gia đình tới gặp bác sĩ để có kế hoạch riêng, thay vì tự đặt lịch theo bài viết.',
    V4: 'Trên 70 tuổi, Bộ Y tế khuyên ngừng tầm soát vú khi tuổi thọ kỳ vọng dưới 10 năm, hoặc sức khỏe không cho phép điều trị ung thư vú; bác sĩ sẽ cùng bạn quyết định. Nếu thấy thay đổi lạ ở vú thì nên đi khám ngay, không chờ tới lịch.',
    C1: 'Nếu đã quan hệ tình dục, nên trao đổi với bác sĩ về tầm soát ung thư cổ tử cung. Theo Bộ Y tế: Pap hoặc VIA 3 năm một lần từ 21 tuổi, hoặc xét nghiệm HPV 5 năm một lần từ 25 tuổi.',
    C2: 'Người suy giảm miễn dịch nên tầm soát dày hơn. Với người nhiễm HIV, Bộ Y tế khuyến cáo từ 21 tuổi (ưu tiên 25–49 tuổi), xét nghiệm HPV 3–5 năm một lần. Hãy trao đổi với bác sĩ về lịch riêng.',
    C3: 'Người lớn chưa tiêm vắc-xin HPV vẫn có thể tiêm ở nhiều độ tuổi, dù lợi ích thấp hơn tiêm sớm. Bạn có thể hỏi bác sĩ xem với tuổi và hoàn cảnh của mình thì có nên tiêm không.',
    C4: 'Sau 65 tuổi, theo Bộ Y tế, có thể ngừng tầm soát cổ tử cung nếu 2 lần liên tiếp đúng lịch trước đó đều âm tính; nếu chưa đủ, hãy hỏi bác sĩ. Nếu có ra máu bất thường hay triệu chứng lạ thì nên đi khám ngay, không chờ tới lịch.',
    D1: 'Nên trao đổi với bác sĩ về tầm soát ung thư đại trực tràng. Các hướng dẫn quốc tế khuyến cáo bắt đầu từ 45 tuổi với người nguy cơ trung bình.',
    D2: 'Bạn thuộc nhóm cần bắt đầu sớm hơn mốc 45 tuổi. Hãy trao đổi kỹ với bác sĩ về thời điểm và phương pháp.',
    D4: 'Bạn thuộc nhóm nguy cơ cao hơn, thường cần được theo dõi kỹ hơn người bình thường. Hãy trao đổi kỹ với bác sĩ về phương pháp và khoảng cách giữa các lần tầm soát.',
    D3: 'Sau 75 tuổi, bạn vẫn nên tầm soát đại trực tràng khoảng 2–3 năm một lần; bác sĩ sẽ giúp chọn cách phù hợp. Nếu đi cầu ra máu, đổi thói quen đi cầu hay sụt cân không rõ lý do thì nên đi khám ngay.',
    G1: 'Nên trao đổi với bác sĩ về lịch theo dõi gan định kỳ. Với nhóm nguy cơ, các hướng dẫn chuyên khoa khuyến cáo siêu âm bụng khoảng 6 tháng một lần, có thể kèm xét nghiệm máu AFP.',
    G2: 'Việc nên làm trước tiên là xét nghiệm viêm gan B và C một lần, để biết mình có thuộc nhóm cần theo dõi gan hay không.',
    DD1: 'Khoảng 40 tuổi là mốc hợp lý để bắt đầu trao đổi với bác sĩ về tầm soát ung thư dạ dày. Việt Nam chưa có chương trình tầm soát toàn dân, nhưng người Việt có xu hướng mắc bệnh ở tuổi trẻ hơn so với phương Tây.',
    DD2: 'Bạn thuộc nhóm nên cân nhắc tầm soát dạ dày sớm và kỹ hơn. Hãy trao đổi với bác sĩ.',
    DD3: 'Hút thuốc và uống nhiều rượu bia làm tăng nguy cơ ung thư dạ dày. Trước 40 tuổi, nếu không có triệu chứng thì thường chưa cần nội soi tầm soát; bỏ thuốc lá và hạn chế rượu bia là việc có ích nhất lúc này. Từ khoảng 40 tuổi, hãy trao đổi với bác sĩ về tầm soát dạ dày.',
    KHONG_KHOP: 'Với những gì bạn chọn, hiện chưa có loại tầm soát nào các hướng dẫn khuyến cáo riêng cho bạn. Hãy giữ lối sống lành mạnh và đi khám khi có dấu hiệu bất thường. Bạn có thể quay lại công cụ khi bước sang mốc tuổi mới.',
    MIEN_TRU: 'Kết quả này chỉ gợi ý những điều bạn nên hỏi bác sĩ, dựa trên các hướng dẫn phổ biến. Nó không phải chẩn đoán và không thay thế việc thăm khám. Mỗi người có hoàn cảnh riêng, bác sĩ sẽ tư vấn cụ thể sau khi khám.'
  };

  var TEN_NHOM = {
    vu: 'Ung thư vú',
    'co-tu-cung': 'Ung thư cổ tử cung',
    'dai-truc-trang': 'Ung thư đại trực tràng',
    gan: 'Ung thư gan',
    'da-day': 'Ung thư dạ dày'
  };

  function co(ds, x) {
    return ds.indexOf(x) !== -1;
  }

  // traLoi: { tuoi: số, gioi: 'nu' | 'nam', dauHieu: bool, giaDinh: [...], banThan: [...] }
  //   giaDinh: 'vu' · 'dai-truc-trang' · 'da-day' · 'gan'
  //   banThan: 'viem-gan-b' · 'viem-gan-c' · 'xo-gan' · 'chua-xn-viem-gan' · 'hp' · 'polyp'
  //            · 'viem-ruot' · 'suy-giam-mien-dich' · 'brca' · 'xa-tri-nguc' · 'thuoc-ruou'
  //            · 'chua-tiem-hpv'
  // Trả về { dauHieu: bool, duoiTuoi: bool, muc: [{ id, nhom, tenNhom, chu, bai }] }.
  function ketQua(traLoi) {
    var tuoi = traLoi.tuoi;
    var nu = traLoi.gioi === 'nu';
    var gd = traLoi.giaDinh || [];
    var bt = traLoi.banThan || [];
    var muc = [];

    function them(id, nhom) {
      muc.push({ id: id, nhom: nhom, tenNhom: TEN_NHOM[nhom], chu: CHU[id], bai: BAI[nhom] });
    }

    if (tuoi < 18) return { dauHieu: !!traLoi.dauHieu, duoiTuoi: true, muc: muc };

    if (nu) {
      var vuNguyCo = co(gd, 'vu') || co(bt, 'brca') || co(bt, 'xa-tri-nguc');
      // Nhóm nguy cơ: chưa tới mốc chung thì "bắt đầu sớm hơn", đã qua mốc thì "theo dõi kỹ hơn"
      if (tuoi <= 39 && vuNguyCo) them('V3', 'vu');
      else if (tuoi <= 70 && vuNguyCo) them('V5', 'vu');
      else if (tuoi >= 71) them('V4', 'vu');
      else if (tuoi >= 40) them('V1', 'vu');
      else if (tuoi >= 25) them('V6', 'vu');
      else them('V2', 'vu');

      var sgmd = co(bt, 'suy-giam-mien-dich');
      if (tuoi >= 21 && tuoi <= 65 && sgmd) them('C2', 'co-tu-cung');
      else if (tuoi >= 21 && tuoi <= 65) them('C1', 'co-tu-cung');
      else if (tuoi >= 66) them('C4', 'co-tu-cung');
      if (co(bt, 'chua-tiem-hpv')) them('C3', 'co-tu-cung');
    }

    var ruotNguyCo = co(gd, 'dai-truc-trang') || co(bt, 'polyp') || co(bt, 'viem-ruot');
    if (tuoi <= 44 && ruotNguyCo) them('D2', 'dai-truc-trang');
    else if (tuoi <= 75 && ruotNguyCo) them('D4', 'dai-truc-trang');
    else if (tuoi >= 76) them('D3', 'dai-truc-trang');
    else if (tuoi >= 45) them('D1', 'dai-truc-trang');

    var ganNguyCo = co(bt, 'viem-gan-b') || co(bt, 'viem-gan-c') || co(bt, 'xo-gan') || co(gd, 'gan');
    if (ganNguyCo) them('G1', 'gan');
    else if (co(bt, 'chua-xn-viem-gan')) them('G2', 'gan');

    // Hút thuốc / rượu bia chỉ đưa vào nhóm nguy cơ từ 40 tuổi (theo bài); HP và người thân
    // thì mọi tuổi trưởng thành.
    var dayNguyCo = co(bt, 'hp') || co(gd, 'da-day');
    var loiSong = co(bt, 'thuoc-ruou');
    if (dayNguyCo || (tuoi >= 40 && loiSong)) them('DD2', 'da-day');
    else if (tuoi >= 40) them('DD1', 'da-day');
    else if (loiSong) them('DD3', 'da-day');

    return { dauHieu: !!traLoi.dauHieu, duoiTuoi: false, muc: muc };
  }

  var api = { ketQua: ketQua, CHU: CHU, BAI: BAI };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else goc.TamSoatQuyTac = api;
})(this);
