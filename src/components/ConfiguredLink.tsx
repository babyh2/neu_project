"use client";
import { useLocale } from "./i18n/LocaleProvider";
import Link from "next/link";
import type { ReactNode } from "react";
import { links } from "@/content/links";
import type { LinkId } from "@/content/registry-types";

export function ConfiguredLink({
  linkId,
  children,
  className = "",
  ariaCurrent,
  ariaLabel,
}: {
  linkId: LinkId;
  children: ReactNode;
  className?: string;
  ariaCurrent?: "page";
  ariaLabel?: string;
}) {
  const { t } = useLocale();
  const href = links[linkId].href;
  if (href === null)
    return (
      <span className={className} aria-disabled="true" aria-current={ariaCurrent}>
        {children}
      </span>
    );
  if (href.startsWith("/") && !href.startsWith("//"))
    return (
      <Link
        className={className}
        href={href}
        aria-current={ariaCurrent}
        aria-label={ariaLabel ? t(ariaLabel) : undefined}
      >
        {children}
      </Link>
    );
  return (
    <a
      className={className}
      href={href}
      aria-current={ariaCurrent}
      aria-label={ariaLabel ? t(ariaLabel) : undefined}
      target={href.startsWith("https://") ? "_blank" : undefined}
      rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
