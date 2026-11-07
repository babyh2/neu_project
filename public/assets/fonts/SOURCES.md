# Local website fonts

Owner selected these sources on 2026-11-07:

- Headings: [Font Chuẩn — UVN Nhật Ký](https://fontchuan.com/font/font-uvn-nhat-ky-viet-hoa/), archive [UVN-Nhat-Ky.zip](https://fontchuan.com/wp-content/uploads/2025/04/UVN-Nhat-Ky.zip). Regular400, Bold700, Italic400 and BoldItalic700.
- Header/navigation: [Font Chuẩn — UTM Talling](https://fontchuan.com/font/font-utm-talling-tron-bo-viet-hoa/), archive [UTM-Talling.zip](https://fontchuan.com/wp-content/uploads/2025/03/UTM-Talling.zip). Regular400 and Bold700.
- Body text: [Google Fonts — Unbounded](https://fonts.google.com/specimen/Unbounded), official [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/unbounded). Variable weight200–900; [OFL license](OFL-Unbounded.txt).

WOFF2 files were converted losslessly with fontTools/Brotli; family names, glyphs and embedded licensing metadata are preserved. No subsetting or removal of Vietnamese glyphs. Font Chuẩn describes its UVN/UTM downloads as personal/educational use and directs commercial users to obtain rights from the author; its download is not evidence of a commercial license. No commercial-license claim is made here.

Runtime URLs live in src/content/assets.ts. FontStyles emits local font-face rules once, with font-display:swap and preloads for the main heading, navigation and body faces. No third-party font request or runtime dependency.
