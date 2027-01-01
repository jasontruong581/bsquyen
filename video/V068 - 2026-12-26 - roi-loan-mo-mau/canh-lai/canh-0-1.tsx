/* V068, khung hình của chương 0 (Mở đầu) và chương 1 (Mỡ máu là gì). Mỗi khung = một ảnh + một ý trong lời; cắt thẳng, thẻ chữ ở cột trái.
   Không có cảnh nghiêm trong hai chương này (chủ đề tim mạch, SFX nhẹ). Toạ độ at là phân số ảnh gốc, box là phân số khung. */
import {MoDauManh} from '../../src/common/khuon-lai-dong';
import {C, W} from './moc';
import {Cs, cut, IMG, xepKhung, type Khung} from './chung';

export const K01: Khung[] = xepKhung([
  /* ---------- chương 0 ---------- */
  // c0-1: "Mỡ máu cao không đau, không ngứa, không mệt" (mở đầu mạnh: khung cận 0,55 s rồi cắt sang khung rộng)
  {
    tu: 0,
    src: IMG.machCat,
    moDau: true,
    z: [1.2, 1.5],
    a: [0.45, 0.3],
    lech: 0,
    callouts: [{text: 'Mặt cắt một mạch máu', at: {x: 0.31, y: 0.52}, box: {x: 0.66, y: 0.62}, t: 2.0, end: cut('c0-1', 'nó')}],
    ve: (t) => <MoDauManh t={t} text="Mỡ máu cao: sao không đau?" />,
  },
  // "Nó có thể âm thầm tăng suốt nhiều năm"
  {tu: cut('c0-1', 'nó'), src: IMG.gioCat, z: [1.1, 1.45]},
  // "Và chỉ có một cách duy nhất để biết: xét nghiệm máu"
  {
    tu: cut('c0-1', 'và'),
    src: IMG.ongMau,
    z: [1.1, 1.45],
    ve: (t) => <Cs t={t} m={[[W('c0-1', 'xét'), 'ongNghiem', 'Chỉ xét nghiệm máu mới biết', {sang: true, co: 44}]]} />,
  },

  // c0-2: năm câu hỏi, mỗi câu một hình
  {tu: C('c0-2'), src: IMG.lyTam, z: [1.15, 1.5], ve: (t) => <Cs t={t} m={[[W('c0-2', 'mỡ'), 'dauHoi', 'Mỡ máu là gì?']]} />},
  {tu: cut('c0-2', 'ldl'), src: IMG.lipo, z: [1.1, 1.45], ve: (t) => <Cs t={t} m={[[W('c0-2', 'ldl'), 'giot', 'LDL, HDL, triglyceride?']]} />},
  {tu: cut('c0-2', 'vì'), src: IMG.tim, z: [1.1, 1.45], ve: (t) => <Cs t={t} m={[[W('c0-2', 'vì'), 'tim', 'Liên quan tim, đột quỵ?']]} />},
  {tu: cut('c0-2', 'ai'), src: IMG.ghe, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c0-2', 'ai'), 'ongNghiem', 'Ai nên xét nghiệm?']]} />},
  {tu: cut('c0-2', 'thuốc'), src: IMG.vienThuoc, z: [1.1, 1.45], ve: (t) => <Cs t={t} m={[[W('c0-2', 'thuốc'), 'thuoc', 'Thuốc dùng ra sao?']]} />},
  {tu: cut('c0-2', 'video'), src: IMG.sachYk, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c0-2', 'video'), 'sach', 'Dựa trên các nguồn y khoa uy tín']]} />},

  // c0-3: tin tốt
  {
    tu: C('c0-3'),
    src: IMG.cuaSo,
    z: [1.1, 1.45],
    glow: {x: 0.65, y: 0.35, radius: 0.3, color: 'rgba(255,170,90,0.26)', from: 27},
    ve: (t) => <Cs t={t} m={[[W('c0-3', 'mỡ'), 'khienBaoVe', 'Mỡ máu là yếu tố nguy cơ kiểm soát được', {sang: true}]]} />,
  },
  {tu: cut('c0-3', 'bằng'), src: IMG.diBo, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c0-3', 'bằng'), 'tick', 'Bằng lối sống và, khi cần, bằng thuốc']]} />},
  {tu: cut('c0-3', 'mục'), src: IMG.tra, z: [1.1, 1.4]},

  /* ---------- chương 1 ---------- */
  // c1-1: "Mỡ máu là cách gọi quen thuộc của các chất béo lưu thông trong máu"
  {tu: C('c1-1'), src: IMG.lyTam, z: [1.5, 1.1], a: [0.35, 0.45]},
  // "chủ yếu là cholesterol và triglyceride"
  {
    tu: cut('c1-1', 'chủ'),
    src: IMG.tinhThe,
    z: [1.1, 1.45],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c1-1', 'cholesterol'), 'giot', 'Cholesterol', {sang: true, co: 42}],
          [W('c1-1', 'triglyceride'), 'giot', 'Triglyceride', {co: 42}],
        ]}
      />
    ),
  },
  // "Khi chúng tăng bất thường, y học gọi là rối loạn lipid máu"
  {tu: cut('c1-1', 'khi'), src: IMG.ongDuc, z: [1.1, 1.45], ve: (t) => <Cs t={t} m={[[W('c1-1', 'khi'), 'canhBao', 'Tăng bất thường: rối loạn lipid máu', {co: 38}]]} />},

  // c1-2: cholesterol không xấu hoàn toàn
  {tu: C('c1-2'), src: IMG.teBao, z: [1.1, 1.45]},
  {
    tu: cut('c1-2', 'dùng'),
    src: IMG.cuaSo,
    z: [1.4, 1.1],
    a: [0.62, 0.3],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c1-2', 'hormone'), 'giot', 'Tạo hormone'],
          [W('c1-2', 'vitamin'), 'ngoiSao', 'Tạo vitamin D'],
          [W('c1-2', 'các'), 'bung', 'Chất giúp tiêu hoá'],
        ]}
      />
    ),
  },
  {tu: cut('c1-2', 'cơ', 2), src: IMG.gan, z: [1.1, 1.45], ve: (t) => <Cs t={t} m={[[W('c1-2', 'cơ', 2), 'tick', 'Cơ thể tự làm ra đủ lượng cần thiết', {sang: true}]]} />},
  {tu: cut('c1-2', 'thức'), src: IMG.trungThit, z: [1.1, 1.4], ve: (t) => <Cs t={t} m={[[W('c1-2', 'thức'), 'bot', 'Thức ăn động vật đưa thêm cholesterol vào']]} />},

  // c1-3: triglyceride
  {
    tu: C('c1-3'),
    src: IMG.com,
    z: [1.1, 1.4],
    ve: (t) => <Cs t={t} m={[[W('c1-3', 'triglyceride'), 'giot', 'Triglyceride: chất béo cơ thể dùng làm năng lượng', {co: 38}]]} />,
  },
  {tu: cut('c1-3', 'khi'), src: IMG.nuocNgot, z: [1.05, 1.3], ve: (t) => <Cs t={t} m={[[W('c1-3', 'khi'), 'canNang', 'Nạp nhiều năng lượng hơn mức đốt', {sang: true}]]} />},
  {tu: cut('c1-3', 'phần'), src: IMG.nuocNgot, z: [1.7, 1.95], a: [0.72, 0.52], ve: (t) => <Cs t={t} m={[[W('c1-3', 'phần'), 'canhBao', 'Phần dư dễ làm triglyceride tăng']]} />},

  // c1-4: lipoprotein
  {tu: C('c1-4'), src: IMG.dauNoi, z: [1.1, 1.4]},
  {
    tu: cut('c1-4', 'cholesterol'),
    src: IMG.lipo,
    z: [1.05, 1.35],
    callouts: [{text: 'Lipoprotein: hạt chất béo + đạm', at: {x: 0.32, y: 0.33}, box: {x: 0.72, y: 0.5}, t: W('c1-4', 'lipoprotein'), end: cut('c1-4', 'hai')}],
  },
  {
    tu: cut('c1-4', 'hai'),
    src: IMG.lipo,
    z: [1.7, 1.95],
    a: [0.72, 0.38],
    ve: (t) => (
      <Cs
        t={t}
        m={[
          [W('c1-4', 'ldl'), 'giot', 'LDL', {sang: true, co: 46}],
          [W('c1-4', 'hdl'), 'giot', 'HDL', {co: 46}],
        ]}
      />
    ),
  },
]);
