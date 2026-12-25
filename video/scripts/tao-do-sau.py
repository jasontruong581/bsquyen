"""Sinh bản đồ độ sâu cho ảnh AI của khuôn lai: ảnh `<tên>.png` -> `<tên>.sau.png` (xám 8-bit, sáng = gần máy).
Dùng Depth Anything V2 Small (transformers, pipeline "depth-estimation"), chạy bằng Python có torch CUDA.

    D:\\tools\\danh-gia-venv\\Scripts\\python.exe scripts/tao-do-sau.py <thư mục ảnh> [<thư mục ảnh> ...] [--cpu]

Mỗi đối số là một thư mục (ví dụ video/public/<slug>/anh) hoặc một tệp .png. Ảnh đã có bản độ sâu mới hơn thì bỏ qua.
Bản độ sâu cùng cỡ với ảnh gốc; `canh-anh.tsx` đọc nó để dịch lớp theo máy (parallax 2.5D). Không có tệp .sau.png thì
cảnh lùi về cách cũ (ảnh phẳng). Tệp nằm trong public/ (git bỏ qua), nên mỗi máy tự sinh lại bằng lệnh trên.
"""
import sys
from pathlib import Path

MODEL = "depth-anything/Depth-Anything-V2-Small-hf"


def cac_anh(doi_so):
    for a in doi_so:
        p = Path(a)
        if p.is_dir():
            for f in sorted(p.glob("*.png")):
                if not f.name.endswith(".sau.png"):
                    yield f
        elif p.suffix.lower() == ".png" and not p.name.endswith(".sau.png"):
            yield p


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    dung_cpu = "--cpu" in sys.argv
    if not args:
        print(__doc__)
        return 2
    ds = []
    for f in cac_anh(args):
        out = f.with_name(f.stem + ".sau.png")
        if out.exists() and out.stat().st_mtime >= f.stat().st_mtime:
            continue
        ds.append((f, out))
    if not ds:
        print("Không có ảnh nào cần làm (đã có độ sâu mới hơn).")
        return 0

    import torch
    from PIL import Image
    from transformers import pipeline

    thiet_bi = 0 if (torch.cuda.is_available() and not dung_cpu) else -1
    pipe = pipeline("depth-estimation", model=MODEL, device=thiet_bi)
    for f, out in ds:
        anh = Image.open(f).convert("RGB")
        kq = pipe(anh)
        sau = kq["depth"]  # PIL, sáng = gần, đã chuẩn hoá 0-255 theo ảnh
        if sau.size != anh.size:
            sau = sau.resize(anh.size, Image.BICUBIC)
        sau.convert("L").save(out)
        print(f"{out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
