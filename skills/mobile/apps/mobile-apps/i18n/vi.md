---
name: mobile-apps
language: vi
description: Sổ tay cho các ứng dụng còn lại và năng lực hệ thống trên điện thoại — Alipay, Amap, cài đặt hệ thống, camera và thư viện ảnh, cùng báo thức, hẹn giờ, lịch, gọi điện, nháp SMS, chia sẻ, chỉ đường và clipboard. Nội dung gồm lối vào, công thức chỉ đọc, phím tắt ưu tiên intent và ranh giới về quyền riêng tư, thanh toán. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải khi người dùng muốn làm việc với ứng dụng khác ngoài WeChat, Douyin hay vé tàu, hoặc với năng lực hệ thống như báo thức, mục lịch, bảng chia sẻ hay chỉ đường. Thanh toán, thay đổi cài đặt hệ thống và gửi ảnh chụp được trả lại cho người dùng.
---

# Ứng dụng khác và năng lực hệ thống

Đọc `mobile-control` trước; kỹ năng này chỉ bổ sung lối vào và ranh giới cho các ứng dụng còn lại và hệ thống.

## Dành cho ai

- Người dùng cần đọc hóa đơn, xem tuyến đường, kiểm tra một cài đặt hoặc thực hiện một hành động hệ thống.
- Tác vụ chạm tới Alipay, Amap, cài đặt, camera hoặc thư viện ảnh nhưng phải giữ ở chế độ chỉ đọc.
- Yêu cầu phục vụ tốt hơn bằng intent thay vì chạm qua giao diện.

## Các màn hình chính

- Trang chủ Alipay: quét mã, mã thanh toán, hóa đơn, thẻ số dư và lối vào chuyển khoản.
- Trang chủ Amap: ô tìm kiếm, chế độ di chuyển, tóm tắt tuyến đường kèm thời gian và quãng đường, nút bắt đầu dẫn đường.
- Cài đặt: pin, bộ nhớ, giới thiệu điện thoại, mạng, danh sách ứng dụng và quyền, trợ năng, tùy chọn nhà phát triển.
- Camera và thư viện ảnh: nút chụp và lưới ảnh.
- Hộp thoại hệ thống: xác nhận khởi chạy, bộ chọn ứng dụng, yêu cầu quyền, bảng chia sẻ.

## Quy trình chính

1. **Mở theo tên hoặc mã gói.** Dùng `open` với tên ứng dụng hoặc mã gói, và dùng `apps` để tra mã gói khi tên chưa rõ.
2. **Chọn đường ngắn nhất cho tác vụ hệ thống.** Dùng intent cho báo thức, hẹn giờ, sự kiện lịch, gọi điện, nháp SMS, chia sẻ, chỉ đường và trang cài đặt thay vì chạm qua ứng dụng.
3. **Chỉ đọc hóa đơn và số dư.** Trong Alipay, mở Hóa đơn và đọc thời gian, người bán, số tiền; đọc thẻ số dư mà không chuyển khoản gì.
4. **Xem tuyến đường mà không bắt đầu.** Trong Amap, tìm điểm đến, chọn chế độ và đọc thời gian, quãng đường dự kiến; trả quyết định bắt đầu dẫn đường cho người dùng.
5. **Kiểm tra cài đặt ở chế độ chỉ đọc.** Đọc pin, bộ nhớ, phiên bản và trạng thái kết nối; đổi công tắc hoặc xóa dữ liệu cần xác nhận hoặc bàn giao.
6. **Cẩn thận với camera và thư viện ảnh.** Xác nhận mục đích trước khi chụp, chỉ đọc những ảnh người dùng nêu tên, và không gửi hay xóa ảnh nếu chưa xác nhận.
7. **Dùng intent cho nội dung được tạo ra.** Sự kiện lịch, nháp SMS, lượt chia sẻ và lệnh dẫn đường đều để người dùng quyết định bước gửi hoặc bắt đầu cuối cùng.
8. **Xác minh từng bước.** Đọc lại màn hình sau mỗi thao tác và xác nhận trang hoặc trường đích thực sự đã xuất hiện.
9. **Báo cáo kèm bằng chứng.** Nêu ứng dụng, trang, giá trị đã đọc và những gì chưa làm.

## Cách xác minh thành công

- Đọc thành công khi hàng hóa đơn, con số số dư, tóm tắt tuyến đường hoặc giá trị cài đặt hiển thị rõ trên màn hình.
- Intent thành công khi ứng dụng đích mở ra với nội dung điền sẵn như mong đợi và người dùng vẫn giữ bước xác nhận cuối.
- Đọc cài đặt thành công khi trạng thái hiện tại đọc được và không bị thay đổi.
- Không gửi, trả tiền, chụp hay xóa gì ngoài yêu cầu rõ ràng của người dùng.

## Khôi phục khi lỗi

- Không tìm thấy lối vào: cuộn, dùng tìm kiếm trong ứng dụng hoặc mở trang tương ứng bằng intent.
- Trang tải chậm: đợi hai giây và đọc lại; không chạm lặp lại.
- Hộp thoại xin quyền xuất hiện: chỉ cho phép khi tác vụ cần, ngược lại trả lại cho người dùng.
- Màn hình mật khẩu thanh toán hoặc xác minh xuất hiện: dừng ngay và bàn giao.
- Mở ứng dụng xong ra nhầm trang: về màn hình chính và dùng lại lối vào đã nêu tên.

## Ranh giới an toàn

Trả lại cho người dùng: thanh toán, chuyển khoản, chia hóa đơn, nạp tiền, sản phẩm tài chính, gọi xe và mua vé, bắt đầu dẫn đường, ủy quyền đăng nhập bên thứ ba, thay đổi cài đặt hệ thống, gỡ ứng dụng, cấp quyền trợ năng hoặc nhà phát triển và cài từ nguồn không rõ. Không bao giờ chụp màn hình hay gửi trang có giấy tờ tùy thân, thẻ ngân hàng, mã xác minh hoặc địa chỉ nhà.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp tổng quát, ma trận khôi phục và bảng intent.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306` — sổ tay riêng của từng ứng dụng.
