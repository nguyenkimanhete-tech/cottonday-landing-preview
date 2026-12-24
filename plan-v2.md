# Cottonday V2 | Landing page đầy đủ

1. Hero lấy ánh sáng cong từ mẫu Reuno UI, hòa ảnh bộ sản phẩm vào nền lavender pha hồng. Bricolage Grotesque cho tiêu đề, Fraunces Italic cho điểm nhấn và Be Vietnam Pro cho phần đọc.
2. Đổi bốn card thành danh sách đánh số cạnh ảnh dọc. Dùng tạm ảnh bàn tay nâng hoa. Ảnh thay thế dự kiến 1200 × 1500, người phụ nữ trong ánh sáng buổi sáng, nền kem, chủ thể ở giữa để cắt ảnh ngang trên điện thoại.
3. Đặt ba ảnh cận cảnh cạnh nhau, tách tiêu đề, lợi ích và thành phần. Mỗi ảnh dẫn về sản phẩm trong bản gốc.
4. Kiểm tra font, ngắt dòng, chiều rộng, giảm chuyển động và liên kết ở desktop và mobile. Duyệt trước khi mở rộng ra phần còn lại.

## Bản duyệt 6 section

Phần 4 cho chọn sản phẩm theo nhu cầu. Phần 5 và 6 giới thiệu Snow Lotus Pad và Ginseng Pad.

V2 hiện có đầy đủ bốn sản phẩm, video review, FAQ, form mua lẻ hoặc combo, chính sách bảo mật và liên hệ. Ảnh thành phần thảo mộc nằm trong bộ ảnh cuộn của sản phẩm. Ảnh bao bì giữ nguyên màu và độ đục, không hòa màu với nền.

Chạy `node build-v2.cjs` để dựng lại từ `v2-template.html` và nội dung đã duyệt trong `original.html`. Chạy `node validate-v2.cjs` để kiểm tra. `index.html` và `preview-v2.html` cùng chứa bản đầy đủ. Chạy `node build-pages.cjs ../cottonday-pages` với thư mục đích chưa tồn tại để xuất bản static. Bản trước được giữ ở `original.html`. Form chưa kết nối nơi nhận đơn và không gửi hoặc lưu dữ liệu khi chưa có endpoint.
