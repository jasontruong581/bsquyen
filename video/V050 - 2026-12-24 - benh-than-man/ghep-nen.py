"""Ghép chủ thể của các ảnh vẽ trên nền đỏ trơn vào bối cảnh lấy từ ảnh cảnh đầy đủ của chính video.

Chạy tại chỗ, không tốn tiền ảnh. Cần: pip install "rembg[cpu]" pillow numpy
    python ghep-nen.py <thư mục public/benh-than-man/anh>
Kết quả: ghep-<tên ảnh gốc> trong cùng thư mục; ảnh gốc giữ nguyên.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
from rembg import new_session, remove

P = sys.argv[1]
W, H = 3072, 2048

# bối cảnh: (ảnh nguồn, x trái, x phải) theo phân số bề ngang, chọn vùng không có chủ thể
PHONG_KHAM = ('109-sieu-am-trai.png', 0.66, 1.0)
BAN_BAC_SI = ('88-bac-si-mo-hinh-trai.png', 0.52, 1.0)
PHONG_LAY_MAU = ('87-lay-mau-phai.png', 0.0, 0.40)
THU_VIEN = ('86-dia-cau-trai.png', 0.50, 1.0)
BEP = ('111-bep-rau-phai.png', 0.0, 0.58)
BEP_AN = ('99-tui-thuoc-phai.png', 0.0, 0.52)
PHONG_KHACH = ('96-tu-hoi-trai.png', 0.52, 1.0)
PHONG_KHACH_2 = ('104-do-ha-nha-phai.png', 0.0, 0.48)
PHONG_NGU = ('95-mat-ngu-phai.png', 0.0, 0.46)
CONG_VIEN = ('107-di-bo-phai.png', 0.0, 0.58)
VAN_PHONG = ('98-ho-so-trai.png', 0.57, 1.0)

CHU_THE = {
    '22-kinh-lup-trai.png': BAN_BAC_SI,
    '25-than-ton-thuong-phai.png': PHONG_KHAM,
    '32-bua-com-gia-dinh-phai.png': PHONG_KHACH,
    '37-cau-than-viem-trai.png': PHONG_LAY_MAU,
    '39-soi-than-trai.png': THU_VIEN,
    '40-gan-tim-trai.png': PHONG_KHAM,
    '43-tap-the-duc-phai.png': CONG_VIEN,
    '46-met-cau-thang-phai.png': PHONG_KHACH,
    '48-dem-phong-ngu-phai.png': PHONG_NGU,
    '51-hong-cau-phai.png': PHONG_LAY_MAU,
    '52-xuong-xop-phai.png': THU_VIEN,
    '53-tim-mach-phai.png': BAN_BAC_SI,
    '54-tim-va-than-phai.png': PHONG_KHAM,
    '56-cau-than-gan-trai.png': THU_VIEN,
    '57-than-teo-trai.png': PHONG_LAY_MAU,
    '58-coc-tren-ban-trai.png': PHONG_LAY_MAU,
    '63-may-do-ha-trai.png': PHONG_KHACH_2,
    '65-bao-ve-than-phai.png': BAN_BAC_SI,
    '66-duong-ban-an-phai.png': BEP_AN,
    '71-nau-an-phai.png': BEP,
    '74-chuyen-vien-phai.png': VAN_PHONG,
    '75-mang-bung-trai.png': PHONG_KHAM,
    '76-phau-thuat-trai.png': PHONG_KHAM,
    '77-gia-dinh-ban-trai.png': VAN_PHONG,
    '81-tay-mo-hinh-trai.png': BAN_BAC_SI,
}
# cảnh hoà vào nền đỏ nên không tách được chủ thể: thay hẳn bằng một góc cảnh đầy đủ cùng ý
CHI_CANH = {
    '33-loi-di-phai.png': ('107-di-bo-phai.png', 0.0, 0.58),
    '50-ong-trong-may-trai.png': ('103-may-xn-trai.png', 0.0, 0.62),
    '80-hanh-lang-cc-trai.png': ('94-xe-cap-cuu-trai.png', 0.46, 1.0),
}


def canh(nguon):
    ten, x0, x1 = nguon
    im = Image.open(f'{P}/{ten}').convert('RGB')
    w, h = im.size
    rong = (x1 - x0) * w
    cao = min(h, rong * H / W)
    top = (h - cao) * 0.55
    return im.crop((round(x0 * w), round(top), round(x1 * w), round(top + cao))).resize((W, H), Image.LANCZOS)


def ghep(ten, boi_canh, ses):
    im = Image.open(f'{P}/{ten}').convert('RGB').resize((W, H), Image.LANCZOS)
    m = np.array(remove(im, session=ses, only_mask=True), dtype=np.float32) / 255
    if ten.startswith('81-'):
        # đốm trắng lỗi ở góc ảnh gốc: chỉ xoá điểm sáng trong góc, không cắt vào bàn tay
        goc = np.array(im)[: int(H * 0.21), : int(W * 0.14)]
        m[: goc.shape[0], : goc.shape[1]][goc[..., 2] > 110] = 0
    if ten.startswith('76-'):
        m = np.clip((m - 0.25) / 0.35, 0, 1)  # bỏ phần mờ dần làm người trông trong suốt
    ys, xs = np.where(m > 0.35)
    bx0, bx1, by0, by1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cham_day = by1 > H * 0.97
    cham_dinh = by0 < H * 0.015
    # mép chủ thể bị khung ảnh cũ cắt thì làm mềm để không lộ đường thẳng khi dời vào trong
    d = int(W * 0.06)
    if bx0 < W * 0.015:
        m[:, :d] *= np.linspace(0, 1, d)
    if bx1 > W * 0.985:
        e = int(W * 0.14) if ten.startswith('51-') else d
        m[:, -e:] *= np.linspace(1, 0, e)
    if cham_dinh and cham_day:
        m[:d] *= np.linspace(0, 1, d)[:, None]
    bw, bh = bx1 - bx0, by1 - by0
    s = min(0.52 * W / bw, (0.90 if cham_day else 0.76) * H / bh, 1.55)
    ben_trai = '-trai' in ten
    cx = (0.32 if ben_trai else 0.68) * W
    x = cx - (bx0 + bw / 2) * s
    y = H - by1 * s if cham_day else 0.50 * H - (by0 + bh / 2) * s
    if cham_dinh and not cham_day:
        y = -by0 * s  # giữ mép trên sát mép khung như ảnh gốc
    if ten.startswith('76-'):
        y += 0.14 * H  # đẩy chân cảnh mổ ra ngoài khung
    kich = (round(W * s), round(H * s))
    lop = im.resize(kich, Image.LANCZOS)
    mat = Image.fromarray((m * 255).astype(np.uint8)).resize(kich, Image.LANCZOS)
    nen = ImageEnhance.Brightness(canh(boi_canh).filter(ImageFilter.GaussianBlur(7))).enhance(0.82)
    # bóng mềm quanh chủ thể để tách khỏi bối cảnh
    bong = Image.new('L', (W, H), 0)
    bong.paste(mat, (round(x), round(y) + 18))
    bong = bong.filter(ImageFilter.GaussianBlur(48)).point(lambda v: int(v * 0.6))
    nen = Image.composite(Image.new('RGB', (W, H), (14, 4, 6)), nen, bong)
    nen.paste(lop, (round(x), round(y)), mat.filter(ImageFilter.GaussianBlur(1.2)))
    nen.save(f'{P}/ghep-{ten}')


ses = new_session('isnet-general-use')
for ten, bc in CHU_THE.items():
    ghep(ten, bc, ses)
    print(ten, flush=True)
for ten, nguon in CHI_CANH.items():
    canh(nguon).save(f'{P}/ghep-{ten}')
    print(ten, flush=True)

with open(sys.argv[2], 'w', encoding='utf-8', newline='\n') as f:
    f.write('/* Sinh bởi ghep-nen.py: ảnh đã thay nền, dựng bằng tệp ghep-<tên>. */\n')
    f.write('export const GHEP = new Set<string>([\n')
    f.writelines(f"  '{t}',\n" for t in sorted([*CHU_THE, *CHI_CANH]))
    f.write(']);\n')
