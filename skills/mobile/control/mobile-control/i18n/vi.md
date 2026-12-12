---
name: mobile-control
language: vi
description: Sổ tay vận hành tổng quát để điều khiển điện thoại chính xác — vòng lặp đọc, nhận diện, định vị, thao tác, xác minh, thoát; kế hoạch nhiều bước dạng run; ma trận xử lý hộp thoại bật lên và khôi phục; quy tắc cho hành động nhạy cảm; phím tắt intent và cách mở rộng thư viện lệnh. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải trước mọi tác vụ dùng công cụ điện thoại để mở, chạm, gõ, cuộn, đọc hoặc chạy quy trình nhiều bước trên bất kỳ ứng dụng nào. Sau đó thêm kỹ năng riêng cho ứng dụng như WeChat, Douyin, vé tàu hoặc ứng dụng khác.
---

# Điều khiển điện thoại chính xác (quy tắc chung)

Công cụ điện thoại trả về văn bản, không phải video. Những gì bản đọc màn hình hiển thị là tất cả những gì trợ lý có thể dựa vào, nên mọi tác vụ đều theo cùng một vòng lặp: đọc, nhận diện trang, định vị phần tử, thao tác, xác minh và để điện thoại ở trạng thái sạch.

## Dành cho ai

- Người dùng nhờ trợ lý vận hành ứng dụng thay vì mô tả nó.
- Mọi tác vụ liên quan đến chạm, gõ, cuộn, đọc danh sách dài hoặc dùng nhiều ứng dụng liên tiếp.
- Tình huống một cú chạm sai có thể gửi, xóa hoặc trả tiền, nên cần kiểm tra an toàn trước khi thao tác.

## Các màn hình chính

- Bản đọc màn hình: số màn hình, danh sách phần tử được đánh số, `+` cho mục đã thay đổi, `⚠` cho mục rủi ro.
- Trang đích: tiêu đề, thanh tab, các hàng danh sách và phần tử xác nhận trang.
- Lớp hộp thoại: xác nhận khởi chạy, bộ chọn ứng dụng, yêu cầu quyền, biểu ngữ cập nhật hoặc quảng cáo.
- Bằng chứng kết quả: bong bóng mới, nhãn đã đổi, bộ đếm đã cập nhật hoặc danh sách đã tải cho thấy thao tác đã thành công.

## Quy trình chính

1. **Đọc màn hình.** Gọi `screen` và ghi lại tên ứng dụng, tiêu đề trang và tab đang hoạt động để nhận diện lớp giao diện.
2. **Nhận diện trang.** Xác nhận phần tử đích có trên trang hiện tại; nếu không, tìm lối vào bằng cách cuộn, quay lại hoặc tìm kiếm.
3. **Định vị phần tử.** Khớp chính xác văn bản hoặc mô tả; khi trùng lặp, dùng bộ chọn `run` kết hợp văn bản, vai trò, vùng chứa và chỉ số.
4. **Thao tác một lần.** Dùng một bước `tap`, `type`, `scroll` hoặc `key` duy nhất; với chuỗi có thể dự đoán, gửi một kế hoạch `run` kèm `expect` cho mỗi bước.
5. **Xác minh.** Đọc lại màn hình và xác nhận trang, bong bóng, danh sách hoặc ô nhập thực sự đã thay đổi; thông báo "đã gửi" không phải là thành công.
6. **Thoát gọn.** Quay về trang của người dùng hoặc màn hình chính, xóa phần đang gõ dở và bản nháp, rồi báo cáo bằng chứng.
7. **Thu thập danh sách dài trong một lần gọi.** Dùng `collect` cho dữ liệu danh sách thay vì cuộn nhiều lần; cách này tiết kiệm ngữ cảnh và tránh lệch vị trí.
8. **Ưu tiên intent hệ thống.** Với báo thức, hẹn giờ, lịch, gọi điện, nháp SMS, chia sẻ, chỉ đường và trang cài đặt, dùng intent thay vì chạm qua ứng dụng.
9. **Báo cáo theo ba phần.** Nêu đối tượng, hành động và bằng chứng: ai hoặc mục nào, đã làm gì, và văn bản, thời gian hay con số nhìn thấy trên màn hình.

## Cách xác minh thành công

- Màn hình sau thao tác khác đi đúng như mong đợi, được đọc lại chứ không phải suy đoán.
- Danh tính được kiểm tra trên trang ổn định, không dựa vào tiêu đề có thể lỗi phông hay vị trí hàng đã nhớ.
- Bằng chứng cụ thể: văn bản trên trang, dấu thời gian, giá trị bộ đếm hoặc độ dài danh sách; tránh "chắc là" và "có lẽ".
- Không gõ, gửi hay thay đổi gì ngoài yêu cầu của người dùng và không để lại bản nháp.

## Khôi phục khi lỗi

- Màn hình đen hoặc không có phần tử: nhấn quay lại một hai lần, rồi về màn hình chính và mở lại; nếu vẫn đen, bàn giao cho người dùng.
- Báo "ứng dụng này ẩn nội dung trợ năng": đợi hai giây và đọc lại; sau hai lần đọc thất bại, bàn giao.
- Chạm không có tác dụng: kiểm tra xem hộp thoại bật lên có che mục tiêu không; tuyệt đối không chạm lặp lại.
- Mở ứng dụng xong ra nhầm trang: dùng tab dưới cùng hoặc phím quay lại cho đến khi màn hình chính hiện ra.
- Lỡ chạm vào hành động nhạy cảm: dừng ngay, đọc màn hình để xem tác động, báo người dùng và không âm thầm hoàn tác hay gửi lại.
- Điện thoại đang bận phiên khác: thử lại một lần sau 20 giây; nếu vẫn lỗi, chờ người dùng hoặc dừng.
- Dùng tọa độ là biện pháp cuối: dùng điểm ảnh từ ảnh chụp màn hình mới nhất, không dùng vị trí đã nhớ.

## Ranh giới an toàn

Xác nhận hoặc bàn giao khi thanh toán, chuyển khoản, lì xì, mã thanh toán, mật khẩu, mã xác minh, đăng nhập, kiểm tra danh tính, xóa chat hay tệp, chặn hoặc báo cáo, đăng công khai, nhắn người không chắc chắn, chia sẻ vị trí, gọi điện, cài ứng dụng lạ, đổi cài đặt hệ thống và cấp quyền trợ năng hoặc tùy chọn nhà phát triển.

Quy tắc rất đơn giản: đọc khi có thể, xác nhận thay vì đoán, và bàn giao thay vì làm thay người dùng. Giao diện ứng dụng của chính trợ lý là chỉ đọc và công cụ không thể vận hành nó.

## Kỹ năng liên quan

- `mobile-start` — lộ trình học dạy vòng lặp này từ con số không.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — bản đồ trang và ranh giới riêng từng ứng dụng.
