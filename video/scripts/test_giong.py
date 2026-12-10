"""
Test cho natural_gap (vieneu_tts.py) và hàm so chữ của kiểm giọng (giong_chung.py).
Chạy: VIENEU_PYTHON -I -X utf8 video/scripts/test_giong.py   (hoặc qua npm test, xem giong.test.mjs)
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from giong_chung import am_tiet_lap, bo_dau, lap_am_moi, ti_le_khop  # noqa: E402
from vieneu_tts import GAP_BETWEEN_SENTENCES, natural_gap  # noqa: E402


class NaturalGap(unittest.TestCase):
    def test_bang_nghi_theo_ke_hoach(self):
        self.assertEqual(natural_gap('Đường huyết là lượng đường trong máu của bạn.'), 0.40)
        self.assertEqual(natural_gap('Vì sao đường lại ứ lại trong máu?'), 0.50)
        self.assertEqual(natural_gap('Đây là điều cần nhớ rất kỹ nhé!'), 0.45)
        self.assertEqual(natural_gap('Nhưng câu chuyện chưa dừng ở đó…'), 0.55)
        self.assertEqual(natural_gap('Nhưng câu chuyện chưa dừng ở đó...'), 0.55)

    def test_cau_ngan_tu_ba_chu_tro_xuong(self):
        self.assertEqual(natural_gap('Một.'), 0.50)
        self.assertEqual(natural_gap('Không sao đâu.'), 0.50)
        self.assertEqual(natural_gap('Xong rồi!'), 0.50)  # câu ngắn được ưu tiên trước dấu !
        self.assertEqual(natural_gap('Bốn chữ này rồi.'), 0.40)

    def test_bo_ngoac_va_dau_cach_cuoi_cau(self):
        self.assertEqual(natural_gap('Ông ấy nói rằng bệnh này rất phổ biến?”  '), 0.50)
        self.assertEqual(natural_gap('Đây là điều cần nhớ rất kỹ nhé!)'), 0.45)

    def test_mac_dinh_fixed_van_la_0_30(self):
        self.assertEqual(GAP_BETWEEN_SENTENCES, 0.30)


class SoChu(unittest.TestCase):
    def test_bo_dau(self):
        self.assertEqual(bo_dau('Đường huyết, 126 mg/dL!'), 'duong huyet 126 mg dl')
        self.assertEqual(bo_dau('nghiệm pháp dung nạp glucose'), 'nghiem phap dung nap glucose')

    def test_ti_le_khop(self):
        self.assertEqual(ti_le_khop('Hiểu đúng y khoa', 'hieu dung y khoa'), 1.0)
        self.assertGreater(ti_le_khop('Hiểu đúng y khoa', 'Hiểu đúng y khoa nhé'), 0.85)
        self.assertLess(ti_le_khop('Hiểu đúng y khoa', 'chúc các bạn một ngày tốt lành'), 0.5)
        self.assertEqual(ti_le_khop('', ''), 1.0)

    def test_lap_am(self):
        self.assertEqual(am_tiet_lap('la la la xin chào'), {'la'})
        self.assertEqual(am_tiet_lap('la la xin chào'), set())
        self.assertEqual(lap_am_moi('một hai ba', 'một hai hai hai ba'), ['hai'])
        # câu gốc đã có chủ ý lặp thì không báo
        self.assertEqual(lap_am_moi('ha ha ha vui quá', 'ha ha ha vui quá'), [])


if __name__ == '__main__':
    unittest.main()
