"use client";
import { useLocale, Text } from "@/components/i18n/LocaleProvider";

import { useEffect, useRef, useState } from "react";
import { assets } from "@/content/assets";
import type { ImageId } from "@/content/registry-types";

export function AssetImage({
  assetId,
  className = "",
  label = "Image pending",
  eager = false,
}: {
  assetId: ImageId;
  className?: string;
  label?: string;
  eager?: boolean;
}) {
  const { t } = useLocale();
  const asset = assets[assetId];
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (asset.src && imageRef.current?.complete && imageRef.current.naturalWidth === 0) {
      setFailedSrc(asset.src);
    }
  }, [asset.src]);
  const failed = asset.src !== null && asset.src === failedSrc;
  return (
    <span className={`asset-frame ${className}`} aria-hidden={asset.decorative || undefined}>
      {asset.src && !failed ? (
        // Intrinsic dimensions are pending; the sized wrapper fixes layout and onError restores the placeholder.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imageRef}
          src={asset.src}
          alt={asset.decorative ? "" : t(asset.alt)}
          loading={eager ? "eager" : "lazy"}
          width={asset.width ?? undefined}
          height={asset.height ?? undefined}
          onError={() => setFailedSrc(asset.src)}
        />
      ) : (
        <span
          className="asset-placeholder"
          role={asset.decorative ? undefined : "img"}
          aria-label={asset.decorative ? undefined : `${t(asset.alt)} — ${t(label)}`}
        >
          {!asset.decorative && (
            <span>
              <Text>{label}</Text>
            </span>
          )}
        </span>
      )}
    </span>
  );
}
