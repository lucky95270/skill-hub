---
name: mobile-12306
language: vi
description: Sổ tay đầy đủ để điều khiển ứng dụng đường sắt 12306 — thẻ tìm kiếm ở trang chủ, chọn ga và ngày, đọc thẻ chuyến tàu với giờ, thời gian chạy, tình trạng chỗ và giá, mục đơn hàng, mua vé đến bước gửi đi, và ranh giới quanh đổi vé, hoàn vé và danh sách chờ. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải khi người dùng muốn tra chuyến tàu, giờ chạy, tình trạng chỗ, giá hoặc đơn hàng trên điện thoại, hoặc muốn mua vé trong khi thanh toán vẫn do người dùng thực hiện. Đăng nhập, thanh toán, đổi lịch, hoàn vé và danh sách chờ được trả lại.
---

# Điều khiển 12306 chính xác

Gói ứng dụng là `com.MobileTicket`. Tìm kiếm và đọc thông tin dùng được mà không cần đăng nhập, và ứng dụng có thể đã đăng nhập sẵn trên máy.

## Dành cho ai

- Người dùng muốn giờ tàu và tình trạng chỗ được đọc chính xác, không cần ảnh chụp màn hình.
- Người đang lên kế hoạch đi lại cần so sánh các lựa chọn theo một ngày và một cặp ga cụ thể.
- Yêu cầu mua vé nên dừng ngay trước bước gửi đi, để thanh toán cho người dùng.

## Các màn hình chính

- Trang chủ: các tab loại vé, thẻ tìm kiếm với nút ga đi, ga đến và nút đảo chiều, nút ngày, ô chọn vé sinh viên và nút tìm kiếm.
- Bộ chọn ga: danh sách thành phố và ga để chọn theo văn bản trên màn hình.
- Bộ chọn ngày: danh sách lịch, trong đó ngày chưa mở bán được đánh dấu là chưa bán.
- Kết quả tìm kiếm: tiêu đề `ga đi <> ga đến`, dải ngày, nhãn tàu thẳng và trung chuyển, bộ lọc và các thẻ chuyến tàu.
- Thẻ chuyến tàu: số hiệu và giờ tàu, ga đi và ga đến, thời gian chạy, và một dòng riêng cho giá và tình trạng chỗ.
- Đơn hàng: các mục chưa thanh toán, đã thanh toán, danh sách chờ, đã giữ chỗ, vé cá nhân và loại đơn khác.

## Quy trình chính

1. **Đặt ga đi và ga đến.** Chạm nút ga đi, chọn ga trong danh sách theo văn bản, làm tương tự với ga đến, và dùng nút đảo chiều nếu ngược hướng.
2. **Đặt ngày.** Chạm nút ngày, chọn ngày đích trong lịch, tránh ngày đánh dấu chưa mở bán, rồi đọc lại nút ngày ở trang chủ.
3. **Chạy tìm kiếm.** Chạm tìm kiếm và kiểm tra tiêu đề kết quả hiển thị đúng cặp ga cùng dải ngày hiển thị đúng ngày đích.
4. **Đọc thẻ chuyến tàu đúng cách.** Số hiệu và giờ tàu có thể bị tách bởi dấu cách trong văn bản trợ năng; ghép chúng lại để khôi phục số hiệu thật, rồi đọc giờ đi, giờ đến và thời gian chạy.
5. **Đọc giá và tình trạng chỗ.** Dòng thứ hai chứa giá khởi điểm và tình trạng chỗ từng loại, gồm số chỗ còn lại; báo riêng từng hạng ghế.
6. **Lọc khi cần.** Dùng nhãn tàu thẳng hoặc trung chuyển và bộ lọc chỉ tàu cao tốc, chỉ tàu thường hoặc chỉ còn chỗ, rồi đọc lại danh sách.
7. **Đọc đơn hàng.** Mở tab đơn hàng và mục đơn vé tàu, đọc tàu, ngày, chỗ và trạng thái, không thay đổi gì.
8. **Mua đến bước gửi đi.** Mở một chuyến, chọn hạng ghế và hành khách, rồi dừng trước khi gửi; liệt kê tàu, ngày, hạng ghế, hành khách và số tiền để người dùng xác nhận.
9. **Không bao giờ thanh toán.** Không trả tiền, không nhập mật khẩu thanh toán, không quét mã, không lưu thẻ; người dùng tự hoàn tất thanh toán sau khi xác nhận.

## Cách xác minh thành công

- Tìm kiếm thành công khi tiêu đề hiển thị đúng cặp ga, ngày đích đang chọn và các thẻ chuyến tàu có giờ đi như mong đợi xuất hiện.
- Đọc thành công khi mọi trường báo cáo đều từ màn hình: số hiệu, ga, giờ, thời gian chạy, hạng ghế, số chỗ còn lại và giá.
- Đọc đơn hàng thành công khi trang danh mục liệt kê các mục kèm tàu, ngày và trạng thái.
- Quy trình mua hoàn tất khi đã chọn tàu, hạng ghế và hành khách, được dừng trước bước gửi và số tiền đã được báo lại.

## Khôi phục khi lỗi

- Lỡ chạm biểu ngữ hoặc quảng cáo ở trang chủ: về trang chủ và làm lại tìm kiếm.
- Kết quả trống: chờ tải và đọc lại; nếu vẫn trống, quay lại và đổi ngày.
- Lỡ chạm nút danh sách chờ: quay lại ngay và không vào quy trình đó.
- Yêu cầu đăng nhập hoặc mã xác minh: bàn giao cho người dùng.
- Tên ga trùng lặp giữa các thành phố: chọn theo đúng cách người dùng nói và đọc lại tên ga trên màn hình.
- Số hiệu tàu hiện thành các chữ số rời: ghép các khoảng trắng trước khi báo; không bao giờ đoán số hiệu.

## Ranh giới an toàn

Trả lại cho người dùng: đăng nhập, mã xác minh, thanh toán, đổi lịch, hoàn vé và đặt danh sách chờ, vì chúng thay đổi tiền hoặc hành trình. Đọc kết quả tìm kiếm và đơn hàng thì được phép; gửi đi, thanh toán, hủy và thay đổi thì không. Không bao giờ lưu thẻ ngân hàng hay nhập mật khẩu thanh toán.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp tổng quát và cách xử lý hộp thoại bật lên.
- `mobile-start` — lộ trình học có luyện đọc dữ liệu tàu.
- `mobile-apps` — năng lực hệ thống như lịch và chỉ đường cho chuyến đi.
