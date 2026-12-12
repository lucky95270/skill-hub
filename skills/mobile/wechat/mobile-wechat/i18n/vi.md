---
name: mobile-wechat
language: vi
description: Sổ tay đầy đủ để điều khiển WeChat bằng các bước chính xác có kiểm chứng — bản đồ màn hình, cách xác minh danh tính khi tiêu đề bị lỗi phông, gửi tin nhắn văn bản, nhãn dán và ảnh, đọc hội thoại và số chưa đọc, nhóm và tìm kiếm, cùng chế độ chỉ đọc cho Moments và ranh giới quanh thanh toán. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải khi người dùng muốn gửi tin nhắn, đọc hội thoại chưa đọc, gửi nhãn dán hoặc ảnh, tìm một liên hệ, hoặc đọc Moments trên điện thoại. Luôn gồm bước xác minh danh tính và xử lý lỗi; thanh toán, đăng nhập và hành động công khai được trả lại cho người dùng.
---

# Điều khiển WeChat chính xác

Gói ứng dụng là `com.tencent.mm`. Màn hình chính có "Chats / Search / more" ở phía trên, danh sách hội thoại và bốn tab dưới cùng: Chats, Contacts, Discover, Me.

## Dành cho ai

- Người dùng muốn tin nhắn được gửi đi hoặc hội thoại được đọc mà không phải tự gõ.
- Mọi tác vụ mà gửi nhầm người sẽ tốn kém, nên phải xác minh danh tính trước.
- Yêu cầu chỉ đọc như số chưa đọc, tin nhắn gần đây hoặc xem Moments.

## Các màn hình chính

- Danh sách chat: `Chats(N)` trên tiêu đề, các hàng hội thoại có tên, thời gian, bản xem trước và huy hiệu đỏ hoặc dấu `[N tin nhắn]`/`[bản nháp]`.
- Tìm kiếm: ô nhập, tìm kiếm gần đây, các mục tính năng, liên hệ và lịch sử chat.
- Chat một-một: tiêu đề (có thể bị lỗi phông), tin nhắn, ô nhập, nút biểu tượng cảm xúc, nút "thêm" bị thu gọn.
- Trang thông tin hội thoại: tiêu đề đáng tin với tên thật và ảnh đại diện, tìm trong chat, ghim, hình nền, xóa lịch sử.
- Contacts, Discover và Me: danh sách liên hệ, mục Moments và kênh, dịch vụ và cài đặt.

## Quy trình chính

1. **Mở và chọn ứng dụng.** Khởi chạy WeChat bằng `open`; xử lý hộp xác nhận khởi chạy hoặc bộ chọn hai ứng dụng bằng cách chọn WeChat một lần, không đặt làm mặc định.
2. **Tìm người qua tìm kiếm.** Chạm Tìm kiếm, gõ tên ghi chú, dừng ở danh sách kết quả và ghi nhận hàng nào là liên hệ, nhóm hay lịch sử chat.
3. **Xác minh danh tính.** Mở hội thoại, chạm thêm rồi Thông tin hội thoại, đọc tên thật và ảnh đại diện ở đó; tuyệt đối không tin tiêu đề chat vì có thể hiện thành các chữ cái.
4. **Nhập tin nhắn.** Chạm ô nhập, gõ nội dung và đọc lại ô nhập để chắc chắn không bị tự động sửa.
5. **Gửi một lần.** Chạm nút gửi xuất hiện sau khi gõ; ưu tiên nút này hơn phím Enter để tránh nhập nhằng.
6. **Xác minh đã gửi.** Xác nhận có bong bóng gửi đi mới ở cuối danh sách, thời gian mới nhất, ô nhập trống và không có biểu tượng lỗi đỏ.
7. **Gửi nhãn dán.** Mở bảng biểu tượng cảm xúc, chuyển sang tab đã lưu hoặc tùy chỉnh, so hình với hình đã thống nhất, dừng trước khi chạm, rồi gửi và xác minh bong bóng.
8. **Chỉ đọc, không trả lời.** Với việc chưa đọc, đọc tên, thời gian và bản xem trước từng hàng; với chat dài dùng `collect`; không mở liên kết hay mini program.
9. **Rời đi gọn gàng.** Quay lại danh sách chat, xóa tìm kiếm không cần nữa và báo cáo đã đọc hoặc đã gửi gì kèm tên chính xác.

## Cách xác minh thành công

- Đúng người: tên trên trang thông tin hội thoại khớp và đây là chat một-một, không phải nhóm.
- Đúng nội dung: văn bản khớp từng từ, hoặc nhãn dán khớp hình đã thống nhất.
- Đúng việc gửi: có bong bóng mới phía gửi, dấu thời gian mới nhất, không có biểu tượng lỗi.
- Ô nhập sạch: nội dung trống, nút gửi đã biến mất và không còn bản nháp.

## Khôi phục khi lỗi

- Tiêu đề chat bị lỗi phông: không dùng nó; đi qua mục thêm rồi Thông tin hội thoại để đọc tên thật.
- Không tìm thấy liên hệ: thử tên ghi chú, biệt danh hoặc số điện thoại; nếu vẫn không khớp, hỏi người dùng.
- Gửi xong không có bong bóng mới: đọc màn hình để phân biệt đang gửi với gửi lỗi; không chạm lặp lại, lỗi thì trả lại cho người dùng.
- Lớp phủ "Đang gửi": đợi hai giây rồi đọc lại; không chạm.
- Bàn phím che nút gửi: đóng bàn phím bằng phím quay lại rồi chạm gửi.
- Lỡ mở nhầm nhóm: quay lại ngay và không gửi gì.
- Màn hình đen hoặc không có phần tử: quay về danh sách chat rồi mở lại; nếu vẫn vậy, bàn giao cho người dùng.

## Ranh giới an toàn

Trả lại cho người dùng: chuyển khoản, lì xì, mã thanh toán, quét mã để trả, mật khẩu thanh toán, chia sẻ vị trí, gọi thoại hoặc video, gửi tệp cho người không chắc chắn, đăng hoặc bình luận Moments, xóa tin nhắn, thu hồi tin nhắn, xóa lịch sử chat, đăng xuất hoặc đổi tài khoản, liên kết thẻ và ủy quyền đăng nhập bên thứ ba. Kết bạn, chấp nhận lời mời, chặn, báo cáo và xóa bạn cũng do người dùng quyết định.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp tổng quát, hộp thoại bật lên và quy tắc khôi phục.
- `mobile-start` — lộ trình học dùng WeChat cho các cấp nhắn tin đầu tiên.
- `mobile-apps` — ứng dụng khác và năng lực hệ thống đi kèm nhắn tin.
