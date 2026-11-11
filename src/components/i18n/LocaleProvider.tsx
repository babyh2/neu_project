"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
  createElement,
  type HTMLAttributes,
} from "react";
import { usePathname } from "next/navigation";
import { isLocale, translate, routeMetadata, type Locale } from "@/content/translations";

const storageKey = "bao-minh-language";
let memoryLocale: Locale = "en";
const LocaleContext = createContext<Locale>("en");
function subscribe(listener: () => void) {
  window.addEventListener("bao-minh-language", listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener("bao-minh-language", listener);
    window.removeEventListener("storage", listener);
  };
}
function getLocale(): Locale {
  try {
    const saved = localStorage.getItem(storageKey);
    return isLocale(saved) ? saved : memoryLocale;
  } catch {
    return memoryLocale;
  }
}
export function chooseLocale(locale: Locale) {
  memoryLocale = locale;
  try {
    localStorage.setItem(storageKey, locale);
  } catch {
    /* Selection still works in memory. */
  }
  window.dispatchEvent(new Event("bao-minh-language"));
}
export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getLocale, () => "en" as const);
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = locale;
    const page = routeMetadata[pathname.replace(/\/$/, "") || "/"];
    if (page) document.title = translate(page.title, locale);
    const description = document.querySelector('meta[name="description"]');
    if (description && page) {
      description.setAttribute("content", translate(page.description, locale));
    }
  }, [locale, pathname]);
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}
export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: (text: string) => translate(text, locale) };
}
// Leaves keep server-rendered section/layout components outside the client module graph.
export function Text({ children }: { children: string | number | null | undefined }) {
  const { t } = useLocale();
  return <>{typeof children === "string" ? t(children) : children}</>;
}
export function LocalizedElement({
  as,
  ...props
}: HTMLAttributes<HTMLElement> & {
  as: "nav" | "div" | "h1" | "iframe" | "section";
  src?: string;
  loading?: "lazy";
  referrerPolicy?: "no-referrer-when-downgrade";
  allowFullScreen?: boolean;
}) {
  const { t } = useLocale();
  return createElement(as, {
    ...props,
    "aria-label": props["aria-label"] ? t(props["aria-label"]) : undefined,
    title: props.title ? t(props.title) : undefined,
  });
}
