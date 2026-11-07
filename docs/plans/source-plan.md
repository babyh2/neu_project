# Plan đã chuẩn hóa từ cuộc trao đổi

Ngày chốt harness: 2026-11-06, Asia/Saigon.

## Quyết định của chủ dự án

- Website đơn giản, chỉ dùng kiến trúc monolith.
- Tích hợp vào chính repository neu_project đã có, kế thừa Tailwind và cấu hình; không thay scaffold bằng project khác.
- Ràng buộc mới của chủ dự án: React + TypeScript + Next.js là stack bắt buộc; thay thế quyết định HTML/JS thuần trước đó.
- Dùng khung Home đã hoàn thiện bên phải, node 2001:11; bỏ layout tham chiếu bên trái.
- Giai đoạn này xây harness trước, chưa code toàn bộ Home.
- Chuẩn bị mở rộng toàn dự án qua cấu trúc và contract; chỉ đặc tả Home hiện tại.
- Chủ dự án sẽ bổ sung tất cả ảnh, font và URL đích sau.
- Có chỗ gắn liên kết từ ảnh/nút sang các trang sau; không xây nội dung trang sau.
- Bàn giao đủ tài liệu và prompt cho mô hình nhỏ hơn làm việc ở chat mới.
- Quy tắc đầy đủ được lưu nguyên văn tại [harness-rules.txt](harness-rules.txt).

## Bằng chứng đầu vào

- [Figma Home](https://www.figma.com/design/DIheyYC86d4X7oJ9LxJWrt/Website-reBeat?node-id=2001-11).
- [Ảnh 1440 × 4863](../reference/home-current.png), đọc trực tiếp qua plugin ở lượt đặc tả.
- [Mô tả quan sát](../design/home.md), có tách những điểm chưa được xác nhận.
- Repository thực: C:\BaiTap\NEU\neu_project có Next/React/TypeScript/Tailwind scaffold, Git main, origin GitHub, chưa commit, 17 file staged; giữ nguyên index.
- Môi trường mặc định: Windows Node 20.19.4/npm 11.6.0; kiểm chứng harness bằng Node 24.22.2/npm 11.19.1. Giữ phiên bản app theo manifest/lockfile gốc.

## Giả định có thể đảo ngược

- Stack bắt buộc Next.js App Router + React + TypeScript dùng cho Home và vài trang tĩnh; nội dung tiếng Anh như Figma.
- Đường dẫn tương lai dùng slug tiếng Anh trong link registry; chưa phải URL sản xuất được duyệt.
- Responsive theo đề xuất trong design/home.md vì chỉ có thiết kế desktop.
- Không có checkout, xác thực, 2FA, CMS, form gửi dữ liệu hoặc API ở phạm vi này.
- Ba phiên triển khai, mở lại phiên đang dở nếu context không đủ.

## Mở trước phát hành

Ảnh/font thật, href thật, ý nghĩa EN/SE, nội dung policy, tên chứng nhận, tính chính xác thông tin liên hệ. Các điểm này không chặn dựng bố cục với placeholder; chúng chặn nghiệm thu phát hành có dữ liệu thật.

## Cập nhật yêu cầu2026-11-07 — Product

Các mô tả chưa có commit/17 staged ở phần baseline2026-11-06 là lịch sử. Hiện repo main có commit7b6cef2, Home đã xong cấu trúc và được chủ dự án xác nhận done. Mở phạm vi Product theo frame2003:13; chỉ xây harness lần này, ảnh/font/URL bổ sung sau. Product tasks/3sessions theo active/product.md, Home plan vào completed, status schema vẫn passing cho done. Không tự code Product hoặc mở backend/pages khác.

## Yêu cầu mới — footer và Rice Origins (2026-11-07)

Chủ dự án yêu cầu xây tiếp harness: Product có footer/contact y hệt Home; các trang sau giữ navigation/logo/footer; trang thứ ba Rice Origins theo Figma canvas2001:10, frame2004:62. Ảnh/link cấp sau. Chỉ làm một việc một thời điểm, chia prompt phù hợp cửa sổ phiên. Thư mục skill người dùng `.agent/skills/UI_UX_skill/ui-ux-pro-max-skill`, entry thực `.claude/skills/ui-ux-pro-max/SKILL.md`; chỉ đọc, không sửa/scan/format cả folder. Yêu cầu thay no-footer cũ theo ADR005. Không yêu cầu triển khai UI ngay trong lượt harness.

## Yêu cầu tiếp theo — Partner, Insight, Contact và QA toàn dự án

Chủ dự án xác nhận3pages Partner/Insight/Contact trong canvas2001:10, yêu cầu hoàn thiện trực tiếp harness hiện có và viết prompt cho các phiên triển khai, giữ các ràng buộc trước. Sau lượt quota bị chặn, người dùng đổi tài khoản và yêu cầu thử lại; connector vẫn trả quota Starter cho3frames tại lần thử. Harness ghi rõ visual gates, không bịa ảnh/context hoặc yêu cầu mở chat khác để xây bộ xương. Tài nguyên/link vẫn cấp sau, chỉ một feature một thời điểm.
