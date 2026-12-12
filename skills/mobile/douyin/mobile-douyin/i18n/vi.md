---
name: mobile-douyin
language: vi
description: Sổ tay đầy đủ để điều khiển Douyin bằng các bước chính xác — bản đồ trang video, trang chủ, tìm kiếm và bình luận; cách đọc dữ liệu của một video; quy trình thích và lưu; khôi phục khi màn hình đen hoặc bị bàn phím chặn; và ranh giới quanh bình luận, theo dõi, đăng tải và quà tặng livestream. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải khi người dùng muốn tìm video, đọc chú thích, tác giả và lượt tương tác của một video, đọc bình luận, thích hoặc lưu, hay xem hồ sơ hoặc tin nhắn trên điện thoại. Tương tác công khai và hành động trả tiền được trả lại cho người dùng.
---

# Điều khiển Douyin chính xác

Gói ứng dụng là `com.ss.android.ugc.aweme`. Ứng dụng mở ở bảng tin video Dành cho bạn, đây là màn hình gốc của gần như mọi quy trình.

## Dành cho ai

- Người dùng muốn một video được tìm, đọc hoặc lưu mà không phải tự thao tác.
- Tác vụ nghiên cứu chỉ đọc: chú thích, tác giả và số lượt thích, bình luận, lưu, chia sẻ.
- Tình huống cần xác nhận trước khi thích, theo dõi hoặc bình luận công khai.

## Các màn hình chính

- Bảng tin Dành cho bạn: dải chủ đề phía trên, tìm kiếm và menu bên, các tab dưới cùng Trang chủ, Bạn bè, Tạo, Tin nhắn, Tôi.
- Trang video: nút tác giả, chú thích kèm hashtag, số lượt thích, bình luận, lưu, chia sẻ kèm nhãn trạng thái, nhạc, toàn màn hình, tạm dừng.
- Trang tìm kiếm: quay lại, quét, ô nhập có gợi ý, tìm kiếm thịnh hành, lịch sử, gợi ý.
- Ô nhập tìm kiếm: một cái bẫy đã biết, bàn phím có thể để lại 0 phần tử đọc được.
- Trang bình luận: các hàng bình luận kèm nội dung và số lượt thích, tổng số, ô nhập.
- Hồ sơ và tin nhắn: ảnh đại diện, tiểu sử, các tab, và thông báo tương tác, tin nhắn riêng, hệ thống.

## Quy trình chính

1. **Mở ứng dụng.** Khởi chạy Douyin bằng `open`, xác nhận hộp nhắc khởi chạy và kiểm tra tab Trang chủ đang được chọn cùng các phần tử video đọc được.
2. **Đọc video hiện tại.** Từ một bản đọc màn hình, lấy chú thích, tác giả, số lượt thích, bình luận, lưu, chia sẻ và tên nhạc, rồi báo cáo trên một dòng.
3. **Tìm kiếm một chủ đề.** Chạm Tìm kiếm, nhập từ khóa, gửi đi và coi kết quả là danh sách hàng video gồm tiêu đề, tác giả và số lượt thích.
4. **Xử lý bẫy tìm kiếm.** Nếu bàn phím làm trang không đọc được, đóng bàn phím bằng phím quay lại và đọc lại; sau đó quay lại hai lần về bảng tin và mở lại tìm kiếm; nếu vẫn đen, bàn giao thay vì chạm tọa độ.
5. **Mở một kết quả.** Chạm vào một hàng video và đọc trang video để xác nhận tác giả và chú thích đúng mục định xem.
6. **Thích hoặc lưu có xác minh.** Đọc tiêu đề và tác giả cho người dùng trước, chạm nút thích hoặc lưu, rồi xác nhận nhãn đã chuyển sang trạng thái đã chọn và số đếm tăng một.
7. **Chỉ đọc bình luận.** Mở trang bình luận, đọc các hàng đầu kèm số lượt thích và không đăng gì.
8. **Xem hồ sơ và tin nhắn ở chế độ chỉ đọc.** Mở Tôi để đọc hồ sơ, mở Tin nhắn để đọc thông báo; trả lời tin nhắn riêng là hành động gửi đi và cần xác nhận.
9. **Rời đi gọn gàng.** Quay lại bảng tin, không tạm dừng gì, và báo cáo đã đọc hoặc đã thay đổi gì kèm video và tác giả chính xác.

## Cách xác minh thành công

- Tìm kiếm thành công: các hàng kết quả khớp từ khóa xuất hiện và hàng được chọn mở đúng video định xem.
- Đọc thành công: chú thích, tác giả và mọi con số tương tác đều có mặt và chính xác.
- Thích hoặc lưu thành công: nhãn nút đổi sang đã chọn, số đếm thay đổi và lần đọc lại xác nhận cả hai.
- Khôi phục thành công: bảng tin đọc được trở lại với ít nhất một phần tử chạm được, không chỉ là màn hình đen.

## Khôi phục khi lỗi

- Trang nhập tìm kiếm đen hoặc 0 phần tử: đóng bàn phím bằng phím quay lại, về bảng tin rồi mở lại tìm kiếm.
- Ứng dụng mở ra màn hình đen: nhấn phím trang chủ rồi mở lại; nếu vẫn đen, trả lại cho người dùng.
- Trang bình luận trống: quay lại video rồi mở lại; nếu vẫn vậy, bàn giao.
- Video cứ tải mãi: đợi hai giây và đọc lại; không chạm lặp lại.
- Hộp thoại chế độ thanh thiếu niên, quyền hoặc cập nhật: đóng hoặc bỏ qua rồi quay lại bảng tin.
- Mở nhầm video: quay lại, không tương tác và chọn đúng hàng từ danh sách kết quả mới.

## Ranh giới an toàn

Trả lại cho người dùng: đăng bình luận, theo dõi tài khoản, tạo hoặc đăng video, phát trực tiếp, quà tặng và boa tiền trong livestream, mua hàng ở tab mua chung hoặc cửa hàng, tin nhắn riêng, sửa hồ sơ và chia sẻ sang ứng dụng khác. Thích và lưu ít rủi ro hơn nhưng vẫn được xác nhận trước, vì chúng hiển thị với người khác hoặc lưu lại trên tài khoản.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp tổng quát, xử lý hộp thoại bật lên và quy tắc khôi phục.
- `mobile-start` — lộ trình học dùng Douyin để luyện đọc chỉ đọc.
- `mobile-wechat`, `mobile-12306`, `mobile-apps` — ứng dụng khác dùng chung quy tắc điều khiển.
