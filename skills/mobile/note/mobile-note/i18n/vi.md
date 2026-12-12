---
name: mobile-note
language: vi
description: Ghi chép và nhắc nhở, gồm ghi chú, giữ tạm trong bộ nhớ tạm, mục lịch, báo thức và việc cần làm. Mọi mục đều được xác nhận là có thật trong ứng dụng, với ngày giờ cụ thể thay cho chữ tương đối mơ hồ.
whenToUse: Nạp khi người dùng muốn ghi lại điều gì đó, thêm việc cần làm, đặt nhắc nhở hay báo thức, ví dụ lưu một địa chỉ, nhắc lúc chín giờ mai, hay giữ một đoạn văn để dùng sau. Không dùng cho lịch mời người khác khi họ chưa đồng ý.
---

# Ghi chú, việc cần làm và nhắc nhở

Lưu một thứ trông đơn giản, nhưng lỗi thường gặp là ghi chú không được lưu, nhắc nhở đặt nhầm ngày, và báo thức không hề bật.

## Dành cho ai

- Người muốn giữ một thông tin ở nơi sau này tìm lại được.
- Việc mà hạn chót hay thời điểm quan trọng hơn câu chữ.
- Ai nếu không sẽ để một bản nháp mở rồi đánh mất.

## Các màn hình chính

- Danh sách ghi chú với nút thêm, và trình soạn tự lưu khi rời đi.
- Mục ngày trong lịch, hiện giờ bắt đầu và quy tắc nhắc của một mục.
- Ứng dụng đồng hồ, với báo thức và hẹn giờ ở các tab riêng.
- Bộ nhớ tạm, dùng khi cần giữ nội dung để vài phút sau dán.

## Quy trình chính

1. **Tách nội dung khỏi thời gian.** Xác định sẽ ghi cái gì, có thể là văn bản, danh sách hay địa điểm, và khi nào cần nhớ lại.
2. **Đổi thời gian tương đối.** Biến "sáng mai" thành ngày và giờ cụ thể trước khi tạo mục.
3. **Chọn nơi lưu.** Văn bản thuần vào ghi chú, mục có giờ vào lịch, đếm ngược ngắn vào hẹn giờ, bản tạm vào bộ nhớ tạm.
4. **Ưu tiên intent hệ thống.** Dùng intent lịch, báo thức hay hẹn giờ khi có, vì tránh được nhiều thao tác và chạm nhầm.
5. **Viết tiêu đề ngắn.** Giữ trong khoảng hai mươi ký tự và đưa thông tin chính xuống phần nội dung.
6. **Giữ nguyên nội dung.** Tên, con số và liên kết phải đầy đủ, không diễn giải lại.
7. **Tạo mục.** Hoàn tất thao tác và chờ ứng dụng quay về danh sách hoặc hiện xác nhận.
8. **Mở ứng dụng xem lại.** Kiểm tra mục mới thật sự có trong danh sách hay đúng ngày.
9. **Kiểm giờ và lặp lại.** Xác nhận ngày, giờ, buổi sáng hay buổi tối, và quy tắc lặp nếu có.
10. **Báo lại mục đã tạo.** Nêu tên mục, thời điểm chính xác và ứng dụng chứa nó.

## Cách xác minh thành công

- Mục có thật trong ứng dụng, không phải chỉ nằm trong ô nhập chưa lưu.
- Thời gian đúng: chữ tương đối đã đổi, không lẫn sáng với tối.
- Nội dung đầy đủ: không mất ký tự, không cắt cụt liên kết.

## Khôi phục khi lỗi

- Intent không nhận một trường nào đó: tạo mục thủ công trong ứng dụng.
- Tự lưu có vẻ thất bại: quay về danh sách rồi vào lại, và chép nội dung vào bộ nhớ tạm để dự phòng.
- Nhắc nhở rơi vào quá khứ: xóa mục đó rồi tạo lại với thời điểm tương lai.
- Bàn phím che nút lưu: ẩn bàn phím hoặc cuộn form rồi bấm lại.
- Xuất hiện hai mục giống nhau: hỏi người dùng giữ mục nào, không tự xóa.

## Ranh giới an toàn

- Mật khẩu, mã xác minh và số giấy tờ không được lưu vào ghi chú hay bộ nhớ tạm.
- Mục lịch mời người khác phải được xác nhận trước khi gửi.
- Ghi chú dạng chia sẻ hay cộng tác phải cho người dùng xem trước khi sửa.
- Không xóa gì khỏi danh sách có sẵn nếu chưa xác nhận từng mục.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung và quy tắc khôi phục.
- `mobile-goal` — tầng điều phối dẫn các yêu cầu ghi chép tới đây.
- `mobile-transfer`, `mobile-notify` — đưa văn bản vào, và xem lại thứ đã đến khi vắng mặt.
