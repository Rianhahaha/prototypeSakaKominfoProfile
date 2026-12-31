"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { scrollToHash } from "@/lib/scroll";

interface SmoothScrollLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export default function SmoothScrollLink({
  href,
  onClick,
  ...props
}: SmoothScrollLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) return;
    if (!href.startsWith("#")) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (scrollToHash(href)) {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
      }
    }
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
