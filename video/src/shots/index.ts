// Bảng tra tên → component. Renderer (phase 5) tra bảng này, không import trực tiếp.
//
// Tên trong bảng phải khớp `shots[].component` trong script.json. Lệch một chữ là
// clip không render được — `kiemTraShot` bên dưới bắt lỗi đó ngay khi khởi động.
import { CanhBaoNguoc } from "./CanhBaoNguoc";
import { DanhSachDauHieu } from "./DanhSachDauHieu";
import { GanSieuAm } from "./GanSieuAm";
import { HookTitle } from "./HookTitle";
import { NhomNguyCo } from "./NhomNguyCo";
import { Outro } from "./Outro";
import { TheDonY } from "./TheDonY";
import type { ShotComponent } from "../types";

// `any` ở đây là có chủ đích: mỗi shot có kiểu data riêng, bảng tra thì cần một
// kiểu chung. Kiểm kiểu thật nằm trong từng component.
/* eslint-disable @typescript-eslint/no-explicit-any */
export const SHOTS: Record<string, ShotComponent<any>> = {
  CanhBaoNguoc,
  DanhSachDauHieu,
  GanSieuAm,
  HookTitle,
  NhomNguyCo,
  Outro,
  TheDonY,
};

export const TEN_SHOT = Object.keys(SHOTS);

export function layShot(ten: string): ShotComponent<any> {
  const c = SHOTS[ten];
  if (!c) {
    throw new Error(
      `Không có shot component tên "${ten}". Đã đăng ký: ${TEN_SHOT.join(", ")}`
    );
  }
  return c;
}
