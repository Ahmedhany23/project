/**
 * Smoothly scroll to an in-page anchor target ("#" for top, or "#section-id").
 * Uses Lenis when active on desktop, and falls back to native smooth scrolling
 * on smaller viewports while respecting prefers-reduced-motion.
 */
export function handleAnchorClick(event, href, lenis) {
  if (
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  ) {
    return;
  }

  if (!href || !href.startsWith("#")) return;

  const isTop = href === "#";
  const target = isTop ? null : document.getElementById(href.slice(1));
  if (!isTop && !target) return;

  event.preventDefault();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis?.scrollTo && !reduced) {
    lenis.scrollTo(isTop ? 0 : target);
  } else {
    const behavior = reduced ? "auto" : "smooth";
    if (isTop) {
      window.scrollTo({ top: 0, behavior });
    } else {
      target.scrollIntoView({ behavior, block: "start" });
    }
  }

  const nextHash = isTop ? "" : href;
  if (window.location.hash !== nextHash) {
    const nextUrl = isTop
      ? window.location.pathname + window.location.search
      : href;
    window.history.pushState(null, "", nextUrl);
  }
}
