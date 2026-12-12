---
name: mobile-checkin
language: vi
description: Chấm công bằng một câu — tự phát hiện ứng dụng chấm công trên máy, kiểm tra vị trí và mạng, hoàn tất chấm công vào/ra hoặc điểm danh hằng ngày, rồi kiểm chứng trên trang lịch sử. Viết cho Android 14+ với dsh-go 1.8.x làm môi trường tham chiếu.
whenToUse: Tải khi người dùng nói muốn chấm công, điểm danh hay chấm công vào/ra mà không nêu ứng dụng. Gồm phát hiện ứng dụng, kiểm tra điều kiện tiên quyết, chấm công, xác minh lịch sử và bàn giao khi lỗi.
---

# Chấm công bằng một câu

Cái khó của chấm công không nằm ở việc bấm nút, mà ở chỗ **tìm đúng ứng dụng, đủ điều kiện và chứng minh đã chấm**. Đi muộn, công tác ngoài hay mất định vị — sai một khâu là coi như chưa chấm.

## Dành cho ai

- Người muốn chấm công vào/ra, chấm công ngoài văn phòng hoặc điểm danh hằng ngày mà không tự thao tác.
- Người chưa rõ trên máy có ứng dụng chấm công nào và cần xác định có căn cứ.
- Tác vụ mà sai một bước là mất công, nên cần kiểm tra điều kiện trước và có bằng chứng sau.

## Các màn hình chính

- Trang chấm công: nút lớn "Chấm công vào" hoặc "Chấm công ra", bên dưới là nhóm chấm công, ca làm và phạm vi chấm công.
- Trang kết quả: dòng "Chấm công thành công" màu xanh kèm giờ và địa điểm; khi thất bại có lý do màu đỏ như ngoài phạm vi, mất định vị hoặc lỗi mạng.
- Lịch sử và thống kê chấm công: chi tiết theo ngày gồm cần chấm, thực chấm và bất thường.
- Hộp thoại xin quyền vị trí và cảnh báo "không lấy được vị trí".
- Chấm công ngoài văn phòng: cần lý do và địa điểm, có nơi yêu cầu chụp ảnh.

## Quy trình chính

1. **Phân tích yêu cầu.** Xác định loại chấm công (vào, ra, ngoài văn phòng, điểm danh), thời điểm (bây giờ hay giờ cụ thể — chấm bổ sung thường cần duyệt nên không tự làm) và ứng dụng nếu người dùng đã nêu.
2. **Phát hiện ứng dụng chấm công.** Dùng `apps` tra các từ khóa chấm công; nhiều kết quả thì xếp hạng theo bằng chứng như thông báo nhắc chấm công gần đây, ứng dụng vừa mở hoặc thứ tự người dùng nêu, tuyệt đối không đoán; chỉ một kết quả thì vào luôn.
3. **Kiểm tra điều kiện.** Định vị đã bật, ứng dụng có quyền vị trí, mạng ổn định, giờ hệ thống đúng, đang trong phạm vi chấm công và đáp ứng yêu cầu khuôn mặt hoặc vân tay nếu có; thiếu mục nào thì xử lý trước hoặc bàn giao.
4. **Chấm công.** Mở trang chấm công, xác nhận đúng ca và đúng nhãn nút, bấm một lần rồi chờ trang kết quả.
5. **Xác minh.** Trang kết quả báo thành công đúng giờ và trang lịch sử có bản ghi tương ứng trong ngày.
6. **Báo cáo.** Nêu thời điểm, trạng thái và tên địa điểm; không nêu tọa độ chính xác.

## Cách xác minh thành công

- Trang kết quả và trang lịch sử xác nhận hai lần; nút chuyển sang màu xám không đủ để coi là thành công.
- Giờ nằm trong yêu cầu của ca; nếu muộn thì phải báo trung thực.
- Không dùng bất kỳ cách giả lập vị trí hay chấm công hộ nào.

## Khôi phục khi lỗi

- Mất định vị: bật định vị rồi mở lại ứng dụng; vẫn lỗi thì bàn giao cho người dùng.
- Ngoài phạm vi chấm công: báo khoảng cách trung thực, không di chuyển vị trí; để người dùng quyết định chấm công ngoài văn phòng hay chấm bổ sung.
- Lỗi mạng: đổi mạng và thử lại một lần.
- Nhận diện khuôn mặt thất bại: bàn giao; không thử nhiều lần để tránh bị chặn.
- Ứng dụng yêu cầu cập nhật: báo người dùng trước, không tự cập nhật.

## Ranh giới an toàn

Chấm công hộ, giả lập vị trí và sửa giờ là tuyệt đối không, vì đó là gian lận. Chấm bổ sung và khiếu nại chỉ nêu lối vào, không nộp thay. Khuôn mặt, vân tay, mã nhân viên và mật khẩu luôn trả lại cho người dùng. Lịch sử chấm công chứa thông tin công ty nên không chia sẻ ra ngoài hay đưa vào kỹ năng công khai.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung và cách xử lý hộp thoại bật lên.
- `mobile-goal` — điều phối mục tiêu một câu quanh kỹ năng này.
- `mobile-delivery`, `mobile-alarm` — các tác vụ một câu khác dùng chung quy tắc.
