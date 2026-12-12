---
name: mobile-transfer
language: vi
description: Chuyển nội dung giữa các ứng dụng bằng sao chép và dán, bảng chia sẻ của hệ thống, chuyển tiếp và đọc ghi bộ nhớ tạm. Nội dung nguồn được kiểm trước và người nhận được xác nhận trước khi gửi, nên không rơi nhầm chỗ.
whenToUse: Nạp khi cần chuyển văn bản, liên kết, ảnh hay tệp từ ứng dụng này sang ứng dụng khác, ví dụ liên kết từ [app] vào cuộc trò chuyện, tệp từ chat lên lưu trữ đám mây, hay một đoạn văn vào ghi chú. Không dùng cho thanh toán, mã đăng nhập hay nội dung người dùng chưa đồng ý chia sẻ.
---

# Chuyển nội dung giữa các ứng dụng

Chuyển nội dung trông như một thao tác nhưng có ba đường đi, chọn sai sẽ tốn nhiều bước và một lần gửi rủi ro.

## Dành cho ai

- Người muốn chuyển liên kết, ảnh hay tệp giữa các ứng dụng mà không gõ lại.
- Việc có nội dung nguồn dài, có định dạng, hoặc dễ bị cắt cụt.
- Người cần xác nhận đúng cuộc trò chuyện trước khi nội dung rời khỏi điện thoại.

## Các màn hình chính

- Bảng chia sẻ hệ thống, mở từ cạnh dưới với tiêu đề chia sẻ, hàng đầu là ứng dụng gần đây, bên dưới nhóm theo ứng dụng.
- Ứng dụng nguồn, nơi nội dung được chọn bằng nhấn giữ hoặc bằng thao tác sao chép hay chia sẻ.
- Bộ nhớ tạm, đọc và ghi văn bản qua `mcp__phone__clipboard`.
- Ô nhập của đích đến, như khung chat, trình soạn ghi chú hay trang tải lên đám mây.

## Quy trình chính

1. **Chọn đường đi.** Văn bản thuần đi bằng sao chép và dán, ảnh và tệp đi bằng bảng chia sẻ, cả cuộc trò chuyện đi bằng chuyển tiếp.
2. **Chắc chắn nguồn có thật.** Đọc màn hình nguồn trước; nếu văn bản bị cắt hoặc ảnh chỉ là khung chờ thì dừng lại.
3. **Lấy nội dung.** Chọn văn bản hoặc nhấn giữ mục rồi bấm sao chép, hoặc mở bảng chia sẻ.
4. **Đọc lại bộ nhớ tạm.** Truy vấn lại và xác nhận không mất chữ, không mất xuống dòng.
5. **Kiểm nhanh nội dung.** Liên kết phải bắt đầu đúng giao thức, ảnh phải khớp ảnh thu nhỏ đã thống nhất, tệp phải hiện đúng tên.
6. **Chuyển sang đích.** Về màn hình chính, mở ứng dụng đích và vào đúng cuộc trò chuyện hoặc thư mục.
7. **Đặt nội dung.** Dán vào ô nhập, hoặc chọn ứng dụng đích trong bảng chia sẻ rồi xác nhận người nhận tại đó.
8. **Đối chiếu người nhận.** So tên trên trang thông tin trò chuyện hoặc đường dẫn thư mục, đừng chỉ nhìn tiêu đề.
9. **Gửi hoặc lưu một lần.** Thực hiện đúng một thao tác xác nhận rồi dừng.
10. **Xác minh và dọn.** So nội dung ở đích với nguồn, và nếu là nội dung nhạy cảm thì xóa bộ nhớ tạm.

## Cách xác minh thành công

- Văn bản trong ô nhập hoặc bong bóng khớp với nguồn từng chữ, trừ khoảng trắng do tự sửa của hệ thống.
- Ảnh hay tệp hiện ảnh thu nhỏ hoặc tên tệp ở đích, không có biểu tượng lỗi đỏ.
- Đúng người nhận và không cuộc trò chuyện nào khác nhận được nội dung.

## Khôi phục khi lỗi

- Bộ nhớ tạm trống hoặc sai: sao chép lại, và nếu hệ thống chặn đọc nền thì quay về ứng dụng nguồn trước.
- Bảng chia sẻ thiếu ứng dụng đích: chuyển sang sao chép và dán, hoặc mở sẵn trang đích trong ứng dụng đó.
- Định dạng bị vỡ thành văn bản giàu định dạng hoặc thẻ liên kết: dán dạng văn bản thuần hoặc gửi thành nhiều phần.
- Nhầm người nhận: dừng ngay, không tự thu hồi hay xóa, trả quyết định lại cho người dùng.
- Tệp lớn không gửi được: báo giới hạn dung lượng và đề xuất bản nhỏ hơn hoặc kênh khác.

## Ranh giới an toàn

- Lịch sử trò chuyện, giấy tờ, hóa đơn và mã xác minh không bao giờ sang ứng dụng bên thứ ba.
- Nội dung chuẩn bị đưa vào nhóm, bài đăng công khai hay nền tảng ngoài phải cho người dùng xem trước.
- Liên hệ hoặc nhóm trùng tên được liệt kê thành lựa chọn trước khi gửi.
- Mọi lần chuyển có dữ liệu thanh toán hoặc thông tin đăng nhập đều dừng ngay.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung và quy tắc khôi phục.
- `mobile-goal` — tầng điều phối dẫn tới kỹ năng này.
- `mobile-wechat`, `mobile-note`, `mobile-file` — những đích thường gặp của một lần chuyển nội dung.
