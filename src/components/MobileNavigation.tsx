"use client";
import { LanguageSelector } from "./i18n/LanguageSelector";
import { LocalizedElement, Text } from "@/components/i18n/LocaleProvider";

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
        <Text>{open ? "Close" : "Menu"}</Text>
        <span aria-hidden="true">
          <Text>{open ? "×" : "☰"}</Text>
        </span>
      </button>
      {open && (
        <LocalizedElement
          as="nav"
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
              <Text>{item.label}</Text>
            </ConfiguredLink>
          ))}
          <LanguageSelector />
          <ConfiguredLink linkId="order" className="order-link">
            <Text>{"ORDER"}</Text>
          </ConfiguredLink>
        </LocalizedElement>
      )}
    </div>
  );
}
