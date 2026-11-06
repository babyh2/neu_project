import Link from "next/link";
import type { ReactNode } from "react";
import { links } from "@/content/links";
import type { LinkId } from "@/content/registry-types";

export function ConfiguredLink({
  linkId,
  children,
  className = "",
  ariaCurrent,
}: {
  linkId: LinkId;
  children: ReactNode;
  className?: string;
  ariaCurrent?: "page";
}) {
  const href = links[linkId].href;
  if (href === null)
    return (
      <span className={className} aria-disabled="true" aria-current={ariaCurrent}>
        {children}
        <span className="pending-label">Coming soon</span>
      </span>
    );
  if (href.startsWith("/") && !href.startsWith("//"))
    return (
      <Link className={className} href={href} aria-current={ariaCurrent}>
        {children}
      </Link>
    );
  return (
    <a className={className} href={href} aria-current={ariaCurrent}>
      {children}
    </a>
  );
}
