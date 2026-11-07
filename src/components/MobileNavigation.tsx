"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/content/site";
import type { LinkId } from "@/content/registry-types";
import { ConfiguredLink } from "./ConfiguredLink";

export function MobileNavigation({ activeLinkId = "home" }: { activeLinkId?: LinkId }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="mobile-navigation">
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden="true">{open ? "×" : "☰"}</span>
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="mobile-menu"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
          }}
        >
          {siteContent.navigation.map((item) => (
            <ConfiguredLink
              key={item.linkId}
              linkId={item.linkId}
              ariaCurrent={activeLinkId === item.linkId ? "page" : undefined}
              className={activeLinkId === item.linkId ? "nav-current" : ""}
            >
              {item.label}
            </ConfiguredLink>
          ))}
          <div className="mobile-menu-languages">
            {siteContent.languages.map((item) => (
              <ConfiguredLink key={item.linkId} linkId={item.linkId}>
                {item.label}
              </ConfiguredLink>
            ))}
          </div>
          <ConfiguredLink linkId="order" className="order-link">
            ORDER
          </ConfiguredLink>
        </nav>
      )}
    </div>
  );
}
