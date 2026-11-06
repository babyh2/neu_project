"use client";

import { useEffect, useState } from "react";
import { homeContent } from "@/content/home";
import { ConfiguredLink } from "./ConfiguredLink";

export function MobileNavigation() {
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
        <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-menu">
          {homeContent.navigation.map((item) => (
            <ConfiguredLink key={item.linkId} linkId={item.linkId}>
              {item.label}
            </ConfiguredLink>
          ))}
          <div className="mobile-menu-languages">
            {homeContent.languages.map((item) => (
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
