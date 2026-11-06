# ADR 004 — Home done, Product harness theo frame thực

Ngày 2026-11-07, áp dụng theo yêu cầu tiếp tục Product. Kế thừa ADR 003 về stack và monolith; không dùng mô tả Git/bootstrap cũ như trạng thái hiện tại.

Repo main hiện có commit 7b6cef2 feat:base and home page. HOME-01..06 đã passing, có QA thật và chủ dự án xác nhận done. Giữ status passing thay vì thêm done; chuyển plan sang completed và giữ evidence. Tài nguyên thật vẫn pending, done không nghĩa production-ready.

Product frame 2003:13 1440×3422 được đọc bằng screenshot và metadata, không lấy layout image tham chiếu hoặc suy từ Home. Không thấy footer/filter/giá/cart nên không bổ sung. Spec phân biệt nội dung quan sát với responsive/typeface/copy assumptions. Stage harness không sửa src hoặc package/config/lockfile, chỉ docs + feature schema/tests.

Route dự kiến /products; Product UI ở lượt sau. Shared IDs/navigation hiện gắn home.ts được lên kế hoạch extraction có compatibility ở PRODUCT-01, không rewrite shared code ở lượt harness. assets/links nguồn duy nhất, collection IDs riêng để chủ dự án thay sau. href=null kể cả menu Product cho tới khi được cung cấp; mở route trực tiếp để QA. Không sinh shop URL hoặc checkout.

Chia 3 phiên theo dependency: route/contracts/hero; profiles+collections; QA+Home regression. Không cam kết tokens/context model chưa xác định. Khi context thiếu bàn giao feature thật, không nới criteria.
