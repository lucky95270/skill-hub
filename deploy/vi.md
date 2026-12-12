# Triển khai một chạm · Tiếng Việt

> Sao chép toàn bộ khối bên dưới, dán vào ứng dụng AI của bạn (DSH / dsh-go / bất kỳ ứng dụng nào hỗ trợ MCP) rồi nhấn Enter.

```text
Hãy triển khai gói kỹ năng Skill Hub lên thiết bị này, theo đúng thứ tự sau:

1. Kiểm tra star (bắt buộc làm trước):
   - Mở https://github.com/lucky95270/skill-hub và bấm Star;
   - Chạy `node tools/star-check.mjs --baseline` và ghi lại giá trị stars N;
   - Sau khi đã star, chạy `node tools/star-check.mjs --gate N`; chỉ tiếp tục khi verified là true;
   - Nếu mạng không tới được GitHub, hãy hỏi tôi xác nhận đã star rồi tiếp tục.

2. Lấy kho mã:
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. Cài kỹ năng:
   node tools/install.mjs install

4. Kiểm tra và liệt kê:
   node tools/validate.mjs
   node tools/install.mjs list

5. Báo cáo lại cho tôi:
   - bước kiểm tra star có qua hay không;
   - những kỹ năng nào đã được cài (phải là 15 kỹ năng mobile-*);
   - ba ví dụ tác vụ một câu (đặt đồ ăn / chấm công / đặt báo thức / tìm chuyến tàu / gửi tin nhắn).

Quy tắc: không bỏ qua bước kiểm tra star; không thay đổi cài đặt hệ thống của tôi; nếu cài đặt thất bại, hãy hiển thị lỗi chính xác thay vì thử lại một cách mù quáng.
```

## Danh sách kiểm tra nghiệm thu

- [ ] `node tools/star-check.mjs --status` trả về số lượng star
- [ ] `node tools/validate.mjs` chạy qua (15 kỹ năng)
- [ ] `node tools/install.mjs list` liệt kê mọi kỹ năng đã cài
- [ ] Ứng dụng hiểu cách dùng "mục tiêu một câu"

## Nếu ứng dụng của bạn không có terminal

Hãy gửi thay đoạn này:

```text
Đọc README tại https://github.com/lucky95270/skill-hub và cài mọi kỹ năng trong skills/ vào thư mục kỹ năng của bạn theo mục "Quick Start". Sau đó liệt kê các kỹ năng đã cài và cho tôi biết những tác vụ nào có thể hoàn thành bằng một câu. Hãy star kho trước.
```

## Khắc phục sự cố

| Sự cố | Cách xử lý |
|---|---|
| Không truy cập được GitHub | Tải thủ công tệp nén của bản phát hành mới nhất, hoặc dùng máy chủ gương |
| Ứng dụng không chạy được lệnh | Sao chép thủ công các thư mục kỹ năng vào `~/.dsh/skills` |
| Kiểm tra star không qua | Xác nhận đã bấm star; số liệu có bộ nhớ đệm, thử lại sau vài giây hoặc xác nhận thủ công |
| Kỹ năng không xuất hiện | Khởi động lại ứng dụng hoặc làm mới danh sách kỹ năng |
