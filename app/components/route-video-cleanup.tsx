"use client";

import { createContext, type ReactNode, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export const RoutePathContext = createContext<string | null>(null);

export default function RouteVideoCleanup({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const currentPath = useRef(pathname);

  useEffect(() => {
    if (currentPath.current === pathname) {
      return;
    }

    currentPath.current = pathname;
    document
      .querySelectorAll<HTMLIFrameElement>('iframe[src*="youtube-nocookie.com"]')
      .forEach((iframe) => {
        iframe.src = "about:blank";
      });
  }, [pathname]);

  return (
    <RoutePathContext.Provider value={pathname}>
      {children}
    </RoutePathContext.Provider>
  );
}
