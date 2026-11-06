export type ImageAsset = {
  src: string | null;
  alt: string;
  decorative: boolean;
  width: number | null;
  height: number | null;
};
export type FontAsset = {
  src: string | null;
  family: string | null;
  weight: string | number | null;
};
export type LinkTarget = { href: string | null; reservedPath: string | null };
