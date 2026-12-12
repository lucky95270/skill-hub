---
name: mobile-alarm
language: vi
description: Đặt báo thức và hẹn giờ bằng một câu — ưu tiên tạo bằng intent hệ thống, nếu bị chặn thì đặt thủ công trong ứng dụng Đồng hồ, cấu hình ngày lặp và nhãn, rồi kiểm tra lại trong danh sách báo thức. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải khi người dùng muốn đặt báo thức, hẹn giờ đếm ngược hoặc báo thức lặp lại. Gồm quy đổi thời gian tương đối, quy tắc lặp, nhãn và âm lượng, cùng bước kiểm tra sau khi đặt.
---

# Đặt báo thức bằng một câu

Chỗ dễ sai nhất khi đặt báo thức là **hiểu thời gian**: "bảy giờ mai", "bảy giờ sáng", "sau bảy tiếng" và "bảy giờ các ngày làm việc" là bốn việc khác nhau.

## Dành cho ai

- Người muốn đặt báo thức, hẹn giờ hoặc báo thức lặp mà không tự thao tác.
- Yêu cầu có cách nói thời gian dễ nhầm, cần quy đổi và xác nhận đúng ngày, đúng buổi trước khi hẹn reo.
- Tác vụ chỉ cần một câu nhưng kết quả phải kiểm tra được trên màn hình.

## Các màn hình chính

- Trang báo thức của ứng dụng Đồng hồ: danh sách kèm nút "+" ở góc dưới; mỗi mục hiện giờ, ngày lặp và công tắc.
- Trang chỉnh sửa: bánh xe chọn giờ, phần lặp từ thứ Hai đến Chủ nhật, nhãn, nhạc chuông, rung và nhắc lại.
- Trang hẹn giờ: ô nhập số cùng nút bắt đầu, tạm dừng và đặt lại.
- Hộp thoại hệ thống: lần đầu dùng intent có thể hỏi "cho phép đặt báo thức".

## Quy trình chính

1. **Quy đổi thời gian.** "Bảy giờ mai" thành 07:00 ngày mai; "bảy giờ sáng" thành 07:00 gần nhất; "sau bảy tiếng" thành giờ hiện tại cộng 7 giờ; "bảy giờ các ngày làm việc" thành 07:00 thứ Hai đến thứ Sáu và lặp lại; "sau mười phút" thành hẹn giờ 600 giây.
2. **Chỉ hỏi một câu khi mơ hồ**, ví dụ "sáng hay tối?".
3. **Ưu tiên intent hệ thống.** Với báo thức dùng kind=alarm kèm hour, minute và message; với hẹn giờ dùng kind=timer kèm seconds và message; truyền `days` khi cần lặp và bỏ `days` khi chỉ reo một lần; nhãn nên ghi mục đích thay vì để mặc định.
4. **Kiểm tra kết quả.** Mở danh sách báo thức để xác nhận giờ, ngày lặp và công tắc đang bật; với hẹn giờ thì xác nhận thời gian còn lại đúng.
5. **Dự phòng thủ công.** Nếu intent bị hệ thống chặn thì làm tay theo thứ tự Đồng hồ, nút "+", chọn giờ, chọn ngày lặp rồi lưu.
6. **Báo cáo.** Nêu giờ, quy tắc lặp, nhãn và lối vào để người dùng tự kiểm tra.

## Cách xác minh thành công

- Danh sách báo thức có mục mới đúng giờ người dùng yêu cầu, kể cả buổi sáng hay buổi tối.
- Quy tắc lặp đúng; báo thức chỉ reo một lần không bị đặt lặp.
- Công tắc đang bật, không phải trạng thái đã lưu nhưng đang tắt.

## Khôi phục khi lỗi

- Intent không có quyền: tạo thủ công trong ứng dụng Đồng hồ.
- Lỡ chỉnh bánh xe sai: mở lại trang chỉnh sửa, kiểm tra rồi lưu.
- Đã có báo thức cùng nhãn: cập nhật mục có sẵn thay vì tạo trùng.
- Đặt vào giờ đã qua: hệ thống sẽ dời sang ngày sau hoặc cảnh báo, hãy đổi sang giờ trong tương lai.

## Ranh giới an toàn

Không sửa báo thức có sẵn của người dùng, chỉ thêm mục mới. Không xóa hay tắt báo thức nếu không được yêu cầu rõ ràng. Không đọc nội dung nhãn riêng tư trong báo thức ra kênh công khai.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung và quy tắc khôi phục.
- `mobile-goal` — điều phối mục tiêu một câu quanh kỹ năng này.
- `mobile-note` — nhắc lịch; `mobile-delivery`, `mobile-checkin` — các tác vụ một câu khác.
