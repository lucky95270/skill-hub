---
name: mobile-search
language: vi
description: Tìm kiếm và tìm đồ trên điện thoại qua tìm kiếm toàn máy và tìm trong từng ứng dụng, có đối chiếu kết quả trước khi mở. Kết quả là một danh sách ngắn kiểm chứng được, ghi rõ nguồn từng mục.
whenToUse: Nạp khi người dùng cần tìm một liên hệ, tin nhắn cũ, video, chuyến tàu, một mục cài đặt, tệp hay kết quả trên web, ví dụ tin nhắn ai đó gửi tuần trước hoặc chỗ có một cài đặt nào đó. Từ khóa được làm rõ trước, quảng cáo trong kết quả không bao giờ được mở.
---

# Tìm kiếm và tìm đồ

Yêu cầu "tìm giúp tôi" là kiểu mơ hồ nhất. Kỹ năng này biến nó thành một đường tìm lặp lại được và một danh sách kết quả kiểm chứng được.

## Dành cho ai

- Người biết đại khái mình cần gì nhưng không biết nó nằm ở đâu.
- Việc bắt đầu từ một mẩu tên, một ngày hay một con số và phải kết thúc bằng một mục cụ thể.
- Ai cần câu trả lời trung thực khi tìm không ra.

## Các màn hình chính

- Tìm kiếm toàn máy, chia kết quả thành ứng dụng, liên hệ, cài đặt, tệp và kết quả web.
- Tìm kiếm trong ứng dụng, ví dụ ứng dụng chat tách kết quả thành tin nhắn, liên hệ, nhóm, bài viết và tiểu trình.
- Tìm kiếm trong ứng dụng video ngắn, tách riêng video, người dùng, phòng trực tiếp và sản phẩm.
- Ô tìm kiếm trong phần cài đặt, nhảy thẳng tới một mục theo tên.

## Quy trình chính

1. **Làm sắc từ khóa.** Rút một đến ba từ khác biệt từ câu nói, như tên kèm ngày, một mẩu tiêu đề, hay tên ứng dụng.
2. **Chọn nơi tìm.** Nếu chưa rõ ứng dụng, bắt đầu bằng tìm kiếm toàn máy, rồi vào đúng ứng dụng để tìm chính xác hơn.
3. **Mở ô tìm kiếm.** Chạm vào ô và chắc chắn con trỏ đã ở trong ô trước khi gõ.
4. **Gõ và gửi.** Nhấn Enter hoặc biểu tượng tìm kiếm, vì nhiều ô chỉ gửi khi nhấn Enter và bỏ qua chữ đang gõ.
5. **Đọc theo nhóm.** Ghi lại tiêu đề, loại và thời gian của từng ứng viên, giữ lại ba đến năm mục.
6. **Kiểm trước khi mở.** Xác nhận một kết quả bằng tiêu đề, thời gian và loại cùng lúc; nếu vẫn chưa rõ thì liệt kê ứng viên cho người dùng.
7. **Thu hẹp khi cần.** Thêm điều kiện như khoảng ngày, tên nhóm hay loại tệp rồi tìm lại.
8. **Tóm tắt kết quả.** Với mỗi mục, nêu ứng dụng nguồn, tên mục, một dòng mô tả và thời gian.
9. **Nói thật khi không thấy.** Cho biết đã tìm ở đâu, dùng từ gì, và đề xuất một đường khác.

## Cách xác minh thành công

- Mỗi kết quả liên quan tới từ khóa, và giải thích được vì sao nó khớp.
- Gợi ý tìm kiếm không bị coi là kết quả, và dòng đầu tiên không bị coi là đáp án duy nhất.
- Khi không thấy, nêu rõ đã tìm những gì thay vì chỉ nói thất bại chung chung.

## Khôi phục khi lỗi

- Trang tìm kiếm đen màn hình hoặc không có phần tử: quay lại hai lần rồi vào lại, thường gặp ở ứng dụng video ngắn.
- Ô nhập không nhận chạm: dùng tìm kiếm toàn máy hoặc lối vào khác trong ứng dụng.
- Quá nhiều kết quả: thêm điều kiện thời gian, loại hoặc tên nhóm rồi tìm lại.
- Kết quả đúng nhưng không mở được: đổi lối vào, ví dụ từ tìm kiếm chung sang tìm trong cuộc trò chuyện.
- Ứng dụng cứ quay về màn hình chính: dừng lại và bàn giao, đừng lặp vô hạn.

## Ranh giới an toàn

- Kết quả chạm tới riêng tư của người khác chỉ đọc dưới dạng tóm tắt và không chuyển đi.
- Mã xác minh, mật khẩu và số thẻ không bị đọc lên hay ghi lại.
- Không chạm vào quảng cáo và vị trí tài trợ trong kết quả tìm kiếm.
- Không dán nội dung từ lần tìm riêng tư sang ứng dụng khác khi người dùng chưa yêu cầu.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung và quy tắc khôi phục.
- `mobile-goal` — tầng điều phối quyết định khi nào nên tìm.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — các ứng dụng có màn hình tìm kiếm được dùng ở đây.
