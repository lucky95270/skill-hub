# Skill Hub · Sổ tay (Tiếng Việt)

Hướng dẫn cài đặt, định dạng, viết và phát hành kỹ năng. Ngôn ngữ khác: [中文](../zh/README.md) · [English](../en/README.md) · [Русский](../ru/README.md)

**Mục lục**: [Cài đặt và cập nhật](#cài-đặt-và-cập-nhật) · [Định dạng kỹ năng](#định-dạng-kỹ-năng) · [Viết một kỹ năng](#viết-một-kỹ-năng) · [An toàn](#an-toàn) · [Phiên bản và phát hành](#phiên-bản-và-phát-hành) · [Lộ trình](#lộ-trình) · [Đóng góp](#đóng-góp)

## Cài đặt và cập nhật

Yêu cầu:

- Trợ lý chạy trên DeepSeek Harness (`dsh`) hoặc `dsh-go` có bật điều khiển điện thoại.
- Node.js ≥ 18 cho bộ cài đặt.
- Kỹ năng điện thoại cần Android 14+ và quyền trợ năng đã cấp cho ứng dụng chủ.

```bash
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub
node tools/install.mjs install     # chép từng thư mục vào ~/.dsh/skills
node tools/install.mjs check       # xem có bản mới không
node tools/install.mjs update      # tải → sha256 → thay thế
node tools/install.mjs uninstall
```

Người dùng dsh-go có thể mở **Phone Deck → Skill Pack → Kiểm tra cập nhật**. Nguồn cập nhật là `https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`; luôn dùng tệp đính kèm của bản phát hành (`skill-hub-<version>.tar.gz`) vì raw.githubusercontent.com có bộ nhớ đệm CDN và có thể trả về tệp cũ.

## Định dạng kỹ năng

Một kỹ năng là thư mục chứa `SKILL.md` (sổ tay vận hành) cùng các bản tóm tắt trong `i18n/`.

```text
skills/mobile/wechat/mobile-wechat/
├── SKILL.md        # sổ tay gốc (tiếng Trung, trợ lý dùng trực tiếp)
└── i18n/           # en.md, ru.md, vi.md — tóm tắt từng ngôn ngữ
```

Hợp đồng frontmatter:

```yaml
---
name: mobile-wechat          # khớp tên thư mục
description: Một đoạn mô tả kỹ năng bao quát gì và môi trường của nó.
whenToUse: Khi nào trợ lý nên tải kỹ năng này.
description-en: Mô tả một dòng bằng tiếng Anh (nguồn cập nhật và GitHub hiển thị).
description-ru: Описание в одну строку по-русски.
platform: mobile
app: wechat
actions: [read, send, search]
tags: [wechat, messaging, android]
source: Ghi chú nguồn gốc.
verified: Cách và thời điểm các màn hình được xác minh gần nhất.
---
```

Các quy tắc bộ kiểm tra áp dụng:

| Quy tắc | Lý do |
|---|---|
| Có đủ trường frontmatter bắt buộc | Nguồn cập nhật và trợ lý dựa vào chúng |
| Có `i18n/en.md` và `i18n/ru.md` | Bản tóm tắt đa ngôn ngữ |
| Có đủ các tiêu đề thống nhất | Cấu trúc dễ dự đoán giữa các kỹ năng |
| Không ảnh, không dữ liệu cá nhân | Quyền riêng tư và tính di động |
| `name` khớp tên thư mục | Nạp kỹ năng theo tên |

## Viết một kỹ năng

**1. Chọn tọa độ.** Dùng `skills/<platform>/<app>/<platform>-<app>-<action>/`, ví dụ `skills/mobile/rail12306/mobile-12306-book/` hay `skills/web/github/web-github-issues/`.

**2. Khám phá ứng dụng thật.** Tự làm thao tác trên máy thật và ghi lại tiêu đề trang cùng tên phần tử đúng như trình đọc màn hình báo, mã gói ứng dụng, mọi hộp thoại có thể xuất hiện và trạng thái hình ảnh chứng minh thành công.

**3. Viết `SKILL.md`.** Dùng thứ tự mục sau (bộ kiểm tra chỉ bắt buộc một phần con):

```markdown
---
name: ...
description: ...
whenToUse: ...
platform: mobile
app: example
actions: [read, send]
tags: [example]
---
# Tiêu đề

## 适用范围
## 页面地图
## 核心流程
## 验收标准
## 失败恢复
## 安全边界
## 失败与边界示例
## 关联技能
```

Viết từng bước như mệnh lệnh cho chính mình: *"Chạm phần tử tên `bkk` (ô soạn tin), rồi gõ."* Luôn kèm cách xác minh chính xác.

**4. Thêm bản tóm tắt i18n.** `i18n/en.md`, `i18n/ru.md` và `i18n/vi.md` gồm frontmatter (`name`, `language`, `description`, `whenToUse`) cùng bảy mục: dành cho ai, màn hình chính, quy trình chính, cách xác minh, khôi phục khi lỗi, ranh giới an toàn, kỹ năng liên quan.

**5. Kiểm tra.** Chạy `node tools/validate.mjs`; lệnh này kiểm tra cấu trúc, frontmatter, sự hiện diện của bản i18n, mẫu dữ liệu cá nhân và việc nguồn cập nhật khớp danh mục.

## An toàn

| Khu vực | Quy tắc |
|---|---|
| Tiền | Thanh toán, chuyển khoản, lì xì, nạp tiền: dừng trước khi thao tác |
| Danh tính | Đăng nhập, mã xác minh, kiểm tra giấy tờ: dừng |
| Nội dung công khai | Moments, bình luận, bài đăng, livestream: soạn nháp rồi người duyệt |
| Đích mơ hồ | Liên hệ trùng tên, nhóm, màn hình không rõ: dừng và hỏi |
| Mặc định | Chỉ đọc trước; xác nhận đích trước mọi thao tác ghi |

Kỹ năng phải mã hóa các quy tắc này thành **điểm dừng** rõ ràng, không chỉ là lời khuyên trong đoạn văn. Khi tới điểm dừng, trợ lý báo cáo việc mình định làm và trả quyền điều khiển lại cho người dùng.

## Phiên bản và phát hành

`MAJOR.MINOR.PATCH`: kỹ năng hoặc nền tảng mới → **MINOR**; sửa nội dung → **PATCH**; thay đổi cấu trúc hay cách đặt tên gây phá vỡ → **MAJOR**.

```bash
node tools/publish-skills.mjs --version 2.1.0 --notes "Add mobile-wechat-reply"
node tools/validate.mjs
node tools/publish-skills.mjs --check
git add -A && git commit -m "release: 2.1.0"
git push origin main
git tag v2.1.0 && git push origin v2.1.0   # CI tạo Release
```

Quy trình phát hành đính kèm `latest.json` và `skill-hub-<version>.tar.gz`.

## Lộ trình

| Ưu tiên | Kỹ năng | Nền tảng |
|---|---|---|
| P0 | `mobile-12306-book` | Android |
| P0 | `mobile-12306-grab` | Android |
| P0 | `mobile-wechat-reply` | Android |
| P1 | `mobile-wechat-send` / `mobile-wechat-read` | Android |
| P1 | `web-*` | Web |
| P1 | `desktop-*` | Desktop |

Đề xuất kỹ năng mới qua [mẫu yêu cầu kỹ năng](https://github.com/lucky95270/skill-hub/issues/new?template=skill-request.yml).

## Đóng góp

1. Fork và tạo nhánh `skill/<platform>-<app>-<action>`.
2. Thêm kỹ năng cùng các bản tóm tắt i18n.
3. `node tools/validate.mjs` phải qua.
4. Mở PR mô tả phiên bản ứng dụng, thiết bị/hệ điều hành, những gì đã xác minh và những gì chưa kiểm tra.

Chúng tôi duyệt theo **độ chính xác** trước, sau đó mới tới độ phủ. Một kỹ năng chính xác cho một màn hình tốt hơn một kỹ năng mơ hồ cho mười màn hình.
