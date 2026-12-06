// Stand-in for `next/link` in the single-file build (scripts/build-single-html.mjs).
// Page links become hash links (/about -> #/about) so they work from index.html with no server.
import { forwardRef, type AnchorHTMLAttributes } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string | { pathname?: string | null };
  prefetch?: unknown;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
  passHref?: boolean;
  legacyBehavior?: boolean;
};

/** "/about" -> "#/about". Files (/resume.pdf), external URLs and mailto: links are left alone. */
export function toHash(href: string) {
  const path = href.split(/[?#]/)[0];
  const isPage = href.startsWith("/") && !/\.[a-z0-9]+$/i.test(path);
  return isPage ? `#${href}` : href;
}

const Link = forwardRef<HTMLAnchorElement, Props>(function Link(props, ref) {
  // Next-only props are dropped so they don't end up as HTML attributes.
  const { href, prefetch: _p, replace: _r, scroll: _s, shallow: _sh, passHref: _ph, legacyBehavior: _l, ...rest } = props;
  void [_p, _r, _s, _sh, _ph, _l];
  const target = typeof href === "string" ? href : (href.pathname ?? "/");
  return <a ref={ref} href={toHash(target)} {...rest} />;
});

export default Link;
