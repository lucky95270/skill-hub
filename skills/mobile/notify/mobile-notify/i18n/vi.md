---
name: mobile-notify
language: vi
description: Thông báo và phân loại chưa đọc, gồm đọc thanh thông báo, gom theo ứng dụng và làm nổi những cảnh báo quan trọng trước khi dọn. Đọc trước, chỉ dọn khi có yêu cầu rõ ràng và nói rõ sẽ mất gì.
whenToUse: Nạp khi người dùng hỏi có gì mới, có gì quan trọng không, muốn dọn thông báo rác, hoặc cần xác nhận một ứng dụng có thật sự đẩy thông báo. Không dùng để bấm các nút hành động bên trong thông báo.
---

# Thông báo và phân loại chưa đọc

Thanh thông báo là bản tóm tắt những gì đang chờ trên điện thoại, và cũng là nơi dễ chạm nhầm: dọn đi thì mất nhắc nhở, mở ra thì có thể kích hoạt một hành động thật.

## Dành cho ai

- Người muốn một bản tóm nhanh những gì đến hôm nay mà không mở từng ứng dụng.
- Việc cần lọc ra phần quan trọng khỏi đám ồn ào, như thanh toán, chuyến đi hay phê duyệt.
- Ai nghi ngờ một ứng dụng không đẩy thông báo nào cả.

## Các màn hình chính

- Thanh thông báo, mỗi dòng ứng với một thông báo gồm biểu tượng ứng dụng, tiêu đề, nội dung và thời gian.
- Nhóm thông báo, nhiều thông báo cùng ứng dụng gộp dưới một tiêu đề nhóm có thể mở ra.
- Màn hình khóa, có thể chỉ hiện số lượng khi cài đặt riêng tư nghiêm ngặt.
- Chấm chưa đọc trong ứng dụng, như chấm đỏ trên cuộc trò chuyện hay tab tin nhắn.

## Quy trình chính

1. **Xác nhận mục đích.** Hỏi hoặc quyết định đây là đọc, tìm phần quan trọng hay dọn dẹp, vì rủi ro mỗi việc khác nhau.
2. **Mở thanh thông báo.** Kéo xuống bằng phím thông báo và đọc các dòng, không chạm vào dòng nào.
3. **Đọc từng dòng.** Ghi lại ứng dụng, tiêu đề, nội dung và thời gian của mỗi thông báo.
4. **Gom theo ứng dụng.** Nhóm các dòng cùng ứng dụng lại và ghi nhận còn bao nhiêu mục đang ẩn trong nhóm đã gập.
5. **Đánh dấu phần quan trọng.** Tách mã xác minh, cảnh báo thanh toán, thay đổi chuyến đi và phê duyệt ra một danh sách riêng.
6. **Phần còn lại tóm một dòng.** Quảng cáo và thông báo hệ thống nên gói trong một câu thay vì kể từng mục.
7. **Nói rõ việc dọn sẽ xóa gì.** Trước mọi thao tác dọn, nêu đúng những thông báo sẽ mất và rằng không khôi phục lại được.
8. **Chỉ dọn khi được yêu cầu.** Dọn tất cả hay theo từng ứng dụng chỉ sau khi người dùng xác nhận.
9. **Mở lại và kiểm.** Kéo thanh thông báo xuống lần nữa để xem danh sách còn lại, rồi kiểm chấm chưa đọc trong ứng dụng.
10. **Báo cáo kèm con số.** Nêu số mục quan trọng, ứng dụng liên quan và những gì còn nguyên.

## Cách xác minh thành công

- Có thể nhắc lại nguồn, tiêu đề và thời gian của từng thông báo.
- Các nhóm quan trọng như mã xác minh, trừ tiền, chuyến đi, phê duyệt được nêu riêng.
- Sau khi dọn, phần còn lại đúng như đã nói và không mất tin nhắn chưa đọc nào.

## Khôi phục khi lỗi

- Không đọc được thanh thông báo, thường do chế độ riêng tư hoặc giới hạn hệ thống: giải thích giới hạn rồi kiểm từng ứng dụng.
- Quá nhiều thông báo: đọc ba nhóm đầu theo ứng dụng rồi dừng.
- Lỡ dọn mất thông báo: không khôi phục được, nói thẳng và đề nghị kiểm trong ứng dụng.
- Chạm vào dòng sẽ kích hoạt hành động: không chạm chỉ để đọc thêm.
- Ứng dụng có chấm nhưng không có thông báo: kiểm danh sách tin nhắn và cài đặt thông báo của ứng dụng.

## Ranh giới an toàn

- Mã xác minh chỉ đọc khi người dùng yêu cầu, không chuyển tiếp và không ghi vào nhật ký.
- Không bấm nút bên trong thông báo, vì có thể xác nhận thanh toán hay đơn hàng.
- Không dọn hàng loạt thông báo của ứng dụng lạ, vì đó có thể là nhắc việc.
- Cảnh báo công việc, thanh toán và di chuyển được nêu ra trước khi dọn bất cứ thứ gì.

## Kỹ năng liên quan

- `mobile-control` — vòng lặp chung và quy tắc khôi phục.
- `mobile-goal` — tầng điều phối quyết định khi nào cần phân loại thông báo.
- `mobile-note`, `mobile-wechat` — nơi một thông báo thường dẫn tới.
