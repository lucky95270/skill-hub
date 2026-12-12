---
name: mobile-goal
language: vi
description: Điều phối mục tiêu từ một câu nói. Kỹ năng biến một yêu cầu thường ngày thành việc chọn kỹ năng, lập kế hoạch ngắn, thực hiện có kiểm tra màn hình, nghiệm thu và báo cáo kèm điểm bàn giao rõ ràng.
whenToUse: Hãy nạp trước tiên khi người dùng nói một câu về việc cần làm trên điện thoại và muốn có kết quả trọn vẹn, ví dụ gửi liên kết cho [contact], tra vé cho một ngày, chuyển tiếp ảnh mới nhất. Kỹ năng tự chọn đúng kỹ năng ứng dụng và giữ những bước rủi ro lại cho người dùng.
---

# Điều phối mục tiêu bằng một câu

Đây là cửa vào của cả thư viện. Việc của nó không phải bấm một nút cụ thể, mà biến một câu thành kế hoạch có thể thực hiện, kiểm chứng và bàn giao đúng lúc.

## Dành cho ai

- Người mô tả việc cần làm bằng một câu và muốn nhận kết quả, không phải lời kể từng thao tác.
- Việc đi qua nhiều ứng dụng, nơi thứ tự các bước quyết định thành công.
- Yêu cầu buộc phải dừng ở một điểm rõ ràng, như trước khi thanh toán, đăng nhập hay đăng công khai.

## Các màn hình chính

- Màn hình chính và ngăn ứng dụng, đọc một lần trước khi làm để biết trạng thái xuất phát.
- Bản đồ màn hình của kỹ năng ứng dụng đích, dùng để biết đã chọn đúng kỹ năng chưa.
- Hộp xác nhận mở ứng dụng hoặc bảng chọn ứng dụng khi khởi chạy, cùng các hộp thoại ngay sau đó.
- Màn hình cuối mang bằng chứng, như bong bóng đã gửi, dòng kết quả khớp, hay mục đã tạo.

## Quy trình chính

1. **Phân tích mục tiêu.** Tách năm yếu tố: làm gì, đối tượng là ai hoặc cái gì, ở đâu, ràng buộc, và tiêu chí thành công.
2. **Kiểm tra ranh giới.** Nếu mục tiêu chạm tới tiền, đăng nhập, đăng công khai hay đối tượng chưa rõ, dừng lại xác nhận trước khi làm.
3. **Chọn kỹ năng.** Đối chiếu mục tiêu với bảng định tuyến, nạp kỹ năng ứng dụng đó, và thêm `mobile-control` khi việc đi qua nhiều ứng dụng.
4. **Viết kế hoạch.** Ba đến tám bước, mỗi bước ghi rõ hành động và trạng thái màn hình mong đợi.
5. **Đánh dấu điều chưa rõ.** Bước cần quyết định được ghi để xác nhận, không đoán rồi làm.
6. **Làm từng bước một.** Thực hiện một hành động, rồi đọc màn hình trước khi sang bước sau.
7. **So với kế hoạch.** Nếu màn hình khác mong đợi, dừng lại xử lý chứ không làm tiếp.
8. **Nghiệm thu kết quả.** Kiểm bằng chứng như bong bóng mới, dòng kết quả khớp, hay mục đã lưu.
9. **Báo cáo kèm bằng chứng.** Nói đã làm gì và thấy kết quả ở đâu, trích đúng chữ trên màn hình.
10. **Bàn giao gọn.** Khi bị chặn, nêu đúng bước đang dừng, lý do, và quyết định người dùng cần đưa ra.

## Cách xác minh thành công

- Mục tiêu được nhắc lại đủ năm yếu tố và khớp với lời người dùng.
- Mỗi bước đều có kỳ vọng về màn hình, không phải câu chung chung kiểu bấm đại.
- Việc hoàn thành có bằng chứng nhìn thấy, không dựa vào việc không có thông báo lỗi.
- Việc bị chặn nêu rõ chỗ tắc cụ thể và bước tiếp theo cho người dùng.

## Khôi phục khi lỗi

- Mục tiêu mơ hồ: hỏi một câu then chốt, phần còn lại dùng giá trị mặc định an toàn.
- Chọn nhầm kỹ năng: bản đồ màn hình không khớp, quay về màn hình chính, đọc lại rồi chọn kỹ năng khác.
- Có quảng cáo hay hộp thoại chắn ngang: xử lý theo quy tắc trong `mobile-control`, không bấm mò.
- Cùng một bước hỏng hai lần: dừng thử lại, mô tả hiện tượng và trả việc về cho người dùng.
- Thiếu ứng dụng hoặc chưa đăng nhập: nói ngay, không tự đi qua quy trình đăng nhập.

## Ranh giới an toàn

- Tiền, đăng nhập và mã xác minh, đăng công khai, người nhận chưa rõ đều dừng trước khi làm chứ không phải sau đó.
- Bước không thể hoàn tác như xóa, đổi cài đặt, hủy đơn phải được giải thích trước khi chạy.
- Dữ liệu của người khác cần thống nhất phạm vi rõ ràng trước khi chuyển hoặc cho xem.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung, xử lý hộp thoại và ma trận khôi phục.
- `mobile-transfer`, `mobile-search`, `mobile-note`, `mobile-notify`, `mobile-file` — các kỹ năng thực thi mà bước định tuyến trỏ tới.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — bản đồ màn hình và ranh giới riêng của từng ứng dụng.
