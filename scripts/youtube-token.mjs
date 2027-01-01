#!/usr/bin/env node
// Đăng nhập YouTube một lần, lưu refresh token vào secrets/youtube-token.json (git-ignore).
//
//   npm run yt-token
//
// Mở trình duyệt để chọn đúng tài khoản/kênh và bấm đồng ý; Google chuyển về cổng localhost của script này.
// Xong in tên kênh + channel id để đối chiếu với kênh định đăng (@hieudungykhoa).
import { spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname } from "node:path";

import { TOKEN_FILE, docClient } from "./youtube-auth.mjs";

const SCOPES = [
  "https://www.googleapis.com/auth/youtube.upload", // đăng video
  "https://www.googleapis.com/auth/youtube.readonly", // đọc tên kênh, danh sách video đã đăng
  "https://www.googleapis.com/auth/youtube.force-ssl", // phụ đề, ảnh bìa, playlist, bình luận
  "https://www.googleapis.com/auth/yt-analytics.readonly", // số liệu cho báo cáo kênh hằng tuần
];
const b64url = (b) => b.toString("base64url");

function moTrinhDuyet(url) {
  if (process.platform === "win32") spawn("cmd", ["/c", "start", "", url.replace(/&/g, "^&")], { stdio: "ignore", detached: true }).unref();
  else spawn(process.platform === "darwin" ? "open" : "xdg-open", [url], { stdio: "ignore", detached: true }).unref();
}

async function chay() {
  const c = docClient();
  const state = b64url(randomBytes(16));
  const verifier = b64url(randomBytes(32));
  const challenge = b64url(createHash("sha256").update(verifier).digest());
  let redirect = ""; // cổng ngẫu nhiên; phải dùng lại đúng giá trị này khi đổi code lấy token

  const code = await new Promise((xong, loi) => {
    const server = createServer((req, res) => {
      const u = new URL(req.url, "http://127.0.0.1");
      if (u.pathname !== "/") return res.writeHead(404).end();
      const err = u.searchParams.get("error");
      const ma = u.searchParams.get("code");
      const ok = !err && ma && u.searchParams.get("state") === state;
      res.writeHead(ok ? 200 : 400, { "content-type": "text/plain; charset=utf-8" });
      res.end(ok ? "Xong, quay lại cửa sổ dòng lệnh. Đóng tab này được rồi." : `Lỗi: ${err || "state không khớp"}`);
      server.close();
      ok ? xong(ma) : loi(new Error(`Đăng nhập không thành công: ${err || "state không khớp"}`));
    });
    server.listen(0, "127.0.0.1", () => {
      redirect = `http://127.0.0.1:${server.address().port}`;
      const url =
        "https://accounts.google.com/o/oauth2/v2/auth?" +
        new URLSearchParams({
          client_id: c.id,
          redirect_uri: redirect,
          response_type: "code",
          scope: SCOPES.join(" "),
          access_type: "offline",
          prompt: "consent select_account",
          state,
          code_challenge: challenge,
          code_challenge_method: "S256",
        });
      console.log("Mở trình duyệt để đăng nhập. Nếu không tự mở, dán link này vào:\n" + url + "\n");
      moTrinhDuyet(url);
    });
    setTimeout(() => loi(new Error("Quá 5 phút chưa đăng nhập xong.")), 300_000).unref();
  });

  const res = await fetch(c.tokenUri, {
    method: "POST",
    body: new URLSearchParams({
      client_id: c.id,
      client_secret: c.secret,
      code,
      code_verifier: verifier,
      redirect_uri: redirect,
      grant_type: "authorization_code",
    }),
  });
  const tok = await res.json().catch(() => ({}));
  if (!res.ok || !tok.refresh_token) {
    throw new Error(`Không lấy được refresh token (HTTP ${res.status}): ${JSON.stringify({ error: tok.error, error_description: tok.error_description })}`);
  }
  mkdirSync(dirname(TOKEN_FILE), { recursive: true });
  writeFileSync(TOKEN_FILE, JSON.stringify({ refresh_token: tok.refresh_token, scope: tok.scope }, null, 2));
  console.log(`✓ Đã lưu ${TOKEN_FILE} (không nằm trong git).`);

  const kenh = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
    headers: { authorization: `Bearer ${tok.access_token}` },
  }).then((r) => r.json());
  for (const k of kenh.items || []) console.log(`Kênh: ${k.snippet.title}${k.snippet.customUrl ? ` (${k.snippet.customUrl})` : ""} — ${k.id}`);
  if (!kenh.items?.length) console.log("(Không đọc được kênh: tài khoản này có kênh YouTube chưa? Kênh thương hiệu thì chọn đúng kênh lúc đăng nhập.)");
}

chay().catch((e) => {
  console.error(`✖ ${e.message}`);
  process.exitCode = 1;
});
