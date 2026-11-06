import type { assets } from "./assets.ts";
import type { links } from "./links.ts";
import type { ImageAsset } from "./types.ts";

export type ImageId = {
  [K in keyof typeof assets]: (typeof assets)[K] extends ImageAsset ? K : never;
}[keyof typeof assets];
export type LinkId = keyof typeof links;
