"""Phần "nghe" của công cụ tự đánh giá video (gọi từ tu-danh-gia.mjs, chạy bằng python của venv DANH_GIA_PYTHON).

Đầu vào: một file wav bản mix cuối (44,1 kHz stereo). Việc làm:
  1. demucs htdemucs --two-stems=vocals tách giọng / nền (GPU, lỗi thì CPU).
  2. faster-whisper large-v3 chép lời tiếng Việt (có mốc thời gian từng chữ) trên bản mix và trên giọng đã tách.
  3. Độ to RMS (dBFS) từng giây của giọng và của nền; số mẫu chạm trần của bản mix.
Kết quả ghi ra <out>/nghe.json. Chỉ đo, không phán xét."""
import argparse
import json
import os
import subprocess
import sys
import time

sys.stdout.reconfigure(encoding="utf-8")
sys.stderr.reconfigure(encoding="utf-8")

try:  # nạp torch trước để ctranslate2 tìm được cuBLAS/cuDNN đi kèm torch (Windows)
    import torch  # noqa: F401
except Exception:  # noqa: BLE001
    pass
import numpy as np  # noqa: E402
import soundfile as sf  # noqa: E402


def log(*a):
    print("[nghe]", *a, flush=True)


def read_16k_mono(path):
    """Đọc file âm thanh bất kỳ thành float32 mono 16 kHz qua ffmpeg (không dùng PyAV)."""
    cmd = ["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def separate(mix, out_dir):
    """Chạy demucs; trả (đường dẫn vocals, đường dẫn no_vocals, thiết bị đã dùng)."""
    stem0 = os.path.splitext(os.path.basename(mix))[0]
    base0 = os.path.join(out_dir, "htdemucs", stem0)
    if os.path.exists(os.path.join(base0, "vocals.wav")) and os.path.exists(os.path.join(base0, "no_vocals.wav")):
        log("dùng lại kết quả demucs đã có")
        return os.path.join(base0, "vocals.wav"), os.path.join(base0, "no_vocals.wav"), "da-co"
    for device in ("cuda", "cpu"):
        cmd =[sys.executable, "-m", "demucs.separate", "-n", "htdemucs", "--two-stems=vocals", "--float32",
               "-d", device, "-o", out_dir, mix]
        t = time.time()
        r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
        stem = os.path.splitext(os.path.basename(mix))[0]
        base = os.path.join(out_dir, "htdemucs", stem)
        if r.returncode == 0 and os.path.exists(os.path.join(base, "vocals.wav")):
            log(f"demucs xong trên {device} sau {time.time() - t:.0f} s")
            return os.path.join(base, "vocals.wav"), os.path.join(base, "no_vocals.wav"), device
        log(f"demucs lỗi trên {device}: {r.stderr[-400:]}")
    raise RuntimeError("demucs không chạy được")


def load_model(name, device, compute):
    from faster_whisper import WhisperModel

    attempts = [(device, compute)] if device != "auto" else [("cuda", compute), ("cpu", "int8")]
    last = None
    for dev, comp in attempts:
        try:
            m = WhisperModel(name, device=dev, compute_type=comp)
            return m, dev, comp
        except Exception as e:  # noqa: BLE001
            last = e
            log(f"không nạp được whisper trên {dev}/{comp}: {e}")
    raise last


def transcribe(model, audio):
    segs, info = model.transcribe(
        audio, language="vi", word_timestamps=True, beam_size=5,
        condition_on_previous_text=False, vad_filter=False,
    )
    words = []
    for s in segs:
        for w in s.words or []:
            words.append({"w": w.word.strip(), "t0": round(w.start, 3), "t1": round(w.end, 3), "p": round(w.probability, 3)})
    return words


def rms_per_second(path):
    """RMS dBFS mỗi cửa sổ 1 s (mono) của một wav."""
    data, sr = sf.read(path, dtype="float32", always_2d=True)
    mono = data.mean(axis=1)
    n = int(len(mono) // sr)
    out = []
    for i in range(n + (1 if len(mono) % sr > sr // 4 else 0)):
        seg = mono[i * sr:(i + 1) * sr]
        out.append(round(float(20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)), 2))
    return out, len(mono) / sr


def clip_stats(path):
    data, sr = sf.read(path, dtype="float32", always_2d=True)
    peak = float(np.max(np.abs(data)))
    return {
        "mau_cham_tran": int(np.sum(np.abs(data) >= 0.9999)),
        "dinh_mau_dbfs": round(20 * float(np.log10(peak + 1e-9)), 2),
        "tong_mau": int(data.size),
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mix", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--model", default="large-v3")
    ap.add_argument("--compute", default="int8_float16")
    ap.add_argument("--device", default="auto")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    t0 = time.time()

    vocals, nen, dem_dev = separate(args.mix, os.path.join(args.out, "demucs"))

    model, dev, comp = load_model(args.model, args.device, args.compute)
    log(f"whisper {args.model} trên {dev}/{comp}")
    words_mix = transcribe(model, read_16k_mono(args.mix))
    log(f"mix: {len(words_mix)} chữ")
    words_voc = transcribe(model, read_16k_mono(vocals))
    log(f"giọng tách: {len(words_voc)} chữ")

    rms_v, dur = rms_per_second(vocals)
    rms_n, _ = rms_per_second(nen)
    res = {
        "thiet_bi": {"demucs": dem_dev, "whisper": dev, "compute": comp, "model": args.model},
        "thoi_luong": round(dur, 2),
        "tu_mix": words_mix,
        "tu_giong": words_voc,
        "rms_giong": rms_v,
        "rms_nen": rms_n,
        "chung": clip_stats(args.mix),
        "giay_xu_ly": round(time.time() - t0, 1),
    }
    with open(os.path.join(args.out, "nghe.json"), "w", encoding="utf-8") as f:
        json.dump(res, f, ensure_ascii=False)
    log(f"xong sau {time.time() - t0:.0f} s")


if __name__ == "__main__":
    main()
