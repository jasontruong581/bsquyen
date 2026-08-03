// Cấu hình render mặc định cho toàn bộ video short của bsquyen.
// Khung dọc 1080×1920 cho TikTok / Facebook Reels.
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
// CRF 20: đủ nét cho hình phẳng nhiều mảng màu, file ~3-5MB cho clip 30s.
Config.setCrf(20);
Config.setOverwriteOutput(true);
