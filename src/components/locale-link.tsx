import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PATHS, type Locale, type PageKey } from "@/lib/i18n";

type Common = {
  locale: Locale;
  children: ReactNode;
  className?: string | undefined;
  /** Classes added when the link points at the current page. */
  activeClassName?: string | undefined;
  onClick?: (() => void) | undefined;
  hrefLang?: string | undefined;
  "aria-label"?: string | undefined;
  "aria-current"?: "page" | undefined;
};

/** Link to a page in the given language. */
export function PageLink({ locale, page, activeClassName, ...rest }: Common & { page: PageKey }) {
  return (
    <Link
      to={PATHS[locale][page]}
      activeOptions={{ exact: true }}
      {...(activeClassName ? { activeProps: { className: activeClassName } } : {})}
      {...rest}
    />
  );
}

/** Link to a palier in the given language; `item` opens one of its sub-categories. */
export function ServiceLink({
  locale,
  slug,
  item,
  activeClassName,
  ...rest
}: Common & { slug: string; item?: number | undefined }) {
  const active = activeClassName ? { activeProps: { className: activeClassName } } : {};
  const target = item ? { search: { item }, hash: "detail" } : {};
  return locale === "en" ? (
    <Link to="/en/services/$slug" params={{ slug }} {...target} {...active} {...rest} />
  ) : (
    <Link to="/services/$slug" params={{ slug }} {...target} {...active} {...rest} />
  );
}
