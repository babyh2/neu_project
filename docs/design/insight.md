# Insight — đặc tả đã đối chiếu Figma context và screenshot

[Figma2004:113](https://www.figma.com/design/DIheyYC86d4X7oJ9LxJWrt/Website-reBeat?node-id=2004-113), 1440×2749; [XML nguồn](../reference/insight-metadata.xml). Đã nhận context đầy đủ và [PNG1440×2749](../reference/insight-current.png), mở xem đối chiếu ngày2026-11-07. [Context prototype bỏ URL tạm](../reference/insight-design-context.txt). Route `/insights`, nhãn INSIGHT và activeLinkId insights, không tự singular slug.

## Structure/copy quan sát

Header dùng chung. Hero eyebrow `- FIELD NOTES & PERSPECTIVES`; H1 `Stories from the fields and beyond.`; description `Explore the rice varieties, people, landscapes and ideas shaping the Vietnamese rice journey.` Artwork nhóm2116:595 có4 lớp ảnh trải ngang dưới hero (y249–897); context xác nhận cả4 lớp dùng cùng một ảnh lúa, lặp ở x≈-154/287/683/956, mỗi lớp648×648. Dùng một asset decorative lặp4vị trí trong wrapper clip theo reference, không bốn ảnh khác nhau hoặc tạo text trong ảnh.

Featured story ở x179/y741,1090×357: media trái, text phải. Title `Thirty years with Vietnamese rice.`. Description nguyên layer: `A look at Bao Minh journey in the rice sector, ít rice portfolio and ít connections with growing communities.` CTA `EXPLORE`, chưa có href thật. Không date/byline/category invent.

Section eyebrow `- EXPLORE TOPICS`, H2 `Knowledge rooted in the land.`. Đúng6 cards, desktop3×2, ảnh trên + text/EXPLORE dưới. Thứ tự đọc trái→phải hàng1 rồi hàng2:

| Stable ID dự kiến | Title                                                 | Description                                                                                          |
| ----------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| heritage          | Bring Vietnamese rice heritage to the word            | Company milestones, brand development and the journey to introduce Vietnamese rice to wider markets. |
| st25              | ST25 Ruộng Rươi: a story from Hai Phong               | Discover the Chi Minh rice landscape the rice-ragworm ecosystem behind this featured rice.           |
| dong-phu          | Developing the organic rice value chain in Dong Phu   | New coverage on the growing-area colllaboration and organic rice development in Dong Phu.            |
| indonesia         | Sharing Vietnamese agricultural products in Indonesia | A look at Bao Minh’s participation in an international event in Jakarta.                             |
| food-safety       | Digital transformation and food safety                | Company participation in a discussion on digital transformation in food safety.                      |
| queen-rice        | Queen Rice: specialty grains with a story             | Explore the premium collection and the regional identuty behine selected products.                   |

Footer chung y2273–2749. Không lấy6 card làm danh sách category/filter hoặc tạo article routes chưa duyệt. Featured là vùng riêng; sáu grid cards không được thành bảy trong grid.

## Tài nguyên/tương tác và giới hạn

Mỗi CTA có linkId riêng, href null khi chưa có đích; không nested anchors/card wrappers click giả. Media dùng AssetImage; không tự coi ảnh cùng chủ đề Home là cùng asset/crop. Chỉ reuse nếu đối chiếu layer và file thật trùng khớp. Context và PNG xác nhận media featured là rectangle xám #d9d9d9, không image fill. Giữ CSS panel xám/imageId:null (aria-hidden), không tạo registry asset hoặc gán ảnh award ceremony. Nếu chủ dự án cấp ảnh featured sau thì cập nhật contract và QA.

Giữ typo `ít`, `word`, `colllaboration`, `identuty`, `behine` làm copy đối chiếu và liệt kê pending editorial. Không tự viết toàn bài, fake publication dates/tác giả hoặc xác nhận claims. Mobile chưa có frame: đề xuất featured stack, grid3→2→1, reading order ảnh/title/description/CTA, không cắt chữ/dùng fixed-height. Màu/typo/background/slots đã xác minh bên dưới; crop với tài nguyên thật và responsive vẫn cần browser matrix.

## Visual và asset slots đã xác minh

Hero nền giấy có texture và watermark, H1 olive #677032, UVN Nhat Ky Bold80px/line-height≈86.82%; eyebrow/body nâu, body Unbounded. Artwork lúa là dải dưới hero (4lớp cùng ảnh), không ruộng bậc thang hoặc nông dân. PaperTexture/brandLogo/fonts dùng chung, không tải business assets trong lượt harness.

Featured block1090×357: trái là panel xám≈546px không ảnh, phải nâu #4d351b≈544px, title vàng #dc9721 (UVN Nhat Ky Bold), description trắng, EXPLORE trắng có gạch vàng. Không biến cả featured thành link lồng anchor hoặc auto chọn ảnh từ Home.

Topics H2 nâu, card ảnh trên≈338×190 và body nâu≈338×190. Title vàng, body/CTA trắng, stroke ảnh tối mảnh. Hàng1 tại y1375/hàng2y1835; khoảng cách giữa rows≈80px (body tới1755/2215). Không cố định height khi mobile/title dài; preserve hierarchy chứ không cắt chữ để ép pixel height.

| Registry image ID dự kiến | Layer nguồn đã xem                  | Nội dung visible/crop cần giữ                                                                         |
| ------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------- |
| insightHeroArtwork        | 2116:591..594                       | Một ảnh lúa cùng source lặp4lần, decorative                                                           |
| insightHeritageImage      | 2123:1071 image47 trên slot2118:602 | Lễ trao giải/sân khấu và nhóm người; fit khung trắng, không kéo dãn                                   |
| insightSt25Image          | 2123:1074 image48 trên slot2118:613 | Người/chuyển bao gạo cạnh xe tải                                                                      |
| insightDongPhuImage       | 2123:1077 image49 trên slot2118:621 | Screenshot bài báo Tiền Phong; không convert headline ảnh thành article content hoặc link báo tự đoán |
| insightIndonesiaImage     | 2123:1080 image50 trên slot2118:629 | Người xem hàng trên kệ siêu thị                                                                       |
| insightFoodSafetyImage    | 2118:630 Rectangle80 image fill     | Cuộc thảo luận, phụ nữ phát biểu cầm mic                                                              |
| insightQueenRiceImage     | 2118:631 Rectangle81 image fill     | Nhiều bao gạo màu đỏ/vàng/xanh                                                                        |

Không có ảnh featured; tổng7ImageIds mới dự kiến cho hero+6cards, mọi src/dimensions null đến khi owner cấp file. Shared Footer theo Home như yêu cầu, không copy Customer Guide/chứng nhận screenshot thành asset. Các ảnh bài báo/sự kiện chỉ chứng minh slot trong Figma, chưa là xác nhận claims/quyền sử dụng trước phát hành.
