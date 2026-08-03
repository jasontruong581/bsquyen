"""Sinh giọng nháp bằng edge-tts và trả mốc câu về cho Node.

Vào (stdin, JSON) : {"text": "...", "voice": "...", "rate": "+0%", "mp3Path": "..."}
Ra  (stdout, JSON): {"durationMs": int, "sentenceBoundaries": [{"text","startMs","endMs"}]}

Vì sao dùng Python API chứ không dùng CLI: CLI của edge-tts 7.2.8 chỉ xuất phụ đề
đã gộp sẵn, không cho lấy mốc thô. Python API cho trực tiếp sự kiện SentenceBoundary.

Vì sao có retry: endpoint edge-tts là endpoint nội bộ không công khai của Microsoft
và thỉnh thoảng trả về rỗng (NoAudioReceived) dù tham số đúng y nguyên. Đã gặp thật
2 lần khi dựng pipeline này — lần nào retry cũng qua ngay.
"""

import asyncio
import json
import sys
import time

import edge_tts

SO_LAN_THU = 4
CHO_GIAY = [0, 2, 5, 10]


async def sinh(text, voice, rate, mp3_path):
    moc = []
    with open(mp3_path, "wb") as f:
        comm = edge_tts.Communicate(text, voice, rate=rate)
        async for c in comm.stream():
            if c["type"] == "audio":
                f.write(c["data"])
            elif c["type"] == "SentenceBoundary":
                moc.append(
                    {
                        "text": c["text"],
                        "startMs": round(c["offset"] / 10_000),
                        "endMs": round((c["offset"] + c["duration"]) / 10_000),
                    }
                )
    if not moc:
        raise RuntimeError("edge-tts không trả mốc câu nào")
    return moc


def main():
    cfg = json.load(sys.stdin)
    loi_cuoi = None

    for lan in range(SO_LAN_THU):
        if CHO_GIAY[lan]:
            time.sleep(CHO_GIAY[lan])
        try:
            moc = asyncio.run(sinh(cfg["text"], cfg["voice"], cfg["rate"], cfg["mp3Path"]))
            json.dump(
                {"durationMs": moc[-1]["endMs"], "sentenceBoundaries": moc, "soLanThu": lan + 1},
                sys.stdout,
                ensure_ascii=False,
            )
            return
        except Exception as err:  # noqa: BLE001 — retry mọi lỗi mạng/endpoint
            loi_cuoi = f"{type(err).__name__}: {err}"
            print(f"lần {lan + 1}/{SO_LAN_THU} thất bại: {loi_cuoi}", file=sys.stderr)

    print(f"Bỏ cuộc sau {SO_LAN_THU} lần. Lỗi cuối: {loi_cuoi}", file=sys.stderr)
    sys.exit(1)


if __name__ == "__main__":
    main()
