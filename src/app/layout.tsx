import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { assets } from "@/content/assets";
import { FontStyles } from "@/components/FontStyles";
import "./globals.css";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";

export const metadata: Metadata = {
  title: "Bao Minh — Vietnamese rice",
  description: "The story of Vietnamese rice, rooted in the land.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <FontStyles />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={
          {
            "--paper-texture": assets.paperTexture.src
              ? `url("${assets.paperTexture.src}")`
              : "none",
            "--paper-body-texture": assets.paperBodyTexture.src
              ? `url("${assets.paperBodyTexture.src}")`
              : "none",
          } as CSSProperties
        }
      >
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
