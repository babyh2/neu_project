import { assets } from "@/content/assets";

const fontFaces = [
  { assetId: "fontHeading", style: "normal" },
  { assetId: "fontHeadingBold", style: "normal" },
  { assetId: "fontHeadingItalic", style: "italic" },
  { assetId: "fontHeadingBoldItalic", style: "italic" },
  { assetId: "fontNavigation", style: "normal" },
  { assetId: "fontNavigationBold", style: "normal" },
  { assetId: "fontBody", style: "normal" },
] as const;
const preloadIds = ["fontHeadingBold", "fontNavigationBold", "fontBody"] as const;

// Registry URLs are rendered once on the server; no third-party font request at runtime.
export function FontStyles() {
  const css = fontFaces
    .map(({ assetId, style }) => {
      const font = assets[assetId];
      if (!font.src || !font.family || !font.weight) return "";
      return `@font-face{font-family:"${font.family}";src:url("${font.src}") format("woff2");font-weight:${font.weight};font-style:${style};font-display:swap;}`;
    })
    .join("\n");
  return (
    <>
      {preloadIds.map((id) => {
        const font = assets[id];
        return font.src ? (
          <link
            key={id}
            rel="preload"
            href={font.src}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ) : null;
      })}
      <style>{css}</style>
    </>
  );
}
