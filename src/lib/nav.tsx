import { createContext, useContext, type AnchorHTMLAttributes, type MouseEvent } from "react";
import type Lenis from "lenis";

/* Lenis instance shared across the app */
let lenisRef: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenisRef = l;
};
export const getLenis = () => lenisRef;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisRef) lenisRef.scrollTo(el, { offset: -10, duration: 1.8 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function scrollTop(immediate = false) {
  if (lenisRef) lenisRef.scrollTo(0, { immediate, duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}

/* Hash router with a circular page wipe */
type NavCtx = { path: string; go: (to: string) => void };
export const NavContext = createContext<NavCtx>({ path: "/", go: () => {} });
export const useNav = () => useContext(NavContext);

export function Link({
  to,
  children,
  onClick,
  ...rest
}: { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { go } = useNav();
  return (
    <a
      href={`#${to}`}
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onClick?.(e);
        go(to);
      }}
    >
      {children}
    </a>
  );
}

export function parsePath(): string {
  const h = window.location.hash.replace(/^#/, "");
  return h.startsWith("/") ? h : "/";
}
