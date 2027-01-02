# Đợt V057–V069: 10 video ngắn + 3 video dài (khuôn lai bản 2)

Trạng thái: đang làm (26/12/2026 00:16). Hạn: 11:00 ngày 27/12/2026. Chủ kênh duyệt sau.

## Chủ đề (Claude chọn; tin nóng cuối 12/2026 + mùa Tết)

| ID | Dạng | Slug | Chủ đề |
|---|---|---|---|
| V057 | ngắn | ngo-doc-thuc-pham | Ngộ độc thực phẩm: vi khuẩn làm gì trong bụng (tin: vụ ngộ độc bánh mì cuối 12/2026, không nêu tên cơ sở) |
| V058 | ngắn | mers-cov | MERS-CoV là gì, vì sao Bộ Y tế cảnh báo (VN chưa có ca) |
| V059 | ngắn | nao-mo-cau | Viêm màng não do não mô cầu: dấu hiệu ban xuất huyết |
| V060 | ngắn | rsv-o-tre | RSV ở trẻ nhỏ: khi nào cần đi khám |
| V061 | ngắn | cum-hay-cam-lanh | Cúm hay cảm lạnh: khác nhau thế nào |
| V062 | ngắn | ruou-methanol | Rượu giả methanol: vì sao gây mù và tử vong (mùa Tết) |
| V063 | ngắn | gout | Gout: tinh thể urat trong khớp (ăn nhậu Tết) |
| V064 | ngắn | dau-nua-dau | Đau nửa đầu (migraine) |
| V065 | ngắn | thieu-mau-thieu-sat | Thiếu máu thiếu sắt |
| V066 | ngắn | tam-soat-ung-thu-co-tu-cung | Tầm soát ung thư cổ tử cung (Pap, xét nghiệm HPV) |
| V067 | dài 16:9 | sot-xuat-huyet | Sốt xuất huyết (đang cao ở phía Nam) |
| V068 | dài 16:9 | roi-loan-mo-mau | Rối loạn mỡ máu (cholesterol) |
| V069 | dài 16:9 | ung-thu-phoi | Ung thư phổi |

## Giai đoạn

1. Nguồn + kịch bản + `anh.json` + `post.json` + đọc giọng (3 agent song song, mỗi video một worktree `.worktrees/v0xx`, nhánh `feat/video-v0xx-<slug>`, cherry-pick bộ công cụ khuôn lai từ commit 3ef2d52 + `video/gia-anh.json` của nhánh V056).
2. Vẽ ảnh: một lần chạy cho cả 13 video (cần chủ kênh bấm duyệt `.env`). Trần 2 USD/video.
3. Dựng + render tuần tự (khoá GPU), kiểm tra, tự đánh giá; bản xem lên Bàn duyệt (video dài `wide: true`).
4. Báo cáo chi phí ảnh từng video.

## Tiêu chí xong

- 13 bản xem trên Bàn duyệt trước 11:00 27/12; mỗi video qua: thời lượng = tiếng, blackdetect 0, check:trong, kiem-moc-chu, chuyển động ≥ 2,2.
- Nguồn từng con số trong `NGUON.md`; ranh giới YMYL theo `docs/video-giong-dieu.md`; caption Facebook không nêu tên bác sĩ, không nêu tên người/cơ sở trong tin.
