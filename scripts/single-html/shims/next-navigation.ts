// Stand-in for `next/navigation` in the single-file build (scripts/build-single-html.mjs).
// The current page comes from the URL hash: index.html#/about -> "/about".
import { useSyncExternalStore } from "react";

export function currentPath() {
  const hash = window.location.hash.replace(/^#/, "").split("?")[0];
  if (!hash.startsWith("/")) return "/";
  return hash.length > 1 ? hash.replace(/\/+$/, "") : "/";
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function usePathname() {
  return useSyncExternalStore(subscribe, currentPath, () => "/");
}

export function useRouter() {
  return {
    push: (path: string) => {
      window.location.hash = path;
    },
    replace: (path: string) => window.location.replace(`#${path}`),
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    refresh: () => {},
    prefetch: () => {},
  };
}

export function useSearchParams() {
  return new URLSearchParams(window.location.hash.split("?")[1] ?? "");
}
