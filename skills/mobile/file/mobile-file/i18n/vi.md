---
name: mobile-file
language: vi
description: Tệp và tải xuống, gồm thư mục tải về, chia sẻ tệp, chọn ảnh từ thư viện, xem dung lượng lưu trữ và gợi ý dọn dẹp. Tìm đúng thư mục và xác nhận đúng người nhận quan trọng hơn tốc độ, và mọi thao tác xóa đều được xác nhận từng mục.
whenToUse: Nạp khi người dùng cần một tệp đã tải, muốn gửi tệp hay ảnh đi đâu đó, hỏi cái gì đang chiếm dung lượng, hoặc muốn gợi ý dọn dẹp. Không dùng cho xóa hàng loạt hay đưa giấy tờ riêng tư cho bên thứ ba.
---

# Tệp, tải xuống và ảnh

Việc với tệp thành hay bại ở hai chi tiết: tìm đúng thư mục và chọn đúng người nhận. Mọi thứ liên quan tới xóa đều bắt đầu bằng xác nhận.

## Dành cho ai

- Người đã tải một thứ gì đó và không tìm lại được.
- Việc cần gửi một tệp cụ thể hoặc ảnh mới nhất vào cuộc trò chuyện hay thư mục đám mây.
- Ai muốn biết dung lượng đang bị chiếm bởi gì trước khi xóa bất cứ thứ gì.

## Các màn hình chính

- Trình quản lý tệp với các mục ảnh, video, tài liệu, tải về và gói cài đặt.
- Thư mục tải về, thường là mục Tải về trong bộ nhớ trong.
- Thư viện ảnh, sắp xếp mới nhất trước, ảnh mới nhất ở vị trí đầu.
- Bảng chia sẻ hiện ra sau khi chọn tệp và liệt kê các ứng dụng đích.
- Phần cài đặt lưu trữ, hiện dung lượng theo nhóm kèm gợi ý dọn dẹp.

## Quy trình chính

1. **Hỏi tên tệp hoặc khoảng thời gian.** Một mẩu tên hay ngày áng chừng giúp khỏi cuộn lâu trong thư mục lớn.
2. **Mở trình quản lý tệp trước.** Bắt đầu từ các mục nhóm thay vì một đường dẫn sâu.
3. **Kiểm thư mục tải về.** Tệp đã tải hầu như luôn nằm trong Tải về, nên xem ở đó trước khi tìm toàn máy.
4. **Sắp theo thời gian.** Chuyển danh sách sang mới nhất trước để mục cần tìm nằm gần đầu.
5. **So ba thuộc tính.** Đọc tên, dung lượng và thời gian sửa cùng lúc để tránh chọn nhầm tệp trùng tên.
6. **Tìm ảnh trong thư viện.** Với ảnh, mở thư viện, xác nhận ảnh thu nhỏ và kiểm ngày.
7. **Chia sẻ đúng mục.** Chọn tệp, bấm chia sẻ, chọn ứng dụng đích rồi xác nhận cuộc trò chuyện hay thư mục.
8. **Kiểm người nhận.** Đọc tên cuộc trò chuyện hoặc đường dẫn thư mục trên màn hình đích trước lần chạm cuối.
9. **Xác minh kết quả.** Tìm bong bóng tệp có dung lượng khớp, hoặc ảnh khớp với ảnh thu nhỏ.
10. **Báo lại đường dẫn và kết quả.** Nêu tên tệp, tìm thấy ở đâu và đã gửi đi đâu.

## Cách xác minh thành công

- Tệp hay ảnh khớp mô tả ở ít nhất hai thuộc tính, ví dụ tên và thời gian.
- Ứng dụng đích hiện tệp, và người nhận đúng như đã yêu cầu.
- Câu trả lời về dung lượng trích đúng con số trên màn hình, không phải ước lượng.

## Khôi phục khi lỗi

- Không thấy tệp: thử thư mục khác như thư mục của ứng dụng chat hay thư viện ảnh, rồi tìm toàn máy theo tên.
- Bảng chia sẻ thiếu ứng dụng đích: mở cuộc trò chuyện đích trước rồi chia sẻ từ bên trong.
- Tệp quá lớn để gửi: báo giới hạn và đề xuất nén hoặc kênh khác.
- Không đủ quyền: giải thích giới hạn hệ thống và để người dùng tự cấp quyền.
- Hai tệp trùng tên: cho xem cả hai kèm dung lượng và thời gian rồi hỏi cần tệp nào.

## Ranh giới an toàn

- Xóa và dọn dẹp cần xác nhận từng mục, không bao giờ xóa hàng loạt tự động.
- Giấy tờ, hóa đơn và ảnh riêng tư không được gửi cho bên thứ ba hay đưa lên liên kết công khai.
- Tải lên đám mây hoặc tạo liên kết công khai bắt đầu bằng việc nói rõ ai sẽ xem được.
- Không sửa hay di chuyển gì ngoài những thư mục người dùng đã nêu.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung và quy tắc khôi phục.
- `mobile-goal` — tầng điều phối dẫn các yêu cầu về tệp tới đây.
- `mobile-transfer`, `mobile-apps` — đưa tệp ra ngoài và các ứng dụng nhận tệp.
