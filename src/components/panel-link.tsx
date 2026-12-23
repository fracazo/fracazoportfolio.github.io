"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { isPanelTarget, studyPages } from "./panel-registry";
import { usePanel } from "./panel-shell";
import { openStudy, warmStudy } from "./study-travel";

/**
 * A link that opens its target in the side panel instead of navigating.
 *
 * It stays a real `<a href>`, so middle click, cmd-click, right click and
 * crawlers all still reach the standalone route. Only a plain left click is
 * intercepted, and only when the target is registered as panel content.
 * Studies listed in `studyPages` open as a page instead, their picture growing
 * into place. Anything unregistered navigates as normal.
 */
export function PanelLink({
  href,
  className,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  children: ReactNode;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  const { open, active } = usePanel();
  const router = useRouter();
  const panelable = isPanelTarget(href);
  const page = href in studyPages;
  const warm = page ? () => warmStudy(href) : undefined;

  return (
    <Link
      {...rest}
      href={href}
      aria-current={active === href ? "true" : undefined}
      data-selected={active === href ? "" : undefined}
      className={className}
      onPointerEnter={warm}
      onFocus={warm}
      onClick={(e) => {
        if (!panelable && !page) return;
        // Leave modified clicks alone: they mean "open this somewhere else".
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          e.button !== 0
        ) {
          return;
        }
        e.preventDefault();
        if (page) openStudy(href, () => router.push(href));
        else open(href, e.currentTarget);
      }}
    >
      {children}
    </Link>
  );
}
