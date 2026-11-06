import Link from "next/link";
import type { ReactNode } from "react";
import { links } from "@/content/links";
import type { LinkId } from "@/content/home";

export function ConfiguredLink({
  linkId,
  children,
  className = "",
}: {
  linkId: LinkId;
  children: ReactNode;
  className?: string;
}) {
  const href = links[linkId].href;
  if (href === null)
    return (
      <span className={className} aria-disabled="true">
        {children}
        <span className="pending-label">Coming soon</span>
      </span>
    );
  if (href.startsWith("/") && !href.startsWith("//"))
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
