---
name: mobile-delivery
language: vi
description: Đặt đồ ăn giao tận nơi bằng một câu — tự phát hiện ứng dụng giao đồ ăn trên máy, so sánh giá và phí của cùng một món, lọc cửa hàng theo điểm đánh giá, lượt bán và đánh giá xấu, đưa ra gợi ý rồi đặt đến trước bước thanh toán. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải khi người dùng nói muốn đặt đồ ăn mà có thể không nêu ứng dụng hay cửa hàng. Bao gồm phát hiện nền tảng, so giá cùng món cùng địa chỉ, sàng lọc đánh giá, xác nhận địa chỉ và trả lại bước thanh toán cho người dùng.
---

# Đặt đồ ăn bằng một câu

Đặt đồ ăn trông đơn giản, nhưng khó nhất là phần **quyết định**: nền tảng nào, cửa hàng nào, món nào, có đáng tiền không. Kỹ năng này biến quyết định thành một thuật toán cố định để tránh kiểu "mở đại một cửa hàng, vừa đắt vừa dở".

## Dành cho ai

- Người muốn đặt đồ ăn trên nền tảng giao hàng và dừng lại trước bước thanh toán.
- Người không nói rõ nền tảng hay cửa hàng, cần lựa chọn có căn cứ thay vì mở ứng dụng đầu tiên.
- Tác vụ cần so sánh giá, phí giao, khuyến mãi và thời gian giao cho cùng một món, cùng một địa chỉ.

## Các màn hình chính

- Trang chủ: vị trí và ô tìm kiếm; danh mục đồ ăn/siêu thị/thuốc; danh sách cửa hàng gần đây kèm tên, điểm, lượt bán, thời gian giao và giá tối thiểu.
- Tìm kiếm: nhập món hoặc tên cửa hàng → kết quả chia thành món và cửa hàng.
- Trang cửa hàng: điểm, lượt bán, phí giao, mục đánh giá (có bộ lọc đánh giá xấu), danh mục thực đơn và nút thêm vào giỏ.
- Giỏ hàng và thanh toán: địa chỉ, thời gian, ghi chú, ưu đãi và số tiền thực trả.
- Xác nhận đơn, trang thanh toán và mục "Đơn của tôi" để xem lại đơn cũ.

## Quy trình chính

1. **Phân tích yêu cầu.** Trích loại món, tên cửa hàng, số lượng, khẩu vị hoặc món kiêng, ngân sách, thời gian giao và địa chỉ; thiếu thì chỉ hỏi một câu quan trọng nhất, còn địa chỉ thì dùng địa chỉ đã lưu và để người dùng xác nhận ở trang thanh toán.
2. **Phát hiện nền tảng.** Dùng `apps` tra các từ khóa giao đồ ăn; một kết quả thì dùng luôn, nhiều kết quả thì so sánh chứ không mặc định mở ứng dụng đầu tiên; chưa cài ứng dụng nào thì dùng mini program trong ví điện tử hoặc báo người dùng cần cài.
3. **So sánh nền tảng** với cùng món, cùng địa chỉ: lần dùng gần nhất, tiền thực trả, phí giao và đóng gói, ưu đãi, thời gian giao dự kiến, điểm cửa hàng và lượt bán; tính điểm tổng hợp theo giá 0,4 + điểm 0,3 + thời gian 0,2 + độ quen thuộc 0,1.
4. **Chọn cửa hàng.** Giữ cửa hàng điểm từ 4,6 trở lên và tỉ lệ hài lòng từ 95% trở lên; đọc đánh giá xấu của 30 ngày gần nhất, loại ngay cửa hàng có đánh giá về an toàn thực phẩm và loại khi có từ 3 đánh giá nặng cùng loại; so "thực trả trên mỗi phần" và cân nhắc giá tối thiểu cộng phí giao.
5. **Gửi bảng so sánh cho người dùng trước.** Chỉ tự chọn khi người dùng nói "bạn quyết đi"; kèm một gợi ý chính và một phương án dự phòng.
6. **Thêm vào giỏ và thanh toán.** Chọn đúng món và tùy chọn, kiểm tra số lượng, xác nhận địa chỉ, người nhận, thời gian và ghi chú; kiểm tra số tiền thực trả không vượt ngân sách và ưu đãi đã được áp dụng.
7. **Dừng trước nút "Gửi đơn".** Gửi tóm tắt đơn cho người dùng xác nhận, không tự gửi.
8. **Sau khi người dùng thanh toán**, quay lại danh sách đơn để kiểm tra trạng thái và báo cáo lại.

## Cách xác minh thành công

- Việc chọn nền tảng có căn cứ từ bảng so sánh và lần dùng gần nhất, không phải mở ngẫu nhiên ứng dụng đầu tiên.
- Cửa hàng đạt điểm từ 4,6 trở lên, tỉ lệ hài lòng từ 95% trở lên và không có đánh giá xấu về an toàn thực phẩm trong 30 ngày.
- Trang thanh toán hiển thị đúng món, số lượng, địa chỉ và số tiền thực trả như người dùng đã xác nhận.
- **Thanh toán không do AI thực hiện**: quy trình dừng trước bước trả tiền và trả lại cho người dùng.

## Khôi phục khi lỗi

- Sai vị trí hoặc địa chỉ: quay lại trang thanh toán để sửa, hoặc nhờ người dùng xác nhận địa chỉ mặc định.
- Món bị gỡ hoặc hết hàng: chọn món thay thế trong cùng cửa hàng, hoặc đổi cửa hàng theo bảng so sánh.
- Ưu đãi không dùng được: tính lại số tiền thực trả, nếu vượt ngân sách thì quay về danh sách ứng viên.
- Ứng dụng yêu cầu đăng nhập hoặc mã xác minh: bàn giao cho người dùng.
- Thanh toán thất bại: không đặt lại đơn, để người dùng kiểm tra phương thức thanh toán.

## Ranh giới an toàn

Thanh toán, thanh toán không nhập mật khẩu và đăng ký hội viên luôn trả lại cho người dùng. Đổi địa chỉ, đổi số điện thoại hoặc thêm địa chỉ mới phải xác nhận trước. Không đọc to và không ghi lại số điện thoại, số nhà hay thông tin riêng tư. Không bấm "Đặt lại đơn" để đặt luôn mà chưa kiểm tra giá và địa chỉ. Ngân sách và thời gian của người dùng được ưu tiên; không tự đặt khi vượt ngân sách.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung, xử lý hộp thoại bật lên và quy tắc khôi phục.
- `mobile-goal` — điều phối mục tiêu một câu quanh kỹ năng này.
- `mobile-checkin`, `mobile-alarm`, `mobile-transfer` — các tác vụ một câu khác dùng chung quy tắc.
