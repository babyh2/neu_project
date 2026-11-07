# INSIGHT-00 — xác minh design Insight

Frame2004:113,1440×2749, đúng file DIheyYC86d4X7oJ9LxJWrt. Đã nhận context đầy đủ kèm screenshot, metadata mới và PNG native-resolution; mở xem PNG sau tải. Không sparse. [PNG](../reference/insight-current.png), [XML](../reference/insight-metadata.xml), [context prototype bỏ URLs tạm](../reference/insight-design-context.txt), [spec](../design/insight.md), [contract](../remaining-pages-implementation.md).

| Criteria | Evidence/quan sát |
| --- | --- |
| Cấu trúc/copy | H1 olive/hero lúa, featured riêng, Explore Topics+6cards3×2, Footer shared; copy/typos như XML/context |
| Hero slot |2116:591..594 cùng ảnh source lặp4lớp648×648; artwork mới là một ImageId dùng lặp, không4ảnh khác nhau |
| Featured |2116:596 fill xám #d9d9d9,2118:597 nâu text panel; media trái không image fill. Bỏ proposed insightFeaturedImage, giữ imageId:null/CSS gray, không ảnh award ceremony tự gán |
| Sáu card slots | image47/48/49/50 ở2123:1071/1074/1077/1080;2image fills Rectangle80/81 ở2118:630/631. Đã map 6IDs và nội dung visible trong spec |
| Typography/colors | UVN Nhat Ky heading, UTM Talling nav, Unbounded body; olive H1/nâu card/vàng title/trắng body; pending owner fonts/crop thật và a11y adaptation |
| Không mở UI | Không route/listing/article detail/CMS/asset downloads; không sửa Home assets giống chủ đề hoặc bật href |

Tổng7ImageIds mới dự kiến cho hero+6cards, đều src/dimensions null khi implementation; featured không registry giả. Native keyboard/CTA/browser matrix/mobile responsiveness chưa QA sản phẩm. Sidebar/footer details Figma không thay shared Home footer yêu cầu chủ dự án. Snapshot/time/check/preservation ở [report tổng](design-gates-completion.md).
