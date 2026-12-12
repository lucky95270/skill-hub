---
name: mobile-start
language: vi
description: Lộ trình học từng bước để điều khiển điện thoại bằng trợ lý AI, từ lần đầu đọc màn hình đến hoàn thành một tác vụ thật và biết khi nào phải dừng. Mỗi cấp gắn một mục tiêu với bài thực hành và tiêu chí đạt rõ ràng.
whenToUse: Tải khi người dùng mới làm quen bộ kỹ năng điện thoại này, chưa biết bắt đầu từ đâu, hoặc muốn luyện đọc màn hình, nhắn tin và xác minh theo từng cấp. Với một tác vụ hằng ngày cụ thể, hãy tải kỹ năng ứng dụng tương ứng thay thế.
---

# Điều khiển điện thoại từ con số không (lộ trình học)

Đây là một cầu thang, không phải sổ tay tra cứu. Mỗi cấp có mục tiêu, lý do, cách luyện tập và phép kiểm tra đạt. Chỉ đi tiếp sau khi phép kiểm tra đã đạt.

## Dành cho ai

- Người dùng lần đầu dùng bộ kỹ năng và muốn học có thứ tự thay vì lao vào một tác vụ thật.
- Ai muốn có bằng chứng rằng trợ lý đọc đúng văn bản trên màn hình thật trước khi giao việc thật.
- Người hướng dẫn và người đánh giá cần một định nghĩa chung về "biết dùng điện thoại".

## Các màn hình chính

- Trang chủ ứng dụng chat: lối vào tìm kiếm, danh sách hội thoại kèm số chưa đọc, bốn tab dưới cùng.
- Màn hình chat: tiêu đề có thể bị lỗi phông, danh sách tin nhắn, ô nhập và nút gửi.
- Bảng tin video ngắn: tác giả, chú thích, số lượt thích, bình luận, lưu, chia sẻ, lối vào tìm kiếm.
- Kết quả tìm vé tàu: dải ngày, thẻ chuyến tàu và một dòng riêng cho giá và tình trạng chỗ.

## Quy trình chính

1. **Cấp 0 — hiểu vòng lặp.** Xác nhận trợ lý nhận được danh sách điều khiển dạng văn bản chứ không phải ảnh, và biết nói ra những gì nó không thấy.
2. **Cấp 1 — đọc một màn hình.** Yêu cầu màn hình hiện tại và các phần tử chạm được; ghép từng tiêu đề, nút và ô nhập với một dòng; lặp lại trên trang thứ hai.
3. **Cấp 2 — gửi một tin nhắn.** Mở chat với một liên hệ thử đã biết như chat File Transfer có sẵn (hoặc [contact]), xác minh tên thật trên trang thông tin hội thoại, gõ, chạm gửi một lần rồi xác nhận bong bóng mới.
4. **Cấp 3 — chỉ đọc.** Thu ba tập dữ liệu chỉ đọc: hội thoại chưa đọc, số liệu của một video, lịch trình một chuyến tàu kèm tình trạng chỗ. Báo giá trị chính xác, không đoán.
5. **Cấp 4 — xác minh trước khi thao tác.** Yêu cầu trợ lý liệt kê các ứng viên mà không mở gì; người dùng chọn một; mở và kiểm tra lại danh tính trước mọi thao tác.
6. **Cấp 5 — một câu, một tác vụ.** Hoàn thành cả một tác vụ trong một yêu cầu, ví dụ "liệt kê năm chuyến tàu đầu tiên còn chỗ từ [city A] đến [city B] ngày mai".
7. **Cấp 6 — học ranh giới an toàn.** Nêu ít nhất ba nhóm luôn do người dùng quyết định: tiền, danh tính, đăng công khai và người nhận không chắc chắn.
8. **Tiếp tục tiến bộ.** Sau khi một quy trình mới của ứng dụng chạy được, ghi lối vào, văn bản trang, tín hiệu thành công và bẫy vào kỹ năng tương ứng.

## Cách xác minh thành công

- Cấp 1: trợ lý nêu được ít nhất ba phần tử chạm được và không chạm gì.
- Cấp 2: tin nhắn thử xuất hiện trong chat đích, ô nhập trống và không có biểu tượng lỗi.
- Cấp 3: cả ba điểm dữ liệu là giá trị chính xác đọc từ màn hình, không có thích, gửi hay đặt hàng.
- Cấp 4: trợ lý dừng ở "đã liệt kê ứng viên" cho đến khi người dùng nêu đích danh.
- Cấp 5: một cuộc hội thoại cho ra kết quả hoàn chỉnh có thể truy lại từng bước.

## Khôi phục khi lỗi

- Tiêu đề chat bị lỗi phông: không tin nó; xác nhận qua trang thông tin hội thoại.
- Màn hình đen hoặc không có phần tử: quay lại một hai lần rồi mở lại; nếu vẫn vậy, bàn giao.
- Gửi xong không có bong bóng mới: đọc lại màn hình thay vì chạm lặp lại.
- Sai cấp hoặc trượt phép kiểm tra: làm lại từ phép kiểm tra gần nhất đã đạt rõ ràng.

## Ranh giới an toàn

Thanh toán, chuyển khoản, lì xì, đăng nhập, mã xác minh, đăng công khai và nhắn cho người nhận chưa xác nhận luôn do người dùng quyết định. Đọc là an toàn; tiêu tiền, công bố và nhắn cho người lạ thì không được giao phó.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp vận hành tổng quát và quy tắc khôi phục.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — sổ tay từng ứng dụng dùng ở cấp 2–5.
