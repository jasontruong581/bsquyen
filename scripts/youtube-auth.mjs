// Dùng chung cho các script YouTube: đọc OAuth client từ .env (hoặc biến môi trường), đọc refresh token
// từ biến YOUTUBE_REFRESH_TOKEN (GitHub Actions) hoặc secrets/youtube-token.json (máy cục bộ),
// rồi đổi refresh token lấy access token.
import { existsSync, readFileSync } from "node:fs";

export const TOKEN_FILE = process.env.YT_TOKEN_FILE || "secrets/youtube-token.json";

// Nạp .env nếu có; biến đã đặt sẵn trong môi trường (GitHub Actions) được giữ nguyên.
if (existsSync(".env")) process.loadEnvFile(".env");

export function docClient() {
  const id = process.env.YOUTUBE_CLIENT_ID;
  const secret = process.env.YOUTUBE_CLIENT_SECRET;
  if (!id || !secret) throw new Error("Thiếu YOUTUBE_CLIENT_ID / YOUTUBE_CLIENT_SECRET trong .env (OAuth client loại Desktop app).");
  return { id, secret, tokenUri: "https://oauth2.googleapis.com/token" };
}

export function docRefreshToken() {
  if (process.env.YOUTUBE_REFRESH_TOKEN) return process.env.YOUTUBE_REFRESH_TOKEN;
  if (!existsSync(TOKEN_FILE)) throw new Error(`Chưa có ${TOKEN_FILE} — chạy: npm run yt-token`);
  const t = JSON.parse(readFileSync(TOKEN_FILE, "utf8"));
  if (!t.refresh_token) throw new Error(`${TOKEN_FILE} không có refresh_token — chạy lại: npm run yt-token`);
  return t.refresh_token;
}

export async function layAccessToken() {
  const c = docClient();
  const res = await fetch(c.tokenUri, {
    method: "POST",
    body: new URLSearchParams({
      client_id: c.id,
      client_secret: c.secret,
      refresh_token: docRefreshToken(),
      grant_type: "refresh_token",
    }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.access_token) {
    const hetHan =
      j.error === "invalid_grant"
        ? "\n(Refresh token hết hạn hoặc bị thu hồi: màn hình đồng ý OAuth còn ở chế độ Testing? Chuyển sang In production rồi chạy lại npm run yt-token.)"
        : "";
    throw new Error(`Không đổi được access token (HTTP ${res.status}): ${JSON.stringify({ error: j.error, error_description: j.error_description })}${hetHan}`);
  }
  return j.access_token;
}
