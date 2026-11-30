"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToTopOnReload() {
  const pathname = usePathname();

  // Disable the browser's automatic scroll restoration (runs once)
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // Also reset on route change (optional, but keeps behavior consistent)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
