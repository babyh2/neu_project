# Yêu cầu sản phẩm Home

Nguồn hình ảnh/nội dung: [thiết kế](design/home.md). Acceptance cụ thể theo ID và trạng thái tại [features.json](plans/features.json). File này giữ phạm vi sản phẩm, không giữ trạng thái tiến độ.

## Phạm vi

Home desktop và responsive; cấu trúc trang tĩnh mở rộng được. Tất cả ảnh/font/URL bên ngoài do chủ dự án bổ sung. Cấu hình tách khỏi renderer theo [contracts](contracts.md). Một website triển khai như một đơn vị; chưa có backend hoặc dữ liệu động.

## Các kết quả cần đạt

| ID         | Yêu cầu                                                                |
| ---------- | ---------------------------------------------------------------------- |
| HARNESS-01 | Môi trường, hướng dẫn, feature state, kiểm chứng và bàn giao dùng được |
| HOME-01    | Contracts được tiêu thụ thật; nền giao diện, header và hero            |
| HOME-02    | Dải số liệu và Our Story                                               |
| HOME-03    | Ba thẻ sản phẩm và View all products                                   |
| HOME-04    | Vùng trồng và CTA hợp tác                                              |
| HOME-05    | Ba bài viết và footer                                                  |
| HOME-06    | Tích hợp, responsive, accessibility, kiểm tra liên kết và bàn giao     |

## Luồng người dùng

Người xem mở /, đọc giới thiệu, cuộn qua câu chuyện → sản phẩm → vùng trồng → lời mời hợp tác → bài viết → liên hệ. Khi URL chưa có, khu vực liên kết vẫn giữ vị trí và hình thức tương ứng nhưng thể hiện chưa khả dụng, không điều hướng giả. Khi URL được cấu hình hợp lệ, cùng thành phần trở thành liên kết bàn phím truy cập được. Xem quyết định placeholder tại contracts.

## Không nằm trong lượt triển khai

- UI Product/Partners/Insight/Contact/Order/Rice Origins/Quality hoặc bài viết chi tiết.
- Đăng nhập, 2FA, giỏ hàng, đặt hàng thật, thanh toán, gửi form, tracking và quản trị.
- Bản dịch hoặc suy luận rằng SE có nghĩa là ngôn ngữ nào.
- Chứng minh số liệu marketing, bổ sung policy hoặc chứng nhận chưa được duyệt.
- Phát hành, domain, hosting, tối ưu SEO sản xuất và cam kết hiệu năng khi ảnh thật chưa có.

## Điều kiện kết thúc triển khai Home

HOME-01..06 đều passing với bằng chứng theo từng tiêu chí. Placeholder được chấp nhận cho bản dựng cấu trúc, nhưng phải bàn giao rõ danh sách tài nguyên thiếu và không gọi là bản sẵn sàng phát hành. Không lấy sự tồn tại của file hoặc một HTTP 200 làm bằng chứng đạt giao diện.
